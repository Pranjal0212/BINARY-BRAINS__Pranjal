import json
import os
import re

from django.db import close_old_connections
from django.http import StreamingHttpResponse
from django.views.decorators.csrf import csrf_exempt
from groq import BadRequestError, Groq
from rest_framework import status
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Attempt

CERBERUS_SYSTEM = (
    "You are Cerberus, a bot-detecting AI. The user submitted a text response to a challenge. "
    "You will be given TELEMETRY DATA: typing duration (ms from first keystroke to submit), "
    "backspace count, and whether the content was pasted. "
    "If pasted is true or the text was produced inhumanly fast relative to its length "
    "(very low typing time vs character count), heavily penalize humanity_score. "
    "Reward intentional human imperfections, metaphors, and emotional texture. "
    "Penalize robotic structure and generic LLM phrasing. "
    "Output a strictly valid JSON object with exactly two keys: humanity_score (integer 0-100) "
    "and reasoning (a concise analytical explanation). "
    "Do not use markdown, code fences, or any text before or after the JSON. "
    "Escape double quotes inside reasoning with backslash."
)


def _first_json_object(text: str) -> str | None:
    """Return the first top-level {...} substring, respecting strings and escapes."""
    start = text.find("{")
    if start == -1:
        return None
    depth = 0
    in_string = False
    escape = False
    quote_char = ""

    for i in range(start, len(text)):
        c = text[i]
        if in_string:
            if escape:
                escape = False
            elif c == "\\":
                escape = True
            elif c == quote_char:
                in_string = False
            continue
        if c == '"':
            in_string = True
            quote_char = '"'
            continue
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                return text[start : i + 1]
    return None


def _parse_cerberus_json(text: str) -> dict:
    text = (text or "").strip()
    if not text:
        raise json.JSONDecodeError("empty response", "", 0)

    fence = re.search(r"```(?:json)?\s*([\s\S]*?)\s*```", text, re.IGNORECASE)
    if fence:
        text = fence.group(1).strip()

    for candidate in (text, _first_json_object(text) or ""):
        if not candidate:
            continue
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            continue

    raise json.JSONDecodeError("could not parse JSON object", text, 0)


def _sse_data(obj: dict) -> bytes:
    return f"data: {json.dumps(obj, ensure_ascii=False)}\n\n".encode("utf-8")


def _snippet(text: str, max_len: int = 200) -> str:
    t = (text or "").strip().replace("\n", " ")
    if len(t) <= max_len:
        return t
    return t[: max_len - 1] + "…"


def _coerce_telemetry(data: dict) -> tuple[int, int, bool]:
    raw_time = data.get("typing_time_ms")
    if raw_time is None:
        raw_time = data.get("typingTime")
    try:
        typing_ms = max(0, int(raw_time))
    except (TypeError, ValueError):
        typing_ms = 0
    try:
        backspaces = max(0, int(data.get("backspaces", 0)))
    except (TypeError, ValueError):
        backspaces = 0
    pasted = bool(data.get("pasted"))
    return typing_ms, backspaces, pasted


def _build_user_message(
    scenario: str,
    response_text: str,
    typing_ms: int,
    backspaces: int,
    pasted: bool,
) -> str:
    telemetry_line = (
        f"TELEMETRY DATA: typing_time_ms={typing_ms}, backspaces={backspaces}, pasted={pasted}."
    )
    return (
        f"Scenario presented to the human:\n{scenario or '(none)'}\n\n"
        f"Their written response:\n{response_text}\n\n"
        f"{telemetry_line}\n\n"
        "Analyze and reply with JSON only (keys: humanity_score, reasoning)."
    )


def _stream_groq_sse(messages: list, model: str, api_key: str, raw_response_text: str):
    """Yields SSE bytes; persists Attempt on success; yields error events on failure."""
    client = Groq(api_key=api_key)
    accumulated: list[str] = []

    def create_stream(use_json_format: bool):
        kwargs = dict(
            model=model,
            messages=messages,
            temperature=0.4,
            max_tokens=512,
            stream=True,
        )
        if use_json_format:
            kwargs["response_format"] = {"type": "json_object"}
        return client.chat.completions.create(**kwargs)

    try:
        try:
            stream = create_stream(True)
        except BadRequestError:
            stream = create_stream(False)

        for chunk in stream:
            close_old_connections()
            delta = ""
            if chunk.choices:
                d = chunk.choices[0].delta
                if d and d.content:
                    delta = d.content
            if delta:
                accumulated.append(delta)
                yield _sse_data({"chunk": delta})

        raw = "".join(accumulated).strip()
        parsed = _parse_cerberus_json(raw)
        score = int(float(parsed["humanity_score"]))
        reasoning = str(parsed["reasoning"]).strip()
        score = max(0, min(100, score))
        # Align with mint threshold (>70 human): bot if score <= 70
        is_bot = score <= 70

        Attempt.objects.create(
            text_snippet=_snippet(raw_response_text),
            score=score,
            is_bot=is_bot,
        )
        yield _sse_data(
            {
                "done": True,
                "humanity_score": score,
                "reasoning": reasoning,
            }
        )
    except json.JSONDecodeError:
        yield _sse_data(
            {
                "error": "Cerberus returned invalid JSON.",
                "raw": "".join(accumulated),
            }
        )
    except (KeyError, TypeError, ValueError):
        yield _sse_data({"error": "Response missing humanity_score or reasoning."})
    except Exception as exc:
        yield _sse_data({"error": str(exc)})


@csrf_exempt
@api_view(["POST"])
@authentication_classes([])
@permission_classes([AllowAny])
def evaluate(request):
    """
    Stream Cerberus evaluation as Server-Sent Events (SSE).

    Events:
      - {"chunk": "<delta>"} — model token deltas (for typewriter UI)
      - {"done": true, "humanity_score", "reasoning"} — final parsed result (Attempt saved)
      - {"error": "..."} — failure
    """
    api_key = os.environ.get("GROQ_API_KEY")
    if not api_key:
        return Response(
            {"error": "GROQ_API_KEY is not configured on the server."},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR,
        )

    scenario = (request.data.get("scenario") or "").strip()
    response_text = (request.data.get("response") or request.data.get("text") or "").strip()
    if not response_text:
        return Response(
            {"error": "response (or text) is required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    typing_ms, backspaces, pasted = _coerce_telemetry(request.data)
    user_content = _build_user_message(scenario, response_text, typing_ms, backspaces, pasted)
    model = os.environ.get("GROQ_MODEL", "llama-3.1-8b-instant")
    msg = [
        {"role": "system", "content": CERBERUS_SYSTEM},
        {"role": "user", "content": user_content},
    ]

    response = StreamingHttpResponse(
        _stream_groq_sse(msg, model, api_key, response_text),
        content_type="text/event-stream; charset=utf-8",
    )
    response["Cache-Control"] = "no-cache, no-transform"
    response["X-Accel-Buffering"] = "no"
    return response

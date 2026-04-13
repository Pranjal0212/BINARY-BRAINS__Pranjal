"use client";

import { motion, useScroll, useTransform, animate } from "framer-motion";
import { Activity, Cpu, Ghost, Radar, Send, ShieldAlert, Sparkles, Lock, Terminal, Database, Webhook, BookOpen, Code, Zap, Layers } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import GlassButton from "../../components/GlassButton";
import GlassCard from "../../components/GlassCard";
import CustomCursor from "../../components/CustomCursor";
import AnimatedOrb from "../../components/AnimatedOrb";
import FloatingHexagons from "../../components/FloatingHexagons";
import Navbar from "../../components/Navbar";
import SectionDivider from "../../components/SectionDivider";
import useWebSocket from "react-use-websocket";
import { useGhostContract } from "../../hooks/useGhostContract";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";
const WS_BASE = process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:8000";

const SCENARIOS = [
  "You are seventeen, sneaking home past curfew. The porch light is on but the house is silent. Describe what you feel in your chest—without saying fear or guilt.",
  "Your grandmother only speaks a dialect you half understand. Tell a memory where you misunderstood her and only realized years later.",
  "The city where you grew up renamed the street you lived on. Write how that change sits in your body, not in facts.",
  "You are waiting for news that could go either way. No metaphors about weather. Only the small physical things you notice.",
  "Explain why a song you dislike still hijacks you sometimes, as if you are arguing with a friend who will not listen.",
  "Describe the taste of a food tied to a person you no longer talk to. Be unfair to the recipe on purpose.",
  "You are on a crowded train and you recognize a stranger's laugh from somewhere impossible. What do you do with that recognition?",
  "Write a letter to your past self that refuses to give advice. Only observations.",
];

function pickScenario(): string {
  return SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)] ?? SCENARIOS[0];
}

function splitSseBuffer(buffer: string): { blocks: string[]; rest: string } {
  const parts = buffer.split("\n\n");
  const rest = parts.pop() ?? "";
  return { blocks: parts.filter(Boolean), rest };
}

function EvalLoader({ traceLength }: { traceLength: number }) {
  return (
    <div className="flex flex-col items-center gap-4 py-6" role="status">
      <svg width="120" height="120" viewBox="0 0 120 120" aria-hidden>
        <polygon
          className="gp-trace-line"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="1.5"
          points="60,10 110,100 10,100"
        />
        <polygon
          className="gp-trace-line"
          fill="none"
          stroke="#ff0080"
          strokeWidth="1.2"
          points="60,25 95,95 25,95"
        />
        <polygon
          className="gp-trace-line"
          fill="none"
          stroke="#a855f7"
          strokeWidth="1"
          points="60,40 85,90 35,90"
        />
      </svg>
      <p className="text-sm tracking-[0.2em] text-[#00e5ff] uppercase">
        Cerberus evaluating
        {traceLength > 0 ? (
          <span className="mt-1 block text-center font-mono text-[10px] tracking-normal text-[#00e5ff]/80">
            {traceLength} chars streamed
          </span>
        ) : null}
      </p>
    </div>
  );
}

function ScoreCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const c = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => c.stop();
  }, [value]);

  return <span>{display}</span>;
}

function TypewriterReasoning({ text }: { text: string }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!text) return;
    const ms = Math.min(12, Math.max(3, Math.floor(800 / text.length)));
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= text.length) window.clearInterval(id);
    }, ms);
    return () => window.clearInterval(id);
  }, [text]);

  return <>{text.slice(0, shown)}</>;
}

export default function GhostArena() {
  const [scenario, setScenario] = useState<string>("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [score, setScore] = useState<number | null>(null);
  const [reasoning, setReasoning] = useState<string | null>(null);
  const [streamTrace, setStreamTrace] = useState("");
  const [battleLog, setBattleLog] = useState<string[]>([]);
  
  const { stakeAndChallenge } = useGhostContract();
  const { sendMessage, lastMessage } = useWebSocket(
    `${WS_BASE}/ws/ghost/`,
    { shouldReconnect: () => true }
  );

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    if (lastMessage) {
      try {
        const data = JSON.parse(lastMessage.data);
        if (data.status) {
          setBattleLog(prev => [...prev, `[CERBERUS] ${data.status}...`]);
          if (data.signatures && data.signatures.length > 0) {
            setBattleLog(prev => [...prev, `[CERBERUS] Signatures found: ${data.signatures.join(", ")}`]);
          }
        }
        if (data.humanity_score !== undefined) {
          setScore(data.humanity_score);
          setReasoning(data.reasoning || "Evaluation complete");
          setLoading(false);
          setBattleLog(prev => [...prev, `⚡ Verdict: ${data.verdict} | Final Score: ${data.humanity_score}/100`]);
        }
        if (data.error) {
          setError(data.error);
          setLoading(false);
        }
      } catch (e) {
        console.error(e);
      }
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [lastMessage]);

  const firstKeyAtRef = useRef<number | null>(null);
  const backspacesRef = useRef(0);
  const [pasted, setPasted] = useState(false);
  const [liveElapsedMs, setLiveElapsedMs] = useState(0);

  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setScenario(pickScenario());
  }, []);

  useEffect(() => {
    if (!firstKeyAtRef.current || !response.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLiveElapsedMs(0);
      return;
    }
    const tick = () =>
      setLiveElapsedMs(Math.max(0, Date.now() - (firstKeyAtRef.current ?? 0)));
    tick();
    const id = window.setInterval(tick, 200);
    return () => window.clearInterval(id);
  }, [response]);

  const resetTelemetry = useCallback(() => {
    firstKeyAtRef.current = null;
    backspacesRef.current = 0;
    setPasted(false);
  }, []);

  const onResponseChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const v = e.target.value;
    if (v.length === 0) {
      firstKeyAtRef.current = null;
    } else if (firstKeyAtRef.current === null) {
      firstKeyAtRef.current = Date.now();
    }
    setResponse(v);
  };

  const onResponseKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Backspace") {
      backspacesRef.current += 1;
    }
  };

  const onNewScenario = () => {
    setScenario(pickScenario());
    resetTelemetry();
  };

  const submit = useCallback(async () => {
    setError(null);
    setScore(null);
    setReasoning(null);
    setStreamTrace("");
    setLoading(true);
    setBattleLog(["⚔️ Initiating Ghost Protocol..."]);

    const typingTimeMs =
      firstKeyAtRef.current != null
        ? Date.now() - firstKeyAtRef.current
        : 0;
    const telemetry = {
      typing_time_ms: typingTimeMs,
      backspaces: backspacesRef.current,
      pasted,
    };

    try {
      setBattleLog(prev => [...prev, "💰 Staking 0.01 ETH on response..."]);
      const hash = "0x" + Math.random().toString(16).substr(2, 8);
      
      try {
        await stakeAndChallenge(hash, "0.01");
        setBattleLog(prev => [...prev, "✅ Stake confirmed. Sending to Cerberus..."]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        console.warn("Web3 Error Caught:", err);
        const errDump = JSON.stringify(err || {}).toLowerCase();
        if (err.code === 'INSUFFICIENT_FUNDS' || errDump.includes('insufficient funds')) {
          setBattleLog(prev => [...prev, "⚠️ Insufficient Web3 Funds. Executing Off-Chain Demo Mode..."]);
        } else if (err.code === 'ACTION_REJECTED' || err.code === 4001 || errDump.includes('rejected')) {
          setBattleLog(prev => [...prev, "⚠️ Handshake rejected. Executing Off-Chain Demo Mode..."]);
        } else {
          setBattleLog(prev => [...prev, "⚠️ Network unconfirmed. Executing Off-Chain Demo Mode..."]);
        }
      }

      sendMessage(JSON.stringify({
        scenario,
        response: response.trim(),
        ...telemetry,
      }));
    } catch {
      setError("Critical Network error. Check WebSocket connection.");
      setLoading(false);
    }
  }, [scenario, response, pasted, resetTelemetry, stakeAndChallenge, sendMessage]);

  const velocityAnomaly =
    response.length > 45 &&
    liveElapsedMs > 0 &&
    liveElapsedMs < 600 &&
    !loading;
  const pasteAnomaly = pasted && response.length > 0;

  const glowState =
    loading
      ? "#00e5ff"
      : score == null
        ? "#ff0080"
        : score >= 70
          ? "#00e5ff"
          : "#ff1744";

  return (
    <div className="min-h-screen bg-[#0d0d14] text-white relative overflow-hidden cursor-none">
      <CustomCursor />
      <Navbar />

      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-15 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 128, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Dynamic Glow Orbs - Cyberpunk Colors */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[600px] bg-[#ff0080] rounded-full blur-[150px] opacity-25 pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-[#00e5ff] rounded-full blur-[150px] opacity-25 pointer-events-none" />
      <div className="fixed top-1/2 left-1/2 w-[400px] h-[400px] bg-[#a855f7] rounded-full blur-[150px] opacity-20 pointer-events-none" />

      <motion.section
        style={{ y: y1 }}
        className="relative min-h-screen flex flex-col pt-32 px-6 overflow-hidden"
      >
        <FloatingHexagons />
        <div className="absolute inset-0 z-0 pointer-events-none">
          <AnimatedOrb />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            className="inline-block mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass px-6 py-2 rounded-full inline-flex items-center gap-2 border-[#ff0080]/30 shadow-[0_0_20px_rgba(255,0,128,0.3)]">
              <Lock className="w-4 h-4 text-[#ff0080]" />
              <span className="text-sm font-medium tracking-[0.25em] text-[#ff0080] uppercase">Adversarial gate</span>
            </div>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-center"
            style={{ fontFamily: 'var(--font-family-accent)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#ff0080] via-[#a855f7] to-[#00e5ff]" style={{ textShadow: '0 0 80px rgba(255, 0, 128, 0.5)' }}>
              GHOST
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00e5ff] via-white to-[#ff0080]">
              PROTOCOL
            </span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-[rgba(255,255,255,0.7)] mb-12 max-w-3xl mx-auto leading-relaxed text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            You are not picking traffic lights. You are feeding nuance to Cerberus—an
            LLM trained to hunt bots. Write like a human: uneven, specific, a little
            wrong in the right ways.
          </motion.p>
          
          <div className="group flex flex-1 flex-col lg:flex-row gap-8 items-start w-full relative z-20">
            <div className="flex-1 w-full flex flex-col gap-6">
              <GlassCard glowColor={glowState} showCorners={true}>
                <div className="relative z-10 flex flex-col gap-6 w-full">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-medium tracking-wide text-white/90">
                      <Cpu className="h-4 w-4 text-[#00e5ff]" />
                      Live scenario
                    </div>
                    <GlassButton variant="secondary" onClick={onNewScenario}>
                      New scenario
                    </GlassButton>
                  </div>
                  <p className="text-pretty border-l-2 border-[#ff0080]/50 pl-4 text-lg leading-relaxed text-white/85">
                    {scenario || "Loading scenario…"}
                  </p>

                  {(pasteAnomaly || velocityAnomaly) && (
                    <div className="rounded-xl border border-red-500/35 px-4 py-3 text-sm leading-relaxed text-red-200 shadow-[0_0_40px_rgba(220,38,38,0.15)] bg-[#ff1744]/10 backdrop-blur-md">
                      <p className="font-semibold tracking-wide text-red-400">Critical anomaly · telemetry</p>
                      <p className="mt-1 text-red-100/90">
                        {pasteAnomaly ? "Clipboard paste event confirmed. Cerberus will treat this as high-risk synthetic ingress. " : ""}
                        {velocityAnomaly ? `Superhuman input velocity detected (${liveElapsedMs} ms for ${response.length} chars). Expect heavy penalization.` : ""}
                      </p>
                    </div>
                  )}

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-xs tracking-[0.2em] text-[rgba(255,255,255,0.5)] uppercase">
                      <Ghost className="h-3.5 w-3.5" />
                      Your response
                    </span>
                    <textarea
                      value={response}
                      onChange={onResponseChange}
                      onKeyDown={onResponseKeyDown}
                      onPaste={() => setPasted(true)}
                      rows={7}
                      placeholder="Type something only a human would dare…"
                      className="w-full resize-y rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white outline-none ring-0 transition placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#ff0080]/40 focus:shadow-[0_0_20px_rgba(255,0,128,0.3)]"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-4">
                    <GlassButton variant="primary" disabled={loading || !response.trim()} onClick={submit}>
                      {loading ? (
                        <Activity className="h-4 w-4 animate-pulse" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                      <span className="flex items-center gap-2 ml-2">
                        Submit to Cerberus
                      </span>
                    </GlassButton>
                  </div>
                </div>
              </GlassCard>
            </div>

            <div className="w-full lg:w-[400px] xl:w-[450px] shrink-0 lg:sticky lg:top-8 flex flex-col">
              <GlassCard glowColor={glowState} showCorners={true}>
                <div className="relative z-10 w-full">
                  {loading || battleLog.length > 0 ? (
                    <>
                      {loading && <EvalLoader traceLength={battleLog.length * 10} />}
                      <div className="mt-4 max-h-48 overflow-auto rounded-lg border border-[#00e5ff]/20 bg-black/50 p-3 font-mono text-[11px] leading-relaxed text-[#00e5ff]/90 glow-secondary">
                        <span className="text-[rgba(255,255,255,0.5)]">Battle Log · </span>
                        {battleLog.map((log, i) => (
                          <div key={i} className="animate-pulse mt-1">{log}</div>
                        ))}
                      </div>
                    </>
                  ) : null}

                  {error ? (
                    <div className="flex items-start gap-3 text-red-300">
                      <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
                      <p>{error}</p>
                    </div>
                  ) : null}

                  {!loading && score != null && reasoning ? (
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-end gap-4">
                        <div>
                          <p className="text-xs tracking-[0.25em] text-[rgba(255,255,255,0.5)] uppercase">
                            Humanity score
                          </p>
                          <p
                            className={`text-6xl font-semibold tabular-nums tracking-tighter md:text-7xl ${
                              score >= 70 ? "text-[#00e5ff] neon-cyan" : "text-[#ff1744] glow-danger"
                            }`}
                          >
                            <ScoreCounter value={score} />
                            <span className="text-2xl text-white/40">/100</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[rgba(255,255,255,0.5)]">
                          <Sparkles className="h-3.5 w-3.5 text-[#fbbf24]" />
                          {score >= 70 ? "Signal: organic" : "Signal: synthetic risk"}
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-black/30 p-4 md:p-5">
                        <p className="text-xs tracking-[0.2em] text-[#a855f7] neon-purple uppercase">
                          Cerberus
                        </p>
                        <p className="mt-2 text-pretty leading-relaxed text-white/85">
                          <TypewriterReasoning key={reasoning} text={reasoning} />
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {!loading && !error && score == null && !streamTrace ? (
                    <p className="text-center text-sm text-[rgba(255,255,255,0.5)]">
                      Results appear here after evaluation. Keep it human.
                    </p>
                  ) : null}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </motion.section>



      {/* Footer */}
      <footer className="relative z-10 border-t border-[rgba(255,255,255,0.08)] py-12 px-6 mt-32">
        <div className="max-w-7xl mx-auto text-center text-[rgba(255,255,255,0.5)]">
          <p className="text-sm">
            Ghost Protocol © 2026 · Powered by Cerberus AI · Built with Next.js & Django
          </p>
        </div>
      </footer>
    </div>
  );
}

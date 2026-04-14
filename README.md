# 👻 Ghost Protocol: Adversarial Proof-of-Humanity

**CODERUSH 2.0**

## 📖 Core Concept
A proof-of-humanity system where users must outwit an AI discriminator to prove biological intelligence. Unlike traditional CAPTCHAs (which bots now solve better than humans), **Ghost Protocol** inverts the paradigm: humans become the adversarial attackers, crafting responses that exploit the cognitive gaps between LLMs and biological minds.

**The Thesis:** What AI cannot fake, humans can create. By leveraging cultural nuance, emotional subtext, and intentional imperfection, humans prove sentience through creative failure modes that algorithms cannot easily replicate. "We didn't build a better CAPTCHA. We built a Turing Test that AI cannot pass."
 
---

## 🔬 System Architecture Overview

Ghost Protocol consists of a decoupled architecture with a sleek, interactive frontend interface and a precise, AI-powered backend evaluator.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                         GHOST PROTOCOL ARENA                            │
├─────────────────────────────────────────────────────────────────────────┤
│  HUMAN CHALLENGER                    vs.           AI DISCRIMINATOR     │
│  (Proving Sentience)                               (Defending the Gate) │
│                                                                         │
│  ┌─────────────────┐                              ┌─────────────────┐   │
│  │  User crafts    │─────Prompt + Human──────▶    │  Cerberus AI    │   │
│  │  prompt with    │      Signatures            │  (Groq Llama 3) │   │
│  │  hidden "human  │◀────Confidence Score──────   │                 │   │
│  │  signatures"    │      + Analysis            │  Multi-layer    │   │
│  │                 │                              │  Analysis       │   │
│  │  Goal: Fool AI  │                              │                 │   │
│  │  into HIGH      │                              │                 │   │
│  │  humanity score │                              │                 │   │
│  └─────────────────┘                              └─────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

### 🧠 The Defense System (Cerberus AI)

**Cerberus** is the AI Discriminator—the "judge" that decides if you're human or a bot, powered by **Llama 3.1 (8B)** via Groq's API. It performs multi-factor adversarial analysis:
1. **Statistical Head:** Checks for perfection. Bots tend to be "too perfect". Cerberus penalizes robotic structures and overly polished grammatical formations.
2. **Cultural Head:** Verifies abstract metaphors and cultural nuances that LLMs hallucinate or flatten.
3. **Emotional Head:** Analyzes emotional subtext versus literal meaning (humans imply; bots state explicitly). It rewards intentional human imperfections and vulnerability.

---

## 🛠️ Technology Stack

### Frontend (Port 3000)
- **Framework:** Next.js (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS, Glassmorphism UI
- **Animations:** Framer Motion (for scaling components, rotation effects, and dynamic lighting), Lucide React
- **Design Philosophy:** Deep space black, obsidian, striking typographic hierarchy, and terminal-style interactions.

### Backend (Port 8000)
- **Framework:** Python, Django, Django REST Framework (DRF)
- **Communications:** `django-cors-headers` for seamless API requests.
- **AI Integration:** Llama-3.1-8b-instant (via `groq` Python API).

---

## 🚀 Getting Started

### Prerequisites
- **Node.js 20+**
- **Python 3.10+**
- **[Groq API Key](https://console.groq.com/)**

### 1. Backend Setup (Django / Cerberus AI)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
# On macOS/Linux: source .venv/bin/activate

pip install -r requirements.txt
copy .env.example .env
# On macOS/Linux: cp .env.example .env
```
Edit the `.env` file and set your Groq API key:
```env
GROQ_API_KEY=gsk_your_actual_key_here
```

Initialize the database and start the backend:
```powershell
python manage.py migrate
python manage.py runserver 8000
```
**API Endpoint:** `POST http://localhost:8000/api/evaluate/`  
**Expected JSON body:** `{ "scenario": "...", "response": "..." }`

### 2. Frontend Setup (Next.js Arena)

Open a new terminal window:
```powershell
cd frontend
npm install
copy .env.example .env.local
# On macOS/Linux: cp .env.example .env.local
```

Ensure your `NEXT_PUBLIC_API_URL` is set to `http://localhost:8000` (it is by default), then start the frontend:
```powershell
npm run dev
```

Open `http://localhost:3000` in your browser. You can now engage with the Cerberus discriminator in the Dark Mode terminal.

### 3. Modifying the Groq Model

The backend is configured to use **`llama-3.1-8b-instant`** (the replacement for the retired `llama3-8b-8192`). If you need to upgrade or test a different model (e.g., a 70B variant), you can override this by adding `GROQ_MODEL=your-model-name` to your backend `.env` file.

---

## 🎭 The User Experience Flow

1. **The Scenario:** Upon loading, the system presents the user with a randomized, emotional, or culturally dense prompt.
2. **The Prompt Generation:** The human challenger must reply within the glassmorphic terminal. Using context collapse, intentional typos, inside cultural references, or emotional pivots works best.
3. **The Scan:** The UI transitions into a scanning phase (geometric tracers/pulse animations) while Django fetches the assessment from Llama 3 on Groq.
4. **The Verdict:** Cerberus computes the `humanity_score` (0-100) and displays a cold, analytical reasoning string explaining precisely *why* the user seems biological or artificial.

---

## 💡 Signatures of Humanity
To pass the Cerberus check, developers and players should experiment with:
- **The Flawed Reference:** Cite a cultural touchpoint but intentionally get an auxiliary detail wrong to mimic memory faults.
- **Emotional Pivots:** Jump suddenly between high and low-register emotions without smooth transitions.
- **Embodied Markers:** Use phrases indicating a physical presence ("Wait, my cat just stepped on the keyboard...").
- **Contextual Ellipsis:** Leave missing gaps in storytelling that another human would organically assume, something an LLM hates doing.

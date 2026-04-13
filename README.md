# BINARY-BRAINS__Pranjal
CODERUSH 2.0

## Ghost Protocol

Decoupled **Next.js** (port 3000) + **Django REST** (port 8000) proof-of-humanity demo. Responses are scored by **Cerberus** (Llama 3 via Groq).

## Prerequisites

- Node.js 20+
- Python 3.10+

## Backend (Django)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Edit .env and set GROQ_API_KEY from https://console.groq.com/
python manage.py migrate
python manage.py runserver 8000
```

API: `POST http://localhost:8000/api/evaluate/`  
JSON body: `{ "scenario": "...", "response": "..." }`

## Frontend (Next.js)

```powershell
cd frontend
npm install
copy .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. Optional: set `NEXT_PUBLIC_API_URL` if the API is not on `http://localhost:8000`.

## Groq model

The backend uses **`llama-3.1-8b-instant`** (Groq’s replacement for the retired `llama3-8b-8192`). Override with env var **`GROQ_MODEL`** if needed; see [Groq deprecations](https://console.groq.com/docs/deprecations).

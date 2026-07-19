# Axiom OS — The VC Brain

Merit-based venture pipeline: live GitHub network sourcing, 3-axis screening
(never averaged), thesis gating with explainable rejections, and trust-traced
investment memos that say "[Not Disclosed]" instead of guessing.

Built for HackNation Challenge 2 — "The VC Brain: Deploying $100K Checks in 24 Hours".

## Architecture
- `backend/` — FastAPI + NetworkX. Agent mesh (Founder / Market / Idea-vs-Market
  axes + Validator + Thesis gate), live GitHub public-API graph seeding,
  Tavily+Claude live founder enrichment, persistent Founder Memory.
- `frontend/` — Next.js 14 + Tailwind + d3-force. Bloomberg-depth,
  Notion-feel dashboard with Demo/Live mode toggle.

## Run locally
Backend:
    cd backend
    pip install -r requirements.txt
    uvicorn main:app --port 8000

Frontend (in a second terminal):
    cd frontend
    npm install
    npm run dev
    # open http://localhost:3000

Demo mode needs **no API keys**. Live mode uses:
- `GITHUB_TOKEN` — raises GitHub rate limit for network seeding (optional but recommended)
- `TAVILY_API_KEY` + `ANTHROPIC_API_KEY` — live founder search enrichment

Frontend -> backend URL is set via `NEXT_PUBLIC_API_BASE_URL`
(defaults to `http://localhost:8000`).

## Deploy
- Backend: Render (see `render.yaml` — persistent process; do NOT use
  serverless, the app keeps session state in memory).
- Frontend: Vercel, root directory `frontend/`, env var
  `NEXT_PUBLIC_API_BASE_URL=https://<your-render-service>.onrender.com`.

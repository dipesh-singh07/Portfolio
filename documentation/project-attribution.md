# Verified Project Attribution & Provenance

Every project presented in `src/data/portfolioData.ts` distinguishes original builds from forked contributions inspected directly against git commit history.

## Original Builds (Dipesh Singh)
1. **CineBook** (`dipesh-singh07/cinebook`) — Movie ticket booking platform using MongoDB `ClientSession` ACID transactions, atomic showtime seat locks, and HTTP `409` race conflict handling.
2. **LibraryFlow** (`dipesh-singh07/Library-Management`) — Full-stack circulation desk & student portal with Compare-And-Swap copy checkout (`NODE_ENV` test harness verified locally).
3. **HR Policy Assistant** (`dipesh-singh07/HR-Policy-Assistant`) — Deterministic (`T=0.0`) RAG assistant over a 79-page HR manual using ChromaDB, 1-indexed page citations, server-side excerpt checks, `"Not found"` refusals, and `5/5` passing automated exam tests.
4. **Smart Crop Management** (`dipesh-singh07/Crop_Management`) — Farm planning & profit estimator MERN + Vite + Tailwind app verified locally end-to-end across dashboard, planner, crops table, and profit views.
5. **Blinkit Quick-Commerce Clone** (`dipesh-singh07/Blinkit-Clone`) — Full-stack grocery cart/admin storefront; isolated local demo seeded cleanly without touching or exposing production credentials.
6. **QuickBite Restaurant Menu** (`dipesh-singh07/RestaurantMenu`) — Live Vercel MERN menu app with category + Veg-only filtering and JWT admin CRUD.
7. **MovieBox Explorer** (`dipesh-singh07/ps6-moviebox`) — Live Vercel React Router 7 + TVMaze API discovery SPA.

## Forked Repositories — Authored Contributions vs. Upstream
1. **GraphAI Assistant (`dipesh-singh07/PROJECT-2`, forked from `kvazir27-source/PROJECT-2`):**
   - **Upstream (`64f6f98`):** Extracted 110-page PDF corpus, 5 chunking strategies, ChromaDB persistence, FastAPI `/ask` session history, and standalone Three.js HTML graph client.
   - **Authored by Dipesh (`9b79cdf`):** Added integrated `GET /ui` route in FastAPI `server.py`, relaxed overly strict `requirements.txt` bounds, updated `.env` / Gemini 2.5 Flash configuration, and wrote setup documentation. Verified locally at `localhost:8100/ui`.
2. **Cross-Encoder RAG Tutor (`dipesh-singh07/BASIC-TUTOR`, forked from `kvazir27-source/BASIC-TUTOR`):**
   - **Upstream (`c206aa1`):** Built modular ingestion, ChromaDB vector indexing, Cross-Encoder reranking, and query scripts.
   - **Authored by Dipesh (`8fc3be8`):** Authored `pipeline.py` unified CLI (`--ingest`, `--chat`, `--query`), configurable `GEMINI_MODEL` environment settings, side-by-side Standard vs. Reranked `Hit@5` / `MRR@5` comparison in `evaluation.py`, and project README. Stage 1 local verification measured `Hit@5 = 100.0%` and `MRR@5 = 0.8667` on 55 indexed C++ chunks.

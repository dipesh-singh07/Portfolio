# Project & Repository Audit (`dipesh-singh07`)

> **Verification Sources:** `/Users/dipeshsingh/Documents/resume/resume.md`, `/Users/dipeshsingh/Documents/resume/Dipesh_Singh_Resume.html`, `/Users/dipeshsingh/Documents/resume/Library-Management/`, `/Users/dipeshsingh/Documents/resume/3d-portfolio-demo/`, live inspection of `https://www.dipeshsingh.in/` and `https://dipeshportfolio-three.vercel.app/`, and full inspection of all 56 public repositories on `https://github.com/dipesh-singh07`.

---

## 1. Key Findings & Discrepancies Resolved

1. **Existing `dipeshsingh.in` is severely outdated:** It lists only 3 older MERN projects (`Blinkit Clone`, `Crop Management System`, `Library Management System`), hides all GitHub links behind `"Repo Coming Soon"`, returns `404` on `/resume.pdf` and direct `/projects/*` loads, and omits all Generative AI / RAG projects, `CineBook`, `26 merged open-source PRs`, `204+ LeetCode`, and AKTU B.Tech education.
2. **Existing `dipeshportfolio-three.vercel.app` (`Portfolio` repo)** has empty arrays for `education`, `experience`, `achievements`, and `certifications`, exposed `"Edit"` buttons in the UI, and unrendered dynamic cards.
3. **Existing local `/Users/dipeshsingh/Documents/resume/3d-portfolio-demo`** is an unfinished `crz.studio`-inspired prototype (`LiquidChromeCanvas` flat quad shader) lacking GSAP/ScrollTrigger choreography, lacking Belgrade Arbor's multi-chapter spatial storytelling, and lacking real captured project screenshots.
4. **Fork Ownership Verified (`PROJECT-2` & `BASIC-TUTOR`):** Both are forks from `kjaid0341-creator/*`, and commit history confirms Dipesh (`dipesh-singh07`) authored meaningful feature commits in both (`9b79cdf` serving FastAPI `/ui` & docs in `PROJECT-2`; `8fc3be8` adding unified pipeline runner, config, dual-mode eval, and README in `BASIC-TUTOR`). We will clearly note collaborative/fork context accurately without inflating sole ownership.
5. **`xSTUDENT` Repo URL:** `github.com/dipesh-singh07/xSTUDENT` is 404; Dipesh's fork is `github.com/dipesh-singh07/try` (forked from `princecherry9905/xSTUDENT`), where Dipesh is credited in the README as **Backend Engineer** with merged PRs (`#47–#60`, e.g., `#50`, `#51`, `#53`, `#55`, `#56`, `#57`).

---

## 2. Verified Project Inventory (Prioritized for Portfolio Showcase)

### Tier 1 — Flagship Case Studies (Full Interactive Showcases with Real Screenshots / Architecture)

| # | Project | Category | Verified Tech Stack | Live Demo | GitHub Repo | Real Screenshots Available? |
|---|---|---|---|---|---|---|
| 01 | **CineBook** | Full-Stack / Transactional | React 18, Vite, Express 5, MongoDB, Mongoose, JWT (`HttpOnly`), Vitest, Supertest, `MongoMemoryReplSet` | `https://cinebook-virid-seven.vercel.app/` (Render API cold-starts ~20s) | `https://github.com/dipesh-singh07/cinebook` | **Yes** — 6 high-res desktop & mobile screenshots captured (`desktop-hero`, `desktop-catalog`, `desktop-movie-details`, `desktop-showtimes`, `desktop-seat-selection`, `mobile-landing`) |
| 02 | **LibraryFlow (`Library-Management`)** | Full-Stack / SaaS Portal | Node.js, Express 4, MongoDB, Mongoose 8, EJS, Helmet CSP, `qrcode`, `node:test`, Supertest | `https://library-management-urlv.onrender.com/` | `https://github.com/dipesh-singh07/Library-Management` | **Yes** — 5 high-res screenshots in local repo (`landing`, `student-dashboard`, `student-catalogue`, `librarian-desk`, `student-mobile`) |
| 03 | **HR Policy Assistant** | Generative AI / Zero-Hallucination RAG | Python, LangChain, ChromaDB, Google Gemini API, PyPDF, Streamlit | None (Streamlit app + CLI) | `https://github.com/dipesh-singh07/HR-Policy-Assistant` | **Yes** — 7 verified screenshots from GitHub repo (`q1_privilege_leave`–`q5_maternity_leave`, `guided-demo`, `unsupported`) |
| 04 | **GraphAI Assistant (`PROJECT-2`)** | Generative AI / RAG + 3D Web Client | Python, FastAPI, ChromaDB, LangChain, Gemini API, `tiktoken`, Three.js | None | `https://github.com/dipesh-singh07/PROJECT-2` | No live URL; can render interactive 3D graph/architecture diagram (explicitly labeled as Architecture, not fake screenshot) or capture locally if run |

### Tier 2 — Strong Supporting Builds (Archive / Split Explorer)

| # | Project | Category | Verified Tech Stack | Live Demo | GitHub Repo | Real Screenshots / Status |
|---|---|---|---|---|---|---|
| 05 | **Cross-Encoder RAG Tutor (`BASIC-TUTOR`)** | Generative AI / Retrieval Eval | Python, ChromaDB, `all-MiniLM-L6-v2`, `ms-marco-MiniLM-L-6-v2` Cross-Encoder, Gemini API | None | `https://github.com/dipesh-singh07/BASIC-TUTOR` | Architecture & benchmark flow (Hit Rate@K, MRR@K) |
| 06 | **Smart Crop Management (`Crop_Management`)** | Full-Stack / Agritech MVC | Node.js, Express, MongoDB, Mongoose, EJS, JWT, Open-Meteo API | None (`Deployment Pending`) | `https://github.com/dipesh-singh07/Crop_Management` | No screenshots in repo; can showcase verified MVC + 15-min weather cache architecture |
| 07 | **Blinkit Quick-Commerce Clone** | Full-Stack / 3-Role E-Commerce | Node.js, Express, MongoDB, Mongoose, EJS, JWT, `bcrypt` | `https://blinkit-clone-y2g5.onrender.com/` (currently unseeded DB on live Render) | `https://github.com/dipesh-singh07/Blinkit-Clone` | **Yes** — 3 live screenshots captured (`desktop-storefront`, `desktop-products`, `mobile-storefront`) |
| 08 | **RestaurantMenu (`QuickBite Cafe`)** | Full-Stack MERN | React 19, Vite, Express 5, MongoDB, Mongoose, JWT | `https://restaurant-menu-omega-teal.vercel.app/` (All 10 dishes live) | `https://github.com/dipesh-singh07/RestaurantMenu` | **Yes** — 3 live screenshots captured (`desktop-menu`, `desktop-veg-filter`, `mobile-menu`) |
| 09 | **MovieBox Explorer (`ps6-moviebox`)** | Frontend SPA / REST API | React 19, React Router 7, Vite, TVMaze REST API | `https://ps6-moviebox.vercel.app/` | `https://github.com/dipesh-singh07/ps6-moviebox` | **Yes** — 4 clean live screenshots captured (`desktop-home`, `desktop-shows`, `desktop-details`, `mobile-shows`) |

### Tier 3 — Excluded from Main Showcase (Early Practice / Utility Repos)
- `Gen-AI-Project-5---PDF-Reader` (small utility script), `QR-GENERATOR`, `rentBike`, `libraryManagementSystem` (superseded by `LibraryFlow`), `Snake-Game`, `Urban-Wear-2`, `wheater-project`, `WebD-assignment`, `WebDev-Sem2`, `Practice-Projects`, `Data-Science`.

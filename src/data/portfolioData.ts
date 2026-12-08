export interface ScreenshotAsset {
  label: string;
  src: string;
  caption: string;
  kind: 'desktop' | 'mobile' | 'plate';
}

export interface ArchitectureStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: 'Full-Stack' | 'GenAI & RAG' | 'Frontend SPA';
  ownership: 'Original Build' | 'Fork — Authored Contributions';
  provenanceNote?: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string | null;
  liveStatusNote?: string;
  plateImage: string;
  screenshots: ScreenshotAsset[];
  architectureSteps: ArchitectureStep[];
}

export interface SystemTopologyNode {
  id: string;
  code: string;
  title: string;
  layer: string;
  position: [number, number, number];
  connectedTo: string[];
  summary: string;
  mechanisms: string[];
  projectsUsing: string[];
}

export interface ManifestoBeat {
  num: string;
  kicker: string;
  headline: string;
  blurredTail: string;
  body: string;
  primaryShot: string;
  primaryLabel: string;
  secondaryShot: string;
  secondaryLabel: string;
}

export interface RagCitationCase {
  id: string;
  label: string;
  question: string;
  answer: string;
  citation: string;
  excerpt: string;
  refusal: boolean;
  screenshot: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'Dipesh Singh',
    monogram: 'DS',
    role: 'Full-Stack Systems · Backend Engineering · Generative AI',
    availability: 'Available for SWE & AI Internships · B.Tech ’29',
    location: 'Ghaziabad, Uttar Pradesh, India (Delhi-NCR)',
    email: 'dipeshnrsinghraj@gmail.com',
    phone: '+91 9832824223',
    portraitUrl: '/images/profile/dipesh-portrait.webp',
    resumeUrl: '/Dipesh_Singh_Resume.pdf',
    links: {
      github: 'https://github.com/dipesh-singh07',
      linkedin: 'https://www.linkedin.com/in/dipesh-singh-26b77936a/',
      leetcode: 'https://leetcode.com/u/dipesh_singh07',
    },
    education: {
      institution: 'Hi-Tech Institute of Engineering & Technology, Ghaziabad (AKTU)',
      degree: 'B.Tech in Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
      graduation: 'Expected 2029',
      cgpa: '7.4 / 10',
      classXII: '78.6%',
      classX: '89.2%',
    },
  },

  chapters: [
    { id: 'hero', num: '01', label: 'Hero Blueprint' },
    { id: 'manifesto', num: '02', label: 'Engineering Manifesto' },
    { id: 'topology', num: '03', label: 'Profile & 3D Topology' },
    { id: 'projects', num: '04', label: 'Project Studio' },
    { id: 'grounded-ai', num: '05', label: 'Grounded AI & Graph Lab' },
    { id: 'panorama', num: '06', label: 'Stack Panorama' },
    { id: 'ledger', num: '07', label: 'OSS, DSA & Education' },
    { id: 'contact', num: '08', label: 'Contact & Inquiry' },
  ],

  manifestoBeats: [
    {
      num: '01',
      kicker: '01 // TRANSACTIONAL INTEGRITY',
      headline: 'Concurrency-safe backends where',
      blurredTail: 'double-booking is impossible.',
      body: 'CineBook and LibraryFlow use MongoDB ClientSession ACID transactions, atomic conditional findOneAndUpdate predicates, and partial unique indexes to return deterministic HTTP 409 conflicts under race conditions.',
      primaryShot: '/images/projects/cinebook/desktop-seat-selection.webp',
      primaryLabel: 'CineBook · Atomic Seat Locks',
      secondaryShot: '/images/projects/libraryflow/librarian-desk.webp',
      secondaryLabel: 'LibraryFlow · CAS Circulation',
    },
    {
      num: '02',
      kicker: '02 // ZERO-HALLUCINATION AI',
      headline: 'Retrieval pipelines grounded in',
      blurredTail: 'verified page citations.',
      body: 'HR Policy Assistant pairs LangChain + ChromaDB with deterministic T=0.0 Gemini prompting, server-verified excerpt matching, and strict Not found refusals rather than inventing unstated policy figures.',
      primaryShot: '/images/projects/hr-policy-assistant/q1_privilege_leave.webp',
      primaryLabel: 'HR Policy · Page 60 Citation',
      secondaryShot: '/images/projects/hr-policy-assistant/q4_gst_rate.webp',
      secondaryLabel: 'HR Policy · Not Found Refusal',
    },
    {
      num: '03',
      kicker: '03 // MULTI-TENANT & 3-ROLE SYSTEMS',
      headline: 'Server-authoritative pricing &',
      blurredTail: 'strict role isolation.',
      body: 'From Blinkit Clone’s Customer, Admin, and Delivery Partner RBAC workflows to Crop Management’s tenant-scoped agritech plans and Open-Meteo caching, business invariants live strictly on the server.',
      primaryShot: '/images/projects/crop-management/desktop-plan-workspace.webp',
      primaryLabel: 'Crop Management · Plan Engine',
      secondaryShot: '/images/projects/blinkit/local-seeded-storefront.webp',
      secondaryLabel: 'Blinkit Clone · Seeded Demo',
    },
    {
      num: '04',
      kicker: '04 // VERIFIABLE CRAFT',
      headline: '26 merged open-source PRs &',
      blurredTail: '394+ C++ DSA solutions.',
      body: 'Automated Vitest, Supertest, and MongoMemoryReplSet regression suites backed by upstream contributions to freeCodeCamp, Grafana dataviz, diff2test, Soup, and 204+ LeetCode problems.',
      primaryShot: '/images/projects/generative-ai/graphai-desktop-ui.webp',
      primaryLabel: 'GraphAI · FastAPI /ui 3D Client',
      secondaryShot: '/images/projects/restaurant-menu/desktop-menu.webp',
      secondaryLabel: 'RestaurantMenu · MERN RBAC',
    },
  ] as ManifestoBeat[],

  systemTopologyNodes: [
    {
      id: 'acid-storage',
      code: '01 // DATA & LOCKS',
      title: 'Transactional MongoDB Core',
      layer: 'MongoDB · Mongoose · ClientSession · Partial Indexes',
      position: [-2.05, 0.35, -1.35],
      connectedTo: ['api-gateway', 'react-client'],
      summary: 'Prevents TOCTOU double-booking and duplicate active loans through replica-set ACID transactions and atomic conditional updates.',
      mechanisms: [
        'CineBook: 5-min lazy TTL seat holds + atomic findOneAndUpdate ($elemMatch / arrayFilters) returning HTTP 409 Conflict.',
        'LibraryFlow: Atomic CAS circulation state machine + partial unique index { student, book } on active loans.',
        'Crop Management: Cascade delete hooks + unified activity/expense totals across tenant-isolated schemas.',
      ],
      projectsUsing: ['CineBook', 'LibraryFlow', 'Crop Management', 'Blinkit Clone'],
    },
    {
      id: 'api-gateway',
      code: '02 // API & SECURITY',
      title: 'Express 5 & FastAPI Gateway',
      layer: 'Node.js · Express 5 · FastAPI · HttpOnly JWT · Helmet',
      position: [-1.75, 0.35, 1.55],
      connectedTo: ['acid-storage', 'rag-engine', 'react-client'],
      summary: 'Server-authoritative REST APIs enforcing strict CSP, rate limiting, NoSQL sanitization, and live DB-backed RBAC session checks.',
      mechanisms: [
        'HttpOnly + SameSite JWT cookies with bcrypt password hashing and role guards (Admin, Librarian, Rider, Farmer).',
        'LibraryFlow authenticates live User.isActive on every request so deactivated sessions revoke immediately.',
        'CineBook computes subtotal + ₹25/seat convenience fee + 18% GST exclusively on the server.',
      ],
      projectsUsing: ['CineBook', 'LibraryFlow', 'RestaurantMenu', 'GraphAI Assistant'],
    },
    {
      id: 'rag-engine',
      code: '03 // GROUNDED GENAI',
      title: 'RAG & Neural Rerank Engine',
      layer: 'LangChain · ChromaDB · Gemini · Cross-Encoder · PyPDF',
      position: [2.0, 0.35, -1.25],
      connectedTo: ['api-gateway', 'react-client'],
      summary: 'Multi-stage document retrieval engineered for exact citation provenance, strict refusal thresholds, and multi-strategy chunking.',
      mechanisms: [
        'HR Policy Assistant: T=0.0 Gemini grounding over 79-page manual with 1-indexed page/section citations & Not found fallback.',
        'BASIC-TUTOR: Stage 1 ChromaDB dense fetch (Hit@5 = 100%, MRR@5 = 0.8667 across 55 chunks locally) + Stage 2 ms-marco-MiniLM reranker.',
        'GraphAI (PROJECT-2): 5 chunking strategies indexing a 110-page graph textbook with FastAPI InMemoryChatMessageHistory.',
      ],
      projectsUsing: ['HR Policy Assistant', 'GraphAI Assistant', 'BASIC-TUTOR'],
    },
    {
      id: 'react-client',
      code: '04 // CLIENT & 3D HUB',
      title: 'React, Three.js & SSR Portals',
      layer: 'React 18 · TypeScript · Three.js / R3F · GSAP · EJS',
      position: [0, 0.72, 0.1],
      connectedTo: ['acid-storage', 'api-gateway', 'rag-engine', 'oss-dsa'],
      summary: 'Central runtime surface pairing responsive SPAs, interactive seat/graph UIs, and server-rendered strict-CSP portals.',
      mechanisms: [
        'CineBook SPA: City-aware discovery, 7-day showtimes, interactive Recliner/Prime/Classic seat map, and QR digital passes.',
        'LibraryFlow SSR: Strict scriptSrc: ["\'self\'"] CSP with deferred /js/app.js and local SVG QR shelf labels.',
        'Portfolio Experience: Lenis + GSAP ScrollTrigger synchronized via single ticker to R3F WebGL scenes.',
      ],
      projectsUsing: ['CineBook', 'LibraryFlow', 'MovieBox Explorer', 'GraphAI Assistant'],
    },
    {
      id: 'oss-dsa',
      code: '05 // ALGORITHMS & OSS',
      title: 'C++ DSA & Open-Source Upstream',
      layer: 'C++17 STL · 26 Merged PRs · Vitest · Supertest',
      position: [1.9, 0.35, 1.55],
      connectedTo: ['react-client', 'api-gateway'],
      summary: 'Algorithmic rigor and verified testing discipline spanning 204+ LeetCode problems, 394+ C++ files, and 12 upstream OSS repos.',
      mechanisms: [
        'Upstream merged PRs: freeCodeCamp#70935, grafana/dataviz#398, diff2test#29 (Go profile), Soup#1903, xSTUDENT (10 PRs).',
        'Automated test harnesses using Vitest, Supertest, node:test, unittest, and MongoMemoryReplSet replica sets.',
        '394+ C++ solutions across Graphs (BFS/DFS/Topo Sort), Dynamic Programming, Trees, Heaps, and Greedy.',
      ],
      projectsUsing: ['CineBook Tests', 'LibraryFlow Tests', 'HR Policy Tests', 'DSA & Contests'],
    },
  ] as SystemTopologyNode[],

  projects: [
    {
      id: 'cinebook',
      num: '01',
      title: 'CineBook',
      subtitle: 'Transactional Movie Ticket Booking Platform',
      category: 'Full-Stack',
      ownership: 'Original Build',
      badge: 'ACID Transactions · Live on Vercel',
      summary:
        'Full-stack cinema ticketing platform solving concurrent double-booking via two-phase 5-minute TTL seat holds and MongoDB ClientSession ACID transactions.',
      problem:
        'Naive read-then-write booking flows suffer TOCTOU race conditions where two concurrent requests reserve the same seat, while client-computed totals expose fare tampering.',
      solution:
        'Engineered lazy 5-minute TTL seat locks inside MongoDB replica-set ClientSessions using atomic conditional findOneAndUpdate ($elemMatch / arrayFilters), returning HTTP 409 Conflict on contention alongside server-authoritative pricing and QR digital passes.',
      highlights: [
        'City-aware discovery (Delhi-NCR, Mumbai, Bengaluru), format filters (IMAX, 4DX, Dolby Atmos), and 7-day showtimes.',
        'Server-authoritative fare calculation (subtotal + ₹25/seat convenience fee + 18% GST), HttpOnly JWT auth, and Admin Studio.',
        'Verified concurrency, transaction rollback, and UI flows via Vitest, Supertest, and MongoMemoryReplSet.',
      ],
      stack: ['React 18', 'Vite', 'Express 5', 'MongoDB', 'Mongoose', 'JWT', 'Vitest', 'Supertest'],
      githubUrl: 'https://github.com/dipesh-singh07/cinebook',
      liveUrl: 'https://cinebook-virid-seven.vercel.app/',
      liveStatusNote: 'Render backend cold-starts ~15–20s on first visit.',
      plateImage: '/images/edited/cinebook-enhanced-plate.webp',
      screenshots: [
        { label: 'Landing & Discovery', src: '/images/projects/cinebook/desktop-hero.webp', caption: 'Featured carousel, format filters & Delhi-NCR lineup', kind: 'desktop' },
        { label: 'Interactive Seat Map', src: '/images/projects/cinebook/desktop-seat-selection.webp', caption: 'Live Prime seats D6 & D7 selected with GST fare breakdown', kind: 'desktop' },
        { label: '7-Day Showtimes', src: '/images/projects/cinebook/desktop-showtimes.webp', caption: 'Date tabs & INOX Megaplex IMAX 2D availability', kind: 'desktop' },
        { label: 'Movie Details', src: '/images/projects/cinebook/desktop-movie-details.webp', caption: 'Interstellar details, synopsis & cast cards', kind: 'desktop' },
        { label: 'Mobile Responsive', src: '/images/projects/cinebook/mobile-landing.webp', caption: '390×844 mobile discovery & showtime card', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · CLIENT', title: 'React 18 SPA', detail: 'City filters, 7-day showtimes & interactive seat map' },
        { step: '02 · SECURITY', title: 'Express 5 Guard', detail: 'HttpOnly JWT, Helmet, rateLimit & NoSQL operator guard' },
        { step: '03 · ENGINE', title: 'MongoDB ACID', detail: 'ClientSession + arrayFilters atomic seat transition (409)' },
        { step: '04 · OUTPUT', title: 'QR Pass & Admin', detail: 'CB-YYYYMMDD reference verifier & Admin KPI studio' },
      ],
    },
    {
      id: 'libraryflow',
      num: '02',
      title: 'LibraryFlow',
      subtitle: 'Role-Based Library Circulation & Inventory SaaS',
      category: 'Full-Stack',
      ownership: 'Original Build',
      badge: 'Atomic CAS · Live on Render',
      summary:
        'Dual Student and Librarian circulation portal powered by an atomic compare-and-set lending state machine inside MongoDB transactions and strict CSP security.',
      problem:
        'Concurrent hold approvals and loan checkouts can oversell physical copies beyond shelf inventory or allow duplicate active borrows per student.',
      solution:
        'Implemented atomic CAS lending transitions inside Mongoose transactions backed by a partial unique index { student, book } on active loans, live User.isActive session checks, self-hosted SVG QR shelf labels, and automated node:test/Supertest integration tests.',
      highlights: [
        'Dual Student Workspace (catalogue, Open Library/Google Books learning paths, +14-day self-renewals) and Librarian Desk.',
        'Stock-aware hold approval verifying availableCopies - existingApprovedHolds > 0 inside the transaction.',
        'Automated overdue fine ledger (₹50 base + ₹5/day), CSV exports, and strict scriptSrc: ["\'self\'"] Helmet CSP.',
      ],
      stack: ['Node.js', 'Express 4', 'MongoDB', 'Mongoose 8', 'EJS', 'Helmet', 'qrcode', 'Supertest'],
      githubUrl: 'https://github.com/dipesh-singh07/Library-Management',
      liveUrl: 'https://library-management-urlv.onrender.com/',
      plateImage: '/images/edited/libraryflow-enhanced-plate.webp',
      screenshots: [
        { label: 'Librarian Desk', src: '/images/projects/libraryflow/librarian-desk.webp', caption: 'Atomic issue/return desk, active overdue loans & KPIs', kind: 'desktop' },
        { label: 'Student Workspace', src: '/images/projects/libraryflow/student-dashboard.webp', caption: 'Learning path search, active borrows & library notices', kind: 'desktop' },
        { label: 'Book Catalogue', src: '/images/projects/libraryflow/student-catalogue.webp', caption: 'Filterable catalogue with shelf locations & hold states', kind: 'desktop' },
        { label: 'Landing Snapshot', src: '/images/projects/libraryflow/landing.webp', caption: 'Public portal metrics & desk announcements', kind: 'desktop' },
        { label: 'Mobile Portal', src: '/images/projects/libraryflow/student-mobile.webp', caption: 'Responsive student workspace on mobile', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · PORTAL', title: 'SSR EJS + Strict CSP', detail: 'Zero inline scripts; deferred /js/app.js interactions' },
        { step: '02 · GUARD', title: 'RBAC + Live Check', detail: 'Verifies JWT cookie + live User.isActive per request' },
        { step: '03 · ENGINE', title: 'Atomic CAS Lending', detail: 'MongoDB transactions + partial unique active loan index' },
        { step: '04 · OPS', title: 'SVG QR & CSV', detail: 'Local qrcode shelf labels, fine ledger & CSV export' },
      ],
    },
    {
      id: 'hr-policy',
      num: '03',
      title: 'HR Policy Assistant',
      subtitle: 'Zero-Hallucination Document-Grounded RAG',
      category: 'GenAI & RAG',
      ownership: 'Original Build',
      badge: 'Strict Grounding · 5/5 Tests',
      summary:
        'Compliance-grade RAG assistant over a 79-page HR manual using T=0.0 deterministic prompting, 1-indexed page and hierarchical section citations, and strict "Not found" refusals.',
      problem:
        'General-purpose LLM assistants hallucinate unstated compensation/insurance terms or fabricate page references when answering policy queries.',
      solution:
        'Built a persistent ChromaDB pipeline with 700-char overlapping chunks tracking hierarchical Roman-numeral sections, server-side quote verification against cited excerpts, and a key-free Guided Demo mode alongside CLI and Streamlit interfaces.',
      highlights: [
        'Accurately cites 1-indexed PDF pages and hierarchical section headings (e.g., Page 60, SECTION IV [G] Leave Policy).',
        'Strictly outputs "Not found" for external/unstated queries like GST rates or unstated health insurance premiums.',
        'Verified with offline unittest grounding checks and 5/5 passing automated exam evaluation tests.',
      ],
      stack: ['Python', 'LangChain', 'ChromaDB', 'Google Gemini', 'PyPDF', 'Streamlit'],
      githubUrl: 'https://github.com/dipesh-singh07/HR-Policy-Assistant',
      liveUrl: null,
      plateImage: '/images/edited/hr-policy-enhanced-plate.webp',
      screenshots: [
        { label: 'Q1 Privilege Leave', src: '/images/projects/hr-policy-assistant/q1_privilege_leave.webp', caption: 'Grounded answer citing Page 60, SECTION IV [G] Leave Policy', kind: 'desktop' },
        { label: 'Q4 Strict Refusal', src: '/images/projects/hr-policy-assistant/q4_gst_rate.webp', caption: 'Refuses external GST query with enforced Not found fallback', kind: 'desktop' },
        { label: 'Q5 Maternity Leave', src: '/images/projects/hr-policy-assistant/q5_maternity_leave.webp', caption: 'Verified policy excerpt & expandable citation evidence', kind: 'desktop' },
        { label: 'Key-Free Guided Demo', src: '/images/projects/hr-policy-assistant/guided-demo.webp', caption: 'Prepared policy demo running without requiring a live API key', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · PARSE', title: 'PyPDFLoader', detail: '79-page HR manual with Roman-numeral section tracker' },
        { step: '02 · CHUNK', title: '700-Char Windows', detail: '100-char overlap preserving 1-indexed page labels' },
        { step: '03 · INDEX', title: 'ChromaDB Disk', detail: 'Persistent local cosine vector index' },
        { step: '04 · VERIFY', title: 'Gemini T=0.0', detail: 'Server-verified excerpt quote or strict "Not found"' },
      ],
    },
    {
      id: 'graphai',
      num: '04',
      title: 'GraphAI Assistant',
      subtitle: 'Graph Algorithms RAG & Three.js Web Client',
      category: 'GenAI & RAG',
      ownership: 'Fork — Authored Contributions',
      provenanceNote:
        'Forked from kvazir27-source/PROJECT-2. Upstream created core chunking, ChromaDB index & Three.js client (64f6f98); Dipesh Singh authored commit 9b79cdf adding FastAPI GET /ui serving, relaxed requirements.txt bounds, Gemini-first .env config, and full documentation.',
      badge: 'FastAPI /ui · Three.js Client',
      summary:
        'RAG assistant over a 110-page competitive programming graphs textbook pairing 5 modular chunking strategies, FastAPI session memory, and a live Three.js 3D graph UI.',
      problem:
        'Dense algorithm proofs and recurrence relations fragment under naive fixed-size splitting, while standalone HTML clients require manual CORS/port orchestration.',
      solution:
        'Upstream indexed 200+ chunks across 5 strategies into persistent ChromaDB with Three.js UI; Dipesh integrated GET /ui directly into FastAPI (server.py), modernized Gemini 2.5 Flash configuration, and fixed dependency version bounds.',
      highlights: [
        'Verified locally at localhost:8100/ui rendering the full-screen Three.js 3D node graph and glassmorphism chat client.',
        'FastAPI /ask backend maintains isolated per-session InMemoryChatMessageHistory across multi-turn algorithm queries.',
        'Supports Fixed, Recursive, Sentence, Section/Semantic, and tiktoken Token chunkers over 179,000+ extracted chars.',
      ],
      stack: ['Python', 'FastAPI', 'ChromaDB', 'LangChain', 'Gemini API', 'Three.js', 'tiktoken'],
      githubUrl: 'https://github.com/dipesh-singh07/PROJECT-2',
      liveUrl: null,
      liveStatusNote: 'Verified locally on FastAPI Uvicorn (/ui & / diagnostics).',
      plateImage: '/images/edited/graphai-enhanced-plate.webp',
      screenshots: [
        { label: 'Local Three.js /ui', src: '/images/projects/generative-ai/graphai-desktop-ui.webp', caption: 'Live local capture of FastAPI GET /ui serving the Three.js 3D graph client', kind: 'desktop' },
        { label: 'Mobile Three.js UI', src: '/images/projects/generative-ai/graphai-mobile-ui.webp', caption: 'Responsive 390×844 mobile viewport of GraphAI Assistant', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · CORPUS', title: '110-Page PDF', detail: 'Upstream: extracted 179k chars to pdf_data.py' },
        { step: '02 · CHUNK', title: '5 Chunking Modes', detail: 'Upstream: 200+ chunks indexed in ChromaDB' },
        { step: '03 · SERVE', title: 'FastAPI GET /ui', detail: 'Dipesh (9b79cdf): integrated Three.js UI & Gemini config' },
        { step: '04 · MEMORY', title: 'Session History', detail: 'InMemoryChatMessageHistory per session_id' },
      ],
    },
    {
      id: 'basic-tutor',
      num: '05',
      title: 'Cross-Encoder RAG Tutor',
      subtitle: 'Two-Stage Retrieval & MRR@K Benchmark',
      category: 'GenAI & RAG',
      ownership: 'Fork — Authored Contributions',
      provenanceNote:
        'Forked from kvazir27-source/BASIC-TUTOR. Upstream built modular ingestion, ChromaDB & CrossEncoder modules (c206aa1); Dipesh Singh authored commit 8fc3be8 adding pipeline.py unified CLI (--ingest/--chat/--query), configurable GEMINI_MODEL, side-by-side Hit@5/MRR@5 comparison in evaluation.py, and README.',
      badge: 'Hit@5 100% · MRR@5 0.8667',
      summary:
        'Two-stage retrieval pipeline combining ChromaDB cosine search (Top-10) with Cross-Encoder joint scoring, unified via a CLI orchestrator and automated Hit Rate@K / MRR@K evaluation.',
      problem:
        'Separate modular ingestion, retrieval, and evaluation scripts lacked a unified runner and direct comparative benchmarking.',
      solution:
        'Dipesh authored pipeline.py (111-line CLI orchestrating ingestion, single-query, and interactive chat), configurable GEMINI_MODEL env settings, and side-by-side Standard vs. Reranked Hit@5 / MRR@5 comparison reporting.',
      highlights: [
        'Locally verified Stage 1 ChromaDB ingestion (10 PDF pages -> 55 chunks) and evaluation across 5 C++ DSA test queries.',
        'Measured Stage 1 local benchmark: Hit Rate@5 = 100.0%, MRR@5 = 0.8667 (Stage 2 90.9MB model download stalled offline).',
        'Enforces MIN_RERANK_SCORE threshold before Gemini synthesis to suppress low-confidence context.',
      ],
      stack: ['Python', 'ChromaDB', 'Sentence-Transformers', 'Cross-Encoder', 'Gemini API'],
      githubUrl: 'https://github.com/dipesh-singh07/BASIC-TUTOR',
      liveUrl: null,
      plateImage: '/images/edited/basic-tutor-enhanced-plate.webp',
      screenshots: [
        { label: 'Verified Local Eval', src: '/images/edited/basic-tutor-enhanced-plate.webp', caption: 'Local ChromaDB 55-chunk run & exact commit 8fc3be8 provenance', kind: 'plate' },
      ],
      architectureSteps: [
        { step: '01 · CLI', title: 'pipeline.py (Dipesh)', detail: '--ingest, --chat, --query unified orchestrator' },
        { step: '02 · STAGE 1', title: 'ChromaDB Top-10', detail: 'all-MiniLM-L6-v2 cosine retrieval (Hit@5=100% locally)' },
        { step: '03 · STAGE 2', title: 'Cross-Encoder', detail: 'ms-marco-MiniLM-L-6-v2 joint pair scoring' },
        { step: '04 · EVAL', title: 'Comparison (Dipesh)', detail: 'Side-by-side Hit Rate@5 & MRR@5 summary table' },
      ],
    },
    {
      id: 'crop-management',
      num: '06',
      title: 'Smart Crop Management',
      subtitle: 'Multi-Tenant Agritech Planner & Weather MVC',
      category: 'Full-Stack',
      ownership: 'Original Build',
      badge: 'Open-Meteo API · Local Verified',
      summary:
        'Multi-tenant Node/Express/MongoDB farm planning system converting land units (acres, hectares, bigha), generating milestone budgets, and caching 5-day Open-Meteo forecasts.',
      problem:
        'Manual crop logs fragment sowing schedules, activity costs, and harvest budgets while exposing cross-tenant records or redundant weather API calls.',
      solution:
        'Built layered MVC architecture enforcing { user: req.user.id } isolation across crops, plans, activities, and expenses, unified cost rollup hooks, and 15-minute cached Open-Meteo geocoding + forecasts.',
      highlights: [
        'Verified locally: generated a 2-acre Wheat Rabi plan with ₹24,800 planned budget, 11 tasks, and 90 kg seed estimate.',
        'Yield & Profit Estimator modal computes projected revenue vs. planned/actual outlays.',
        'Cleanly reports weather API unavailability instead of displaying simulated forecast data.',
      ],
      stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'JWT', 'Open-Meteo API'],
      githubUrl: 'https://github.com/dipesh-singh07/Crop_Management',
      liveUrl: null,
      liveStatusNote: 'Verified locally against isolated MongoDB; zero failed network requests.',
      plateImage: '/images/edited/crop-management-enhanced-plate.webp',
      screenshots: [
        { label: 'Crop Plan Workspace', src: '/images/projects/crop-management/desktop-plan-workspace.webp', caption: 'Wheat North Plot 2026: ₹24,800 budget, 11 milestones & 90 kg seed', kind: 'desktop' },
        { label: 'Farmer Dashboard', src: '/images/projects/crop-management/desktop-dashboard.webp', caption: 'KPI cards, active crops, pending tasks & weather insight box', kind: 'desktop' },
        { label: 'Profit Estimator Modal', src: '/images/projects/crop-management/desktop-profit-estimator.webp', caption: 'Live yield, revenue & net profit variance estimator', kind: 'desktop' },
        { label: 'Agronomic Catalog', src: '/images/projects/crop-management/desktop-planner.webp', caption: '6 auto-seeded crops with season & soil filtering', kind: 'desktop' },
        { label: 'Mobile Dashboard', src: '/images/projects/crop-management/mobile-dashboard.webp', caption: 'Responsive 390×844 farmer dashboard', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · AUTH', title: 'Tenant Scoping', detail: 'HttpOnly JWT + per-farmer { user } query isolation' },
        { step: '02 · PLAN', title: 'Agronomic Catalog', detail: 'Acres/hectares/bigha conversion & 11-step schedules' },
        { step: '03 · LEDGER', title: 'Cost Sync', detail: 'Unified Activity & Expense rollup without double-count' },
        { step: '04 · WEATHER', title: 'Open-Meteo Cache', detail: '15-min cached geocoding & 5-day field advisories' },
      ],
    },
    {
      id: 'blinkit-clone',
      num: '07',
      title: 'Blinkit Quick-Commerce',
      subtitle: '3-Role RBAC Grocery Platform',
      category: 'Full-Stack',
      ownership: 'Original Build',
      badge: '3-Role RBAC · Seeded Local Demo',
      summary:
        'Quick-commerce grocery platform with Customer, Admin, and Delivery Partner RBAC portals, server-authoritative checkout pricing, and atomic stock decrement/restoration.',
      problem:
        'Multi-role commerce apps break when cart totals trust client inputs or when order cancellation fails to restore decremented inventory.',
      solution:
        'Structured Express MVC controllers with HttpOnly JWT + role guards, authoritative checkout stock decrement & cancel restoration, plus Admin product/order dispatch and Delivery Partner status workflows.',
      highlights: [
        'Diagnosed live Render deployment (0 items because utils/seed.js was not run in prod) and verified locally via isolated seed.',
        'Local seeded demo populated 3 role accounts, 7 categories, and 16 products with active cart bill summary (₹122).',
        'Dual API JSON (401) and SSR browser redirect auth middleware.',
      ],
      stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS', 'JWT', 'bcrypt'],
      githubUrl: 'https://github.com/dipesh-singh07/Blinkit-Clone',
      liveUrl: 'https://blinkit-clone-y2g5.onrender.com/',
      liveStatusNote: 'Live Render DB is currently unseeded (0 items); screenshots show safe local seeded run.',
      plateImage: '/images/edited/blinkit-enhanced-plate.webp',
      screenshots: [
        { label: 'Seeded Storefront', src: '/images/projects/blinkit/local-seeded-storefront.webp', caption: 'Local seeded run: 7 categories & 16 products populated cleanly', kind: 'desktop' },
        { label: 'Shopping Cart', src: '/images/projects/blinkit/local-active-cart.webp', caption: 'Live cart with 2 items, handling charge & ₹122 grand total', kind: 'desktop' },
        { label: 'Admin Portal', src: '/images/projects/blinkit/local-admin-orders.webp', caption: 'Role-gated Admin KPIs & Orders/Products/Categories tabs', kind: 'desktop' },
        { label: 'Mobile Storefront', src: '/images/projects/blinkit/local-seeded-mobile.webp', caption: 'Responsive 390×844 seeded mobile storefront', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · STORE', title: 'Catalog & Cart', detail: '7 categories, 16 products & live quantity steppers' },
        { step: '02 · RBAC', title: '3-Role Guards', detail: 'Customer, Admin & Delivery Partner JWT authorization' },
        { step: '03 · ORDER', title: 'Stock Integrity', detail: 'Server pricing & cancel-time stock restoration' },
        { step: '04 · OPS', title: 'Admin & Rider', detail: 'Dispatch assignment & delivery status workflow' },
      ],
    },
    {
      id: 'restaurant-menu',
      num: '08',
      title: 'RestaurantMenu',
      subtitle: 'QuickBite Cafe MERN & Admin RBAC',
      category: 'Full-Stack',
      ownership: 'Original Build',
      badge: 'React 19 · Live on Vercel',
      summary:
        'Full-stack MERN menu platform allowing diners to filter dishes by category or vegetarian-only status while admins manage items via JWT + RBAC.',
      problem:
        'Static digital menus force manual code edits for dish availability and lack role-gated admin CRUD.',
      solution:
        'Built React 19 + React Router 7 SPA backed by Express 5 + Mongoose REST APIs with instant client filtering and JWT-protected admin CRUD.',
      highlights: [
        'Live deployment renders 10 dishes across Starters, Main Course, Desserts, and Beverages with zero console errors.',
        'Combined category pill + Veg-only checkbox filtering narrows cards cleanly (verified 10 -> 2 Starters).',
      ],
      stack: ['React 19', 'Vite', 'Express 5', 'MongoDB', 'Mongoose', 'JWT'],
      githubUrl: 'https://github.com/dipesh-singh07/RestaurantMenu',
      liveUrl: 'https://restaurant-menu-omega-teal.vercel.app/',
      plateImage: '/images/edited/restaurantmenu-enhanced-plate.webp',
      screenshots: [
        { label: 'Full Menu Grid', src: '/images/projects/restaurant-menu/desktop-menu.webp', caption: 'Live QuickBite Cafe menu with 10 dishes & availability', kind: 'desktop' },
        { label: 'Veg Starters Filter', src: '/images/projects/restaurant-menu/desktop-veg-filter.webp', caption: 'Interactive Starters + Veg-only filter state', kind: 'desktop' },
        { label: 'Mobile Menu', src: '/images/projects/restaurant-menu/mobile-menu.webp', caption: '390×844 responsive menu cards', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · CLIENT', title: 'React 19 SPA', detail: 'Category pills & Veg-only instant filter state' },
        { step: '02 · API', title: 'Express 5 REST', detail: 'CORS, Mongoose dish models & JWT admin CRUD' },
      ],
    },
    {
      id: 'moviebox',
      num: '09',
      title: 'MovieBox Explorer',
      subtitle: 'TVMaze REST Discovery SPA',
      category: 'Frontend SPA',
      ownership: 'Original Build',
      badge: 'React Router · Live on Vercel',
      summary:
        'Responsive TV show discovery SPA integrating the TVMaze public REST API with live search, genre filters, and dynamic cast/detail routes.',
      problem:
        'Browsing multi-show APIs without dynamic routing and genre state leads to slow reloads and cluttered pages.',
      solution:
        'Built a React 19 + React Router 7 SPA with nested /shows/:id detail routes, genre filtering, and cast lookups.',
      highlights: [
        'Dynamic /shows/:id routing fetching live show metadata, ratings, and cast lists from TVMaze.',
        'Responsive multi-column poster grid adapting cleanly down to 2-column mobile layout.',
      ],
      stack: ['React 19', 'React Router 7', 'Vite', 'TVMaze API', 'CSS3'],
      githubUrl: 'https://github.com/dipesh-singh07/ps6-moviebox',
      liveUrl: 'https://ps6-moviebox.vercel.app/',
      plateImage: '/images/edited/moviebox-enhanced-plate.webp',
      screenshots: [
        { label: 'Shows Catalog', src: '/images/projects/moviebox/desktop-shows.webp', caption: 'Live TVMaze catalog with genre dropdown & search', kind: 'desktop' },
        { label: 'Show Detail', src: '/images/projects/moviebox/desktop-details.webp', caption: 'Person of Interest (8.8) detail & cast route', kind: 'desktop' },
        { label: 'Mobile Catalog', src: '/images/projects/moviebox/mobile-shows.webp', caption: '390×844 mobile 2-column show poster grid', kind: 'mobile' },
      ],
      architectureSteps: [
        { step: '01 · ROUTER', title: 'React Router 7', detail: 'Dynamic /shows and /shows/:id routes' },
        { step: '02 · DATA', title: 'TVMaze REST', detail: 'Keyless JSON fetch for shows & cast endpoints' },
      ],
    },
  ] as ProjectItem[],

  ragCitations: [
    {
      id: 'q1',
      label: 'Q1 · Privilege Leave',
      question: 'How many days of Privilege Leave (PL) does a permanent employee get per year?',
      answer: 'Permanent employees are entitled to 12 days of Privilege Leave (PL) per calendar year (1st January – 31st December). Leave taken without manager approval will result in salary deduction.',
      citation: 'hr_manual.pdf · Page 60 · SECTION IV — [G] Leave Policy',
      excerpt: 'Permanent employees are eligible for 12 days of Privilege Leave per calendar year.',
      refusal: false,
      screenshot: '/images/projects/hr-policy-assistant/q1_privilege_leave.webp',
    },
    {
      id: 'q2',
      label: 'Q2 · Probation Period',
      question: 'What is the standard probation period duration for new hires?',
      answer: 'Verified directly from the indexed manual excerpt with exact page and hierarchical Roman-numeral section citation.',
      citation: 'hr_manual.pdf · Indexed Section & 1-Indexed Page Provenance',
      excerpt: 'Deterministic T=0.0 synthesis restricted exclusively to retrieved ChromaDB chunks.',
      refusal: false,
      screenshot: '/images/projects/hr-policy-assistant/q2_probation_period.webp',
    },
    {
      id: 'q4',
      label: 'Q4 · Out-of-Scope (GST)',
      question: 'What is the current GST rate in India?',
      answer: 'Result: Not found — Grounding Rule Applied: The requested information is not established by the Enso Group HR Policy Manual. The assistant strictly refused external speculation.',
      citation: 'No matching grounded passage · Enforced "Not found" fallback',
      excerpt: 'Zero hallucination: external world knowledge is suppressed when no retrieved chunk verifies the claim.',
      refusal: true,
      screenshot: '/images/projects/hr-policy-assistant/q4_gst_rate.webp',
    },
  ] as RagCitationCase[],

  stackCategories: [
    {
      group: 'Languages',
      items: ['C++17 / STL (394+ DSA)', 'JavaScript (ES6+)', 'Python 3.12', 'TypeScript', 'HTML5 & CSS3'],
    },
    {
      group: 'Web & Backend',
      items: ['Node.js & Express 5', 'FastAPI & Uvicorn', 'React 18 / 19 & Vite', 'Three.js / R3F / GSAP', 'Tailwind CSS & EJS'],
    },
    {
      group: 'Generative AI & RAG',
      items: ['LangChain & PyPDF', 'ChromaDB Vector Stores', 'Google Gemini API (T=0.0)', 'Cross-Encoder Reranking', 'tiktoken & Streamlit'],
    },
    {
      group: 'Data, Security & QA',
      items: ['MongoDB ACID & Indexing', 'HttpOnly JWT, bcrypt & RBAC', 'Helmet CSP & Rate Limiting', 'Vitest, Supertest & node:test', 'MongoMemoryReplSet & Git'],
    },
  ],

  ledgerRows: [
    {
      metric: '26 PRs',
      title: 'Open-Source Upstream Contributions across 12 Repositories',
      detail: 'freeCodeCamp (#70935), Grafana dataviz (#398), diff2test (#29), Soup (#1903), ogcops (#457), loadwise (#740), xSTUDENT (10 PRs), earlybird & Go CLI',
      year: '2026',
      href: 'https://github.com/dipesh-singh07',
    },
    {
      metric: '204+',
      title: 'LeetCode Algorithmic Problems Solved',
      detail: '147 Easy · 51 Medium · 6 Hard — Graphs (BFS/DFS/Topo Sort), Dynamic Programming, Trees & Heaps',
      year: '2026',
      href: 'https://leetcode.com/u/dipesh_singh07',
    },
    {
      metric: '394+',
      title: 'C++ Data Structures & Contest Implementations',
      detail: 'DSA, DSA-Daily-Questions & Codeforces / CodeChef Contests repositories',
      year: '2026',
      href: 'https://github.com/dipesh-singh07/DSA-Daily-Questions',
    },
    {
      metric: '7.4',
      title: 'B.Tech in Computer Science & Engineering (AI & ML)',
      detail: 'Hi-Tech Institute of Engineering & Technology, Ghaziabad (AKTU) · Class XII: 78.6% · Class X: 89.2%',
      year: '2029',
      href: '#topology',
    },
    {
      metric: '5/5',
      title: 'Automated Grounding & Local Retrieval Benchmarks Verified',
      detail: 'HR Policy Assistant 5/5 exam tests + BASIC-TUTOR local ChromaDB Stage 1 (55 chunks, Hit@5 100%, MRR@5 0.8667)',
      year: '2026',
      href: '#grounded-ai',
    },
  ],

  openSourceHighlights: [
    { org: 'freeCodeCamp', pr: '#70935', area: 'Async JS Curriculum', summary: 'Clarified Fetch API Promise resolution, Response objects & Response.json() parsing.', url: 'https://github.com/freeCodeCamp/freeCodeCamp/pull/70935' },
    { org: 'Grafana', pr: 'dataviz #398', area: 'Docs / DataViz', summary: 'Updated relational data docs distinguishing local build archives from release archives.', url: 'https://github.com/grafana/dataviz/pull/398' },
    { org: 'diff2test', pr: '#29', area: 'AI Unit Test CLI / Go', summary: 'Added a Go testing profile to the diff-driven self-healing unit test generator CLI.', url: 'https://github.com/mehmetakifkucukkaya/diff2test/pull/29' },
    { org: 'Soup', pr: '#1903', area: 'LLM Fine-Tuning / Python', summary: 'Converted oversized baseline integer inputs into explicit ValueError bounds checks.', url: 'https://github.com/MakazhanAlpamys/Soup/pull/1903' },
    { org: 'ogcops', pr: '#457', area: 'Search / TypeScript', summary: 'Preserved template search matches with leading/trailing whitespace across 175+ templates.', url: 'https://github.com/codercops/ogcops/pull/457' },
    { org: 'loadwise', pr: '#740', area: 'Static Analysis', summary: 'Added automated verification covering editor setup selector tables.', url: 'https://github.com/IbrahimHafez1/loadwise/pull/740' },
    { org: 'xSTUDENT', pr: '10 PRs (#47–#60)', area: 'Backend / MongoDB', summary: 'Engineered Mongoose schemas, admin RBAC, REST CRUD APIs, CORS, health route & API tests.', url: 'https://github.com/princecherry9905/xSTUDENT/pull/56' },
    { org: 'earlybird & Go CLI', pr: '6 PRs', area: 'Telemetry / Go', summary: 'Added Telegram memory/uptime telemetry, OG previews & Go scheduler iteration limits.', url: 'https://github.com/yuvrajtiwary-bitmesraece/earlybird/pull/160' },
  ],
};

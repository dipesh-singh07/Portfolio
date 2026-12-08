# Technical Architecture & Implementation Plan

> **Target Directory:** `/Users/dipeshsingh/Documents/resume/portfolio/` (preserving existing `3d-portfolio-demo/` and `Library-Management/` untouched).

---

## 1. Proposed Stack & Rationale

- **Core Framework:** `React 18` + `TypeScript` + `Vite 6` — fast HMR, strict type safety for project/asset schemas, and clean code-splitting (`React.lazy` + manual Rollup chunks for `three`/`gsap`).
- **Styling:** `Tailwind CSS` + CSS custom properties for smooth chapter surface/ink transitions, polygonal `clip-path` masks, and responsive typography (`clamp()`).
- **3D / WebGL:** `three`, `@react-three/fiber`, `@react-three/drei` — powering:
  1. **Hero Blueprint-to-Monolith 3D Scene:** Procedural architectural glass-and-concrete pavilion with custom blueprint-edge wireframe shader morphing (`uMorph`) + subtle pointer-tracked camera drift + instanced atmospheric particles.
  2. **Interactive 3D Isometric System Topology Map (`What's around` equivalent):** Extruded isometric architectural circuit grid with 5 clickable 3D landmark nodes (`ACID Core`, `RAG Vector Pipeline`, `FastAPI / Express`, `OSS Upstream`, `C++ DSA Engine`) synced to the telemetry panel.
  3. **Aerial 3D Stack Panorama (`VIEW FROM ABOVE` equivalent):** Top-down architectural grid with drifting volumetric mist shader revealed through a scroll-scrubbed center-slit mask.
- **Motion & Scroll:** `gsap` (`ScrollTrigger`), `lenis` (smooth desktop wheel interpolation synchronized with `ScrollTrigger.update`, auto-disabled under `prefers-reduced-motion`).

---

## 2. Directory Structure (`portfolio/`)

```text
portfolio/
  index.html
  package.json
  tsconfig.json
  vite.config.ts
  tailwind.config.js
  research/                      # Phase 1 verified research docs (completed)
  assets/                        # Phase 2 verified raw screenshots & profile assets
  documentation/                 # Design system, technical architecture, QA/perf report
  public/
    Dipesh_Singh_Resume.pdf      # Copied from verified resume PDF
    images/                      # Optimized WebP/PNG project screenshots & portrait for runtime
  src/
    data/
      portfolioData.ts           # Single source of truth strictly from verified inventory
    hooks/
      usePrefersReducedMotion.ts
      useWebGLCapability.ts
    three/
      HeroBlueprintCanvas.tsx    # Blueprint wireframe -> lit architectural 3D pavilion
      SystemMapCanvas.tsx        # Isometric 3D interactive system topology map
      AerialMistCanvas.tsx       # Top-down 3D architectural grid + drifting cloud/mist shader
    components/
      Preloader.tsx              # Emblem + hairline progress + serif counter -> Hero handoff
      FloatingPillNav.tsx        # Centered pill (MENU | Monogram | INQUIRE ->) + frosted overlay
      HeroSection.tsx            # Blueprint entrance + rising giant serif title
      ManifestoSection.tsx       # Pinned olive chapter (01-04) + blur-to-sharp + polygonal drifting shots
      ProfileAndMapSection.tsx   # Cream editorial profile + 3D Interactive System Map
      ProjectShowcaseSection.tsx # 50/50 split italic-serif project studio + desktop/mobile screenshot switcher
      ProjectDeepDiveDrawer.tsx  # Full case study modal/drawer (problem, ACID/RAG architecture, gallery, links)
      GroundedAiSection.tsx      # Slate-blue chapter (02) + RAG Citation Inspector & BFS Graph Playground
      AerialStackSection.tsx     # Center-slit expanding aerial 3D reveal + categorized technical expertise
      LedgerSection.tsx          # Split proof ledger (26 PRs, 204+ LC, 394+ C++, B.Tech '29) + Resume CTA
      FooterSection.tsx          # Pale sky blur-wave footer, inquiry form, directory & silhouette
```

---

## 3. Lenis + GSAP ScrollTrigger + Three.js Synchronization & Performance

1. **Single Master Clock (`gsap.ticker`):**
   - `Lenis` is initialized **only** on desktop pointer viewports (`(min-width: 1024px)` and `!prefersReducedMotion`). Touch/mobile viewports keep 100% native OS momentum scrolling with zero wheel-hijacking.
   - `lenis.on('scroll', ScrollTrigger.update)` keeps ScrollTrigger markers and scrubbed timelines locked to Lenis's interpolated scroll position.
   - `gsap.ticker.add((time) => lenis.raf(time * 1000))` drives Lenis inside GSAP's exact `requestAnimationFrame` tick, paired with `gsap.ticker.lagSmoothing(0)` so tab-switching never causes sudden jumps.
2. **Zero-Re-Render Three.js / R3F Integration:**
   - R3F scenes do **not** attach separate `window.scroll` listeners or `useState` scroll updates.
   - Instead, `ScrollTrigger.create({ onUpdate })` writes `{ progress, velocity, chapterMorph }` into a shared mutable `scrollState` ref (`src/state/scrollStore.ts`), which Three.js `useFrame()` hooks read directly inside GPU shaders (`uMorph`, `uScroll`) and `camera.position.lerp(...)` at 60/120fps.
3. **Viewport-Gated WebGL Lifecycle:**
   - Each R3F `<Canvas>` is wrapped with an `IntersectionObserver` (`rootMargin: '250px'`) that switches `frameloop={isNearViewport ? 'always' : 'demand'}` so offscreen 3D scenes consume **0% GPU/CPU**.
4. **Responsive Isolation (`ScrollTrigger.matchMedia()`):**
   - Desktop (`>= 1024px`): Enables pinned storytelling (`pin: true`), horizontal polygonal screenshot drift, center-slit expansion, and full 3D DPR (`Math.min(dpr, 1.75)`).
   - Mobile (`< 1024px`): Unpins horizontal stages into lightweight vertical chapters, collapses 50/50 project/system tabs into crisp CSS grid-row accordions, caps WebGL DPR at `1.25`, halves particle counts, and provides crisp SVG/CSS architectural fallbacks if WebGL is unavailable.
5. **Accessibility & Reduced Motion:**
   - `prefers-reduced-motion: reduce` disables Lenis, ScrollTrigger pinning/scrubbing, blur filters, and continuous 3D rotation while keeping every section, 3D system node selector, and screenshot accessible via keyboard (`Tab`, `Enter`, `Escape`).
   - All decorative WebGL/SVG/mist overlays enforce `pointer-events: none` so interactive controls never lose hit targets.

---

## 4. Phased Implementation Plan (Aligned to Canonical 9-Chapter Sequence `Ch. 00` – `Ch. 08`)

1. **Milestone 1 — Foundation & Asset Pipeline:** Reconcile `Ch. 00–08` structure, scaffold Vite + TS + R3F + GSAP + Lenis in `portfolio/`, and optimize authentic runtime screenshots + `Dipesh_Singh_Resume.pdf` into `portfolio/public/`.
2. **Milestone 2 — Preloader, Pill Navigation & Hero Blueprint 3D:** Build `Preloader` (`Ch. 00`), `FloatingPillNav` + frosted menu overlay, and `HeroSection` + `HeroBlueprintCanvas` (`Ch. 01`), followed by Browser QA.
3. **Milestone 3 — Pinned Manifesto & 3D Systems Topology Matrix:** Build `ManifestoSection` (`Ch. 02`, pinned `01–04`) and `ProfileAndMapSection` + `SystemsTopologyMapCanvas` (`Ch. 03`, interactive 5-node 3D topology), followed by Browser QA.
4. **Milestone 4 — Project Studio & Chapters 05–08:** Build `ProjectShowcaseSection` + `ProjectDeepDiveDrawer` (`Ch. 04`, with explicit fork provenance), `GroundedAiSection` (`Ch. 05` RAG citations + BFS Lab), `AerialStackSection` + `AerialNetworkCanvas` (`Ch. 06`), `LedgerSection` (`Ch. 07`), and `FooterSection` (`Ch. 08`), followed by Browser QA.
5. **Milestone 5 — Motion Polish, Responsive & Performance Audit:** Tune Lenis + GSAP `matchMedia()`, inspect desktop (`1440×900`), tablet (`768×1024`), mobile (`390×844`), and `prefers-reduced-motion`, measure real FPS/bundle/console/network telemetry, and write `portfolio/documentation/performance-report.md`.

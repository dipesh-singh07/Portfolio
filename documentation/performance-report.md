# Performance, Responsive & Visual QA Report

> **Verification Scope:** Directly observed production build output (`vite build`), asset payload measurements, and 4 rounds of headless/webview browser QA (Milestones 2, 3, 4, and 5) at `http://127.0.0.1:4173` across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`).

---

## 1. Production Bundle & Asset Footprint (`npm run build`)

- **TypeScript & Vite Build:** `tsc -b && vite build` completed with `0` errors in `2.91s` (`2,187` modules transformed).
- **Bundle Breakdown (`portfolio/dist/assets/`):**
  - `index.html`: `1.32 kB` (`0.69 kB` gzip)
  - `index-B49WNbuM.css`: `40.82 kB` (`7.87 kB` gzip)
  - `motion-vendor-oOvrYYTv.js` (`gsap`, `lenis`): `92.87 kB` (`33.64 kB` gzip)
  - `index-BY-wyaEW.js` (app & section components): `153.58 kB` (`50.62 kB` gzip)
  - `three-vendor-CCPaYuV6.js` (`three`, `@react-three/fiber`, `@react-three/drei`): `987.56 kB` (`272.78 kB` gzip)
- **Image Asset Optimization (`portfolio/public/images/`):**
  - Converted all runtime project screenshots, portrait, and studio presentation plates to quality-90 WebP (`max_w <= 1600px`), reducing total runtime image payload to **`2.7 MB`** across all 8 project suites while preserving untouched PNG/JPG originals in `portfolio/assets/`.

---

## 2. Architecture & GPU Workload Controls Implemented

- **Viewport-Gated WebGL (`IntersectionObserver`):** Each of the 3 React Three Fiber scenes (`HeroComputeBlueprintCanvas`, `SystemsTopologyMapCanvas`, `AerialNetworkCanvas`) observes visibility with `rootMargin: '250px'` and switches `frameloop={inView && !reducedMotion ? 'always' : 'demand'}` so offscreen canvases stop continuous rendering.
- **Zero-Re-Render Scroll Binding:** `Lenis` (active only on desktop `>= 1024px`) runs inside `gsap.ticker` (`lagSmoothing(0)`) and updates `ScrollTrigger.update()`. Scroll progress/velocity/morph values are stored in a mutable ref (`src/state/scrollStore.ts`) read directly inside `useFrame()` without triggering React state re-renders.
- **Mobile & Device Scaling (`useWebGLCapability` + `ScrollTrigger.matchMedia()`):**
  - WebGL `dpr` capped at `1.75` on desktop and `1.25` on mobile (`< 768px`), with hero particle counts reduced from `110` (desktop) to `45` (mobile).
  - Pinned horizontal Manifesto (`Ch. 02`) and split Project Studio (`Ch. 04`) automatically convert via `ScrollTrigger.matchMedia()` into native vertical scrolling and mobile accordions on `< 1024px`, with `Lenis` wheel interception disabled on touch viewports.
  - WebGL fallback (`!cap.supported`) renders crisp blueprint grid schematics without throwing runtime errors.

---

## 3. Observed Browser QA Results (Desktop, Tablet & Mobile)

| Check Area | Viewport | Observed Result | Fixes Applied & Re-Verified |
|---|---|---|---|
| **Console Errors** | All (`1440×900`, `768×1024`, `390×844`) | **`0` console errors** across Milestones 2–5 | — |
| **Network Requests** | All | **`0` failed requests** (`31` main requests + `1` PDF request, all HTTP `200`) | — |
| **Resume PDF Delivery** | Desktop (`1440×900`) | `GET /Dipesh_Singh_Resume.pdf` returned HTTP `200` (`532,137` bytes, `application/pdf`) and downloaded cleanly | — |
| **Hero & Pill Menu** | Desktop & Mobile | Preloader exited smoothly; frosted menu modal opened/closed via click & `Escape`; `RESUME PDF` CTA & mobile availability pill fit cleanly | Added mobile readability scrim & pill border in Milestone 3 |
| **3D Systems Topology** | Desktop, Tablet & Mobile | Interactive raycast node click (`04` cube) & tab switching updated telemetry panel accurately; **all 5 labels verified inside `342×358` mobile canvas bounds** | Pulled mobile camera to `[7.2, 7.1, 9.4]` & shortened mobile node labels (`01 · ACID` – `05 · OSS`) in Milestone 5 |
| **Project Studio & Drawer** | Desktop, Tablet & Mobile | Category filtering, `STUDIO PLATE` / `ARCHITECTURE FLOW` tabs, authentic screenshot switching, mobile accordions, and `GraphAI` / `BASIC-TUTOR` fork provenance drawer verified | — |
| **Grounded AI & BFS Lab** | Desktop & Mobile | `Q4 · Out-of-Scope (GST)` rendered red `ENFORCED REFUSAL` + screenshot; `RUN BFS` highlighted shortest path | — |
| **Stack Panorama (`#panorama`)** | Desktop (`1440×900`) | All 4 stack columns (`Languages`, `Web & Backend`, `Generative AI & RAG`, `Data, Security & QA`) rendered side-by-side (`x: 65.8..1369.2 <= 1434px`) unclipped | Accelerated center-slit completion (`top 95% -> top 52%`) in Milestone 5 |
| **Footer (`#contact`)** | Desktop, Tablet & Mobile | Copy-email button transitioned to `EMAIL COPIED`; mobile inputs (`352px` wide), copy-email pill (`271.65px`), and Direct Channels (`352px`) fit inside `390px` with zero blur/clipping | Switched mobile columns to `col-span-12` + `min-w-0` + early crisp reveal in Milestone 5 |
| **Reduced-Motion Mode** | Desktop (`1440×900`) | Interactive `MOTION: FULL 3D` -> `MOTION: REDUCED` toggle in `MENU` modal worked cleanly; Hero, `#panorama`, and `#contact` remained crisp and static | Added interactive `MOTION: FULL 3D / REDUCED` toggle alongside OS `prefers-reduced-motion` hook |

---

## 4. Measurement Limitations (Reported Transparently)

- In the sandboxed `webview_browser` QA environment, `page.evaluate` and `page.emulateMedia({ reducedMotion: 'reduce' })` are unsupported APIs. As a result:
  - Live browser frame-rate (`requestAnimationFrame` FPS numbers) and Navigation Timing API millisecond metrics (`FCP` / `LCP` numeric traces) could not be extracted programmatically via `page.evaluate`.
  - Reduced-motion behavior was verified directly in the browser via our interactive `MOTION: REDUCED` toggle (which drives the exact same `reducedMotion` prop across `Preloader`, `App`, all 3 R3F canvases, and all GSAP `ScrollTrigger` hooks as the `prefers-reduced-motion: reduce` media query).

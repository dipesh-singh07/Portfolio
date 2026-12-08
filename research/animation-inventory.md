# Animation, Motion & Interaction Inventory (`belgradearbor.rs/en` → Our Engineering Plan)

> **Purpose:** Map every observed motion, scroll choreography, shader/3D pattern, and micro-interaction from Belgrade Arbor to deterministic, GPU-friendly implementations using **GSAP + ScrollTrigger**, **Three.js / React Three Fiber / Drei**, **Lenis smooth scroll** (optional/respecting `prefers-reduced-motion`), and **CSS / GLSL shaders**.

---

## 1. Observed Motion & Interaction Inventory

| # | Pattern Observed on Reference | Visual Behavior & Easing Feel | Our Technical Implementation |
|---|---|---|---|
| 1 | **Preloader Progress & Curtain Exit** | Centered emblem + hairline horizontal fill + serif `%` counter (`0%` → `100%`), fading cleanly out while triggering hero entrance | Asset/WebGL readiness tracker + GSAP timeline: hairline `scaleX` progress, `tabular-nums` counter, and upward clip/opacity exit into the Hero blueprint state |
| 2 | **Blueprint-to-Reality Hero Entrance** | Fine-line architectural sketch draws/displays first, then resolves into the full-bleed 3D/lit scene | Three.js / R3F Hero Scene starting in **wireframe / blueprint edge-shader mode** (`uMorph: 0 → 1`) that smoothly illuminates and resolves into solid volumetric geometry & reflective surfaces on load + scroll |
| 3 | **Oversized Scroll-Rising Display Wordmark** | Giant serif title rises across the lower hero edge as user initiates scroll | GSAP ScrollTrigger `scrub: 0.8` translating masked display text (`yPercent: 40 → 0`, `opacity: 0.2 → 1`) with `overflow-hidden` line clip |
| 4 | **Pinned Multi-Beat Storytelling (`01`–`05`)** | Deep olive pinned stage with left editorial text, step counter (`01`–`05`), progress bar, and drifting polygonal media | GSAP ScrollTrigger `pin: true`, `scrub: 1`, `snap` optional or smooth continuous scrubbing across 4–5 engineering/project beats with live progress track `scaleX` |
| 5 | **Blur-to-Sharp Text Reveal** | Headline lines/words enter soft-blurred & translucent, sharpening crisply as scroll locks them into focus | Split word/span GSAP ScrollTrigger stagger: `filter: blur(10px) → blur(0px)`, `opacity: 0.18 → 1`, `y: 18 → 0` (using CSS `will-change: filter, transform, opacity` bounded to active section only) |
| 6 | **Polygonal Masked Horizontal Media Drift** | Asymmetric trapezoidal/chamfered media frames glide right-to-left at differentiated parallax speeds | CSS `clip-path: polygon(...)` / rounded chamfered frames driven by GSAP ScrollTrigger `xPercent` + subtle inner image scale parallax (`1.12 → 1.0`) |
| 7 | **Scroll-Driven Chapter Color Transitions** | Background transitions smoothly between Cream (`#FAF8F0`), Moss Olive (`#364223`), Slate Blue (`#2D3E4E`), and Ice Sky (`#E5EEF2`) | GSAP ScrollTrigger `onEnter` / `onEnterBack` or scrubbed CSS custom properties (`--bg-surface`, `--fg-ink`, `--accent-tone`) smoothly interpolating background & navbar theme |
| 8 | **Interactive 3D Isometric Spatial Map** | Raised 3D architectural volume on isometric grid with clickable spatial nodes updating a left telemetry panel | **React Three Fiber + Drei** interactive 3D System & Architecture Map (`OrbitControls` subtle tilt / pointer parallax + clickable 3D landmark nodes representing Dipesh's systems & live deployments) |
| 9 | **Split-Screen Tab Switcher (Italic Serif Active State)** | Stacked display serif tabs; active item turns italic with vertical indicator bar and cross-fades right-side visual + metadata | React state + GSAP / CSS `clip-path` image wipe + `font-style: italic` transition + vertical rule `scaleY` animation |
| 10 | **Center-Slit Expanding Aerial/Architecture Mask** | Starts as a narrow vertical centered viewport crop, expands horizontally to 100% width with drifting volumetric mist | GSAP ScrollTrigger `scrub: true` animating `clipPath: inset(0% 34% 0% 34% round 12px)` → `inset(0% 0% 0% 0% round 0px)` + drifting dual-layer volumetric fog shader/PNGs |
| 11 | **Ledger / Milestone Spec Rows** | Hairline-bordered rows with italic lime-accent metrics (`20%`, `30%`, `10%`) and hover focus dimming across sibling rows | CSS `group/list` sibling dimming (`opacity: 0.28` on non-hovered rows) + GSAP staggered row reveal + kinetic counter/metric highlight |
| 12 | **Footer Staggered Blur-Wave Reveal** | Footer columns fade in sequentially from blurred/translucent to crisp over pale sky backdrop + bottom silhouette | GSAP ScrollTrigger staggered column entrance (`blur(8px) → 0`, `y: 28 → 0`) + layered Three.js/canvas architectural silhouette & watermark |
| 13 | **Floating Pill Navbar & Centered Frosted Menu Modal** | Compact pill (`MENU` · Monogram · `INQUIRE →`) morphs into centered dark frosted-glass overlay with serif vertical links | Shared animated pill shell + `backdrop-blur-xl` modal overlay with staggered serif link reveals, `Escape` / outside-click close, and keyboard focus trap |
| 14 | **Pointer & Micro-Interactions** | Subtle magnetic buttons, 3D cursor tilt/parallax, arrow rotation, mobile accordion expand/collapse | Pointer-driven `lerp` camera/light offset in R3F, magnetic pill CTA hover, and smooth `grid-template-rows: 0fr → 1fr` mobile accordions |

---

## 2. Motion Quality Guardrails

- **Timing & Easing Vocabulary:**
  - Primary architectural settle: `cubic-bezier(0.22, 1, 0.36, 1)` (`power3.out` in GSAP) over `0.75s–1.0s`.
  - Atmospheric color & blur transitions: `cubic-bezier(0.66, 0, 0.34, 1)` (`power2.inOut`) over `0.6s–0.9s`.
  - Micro-interactions (button hover, tab underline, magnetic pull): `0.25s–0.4s` `power2.out`.
- **Conflict Prevention:**
  - All GSAP ScrollTrigger animations scoped cleanly inside `gsap.context()` per component with full `ctx.revert()` cleanup on unmount.
  - `ScrollTrigger.matchMedia()` separates Desktop pinned horizontal/split choreography (`min-width: 1024px`) from Mobile stacked/accordion choreography (`max-width: 1023px`) so scroll never breaks or traps mobile touchscreens.
  - `prefers-reduced-motion: reduce` disables ScrollTrigger scrubbing/pinning, stops WebGL continuous animation loops (rendering a crisp static frame or architectural fallback), and reveals all sections at `opacity: 1; filter: none`.

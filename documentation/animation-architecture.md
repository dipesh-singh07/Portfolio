# Animation & Pointer Interaction Architecture

## 1. Unified Scroll & Ticker Synchronization
- **`src/App.tsx`** initializes a single desktop `Lenis` instance (`window.innerWidth >= 1024 && !reducedMotion`) inside `useEffect`, piping scroll events into `scrollState.progress`, `scrollState.velocity`, and `ScrollTrigger.update()`.
- `gsap.ticker` drives `lenis.raf(time * 1000)` with `gsap.ticker.lagSmoothing(0)` so GSAP pins, scrub timelines, and Three.js `useFrame` readers stay phase-locked on one clock.
- Below `1024px` or when `reducedMotion` is true, native scrolling handles scroll natively and `ProjectDeepDiveDrawer` pauses Lenis while open (`lenis.stop()` / `lenis.start()`).

## 2. Section & Chapter Motion Map
- **Ch. 00 (`Preloader.tsx`):** Hairline progress counter and curtain reveal.
- **Ch. 01 (`HeroSection.tsx` + `HeroComputeBlueprintCanvas.tsx`):** Opening reveal (`y: 36 -> 0`, `power3.out`), `heroExitProgress` uniform morphing wireframe blueprint toward sunlit compute state, and parallax display serif `translateY`.
- **Ch. 02 (`ManifestoSection.tsx`):** `gsap.matchMedia()` horizontal pinned track (`xPercent`) across 4 engineering beats on `>=1024px` with blur-to-sharp tail transitions; staggered vertical reveals on mobile.
- **Ch. 03 (`SystemsTopologyMapCanvas.tsx`):** Interactive 3D raycasted nodes with smooth camera focus, animated data edges, and synchronized React telemetry readout.
- **Ch. 04 (`ProjectShowcaseSection.tsx` + `ProjectDepthDeck.tsx`):** `clipPath` inset reveal (`inset(6% 0% 6% 0% round 16px) -> inset(0%)`), cursor-driven 3D stage perspective tilt (`±3.2deg`), and 3D perspective carousel depth transforms (`translate3d` + `rotateY`).
- **Ch. 06 (`AerialStackSection.tsx` + `PhysicsStackArena.tsx`):** Center-slit expanding `clipPath` reveal on scroll + 60fps rigid-body circle collision / gravity / drag-and-toss orb sandbox paused offscreen via `IntersectionObserver`.
- **Ch. 07 (`LedgerSection.tsx` + `OrbitalTimelineDial.tsx`):** Rotary orbital SVG dial transitions and hairline row sibling-dimming (`group-hover/ledger:opacity-35 hover:!opacity-100`).

## 3. Architectural Cursor & Surface Hover System
- **`src/components/ArchitecturalCursor.tsx`:** Fine-pointer (`@media (hover: hover) and (pointer: fine)`) lerped reticle ring + precision center dot reading `[data-cursor-label]` (`INSPECT`, `DEEP DIVE`, `DRAG OR TOSS`, `CLICK NODE`, `COPY EMAIL`) and applying spring-damped translation on `[data-magnetic]` buttons.
- **`src/hooks/useSpotlight.ts` + `.cursor-spotlight` (`src/index.css`):** Updates CSS custom properties `--spot-x` / `--spot-y` on pointer move for radial blueprint sheen without triggering React re-renders.

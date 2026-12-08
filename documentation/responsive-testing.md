# Responsive Design & Cross-Viewport Behavior

## Breakpoint Adaptation Strategy
- **Desktop (`>= 1024px`):**
  - Full `Lenis` smooth wheel synced to `gsap.ticker` + pinned horizontal Ch. 02 Manifesto (`xPercent`).
  - Dual Ch. 04 Project Studio layouts (`SPLIT STUDIO` 50/50 split & `3D DEPTH DECK` perspective carousel).
  - Full WebGL resolution cap (`dpr <= 2`) across `HeroComputeBlueprintCanvas`, `SystemsTopologyMapCanvas`, and `AerialNetworkCanvas`.
  - Fine-pointer architectural reticle cursor (`ArchitecturalCursor.tsx`) + `[data-magnetic]` CTA micro-nudges.
- **Tablet (`768px – 1023px`) & Mobile (`< 768px`):**
  - Native scrolling restored cleanly (Lenis disabled below `1024px`) so touch momentum remains native.
  - Ch. 02 switches cleanly to vertical staggered manifesto cards (`manifesto-mobile-card`).
  - Ch. 04 switches cleanly to expandable project accordions (`lg:hidden`) with full screenshot & Deep-Dive Drawer access.
  - Ch. 06 `PhysicsStackArena` adapts compact orb radii (`10` orbs below `640px`, `15` orbs on tablet/desktop) with `touch-pan-y` so vertical page scrolling never traps touch gestures.
  - Custom mouse reticle disables automatically on coarse/touch pointers (`@media (hover: hover) and (pointer: fine)`).

## Accessibility & Reduced Motion (`MOTION: REDUCED` & OS Preference)
- `FloatingPillNav` exposes a global `MOTION: FULL 3D` / `MOTION: REDUCED` toggle alongside OS `prefers-reduced-motion` detection (`usePrefersReducedMotion.ts`).
- When active: Three.js animations freeze cleanly, GSAP ScrollTrigger pinning simplifies to static readable flow, custom cursor reticle unmounts, `PhysicsStackArena` switches to a static pill grid, and 3D depth tilt transforms flatten to `0deg`.

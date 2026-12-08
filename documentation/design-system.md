# Creative Direction & Design System

> **Positioning:** *Dipesh Singh — Full-Stack Engineering, Backend Systems & Grounded Generative AI*
> **Creative Concept:** **"Architectural Blueprints for Deterministic Systems"** — Adapting the editorial pacing, blueprint-to-reality reveal, color-chapter choreography, and spatial 3D polish of `belgradearbor.rs/en` into an original software architecture experience anchored by Dipesh's real projects and screenshots.

---

## 1. Canonical 9-Chapter Chromatic System (`Ch. 00` – `Ch. 08`)

| Chapter | Surface Hex | Ink Hex | Accent Hex | Role in Narrative |
|---|---|---|---|---|
| **00 Preloader** | `#F6F3EC` (Limestone Cream) | `#161A18` | `#A6865C` (Warm Bronze) | Opening architectural emblem, hairline rule & `%` counter |
| **01 Blueprint Hero** | `#F6F3EC` → `#0D1114` (Obsidian Slate) | `#F6F3EC` | `#C8A27A` (Brushed Bronze) | Wireframe schematic morphing into lit 3D compute monolith + rising display serif |
| **02 Pinned Manifesto** | `#242E25` (Deep Moss Olive) | `#F4F1E8` | `#D7E26A` (Chartreuse Lime) | Pinned engineering manifesto (`01–04`), blur-to-sharp serif & polygonal drifting shots |
| **03 Profile & 3D Topology** | `#F6F3EC` (Limestone Cream) | `#181C19` | `#9C7B52` (Muted Bronze) | Portrait, AKTU CSE background + Interactive 5-Node 3D Systems Topology Matrix |
| **04 Project Studio** | `#F6F3EC` / `#131716` | `#181C19` / `#F6F3EC` | `#C8A27A` | 50/50 split italic-serif selector, authentic screenshots, architecture & provenance |
| **05 Grounded AI & Graph Lab** | `#1E2E3B` (Blueprint Slate Blue) | `#F6F3EC` | `#D7E26A` | RAG Citation Inspector (`HR Policy`), `BASIC-TUTOR` Stage 1 metrics & live Graph BFS lab |
| **06 Aerial Stack Panorama** | `#F6F3EC` → `#0F1418` | `#F6F3EC` | `#C8A27A` | Center-slit expanding top-down 3D network grid with drifting GLSL mist & stack index |
| **07 Proof Ledger** | `#242E25` (Deep Moss Olive) | `#F6F3EC` | `#D7E26A` | Hairline ledger (`26 PRs`, `204+ LC`, `394+ C++`, `7.4 CGPA`, `5/5 RAG`) + `RESUME PDF` |
| **08 Blur-Wave Footer** | `#E4ECEF` (Ice Sky Mist) | `#161A18` | `#7A6345` | Staggered blur-wave entrance, inquiry form, directory & architectural compute silhouette |

---

## 2. Typography Scale

- **Display Serif (`Cormorant Garamond` — 400, 500, 600 + Italic):**
  - Hero / Chapter Display: `clamp(3.2rem, 7.2vw, 7.8rem)`, `line-height: 0.92`, `letter-spacing: -0.03em`
  - Split Project Titles / Section Headings: `clamp(2rem, 3.8vw, 4.2rem)`, `line-height: 1.05` (active item switches smoothly to *italic*)
  - Editorial Story Copy: `clamp(1.65rem, 2.75vw, 3.1rem)`, `line-height: 1.15`
- **UI & Body Sans (`Plus Jakarta Sans` — 400, 500, 600):**
  - Body Prose: `clamp(0.95rem, 1.05vw, 1.125rem)`, `line-height: 1.6`
  - Micro Caps Labels (`MENU`, `INQUIRE`, kickers): `0.72rem`, `letter-spacing: 0.14em`, uppercase
- **Telemetry Mono (`JetBrains Mono` — 400, 500):**
  - Counters (`01`–`05`, `%`), API routes, stack badges, `tabular-nums` metrics

---

## 3. Asset Enhancement & Presentation Plan (Phase 2C)

- **Strict Authenticity:** Original captured screenshots are preserved untouched inside `portfolio/assets/projects/<project>/`.
- **Art-Directed Frame Compositions:** Inside the UI (and optional non-destructive framing/crop variations in `portfolio/assets/edited/`), project screenshots are displayed inside subtle architectural museum-matte frames (`16:10` / `9:19` mobile bezel with crisp shadows and subtle vignette lighting), never altering actual UI functionality, metrics, or text.
- **3D & Atmospheric Visuals:** Custom Three.js shaders/textures for blueprint linework, volumetric drifting mist/clouds, and dappled canopy shadow overlays (plus optional generated architectural backdrop textures if needed, clearly labeled as atmospheric scenery).
- **Portrait Photo (`dipesh-portrait.jpg`):** Preserved faithfully with only subtle editorial contrast/framing crop in CSS, zero facial distortion.

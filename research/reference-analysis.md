# Reference Website Analysis: `https://belgradearbor.rs/en`

> **Inspection Method:** Direct headless/webview browser exploration across Desktop (`1440×900`, ~17,888px total document height) and Mobile (`390×844`) viewports, interactive DOM/overlay testing, and 20+ captured viewport screenshots. Internal JS/CSS source code was not inspected.

---

## 1. Executive Creative Diagnosis

Belgrade Arbor does **not** feel like a stack of rectangular web sections with a decorative 3D widget attached to the hero. It feels like **one continuous architectural film** choreographed through:
1. **Color-chapter choreography** (warm cream `#FAF8F0` → deep moss olive `#364223` → cream → deep slate-blue `#2D3E4E` → deep olive `#3D4A26` → ice-sky `#E5EEF2`), smoothly driven by a full-viewport background layer (`path.js-color-bg`).
2. **Blueprint-to-Reality opening** (fine-line architectural wireframe drawing resolving into a rich twilight 3D/photorealistic scene).
3. **Editorial typography contrast**: high-craft **high-contrast serif display** (with **italic serif active states**) paired with crisp **geometric uppercase micro-sans** (`MENU`, `INQUIRE`, `BELGRADE ARBOR DESIGN`, `VIEW ALL`).
4. **Organic/polygonal masked media windows** and **center-slit expanding aerial views** rather than plain bordered cards.
5. **Interactive 3D & spatial anchors**: an isometric 3D neighborhood map (`What's around`), interactive split-screen category switchers, and an atmospheric volumetric cloud overlay.

---

## 2. Section-by-Section Visual & Structural Breakdown

| # | Section | Palette / Atmosphere | Layout Structure | Key Interactive / Visual Signature |
|---|---|---|---|---|
| 00 | **Preloader** | Warm cream (`#FAF8F0`) + bronze emblem | Fullscreen centered emblem, hairline horizontal progress bar, serif percentage (`0%` → `99%`) | Controlled transition into the hero blueprint canvas |
| 01 | **Hero Entrance & Settled Scene** | Cream sketch → twilight stone, bronze glass, sky | Fullscreen (`1260×800+` canvas) + floating dark-olive pill navbar (`MENU`, centered emblem, `INQUIRE →`) | Fine-line architectural sketch resolves into photorealistic atrium render; oversized serif display wordmark rises on initial scroll |
| 02 | **Pinned Storytelling (`01`–`05`)** | Deep moss olive (`#364223`) + moving canopy shadows | Left editorial column + right drifting media stage; bottom-left progress rule (`01`–`05`) | Word/line **blur-to-sharp** scroll reveal (`BELGRADE ARBOR DESIGN`), wireframe-cube `EXPLORE IN 3D` pill CTA, two trapezoidal/polygonal masked windows gliding right-to-left |
| 03 | **Location Intro** | Warm cream (`#FAF8F0`) + tan serif | Asymmetric editorial collage: full-bleed background window photo, top-left inset lobby frame, right body copy, giant `LOCATION` display heading | Layered architectural depth with generous negative space |
| 04 | **Interactive 3D Map (`What's around`)** | Warm cream + bronze pins | Left dynamic detail column (title + drive/walk time + description) + right isometric 3D street-grid canvas with central raised 3D block | Clicking any pin highlights the active landmark, italicizes the title, and updates left panel telemetry |
| 05 | **Residences Split Showcase** | 50/50 Cream left / Full-bleed interior right | Large stacked serif category tabs (`Studio` → `Four Bedroom`), `VIEW ALL` link, bottom unit count (`22 units available`), `SUBMIT A REQUEST →` pill | Active tab turns dark italic serif; circular `←`/`→` buttons cycle full-height interior photography |
| 06 | **Office Spaces & Retails** | Macro olive textile bridge → 50/50 photo left / deep olive right | Sunlit architectural atrium photo left; deep olive selector column right (`Wing A`, `Wing B`, `Wing V`, `Retail`) + unit count + `FIND OUT MORE →` | Active tab gains lime-green italic serif + left vertical indicator bar |
| 07 | **`Your roots` Atmospheric Chapter (`02`)** | Deep slate-blue (`#2D3E4E`) | Centered oversized blurred-to-sharp tan serif (`Y O U R` / `YOUR ROOTS`), `THE WAY OF LIVING` lime kicker, `EXPLORE RESIDENCES →`, `02` rule | Full-bleed moody color shift signaling emotional contrast from crisp cream |
| 08 | **Amenities Split** | Cream left / Full-height render right | Interactive serif tab stack (`Rooftop`, `Private fitness space`, `Garage`, `Restaurant`) + full-bleed amenity visual | Active item flips to italic serif with vertical bar and swaps photography cleanly |
| 09 | **`VIEW FROM ABOVE` Reveal** | Cream → Top-down aerial render + drifting clouds | Starts as a narrow vertical center-slit crop, expands to full-bleed aerial scene with drifting semi-transparent cloud layers over serif display heading | Smooth scroll-linked mask expansion + layered parallax clouds |
| 10 | **Installment Plan / Ledger** | 50/50 Twilight facade render left / Deep olive right | 5 hairline-divided milestone rows: lime-yellow italic serif percentages (`20%`, `20%`, `20%`, `30%`, `10%`) + white sans labels + cream `BUILDING PERMIT PDF` pill | Crisp financial/technical specification rhythm |
| 11 | **Footer & Blur-Wave Reveal** | Pale ice-sky (`#E5EEF2`) + twilight building silhouette | 3 columns: Minimalist underlined inquiry form (`FIRST NAME*`, `LAST NAME*`, `EMAIL*`, `LET'S BEGIN`), vertical nav + social links, legal/phone + giant watermark | Staggered opacity/blur wave reveal on scroll entry; building cutout anchors the bottom edge |

---

## 3. Navigation & Responsive Patterns

- **Desktop Floating Pill Navbar:** Centered dark translucent pill (`MENU` two-line toggle, centered monogram emblem, bordered `INQUIRE →` pill). Clicking `MENU` opens a centered dark frosted-glass card with large serif links and bottom utility toggles (`ENG / SRB`), morphing the two-line toggle into an `X`.
- **Mobile (`390×844`):**
  - Navbar simplifies to emblem left + two-line menu icon right; open menu becomes fullscreen dark frosted overlay with `INQUIRE →` pinned at bottom.
  - 50/50 split tab lists (`Residences`, `Office spaces`, `Amenities`) collapse cleanly into **single-row dropdown accordions** with circular chevron toggles.
  - Polygonal drifting media cards stack vertically; the 3D map adapts into a compact illustration + swipeable bottom POI cards with a `01` progress bar.
  - **Refinement Opportunity for Our Portfolio:** On Belgrade Arbor, the external fixed right-edge Awwwards badge overlapped carousel arrows and mobile accordion chevrons, and an SVG background layer (`path.js-color-bg`) briefly intercepted pointer events. We will enforce strict `pointer-events: none` on all decorative background/SVG/cloud/WebGL overlay layers and keep clear safe-area margins for all interactive arrows and accordions.

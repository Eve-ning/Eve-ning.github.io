## 1. Core Identity & Conceptual Philosophy

### The Creative Thesis

Your design identity sits at the intersection of **Analytical Precision** and **Mystical Potential**. It is calm, deeply intentional, and quietly magnetic—never loud, cluttered, or performative.

- **The Dichotomy (Abstract Wonder vs. Literal Astrology):** You draw from celestial imagery—stars, crescents, orbits, horizons—not as literal astronomical maps or horoscope tropes, but as **metaphors for possibility, navigation, and quiet wonder**. Everything feels _suggested_ rather than over-explained.
- **The Emotional Frequency:** Imagine standing in a quiet, dimly lit Nordic observatory at twilight: cool timber and dark slate beneath your hands, brass instruments catching a sliver of warm light, and vast open silence outside. It feels grounded, restorative, intellectual, and slightly enchanted.

---

## 2. Color System & Chromatic Architecture

Your palette rejects harsh high-contrast extremes (pure black `#000000` on pure white `#FFFFFF`) in favor of **deep, atmospheric blue-greens** paired with **warm, muted metallics** and **soft mineral neutrals**.

| Role                               | Color Name               | Primary Hex | RGB / HSL Spec                               | Functional & Emotional Purpose                                                                                                       |
| :--------------------------------- | :----------------------- | :---------- | :------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **Primary Anchor (Dark Surface)**  | Abyssal Spruce / Petrol  | `#0C222B`   | `rgb(12, 34, 43)`<br>`hsl(197, 56%, 11%)`    | The core foundation. Deep enough to act as your "black," carrying the logic of dark indigo and the tranquility of deep forest green. |
| **Secondary Surface (Elevation)**  | Nocturne Slate           | `#15333E`   | `rgb(21, 51, 62)`<br>`hsl(196, 49%, 16%)`    | Used for cards, layered panels, and subtle depth separation without breaking the calm, immersive mood.                               |
| **Mid-Tone Bridge**                | Oxidized Eucalyptus      | `#3D6870`   | `rgb(61, 104, 112)`<br>`hsl(189, 29%, 34%)`  | Muted borders, secondary UI states, inactive icons, and atmospheric gradients.                                                       |
| **Light Neutral (Breathing Room)** | Mineral Mist / Alabaster | `#EDF1F2`   | `rgb(237, 241, 242)`<br>`hsl(192, 14%, 94%)` | Primary typography on dark surfaces, or the primary canvas when inverted to a light archival mode.                                   |
| **Primary Accent (The Spark)**     | Champagne Brass          | `#C9A96E`   | `rgb(201, 169, 110)`<br>`hsl(39, 46%, 61%)`  | Hairline geometry, focal sparks, active indicators, and warmth. Never used as a loud, flat block—always refined and deliberate.      |
| **Secondary Warmth (Subtle Glow)** | Burnished Amber          | `#9E7B47`   | `rgb(158, 123, 71)`<br>`hsl(36, 38%, 45%)`   | Hover states, metallic gradient shadows, and micro-details.                                                                          |

### Chromatic Rules & Ratios

- **The 75 / 20 / 5 Rule:** Keep **75%** of any composition in your dark anchor or light neutral breathing space, **20%** in mid-tone slate/eucalyptus depth, and no more than **5%** in brushed champagne gold. Gold loses its magic the moment it becomes common.
- **Polarity Inversion:** When working in Light Mode, `#EDF1F2` becomes the paper surface and `#0C222B` becomes your ink—preserving the exact same calm, low-glare contrast ratio (~13.5:1, comfortable for long reading while avoiding visual fatigue).

---

## 3. Texture, Materiality & Surface Finish

Flat digital colors feel clinical; your aesthetic requires **tactile hush**—the feeling that a surface has physical weight and absorbs light rather than glaring back at the viewer.

- **Technical Specs:**
  - **Micro-Grain Overlay:** Fine monochromatic fractal noise (`baseFrequency: 0.75–0.85`), applied at **3% to 6% opacity** using `overlay` or `soft-light` blend modes.
  - **Metallic Sheen:** Instead of flat `#C9A96E` fills on larger gold elements, use a subtle directional linear gradient (`135deg`, transitioning from `#DFC38D` → `#C9A96E` → `#9E7B47`) to mimic brushed brass catching angled light.
  - **Atmospheric Vignette:** A gentle radial falloff darkening the outer edges of dark canvases by 8–12% to draw focus inward toward the center.
- **Subjective Feel:**
  - Think of **uncoated cotton archival paper**, **matte anodized aluminum**, **honed dark soapstone**, and **antique brass drafting compasses**. Nothing should look glossy, plastic, or neon.

---

## 4. Geometric Grammar: Lines, Shapes & Motifs

Your visual language relies on **structural tension**—pairing strict, analytical grids with fluid, symbolic celestial geometry.

### A. Line Specifications

- **Stroke Weight:** Ultra-delicate hairlines between **`0.5px` and `1px`** (never exceeding `1.5px` for primary framing).
- **Line Opacity:** Structural grid lines should sit at **12% to 22% opacity** so they whisper rather than shout; focal orbital lines sit at **45% to 75% opacity**.
- **Solid vs. Dashed Duality:**
  - **Solid Hairlines:** Represent structure, boundaries, margins, and established order.
  - **Dashed / Dotted Lines (`stroke-dasharray: 2 4` or `4 6`):** Represent trajectories, invisible connections, cycles, and unmanifested potential.
- **Calibration Details:** Use tiny **`3px–5px` perpendicular tick marks**, corner L-brackets, and subtle **`+` crosshairs** (`6px × 6px`) where lines intersect.

### B. Shape & Motif Vocabulary

- **Concentric Circles & Partial Arcs:** Thin-stroked circles and cropped orbital rings symbolizing wholeness, focus, and quiet momentum. Use partial arcs (e.g., 120°–210° sweeps) rather than closed circles to suggest openness and possibility.
- **Abstract Phases (The Moon Motif):** Represent lunar energy through **geometric crescent intersections** (two overlapping thin circles) or a sequence of 3–5 minimal phase dots/circles transitioning from hollow outline to solid fill—clean, modern, and symbolic rather than illustrative.
- **The Quiet Spark (The Star Motif):** Avoid cartoonish 5-pointed stars. Use **elongated 4-point diamond flares** (concave curves tapering to razor-sharp points) or **minimal 8-point axial starbursts** (intersecting vertical, horizontal, and 45° hairlines). Keep them small (`8px–18px`) and use them as punctuation marks—marking an intersection, a title break, or a key focal point.
- **The Observatory Portal:** Rectangular frames softened with a semicircular arch top (`border-radius: 999px 999px 0 0`), bridging architectural rigor with a sense of threshold and discovery.

### C. Compositional Rules

1. **Outline Over Fill:** Roughly **85% of your geometry should be hollow linework**. Let the dark blue-green textured canvas breathe straight through your shapes.
2. **Intentional Intersection:** Never trap all shapes neatly inside boxes. Allow a thin gold orbital arc to cross _over_ a rectangular border, or let a hairline axis pierce through negative space.
3. **Macro vs. Micro Contrast:** Pair one **macro element** (a large, faint `400px` cropped circle bleeding off the edge of the frame) with **micro precision** (tiny `4px` ticks and a crisp `10px` 4-point spark).

---

## 5. Typography & Layout Rhythm

- **Font Pairing Philosophy:** Pair **intellectual editorial grace** with **clean, unadorned clarity**:
  - **Display / Headings:** A high-contrast, modern editorial serif with sharp terminals and classical proportions (e.g., _Cormorant Garamond_, _Playfair Display_, _Canela_, or _Editorial New_). Set with generous letter-spacing (`+0.02em` to `+0.05em`) and light-to-regular weights (`300–400`)—never heavy bolds.
  - **Body / Technical / Metadata:** A crisp geometric or humanist sans-serif (e.g., _Inter_, _Plus Jakarta Sans_, _DM Sans_) paired with a monospace font (e.g., _JetBrains Mono_ or _Space Mono_) in uppercase (`letter-spacing: 0.14em`, `10px–11px`) for labels, coordinates, and subtle annotations.
- **Spatial Rhythm & Minimalism:**
  - Maintain at least **40%–50% open negative space** on every canvas. Empty dark blue-green space is not "blank"—it represents stillness, depth, and room to think.
  - Align text and cards to a strict, visible or implied **12-column or modular Swiss grid**, then introduce _one_ organic curve or celestial arc per composition to soften the grid.

---

## 6. Quick Reference Checklist ("Does This Feel Like Me?")

Before finalizing any visual design, interface, brand asset, or artwork, run it through these five filters:

1. **Is it calm?** Are the contrasts softened (deep spruce & mineral mist instead of harsh black & white), and is there enough open breathing room?
2. **Is it precise?** Are lines crisp (`1px` or finer), alignments intentional, and spacing mathematically consistent?
3. **Is the gold earned?** Is the champagne brass used sparingly as a guiding spark rather than overpowering the composition?
4. **Is the magic implied, not literal?** Do the stars, arcs, and geometry evoke curiosity and potential without falling into cliché horoscope illustrations?
5. **Can you feel the surface?** Does it carry subtle mineral grain and quiet depth rather than looking flat and sterile?

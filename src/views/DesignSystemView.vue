<template>
  <div class="design-system-view">
    <svg aria-hidden="true" class="grain">
      <filter id="design-mineral-grain">
        <feTurbulence baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" type="fractalNoise"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <rect filter="url(#design-mineral-grain)" height="100%" opacity=".55" width="100%"/>
    </svg>

    <div class="guide-content editorial-container">
      <section aria-labelledby="page-title" class="hero">
        <div aria-hidden="true" class="hero-emblem">
          <SiteEmblem/>
        </div>
        <div class="eyebrow">Personal visual language · edition 02</div>
        <h1 id="page-title">Precision, with<br><em>a warm operator.</em></h1>
        <p class="hero-copy">A calm editorial interface shaped like a precision instrument: disciplined hairlines, matte surfaces, restrained brass, and small tactile moments. Observatory is the dark mode; Field Monograph is the light mode.</p>
        <div class="hero-meta">
          <span>Observatory · dark</span>
          <span>Field Monograph · light</span>
          <span>Quiet second-route atmosphere</span>
        </div>
      </section>

      <EditorialSection index="01 / Color" section-id="palette" title="Abyssal with a spark." :divided="true">
        <template #title>Two modes,<br>one instrument.</template>
          <p class="section-intro">Keep the same <strong>precision and editorial calm</strong> in both themes. Observatory uses abyssal blue-green and champagne brass at night; Field Monograph turns that same instrument into warm archival paper with deep ink and oxidized bronze.</p>
          <h3 class="palette-heading">Observatory · dark mode</h3>
          <div aria-label="Observatory dark-mode color palette" class="swatches">
            <div class="swatch">
              <div class="swatch-color" style="background:#0C222B"></div>
              <div class="swatch-info"><span class="swatch-name">Abyssal Ground</span><span class="swatch-role">Page background</span><code class="swatch-code">#0C222B</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#15333E"></div>
              <div class="swatch-info"><span class="swatch-name">Nocturne Slate</span><span class="swatch-role">Raised surface</span><code class="swatch-code">#15333E</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#091A21"></div>
              <div class="swatch-info"><span class="swatch-name">Instrument Frame</span><span class="swatch-role">Inset / media frame</span><code class="swatch-code">#091A21</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#EDF1F2"></div>
              <div class="swatch-info"><span class="swatch-name">Mineral Mist</span><span class="swatch-role">Primary ink</span><code class="swatch-code">#EDF1F2</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#C9A96E"></div>
              <div class="swatch-info"><span class="swatch-name">Champagne Brass</span><span class="swatch-role">Primary accent</span><code class="swatch-code">#C9A96E</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#9E7B47"></div>
              <div class="swatch-info"><span class="swatch-name">Burnished Amber</span><span class="swatch-role">Secondary warmth</span><code class="swatch-code">#9E7B47</code></div>
            </div>
          </div>
          <h3 class="palette-heading">Field Monograph · light mode</h3>
          <div aria-label="Field Monograph light-mode color palette" class="swatches">
            <div class="swatch">
              <div class="swatch-color" style="background:#F2EFE9"></div>
              <div class="swatch-info"><span class="swatch-name">Cotton Paper</span><span class="swatch-role">Page background</span><code class="swatch-code">#F2EFE9</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#FAF8F4"></div>
              <div class="swatch-info"><span class="swatch-name">Archival Stock</span><span class="swatch-role">Raised surface</span><code class="swatch-code">#FAF8F4</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#E8E3D9"></div>
              <div class="swatch-info"><span class="swatch-name">Paper Edge</span><span class="swatch-role">Inset / media frame</span><code class="swatch-code">#E8E3D9</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#0C222B"></div>
              <div class="swatch-info"><span class="swatch-name">Deep Ink</span><span class="swatch-role">Primary ink</span><code class="swatch-code">#0C222B</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#8A6D3B"></div>
              <div class="swatch-info"><span class="swatch-name">Oxidized Bronze</span><span class="swatch-role">Primary accent</span><code class="swatch-code">#8A6D3B</code></div>
            </div>
            <div class="swatch">
              <div class="swatch-color" style="background:#6B532B"></div>
              <div class="swatch-info"><span class="swatch-name">Dark Bronze</span><span class="swatch-role">Secondary warmth</span><code class="swatch-code">#6B532B</code></div>
            </div>
          </div>
          <div class="palette-rule">
            <div class="note"><strong>75 / 20 / 5 balance</strong><br>About 75% ground or breathing room, 20% slate and mid-tone depth, and at most 5% brass.</div>
            <div class="note"><strong>Invert the roles, not the mood</strong><br>Light mode uses warm paper, deep ink, and darker bronze. Preserve the same hierarchy and quiet contrast; never make the guide or portfolio dark-only.</div>
          </div>
      </EditorialSection>

      <EditorialSection index="02 / Type" section-id="type" title="Thoughtful contrast." :divided="true">
        <template #title>Thoughtful<br>contrast.</template>
          <p class="section-intro">Pair <strong>editorial grace</strong> with plainspoken clarity. Give each typeface a distinct job; keep technical labels small, deliberate, and easy to scan.</p>
          <div class="type-specimens">
            <div class="type-row">
              <div class="type-meta"><strong>Display</strong>Cormorant Garamond · 500–600<br>Large titles · 0.02–0.05em tracking</div>
              <div class="type-sample-display">Quiet, considered.</div>
            </div>
            <div class="type-row">
              <div class="type-meta"><strong>Body &amp; interface</strong>Plus Jakarta Sans · 300–600<br>Reading · controls · supporting copy</div>
              <div class="type-sample-body">Precise language, comfortable to read, with no ornament competing for attention.</div>
            </div>
            <div class="type-row">
              <div class="type-meta"><strong>Technical labels</strong>JetBrains Mono · 300–500<br>10–11px · uppercase · 0.14em tracking</div>
              <div class="type-sample-mono">AXIS 01 &nbsp; / &nbsp; 0.75PX HAIRLINE</div>
            </div>
          </div>
          <p class="type-guidance">Use Cormorant Garamond for editorial display; Plus Jakarta Sans for readable body copy and controls; JetBrains Mono for measurements, coordinates, and short labels—not paragraphs. Let the light theme use stronger display weight where needed.</p>
      </EditorialSection>

      <EditorialSection index="03 / Form" section-id="geometry" title="A grammar of thresholds." :divided="true">
        <template #title>A grammar<br>of thresholds.</template>
          <p class="section-intro">Keep the personal signature mark intact. The Observatory route emblem is a supporting instrument seal: calibrated rings, cardinal ticks, a crescent, and a centered spark.</p>
          <div class="geometry-grid">
            <article class="motif">
              <div class="motif-figure">
                <svg aria-hidden="true" fill="none" viewBox="0 0 180 130">
                  <path d="M28 34V22h15M137 22h15v15M28 96v12h15M137 108h15V96" stroke="currentColor" stroke-width=".9"/>
                  <path d="M90 22v86M28 65h124" opacity=".55" stroke="currentColor" stroke-width=".7"/>
                  <path d="M84 65h12M90 59v12" stroke="currentColor" stroke-width=".8"/>
                  <circle cx="90" cy="65" r="2" fill="currentColor"/>
                </svg>
              </div>
              <div class="motif-copy"><strong>Architectural grid</strong><span>Corner brackets, axes, ticks, and precise intersections.</span></div>
            </article>
            <article class="motif">
              <div class="motif-figure">
                <svg aria-hidden="true" fill="none" viewBox="0 0 180 130">
                  <circle cx="90" cy="65" r="43" stroke="currentColor" stroke-width=".85"/>
                  <circle cx="90" cy="65" r="29" stroke="currentColor" stroke-dasharray="2 5" stroke-width=".75"/>
                  <path d="M90 22a43 43 0 0 1 43 43M47 65a43 43 0 0 0 43 43" stroke="currentColor" stroke-width="1"/>
                  <circle cx="116" cy="41" r="2" fill="currentColor"/>
                </svg>
              </div>
              <div class="motif-copy"><strong>Orbit &amp; phase</strong><span>Open arcs and overlapping circles imply motion and transition.</span></div>
            </article>
            <article class="motif">
              <div class="motif-figure">
                <svg aria-hidden="true" fill="none" viewBox="0 0 180 130">
                  <path d="M90 28c0 22 8 30 30 30-22 0-30 8-30 30 0-22-8-30-30-30 22 0 30-8 30-30Z" stroke="currentColor" stroke-width=".9"/>
                  <circle cx="90" cy="58" r="2" fill="currentColor"/>
                  <circle cx="45" cy="90" r="3" stroke="currentColor" stroke-width=".8"/>
                  <circle cx="45" cy="90" r="1" fill="currentColor"/>
                </svg>
              </div>
              <div class="motif-copy"><strong>Quiet spark</strong><span>Small four-point flares and nodes as punctuation.</span></div>
            </article>
          </div>
          <ul class="spec-list">
            <li><strong>Stroke</strong><span>0.5–1px; never over 1.5px for primary frames.</span></li>
            <li><strong>Structure</strong><span>12–22% opacity; solid hairlines for frames and axes.</span></li>
            <li><strong>Focal lines</strong><span>45–75% opacity; reserve stronger contrast for the motif.</span></li>
            <li><strong>Trajectory</strong><span>Dash array <code>2 4</code> or <code>4 6</code> for cycles and implied connections.</span></li>
            <li><strong>Calibration</strong><span>3–5px ticks; 6×6px crosshairs; L-bracket corners.</span></li>
            <li><strong>Motif scale</strong><span>8–18px sparks; partial arcs, usually 120–210°.</span></li>
          </ul>
      </EditorialSection>

      <EditorialSection index="04 / Material" section-id="surface" title="Tactile hush." :divided="true">
          <p class="section-intro">Surfaces should feel <strong>matte, weighted, and gently imperfect</strong>—like honed stone, archival paper, or aged brass. Never glossy, plastic, or neon.</p>
          <div aria-label="Example of a layered blue-green surface, subtle brass orbit, and generous negative space" class="surface-demo" role="img">
            <div class="surface-copy"><strong>Room to think.</strong><span>MATTE GROUND · BRUSHED LIGHT</span></div>
          </div>
          <div class="texture-caption"><span>Micro-grain · fractal noise 0.75–0.85</span><span>3–6% opacity · theme-aware blend</span></div>
          <ul class="spec-list">
            <li><strong>Metallic gradient</strong><span><code>#DFC38D → #C9A96E → #9E7B47</code> at 135°.</span></li>
            <li><strong>Vignette</strong><span>Radial edge falloff of 8–12%; focus inward, stay subtle.</span></li>
            <li><strong>Finish</strong><span>Low-gloss, restrained contrast; avoid flat, oversized gold fills.</span></li>
            <li><strong>Texture</strong><span>Fine monochromatic grain only; preserve legibility and calm.</span></li>
          </ul>
      </EditorialSection>

      <EditorialSection index="05 / Interaction" section-id="interaction" title="Tactile, never noisy." :divided="true">
        <template #title>Tactile, never<br>noisy.</template>
        <p class="section-intro">Make controls feel <strong>precise and immediate</strong> without competing with the content. The second-route treatment is the baseline: keep the glow attenuated and the page calm.</p>
        <ul class="spec-list">
          <li><strong>Transition</strong><span>160ms snap / 180ms shift with a confident ease-out.</span></li>
          <li><strong>Focus</strong><span>Use an accent hairline, active tick, or short underline to show location.</span></li>
          <li><strong>Hover</strong><span>Emphasize the row in focus; soften siblings instead of adding heavy cards.</span></li>
          <li><strong>Atmosphere</strong><span>Use the second-route feel: reduced radial glow, smaller and lifted; do not dim content.</span></li>
          <li><strong>Motion</strong><span>Short directional nudges and restrained reveals; honor reduced-motion preferences.</span></li>
          <li><strong>Audio</strong><span>Excluded: no Web Audio, sound toggle, or click sound.</span></li>
        </ul>
      </EditorialSection>

      <EditorialSection index="06 / Rhythm" section-id="layout" title="Space is part of it." :divided="true">
        <template #title>Space is<br>part of it.</template>
          <p class="section-intro">Build on a <strong>12-column or modular Swiss grid</strong>, then soften the structure with a single organic curve. Negative space is an active material, not unused room.</p>
          <div class="token-grid">
            <div class="token"><span class="token-label">Open space</span><code class="token-value">40–50%</code></div>
            <div class="token"><span class="token-label">Geometry</span><code class="token-value">85% outline</code></div>
            <div class="token"><span class="token-label">Primary frame</span><code class="token-value">≤ 1.5px</code></div>
            <div class="token"><span class="token-label">Composition</span><code class="token-value">1 organic arc</code></div>
          </div>
          <div class="palette-rule">
            <div class="note"><strong>Macro meets micro</strong><br>Pair one oversized, faint cropped orbit (around <code>400px</code>) with small calibration ticks and one crisp <code>10px</code> spark.</div>
            <div class="note"><strong>Let geometry breathe</strong><br>Allow a line to cross a frame or travel through open space. Avoid enclosing every motif in a box.</div>
          </div>
      </EditorialSection>

      <EditorialSection index="07 / North star" section-id="principles" title="The six tests." :divided="true">
        <template #title>The six<br>tests.</template>
          <p class="section-intro">Before calling a design finished, check that it feels like <strong>calm precision with room for wonder</strong>.</p>
          <ol class="checklist">
            <li><strong>Is it calm?</strong>Use spruce and mineral mist, soften extremes, and leave space to breathe.</li>
            <li><strong>Is it precise?</strong>Keep strokes fine, alignments intentional, and spacing consistent.</li>
            <li><strong>Is the gold earned?</strong>Use champagne brass as a guiding spark, never as the main event.</li>
            <li><strong>Is the magic implied?</strong>Suggest celestial wonder through arcs and symbols, not horoscope clichés.</li>
            <li><strong>Can you feel the surface?</strong>Give the scene quiet depth and subtle mineral grain, not sterile flatness.</li>
            <li><strong>Is the system coherent?</strong>Use the same palette roles, type hierarchy, and geometry across contexts.</li>
          </ol>
      </EditorialSection>

      <EditorialSection index="08 / Migration" section-id="migration" title="From DNA to pages.">
        <p class="section-intro">Apply the DNA through the existing Vue design system rather than transplanting the standalone prototype. Keep page content and navigation behavior intact while the shared visual language changes.</p>
        <ol class="checklist migration-steps">
          <li><strong>Map theme and font tokens</strong>Set the two palettes and the Cormorant / Plus Jakarta Sans / JetBrains Mono stack in the shared tokens and font loading.</li>
          <li><strong>Update shared shell</strong>Apply the attenuated atmosphere and theme-aware surfaces to the app shell, navigation, and footer.</li>
          <li><strong>Recompose the home page</strong>Use the instrument-style hero and editorial project rows while retaining current profile, career, highlight, and project data.</li>
          <li><strong>Carry patterns across routes</strong>Reuse typography, hairlines, focus states, and surface treatments without forcing the home layout onto specialist pages.</li>
          <li><strong>Validate both themes</strong>Check responsive layouts, contrast, keyboard focus, reduced motion, and existing route/content behavior. Keep audio out.</li>
        </ol>
      </EditorialSection>
    </div>
  </div>
</template>

<script lang="ts" setup>
import EditorialSection from "@/components/EditorialSection.vue";
import SiteEmblem from "@/components/SiteEmblem.vue";
</script>

<style scoped>
.design-system-view {
  --ground: #F2EFE9;
  --surface: #FAF8F4;
  --mist: #0C222B;
  --muted: rgb(12 34 43 / 68%);
  --brass: #8A6D3B;
  --line: rgb(12 34 43 / 13%);
  --glow: rgb(138 109 59 / 3%);
  --glow-edge: rgb(250 248 244 / 5.5%);
  --display: var(--font-display);
  --body: var(--font-body);
  --mono: var(--font-mono);

  position: relative;
  isolation: isolate;
  overflow: clip;
  background:
    radial-gradient(ellipse at 82% 4%, var(--glow), transparent 36rem),
    var(--ground);
  color: var(--mist);
  font: 16px/1.65 var(--body);
  -webkit-font-smoothing: antialiased;
}

html.dark .design-system-view {
  --ground: #0C222B;
  --surface: #15333E;
  --mist: #EDF1F2;
  --muted: rgb(237 241 242 / 64%);
  --brass: #C9A96E;
  --line: rgb(237 241 242 / 12%);
  --glow: rgb(61 104 112 / 7%);
  --glow-edge: rgb(21 51 62 / 2.6%);
}

.design-system-view,
.design-system-view * {
  box-sizing: border-box;
}

.design-system-view a {
  color: inherit;
}

.design-system-view :deep(.editorial-section__title) { color: var(--mist); }
.design-system-view :deep(.editorial-index) { color: var(--brass); }
.design-system-view :deep(.editorial-section--divided) { border-color: var(--line); }

.grain {
  position: absolute;
  z-index: -1;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: .055;
  mix-blend-mode: soft-light;
}

.guide-content {
  padding-bottom: 5rem;
}

.hero {
  position: relative;
  padding: clamp(5rem, 11vw, 9.5rem) 0 5rem;
  overflow: hidden;
}

.hero-emblem {
  position: absolute;
  z-index: 0;
  top: 50%;
  right: clamp(1.5rem, 8vw, 7rem);
  transform: translateY(-50%);
  color: var(--brass);
  opacity: .8;
  pointer-events: none;
}

.hero-emblem :deep(.site-emblem) {
  width: var(--hero-emblem-size);
  height: var(--hero-emblem-size);
  color: var(--brass);
}

.eyebrow,
.token-label {
  color: var(--brass);
  font: 500 .68rem var(--mono);
  letter-spacing: .17em;
  text-transform: uppercase;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: .7rem;
  position: relative;
  z-index: 1;
}

.eyebrow::before {
  width: 20px;
  height: 1px;
  background: currentColor;
  content: "";
}

.design-system-view h1,
.design-system-view h2,
.design-system-view p {
  margin-top: 0;
}

.design-system-view h1,
.design-system-view h2 {
  font-family: var(--display);
  font-weight: 400;
}

#app .design-system-view h1 {
  position: relative;
  z-index: 1;
  max-width: 58%;
  margin: 1.4rem 0 1rem;
  font-size: clamp(3.35rem, 8.6vw, 7rem);
  letter-spacing: -.035em;
  line-height: .94;
}

#app .design-system-view h1 em {
  color: var(--brass);
  font-weight: 400;
}

.hero-copy {
  position: relative;
  z-index: 1;
  max-width: min(580px, 58%);
  margin: 1.5rem 0 0;
  color: var(--muted);
  font-size: clamp(1rem, 2vw, 1.15rem);
}

.hero-meta {
  position: relative;
  z-index: 1;
  max-width: 58%;
  display: flex;
  flex-wrap: wrap;
  gap: .65rem 1.5rem;
  margin-top: 2.4rem;
  color: var(--muted);
  font: .68rem var(--mono);
  letter-spacing: .1em;
  text-transform: uppercase;
}

.hero-meta span::before {
  margin-right: .55rem;
  color: var(--brass);
  content: "✳";
}

.section-intro {
  max-width: 680px;
  margin-bottom: 2rem !important;
  color: var(--muted);
  font-size: 1.02rem;
}

.section-intro strong { color: var(--mist); font-weight: 500; }
.palette-heading {
  margin: 1.8rem 0 .8rem;
  color: var(--mist);
  font: 500 .75rem var(--mono);
  letter-spacing: .12em;
  text-transform: uppercase;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--line);
}

.swatch {
  min-width: 0;
  background: var(--surface);
}

.swatch-color { height: clamp(82px, 13vw, 140px); }
.swatch-info { padding: .8rem .9rem 1rem; }
.swatch-name { display: block; font-size: .78rem; font-weight: 500; }
.swatch-role { display: block; margin-top: .2rem; color: var(--muted); font-size: .68rem; }

.swatch-code {
  display: block;
  margin-top: .7rem;
  color: var(--brass);
  font: .74rem var(--mono);
  letter-spacing: .06em;
}

.palette-rule {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.note {
  padding: 1.1rem 1.2rem;
  border-left: 1px solid var(--brass);
  background: color-mix(in srgb, var(--surface) 78%, transparent);
  color: var(--muted);
  font-size: .84rem;
}

.note strong { color: var(--mist); font-weight: 500; }
.design-system-view code { color: var(--brass); font-family: var(--mono); font-size: .9em; }

.type-specimens { display: grid; gap: .85rem; }

.type-row {
  display: grid;
  grid-template-columns: minmax(135px, .7fr) minmax(0, 1.5fr);
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 0;
  border-bottom: 1px solid var(--line);
}

.type-meta { color: var(--muted); font-size: .76rem; }
.type-meta strong { display: block; margin-bottom: .2rem; color: var(--mist); font-weight: 500; }
.type-sample-display { font: 500 clamp(2rem, 4.5vw, 3.4rem)/1 var(--display); }
.type-sample-body { font-size: 1rem; }
.type-sample-mono { color: var(--brass); font: .78rem/1.6 var(--mono); letter-spacing: .13em; }
.type-guidance { margin-top: 1.2rem !important; color: var(--muted); font-size: .86rem; }

.geometry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .8rem;
}

.motif {
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: color-mix(in srgb, var(--surface) 72%, transparent);
}

.motif-figure {
  display: grid;
  min-height: 150px;
  place-items: center;
  color: var(--brass);
}

.motif-figure svg { width: 100%; max-width: 180px; height: 130px; }
.motif-copy { padding: 0 1rem 1rem; }
.motif-copy strong { display: block; margin-bottom: .25rem; font-size: .8rem; font-weight: 500; }
.motif-copy span { color: var(--muted); font-size: .72rem; }

.spec-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .7rem 1.5rem;
  margin: 1.4rem 0 0;
  padding: 0;
  list-style: none;
}

.spec-list li {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  gap: .5rem;
  padding: .7rem 0;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  font-size: .78rem;
}

.spec-list strong { color: var(--mist); font-weight: 500; }

.surface-demo {
  position: relative;
  display: grid;
  min-height: 220px;
  padding: 1.5rem;
  place-items: center;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--brass) 26%, transparent);
  border-radius: 14px;
  background:
    radial-gradient(circle at 72% 28%, color-mix(in srgb, var(--brass) 12%, transparent), transparent 40%),
    linear-gradient(145deg, var(--surface), var(--ground) 72%);
}

.surface-demo::before,
.surface-demo::after {
  position: absolute;
  border: 1px solid color-mix(in srgb, var(--brass) 38%, transparent);
  border-radius: 50%;
  content: "";
}

.surface-demo::before { width: 280px; height: 280px; }
.surface-demo::after { width: 190px; height: 190px; border-style: dashed; opacity: .65; }
.surface-copy { z-index: 1; text-align: center; }
.surface-copy strong { display: block; font: 500 2rem var(--display); }
.surface-copy span { color: var(--brass); font: .63rem var(--mono); letter-spacing: .16em; }

.texture-caption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: .5rem 1rem;
  margin-top: .8rem;
  color: var(--muted);
  font: .65rem var(--mono);
  letter-spacing: .08em;
  text-transform: uppercase;
}

.token-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: .7rem;
}

.token {
  min-height: 106px;
  padding: 1rem;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: color-mix(in srgb, var(--surface) 72%, transparent);
}

.token-value { display: block; margin-top: .55rem; color: var(--mist); font: 1.03rem var(--mono); }

.checklist {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .7rem;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: rules;
}

.checklist li {
  position: relative;
  min-height: 100px;
  padding: 1rem 1rem 1rem 3.1rem;
  border: 1px solid var(--line);
  border-radius: 9px;
  color: var(--muted);
  font-size: .82rem;
  counter-increment: rules;
}

.checklist li::before {
  position: absolute;
  top: .95rem;
  left: 1rem;
  color: var(--brass);
  font: .7rem var(--mono);
  content: "0" counter(rules);
}

.checklist strong { display: block; margin-bottom: .25rem; color: var(--mist); font-weight: 500; }

@media (max-width: 768px) {
  .hero { padding-top: 5rem; }
  .hero-emblem {
    position: relative;
    top: auto;
    right: auto;
    display: flex;
    justify-content: center;
    margin-bottom: 2rem;
    transform: none;
  }
  #app .design-system-view h1,
  .hero-copy,
  .hero-meta { max-width: 100%; }
  .token-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 520px) {
  .hero { padding-block: 4.5rem 3.5rem; }
  #app .design-system-view h1,
  .hero-copy,
  .hero-meta { max-width: 100%; }
  .hero-meta { gap: .5rem 1rem; }
  .swatches { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .palette-rule,
  .geometry-grid,
  .spec-list,
  .checklist { grid-template-columns: 1fr; }
  .type-row { grid-template-columns: 1fr; gap: .5rem; }
  .spec-list li { grid-template-columns: 7rem 1fr; }
}

</style>

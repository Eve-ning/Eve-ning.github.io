<template>
  <main class="frmodel-view">
    <svg aria-hidden="true" class="frmodel-grain">
      <filter id="frmodel-mineral-grain">
        <feTurbulence baseFrequency=".8" numOctaves="2" stitchTiles="stitch" type="fractalNoise"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <rect filter="url(#frmodel-mineral-grain)" height="100%" opacity=".55" width="100%"/>
    </svg>

    <header aria-labelledby="frmodel-title" class="project-hero">
      <div aria-hidden="true" class="hero-orbit">
        <svg fill="none" viewBox="0 0 360 360">
          <circle cx="180" cy="180" r="152" stroke="currentColor"/>
          <circle cx="180" cy="180" r="112" stroke="currentColor" stroke-dasharray="2 7"/>
          <circle cx="180" cy="180" r="68" stroke="currentColor"/>
          <path d="M28 180h304M180 28v304" opacity=".45" stroke="currentColor"/>
          <circle cx="180" cy="28" r="4" fill="currentColor"/>
        </svg>
      </div>
      <div class="project-hero-inner editorial-container">
        <div class="project-hero-copy">
          <p class="project-eyebrow">FIELD STUDY / FOREST RECOVERY / NTU SINGAPORE</p>
          <h1 id="frmodel-title">Mapping tree species<br><em>from drone imagery</em></h1>
          <p class="project-deck">
            A research project combining UAV imagery and machine learning to classify tree species
            in Singapore's secondary forests.
          </p>
          <div class="project-hero-actions">
            <a class="action-link action-link--primary" href="https://github.com/Eve-ning/FRModel" rel="noopener noreferrer" target="_blank">
              Explore FRModel <i aria-hidden="true" class="bi bi-arrow-up-right"></i>
            </a>
            <a class="action-link" href="#field-problem">Research approach <i aria-hidden="true" class="bi bi-arrow-down"></i></a>
          </div>
          <p class="project-byline">Research Assistant → Lead Machine Learning Engineer · 2021–2024</p>
        </div>
        <figure class="hero-figure">
          <button
              aria-label="Preview aerial view of dense Casuarina forest canopy"
              class="image-preview-button"
              type="button"
              @click="openPreview(canopyPreview)"
          >
            <img
                :src="canopyImage"
                alt="Aerial view of dense Casuarina forest canopy from a drone survey"
                height="200"
                width="600"
            />
            <span aria-hidden="true" class="preview-overlay"><i class="bi bi-zoom-in"></i> Preview</span>
          </button>
          <figcaption><span>CASUARINA / AERIAL SURVEY</span><span>18 APR 2022</span></figcaption>
        </figure>
      </div>
    </header>

    <div class="frmodel-content editorial-container">
      <EditorialSection
          index="01 / Research question"
          section-id="field-problem"
          title="Research question and study context"
          :divided="true"
      >
        <p class="section-lede">
          Aerial imagery makes the canopy visible at scale. Turning that view into reliable species
          information is much harder: crowns overlap, forests are diverse, and labelled examples are scarce.
        </p>
        <div class="field-copy">
          <p>
            The research question: can UAV imagery and machine learning complement field surveys by
            classifying tree species in Singapore's dense, regenerating secondary forests? The intended
            use is to help ecologists assess native-species recovery and decide where enrichment planting
            may be needed—not to replace field assessment.
          </p>
          <div aria-label="Forest and dataset context" class="sample-stats">
            <div>
              <strong>~20 species</strong>
              <span>may occur in a small plot, about one-third of a football field</span>
            </div>
            <div>
              <strong>~50 labels</strong>
              <span>reported across two survey dates</span>
            </div>
            <div>
              <strong>~1,000 images</strong>
              <span>unlabelled examples available for learning</span>
            </div>
          </div>
          <p class="small-note">
            Approximate project-reported counts; the species-density figure is contextual, not a study-plot measurement.
          </p>
        </div>
      </EditorialSection>

      <EditorialSection
          index="02 / Data workflow"
          section-id="workflow"
          title="Data collection and ML workflow"
          :divided="true"
          class="wide-section"
      >
        <ol aria-label="FRDC machine-learning workflow" class="workflow-diagram">
          <li>
            <span class="workflow-number">01</span>
            <strong>Survey</strong>
            <span>Multispectral drone imagery</span>
          </li>
          <li>
            <span class="workflow-number">02</span>
            <strong>Store &amp; label</strong>
            <span>
              <a href="https://cloud.google.com/storage" rel="noopener noreferrer" target="_blank">Google Cloud Storage</a>
              · <a href="https://labelstud.io/" rel="noopener noreferrer" target="_blank">Label Studio</a>
              · PostgreSQL / Supabase
            </span>
          </li>
          <li>
            <span class="workflow-number">03</span>
            <strong>Train</strong>
            <span>
              <a href="https://cloud.google.com/compute" rel="noopener noreferrer" target="_blank">GCE</a>
              · <a href="https://lightning.ai/docs/pytorch/stable/" rel="noopener noreferrer" target="_blank">PyTorch Lightning</a>
              · <a href="https://arxiv.org/abs/1905.11946" rel="noopener noreferrer" target="_blank">EfficientNetB1</a>
              + <a href="https://arxiv.org/abs/2001.07685" rel="noopener noreferrer" target="_blank">FixMatch</a>
            </span>
          </li>
          <li>
            <span class="workflow-number">04</span>
            <strong>Track &amp; inspect</strong>
            <span>
              <a href="https://wandb.ai/site" rel="noopener noreferrer" target="_blank">Weights &amp; Biases</a>
              · FRDC research UI
            </span>
          </li>
        </ol>
        <div class="architecture-note">
          <strong>Why this stack?</strong>
          <span>
            <a href="https://labelstud.io/" rel="noopener noreferrer" target="_blank">Label Studio</a>
            replaced <a href="https://www.cvat.ai/" rel="noopener noreferrer" target="_blank">CVAT</a>
            after high-resolution images slowed annotation. Training ran on
            <a href="https://cloud.google.com/compute" rel="noopener noreferrer" target="_blank">Google Compute Engine</a>
            for flexibility.
          </span>
        </div>
      </EditorialSection>

      <EditorialSection
          index="03 / Classification method"
          section-id="semi-supervised"
          title="Semi-supervised classification"
          :divided="true"
          class="wide-section"
      >
        <div class="learning-layout">
          <div class="learning-copy">
            <ol aria-label="FixMatch learning loop" class="fixmatch-flow">
              <li><span>01</span><strong>Start with an unlabelled image</strong><small>No expert-provided species label is needed yet.</small></li>
              <li><span>02</span><strong>Make a weakly augmented view</strong><small>The model predicts a class and confidence.</small></li>
              <li><span>03</span><strong>Keep confident pseudo-labels</strong><small>Low-confidence guesses do not become training targets.</small></li>
              <li><span>04</span><strong>Train on a strong view</strong><small>Encourage the transformed image to keep the same class.</small></li>
            </ol>
            <figure class="boundary-diagram">
              <svg aria-labelledby="boundary-svg-title boundary-svg-description" role="img" viewBox="0 0 620 230">
                <title id="boundary-svg-title">Why unlabelled examples can help classification</title>
                <desc id="boundary-svg-description">
                  Two labelled classes form separate clusters. Unlabelled points reveal the gap between
                  clusters, suggesting a decision boundary through the low-density region.
                </desc>
                <path class="boundary-line" d="M310 24v182"/>
                <text class="boundary-label" x="155" y="27" text-anchor="middle">LABELS ONLY</text>
                <text class="boundary-label" x="465" y="27" text-anchor="middle">WITH UNLABELLED DATA</text>
                <rect class="boundary-panel" height="150" rx="3" width="270" x="20" y="44"/>
                <rect class="boundary-panel" height="150" rx="3" width="270" x="330" y="44"/>
                <path class="boundary-split" d="M38 81 271 168"/>
                <path class="boundary-split boundary-split--dashed" d="M466 52c-23 42-22 87 2 134"/>
                <g class="boundary-class-a">
                  <circle cx="73" cy="112" r="5"/><circle cx="95" cy="137" r="5"/><circle cx="116" cy="105" r="5"/>
                  <circle cx="136" cy="151" r="5"/><circle cx="162" cy="125" r="5"/><circle cx="184" cy="158" r="5"/>
                </g>
                <g class="boundary-class-b">
                  <circle cx="222" cy="81" r="5"/><circle cx="236" cy="108" r="5"/><circle cx="210" cy="129" r="5"/>
                  <circle cx="252" cy="139" r="5"/><circle cx="194" cy="87" r="5"/><circle cx="248" cy="166" r="5"/>
                </g>
                <g class="boundary-unlabelled">
                  <circle cx="382" cy="109" r="4"/><circle cx="401" cy="133" r="4"/><circle cx="418" cy="91" r="4"/>
                  <circle cx="432" cy="153" r="4"/><circle cx="506" cy="87" r="4"/><circle cx="527" cy="120" r="4"/>
                  <circle cx="540" cy="153" r="4"/><circle cx="559" cy="99" r="4"/>
                </g>
                <g class="boundary-class-a">
                  <circle cx="372" cy="116" r="5"/><circle cx="393" cy="148" r="5"/><circle cx="414" cy="124" r="5"/>
                </g>
                <g class="boundary-class-b">
                  <circle cx="524" cy="78" r="5"/><circle cx="548" cy="134" r="5"/><circle cx="566" cy="164" r="5"/>
                </g>
                <text class="boundary-caption" x="155" y="217" text-anchor="middle">Boundary is underconstrained.</text>
                <text class="boundary-caption" x="465" y="217" text-anchor="middle">Clusters suggest a low-density split.</text>
              </svg>
              <figcaption>
                Conceptual illustration of the semi-supervised assumption, informed by
                <a href="https://doi.org/10.1007/s10994-019-05855-6" rel="noopener noreferrer" target="_blank">
                  van Engelen &amp; Hoos (2020)
                </a>; points are not project data.
              </figcaption>
            </figure>
            <p class="small-note">
              Reported classifier: FixMatch +
              <a href="https://arxiv.org/abs/1905.11946" rel="noopener noreferrer" target="_blank">EfficientNetB1</a>.
              The thesis reviews
              <a href="https://arxiv.org/abs/1905.02249" rel="noopener noreferrer" target="_blank">MixMatch</a>
              only as background.
            </p>
            <div class="learning-caveat">
              <span class="field-note-mark">WHAT THE NOTES DON'T CLAIM</span>
              <p>
                Active learning is future work; no query policy or labeling-efficiency gain is reported.
                Pseudo-labels can reinforce confident errors, so augmentations must preserve species identity.
              </p>
            </div>
          </div>
          <aside aria-label="Reported experiment result" class="result-card">
            <span class="result-kicker">REPORTED CLASSIFICATION ACCURACY</span>
            <strong>40% <i aria-hidden="true" class="bi bi-arrow-right"></i> 65%</strong>
            <span>with FixMatch + EfficientNetB1</span>
            <p>Test-set size, split protocol, and class breakdown were not specified.</p>
          </aside>
        </div>
      </EditorialSection>

      <EditorialSection
          index="04 / Feature engineering"
          section-id="toolkit"
          title="Geospatial feature engineering"
          :divided="true"
          class="wide-section"
      >
        <p class="section-intro">
          FRModel aligns multispectral rasters and LiDAR, then derives texture and height features for spatial analysis.
        </p>
        <p class="section-intro">
          The separate <a href="https://github.com/Eve-ning/glcm-cupy" rel="noopener noreferrer" target="_blank">GLCM CuPy project</a>
          moves binned GLCM computation to CUDA. Its documentation shows how binning can shrink a 256&times;256
          co-occurrence matrix to 16&times;16 for 8-bit input; the library accepts NumPy or CuPy arrays and also
          supports cross-channel GLCM. See the
          <a href="https://eve-ning.github.io/glcm-cupy/setup/glcm_usage.html" rel="noopener noreferrer" target="_blank">standard usage guide</a>
          and <a href="https://eve-ning.github.io/glcm-cupy/setup/glcm_cross_usage.html" rel="noopener noreferrer" target="_blank">cross-channel guide</a>.
        </p>
        <div class="toolkit-diagram">
          <div class="toolkit-input">
            <span class="diagram-label">INPUTS</span>
            <strong>5-band GeoTIFF</strong>
            <span>RGB · Red Edge · NIR</span>
            <strong>LiDAR / LAS</strong>
            <span>Projected onto the raster grid</span>
          </div>
          <div aria-hidden="true" class="diagram-connector"><i class="bi bi-arrow-right"></i></div>
          <div class="toolkit-engine">
            <span class="diagram-label">FEATURE ENGINE</span>
            <strong>Windowed GLCM</strong>
            <span>Contrast · ASM · Mean · Variance · Correlation</span>
            <span class="engine-note">Python API · Cython acceleration</span>
          </div>
          <div aria-hidden="true" class="diagram-connector"><i class="bi bi-arrow-right"></i></div>
          <div class="toolkit-output">
            <span class="diagram-label">OUTPUT</span>
            <strong>Spatial features</strong>
            <span>Cluster, score, and visualise in 2D / 3D</span>
          </div>
        </div>
      </EditorialSection>

      <EditorialSection
          index="05 / Segmentation"
          section-id="segmentation"
          title="Tree-crown segmentation experiments"
          :divided="true"
          class="wide-section"
      >
        <p class="section-intro">
          The project explored a classical segmentation chain: reconstruct a narrow-band view,
          threshold near-infrared, then use a
          <a href="https://docs.scipy.org/doc/scipy/reference/generated/scipy.ndimage.distance_transform_edt.html" rel="noopener noreferrer" target="_blank">distance transform</a>,
          <a href="https://scikit-image.org/docs/stable/auto_examples/segmentation/plot_watershed.html" rel="noopener noreferrer" target="_blank">watershed</a>,
          and <a href="https://scikit-image.org/docs/stable/api/skimage.feature.html#skimage.feature.canny" rel="noopener noreferrer" target="_blank">Canny edges</a>
          to propose crown boundaries.
        </p>
        <div class="field-note">
          <span class="field-note-mark">FIELD NOTE / LIMITATION</span>
          <p>
            Watershed and height-map approaches did not behave consistently across test sets.
            Segmentation stayed an area of exploration rather than a finished, reliable production step.
          </p>
        </div>
        <div aria-label="Three stages from the canopy segmentation experiment" class="segmentation-stages">
          <figure v-for="stage in segmentationStages" :key="stage.title" class="segmentation-stage">
            <button
                :aria-label="`Preview ${stage.title} from the canopy segmentation experiment`"
                class="image-preview-button"
                type="button"
                @click="openPreview(stage.preview)"
            >
              <span class="segmentation-stage-image">
                <img :alt="stage.preview.description" :src="stage.preview.src" height="180" loading="lazy" width="180"/>
              </span>
              <span aria-hidden="true" class="preview-overlay"><i class="bi bi-zoom-in"></i> Preview</span>
            </button>
            <figcaption>
              <strong>{{ stage.title }}</strong>
              <span>{{ stage.caption }}</span>
            </figcaption>
          </figure>
        </div>
        <p class="small-note segmentation-source-note">
          Three views from the same thesis-poster example—not independent survey images or validated
          segmentation results.
        </p>
        <button class="poster-preview-button" type="button" @click="openPreview(segmentationPreview)">
          Preview the full segmentation poster <i aria-hidden="true" class="bi bi-zoom-in"></i>
        </button>
      </EditorialSection>

      <EditorialSection
          index="06 / Future applications"
          section-id="future-work"
          title="Potential ecological measures"
          :divided="true"
      >
        <p class="section-intro">
          These are proposed next steps, not completed project outcomes.
        </p>
        <div class="future-grid">
          <article class="future-card">
            <span>01 / WITHIN A PLOT</span>
            <h3>Alpha diversity</h3>
            <p>Count unique species in one habitat. The thesis had not settled on a diversity function.</p>
          </article>
          <article class="future-card">
            <span>02 / BETWEEN PLOTS</span>
            <h3>Beta diversity</h3>
            <p>Compare species sets across habitats; a project metric was still an open decision.</p>
          </article>
          <article class="future-card">
            <span>03 / CANOPY &amp; HEIGHT</span>
            <h3>Structure and carbon</h3>
            <p>Explore canopy coverage and LiDAR-derived height as inputs to broader estimates.</p>
          </article>
          <article class="future-card">
            <span>04 / CHANGE OVER TIME</span>
            <h3>Health and recovery</h3>
            <p>Investigate invasive species, tree health, growth, and forecasting after classification is validated.</p>
          </article>
        </div>
        <div class="open-questions">
          <span class="field-note-mark">WHAT REMAINS TO BE PROVEN</span>
          <ul>
            <li>Validate segmentation and species classification across plots, dates, and canopy conditions.</li>
            <li>Specify test splits, class-level results, and evaluation protocol for the reported accuracy.</li>
            <li>Explore novelty detection so unfamiliar inputs can be flagged instead of forced into a known class.</li>
          </ul>
        </div>
      </EditorialSection>

      <EditorialSection
          index="07 / Repositories"
          section-id="further-reading"
          title="Project repositories."
          class="wide-section"
      >
        <div class="reading-grid">
          <a class="reading-card" href="https://github.com/Eve-ning/FRModel" rel="noopener noreferrer" target="_blank">
            <span class="reading-type">OPEN SOURCE / PYTHON</span>
            <strong>FRModel on GitHub</strong>
            <span>Explore the geospatial processing and feature-engineering library.</span>
            <i aria-hidden="true" class="bi bi-arrow-up-right"></i>
          </a>
          <a class="reading-card" href="https://github.com/Eve-ning/glcm-cupy" rel="noopener noreferrer" target="_blank">
            <span class="reading-type">OPEN SOURCE / CUDA + CUPY</span>
            <strong>GLCM CuPy</strong>
            <span>A reusable binned GLCM library for NumPy and CuPy arrays, including cross-channel transforms.</span>
            <i aria-hidden="true" class="bi bi-arrow-up-right"></i>
          </a>
          <a class="reading-card" href="https://github.com/FR-DC/FRDC-ML/" rel="noopener noreferrer" target="_blank">
            <span class="reading-type">OPEN SOURCE / RESEARCH</span>
            <strong>FRDC-ML</strong>
            <span>Explore the research machine-learning pipeline and model experiments.</span>
            <i aria-hidden="true" class="bi bi-arrow-up-right"></i>
          </a>
        </div>
      </EditorialSection>
    </div>
    <GalleryLightbox v-if="selectedImage" :image="selectedImage" @close="selectedImage = null"/>
  </main>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import EditorialSection from "@/components/EditorialSection.vue";
import GalleryLightbox from "@/components/GalleryLightbox.vue";
import canopyImage from "@/assets/frmodel/forest-canopy.jpg";
import canopyInputImage from "@/assets/frmodel/canopy-input.png";
import canopyOverlayImage from "@/assets/frmodel/canopy-overlay.png";
import canopyWatershedImage from "@/assets/frmodel/canopy-watershed.png";
import segmentationImage from "@/assets/frmodel/segmentation-workflow.jpg";
import type {HeroImage} from "@/types/heroImage";

const canopyPreview: HeroImage = {
  description: "Aerial view of dense Casuarina forest canopy from a drone survey",
  src: canopyImage,
};
const segmentationPreview: HeroImage = {
  description: "Research poster showing an exploratory canopy-segmentation workflow",
  src: segmentationImage,
};
const segmentationStages: Array<{
  title: string;
  caption: string;
  preview: HeroImage & {src: string};
}> = [
  {
    title: "RGB reconstruction",
    caption: "Canopy view reconstructed from the multispectral bands.",
    preview: {
      description: "Forest canopy input crop from the segmentation poster.",
      src: canopyInputImage,
    },
  },
  {
    title: "Watershed proposal",
    caption: "Regions proposed as individual canopy crowns.",
    preview: {
      description: "Color-coded watershed regions from the exploratory segmentation poster.",
      src: canopyWatershedImage,
    },
  },
  {
    title: "Exploratory overlay",
    caption: "Watershed regions and edges over the canopy view.",
    preview: {
      description: "Exploratory segmentation overlay from the thesis poster.",
      src: canopyOverlayImage,
    },
  },
];
const selectedImage = ref<HeroImage | null>(null);

const openPreview = (image: HeroImage) => {
  selectedImage.value = image;
};
</script>

<style scoped>
.frmodel-view {
  --ground: var(--bg-page);
  --surface: var(--bg-card);
  --mid: var(--text-secondary);
  --mist: var(--text-primary);
  --brass: var(--color-accent);
  --line: color-mix(in srgb, var(--border-color) 68%, transparent);
  --chart-class-a: var(--color-signature-deep);
  --chart-class-b: var(--color-secondary-accent);
  --chart-unlabelled: var(--text-secondary);
  position: relative;
  isolation: isolate;
  overflow: clip;
  background:
    radial-gradient(ellipse at 82% 4%, color-mix(in srgb, var(--color-signature-deep) 12%, transparent), transparent 38rem),
    var(--ground);
  color: var(--mist);
  font: 16px/1.65 var(--font-body);
  -webkit-font-smoothing: antialiased;
}

.frmodel-view,
.frmodel-view * {
  box-sizing: border-box;
}

.frmodel-view a { color: inherit; }

.frmodel-view :deep(.editorial-section__title) { color: var(--mist); }
.frmodel-view :deep(.editorial-index) { color: var(--brass); }
.frmodel-view :deep(.editorial-section__description) { color: color-mix(in srgb, var(--mist) 70%, var(--mid)); }
.frmodel-view :deep(.editorial-section--divided) { border-color: var(--line); }

.frmodel-view :deep(.wide-section) {
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.3rem, 3vw, 2rem);
}

.frmodel-grain {
  position: absolute;
  z-index: 0;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: .055;
  mix-blend-mode: soft-light;
  pointer-events: none;
}

.project-hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 72% 45%, color-mix(in srgb, var(--color-signature-deep) 18%, transparent), transparent 32rem),
    linear-gradient(145deg, var(--bg-secondary), var(--ground) 72%);
}

.project-hero-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(260px, .8fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 6rem);
  min-height: 610px;
  padding-block: clamp(4rem, 9vw, 7.5rem);
}

.project-hero-copy { position: relative; z-index: 1; }

.project-eyebrow,
.reading-type,
.diagram-label,
.field-note-mark {
  color: var(--brass);
  font: 500 .66rem/1.5 var(--font-mono);
  letter-spacing: .14em;
  text-transform: uppercase;
}

.project-eyebrow {
  display: flex;
  align-items: center;
  gap: .75rem;
  margin: 0 0 1.4rem;
}

.project-eyebrow::before {
  width: 1.5rem;
  height: 1px;
  background: currentColor;
  content: "";
}

.project-hero h1 {
  max-width: 760px;
  margin: 0;
  color: var(--mist);
  font: 400 clamp(3rem, 5.2vw, 4.4rem)/.98 var(--font-display);
  letter-spacing: -.035em;
}

.project-hero h1 em {
  color: var(--brass);
  font-weight: 400;
}

.project-deck {
  max-width: 38rem;
  margin: 1.5rem 0 0;
  color: var(--mid);
  font-size: clamp(1rem, 1.7vw, 1.13rem);
  line-height: 1.7;
}

.project-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem 1.4rem;
  margin-top: 2rem;
}

.action-link {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .65rem 0;
  color: var(--mist);
  font-size: .75rem;
  font-weight: 500;
  letter-spacing: .08em;
  text-decoration: none;
  text-transform: uppercase;
}

.action-link--primary {
  padding-inline: 1rem;
  border: 1px solid color-mix(in srgb, var(--brass) 70%, transparent);
  border-radius: var(--radius-control);
  background: color-mix(in srgb, var(--brass) 10%, transparent);
  color: var(--brass);
}

.action-link:hover {
  border-color: var(--brass);
  color: var(--brass);
}

.action-link:focus-visible,
.reading-card:focus-visible,
.image-preview-button:focus-visible,
.poster-preview-button:focus-visible {
  outline: 2px solid var(--brass);
  outline-offset: 4px;
}

.project-byline {
  margin: 2.2rem 0 0;
  color: color-mix(in srgb, var(--mist) 58%, var(--mid));
  font: .64rem var(--font-mono);
  letter-spacing: .08em;
  text-transform: uppercase;
}

.hero-figure {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: .7rem;
  border: 1px solid color-mix(in srgb, var(--brass) 34%, var(--line));
  background: color-mix(in srgb, var(--surface) 72%, transparent);
  box-shadow: var(--shadow-card-elevated);
  transform: rotate(1.5deg);
}

.hero-figure img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 1;
  object-fit: cover;
  filter: saturate(.82) contrast(1.04);
}

.image-preview-button {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: zoom-in;
}

.image-preview-button img {
  transition: filter .25s ease, transform .35s ease;
}

.image-preview-button:hover img,
.image-preview-button:focus-visible img {
  filter: saturate(1) contrast(1.06);
  transform: scale(1.025);
}

.preview-overlay {
  position: absolute;
  right: .65rem;
  bottom: .65rem;
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: .4rem .65rem;
  border: 1px solid color-mix(in srgb, var(--brass) 62%, transparent);
  background: var(--bg-secondary);
  color: var(--mist);
  font: .62rem var(--font-mono);
  letter-spacing: .06em;
  text-transform: uppercase;
}

.image-preview-button:hover .preview-overlay,
.image-preview-button:focus-visible .preview-overlay { color: var(--brass); }

.hero-figure figcaption {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: .4rem 1rem;
  color: color-mix(in srgb, var(--mist) 72%, var(--mid));
  font: .58rem/1.5 var(--font-mono);
  letter-spacing: .08em;
  text-transform: uppercase;
}

.hero-figure figcaption { padding: .65rem .25rem .1rem; }

.hero-orbit {
  position: absolute;
  top: 50%;
  right: max(-8rem, calc((100vw - 1500px) / 2));
  width: clamp(260px, 39vw, 520px);
  color: var(--brass);
  opacity: .15;
  transform: translateY(-50%);
}

.hero-orbit svg { display: block; width: 100%; }

.frmodel-content {
  position: relative;
  z-index: 1;
  padding-bottom: 5rem;
}

.section-lede {
  max-width: 56rem;
  margin: 0 0 1.7rem;
  color: var(--mist);
  font: 400 clamp(1.45rem, 2.6vw, 2.05rem)/1.3 var(--font-display);
}

.section-intro {
  max-width: 52rem;
  margin: 0 0 1.6rem;
  color: var(--mid);
  font-size: .96rem;
  line-height: 1.75;
}

.field-copy > p:first-child {
  margin-top: 0;
  color: var(--mid);
  font-size: .88rem;
  line-height: 1.75;
}

.sample-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-top: 1.3rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--line);
}

.sample-stats div { display: grid; gap: .2rem; }

.sample-stats strong {
  color: var(--brass);
  font: 500 clamp(1.6rem, 3vw, 2.2rem)/1 var(--font-display);
}

.sample-stats span,
.small-note {
  color: color-mix(in srgb, var(--mist) 66%, var(--mid));
  font-size: .8rem;
  line-height: 1.55;
}

.small-note { margin: .8rem 0 0; }
.small-note a,
.section-intro a,
.architecture-note a,
.workflow-diagram a {
  color: var(--brass);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--brass) 54%, transparent);
  text-underline-offset: .18em;
}

.workflow-diagram {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.workflow-diagram li {
  position: relative;
  display: grid;
  grid-template-columns: 3rem minmax(12rem, .45fr) minmax(0, 1fr);
  align-items: center;
  gap: .6rem 1rem;
  min-height: 0;
  padding: 1rem 1.2rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--surface) 78%, var(--ground));
}

.workflow-diagram li:not(:last-child)::after {
  position: absolute;
  z-index: 1;
  bottom: -.55rem;
  left: 2.45rem;
  height: .55rem;
  border-left: 1px solid var(--brass);
  content: "";
}

.workflow-number {
  color: var(--brass);
  font: .78rem var(--font-mono);
  letter-spacing: .1em;
}

.workflow-diagram strong {
  color: var(--mist);
  font: 500 1.45rem/1.2 var(--font-display);
}

.workflow-diagram li > span:last-child {
  color: var(--mid);
  font-size: .9rem;
  line-height: 1.6;
}

.architecture-note {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .5rem 1rem;
  margin-top: 1.1rem;
  padding: .9rem 1rem;
  border-left: 1px solid var(--brass);
  background: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
  color: var(--mid);
  font-size: .88rem;
  line-height: 1.6;
}

.architecture-note strong {
  color: var(--mist);
  font-weight: 500;
}

.learning-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

.learning-copy .section-intro { margin-bottom: 1rem; }

.fixmatch-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.fixmatch-flow li {
  display: grid;
  grid-template-columns: 2.5rem minmax(12rem, .55fr) minmax(0, 1fr);
  align-items: center;
  gap: .5rem 1rem;
  min-height: 0;
  padding: .85rem 1rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-card) 86%, transparent);
}

.fixmatch-flow li > span {
  color: var(--brass);
  font: .75rem var(--font-mono);
}

.fixmatch-flow strong { color: var(--mist); font-size: .98rem; font-weight: 500; }
.fixmatch-flow small { color: var(--mid); font-size: .86rem; line-height: 1.5; }

.boundary-diagram {
  max-width: 860px;
  margin: 1rem 0 0;
  padding: .65rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-secondary) 66%, transparent);
}

.boundary-diagram svg {
  display: block;
  width: 100%;
  height: auto;
}

.boundary-diagram figcaption {
  margin-top: .55rem;
  color: var(--mid);
  font-size: .76rem;
  line-height: 1.5;
}

.boundary-panel {
  fill: color-mix(in srgb, var(--bg-secondary) 86%, transparent);
  stroke: color-mix(in srgb, var(--mist) 20%, transparent);
  stroke-width: 1;
}

.boundary-label,
.boundary-caption {
  fill: var(--mist);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 1px;
}

.boundary-label { fill: var(--brass); font-size: 12px; }
.boundary-caption { fill: var(--mid); font-size: 10px; letter-spacing: .2px; }
.boundary-line { stroke: color-mix(in srgb, var(--mist) 20%, transparent); stroke-width: 1; }
.boundary-split { fill: none; stroke: var(--color-primary); stroke-width: 2; }
.boundary-split--dashed { stroke-dasharray: 6 5; }
.boundary-class-a { fill: var(--chart-class-a); }
.boundary-class-b { fill: var(--chart-class-b); }
.boundary-unlabelled { fill: var(--chart-unlabelled); opacity: .5; }

.learning-caveat {
  margin-top: 1rem;
  padding: .9rem 1rem;
  border-left: 1px solid var(--brass);
  background: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
}

.learning-caveat p {
  margin: .45rem 0 0;
  color: var(--mid);
  font-size: .86rem;
  line-height: 1.6;
}

.result-card {
  display: grid;
  grid-template-columns: auto auto minmax(14rem, 1fr);
  align-items: center;
  justify-items: start;
  gap: .55rem 1.5rem;
  padding: 1.5rem;
  border: 1px solid color-mix(in srgb, var(--brass) 55%, var(--line));
  background:
    radial-gradient(circle at 100% 0, color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 55%),
    color-mix(in srgb, var(--bg-card) 84%, transparent);
}

.result-kicker {
  grid-column: 1 / -1;
  color: var(--brass);
  font: .68rem var(--font-mono);
  letter-spacing: .1em;
}

.result-card > strong {
  display: flex;
  align-items: center;
  gap: .6rem;
  color: var(--mist);
  font: 500 clamp(2rem, 4vw, 3rem)/1 var(--font-display);
  white-space: nowrap;
}

.result-card > strong i { color: var(--brass); font-size: 1.1rem; }
.result-card > span:not(.result-kicker) { color: var(--mid); font-size: .86rem; }
.result-card p { margin: 0; color: var(--mid); font-size: .8rem; }

.toolkit-diagram {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .5rem;
}

.toolkit-input,
.toolkit-engine,
.toolkit-output {
  display: grid;
  align-content: start;
  gap: .45rem;
  min-height: 0;
  padding: 1.1rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-card) 86%, transparent);
}

.toolkit-engine {
  border-color: color-mix(in srgb, var(--brass) 42%, var(--line));
  background: linear-gradient(
    145deg,
    color-mix(in srgb, var(--color-accent) 8%, var(--bg-card)),
    color-mix(in srgb, var(--bg-secondary) 72%, transparent)
  );
}

.diagram-label {
  margin-bottom: .35rem;
  font-size: .7rem;
}

.toolkit-diagram strong { color: var(--mist); font: 500 1.3rem var(--font-display); }
.toolkit-diagram span:not(.diagram-label) { color: var(--mid); font-size: .86rem; line-height: 1.55; }
.toolkit-engine .engine-note { margin-top: .45rem; color: var(--brass) !important; }

.diagram-connector {
  display: grid;
  place-items: center;
  color: var(--brass);
  font-size: 1.2rem;
  min-height: 1.2rem;
  transform: rotate(90deg);
}

.field-note {
  padding: 1rem 1.1rem;
  border-left: 1px solid var(--brass);
  background: color-mix(in srgb, var(--bg-secondary) 76%, transparent);
}

.field-note p { margin: .5rem 0 0; color: var(--mid); font-size: .86rem; line-height: 1.65; }
.field-note-mark { font-size: .59rem; }

.future-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .7rem;
}

.future-card {
  min-height: 160px;
  padding: 1rem 1.1rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-card) 84%, transparent);
}

.future-card > span {
  color: var(--brass);
  font: .58rem var(--font-mono);
  letter-spacing: .09em;
}

.future-card h3 {
  margin: .55rem 0 .35rem;
  color: var(--mist);
  font: 500 1.3rem var(--font-display);
}

.future-card p {
  margin: 0;
  color: var(--mid);
  font-size: .84rem;
  line-height: 1.6;
}

.open-questions {
  margin-top: 1rem;
  padding: 1rem 1.1rem;
  border-left: 1px solid var(--brass);
  background: color-mix(in srgb, var(--bg-secondary) 76%, transparent);
}

.open-questions ul {
  display: grid;
  gap: .45rem;
  margin: .65rem 0 0;
  padding-left: 1rem;
  color: var(--mid);
  font-size: .84rem;
  line-height: 1.6;
}

.segmentation-stages {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .75rem;
  margin-top: .5rem;
}

.segmentation-stage {
  display: grid;
  align-content: start;
  margin: 0;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-card) 84%, transparent);
}

.segmentation-stage .image-preview-button {
  display: grid;
  height: 250px;
  place-items: center;
  padding: .75rem;
  background: color-mix(in srgb, var(--bg-secondary) 72%, transparent);
}

.segmentation-stage-image {
  display: block;
  width: min(100%, 220px);
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 50%;
}

.segmentation-stage-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.segmentation-stage figcaption {
  display: grid;
  align-content: start;
  gap: .3rem;
  padding: .85rem 1rem 1rem;
}

.segmentation-stage figcaption strong {
  color: var(--mist);
  font: 500 1.15rem/1.2 var(--font-display);
}

.segmentation-stage figcaption span {
  color: var(--mid);
  font-size: .82rem;
  line-height: 1.5;
}

.segmentation-source-note { margin-top: .75rem; }

.poster-preview-button {
  display: inline-flex;
  align-items: center;
  gap: .55rem;
  margin-top: .35rem;
  padding: .65rem .9rem;
  border: 1px solid color-mix(in srgb, var(--brass) 58%, var(--line));
  background: color-mix(in srgb, var(--bg-card) 84%, transparent);
  color: var(--brass);
  font: 500 .72rem var(--font-mono);
  letter-spacing: .06em;
  text-transform: uppercase;
  cursor: pointer;
}

.poster-preview-button:hover { background: var(--bg-secondary); }

.reading-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: .7rem;
}

.reading-card {
  position: relative;
  display: grid;
  align-content: start;
  gap: .5rem;
  min-height: 0;
  padding: 1.15rem 2.6rem 1.15rem 1.15rem;
  border: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg-card) 86%, transparent);
  text-decoration: none;
  transition: border-color .2s ease, background-color .2s ease, transform .2s ease;
}

.reading-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--brass) 58%, var(--line));
  background: var(--bg-secondary);
}

.reading-card strong { color: var(--mist); font: 500 1.25rem/1.2 var(--font-display); }
.reading-card > span:last-of-type { color: var(--mid); font-size: .86rem; line-height: 1.55; }
.reading-card > i { position: absolute; top: 1.15rem; right: 1.15rem; color: var(--brass); }

@media (max-width: 900px) {
  .project-hero-inner { grid-template-columns: minmax(0, 1fr); min-height: auto; }
  .hero-figure { width: min(100%, 620px); margin-left: auto; }
  .hero-orbit { top: 60%; right: -9rem; }
}

@media (max-width: 700px) {
  .project-hero-inner { gap: 2.5rem; padding-block: 4.5rem; }
  .project-hero h1 { font-size: clamp(3rem, 13vw, 5rem); }
  .segmentation-stages { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .segmentation-stage .image-preview-button { height: auto; aspect-ratio: 1 / 1; }
  .sample-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .result-card { grid-template-columns: minmax(0, 1fr); }
  .result-kicker { grid-column: auto; }
  .workflow-diagram li { grid-template-columns: 2.5rem minmax(0, 1fr); }
  .workflow-diagram li > span:last-child { grid-column: 2; }
  .fixmatch-flow li { grid-template-columns: 2rem minmax(0, 1fr); }
  .fixmatch-flow small { grid-column: 2; }
}

@media (max-width: 520px) {
  .project-eyebrow { font-size: .58rem; letter-spacing: .1em; }
  .project-hero-actions { display: grid; justify-items: start; }
  .segmentation-stages { grid-template-columns: minmax(0, 1fr); }
  .segmentation-stage .image-preview-button { height: 190px; padding: .5rem; }
  .segmentation-stage-image { width: min(100%, 170px); }
  .future-grid { grid-template-columns: minmax(0, 1fr); }
  .sample-stats { grid-template-columns: minmax(0, 1fr); gap: .6rem; }
  .sample-stats span { font-size: .74rem; }
}

@media (prefers-reduced-motion: reduce) {
  .reading-card,
  .image-preview-button img { transition: none; }
}
</style>

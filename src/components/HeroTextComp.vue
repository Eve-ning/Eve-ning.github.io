<template>
  <header class="hero-text">
    <div class="hero-inner">
      <div class="hero-sigil-row">
        <HeroSigil :section="section"/>
      </div>
      <p class="hero-kicker">{{ eyebrow }}</p>
      <div
          :class="{ 'hero-content--solo': !$slots.aside && !taglines.length }"
          class="hero-content"
      >
        <div class="hero-primary">
          <h1 :id="titleId" :class="{ 'hero-title--display': display }" class="hero-title">
            <slot name="title">{{ title }}</slot>
          </h1>
          <template v-if="$slots.aside">
            <p
                v-for="(line, idx) in taglines"
                :key="idx"
                class="hero-tagline hero-tagline-primary"
            >
              {{ line }}
            </p>
          </template>
        </div>
        <div v-if="$slots.aside || taglines.length" class="hero-aside">
          <slot name="aside">
            <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
              {{ line }}
            </p>
          </slot>
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
import type {SiteSection} from "@/types/siteSection";

interface Props {
  title: string;
  eyebrow: string;
  taglines?: string[];
  section: SiteSection;
  display?: boolean;
  titleId?: string;
}

withDefaults(defineProps<Props>(), {
  taglines: () => [],
  display: false,
  titleId: undefined,
});
</script>

<style scoped>
.hero-text {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 2.5rem var(--layout-page-gutter) var(--layout-section-padding);
  border-bottom: 1px solid color-mix(in srgb, var(--brand-mist) 15%, transparent);
  background:
    radial-gradient(ellipse at 82% 10%, color-mix(in srgb, var(--brand-mid) 28%, transparent), transparent 34rem),
    var(--brand-ground);
  color: var(--brand-mist);
}

.hero-text::after {
  position: absolute;
  z-index: -1;
  right: -7rem;
  bottom: -16rem;
  width: min(60vw, 560px);
  aspect-ratio: 1;
  border: 1px solid color-mix(in srgb, var(--brand-brass) 13%, transparent);
  border-radius: 50%;
  box-shadow:
    0 0 0 3rem color-mix(in srgb, var(--brand-brass) 2%, transparent),
    0 0 0 7rem color-mix(in srgb, var(--brand-brass) 2%, transparent);
  content: "";
  pointer-events: none;
}

.hero-inner {
  max-width: var(--layout-content-width);
  margin: 0 auto;
}

.hero-sigil-row {
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.hero-kicker {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.2rem;
  color: var(--brand-brass);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.hero-kicker::before {
  width: 1.5rem;
  height: 1px;
  background: currentColor;
  content: "";
}

.hero-content {
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: end;
  gap: var(--layout-section-gap);
}

.hero-primary {
  grid-column: span 7;
  min-width: 0;
}

.hero-content--solo .hero-primary { grid-column: 1 / -1; }

.hero-title {
  margin: 0;
  padding-bottom: .08em;
  color: var(--brand-mist);
  font-family: var(--font-display);
  font-size: clamp(3rem, 6vw, 5.2rem);
  font-weight: 400;
  letter-spacing: -.035em;
  line-height: .96;
}

.hero-title::after {
  display: block;
  width: 4.5rem;
  height: 1px;
  margin-top: 1.1rem;
  background: linear-gradient(90deg, var(--brand-brass), transparent);
  content: "";
}

.hero-title--display { font-size: clamp(4rem, 9vw, 7rem); }

.hero-aside {
  grid-column: span 5;
  min-width: 0;
  padding: .25rem 0 .25rem clamp(1.25rem, 3vw, 2.5rem);
  border-left: 1px solid color-mix(in srgb, var(--brand-brass) 40%, transparent);
}

.hero-tagline {
  margin: 0;
  color: color-mix(in srgb, var(--brand-mist) 80%, var(--brand-mid));
  font-size: clamp(1rem, 2vw, 1.15rem);
  font-weight: 400;
  line-height: 1.65;
}

.hero-tagline + .hero-tagline {
  margin-top: .75rem;
}

.hero-tagline-primary {
  max-width: 38rem;
  margin-top: 1rem;
}

@media (max-width: 768px) {
  .hero-text { padding-top: 2rem; }
  .hero-content { grid-template-columns: minmax(0, 1fr); gap: 1.25rem; }
  .hero-primary,
  .hero-aside { grid-column: 1; }
  .hero-aside {
    padding: 1rem 0 0;
    border-top: 1px solid color-mix(in srgb, var(--brand-brass) 32%, transparent);
    border-left: 0;
  }
  .hero-text::after { right: -12rem; }
  .hero-title--display { font-size: clamp(3.5rem, 17vw, 5.5rem); }
}
</style>

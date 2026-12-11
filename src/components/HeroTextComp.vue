<template>
  <header class="hero-text">
    <div class="hero-inner">
      <div class="hero-copy">
        <p class="hero-kicker">{{ eyebrow }}</p>
        <h1 :id="titleId" :class="{ 'hero-title--display': display }" class="hero-title">
          <slot name="title">{{ title }}</slot>
        </h1>
        <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
          {{ line }}
        </p>
        <div v-if="$slots.aside" class="hero-aside">
          <slot name="aside"/>
        </div>
      </div>
      <SiteEmblem :section="section" class="hero-sigil-art"/>
    </div>
  </header>
</template>

<script lang="ts" setup>
import type {SiteSection} from "@/types/siteSection";
import SiteEmblem from "@/components/SiteEmblem.vue";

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
  padding: clamp(5rem, 11vw, 9.5rem) var(--layout-page-gutter) 5rem;
  background: transparent;
  color: var(--hero-foreground);
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(var(--hero-emblem-size), 5fr);
  align-items: center;
  gap: var(--layout-section-gap);
  max-width: var(--layout-content-width);
  margin: 0 auto;
}

.hero-copy { min-width: 0; }
.hero-sigil-art {
  width: var(--hero-emblem-size);
  height: var(--hero-emblem-size);
  justify-self: center;
  max-width: 100%;
  color: var(--hero-accent);
}

.hero-kicker {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.2rem;
  color: var(--hero-accent);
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

.hero-title {
  margin: 0;
  padding-bottom: .08em;
  color: var(--hero-foreground);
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
  background: linear-gradient(90deg, var(--hero-accent), transparent);
  content: "";
}

.hero-title--display { font-size: clamp(4rem, 9vw, 7rem); }

.hero-aside {
  min-width: 0;
  max-width: 38rem;
  margin-top: 1.5rem;
}

.hero-tagline {
  margin: 0;
  color: var(--hero-muted);
  font-size: clamp(1rem, 2vw, 1.15rem);
  font-weight: 400;
  line-height: 1.65;
}

.hero-tagline + .hero-tagline { margin-top: .75rem; }

@media (max-width: 768px) {
  .hero-text { padding-top: 5rem; padding-bottom: 4rem; }
  .hero-inner { grid-template-columns: minmax(0, 1fr); gap: 1.5rem; }
  .hero-sigil-art {
    grid-row: 1;
    justify-self: center;
  }
  .hero-copy { grid-row: 2; }
  .hero-title--display { font-size: clamp(3.5rem, 17vw, 5.5rem); }
}
</style>

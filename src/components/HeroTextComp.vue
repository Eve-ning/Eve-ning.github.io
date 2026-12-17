<template>
  <header class="hero-text">
    <div aria-hidden="true" class="hero-atmosphere"></div>
    <div class="hero-inner">
      <div class="hero-emblem">
        <SiteEmblem class="hero-sigil-art"/>
      </div>
      <div class="hero-copy">
        <h1 :id="titleId" :key="replay" :class="{ 'hero-title--display': display }" class="hero-title">
          <slot name="title">{{ title }}</slot>
        </h1>
        <p v-for="(line, idx) in taglines" :key="idx" :class="{ 'hero-tagline--lead': idx === 0 }" class="hero-tagline">
          {{ line }}
        </p>
        <div v-if="$slots.aside" class="hero-aside">
          <slot name="aside"/>
        </div>
      </div>
    </div>
    <div aria-hidden="true" class="hero-calibration">
      <span></span>
      <i></i>
      <span></span>
    </div>
  </header>
</template>

<script lang="ts" setup>
import {onActivated, ref} from "vue";
import SiteEmblem from "@/components/SiteEmblem.vue";

// Remounting the title replays its draw-in when a cached page returns
const replay = ref(0);
onActivated(() => {
  replay.value += 1;
});

interface Props {
  title: string;
  taglines?: string[];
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
  padding: clamp(3.75rem, 7vw, 6.5rem) var(--layout-page-gutter) 2.5rem;
  color: var(--hero-foreground);
}

.hero-atmosphere {
  position: absolute;
  z-index: -1;
  top: -4rem;
  left: 50%;
  width: min(100%, 56rem);
  height: 28rem;
  transform: translateX(-50%);
  background: radial-gradient(ellipse at 50% 42%, var(--ambient-glow), var(--ambient-glow-edge) 42%, transparent 74%);
  pointer-events: none;
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 56rem;
  margin: 0 auto;
  text-align: center;
}

.hero-emblem {
  display: grid;
  view-transition-name: hero-emblem;
  width: var(--hero-emblem-size);
  height: var(--hero-emblem-size);
  margin-bottom: 1.1rem;
  place-items: center;
  color: var(--hero-accent);
  filter: drop-shadow(0 0 24px color-mix(in srgb, var(--hero-accent) 9%, transparent));
}

.hero-sigil-art {
  width: var(--hero-emblem-size);
  height: var(--hero-emblem-size);
  max-width: 100%;
}

.hero-copy {
  display: flex;
  min-width: 0;
  flex-direction: column;
  align-items: center;
}

.hero-title {
  view-transition-name: hero-title;
  max-width: 14ch;
  margin: 0;
  color: var(--hero-foreground);
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 8.5vw, 6.5rem);
  font-weight: 400;
  letter-spacing: -0.035em;
  line-height: 0.94;
  text-wrap: balance;
}

.hero-title :deep(em) {
  color: var(--hero-accent);
  font-weight: 400;
}

/* Outlined letters are traced left to right, then filled in */
@keyframes title-trace {
  from { clip-path: inset(-0.1em 100% -0.1em 0); }
  to { clip-path: inset(-0.1em -0.1em -0.1em 0); }
}

@keyframes title-ink {
  from {
    color: transparent;
    -webkit-text-stroke: 1px var(--hero-accent);
  }
  to {
    -webkit-text-stroke: 0 transparent;
  }
}

.hero-title,
.hero-title :deep(em) {
  animation: title-ink 1.5s ease-out 1s backwards;
}

.hero-title {
  animation:
    title-trace 2s cubic-bezier(0.45, 0, 0.2, 1) 0.2s backwards,
    title-ink 1.5s ease-out 1s backwards;
}

@media (prefers-reduced-motion: reduce) {
  .hero-title,
  .hero-title :deep(em) { animation: none; }
}

.hero-title::after {
  display: block;
  width: 3.25rem;
  height: 1px;
  margin: 1.25rem auto 0;
  background: linear-gradient(90deg, var(--hero-accent), transparent);
  content: "";
}

.hero-title--display { font-size: clamp(4.5rem, 10vw, 7.5rem); }

.hero-aside {
  min-width: 0;
  width: 100%;
  margin-top: 1.7rem;
}

.hero-tagline {
  max-width: 42rem;
  margin: 0;
  color: var(--hero-muted);
  font-size: clamp(0.98rem, 2vw, 1.1rem);
  font-weight: 400;
  line-height: 1.7;
}

.hero-tagline--lead { view-transition-name: hero-tagline; }

.hero-tagline + .hero-tagline { margin-top: .75rem; }

.hero-calibration {
  display: flex;
  view-transition-name: hero-divider;
  max-width: 18rem;
  align-items: center;
  gap: 0.55rem;
  margin: 2.5rem auto 0;
  color: var(--hero-accent);
  opacity: 0.58;
}

.hero-calibration span {
  height: 1px;
  flex: 1;
  background: currentColor;
  opacity: 0.45;
}

.hero-calibration i {
  width: 0.35rem;
  height: 0.35rem;
  border: 1px solid currentColor;
  transform: rotate(45deg);
}

@media (max-width: 768px) {
  .hero-text { padding-top: 3.5rem; }
  .hero-emblem,
  .hero-sigil-art { width: 136px; height: 136px; }
  .hero-title--display { font-size: clamp(4rem, 15vw, 6rem); }
}

@media (max-width: 420px) {
  .hero-title--display { font-size: clamp(3.6rem, 16vw, 4.5rem); }
}
</style>

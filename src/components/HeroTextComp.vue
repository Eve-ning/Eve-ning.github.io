<template>
  <div class="hero-text">
    <div aria-hidden="true" class="hero-sky"></div>
    <div aria-hidden="true" class="hero-divider"></div>
    <h1 class="hero-title">{{ title }}</h1>
    <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
      {{ line }}
    </p>
  </div>
</template>

<script lang="ts" setup>
interface Props {
  title: string;
  taglines?: string[];
}

withDefaults(defineProps<Props>(), {
  taglines: () => [],
});
</script>

<style scoped>
.hero-text {
  position: relative;
  isolation: isolate;
  max-width: 1160px;
  margin: 1rem auto 2.5rem;
  padding: clamp(3rem, 7vw, 5rem) 2rem clamp(2rem, 4vw, 3rem);
  text-align: left;
}

.hero-sky {
  position: absolute;
  z-index: -1;
  inset: 0;
  opacity: 0.25;
  background:
    radial-gradient(circle at 16% 28%, var(--color-primary) 0 1px, transparent 1.7px),
    radial-gradient(circle at 28% 66%, var(--color-signature-deep) 0 1px, transparent 1.7px),
    radial-gradient(circle at 76% 24%, var(--color-signature-deep) 0 1px, transparent 1.7px),
    radial-gradient(circle at 86% 60%, var(--color-primary) 0 1px, transparent 1.7px),
    radial-gradient(ellipse at 0% 8%, color-mix(in srgb, var(--color-primary) 10%, transparent), transparent 58%);
  mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 72%, transparent);
  pointer-events: none;
}

.hero-divider {
  position: relative;
  width: min(100%, 8rem);
  height: 1px;
  margin: 0 0 1.25rem;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-accent-highlight),
    var(--color-accent),
    var(--color-secondary-accent),
    transparent
  );
}

.hero-divider::after {
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 0 0.45rem;
  background: transparent;
  color: var(--color-primary);
  content: "✧";
  font-size: var(--type-caption);
  line-height: 1;
  transform: translate(-50%, -50%);
}

.hero-title {
  display: block;
  font-size: var(--type-display);
  margin: 0 0 0.85rem;
  padding-bottom: 0.08em;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0.025em;
  line-height: 1.2;
}

.hero-tagline {
  position: relative;
  font-size: var(--type-body);
  color: var(--text-secondary);
  font-weight: 400;
  margin: 0.5rem 0 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-text {
    margin: 0.75rem 0 2rem;
    padding: 2.75rem 1rem 1.75rem;
  }
}
</style>

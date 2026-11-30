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
  text-align: center;
}

.hero-sky {
  position: absolute;
  z-index: -1;
  inset: 0 -8vw;
  opacity: 0.55;
  background:
    radial-gradient(circle at 16% 28%, var(--color-primary) 0 1px, transparent 1.7px),
    radial-gradient(circle at 28% 66%, var(--color-signature-deep) 0 1px, transparent 1.7px),
    radial-gradient(circle at 76% 24%, var(--color-signature-deep) 0 1px, transparent 1.7px),
    radial-gradient(circle at 86% 60%, var(--color-primary) 0 1px, transparent 1.7px),
    radial-gradient(ellipse at 50% 8%, color-mix(in srgb, var(--color-primary) 13%, transparent), transparent 58%);
  mask-image: linear-gradient(to bottom, transparent, #000 18%, #000 72%, transparent);
  pointer-events: none;
}

.hero-divider {
  position: relative;
  width: min(100%, 8rem);
  height: 1px;
  margin: 0 auto 1.25rem;
  background: linear-gradient(90deg, transparent, var(--color-primary), var(--color-signature-deep), transparent);
}

.hero-divider::after {
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 0 0.45rem;
  background: transparent;
  color: var(--color-primary);
  content: "✦";
  font-size: 0.8rem;
  line-height: 1;
  text-shadow: 0 0 4px var(--bg-page), 0 0 4px var(--bg-page);
  transform: translate(-50%, -50%);
}

.hero-title {
  display: block;
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  margin: 0 0 0.85rem;
  padding-bottom: 0.08em;
  background: linear-gradient(
    105deg,
    var(--color-primary),
    color-mix(in srgb, var(--color-primary) 35%, var(--color-signature-deep)),
    var(--color-signature-deep),
    color-mix(in srgb, var(--color-primary) 35%, var(--color-signature-deep)),
    var(--color-primary)
  );
  background-size: 250% 100%;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.hero-tagline {
  position: relative;
  font-size: 1.125rem;
  color: var(--text-secondary);
  margin: 0.5rem 0 0;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-text {
    margin: 0.75rem 0 2rem;
    padding: 2.75rem 1rem 1.75rem;
  }

  .hero-title {
    font-size: clamp(2.5rem, 11vw, 3.5rem);
  }

  .hero-tagline {
    font-size: 1rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-divider {
    animation: star-glimmer 4s ease-in-out infinite alternate;
  }

  .hero-divider::after {
    animation: star-turn 8s ease-in-out infinite;
  }

  .hero-title {
    animation: gradient-drift 18s ease-in-out infinite alternate;
  }

  @keyframes star-glimmer {
    from {
      filter: drop-shadow(0 0 1px color-mix(in srgb, var(--color-primary) 25%, transparent));
      opacity: 0.75;
    }

    to {
      filter: drop-shadow(0 0 6px color-mix(in srgb, var(--color-primary) 55%, transparent));
      opacity: 1;
    }
  }

  @keyframes star-turn {
    0%, 100% {
      transform: translate(-50%, -50%) scale(0.96);
      opacity: 0.8;
    }

    50% {
      transform: translate(-50%, -50%) scale(1.08);
      opacity: 1;
    }
  }

  @keyframes gradient-drift {
    from {
      background-position: 0% 50%;
    }

    to {
      background-position: 100% 50%;
    }
  }
}
</style>

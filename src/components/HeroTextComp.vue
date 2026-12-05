<template>
  <header class="hero-text">
    <p class="hero-kicker">{{ eyebrow }}</p>
    <div class="hero-content">
      <div class="hero-primary">
        <h1 class="hero-title">{{ title }}</h1>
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
      <div class="hero-aside">
        <slot name="aside">
          <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
            {{ line }}
          </p>
        </slot>
      </div>
    </div>
  </header>
</template>

<script lang="ts" setup>
interface Props {
  title: string;
  eyebrow: string;
  taglines?: string[];
}

withDefaults(defineProps<Props>(), {
  taglines: () => [],
});
</script>

<style scoped>
.hero-text {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(2rem, 4vw, 3.5rem) clamp(1rem, 3vw, 2rem) 2rem;
  border-bottom: 1px solid color-mix(in srgb, var(--color-accent) 28%, var(--border-color));
}

.hero-kicker {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 1.5rem;
  color: var(--color-primary);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.hero-kicker::before {
  width: 1.5rem;
  height: 1px;
  background: linear-gradient(90deg, var(--color-accent-highlight), var(--color-secondary-accent));
  content: "";
}

.hero-content {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: end;
  gap: 2rem;
}

.hero-primary {
  grid-column: span 7;
  min-width: 0;
}

.hero-title {
  margin: 0;
  padding-bottom: 0.08em;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: var(--type-display);
  font-weight: 500;
  letter-spacing: 0.025em;
  line-height: 1.08;
}

.hero-title::after {
  display: block;
  width: 3.25rem;
  height: 1px;
  margin-top: 0.8rem;
  background: linear-gradient(90deg, var(--color-accent), transparent);
  content: "";
}

.hero-aside {
  grid-column: span 5;
  min-width: 0;
  padding: 0.25rem 0 0.25rem clamp(1.25rem, 3vw, 2.5rem);
  border-left: 1px solid color-mix(in srgb, var(--color-accent) 36%, var(--border-color));
}

.hero-tagline {
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--type-body);
  font-weight: 400;
  line-height: 1.65;
}

.hero-tagline + .hero-tagline {
  margin-top: 0.75rem;
}

.hero-tagline-primary {
  max-width: 38rem;
  margin-top: 1rem;
}

@media (max-width: 768px) {
  .hero-text {
    padding-top: 2rem;
  }

  .hero-content {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }

  .hero-primary,
  .hero-aside {
    grid-column: 1;
  }

  .hero-aside {
    padding: 1rem 0 0;
    border-top: 1px solid var(--border-color);
    border-left: 0;
  }
}
</style>

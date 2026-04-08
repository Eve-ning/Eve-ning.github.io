<template>
  <div class="hero-text">
    <h1 class="hero-title">{{ title }}</h1>
    <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
      {{ line }}
    </p>
  </div>
</template>

<script setup lang="ts">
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
  text-align: center;
  margin-bottom: 4rem;
  padding: 4rem 2rem 2rem;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

.hero-tagline {
  font-size: 1.125rem;
  font-style: italic;
  color: var(--text-secondary);
  margin: 0.75rem 0;
  line-height: 1.6;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-text {
    padding: 3rem 1rem 1.5rem;
    margin-bottom: 3rem;
  }

  .hero-title {
    margin-bottom: 1.5rem;
  }

  .hero-tagline {
    font-size: 1rem;
  }
}
</style>

<template>
  <div class="hero-text">
    <h1 class="hero-title">{{ title }}</h1>
    <p v-for="(line, idx) in taglines" :key="idx" class="hero-tagline">
      {{ line }}
    </p>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";

export default defineComponent({
  name: "HeroTextComp",
  props: {
    title: {
      type: String,
      required: true,
    },
    taglines: {
      type: Array as PropType<string[]>,
      default: () => [],
    },
  },
});
</script>

<style scoped>
.hero-text {
  text-align: center;
  margin-bottom: 4rem;
  padding: 4rem 2rem 2rem;
  border-bottom: 1px solid #e5e5e5;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

.hero-tagline {
  font-size: 1.125rem;
  font-style: italic;
  color: #6e6e73;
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

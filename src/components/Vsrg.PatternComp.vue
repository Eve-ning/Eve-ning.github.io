<template>
  <div class="container pattern-container">
    <div class="pattern-grid">
      <article v-for="(pattern, index) in patterns" :key="index" class="pattern-card">
        <VsrgPatternCanvasComp
            :ix="index + 1"
            :pattern="pattern"
            :width="200"
        />
      </article>
    </div>
  </div>
</template>

<script lang="ts" setup>
import VsrgPatternCanvasComp from "@/components/Vsrg.PatternCanvasComp.vue";
import {PATTERN_CONTENT} from "@/data/vsrg.pattern";

const patterns = PATTERN_CONTENT;
</script>

<style scoped>
.pattern-container {
  max-width: 1100px;
  padding-bottom: 5rem;
}

.pattern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.pattern-card {
  display: flex;
  justify-content: center;
  padding: 1.1rem;
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  background: var(--bg-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.pattern-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-card-elevated);
  transform: translateY(-2px);
}

@media (max-width: 575px) {
  .pattern-container {
    padding-bottom: 3rem;
  }
}
</style>

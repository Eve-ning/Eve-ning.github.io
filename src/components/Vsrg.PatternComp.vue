<template>
  <div class="vsrg-container">
    <div class="patterns-grid">
      <div v-for="ix in patterns.length" :key="ix" class="pattern-item">
        <VsrgPatternCanvasComp
            :ix="ix"
            :pattern="patterns[ix - 1]"
            :width="200"
            class="pattern-canvas"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import VsrgPatternCanvasComp from "@/components/Vsrg.PatternCanvasComp.vue";
import {defineComponent} from "vue";
import {PATTERN_CONTENT} from "@/data/vsrg.pattern";

export default defineComponent({
  name: "VsrgPatternComp",
  components: {VsrgPatternCanvasComp},
  computed: {
    patterns() {
      return PATTERN_CONTENT;
    },
  },
});
</script>

<style scoped>
.vsrg-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.patterns-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2rem;
}

.pattern-item {
  display: flex;
  justify-content: center;
  align-items: center;
}

.pattern-canvas {
  background: var(--bg-card);
  border-radius: 12px;
  border: 1px solid var(--border-soft);
  padding: 1.5rem;
  margin: 0 auto;
}

.pattern-canvas:hover {
  border-color: var(--accent-primary);
}

/* Responsive Design */
@media (max-width: 992px) {
  .vsrg-container {
    padding: 3rem 1.5rem;
  }

  .patterns-grid {
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .vsrg-container {
    padding: 2rem 1rem;
  }

  .patterns-grid {
    gap: 1rem;
  }

  .pattern-canvas {
    padding: 1rem;
  }
}
</style>

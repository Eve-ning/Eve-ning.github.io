<template>
  <div class="vsrg-container">
    <div class="patterns-grid">
      <div v-for="ix in patterns.length" :key="ix" class="pattern-item">
        <VSRGPatternCanvasComp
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
import VSRGPatternCanvasComp from "@/components/RhythmGames/VSRGPatternCanvasComp.vue";
import {PATTERN_CONTENT} from "@/data/vsrgs";
import {defineComponent} from "vue";

export default defineComponent({
  name: "VSRGContentComp",
  components: {VSRGPatternCanvasComp},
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
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 1.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  margin: 0 auto;
}

.pattern-canvas:hover {
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  transform: translateY(-4px);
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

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
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
  padding: 1.5rem;
  margin: 0 auto;
}

.pattern-canvas:hover {
  border-color: #0066cc;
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

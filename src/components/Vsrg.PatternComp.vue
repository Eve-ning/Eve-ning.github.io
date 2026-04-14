<template>
  <div class="container-lg">
    <div class="row g-3 justify-content-center">
      <div v-for="ix in patterns.length" :key="ix" class="col-auto">
        <div class="card">
          <div class="card-body p-3">
            <VsrgPatternCanvasComp
                :ix="ix"
                :pattern="patterns[ix - 1]"
                :width="200"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import VsrgPatternCanvasComp from "@/components/Vsrg.PatternCanvasComp.vue";
import {PATTERN_CONTENT} from "@/data/vsrg.pattern";

const patterns = PATTERN_CONTENT;
</script>

<style scoped>
.card {
  transition: border-color 0.2s ease;
  cursor: pointer;
}

.card:hover {
  border-color: var(--color-primary) !important;
}
</style>

<template>
  <div :style="{ width: `${width}px` }">
    <div class="d-flex justify-content-between">
      <div class="small fst-italic text-end">{{ ix }}</div>
      <div class="fw-bold fst-italic text-end text-primary">{{ keys }}K</div>
    </div>
    <p v-for="tag in tagTitles" :key="tag" class="tag btn btn-secondary">{{ tag }}</p>
    <canvas
        ref="canvasElement"
        :data-keys="keys"
        :data-lines="lines"
        :height="canvasHeight"
        :width="width"
        class="p-3 rounded-3 border bg-light mt-auto"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, ref, watch} from "vue";
import type {PropType} from "vue";
import {PATTERN_META} from "@/data/vsrg.pattern";
import type {PatternContent} from "@/types/vsrg.pattern";
import {drawPattern as renderPattern} from "@/utils/patternCanvas";

// Props
const props = defineProps({
  width: {
    type: Number,
    default: 300,
  },
  pattern: {
    type: Object as PropType<PatternContent>,
    required: true,
  },
  ix: Number,
});

// Template references
const canvasElement = ref<HTMLCanvasElement>();

const canvasHeight = computed(() => props.width * 1.5);
const keys = computed(() => props.pattern.keys);
const lines = computed(() => props.pattern.lines);
const tagTitles = computed(() => props.pattern.tags.map(tag => PATTERN_META[tag].title));

const draw = () => {
  const canvas = canvasElement.value;
  if (!canvas) return;

  renderPattern(canvas, props.pattern);
};

onMounted(() => {
  draw();
});

watch(() => [props.width, props.pattern] as const, draw, {flush: "post"});
</script>

<style scoped>
canvas {
  width: 100%;
  height: auto;
}

.tag {
  font-family: "Arial", serif;
  padding: 0 4px 0 4px;
  margin: 0 1px 3px 1px
}
</style>

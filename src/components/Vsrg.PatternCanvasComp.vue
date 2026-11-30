<template>
  <div class="pattern-preview" :style="{ width: `min(100%, ${width}px)` }">
    <div class="pattern-meta">
      <span class="pattern-number">Pattern {{ ix }}</span>
      <span class="pattern-keys">{{ keys }}K</span>
    </div>
    <div class="pattern-tags">
      <span v-for="tag in tagTitles" :key="tag" class="pattern-tag">{{ tag }}</span>
    </div>
    <canvas
        ref="canvasElement"
        :data-keys="keys"
        :data-lines="lines"
        :height="canvasHeight"
        :width="width"
        aria-label="VSRG note pattern preview"
        class="pattern-canvas"
        role="img"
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
.pattern-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.pattern-number {
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 600;
}

.pattern-keys {
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 700;
}

.pattern-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  min-height: 1.65rem;
  margin-bottom: 0.75rem;
}

.pattern-tag {
  padding: 0.25rem 0.65rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-size: 0.8rem;
  line-height: 1.2;
}

.pattern-canvas {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
  background: var(--bg-secondary);
}
</style>

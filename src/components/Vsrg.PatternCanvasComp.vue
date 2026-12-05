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
        tabindex="0"
        @blur="onBlur"
        @focus="onFocus"
        @mouseenter="onMouseEnter"
        @mouseleave="onMouseLeave"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, onUnmounted, ref, watch} from "vue";
import type {PropType} from "vue";
import {PATTERN_META} from "@/data/vsrg.pattern";
import type {PatternContent} from "@/types/vsrg.pattern";
import {drawPattern as renderPattern} from "@/utils/patternCanvas";
import {useTheme} from "@/composables/useTheme";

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
const {isDark} = useTheme();

// Template references
const canvasElement = ref<HTMLCanvasElement>();

const canvasHeight = computed(() => props.width * 1.5);
const keys = computed(() => props.pattern.keys);
const lines = computed(() => props.pattern.lines);
const tagTitles = computed(() => props.pattern.tags.map(tag => PATTERN_META[tag].title));
let animationFrame = 0;
let lastFrameTime = 0;
let scrollOffset = 0;
let hovered = false;
let focused = false;

const draw = () => {
  const canvas = canvasElement.value;
  if (!canvas) return;

  renderPattern(canvas, props.pattern);
};

const animate = (time: number) => {
  const canvas = canvasElement.value;
  if (!canvas || (!hovered && !focused)) {
    animationFrame = 0;
    return;
  }

  if (lastFrameTime) {
    const repeatHeight = canvas.height * 0.9 * 1.18;
    scrollOffset = (scrollOffset + (time - lastFrameTime) * 0.12) % repeatHeight;
  }
  lastFrameTime = time;
  renderPattern(canvas, props.pattern, scrollOffset, true);
  animationFrame = window.requestAnimationFrame(animate);
};

const startAnimation = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || animationFrame) return;
  lastFrameTime = 0;
  animationFrame = window.requestAnimationFrame(animate);
};

const stopAnimation = () => {
  if (hovered || focused) return;
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  lastFrameTime = 0;
  scrollOffset = 0;
  draw();
};

const onMouseEnter = () => {
  hovered = true;
  startAnimation();
};

const onMouseLeave = () => {
  hovered = false;
  stopAnimation();
};

const onFocus = () => {
  focused = true;
  startAnimation();
};

const onBlur = () => {
  focused = false;
  stopAnimation();
};

onMounted(() => {
  draw();
});

watch([() => props.width, () => props.pattern, isDark], draw, {flush: "post"});
onUnmounted(() => {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
});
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
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.06em;
}

.pattern-keys {
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.08em;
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
  border-radius: var(--radius-control);
  background: var(--bg-secondary);
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  letter-spacing: 0.03em;
  line-height: 1.2;
}

.pattern-canvas {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-surface);
  background: var(--bg-secondary);
  cursor: pointer;
}

.pattern-canvas:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}
</style>

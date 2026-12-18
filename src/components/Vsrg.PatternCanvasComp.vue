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
        @pointerdown="onPointerDown"
        @pointerenter="onPointerEnter"
        @pointerleave="onPointerLeave"
    ></canvas>
  </div>
</template>

<script setup lang="ts">
import {computed, onActivated, onDeactivated, onMounted, onUnmounted, ref, watch} from "vue";
import type {PropType} from "vue";
import {PATTERN_META} from "@/data/vsrg.pattern";
import type {PatternContent} from "@/types/vsrg.pattern";
import {drawPattern as renderPattern, getPatternRepeatHeight} from "@/utils/patternCanvas";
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
let touchFocus = false;
let visible = true;
let active = true;
let observer: IntersectionObserver | undefined;
let reducedMotion: MediaQueryList;

const draw = () => {
  const canvas = canvasElement.value;
  if (!active || !canvas?.isConnected) return;

  renderPattern(canvas, props.pattern);
};

const animate = (time: number) => {
  const canvas = canvasElement.value;
  if (!canvas || !active || !visible || document.hidden || reducedMotion.matches || (!hovered && !focused)) {
    animationFrame = 0;
    lastFrameTime = 0;
    return;
  }

  if (lastFrameTime) {
    scrollOffset = (scrollOffset + (time - lastFrameTime) * 0.12) % getPatternRepeatHeight(canvas.height);
  }
  lastFrameTime = time;
  renderPattern(canvas, props.pattern, scrollOffset, true);
  animationFrame = window.requestAnimationFrame(animate);
};

const startAnimation = () => {
  if (!active || !visible || document.hidden || reducedMotion.matches || (!hovered && !focused) || animationFrame) return;
  lastFrameTime = 0;
  animationFrame = window.requestAnimationFrame(animate);
};

const pauseAnimation = () => {
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  animationFrame = 0;
  lastFrameTime = 0;
};

const stopAnimation = () => {
  if (hovered || focused) return;
  pauseAnimation();
  scrollOffset = 0;
  draw();
};

const updateAnimation = () => {
  if (!active || !visible || document.hidden || reducedMotion.matches) {
    pauseAnimation();
  } else {
    startAnimation();
  }
};

const onPointerDown = (event: PointerEvent) => {
  touchFocus = event.pointerType === "touch";
  if (touchFocus) {
    focused = false;
    stopAnimation();
  }
};

const onPointerEnter = (event: PointerEvent) => {
  if (event.pointerType === "touch") return;
  hovered = true;
  startAnimation();
};

const onPointerLeave = (event: PointerEvent) => {
  if (event.pointerType === "touch") return;
  hovered = false;
  stopAnimation();
};

const onFocus = () => {
  if (touchFocus) return;
  focused = true;
  startAnimation();
};

const onBlur = () => {
  touchFocus = false;
  focused = false;
  stopAnimation();
};

onMounted(() => {
  reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  reducedMotion.addEventListener("change", updateAnimation);
  document.addEventListener("visibilitychange", updateAnimation);
  if ("IntersectionObserver" in window && canvasElement.value) {
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    observer.observe(canvasElement.value);
  }
  draw();
});

onActivated(() => {
  const wasInactive = !active;
  active = true;
  if (wasInactive) draw();
  if (reducedMotion) updateAnimation();
});

onDeactivated(() => {
  active = false;
  hovered = false;
  focused = false;
  touchFocus = false;
  pauseAnimation();
  scrollOffset = 0;
});

watch([() => props.width, () => props.pattern, isDark], draw, {flush: "post"});
onUnmounted(() => {
  pauseAnimation();
  observer?.disconnect();
  reducedMotion.removeEventListener("change", updateAnimation);
  document.removeEventListener("visibilitychange", updateAnimation);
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

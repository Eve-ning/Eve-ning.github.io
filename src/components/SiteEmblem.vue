<template>
  <svg
      :key="`${route.path}:${replay}`"
      :class="[`emblem--${pageMotionEntry}`, {'emblem--background-first': animateBackground}]"
      class="site-emblem"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 168 168"
      xmlns="http://www.w3.org/2000/svg"
  >
    <circle class="emblem-ring-outer" cx="84" cy="84" r="80" pathLength="1"/>
    <circle class="emblem-orbit" cx="84" cy="84" r="66"/>
    <circle class="emblem-ring-inner" cx="84" cy="84" r="46" pathLength="1"/>
    <path class="emblem-ticks" d="M84 2v10m0 144v10M2 84h10m144 0h10M26 26l7 7m102 102 7 7m0-116-7 7M33 135l-7 7" pathLength="1"/>
    <g :transform="`rotate(${target} 84 84)`">
      <path class="emblem-crescent" d="M84 48a36 36 0 1 1-24 62 28 28 0 1 0 24-62Z" pathLength="1"/>
    </g>
    <path class="emblem-spark" d="M84 72c0 8 4 12 12 12-8 0-12 4-12 12 0-8-4-12-12-12 8 0 12-4 12-12Z"/>
    <circle class="emblem-center" cx="84" cy="84" r="2"/>
  </svg>
</template>

<script lang="ts" setup>
import {computed, onActivated, ref} from "vue";
import {useRoute} from "vue-router";
import {claimEmblemBackgroundAnimation, pageMotionEntry} from "@/composables/pageMotion";

const route = useRoute();
const target = computed(() => {
  let hash = 2166136261;
  for (let index = 0; index < route.path.length; index += 1) {
    hash = Math.imul(hash ^ route.path.charCodeAt(index), 16777619);
  }
  return (hash >>> 0) % 360;
});

const replay = ref(0);
const animateBackground = ref(claimEmblemBackgroundAnimation());
onActivated(() => {
  if (replay.value > 0) animateBackground.value = false;
  replay.value += 1;
});
</script>

<style scoped>
.site-emblem {
  display: block;
  overflow: visible;
}

.emblem-ring-outer,
.emblem-ring-inner,
.emblem-orbit,
.emblem-crescent,
.emblem-spark {
  fill: none;
  stroke: currentColor;
  vector-effect: non-scaling-stroke;
}

.emblem-ring-outer {
  stroke-opacity: 0.3;
  stroke-width: 1;
}

.emblem-ring-inner {
  stroke-opacity: 0.24;
  stroke-width: 1;
}

.emblem-orbit {
  stroke-dasharray: 2 5;
  stroke-opacity: 0.48;
  stroke-width: 1;
}

.emblem-ticks {
  fill: none;
  stroke: var(--color-accent);
  stroke-opacity: 0.8;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.emblem-crescent {
  fill: var(--color-accent);
  fill-opacity: 0.35;
  stroke: var(--color-accent);
  stroke-opacity: 0.88;
  stroke-width: 1.1;
}

@keyframes emblem-draw {
  from { stroke-dashoffset: 1; }
}

@keyframes emblem-fill {
  from { fill-opacity: 0; }
}

@keyframes emblem-appear {
  from { opacity: 0; }
}

.emblem-ring-outer,
.emblem-ring-inner,
.emblem-ticks {
  stroke-dasharray: 1;
}

.emblem--background-first .emblem-ring-outer {
  animation: emblem-draw 1.4s ease-out backwards;
}

.emblem--background-first .emblem-ring-inner {
  animation: emblem-draw 1.2s ease-out .25s backwards;
}

.emblem--background-first .emblem-ticks {
  animation: emblem-draw 1s ease-out .5s backwards;
}

.emblem--background-first .emblem-orbit,
.emblem--background-first .emblem-spark,
.emblem--background-first .emblem-center {
  animation: emblem-appear .8s ease-out .4s backwards;
}

.emblem-crescent {
  vector-effect: none;
  stroke-dasharray: 1;
}

.emblem--first .emblem-crescent {
  animation:
    emblem-draw 2.2s cubic-bezier(0.45, 0, 0.2, 1) .3s backwards,
    emblem-fill 1.1s ease-out 1.5s backwards;
}

.emblem--return .emblem-crescent {
  animation:
    emblem-draw 2.8s cubic-bezier(0.45, 0, 0.2, 1) .3s backwards,
    emblem-fill 1.6s ease-out 2s backwards;
}

.emblem-spark {
  fill: color-mix(in srgb, currentColor 12%, transparent);
  stroke-opacity: 0.86;
  stroke-width: 1;
}

.emblem-center {
  fill: var(--color-accent);
}

@media (prefers-reduced-motion: reduce) {
  .site-emblem * { animation: none !important; }
}
</style>

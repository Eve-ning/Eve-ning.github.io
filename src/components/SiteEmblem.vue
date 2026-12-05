<template>
  <svg
      class="site-emblem"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
  >
    <circle class="emblem-orbit" cx="64" cy="64" r="52"/>

    <g v-if="section === 'home'">
      <path class="emblem-crescent" d="M78 27a38 38 0 1 1-41 58 33 33 0 1 0 41-58Z"/>
    </g>

    <g v-else-if="section === 'gallery'">
      <path class="emblem-line" d="M27 63c11-15 23-21 37-21s26 6 37 21"/>
      <path class="emblem-line" d="M27 65c11 15 23 21 37 21s26-6 37-21"/>
      <circle class="emblem-line" cx="64" cy="64" r="14"/>
    </g>

    <g v-else-if="section === 'blog'">
      <path class="emblem-line" d="m39 34 29-6 22 16v51l-27-8-24 8V34Z"/>
      <path class="emblem-line" d="M68 28v59m0-59v16h22"/>
      <path class="emblem-line" d="m46 48 15-3m-15 16 15-3m-15 16 12-2m16-21 9-2m-9 16 9-2"/>
    </g>

    <g v-else>
      <path class="emblem-line" d="M34 79c11-16 20-30 31-25 10 5 14 26 28 8"/>
      <circle class="emblem-fill" cx="36" cy="76" r="3.5"/>
      <circle class="emblem-fill" cx="64" cy="54" r="3.5"/>
      <circle class="emblem-fill" cx="92" cy="62" r="3.5"/>
      <path class="emblem-line" d="M39 71V58m28-4V35m28 27V42"/>
    </g>
  </svg>
</template>

<script lang="ts" setup>
import type {SiteSection} from "@/types/siteSection";

interface Props {
  section: SiteSection;
}

defineProps<Props>();
</script>

<style scoped>
.site-emblem {
  display: block;
  overflow: visible;
}

.emblem-line,
.emblem-orbit {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.emblem-orbit {
  opacity: 0.58;
}

.emblem-crescent {
  fill: currentColor;
  fill-opacity: 0.07;
  stroke: currentColor;
  stroke-opacity: 0.78;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.emblem-fill {
  fill: currentColor;
  stroke: currentColor;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

</style>

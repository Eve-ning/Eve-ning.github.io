<template>
  <svg
      class="site-emblem"
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 128 128"
      xmlns="http://www.w3.org/2000/svg"
  >
    <circle class="emblem-orbit" cx="64" cy="64" r="58"/>
    <circle class="emblem-orbit-detail" cx="64" cy="64" r="48"/>
    <path class="emblem-ticks" d="M64 2v10m0 104v10M2 64h10m104 0h10M20.2 20.2l7.1 7.1m73.4 73.4 7.1 7.1m0-87.6-7.1 7.1m-73.4 73.4-7.1 7.1"/>

    <g v-if="section === 'design'">
      <path class="emblem-crescent" d="M78 27a38 38 0 1 1-41 58 33 33 0 1 0 41-58Z"/>
      <path class="emblem-line" d="M83 31a42 42 0 0 1 14 29"/>
      <path class="emblem-line" d="M28 52a39 39 0 0 1 8-14" opacity=".55"/>
      <path class="emblem-mark" d="M90 31v10m-5-5h10"/>
      <circle class="emblem-fill" cx="32" cy="91" r="2"/>
    </g>

    <g v-else-if="section === 'home'">
      <path class="emblem-line" d="M45 48h38M35 64h58M45 80h38"/>
    </g>

    <g v-else-if="section === 'gallery'">
      <circle class="emblem-line" cx="64" cy="64" r="27"/>
      <circle class="emblem-line" cx="64" cy="64" r="14"/>
      <path class="emblem-line" d="M27 63c11-15 23-21 37-21s26 6 37 21"/>
      <path class="emblem-line" d="M37 87h54M45 95h38" opacity=".55"/>
      <circle class="emblem-fill" cx="91" cy="63" r="2"/>
    </g>

    <g v-else-if="section === 'blog'">
      <path class="emblem-line" d="M64 31C74 44 84 54 97 64 84 74 74 84 64 97 54 84 44 74 31 64 44 54 54 44 64 31Z"/>
      <path class="emblem-line" d="m64 47 17 17-17 17-17-17 17-17Z"/>
      <path class="emblem-line" d="M64 31v16m33 17H81M64 97V81M31 64h16" opacity=".65"/>
      <circle class="emblem-fill" cx="64" cy="31" r="1.8"/>
      <circle class="emblem-fill" cx="97" cy="64" r="1.8"/>
      <circle class="emblem-fill" cx="64" cy="97" r="1.8"/>
      <circle class="emblem-fill" cx="31" cy="64" r="1.8"/>
    </g>

    <g v-else>
      <path class="emblem-line" d="M34 79c11-16 20-30 31-25 10 5 14 26 28 8"/>
      <path class="emblem-line" d="M34 92h60m-53-5h46" opacity=".5"/>
      <circle class="emblem-fill" cx="36" cy="76" r="3.5"/>
      <circle class="emblem-fill" cx="64" cy="54" r="3.5"/>
      <circle class="emblem-fill" cx="92" cy="62" r="3.5"/>
      <circle class="emblem-line" cx="64" cy="64" r="36" stroke-dasharray="1 5"/>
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

.emblem-orbit-detail {
  fill: none;
  stroke: currentColor;
  stroke-dasharray: 1 5;
  stroke-opacity: .38;
  stroke-width: .8;
  vector-effect: non-scaling-stroke;
}

.emblem-ticks,
.emblem-mark {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}

.emblem-ticks { opacity: .7; }
.emblem-mark { opacity: .8; }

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

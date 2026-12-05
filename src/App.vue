<template>
  <div id="app" :data-bs-theme="isDark ? 'dark' : 'light'"
       class="d-flex flex-column min-vh-100 m-0 p-0"
  >
    <svg aria-hidden="true" class="texture-filter">
      <filter id="mineral-grain">
        <feTurbulence baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" type="fractalNoise"/>
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0"/>
      </filter>
    </svg>
    <div aria-hidden="true" class="app-grid-backdrop"></div>
    <div aria-hidden="true" class="app-grain"></div>
    <NavComp/>
    <main class="flex-grow-1">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <transition appear mode="out-in" name="page">
            <component :is="Component"/>
          </transition>
        </keep-alive>
      </router-view>
    </main>
    <FooterComp/>
  </div>
</template>

<script setup lang="ts">
import NavComp from "@/components/NavComp.vue";
import FooterComp from "@/components/FooterComp.vue";
import {useTheme} from "@/composables/useTheme";

const {isDark} = useTheme();
</script>

<style>
/* Theme tokens live in src/assets/theme.css */
#app {
  position: relative;
  isolation: isolate;
  font-family: var(--font-body);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--text-primary);
  background: var(--bg-page);
  min-height: 100vh;
}

body {
  margin: 0;
  background: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-body);
}

#app h1 {
  font-family: var(--font-display);
  font-weight: 400;
}

#app h2,
#app h3,
#app h4,
#app h5,
#app h6 {
  font-family: var(--font-body);
  font-weight: 500;
}

.texture-filter {
  position: fixed;
  width: 0;
  height: 0;
  overflow: hidden;
}

.app-grid-backdrop {
  position: fixed;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 50% 12%, color-mix(in srgb, var(--color-signature-deep) 10%, transparent), transparent 58%),
    radial-gradient(ellipse at center, transparent 56%, color-mix(in srgb, var(--text-primary) 8%, transparent) 100%);
  pointer-events: none;
}

.app-grid-backdrop::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--color-signature-deep) 12%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--color-signature-deep) 12%, transparent) 1px, transparent 1px);
  background-size: 72px 72px;
  content: "";
}

.app-grain {
  position: fixed;
  z-index: 0;
  inset: 0;
  filter: url("#mineral-grain");
  opacity: 0.8;
  mix-blend-mode: soft-light;
  pointer-events: none;
}

#app > main,
#app > footer {
  position: relative;
  z-index: 1;
}

#nav a {
  color: var(--text-primary);
}

.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease;
}

.page-enter-from {
  opacity: 0;
}

.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .page-enter-active,
  .page-leave-active {
    transition:
      opacity 0.35s ease,
      transform 0.55s cubic-bezier(0.2, 0.75, 0.25, 1),
      filter 0.35s ease;
  }

  .page-enter-from {
    transform: translateY(8px) scale(0.995);
    filter: blur(2px);
  }

  .page-leave-to {
    transform: translateY(-4px) scale(0.998);
    filter: blur(1px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}

#app .btn-primary {
  --bs-btn-color: var(--color-primary);
  --bs-btn-bg: var(--bg-secondary);
  --bs-btn-border-color: var(--color-primary);
  --bs-btn-hover-color: var(--color-primary-hover);
  --bs-btn-hover-bg: var(--color-signature-soft);
  --bs-btn-hover-border-color: var(--color-primary-hover);
  --bs-btn-active-color: var(--color-primary-hover);
  --bs-btn-active-bg: var(--color-signature-soft);
  --bs-btn-active-border-color: var(--color-primary-hover);
  --bs-btn-focus-shadow-rgb: 201, 169, 110;
}

::selection {
  color: var(--bg-page);
  background: var(--color-primary);
}
</style>

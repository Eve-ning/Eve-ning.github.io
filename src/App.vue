<template>
  <div id="app" :data-bs-theme="isDark ? 'dark' : 'light'"
       class="d-flex flex-column min-vh-100 m-0 p-0"
  >
    <div aria-hidden="true" class="app-grid-backdrop"></div>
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
  font-family: "Segoe UI", serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: var(--text-primary);
  background: var(--bg-page);
  min-height: 100vh;
}

.app-grid-backdrop {
  position: fixed;
  z-index: 0;
  inset: 0;
  overflow: hidden;
  background: radial-gradient(
    ellipse at 50% 0%,
    color-mix(in srgb, var(--color-primary) 8%, transparent),
    transparent 58%
  );
  pointer-events: none;
}

#app > main,
#app > footer {
  position: relative;
  z-index: 1;
}

.app-grid-backdrop::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--color-primary) 5%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--color-primary) 5%, transparent) 1px, transparent 1px);
  background-size: 48px 48px;
  animation: app-grid-drift 30s ease-in-out infinite alternate;
  content: "";
}

@keyframes app-grid-drift {
  to {
    background-position: 24px 24px, 24px 24px;
  }
}

#nav a {
  font-weight: bold;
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

@media (prefers-reduced-motion: reduce) {
  .app-grid-backdrop::before {
    animation: none;
  }
}
</style>

<template>
  <div id="app" :data-bs-theme="isDark ? 'dark' : 'light'"
       class="d-flex flex-column min-vh-100 m-0 p-0"
  >
    <svg aria-hidden="true" class="texture-filter">
      <filter id="mineral-grain">
        <feTurbulence baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" type="fractalNoise"/>
        <feColorMatrix
            values="0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0.2126 0.7152 0.0722 0 0
                    0 0 0 0 0.06"
        />
      </filter>
    </svg>
    <div aria-hidden="true" class="app-grid-backdrop"></div>
    <div aria-hidden="true" class="app-grain"></div>
    <NavComp/>
    <main class="flex-grow-1">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <component :is="Component"/>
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

html,
::view-transition {
  background: var(--bg-page);
}

body {
  margin: 0;
  background: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-body);
}

#app h1 {
  font-family: var(--font-display);
  font-weight: 500;
}

#app h2,
#app h3,
#app h4,
#app h5,
#app h6 {
  font-family: var(--font-display);
  font-weight: 500;
}

html:not(.dark) #app {
  -webkit-font-smoothing: auto;
  -moz-osx-font-smoothing: auto;
}

html:not(.dark) #app .hero-title,
html:not(.dark) #app .timeline-section .card-title,
html:not(.dark) #app .projects-section .story-copy h3,
html:not(.dark) #app .song-title {
  font-weight: 600;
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
    radial-gradient(ellipse at 50% 0%, var(--ambient-glow), transparent 34rem),
    radial-gradient(ellipse at 50% 0%, var(--ambient-glow-edge), transparent 48rem),
    var(--bg-page);
  pointer-events: none;
}

.app-grid-backdrop::before {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, color-mix(in srgb, var(--color-signature-deep) 9%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in srgb, var(--color-signature-deep) 9%, transparent) 1px, transparent 1px);
  background-size: 180px 180px;
  opacity: 0.12;
  content: "";
}

.app-grain {
  position: fixed;
  z-index: 0;
  inset: 0;
  filter: url("#mineral-grain");
  opacity: 0.42;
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

.site-header { view-transition-name: site-nav; }

@keyframes page-out {
  to { opacity: 0; transform: translateY(-14px); filter: blur(3px); }
}

@keyframes page-in {
  from { opacity: 0; transform: translateY(28px); filter: blur(4px); }
}

@keyframes hero-copy-out {
  to { opacity: 0; filter: blur(6px); }
}

@keyframes hero-copy-in {
  from { opacity: 0; filter: blur(6px); }
}

::view-transition-old(root) {
  animation: page-out 260ms var(--ease-detent) both;
}

::view-transition-new(root) {
  animation: page-in 640ms var(--ease-detent) 180ms both;
}

::view-transition-group(hero-emblem),
::view-transition-group(hero-divider),
::view-transition-group(hero-title),
::view-transition-group(hero-tagline) {
  animation-duration: 650ms;
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}

::view-transition-group(hero-title) { animation-delay: 40ms; }
::view-transition-group(hero-tagline) { animation-delay: 90ms; }

::view-transition-old(hero-title),
::view-transition-old(hero-tagline) {
  animation: hero-copy-out 300ms ease both;
}

::view-transition-new(hero-title),
::view-transition-new(hero-tagline) {
  animation: hero-copy-in 450ms ease 200ms both;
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
  --bs-btn-focus-shadow-rgb: var(--color-primary-rgb);
}

#app .collection-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  margin-top: 1.5rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid color-mix(in srgb, var(--color-accent) 35%, var(--border-color));
  border-radius: var(--radius-control);
  background: var(--bg-card);
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

#app .collection-toggle:hover {
  border-color: var(--color-primary);
  background: var(--bg-secondary);
  color: var(--color-primary-hover);
}

#app .collection-toggle:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

::selection {
  color: var(--color-primary-ink);
  background: var(--color-primary);
}
</style>

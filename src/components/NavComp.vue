<template>
  <header class="site-header">
    <nav aria-label="Main navigation" class="navbar navbar-expand-lg">
      <div class="container-fluid nav-container">
      <router-link class="navbar-brand" to="/">
        <img
            id="logo"
            :class="{ 'logo-dark': isDark }"
            alt="Evening home"
            class="rounded"
            height="34"
            src="@/assets/logo.svg"
        />
      </router-link>

      <button
          aria-controls="navbarText"
          aria-expanded="false"
          aria-label="Toggle navigation"
          class="navbar-toggler"
          data-bs-target="#navbarText"
          data-bs-toggle="collapse"
          type="button"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div id="navbarText" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <NavItemComponent
              v-for="(link, index) in NAV_ITEMS"
              :key="getNavItemKey(link, index)"
              :index="index"
              :link="link"
          />
        </ul>
        <div class="theme-toggle-wrap">
          <ThemeToggle :is-dark="isDark" @toggle="toggleDark()"/>
        </div>
      </div>
      </div>
    </nav>
  </header>
</template>

<script lang="ts" setup>
import {useTheme} from "@/composables/useTheme";
import {NAV_ITEMS, type NavItem} from "@/data/navItems";
import NavItemComponent from "./nav/NavItem.vue";
import ThemeToggle from "./nav/ThemeToggle.vue";

const {isDark, toggleDark} = useTheme();

const getNavItemKey = (link: NavItem, index: number): string => {
  return link.dropdown ? `dropdown-${index}` : link.href || `nav-${index}`;
};
</script>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  border-bottom: 1px solid var(--border-color);
  background: color-mix(in srgb, var(--bg-page) 88%, transparent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.nav-container {
  max-width: 1200px;
  min-height: 4.5rem;
  margin-inline: auto;
  padding-right: clamp(1rem, 3vw, 2rem);
  padding-left: clamp(1rem, 3vw, 2rem);
}

.navbar :deep(.navbar-nav) {
  column-gap: clamp(0.65rem, 1.4vw, 1.1rem);
}

#logo {
  display: block;
  transition: opacity 0.2s ease, filter 0.3s ease;
}

#logo:hover {
  opacity: 0.75;
}

#logo.logo-dark {
  filter: invert(1);
}

.external-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.external-link i {
  font-size: 0.75rem;
  opacity: 0.7;
  transition: transform 0.2s ease;
}

.external-link:hover i {
  transform: translateX(2px) translateY(-2px);
}

.navbar :deep(.nav-link) {
  position: relative;
  padding: 0.65rem 0.55rem;
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: 0.66rem;
  font-weight: 400;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  transition: color var(--dur-snap) var(--ease-detent);
}

.navbar :deep(.nav-link:hover),
.navbar :deep(.nav-link.active) {
  color: var(--color-primary);
}

.navbar :deep(.nav-link.active:not(.dropdown-toggle)::after) {
  position: absolute;
  right: 0.55rem;
  bottom: 0.4rem;
  left: 0.55rem;
  height: 2px;
  background: var(--color-primary);
  content: "";
}

.navbar :deep(.nav-link:focus-visible) {
  border-radius: var(--radius-control);
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

.navbar :deep(.dropdown-menu) {
  min-width: 11rem;
  margin-top: 0;
  padding: 0.45rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-control);
  background: var(--bg-card);
  box-shadow: var(--shadow-card-elevated);
}

.navbar :deep(.dropdown-item) {
  padding: 0.55rem 0.7rem;
  border-radius: var(--radius-control);
  color: var(--text-primary);
  font-size: 0.84rem;
}

.navbar :deep(.dropdown-item:hover),
.navbar :deep(.dropdown-item:focus) {
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.theme-toggle-wrap {
  margin-left: 0.5rem;
}

@media (min-width: 992px) and (hover: hover) {
  .navbar :deep(.nav-item.dropdown .dropdown-menu) {
    right: 0;
    left: auto;
  }

  .navbar :deep(.nav-item.dropdown:hover .dropdown-menu),
  .navbar :deep(.nav-item.dropdown:focus-within .dropdown-menu) {
    display: block;
  }
}

@media (max-width: 991.98px) {
  .nav-container {
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }

  .navbar-collapse {
    padding: 0.75rem 0 0.25rem;
  }

  .navbar :deep(.navbar-nav) {
    row-gap: 0.2rem;
  }

  .navbar :deep(.nav-link) {
    padding: 0.7rem 0.55rem;
  }

  .theme-toggle-wrap {
    margin: 0.25rem 0 0.5rem;
  }
}
</style>

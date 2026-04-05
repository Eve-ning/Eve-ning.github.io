<template>
  <div class="container-fluid">
    <nav class="navbar navbar-expand-lg navbar-light pb-2">
      <!-- Logo -->
      <router-link class="navbar-brand" to="/">
        <img
            id="logo"
            alt="logo"
            class="rounded"
            height="30"
            src="@/assets/logo.svg"
            :class="{ 'logo-dark': isDark }"
        />
      </router-link>

      <!-- Hamburger Toggle -->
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

      <!-- Navigation Items & Theme Toggle -->
      <div id="navbarText" class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <NavItemComponent
              v-for="(link, index) in NAV_ITEMS"
              :key="getNavItemKey(link, index)"
              :link="link"
              :index="index"
          />
        </ul>
        <ThemeToggle :is-dark="isDark" @toggle="toggleDark()" />
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useTheme } from "@/composables/useTheme";
import { NAV_ITEMS, NavItem } from "@/data/navItems";
import NavItemComponent from "./nav/NavItem.vue";
import ThemeToggle from "./nav/ThemeToggle.vue";

export default defineComponent({
  name: "NavComp",
  components: {
    NavItemComponent,
    ThemeToggle,
  },
  setup() {
    const { isDark, toggleDark } = useTheme();

    const getNavItemKey = (link: NavItem, index: number): string => {
      return link.dropdown ? `dropdown-${index}` : link.href || `nav-${index}`;
    };

    return {
      isDark,
      toggleDark,
      NAV_ITEMS,
      getNavItemKey,
    };
  },
});
</script>

<style scoped>
#logo {
  transition: opacity 0.4s ease-in-out, padding 1s, filter 0.4s ease-in-out;
}

#logo:hover {
  opacity: 0.1;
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

.dropdown-menu {
  border-radius: 0;
  box-shadow: none;
  padding: 0;
}

.dropdown-item {
  padding: 0.5rem 1rem;
}

.dropdown-item:hover {
  background-color: var(--dropdown-item-hover-bg);
  color: var(--dropdown-item-hover-text);
}

.theme-toggle {
  margin-left: 0.5rem;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.theme-toggle:hover {
  background: var(--bg-muted);
}
</style>

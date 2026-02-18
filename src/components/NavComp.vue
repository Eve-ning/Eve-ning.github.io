<template>
  <div class="container-fluid">
    <nav class="navbar navbar-expand-lg navbar-light pb-2">
      <router-link class="navbar-brand" to="/">
        <img
            id="logo"
            alt="logo"
            class="rounded"
            height="30"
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

      <div
          id="navbarText"
          class="collapse navbar-collapse"
      >
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li
              v-for="(link, ix) in NAV_ITEMS"
              :key="link.href"
              :class="link.dropdown ? 'nav-item dropdown' : 'nav-item'"
          >
            <!-- Dropdown Menu -->
            <template v-if="link.dropdown">
              <a
                  class="nav-link dropdown-toggle fw-bold"
                  href="#"
                  :id="`dropdown-${ix}`"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
              >
                {{ link.name }}
              </a>
              <ul class="dropdown-menu dropdown-menu-end" :aria-labelledby="`dropdown-${ix}`">
                <li v-for="sublink in link.items" :key="sublink.href">
                  <router-link
                      :to="sublink.href"
                      class="dropdown-item"
                  >
                    {{ sublink.name }}
                  </router-link>
                </li>
              </ul>
            </template>

            <!-- Internal Link -->
            <router-link
                v-else-if="!link.external && link.href"
                :class="{ active: ix === 0 }"
                :to="link.href"
                aria-current="page"
                class="nav-link fw-bold"
            >
              {{ link.name }}
            </router-link>

            <!-- External Link -->
            <a
                v-else
                :href="link.href"
                class="nav-link fw-bold external-link"
                rel="noopener noreferrer"
                target="_blank"
            >
              {{ link.name }}
              <i class="bi bi-box-arrow-up-right"></i>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "NavComp",
  data(): {
    NAV_ITEMS: Array<{
      href?: string;
      name: string;
      external?: boolean;
      dropdown?: boolean;
      items?: Array<{ href: string; name: string }>;
    }>;
  } {
    return {
      NAV_ITEMS: [
        {href: "/", name: "Home"},
        {href: "/gallery/", name: "Gallery"},
        {href: "/blog/", name: "Blog"},
        {
          name: "VSRG",
          dropdown: true,
          items: [
            {href: "/vsrg/pattern/", name: "Patterns"},
            {href: "/vsrg/express/", name: "Express"},
          ]
        },
        {href: "https://eve-ning.github.io/", name: "External Blog", external: true},
      ],
    };
  },
};
</script>

<style scoped>
#logo {
  transition: opacity 0.4s ease-in-out, padding 1s;
}

#logo:hover {
  opacity: 0.1;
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
  background-color: #6a6a6a;
  color: #fff;
}


</style>

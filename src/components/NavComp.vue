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
              v-for="(link, ix) in PRIMARY_LINKS"
              :key="link.href"
              class="nav-item"
          >
            <!-- Internal Link -->
            <router-link
                v-if="!link.external"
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
    PRIMARY_LINKS: Array<{ href: string; name: string; external?: boolean }>;
  } {
    return {
      PRIMARY_LINKS: [
        {href: "/", name: "Home"},
        {href: "/projects/", name: "Projects"},
        {href: "/vsrgs/", name: "VSRG Pattern Gallery"},
        {href: "/express/", name: "express"},
        {href: "https://eve-ning.github.io/", name: "Blog", external: true},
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
  opacity: 0.1 !important;
  padding: 0.02em;
}

.nav-link {
  transition: opacity 0.4s, letter-spacing 0.4s;
}

.nav-link:hover {
  opacity: 0.5;
  letter-spacing: 1px;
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

/* Mobile optimizations */
@media (max-width: 991.98px) {
  .navbar-collapse {
    background: #fff;
    padding: 1rem 0;
    margin-top: 0.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  .navbar-nav .nav-item {
    padding: 0.25rem 0;
  }

  .navbar-nav .nav-link {
    padding: 0.5rem 1rem;
  }
}

/* Prevent text from wrapping on smaller screens */
@media (max-width: 575.98px) {
  .nav-link {
    font-size: 0.875rem;
  }
}
</style>

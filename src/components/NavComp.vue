<template>
  <div class="container-fluid">
    <nav class="navbar navbar-expand-lg navbar-light pb-2">
      <div class="container-fluid">
        <router-link to="/" class="navbar-brand">
          <img
              id="logo"
              alt="logo"
              class="rounded"
              height="30"
              src="@/assets/logo.svg"
          />
        </router-link>

        <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarText"
            aria-controls="navbarText"
            aria-expanded="false"
            aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div
            id="navbarText"
            class="collapse navbar-collapse"
        >
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            <li
                v-for="(link, ix) in primary_links"
                :key="link.href"
                class="nav-item"
            >
              <router-link
                  :class="{ active: ix === 0 }"
                  :to="link.href"
                  aria-current="page"
                  class="nav-link fw-bold"
              >
                {{ link.name }}
              </router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <nav
        v-if="secondary_links.length > 0"
        class="navbar-light text-center shadow-sm bg-light"
    >
      <div class="container-fluid">
        <div class="row w-100 g-0">
          <div
              v-for="(link, ix) in secondary_links"
              :key="link.href"
              class="col-6 col-md-4 col-lg-2 py-2"
          >
            <router-link
                :class="{ active: ix === 0 }"
                :to="link.href"
                aria-current="page"
                class="nav-link fst-italic text-secondary"
            >
              {{ link.name }}
            </router-link>
          </div>
        </div>
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "NavComp",
  data(): {
    primary_links: Array<{ href: string; name: string }>;
    secondary_links: Array<{ href: string; name: string }>;
  } {
    return {
      primary_links: [
        {href: "/", name: "Home"},
        {href: "/projects/", name: "Projects"},
        {href: "/vsrgs/", name: "VSRG Pattern Gallery"},
        {href: "/express/", name: "express"},
      ],
      secondary_links: [],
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

<template>
  <div class="container-fluid">
    <nav class="navbar navbar-expand-lg navbar-light pb-2 text-center row">
      <div class="col-4">
        <router-link to="/"><img
            id="logo"
            alt="logo"
            class="rounded px-2"
            height="30"
            src="@/assets/logo.svg"
        /></router-link>
      </div>
      <div class="col-8">
        <div
            id="navbarText"
            class="collapse navbar-collapse d-flex justify-content-around"
        >
          <ul
              v-for="(link, ix) in primary_links"
              :key="link.href"
              class="navbar-nav"
          >
            <li class="nav-item">
              <router-link
                  :class="{ active: ix === 0 }"
                  :to="link.href"
                  aria-current="page"
                  class="nav-link fw-bold"
              >
                | {{ link.name }}
              </router-link
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <nav
        class="navbar-light text-center d-flex justify-content-around shadow-sm bg-light row"
    >
      <div v-for="(link, ix) in secondary_links" :key="link.href" class="col-12 col-sm-12 col-md-6 col-lg-2">
        <router-link
            :class="{ active: ix === 0 }"
            :to="link.href"
            aria-current="page"
            class="nav-link fst-italic text-secondary"
        >{{ link.name }}
        </router-link
        >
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
      ],
      secondary_links: [
        {href: "/vsrgs/", name: "Rhythm Games (WIP)"},
        {href: "/programming/", name: "Programming (WIP)"},
        {href: "/art/", name: "Art (WIP)"},
        {href: "/about/", name: "About (WIP)"},
        {href: "/release/", name: "express"},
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

</style>

<template>
  <div class="py-2">
    <nav class="navbar navbar-expand-lg navbar-light pb-2 text-center">
      <div class="col">
        <img
          src="@/assets/logo.svg"
          class="rounded px-2"
          height="30"
          alt="logo"
        />
      </div>
      <div class="col">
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
          class="collapse navbar-collapse d-flex justify-content-around"
          id="navbarText"
        >
          <ul
            class="navbar-nav"
            v-for="(link, ix) in primary_links"
            :key="link.href"
          >
            <li class="nav-item">
              <router-link
                class="nav-link fw-bold"
                :class="{ active: ix === 0 }"
                aria-current="page"
                :to="link.href"
              >
                | {{ link.name }}</router-link
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <nav
      class="navbar-light text-center d-flex justify-content-around shadow-sm bg-light"
    >
      <div v-for="(link, ix) in secondary_links" :key="link.href">
        <router-link
          :class="{ active: ix === 0 }"
          class="nav-link fst-italic text-secondary"
          aria-current="page"
          :to="link.href"
          >{{ link.name }}</router-link
        >
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "Nav",
  data(): {
    primary_links: Array<{ href: string; name: string }>;
    secondary_links: Array<{ href: string; name: string }>;
  } {
    return {
      primary_links: [
        { href: "/", name: "Home" },
        { href: "/blog/", name: "Blog" },
        { href: "/projects/", name: "Projects" },
      ],
      secondary_links: [
        { href: "/vsrgs/", name: "Rhythm Games (Under Construction)" },
        { href: "/programming/", name: "Programming (Under Construction)" },
        { href: "/art/", name: "Art (Under Construction)" },
        { href: "/about/", name: "About (Under Construction)" },
        // { href: "/contact/", name: "Contact (Under Construction)" },
        { href: "/release/", name: "express" },
      ],
    };
  },
};
</script>

<style scoped></style>

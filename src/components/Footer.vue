<template>
  <div class="py-2 bg-light shadow-lg">
    <nav
      class="navbar-light text-center d-flex justify-content-center shadow-sm"
    >
      <div v-for="(link, ix) in links" :key="link.href">
        <a
          class="btn btn-outline-primary ps-5 pe-5 m-3 shadow-sm fw-bolder"
          aria-current="page"
          :href="link.href"
          >{{ link.name }}</a
        >
      </div>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "Footer",
  data(): {
    links: Array<{ href: string; name: string }>;
  } {
    return {
      links: [
        { href: "https://twitter.com/dev_evening", name: "Twitter" },
        { href: "https://github.com/Eve-ning/", name: "GitHub" },
        { href: "https://www.pixiv.net/en/users/9885588", name: "pixiv" },
      ],
    };
  },
};
</script>

<style scoped></style>

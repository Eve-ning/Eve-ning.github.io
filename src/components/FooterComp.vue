<template>
  <div class="py-2 bg-light shadow-lg container-fluid">
    <nav
      class="navbar-light text-center d-flex justify-content-center shadow-sm "
    >
      <div v-for="link in links" :key="link.href" class="">
        <a
          class="btn btn-primary fw-bolder mx-1 font-monospace "
          aria-current="page"
          :href="link.href"
          ><i class="bi" :class="link.logo"></i> </a        >

      </div>
    </nav>
  </div>
</template>

<script lang="ts">
export default {
  name: "FooterComp",
  data(): {
    links: Array<{ href: string; logo: string, name: string }>;
  } {
    return {
      links: [
        { href: "https://www.linkedin.com/in/jcrq/",  logo: 'bi-linkedin', name: "LinkedIn" },
        { href: "https://twitter.com/dev_evening",  logo: 'bi-twitter', name: "Twitter" },
        { href: "https://github.com/Eve-ning/",  logo: 'bi-github', name: "GitHub" },
        { href: "https://www.pixiv.net/en/users/9885588", logo: 'bi-brush', name: "pixiv" },
      ],
    };
  },
};
</script>

<style scoped></style>

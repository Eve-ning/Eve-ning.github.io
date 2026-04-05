<template>
  <footer
      :data-bs-theme="isDark ? 'dark' : 'light'"
      class="py-2 container-fluid border-top text-center d-flex justify-content-center">
    <div v-for="link in links" :key="link.href">
      <a
          :href="link.href"
          aria-current="page"
          class="btn btn-primary fw-bolder mx-1 font-monospace "
      ><i :class="link.logo" class="bi"></i> </a>
    </div>
  </footer>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import {useTheme} from "@/composables/useTheme";

type FooterLink = {
  href: string;
  logo: string;
  name: string;
};

export default defineComponent({
  name: "FooterComp",
  setup() {
    const {isDark} = useTheme();
    const links: FooterLink[] = [
      {href: "https://www.linkedin.com/in/jcrq/", logo: "bi-linkedin", name: "LinkedIn"},
      {href: "https://twitter.com/dev_evening", logo: "bi-twitter", name: "Twitter"},
      {href: "https://github.com/Eve-ning/", logo: "bi-github", name: "GitHub"},
      {href: "https://www.pixiv.net/en/users/9885588", logo: "bi-brush", name: "pixiv"},
    ];

    return {isDark, links};
  },
});
</script>

<style scoped></style>

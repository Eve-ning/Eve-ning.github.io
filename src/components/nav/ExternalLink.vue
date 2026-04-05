<template>
  <a
      :href="link.href"
      class="nav-link fw-bold external-link"
      rel="noopener noreferrer"
      target="_blank"
  >
    {{ link.name }}
    <i class="bi bi-box-arrow-up-right"></i>
  </a>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";
import { NavItem as NavItemType } from "@/data/navItems";

export default defineComponent({
  name: "ExternalLink",
  props: {
    link: {
      type: Object as PropType<NavItemType>,
      required: true,
    },
  },
});
</script>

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

<script lang="ts" setup>
import type {NavItem as NavItemType} from "@/data/navItems";

interface Props {
  link: NavItemType;
}

defineProps<Props>();
</script>

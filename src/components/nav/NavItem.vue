<template>
  <li :class="itemClasses">
    <!-- Dropdown Menu -->
    <DropdownItem v-if="link.dropdown" :active="isActive" :index="index" :link="link"/>

    <!-- Internal Link -->
    <router-link
        v-else-if="!link.external && link.href"
        :to="link.href"
        :aria-current="isActive ? 'page' : undefined"
        :class="{active: isActive}"
        class="nav-link"
    >
      {{ link.name }}
    </router-link>

    <!-- External Link -->
    <ExternalLink v-else :link="link"/>
  </li>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import {useRoute} from "vue-router";
import type {NavItem as NavItemType} from "@/data/navItems";
import DropdownItem from "./DropdownItem.vue";
import ExternalLink from "./ExternalLink.vue";

interface Props {
  link: NavItemType;
  index: number;
}

const props = defineProps<Props>();
const route = useRoute();

const normalizePath = (path: string) => path.replace(/\/+$/, "") || "/";
const matchesPath = (path: string, currentPath: string) => {
  const normalizedPath = normalizePath(path);
  return currentPath === normalizedPath
      || (normalizedPath !== "/" && currentPath.startsWith(`${normalizedPath}/`));
};
const isActive = computed(() => {
  const currentPath = normalizePath(route.path);
  const paths = props.link.dropdown
      ? props.link.items?.map(item => item.href) ?? []
      : props.link.href ? [props.link.href] : [];

  return paths.some(path => matchesPath(path, currentPath));
});

const itemClasses = computed(() => ({
  "nav-item": true,
  dropdown: props.link.dropdown,
}));
</script>

<template>
  <li :class="itemClasses">
    <!-- Dropdown Menu -->
    <DropdownItem v-if="link.dropdown" :index="index" :link="link"/>

    <!-- Internal Link -->
    <router-link
        v-else-if="!link.external && link.href"
        :class="{ active: index === 0 }"
        :to="link.href"
        aria-current="page"
        class="nav-link fw-bold"
    >
      {{ link.name }}
    </router-link>

    <!-- External Link -->
    <ExternalLink v-else :link="link"/>
  </li>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import type {NavItem as NavItemType} from "@/data/navItems";
import DropdownItem from "./DropdownItem.vue";
import ExternalLink from "./ExternalLink.vue";

interface Props {
  link: NavItemType;
  index: number;
}

const props = defineProps<Props>();

const itemClasses = computed(() => ({
  "nav-item": true,
  dropdown: props.link.dropdown,
}));
</script>

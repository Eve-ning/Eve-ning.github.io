<template>
  <div>
    <a
        :id="`dropdown-${index}`"
        :class="{ active }"
        :aria-current="active ? 'page' : undefined"
        aria-expanded="false"
        class="nav-link dropdown-toggle fw-bold"
        data-bs-toggle="dropdown"
        type="button"
        role="button"
    >
      {{ link.name }}
    </a>
    <ul :aria-labelledby="`dropdown-${index}`" class="dropdown-menu dropdown-menu-end">
      <li v-for="sublink in link.items || []" :key="sublink.href">
        <router-link
            :to="sublink.href"
            class="dropdown-item"
        >
          {{ sublink.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import type {NavItem as NavItemType} from "@/data/navItems";

interface Props {
  link: NavItemType;
  index: number;
  active: boolean;
}

defineProps<Props>();
</script>

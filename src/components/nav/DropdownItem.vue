<template>
  <div>
    <a
        :id="`dropdown-${index}`"
        aria-expanded="false"
        class="nav-link dropdown-toggle fw-bold"
        data-bs-toggle="dropdown"
        href="#"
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

<script lang="ts">
import { defineComponent, PropType } from "vue";
import { NavItem as NavItemType } from "@/data/navItems";

export default defineComponent({
  name: "DropdownItem",
  props: {
    link: {
      type: Object as PropType<NavItemType>,
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
  },
});
</script>

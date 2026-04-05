<template>
  <li :class="itemClasses">
    <!-- Dropdown Menu -->
    <DropdownItem v-if="link.dropdown" :link="link" :index="index" />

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
    <ExternalLink v-else :link="link" />
  </li>
</template>

<script lang="ts">
import { defineComponent, PropType, computed } from "vue";
import { NavItem as NavItemType } from "@/data/navItems";
import DropdownItem from "./DropdownItem.vue";
import ExternalLink from "./ExternalLink.vue";

export default defineComponent({
  name: "NavItem",
  components: {
    DropdownItem,
    ExternalLink,
  },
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
  setup(props) {
    const itemClasses = computed(() => ({
      "nav-item": true,
      dropdown: props.link.dropdown,
    }));

    return {
      itemClasses,
    };
  },
});
</script>

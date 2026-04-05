<template>
  <button
      :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      class="btn btn-sm theme-toggle"
      type="button"
      @click="$emit('toggle')"
  >
    <i :class="isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill'"></i>
  </button>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ThemeToggle",
  props: {
    isDark: {
      type: Boolean,
      required: true,
    },
  },
  emits: ["toggle"],
});
</script>

<style scoped>
.theme-toggle {
  margin-left: 0.5rem;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.theme-toggle:hover {
  background: var(--bg-muted);
}
</style>

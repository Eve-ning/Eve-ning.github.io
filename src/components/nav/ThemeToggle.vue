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

<script lang="ts" setup>
interface Props {
  isDark: boolean;
}

defineProps<Props>();
defineEmits<{ toggle: [] }>();
</script>

<style scoped>
.theme-toggle {
  display: inline-grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-round);
  background: var(--bg-card);
  color: var(--text-primary);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.theme-toggle:hover {
  background: var(--bg-secondary);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.theme-toggle:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}
</style>

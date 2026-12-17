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
  border-radius: var(--radius-control);
  background: color-mix(in srgb, var(--bg-card) 58%, transparent);
  color: var(--color-primary);
  transition:
    background-color var(--dur-snap) var(--ease-detent),
    border-color var(--dur-snap) var(--ease-detent),
    color var(--dur-snap) var(--ease-detent),
    transform var(--dur-snap) var(--ease-detent);
}

.theme-toggle:hover {
  background: var(--bg-secondary);
  border-color: var(--color-primary);
  color: var(--color-primary);
  transform: translateY(-1px);
}

.theme-toggle:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}
</style>

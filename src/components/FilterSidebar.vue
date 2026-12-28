<template>
  <aside :aria-label="label" class="filter-sidebar">
    <p class="filter-title">{{ title }}</p>
    <nav :aria-label="navLabel" class="filter-links">
      <button
          v-for="option in options"
          :key="option.key"
          :aria-pressed="modelValue === option.key"
          class="filter-link"
          type="button"
          @click="emit('update:modelValue', option.key)"
      >
        <span>{{ option.label }}</span>
        <span class="filter-count">{{ option.count }}</span>
      </button>
    </nav>
  </aside>
</template>

<script lang="ts" setup>
import type {TagFilterOption} from "@/types/filter";

defineProps<{
  label: string;
  title: string;
  navLabel?: string;
  modelValue: string;
  options: TagFilterOption[];
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();
</script>

<style scoped>
.filter-sidebar {
  grid-column: 1;
  grid-row: 1;
  position: sticky;
  top: 1.5rem;
  padding: .2rem 0;
}

.filter-title {
  margin-bottom: .75rem;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.filter-links {
  display: grid;
  gap: .35rem;
}

.filter-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  padding: .55rem .65rem;
  border: 1px solid transparent;
  border-radius: var(--radius-surface);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: .8rem;
  text-align: left;
  cursor: pointer;
  transition: border-color .2s ease, color .2s ease, background-color .2s ease;
}

.filter-link:hover,
.filter-link[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--color-accent) 55%, var(--border-color));
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.filter-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.filter-count {
  font-family: var(--font-mono);
  font-size: .68rem;
  opacity: 0.72;
}

:global(html:not(.dark)) .filter-count {
  opacity: 1;
}

@media (max-width: 800px) {
  .filter-sidebar {
    position: static;
    margin-bottom: 1.5rem;
    padding: 0 0 1rem;
    border-bottom: 1px solid var(--border-color);
  }

  .filter-links {
    display: flex;
    overflow-x: auto;
    gap: 0.35rem;
  }

  .filter-link {
    flex: 0 0 auto;
  }
}
</style>

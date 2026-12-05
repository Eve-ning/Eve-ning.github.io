<template>
  <div class="filter-tabs">
    <div :aria-label="label" class="filter-tabs-options" role="group">
      <button
          :aria-pressed="selected === allKey"
          class="filter-tabs-option"
          type="button"
          @click="emit('update:selected', allKey)"
      >
        All
        <span>{{ total }}</span>
      </button>
      <button
          v-for="option in options"
          :key="option.key"
          :aria-pressed="selected === option.key"
          class="filter-tabs-option"
          type="button"
          @click="emit('update:selected', option.key)"
      >
        {{ option.label }}
        <span>{{ option.count }}</span>
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
export interface TagFilterOption {
  key: string;
  label: string;
  count: number;
}

interface Props {
  label: string;
  options: TagFilterOption[];
  selected: string;
  total: number;
  allKey?: string;
}

withDefaults(defineProps<Props>(), {
  allKey: "all",
});

const emit = defineEmits<{
  "update:selected": [value: string];
}>();
</script>

<style scoped>
.filter-tabs {
  margin-bottom: 1rem;
  overflow: hidden;
}

.filter-tabs-options {
  display: flex;
  gap: 0.45rem;
  overflow-x: auto;
  padding: 0.25rem 0.15rem 0.7rem;
  scrollbar-color: var(--border-color) transparent;
  scrollbar-width: thin;
}

.filter-tabs-option {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 0.8rem;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: var(--radius-control) var(--radius-control) 0 0;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-caption);
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.filter-tabs-option span {
  font-size: var(--type-caption);
  opacity: 0.72;
}

.filter-tabs-option:hover,
.filter-tabs-option[aria-pressed="true"] {
  border-bottom-color: var(--color-primary);
  color: var(--color-primary);
}

.filter-tabs-option[aria-pressed="true"] {
  background: color-mix(in srgb, var(--color-primary) 8%, transparent);
}

.filter-tabs-option:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

</style>

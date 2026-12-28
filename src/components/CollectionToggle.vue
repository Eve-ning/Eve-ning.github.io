<template>
  <button
      :aria-expanded="modelValue"
      class="collection-toggle"
      type="button"
      @click="emit('update:modelValue', !modelValue)"
  >
    {{ modelValue ? expandedLabel : collapsedLabel }}
    <i :class="modelValue ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true" class="bi"></i>
  </button>
</template>

<script lang="ts" setup>
defineProps<{
  modelValue: boolean;
  expandedLabel: string;
  collapsedLabel: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();
</script>

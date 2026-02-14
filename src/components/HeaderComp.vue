<template>
  <div class="row text-center py-4">
    <h1 class="text-primary fw-bold">
      <slot />
    </h1>
    <h2 class="text-secondary">{{ subtitle }}</h2>
  </div>
</template>

<script lang="ts">
export default {
  name: "HeaderComp",
  props: {
    subtitle: String,
  },
};
</script>

<style scoped></style>

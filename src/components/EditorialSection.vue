<template>
  <section
      :id="sectionId"
      :aria-labelledby="`${sectionId}-title`"
      :class="{ 'editorial-section--divided': divided }"
      class="editorial-section editorial-columns"
  >
    <div class="editorial-section__rail editorial-rail">
      <span class="editorial-index">{{ displayIndex }}</span>
      <h2 :id="`${sectionId}-title`" class="editorial-section__title">
        <slot name="title">{{ title }}</slot>
      </h2>
      <p v-if="description" class="editorial-section__description">{{ description }}</p>
      <div v-if="$slots.ornament" class="editorial-section__ornament">
        <slot name="ornament"/>
      </div>
    </div>
    <div class="editorial-section__content editorial-content">
      <slot/>
    </div>
  </section>
</template>

<script lang="ts" setup>
import {computed} from "vue";

interface Props {
  sectionId: string;
  index: string;
  title: string;
  description?: string;
  divided?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  description: "",
  divided: false,
});

const displayIndex = computed(() => {
  const separator = props.index.indexOf("/");
  return separator === -1 ? props.index : `${props.index.slice(0, separator).trimEnd()} /`;
});
</script>

<style scoped>
.editorial-section {
  padding-block: var(--layout-section-padding);
  scroll-margin-top: 1rem;
}

.editorial-section--divided {
  border-bottom: 1px solid color-mix(in srgb, var(--color-accent) 24%, var(--border-color));
}

.editorial-section__title {
  margin: 0.75rem 0 0;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.2rem);
  font-weight: 400;
  letter-spacing: -0.025em;
  line-height: 1;
}

.editorial-section__description {
  max-width: 16rem;
  margin: 0.85rem 0 0;
  color: var(--text-secondary);
  font-size: 0.86rem;
  line-height: 1.55;
}

.editorial-section__ornament :deep(svg) {
  display: block;
  width: min(120px, 70%);
  margin-top: 2rem;
  color: var(--color-accent);
  opacity: 0.75;
}

@media (max-width: 800px) {
  .editorial-section__ornament { display: none; }
}
</style>

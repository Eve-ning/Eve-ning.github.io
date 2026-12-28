<template>
  <nav aria-label="Table of contents" class="toc-links">
    <a
        v-for="heading in headings"
        :key="heading.id"
        :href="`#${heading.id}`"
        :style="{ '--heading-level': heading.level }"
        class="toc-link"
    >
      {{ heading.text }}
    </a>
  </nav>
</template>

<script lang="ts" setup>
import type {MarkdownHeading} from "./markdown";

defineProps<{headings: MarkdownHeading[]}>();
</script>

<style scoped>
.toc-links {
  display: grid;
  gap: .2rem;
}

.toc-link {
  display: block;
  overflow: hidden;
  padding: .3rem .5rem .3rem calc((var(--heading-level) - 1) * .5rem);
  border-radius: var(--radius-control);
  color: var(--text-secondary);
  font-size: var(--type-caption);
  line-height: 1.4;
  text-decoration: none;
  text-overflow: ellipsis;
  transition: background-color .2s ease, color .2s ease;
}

.toc-link:hover,
.toc-link:focus-visible {
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.toc-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}
</style>

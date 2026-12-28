<template>
  <div class="pattern-container editorial-container editorial-container--page">
    <div class="pattern-browser editorial-columns">
      <FilterSidebar
          id="pattern-tags"
          v-model="selectedTag"
          label="Pattern categories"
          nav-label="Filter patterns by tag"
          title="Tags"
          :options="filterOptions"
      />
      <section id="patterns" aria-label="VSRG patterns" class="pattern-results">
        <div v-if="filteredPatterns.length" class="pattern-grid">
          <article v-for="entry in visiblePatterns" :key="entry.index" class="pattern-card">
            <VsrgPatternCanvasComp
                :ix="entry.index + 1"
                :pattern="entry.pattern"
                :width="200"
            />
          </article>
        </div>
        <p v-else class="pattern-empty">No patterns match those tags.</p>
        <button
            v-if="filteredPatterns.length > 9"
            :aria-expanded="expanded"
            class="collection-toggle"
            type="button"
            @click="expanded = !expanded"
        >
          {{ expanded ? "Show fewer patterns" : `Show all ${filteredPatterns.length} patterns` }}
          <i :class="expanded ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true" class="bi"></i>
        </button>
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from "vue";
import FilterSidebar from "@/components/FilterSidebar.vue";
import type {TagFilterOption} from "@/types/filter";
import VsrgPatternCanvasComp from "./Vsrg.PatternCanvasComp.vue";
import {PATTERN_CONTENT, PATTERN_META} from "./vsrg.pattern";

const patterns = PATTERN_CONTENT;
const selectedTag = ref("all");
const expanded = ref(false);

const filterOptions = computed<TagFilterOption[]>(() => {
  const counts = new Map<string, number>();
  patterns.forEach(pattern => {
    new Set(pattern.tags).forEach(tag => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  });
  const options = Array.from(counts.entries())
      .map(([key, count]) => ({key, label: PATTERN_META[key]?.title ?? key, count}))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  return [{key: "all", label: "All patterns", count: patterns.length}, ...options];
});

const filteredPatterns = computed(() => {
  const entries = patterns.map((pattern, index) => ({pattern, index}));
  if (selectedTag.value === "all") return entries;
  return entries.filter(({pattern}) => pattern.tags.includes(selectedTag.value));
});

const visiblePatterns = computed(() =>
    expanded.value ? filteredPatterns.value : filteredPatterns.value.slice(0, 9));

watch(selectedTag, () => {
  expanded.value = false;
});
</script>

<style scoped>
.pattern-container {
  min-width: 0;
}

.pattern-browser {
  min-width: 0;
}

.pattern-results {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}

.pattern-empty {
  padding: 2rem 0;
  color: var(--text-secondary);
  text-align: center;
}

.pattern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: clamp(1.5rem, 3vw, 2rem);
}

.pattern-card {
  display: flex;
  justify-content: center;
  padding: 1.1rem;
  border: 1px solid color-mix(in srgb, var(--border-color) 85%, transparent);
  border-radius: var(--radius-surface);
  background:
    linear-gradient(145deg, color-mix(in srgb, var(--bg-card) 88%, var(--bg-secondary)), var(--bg-card));
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.pattern-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-card-elevated);
  transform: translateY(-2px);
}

@media (max-width: 575px) {
  .pattern-container { padding-bottom: 3rem; }
}

@media (max-width: 800px) {
  .pattern-browser { display: block; }

}
</style>

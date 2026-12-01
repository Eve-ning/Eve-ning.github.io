<template>
  <div class="container pattern-container">
    <FilterTabs
        v-model:selected="selectedTag"
        :options="filterOptions"
        :total="patterns.length"
        label="Filter patterns by tag"
    />
    <div v-if="filteredPatterns.length" class="pattern-grid">
      <article v-for="entry in filteredPatterns" :key="entry.index" class="pattern-card">
        <VsrgPatternCanvasComp
            :ix="entry.index + 1"
            :pattern="entry.pattern"
            :width="200"
        />
      </article>
    </div>
    <p v-else class="pattern-empty">No patterns match those tags.</p>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
import FilterTabs, {type TagFilterOption} from "@/components/FilterTabs.vue";
import VsrgPatternCanvasComp from "@/components/Vsrg.PatternCanvasComp.vue";
import {PATTERN_CONTENT, PATTERN_META} from "@/data/vsrg.pattern";

const patterns = PATTERN_CONTENT;
const selectedTag = ref("all");

const filterOptions = computed<TagFilterOption[]>(() => {
  const counts = new Map<string, number>();
  patterns.forEach(pattern => {
    new Set(pattern.tags).forEach(tag => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  });
  return Array.from(counts.entries())
      .map(([key, count]) => ({key, label: PATTERN_META[key]?.title ?? key, count}))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
});

const filteredPatterns = computed(() => {
  const entries = patterns.map((pattern, index) => ({pattern, index}));
  if (selectedTag.value === "all") return entries;
  return entries.filter(({pattern}) => pattern.tags.includes(selectedTag.value));
});
</script>

<style scoped>
.pattern-container {
  max-width: 1100px;
  padding-bottom: 5rem;
}

.pattern-empty {
  padding: 2rem 0;
  color: var(--text-secondary);
  text-align: center;
}

.pattern-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.pattern-card {
  display: flex;
  justify-content: center;
  padding: 1.1rem;
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  background: var(--bg-card);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.pattern-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-card-elevated);
  transform: translateY(-2px);
}

@media (max-width: 575px) {
  .pattern-container {
    padding-bottom: 3rem;
  }
}
</style>

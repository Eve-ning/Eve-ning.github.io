<template>
  <div class="pattern-container editorial-container editorial-container--page">
    <div class="pattern-browser editorial-columns">
      <aside id="pattern-tags" aria-label="Pattern categories" class="pattern-sidebar">
        <p class="pattern-sidebar-title">Browse by tag</p>
        <nav class="pattern-category-links" aria-label="Filter patterns by tag">
          <button
              :aria-pressed="selectedTag === 'all'"
              class="pattern-category-link"
              type="button"
              @click="selectedTag = 'all'"
          >
            <span>All patterns</span>
            <span class="pattern-category-count">{{ patterns.length }}</span>
          </button>
          <button
              v-for="option in filterOptions"
              :key="option.key"
              :aria-pressed="selectedTag === option.key"
              class="pattern-category-link"
              type="button"
              @click="selectedTag = option.key"
          >
            <span>{{ option.label }}</span>
            <span class="pattern-category-count">{{ option.count }}</span>
          </button>
        </nav>
      </aside>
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
import type {TagFilterOption} from "@/types/filter";
import VsrgPatternCanvasComp from "@/components/Vsrg.PatternCanvasComp.vue";
import {PATTERN_CONTENT, PATTERN_META} from "@/data/vsrg.pattern";

const patterns = PATTERN_CONTENT;
const selectedTag = ref("all");
const expanded = ref(false);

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

.pattern-sidebar {
  grid-column: 1;
  grid-row: 1;
  position: sticky;
  top: 1.5rem;
  padding: .2rem 0;
}

.pattern-sidebar-title {
  margin-bottom: .75rem;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.pattern-category-links {
  display: grid;
  gap: .35rem;
}

.pattern-category-link {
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

.pattern-category-link:hover,
.pattern-category-link[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--color-accent) 55%, var(--border-color));
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.pattern-category-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.pattern-category-count {
  font-family: var(--font-mono);
  font-size: .68rem;
  opacity: 0.72;
}

:global(html:not(.dark)) .pattern-category-count {
  opacity: 1;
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

  .pattern-sidebar {
    position: static;
    margin-bottom: 1.5rem;
    padding: 0 0 1rem;
    border-bottom: 1px solid var(--border-color);
  }

  .pattern-category-links {
    display: flex;
    overflow-x: auto;
    gap: 0.35rem;
  }

  .pattern-category-link {
    flex: 0 0 auto;
  }
}
</style>

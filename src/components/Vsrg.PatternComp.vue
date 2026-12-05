<template>
  <div class="container pattern-container">
    <div class="pattern-browser">
      <aside aria-label="Pattern categories" class="pattern-sidebar">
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
      <section aria-label="VSRG patterns" class="pattern-results">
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
      </section>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
import type {TagFilterOption} from "@/components/FilterTabs.vue";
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
  max-width: 1200px;
  padding-bottom: 5rem;
}

.pattern-browser {
  display: grid;
  grid-template-columns: minmax(180px, 220px) minmax(0, 1fr);
  align-items: start;
  gap: clamp(2rem, 4vw, 4rem);
}

.pattern-sidebar {
  position: sticky;
  top: 1.5rem;
  padding: 0.75rem 1rem 0.75rem 0;
  border-right: 1px solid var(--border-color);
}

.pattern-sidebar-title {
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  font-size: var(--type-caption);
  font-family: var(--font-body);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.pattern-category-links {
  display: grid;
  gap: 0.2rem;
}

.pattern-category-link {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.55rem 0.65rem;
  border: 0;
  border-radius: 0.35rem;
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-body);
  text-align: left;
  cursor: pointer;
}

.pattern-category-link:hover,
.pattern-category-link[aria-pressed="true"] {
  background: color-mix(in srgb, var(--color-primary) 8%, transparent);
  color: var(--color-primary);
}

.pattern-category-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.pattern-category-count {
  opacity: 0.72;
}

.pattern-results {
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
  gap: clamp(1rem, 2.5vw, 1.5rem);
}

.pattern-card {
  display: flex;
  justify-content: center;
  padding: 1.1rem;
  border: 1px solid var(--border-color);
  border-radius: 0.65rem;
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

@media (max-width: 800px) {
  .pattern-browser {
    display: block;
  }

  .pattern-sidebar {
    position: static;
    margin-bottom: 1.25rem;
    padding: 0 0 0.75rem;
    border-right: 0;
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

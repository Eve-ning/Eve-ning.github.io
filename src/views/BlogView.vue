<template>
  <div class="blog-page">
    <HeroTextComp
        eyebrow="FIELD NOTES / WRITING"
        :taglines="['Technical writings, tutorials, and thoughts']"
        title="Blog"
    />
    <div class="container blog-container">
      <div v-if="loading" aria-live="polite" class="blog-state">
        <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span>Loading posts</span>
      </div>
      <div v-else-if="loadError" class="blog-state">
        <i aria-hidden="true" class="bi bi-exclamation-circle"></i>
        <p>{{ loadError }}</p>
      </div>
      <div v-else-if="posts.length === 0" class="blog-state">
        <i aria-hidden="true" class="bi bi-journal-text"></i>
        <p>No blog posts yet. Check back soon!</p>
      </div>
      <div v-else class="blog-browser">
        <aside aria-label="Blog categories" class="category-sidebar">
          <p class="category-title">Browse by type</p>
          <nav class="category-links">
            <button
                v-for="option in filterOptions"
                :key="option.key"
                :aria-pressed="selectedType === option.key"
                class="category-link"
                type="button"
                @click="selectedType = option.key"
            >
              <span>{{ option.label }}</span>
              <span class="category-count">{{ option.count }}</span>
            </button>
          </nav>
        </aside>
        <section aria-label="Blog articles" class="blog-results">
          <div class="blog-controls">
            <label class="blog-search">
              <i aria-hidden="true" class="bi bi-search"></i>
              <span class="visually-hidden">Search articles</span>
              <input v-model="searchQuery" placeholder="Search titles, topics, and tags" type="search"/>
            </label>
            <p aria-live="polite" class="post-count">
              {{ resultCountLabel }}
            </p>
          </div>
          <div v-if="filteredPosts.length" class="post-list">
            <BlogPostCard
                v-for="post in visiblePosts"
                :key="post.id"
                :post="post"
            />
            <button
                v-if="filteredPosts.length > 4"
                :aria-expanded="postsExpanded"
                class="collection-toggle"
                type="button"
                @click="postsExpanded = !postsExpanded"
            >
              {{ postsExpanded ? "Show fewer articles" : `Show all ${filteredPosts.length} articles` }}
              <i :class="postsExpanded ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true" class="bi"></i>
            </button>
          </div>
          <div v-else class="no-results">
            <p>No articles match those filters.</p>
            <button class="reset-filters" type="button" @click="resetFilters">
              Clear search and filters
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from "vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import BlogPostCard from "@/components/BlogPostCard.vue";
import type {TagFilterOption} from "@/components/FilterTabs.vue";
import {getBlogPosts} from "@/data/blog";
import type {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";

const posts = ref<BlogPost[]>([]);
const loading = ref(true);
const loadError = ref("");
const searchQuery = ref("");
const selectedType = ref("all");
const postsExpanded = ref(false);

const categoryLabels: Record<EventCategory | "writing", string> = {
  [EventCategory.GENERAL]: "General",
  [EventCategory.VSRG]: "VSRG",
  [EventCategory.GAME]: "Games",
  [EventCategory.PROGRAMMING]: "Programming",
  [EventCategory.PROJECT]: "Projects",
  [EventCategory.ACHIEVEMENT]: "Achievements",
  writing: "Writing",
};

const filterOptions = computed<TagFilterOption[]>(() => {
  const counts = new Map<string, number>();
  posts.value.forEach(post => {
    const category = post.type ?? "writing";
    counts.set(category, (counts.get(category) ?? 0) + 1);
  });

  const order = [
    EventCategory.PROGRAMMING,
    EventCategory.GAME,
    EventCategory.PROJECT,
    EventCategory.VSRG,
    EventCategory.GENERAL,
    EventCategory.ACHIEVEMENT,
    "writing",
  ];

  return [{key: "all", label: "All articles", count: posts.value.length}, ...Array.from(counts.entries())
      .sort(([a], [b]) => order.indexOf(a) - order.indexOf(b))
      .map(([key, count]) => ({key, label: categoryLabels[key as EventCategory | "writing"], count}))];
});

const filteredPosts = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase();
  return posts.value.filter(post => {
    const matchesType = selectedType.value === "all" || (post.type ?? "writing") === selectedType.value;
    const searchableText = [post.title, post.excerpt, ...post.tags]
      .join(" ")
      .toLocaleLowerCase();

    return matchesType && (!query || searchableText.includes(query));
  });
});

const visiblePosts = computed(() =>
    postsExpanded.value ? filteredPosts.value : filteredPosts.value.slice(0, 4));

const resultCountLabel = computed(() => {
  if (filteredPosts.value.length > visiblePosts.value.length) {
    return `Showing ${visiblePosts.value.length} of ${filteredPosts.value.length} articles`;
  }
  if (searchQuery.value.trim() || selectedType.value !== "all") {
    return `Showing ${filteredPosts.value.length} of ${posts.value.length} articles`;
  }
  return `${posts.value.length} articles`;
});

watch([searchQuery, selectedType], () => {
  postsExpanded.value = false;
});

const resetFilters = () => {
  searchQuery.value = "";
  selectedType.value = "all";
  postsExpanded.value = false;
};

onMounted(async () => {
  try {
    posts.value = await getBlogPosts();
  } catch {
    loadError.value = "Blog posts could not be loaded. Please try again later.";
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.blog-container {
  max-width: 1200px;
  padding-top: 2rem;
  padding-bottom: 4rem;
}

.post-count {
  margin: 0;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.blog-browser {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(220px, 1fr);
  align-items: start;
  gap: clamp(2rem, 4vw, 4rem);
}

.category-sidebar {
  grid-column: 2;
  grid-row: 1;
  position: sticky;
  top: 1.5rem;
  padding: 0.75rem 0 0.75rem 1rem;
  border-left: 1px solid color-mix(in srgb, var(--color-accent) 38%, var(--border-color));
}

.category-title {
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.category-title::before {
  display: inline-block;
  width: 1rem;
  height: 1px;
  margin: 0 0.6rem 0.2rem 0;
  background: var(--color-accent);
  content: "";
}

.category-links {
  display: grid;
  gap: 0.45rem;
}

.category-link {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.55rem 0.65rem;
  border: 0;
  border-radius: var(--radius-control);
  background: transparent;
  color: var(--text-secondary);
  font-size: var(--type-caption);
  text-align: left;
  cursor: pointer;
}

.category-link:hover,
.category-link[aria-pressed="true"] {
  background: color-mix(in srgb, var(--color-primary) 8%, transparent);
  color: var(--color-primary);
}

.category-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.category-count {
  opacity: 0.72;
}

.blog-results {
  grid-column: 1;
  grid-row: 1;
  min-width: 0;
}

.blog-controls {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.blog-search {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  flex: 1;
  max-width: 32rem;
  margin: 0;
  padding: 0.65rem 0.25rem;
  border-bottom: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.blog-search:focus-within {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.blog-search input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--text-primary);
}

.blog-search input::placeholder {
  color: var(--text-secondary);
  opacity: 0.8;
}

.reset-filters:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
}

.post-list {
  display: grid;
  gap: clamp(1.5rem, 3vw, 2rem);
}

.no-results {
  padding: 2rem 0;
  color: var(--text-secondary);
  text-align: center;
}

.no-results p {
  margin-bottom: 0.75rem;
}

.reset-filters {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

.blog-state {
  display: flex;
  min-height: 12rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 4rem;
  padding: 2rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-surface);
  background: var(--bg-card);
  color: var(--text-secondary);
  text-align: center;
}

.blog-state p {
  margin: 0;
}

.blog-state > .bi {
  color: var(--color-primary);
  font-size: 1.75rem;
}

@media (max-width: 575px) {
  .blog-container {
    padding-bottom: 2.5rem;
  }
}

@media (max-width: 800px) {
  .blog-browser {
    display: block;
  }

  .category-sidebar {
    position: static;
    margin-bottom: 1.25rem;
    padding: 0 0 0.75rem;
    border-left: 0;
    border-bottom: 1px solid var(--border-color);
  }

  .category-links {
    display: flex;
    overflow-x: auto;
    gap: 0.35rem;
  }

  .category-link {
    flex: 0 0 auto;
  }

  .blog-controls {
    align-items: center;
  }
}
</style>

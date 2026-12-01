<template>
  <div class="blog-page">
    <HeroTextComp :taglines="['Technical writings, tutorials, and thoughts']" title="Blog"/>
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
      <div v-else>
        <div class="blog-controls">
          <label class="blog-search">
            <i aria-hidden="true" class="bi bi-search"></i>
            <span class="visually-hidden">Search articles</span>
            <input v-model="searchQuery" placeholder="Search titles, topics, and tags" type="search"/>
          </label>
          <FilterTabs
              v-model:selected="selectedType"
              :options="filterOptions"
              :total="posts.length"
              label="Filter articles by type"
          />
          <p aria-live="polite" class="post-count">
            {{ resultCountLabel }}
          </p>
        </div>
        <div v-if="filteredPosts.length" class="post-list">
          <BlogPostCard
              v-for="post in filteredPosts"
              :key="post.id"
              :post="post"
          />
        </div>
        <div v-else class="no-results">
          <p>No articles match those filters.</p>
          <button class="reset-filters" type="button" @click="resetFilters">
            Clear search and filters
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from "vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import BlogPostCard from "@/components/BlogPostCard.vue";
import FilterTabs, {type TagFilterOption} from "@/components/FilterTabs.vue";
import {getBlogPosts} from "@/data/blog";
import type {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";

const posts = ref<BlogPost[]>([]);
const loading = ref(true);
const loadError = ref("");
const searchQuery = ref("");
const selectedType = ref("all");

const categoryLabels: Record<EventCategory | "writing", string> = {
  [EventCategory.GENERAL]: "General",
  [EventCategory.VSRG]: "VSRG",
  [EventCategory.GAME]: "Gaming",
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

  return Array.from(counts.entries())
      .sort(([a], [b]) => order.indexOf(a) - order.indexOf(b))
      .map(([key, count]) => ({key, label: categoryLabels[key as EventCategory | "writing"], count}));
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

const resultCountLabel = computed(() => {
  if (searchQuery.value.trim() || selectedType.value !== "all") {
    return `Showing ${filteredPosts.value.length} of ${posts.value.length} articles`;
  }
  return `${posts.value.length} articles`;
});

const resetFilters = () => {
  searchQuery.value = "";
  selectedType.value = "all";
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
  max-width: 920px;
  padding-bottom: 4rem;
}

.blog-page :deep(.hero-text) {
  margin-bottom: 1.5rem;
}

.blog-page :deep(.hero-title) {
  margin-bottom: 0.75rem;
}

.blog-page :deep(.hero-tagline) {
  font-style: normal;
}

.post-count {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-align: right;
}

.blog-controls {
  margin-bottom: 1.25rem;
}

.blog-search {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  max-width: 32rem;
  margin-bottom: 1rem;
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
  gap: 1.25rem;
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
  font-weight: 600;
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
  border-radius: 1rem;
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
</style>

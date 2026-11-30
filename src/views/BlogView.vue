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
          <div aria-label="Filter articles by category" class="category-filters" role="group">
            <button
                v-for="category in categories"
                :key="category.key"
                :aria-pressed="selectedCategory === category.key"
                class="category-filter"
                type="button"
                @click="selectedCategory = category.key"
            >
              {{ category.label }}
              <span>{{ category.count }}</span>
            </button>
          </div>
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
import {getBlogPosts} from "@/data/blog";
import type {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";

const posts = ref<BlogPost[]>([]);
const loading = ref(true);
const loadError = ref("");
const searchQuery = ref("");
const selectedCategory = ref("all");

const categoryLabels: Record<EventCategory | "writing", string> = {
  [EventCategory.GENERAL]: "General",
  [EventCategory.VSRG]: "VSRG",
  [EventCategory.GAME]: "Gaming",
  [EventCategory.PROGRAMMING]: "Programming",
  [EventCategory.PROJECT]: "Projects",
  [EventCategory.ACHIEVEMENT]: "Achievements",
  writing: "Writing",
};

const categories = computed(() => {
  const counts = new Map<string, number>();
  posts.value.forEach(post => {
    const category = post.type ?? "writing";
    counts.set(category, (counts.get(category) ?? 0) + 1);
  });

  const order = [
    EventCategory.VSRG,
    EventCategory.PROGRAMMING,
    EventCategory.PROJECT,
    EventCategory.GAME,
    EventCategory.GENERAL,
    EventCategory.ACHIEVEMENT,
    "writing",
  ];

  return [
    {key: "all", label: "All articles", count: posts.value.length},
    ...Array.from(counts.entries())
      .sort(([a], [b]) => order.indexOf(a) - order.indexOf(b))
      .map(([key, count]) => ({
        key,
        label: categoryLabels[key as EventCategory | "writing"],
        count,
      })),
  ];
});

const filteredPosts = computed(() => {
  const query = searchQuery.value.trim().toLocaleLowerCase();
  return posts.value.filter(post => {
    const matchesCategory = selectedCategory.value === "all"
      || (post.type ?? "writing") === selectedCategory.value;
    const searchableText = [post.title, post.excerpt, ...post.tags]
      .join(" ")
      .toLocaleLowerCase();

    return matchesCategory && (!query || searchableText.includes(query));
  });
});

const resultCountLabel = computed(() => {
  if (searchQuery.value.trim() || selectedCategory.value !== "all") {
    return `Showing ${filteredPosts.value.length} of ${posts.value.length} articles`;
  }
  return `${posts.value.length} articles`;
});

const resetFilters = () => {
  searchQuery.value = "";
  selectedCategory.value = "all";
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

.category-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1.15rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.category-filter {
  position: relative;
  padding: 0.55rem 0 0.7rem;
  border: 0;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
}

.category-filter span {
  margin-left: 0.2rem;
  font-size: 0.72rem;
  opacity: 0.75;
}

.category-filter:hover,
.category-filter[aria-pressed="true"] {
  color: var(--color-primary);
}

.category-filter[aria-pressed="true"]::after {
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-signature-deep));
  content: "";
}

.category-filter:focus-visible,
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

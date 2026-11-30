<template>
  <div class="blog-page">
    <HeroTextComp :taglines="['Technical writings, tutorials, and thoughts']" title="Blog"/>
    <div class="container blog-container">
      <div v-if="loading" aria-live="polite" class="blog-state">
        <span class="spinner-border spinner-border-sm" aria-hidden="true"></span>
        <span>Loading posts</span>
      </div>
      <div v-else-if="posts.length === 0" class="blog-state">
        <i aria-hidden="true" class="bi bi-journal-text"></i>
        <p>No blog posts yet. Check back soon!</p>
      </div>
      <div v-else>
        <p class="post-count">{{ posts.length }} articles</p>
        <div class="post-list">
          <BlogPostCard
              v-for="post in posts"
              :key="post.id"
              :post="post"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {onMounted, ref} from "vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import BlogPostCard from "@/components/BlogPostCard.vue";
import {getBlogPosts} from "@/data/blog";
import type {BlogPost} from "@/types/blog";

const posts = ref<BlogPost[]>([]);
const loading = ref(true);

onMounted(async () => {
  posts.value = await getBlogPosts();
  loading.value = false;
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
  margin-bottom: 1.25rem;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-align: right;
}

.post-list {
  display: grid;
  gap: 1.25rem;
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

<template>
  <div>
    <HeroTextComp :taglines="['Technical writings, tutorials, and thoughts']" title="Blog"/>
    <div class="container mx-auto py-5 px-4" style="max-width: 900px;">
      <div v-if="loading" class="text-center py-5 text-muted">
        <p>Loading posts...</p>
      </div>
      <div v-else-if="posts.length === 0" class="text-center py-5 text-muted">
        <p>No blog posts yet. Check back soon!</p>
      </div>
      <div v-else class="d-flex flex-column">
        <BlogPostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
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

<style scoped></style>

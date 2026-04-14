<template>
  <div>
    <HeroTextComp :taglines="['Technical writings, tutorials, and thoughts']" title="Blog"/>
    <div class="container" style="max-width: 900px;">
      <div v-if="loading" class="text-center text-muted">
        <p>Loading posts...</p>
      </div>
      <div v-else-if="posts.length === 0" class="text-center text-muted">
        <p>No blog posts yet. Check back soon!</p>
      </div>
      <div v-else>
        <BlogPostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
        />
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

<style scoped></style>

<template>
  <div>
    <HeroTextComp title="Blog" :taglines="['Technical writings, tutorials, and thoughts']"/>
    <div class="blog-container">
      <div v-if="loading" class="loading">
        <p>Loading posts...</p>
      </div>
      <div v-else-if="posts.length === 0" class="no-posts">
        <p>No blog posts yet. Check back soon!</p>
      </div>
      <div v-else class="posts-grid">
        <BlogPostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from "vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import BlogPostCard from "@/components/BlogPostCard.vue";
import { getBlogPosts } from "@/data/blog";
import { BlogPost } from "@/types/blog";

export default defineComponent({
  name: "BlogView",
  components: {
    HeroTextComp,
    BlogPostCard,
  },
  setup() {
    const posts = ref<BlogPost[]>([]);
    const loading = ref(true);

    onMounted(async () => {
      posts.value = await getBlogPosts();
      loading.value = false;
    });

    return { posts, loading };
  },
});
</script>

<style scoped>
.blog-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.loading,
.no-posts {
  text-align: center;
  padding: 4rem 2rem;
  color: #666;
}

.posts-grid {
  display: flex;
  flex-direction: column;
}
</style>

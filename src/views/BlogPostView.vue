<template>
  <div class="blog-post-view">
    <div v-if="loading" class="loading">
      <p>Loading...</p>
    </div>
    <div v-else-if="error" class="error">
      <h2>Post Not Found</h2>
      <p>{{ error }}</p>
      <router-link class="btn btn-primary" to="/blog">Back to Blog</router-link>
    </div>
    <div v-else-if="post" class="post-container">
      <router-link class="back-link" to="/blog">
        <i class="bi bi-arrow-left"></i> Back to Blog
      </router-link>
      <h1 class="post-title">{{ post.title }}</h1>
      <div class="post-meta">
        <span class="post-date">{{ formattedDate }}</span>
        <div class="post-tags">
          <span v-for="tag in post.tags" :key="tag" class="tag">
            #{{ tag }}
          </span>
        </div>
      </div>
      <div class="markdown-content" v-html="renderedContent"></div>
    </div>
  </div>
</template>

<script lang="ts">
import {computed, defineComponent, onMounted, ref, watch} from "vue";
import {useRoute} from "vue-router";
import {getBlogPost} from "@/data/blog";
import {BlogPost} from "@/types/blog";
import {md} from "@/utils/markdown";
import "katex/dist/katex.min.css";
import "@/assets/markdown.css";

export default defineComponent({
  name: "BlogPostView",

  setup() {
    const route = useRoute();
    const post = ref<BlogPost | null>(null);
    const loading = ref(true);
    const error = ref<string | null>(null);

    const formattedDate = computed(() => {
      if (!post.value) return "";
      return new Date(post.value.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    });

    const renderedContent = computed(() => {
      if (!post.value?.content) return "";
      return md.render(post.value.content);
    });

    const loadPost = async () => {
      loading.value = true;
      error.value = null;

      const postId = route.params.id as string;
      const loadedPost = await getBlogPost(postId);

      if (loadedPost) {
        post.value = loadedPost;
      } else {
        error.value = `Could not load blog post: ${postId}`;
      }

      loading.value = false;
    };

    onMounted(() => {
      loadPost();
    });

    watch(
        () => route.params.id,
        () => {
          if (route.name === "BlogPost") {
            loadPost();
          }
        }
    );


    return {
      post,
      loading,
      error,
      formattedDate,
      renderedContent,
    };
  },
});
</script>

<style scoped>
.blog-post-view {
  min-height: 60vh;
}

.loading,
.error {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
}

.error h2 {
  color: #dc3545;
  margin-bottom: 1rem;
}

.post-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-muted);
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--text-primary);
}

.post-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  margin-bottom: 3rem;
}

.post-date {
  color: var(--text-muted);
  font-size: 1rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: var(--bg-subtle);
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  color: var(--text-muted);
}

@media (max-width: 768px) {
  .post-title {
    font-size: 2rem;
  }
}
</style>

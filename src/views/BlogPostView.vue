<template>
  <div class="blog-post-view">
    <div v-if="loading" class="loading">
      <p>Loading...</p>
    </div>
    <div v-else-if="error" class="error">
      <h2>Post Not Found</h2>
      <p>{{ error }}</p>
      <router-link to="/blog" class="btn btn-primary">Back to Blog</router-link>
    </div>
    <div v-else-if="post" class="post-container">
      <div class="post-header">
        <router-link to="/blog" class="back-link">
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
      </div>
      <div class="post-content" v-html="renderedContent"></div>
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
  color: #666;
  text-decoration: none;
  margin-bottom: 2rem;
  transition: color 0.2s;
}

.back-link:hover {
  color: #2c3e50;
}

.post-header {
  margin-bottom: 3rem;
}

.post-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
}

.post-date {
  color: #666;
  font-size: 1rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: #f0f0f0;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  color: #666;
}

/* Markdown content styles */
.post-content {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #333;
}

.post-content :deep(h2) {
  font-size: 2rem;
  font-weight: 600;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 0.5rem;
}

.post-content :deep(h3) {
  font-size: 1.5rem;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  color: #2c3e50;
}

.post-content :deep(p) {
  margin-bottom: 1.5rem;
}

/* Inline code styling */
.post-content :deep(code) {
  background: #f5f5f5;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
  font-size: 0.9em;
}

.post-content :deep(blockquote) {
  border-left: 4px solid #ddd;
  padding-left: 1.5rem;
  margin: 1.5rem 0;
  color: #666;
  font-style: italic;
}

.post-content :deep(a) {
  color: #0366d6;
  text-decoration: none;
}

.post-content :deep(a:hover) {
  text-decoration: underline;
}

.post-content :deep(ul),
.post-content :deep(ol) {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

.post-content :deep(li) {
  margin-bottom: 0.5rem;
}

.post-content :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
}

.post-content :deep(th),
.post-content :deep(td) {
  border: 1px solid #ddd;
  padding: 0.75rem;
  text-align: left;
}

.post-content :deep(th) {
  background: #f5f5f5;
  font-weight: 600;
}

.post-content :deep(hr) {
  border: none;
  border-top: 2px solid #e0e0e0;
  margin: 3rem 0;
}

/* Footnotes styling */
.post-content :deep(.footnotes) {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid #ddd;
  font-size: 0.9em;
  color: #666;
}

.post-content :deep(.footnotes ol) {
  padding-left: 1.5rem;
}

.post-content :deep(.footnote-ref) {
  text-decoration: none;
  color: #0366d6;
  font-weight: 500;
}

.post-content :deep(.footnote-ref):hover {
  text-decoration: underline;
}

.post-content :deep(.footnote-backref) {
  text-decoration: none;
  margin-left: 0.5rem;
}

/* Mermaid diagram styling */
.post-content :deep(.mermaid) {
  display: block;
  margin: 1.5rem 0;
  padding: 1rem;
  background: #f6f8fa;
  border: 1px solid #e1e4e8;
  border-radius: 6px;
  overflow-x: auto;
  overflow-y: auto;
  max-height: 600px;
}

.post-content :deep(.mermaid svg) {
  display: block;
  width: 100%;
  height: auto;
  font-size: 16px;
}

.post-content :deep(.mermaid-error) {
  color: #d73a49;
  padding: 1rem;
  background: #ffeef0;
  border-radius: 6px;
  border-left: 4px solid #d73a49;
}

@media (max-width: 768px) {
  .post-title {
    font-size: 2rem;
  }

  .post-content {
    font-size: 1rem;
  }

  .post-content :deep(h2) {
    font-size: 1.5rem;
  }

  .post-content :deep(h3) {
    font-size: 1.25rem;
  }
}
</style>

<template>
  <div>
    <div v-if="loading" class="loading">
      <p>Loading...</p>
    </div>
    <div v-else-if="error" class="error">
      <h2>Post Not Found</h2>
      <p>{{ error }}</p>
      <router-link class="btn btn-primary" to="/blog">Back to Blog</router-link>
    </div>
    <article v-else-if="post" class="post-container">
      <router-link class="back-link" to="/blog">
        <i class="bi bi-arrow-left"></i> Back to Blog
      </router-link>
      <header class="post-header">
        <h1 class="post-title">{{ post.title }}</h1>
        <div class="post-meta">
          <time :datetime="post.date" class="post-date">
            <i aria-hidden="true" class="bi bi-calendar3"></i>
            {{ formattedDate }}
          </time>
          <div class="post-tags">
            <span v-for="tag in post.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
        </div>
        <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
      </header>
      <div class="markdown-content" v-html="renderedContent"></div>
    </article>
  </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from "vue";
import {useRoute} from "vue-router";
import {getBlogPost} from "@/data/blog";
import type {BlogPost} from "@/types/blog";
import {md} from "@/utils/markdown";
import "katex/dist/katex.min.css";
import "@/assets/markdown.css";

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
</script>

<style scoped>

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
  max-width: 920px;
  margin: 0 auto;
  padding: 2rem clamp(1rem, 3vw, 2rem) 5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary);
  text-decoration: none;
  margin-bottom: 2rem;
  font-size: 0.9rem;
  font-weight: 600;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--color-primary-hover);
}

.post-header {
  margin-bottom: 2rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid var(--border-color);
}

.post-title {
  max-width: 800px;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.12;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: -0.035em;
  margin-bottom: 1.25rem;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  align-items: flex-start;
}

.post-date {
  color: var(--text-secondary);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding-top: 0.35rem;
  font-size: 0.9rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.tag {
  background: var(--bg-secondary);
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.post-excerpt {
  max-width: 760px;
  margin: 1.5rem 0 0;
  color: var(--text-secondary);
  font-size: 1.15rem;
  line-height: 1.65;
}

@media (max-width: 575px) {
  .post-container {
    padding-bottom: 3rem;
  }

  .post-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1.25rem;
  }

  .post-excerpt {
    font-size: 1.05rem;
  }
}
</style>

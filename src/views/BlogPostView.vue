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
    <div v-else-if="post" class="post-layout" :class="{ 'post-layout--no-toc': !headings.length }">
      <div class="post-main">
        <details v-if="headings.length" class="toc-mobile">
          <summary>On this page <span>({{ headings.length }} sections)</span></summary>
          <nav aria-label="Table of contents" class="toc-links">
            <a
                v-for="heading in headings"
                :key="heading.id"
                :href="`#${heading.id}`"
                :style="{ '--heading-level': heading.level }"
                class="toc-link"
            >
              {{ heading.text }}
            </a>
          </nav>
        </details>
        <article class="post-container">
          <router-link class="back-link" to="/blog">
            <i aria-hidden="true" class="bi bi-arrow-left"></i> Back to index
          </router-link>
          <header class="post-header">
            <p class="post-kicker">FIELD NOTE / ARTICLE</p>
            <h1 class="post-title">{{ post.title }}</h1>
            <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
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
          </header>
          <div class="markdown-content" v-html="renderedDocument.html"></div>
        </article>
      </div>
      <aside v-if="headings.length" class="toc-sidebar">
        <p class="toc-title">On this page</p>
        <nav aria-label="Table of contents" class="toc-links">
          <a
              v-for="heading in headings"
              :key="heading.id"
              :href="`#${heading.id}`"
              :style="{ '--heading-level': heading.level }"
              class="toc-link"
          >
            {{ heading.text }}
          </a>
        </nav>
      </aside>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from "vue";
import {useRoute} from "vue-router";
import {getBlogPost} from "@/data/blog";
import type {BlogPost} from "@/types/blog";
import {renderMarkdownWithHeadings} from "@/utils/markdown";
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

const renderedDocument = computed(() => {
  if (!post.value?.content) return {html: "", headings: []};
  return renderMarkdownWithHeadings(post.value.content);
});
const headings = computed(() => renderedDocument.value.headings);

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
  color: var(--color-danger);
  margin-bottom: 1rem;
}

.post-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(180px, 220px);
  align-items: start;
  gap: clamp(2rem, 4vw, 3rem);
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem clamp(1rem, 3vw, 2rem) 5rem;
}

.post-layout--no-toc {
  grid-template-columns: minmax(0, 920px);
  max-width: 960px;
}

.post-main {
  min-width: 0;
}

.post-container {
  max-width: 920px;
  margin: 0;
  padding: 0;
}

.toc-sidebar {
  position: sticky;
  top: 1.5rem;
  max-height: calc(100vh - 3rem);
  overflow-y: auto;
  padding: 0.75rem 0 0.75rem 1rem;
  border-left: 1px solid var(--border-color);
}

.toc-title {
  margin-bottom: 0.75rem;
  color: var(--text-primary);
  font-size: var(--type-caption);
  font-family: var(--font-body);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.toc-links {
  display: grid;
  gap: 0.2rem;
}

.toc-link {
  display: block;
  overflow: hidden;
  padding: 0.3rem 0.5rem 0.3rem calc((var(--heading-level) - 1) * 0.5rem);
  border-radius: var(--radius-control);
  color: var(--text-secondary);
  font-size: var(--type-caption);
  line-height: 1.4;
  text-decoration: none;
  text-overflow: ellipsis;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.toc-link:hover,
.toc-link:focus-visible {
  background: var(--bg-secondary);
  color: var(--color-primary);
}

.toc-link:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 1px;
}

.toc-mobile {
  display: none;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary);
  text-decoration: none;
  margin-bottom: 1.25rem;
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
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

.post-kicker {
  margin: 0 0 0.75rem;
  color: var(--color-primary);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.post-title {
  max-width: 800px;
  font-size: var(--type-display);
  line-height: 1.12;
  font-family: var(--font-display);
  font-weight: 500;
  color: var(--text-primary);
  letter-spacing: 0.02em;
  margin-bottom: 1rem;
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
  font-size: var(--type-caption);
  font-family: var(--font-body);
  letter-spacing: 0.05em;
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
  border-radius: var(--radius-control);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  letter-spacing: 0.03em;
  color: var(--text-secondary);
}

.post-excerpt {
  max-width: 760px;
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--type-body);
  line-height: 1.65;
}

.post-meta {
  margin-top: 1.25rem;
}

@media (max-width: 575px) {
  .post-layout {
    padding-bottom: 3rem;
  }

  .post-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1.25rem;
  }
}

@media (max-width: 1100px) {
  .post-layout {
    display: block;
    max-width: 960px;
  }

  .toc-sidebar {
    display: none;
  }

  .toc-mobile {
    display: block;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid var(--border-color);
  }

  .toc-mobile summary {
    padding: 0.75rem 0;
    color: var(--text-primary);
    font-size: var(--type-body);
    font-weight: 500;
    cursor: pointer;
  }

  .toc-mobile summary span {
    color: var(--text-secondary);
    font-size: var(--type-caption);
    font-weight: 400;
  }

  .toc-mobile .toc-links {
    max-height: 16rem;
    overflow-y: auto;
    padding: 0 0 0.75rem;
  }
}
</style>

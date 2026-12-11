<template>
  <div>
    <div v-if="loading" class="post-state">
      <HeroTextComp eyebrow="FIELD NOTE / ARTICLE" section="blog" title="Loading article"/>
      <p class="post-state-message">Loading article...</p>
    </div>
    <div v-else-if="error" class="post-state">
      <HeroTextComp
          eyebrow="FIELD NOTE / ARTICLE"
          :taglines="[error]"
          section="blog"
          title="Post not found"
      >
        <template #aside>
          <router-link class="back-link" to="/blog">
            <i aria-hidden="true" class="bi bi-arrow-left"></i> Back to index
          </router-link>
        </template>
      </HeroTextComp>
    </div>
    <div v-else-if="post" class="post-page">
      <HeroTextComp
          eyebrow="FIELD NOTE / ARTICLE"
          :taglines="post.excerpt ? [post.excerpt] : []"
          section="blog"
          :title="post.title"
      >
        <template #aside>
          <div class="post-hero-meta">
            <router-link class="back-link" to="/blog">
              <i aria-hidden="true" class="bi bi-arrow-left"></i> Back to index
            </router-link>
            <time :datetime="post.date" class="post-date">
              <i aria-hidden="true" class="bi bi-calendar3"></i>
              {{ formattedDate }}
            </time>
            <div class="post-tags">
              <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </template>
      </HeroTextComp>
      <div
          :class="{ 'post-layout--no-toc': !headings.length }"
          class="post-layout editorial-container editorial-container--page editorial-columns"
      >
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
  </div>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from "vue";
import {useRoute} from "vue-router";
import HeroTextComp from "@/components/HeroTextComp.vue";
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

.post-state-message {
  max-width: 900px;
  margin: 0 auto;
  padding: 4rem 2rem;
  color: var(--text-secondary);
  text-align: center;
}

.post-layout {
  min-width: 0;
}

.post-layout--no-toc {
  grid-template-columns: minmax(0, 920px);
  max-width: 960px;
}

.post-main {
  grid-column: 2;
  grid-row: 1;
  min-width: 0;
}

.post-layout--no-toc .post-main {
  grid-column: 1;
}

.post-container {
  max-width: 920px;
  margin: 0;
  padding: 0;
}

.toc-sidebar {
  grid-column: 1;
  grid-row: 1;
  position: sticky;
  top: 1.5rem;
  max-height: calc(100vh - 3rem);
  overflow-y: auto;
  padding: 0.75rem 0 0.75rem 1rem;
  border-left: 1px solid var(--border-color);
}

.toc-title {
  margin-bottom: 0.75rem;
  color: var(--color-primary);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .14em;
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
  gap: .5rem;
  color: var(--brand-brass);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: .66rem;
  font-weight: 500;
  letter-spacing: .1em;
  text-transform: uppercase;
  transition: color .2s;
}

.back-link:hover { color: var(--brand-mist); }
.back-link:focus-visible { outline: 2px solid var(--brand-brass); outline-offset: 3px; }

.post-hero-meta {
  display: grid;
  gap: 1rem;
}

.post-date {
  color: color-mix(in srgb, var(--brand-mist) 70%, var(--brand-mid));
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
}

.tag {
  padding: .25rem .55rem;
  border: 1px solid color-mix(in srgb, var(--brand-mist) 18%, transparent);
  border-radius: var(--radius-round);
  background: color-mix(in srgb, var(--brand-surface) 55%, transparent);
  color: color-mix(in srgb, var(--brand-mist) 82%, var(--brand-mid));
  font-family: var(--font-mono);
  font-size: .64rem;
  letter-spacing: .05em;
}

@media (max-width: 575px) {
  .post-layout { padding-bottom: 3rem; }
}

@media (max-width: 1100px) {
  .post-layout { display: block; max-width: 960px; }

  .post-main { grid-column: auto; }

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

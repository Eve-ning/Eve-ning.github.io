<template>
  <article class="blog-post-card">
    <div class="post-header">
      <div class="post-heading">
        <span v-if="category" class="post-category">
          <i :class="['bi', category.icon]" aria-hidden="true"></i>
          {{ categoryLabel }}
        </span>
        <h2 class="post-title">
          <router-link :to="`/blog/${post.id}`">{{ post.title }}</router-link>
        </h2>
      </div>
      <time :datetime="post.date" class="post-date">{{ formattedDate }}</time>
    </div>
    <p class="post-excerpt">{{ post.excerpt }}</p>
    <div class="post-footer">
      <div class="post-tags">
        <span v-for="tag in post.tags" :key="tag" class="tag">
          #{{ tag }}
        </span>
      </div>
      <div class="post-icons">
        <a
            v-if="post.link"
            :href="post.link"
            class="post-link-icon"
            rel="noopener noreferrer"
            target="_blank"
        >
          <i aria-hidden="true" class="bi bi-box-arrow-up-right"></i>
          <span>Project</span>
        </a>
        <router-link :to="`/blog/${post.id}`" class="read-link">
          Read article <i aria-hidden="true" class="bi bi-arrow-right"></i>
        </router-link>
      </div>
    </div>
  </article>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import type {BlogPost} from "@/types/blog";
import {CATEGORY_CONFIGS, EventCategory} from "@/types/event";

interface Props {
  post: BlogPost;
}

const props = defineProps<Props>();

const formattedDate = computed(() =>
    new Date(props.post.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
);

const category = computed(() => {
  if (!props.post.type) return null;
  return CATEGORY_CONFIGS[props.post.type];
});

const categoryLabel = computed(() => {
  switch (props.post.type) {
    case EventCategory.VSRG:
      return "VSRG";
    case EventCategory.GAME:
      return "Gaming";
    case EventCategory.PROGRAMMING:
      return "Programming";
    case EventCategory.PROJECT:
      return "Project";
    case EventCategory.ACHIEVEMENT:
      return "Achievement";
    default:
      return "Writing";
  }
});
</script>

<style scoped>
.blog-post-card {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-surface);
  padding: clamp(1.25rem, 3vw, 1.75rem);
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  background: var(--bg-card);
}

.blog-post-card:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-card-elevated);
  transform: translateY(-2px);
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  gap: 1rem;
}

.post-heading {
  min-width: 0;
}

.post-category {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.6rem;
  color: var(--color-primary);
  font-size: var(--type-caption);
  font-family: var(--font-body);
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.post-title {
  font-size: var(--type-body);
  font-family: var(--font-body);
  font-weight: 500;
  letter-spacing: 0.01em;
  margin: 0;
  color: var(--text-primary);
  line-height: 1.25;
}

.post-title a {
  color: inherit;
  text-decoration: none;
}

.post-title a:hover {
  color: var(--color-primary);
}

.post-title a:focus-visible,
.read-link:focus-visible,
.post-link-icon:focus-visible {
  border-radius: var(--radius-control);
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.post-date {
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  letter-spacing: 0.04em;
  white-space: nowrap;
  flex-shrink: 0;
}

.post-excerpt {
  color: var(--text-secondary);
  line-height: 1.65;
  margin: 0 0 1.25rem;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  flex: 1;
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

.post-icons {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.post-link-icon {
  color: var(--text-secondary);
  font-size: var(--type-caption);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: color 0.2s ease;
}

.post-link-icon:hover,
.read-link:hover {
  color: var(--color-primary-hover);
}

.read-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--color-primary);
  font-size: var(--type-caption);
  font-weight: 500;
  text-decoration: none;
}

.read-link i {
  transition: transform 0.2s ease;
}

.read-link:hover i {
  transform: translateX(3px);
}

@media (max-width: 575px) {
  .post-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.6rem;
  }

  .post-footer {
    align-items: flex-start;
    flex-direction: column;
  }

  .post-icons {
    width: 100%;
    justify-content: space-between;
  }
}
</style>

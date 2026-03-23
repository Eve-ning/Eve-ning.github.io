<template>
  <div
      :style="category ? { borderLeftColor: category.color } : {}"
      class="blog-post-card"
      @click="navigateToPost"
  >
    <div class="post-header">
      <h3 class="post-title">{{ post.title }}</h3>
      <span class="post-date">{{ formattedDate }}</span>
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
            title="Visit external link"
            @click.stop
        >
          <i class="bi bi-box-arrow-up-right"></i>
        </a>
        <i
            v-if="category"
            :class="['category-icon', 'bi', category.icon]"
            :style="{ color: category.color }"
        ></i>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {computed, defineComponent, PropType} from "vue";
import {BlogPost} from "@/types/blog";
import {CATEGORY_CONFIGS} from "@/types/event";
import {useRouter} from "vue-router";

export default defineComponent({
  name: "BlogPostCard",
  props: {
    post: {
      type: Object as PropType<BlogPost>,
      required: true,
    },
  },
  setup(props) {
    const router = useRouter();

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

    const navigateToPost = () => router.push(`/blog/${props.post.id}`);

    return {
      formattedDate,
      category,
      navigateToPost,
    };
  },
});
</script>

<style scoped>
.blog-post-card {
  border: 1px solid #e0e0e0;
  border-left: 4px solid #e0e0e0;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
}

.blog-post-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
  gap: 1rem;
}

.post-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  color: #2c3e50;
  flex: 1;
}

.post-date {
  font-size: 0.875rem;
  color: #666;
  white-space: nowrap;
}

.post-excerpt {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  flex: 1;
}

.tag {
  background: #f0f0f0;
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.875rem;
  color: #666;
}

.post-icons {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.post-link-icon {
  color: #0366d6;
  font-size: 1.5rem;
  text-decoration: none;
  display: flex;
  align-items: center;
  transition: all 0.2s ease;
  opacity: 0.4;
}

.post-link-icon:hover {
  opacity: 1;
  transform: translateY(-2px);
  color: #0256c7;
}

.post-link-icon:active {
  transform: translateY(0);
  opacity: 0.8;
}

.category-icon {
  font-size: 1.75rem;
  opacity: 0.3;
  flex-shrink: 0;
}
</style>

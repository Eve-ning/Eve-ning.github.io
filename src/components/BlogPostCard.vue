<template>
  <div class="blog-post-card" @click="navigateToPost">
    <div class="post-header">
      <h3 class="post-title">{{ post.title }}</h3>
      <span class="post-date">{{ formattedDate }}</span>
    </div>
    <p class="post-excerpt">{{ post.excerpt }}</p>
    <div class="post-tags">
      <span v-for="tag in post.tags" :key="tag" class="tag">
        #{{ tag }}
      </span>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType, computed } from "vue";
import { BlogPost } from "@/types/blog";
import { useRouter } from "vue-router";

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

    const navigateToPost = () => router.push(`/blog/${props.post.id}`);

    return {
      formattedDate,
      navigateToPost,
    };
  },
});
</script>

<style scoped>
.blog-post-card {
  border: 1px solid #e0e0e0;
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
}

.post-title {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  color: #2c3e50;
}

.post-date {
  font-size: 0.875rem;
  color: #666;
  white-space: nowrap;
  margin-left: 1rem;
}

.post-excerpt {
  color: #555;
  line-height: 1.6;
  margin-bottom: 1rem;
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
</style>

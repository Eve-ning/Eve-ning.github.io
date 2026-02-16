<template>
  <div v-if="achievements.length > 0" class="achievements-list">
    <a
        v-for="(achievement, index) in achievements"
        :key="index"
        :href="achievement.link"
        class="achievement-item"
        rel="noopener noreferrer"
        target="_blank"
    >
      <div class="achievement-icon">
        <i :class="['bi', achievement.icon, achievement.iconColor]"></i>
      </div>
      <div class="achievement-content">
        <h3 class="achievement-title">{{ achievement.title }}</h3>
        <p v-if="achievement.description" class="achievement-description">{{ achievement.description }}</p>
        <span class="achievement-link">
          {{ achievement.linkText }}
          <i class="bi bi-arrow-right"></i>
        </span>
      </div>
    </a>
  </div>
  <div v-else class="empty-state">
    <i class="bi bi-inbox"></i>
    <span>No achievements to display</span>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";
import {Achievement} from "@/types/achievement";

export default defineComponent({
  name: "AchievementComp",
  props: {
    achievements: {
      type: Array as PropType<Achievement[]>,
      required: true,
      default: () => []
    }
  }
});
</script>

<style scoped>
.achievements-list {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.achievement-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #fafafa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.achievement-item:hover {
  background: #fff;
  border-color: #e5e5e5;
  transform: translateY(-1px);
}

.achievement-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 8px;
  font-size: 1.25rem;
  border: 1px solid #e5e5e5;
  transition: all 0.2s ease;
}

.achievement-item:hover .achievement-icon {
  transform: scale(1.05);
}

.achievement-content {
  flex: 1;
  min-width: 0;
}

.achievement-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0 0 0.25rem 0;
  line-height: 1.3;
}

.achievement-description {
  font-size: 0.8125rem;
  color: #86868b;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.achievement-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #0066cc;
}

.achievement-link i {
  font-size: 0.75rem;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #86868b;
  text-align: center;
}

.empty-state i {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
  opacity: 0.4;
}

.empty-state span {
  font-size: 0.875rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .achievement-item {
    padding: 0.875rem;
    gap: 0.875rem;
  }

  .achievement-icon {
    width: 36px;
    height: 36px;
    font-size: 1.125rem;
  }
}
</style>

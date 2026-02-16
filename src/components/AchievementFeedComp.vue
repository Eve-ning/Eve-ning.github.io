<template>
  <div class="achievements-list">
    <!-- Achievement Items -->
    <a
        v-for="(achievement, index) in achievements"
        :key="index"
        :href="achievement.link"
        class="achievement-item"
        target="_blank"
        rel="noopener noreferrer"
    >
      <div class="achievement-icon">
        <i :class="['bi', achievement.icon, achievement.iconColor]"></i>
      </div>
      <div class="achievement-content">
        <h3 class="achievement-title">{{ achievement.title }}</h3>
        <p class="achievement-description">{{ achievement.description }}</p>
        <span class="achievement-link">
          {{ achievement.linkText }}
          <i class="bi bi-arrow-right"></i>
        </span>
      </div>
    </a>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { ACHIEVEMENTS } from "@/data/achievements";

export default defineComponent({
  name: "AchievementFeedComp",
  setup() {
    return {
      achievements: ACHIEVEMENTS,
    };
  },
});
</script>

<style scoped>
.achievements-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-height: 600px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.achievement-item {
  display: flex;
  gap: 1rem;
  padding: 1.25rem;
  background: #fbfbfb;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
}

.achievement-item:hover {
  background: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  border-color: rgba(0, 0, 0, 0.08);
}

.achievement-icon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-radius: 10px;
  font-size: 1.375rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.achievement-item:hover .achievement-icon {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.achievement-content {
  flex: 1;
  min-width: 0;
}

.achievement-title {
  font-size: 1rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0 0 0.375rem 0;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.achievement-description {
  font-size: 0.875rem;
  color: #86868b;
  margin: 0 0 0.625rem 0;
  line-height: 1.4;
}

.achievement-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #0066cc;
  transition: all 0.2s ease;
}

.achievement-item:hover .achievement-link {
  gap: 0.5rem;
  color: #004999;
}

.achievement-link i {
  font-size: 0.75rem;
  transition: transform 0.2s ease;
}

/* Scrollbar styling */
.achievements-list::-webkit-scrollbar {
  width: 6px;
}

.achievements-list::-webkit-scrollbar-track {
  background: transparent;
}

.achievements-list::-webkit-scrollbar-thumb {
  background: #d2d2d7;
  border-radius: 10px;
  transition: background 0.2s ease;
}

.achievements-list::-webkit-scrollbar-thumb:hover {
  background: #a1a1a6;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .achievement-item {
    padding: 1rem;
    gap: 0.875rem;
  }

  .achievement-icon {
    width: 40px;
    height: 40px;
    font-size: 1.25rem;
  }

  .achievement-title {
    font-size: 0.9375rem;
  }

  .achievement-description {
    font-size: 0.8125rem;
  }
}
</style>

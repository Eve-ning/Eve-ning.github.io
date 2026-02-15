<template>
  <div class="achievements-list">
    <!-- Achievement Items -->
    <div
        v-for="(achievement, index) in achievements"
        :key="index"
        class="achievement-item mb-3 p-3 border rounded-3"
    >
      <div class="d-flex align-items-start">
        <i :class="['bi', achievement.icon, achievement.iconColor, 'me-3', 'fs-5']"></i>
        <div class="flex-grow-1">
          <h5 class="mb-1 fw-semibold">{{ achievement.title }}</h5>
          <p class="text-muted small mb-2">{{ achievement.description }}</p>
          <a
              :href="achievement.link"
              class="btn btn-sm btn-outline-primary"
              target="_blank"
              rel="noopener noreferrer"
          >
            {{ achievement.linkText }}
            <i class="bi bi-box-arrow-up-right ms-1"></i>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { ACHIEVEMENTS } from "@/store/achievements";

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
  max-height: 600px;
  overflow-y: auto;
}

.achievement-item {
  transition: all 0.2s ease;
}

.achievements-list::-webkit-scrollbar {
  width: 8px;
}

.achievements-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.achievements-list::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

.achievements-list::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>

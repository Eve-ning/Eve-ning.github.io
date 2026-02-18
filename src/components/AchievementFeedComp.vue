<template>
  <div class="achievements-container">
    <EventItemComp
        :items="achievements"
        key-prefix="achievement-"
        empty-message="No achievements to display"
    >
      <template #meta="{ item }">
        <span class="achievement-link">
          {{ item.linkText }}
          <i class="bi bi-arrow-right"></i>
        </span>
      </template>
    </EventItemComp>
  </div>
</template>

<script lang="ts">
import EventItemComp from "@/components/EventItemComp.vue";
import {defineComponent} from "vue";
import {ACHIEVEMENTS} from "@/data/achievements";

export default defineComponent({
  name: "AchievementFeedComp",
  components: {EventItemComp},
  setup() {
    return {
      achievements: ACHIEVEMENTS,
    };
  },
});
</script>

<style scoped>
.achievements-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

/* Scrollbar styling */
.achievements-container::-webkit-scrollbar {
  width: 6px;
}

.achievements-container::-webkit-scrollbar-track {
  background: transparent;
}

.achievements-container::-webkit-scrollbar-thumb {
  background: #d2d2d7;
  border-radius: 10px;
}

.achievement-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.achievement-link i {
  font-size: 0.75rem;
}
</style>

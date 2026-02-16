<template>
  <div class="achievements-container">
    <AchievementComp :achievements="achievements"/>
  </div>
</template>

<script lang="ts">
import AchievementComp from "@/components/AchievementComp.vue";
import {defineComponent} from "vue";
import {ACHIEVEMENTS} from "@/data/achievements";

export default defineComponent({
  name: "AchievementFeedComp",
  components: {AchievementComp},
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
</style>

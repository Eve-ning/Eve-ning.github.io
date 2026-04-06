<template>
  <section class="event-feed-section">
    <h2 v-if="title" class="section-title">
      <i v-if="icon" :class="icon" class="bi"></i>
      {{ title }}
    </h2>
    <div class="event-feed">
      <EventItemComp :items="items" :key-prefix="keyPrefix"/>
    </div>
  </section>
</template>

<script setup lang="ts">
import EventItemComp from "@/components/EventItemComp.vue";
import type {EventItem} from "@/types/event";

interface Props {
  items: EventItem[];
  keyPrefix?: string;
  title?: string;
  icon?: string;
}

withDefaults(defineProps<Props>(), {
  keyPrefix: "event-",
  title: "",
  icon: "",
});
</script>

<style scoped>
.event-feed-section {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 1.75rem;
  border: 1px solid var(--border-color);
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-title i {
  font-size: 1.125rem;
  opacity: 0.6;
}

.event-feed {
  max-height: 500px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.event-feed::-webkit-scrollbar {
  width: 6px;
}

.event-feed::-webkit-scrollbar-track {
  background: transparent;
}

.event-feed::-webkit-scrollbar-thumb {
  background: var(--bg-placeholder);
  border-radius: 10px;
}

@media (max-width: 768px) {
  .event-feed-section {
    padding: 1.5rem;
  }
}
</style>

<template>
  <section class="event-feed-section">
    <h2 v-if="title" class="section-title">
      <i v-if="icon" :class="icon" class="bi"></i>
      {{ title }}
    </h2>
    <div class="event-feed">
      <EventItemComp :items="items"/>
    </div>
  </section>
</template>

<script lang="ts" setup>
import EventItemComp from "@/components/EventItemComp.vue";
import type {EventItem} from "@/types/event";

interface Props {
  items: EventItem[];
  title?: string;
  icon?: string;
}

withDefaults(defineProps<Props>(), {
  title: "",
  icon: "",
});
</script>

<style scoped>
.event-feed-section {
  background: var(--bg-card);
  border-radius: var(--radius-surface);
  padding: 1.5rem;
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-card);
}

.section-title {
  font-size: var(--type-section);
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--text-primary);
  margin-bottom: 1rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-title i {
  font-size: var(--type-body);
  color: var(--color-primary);
}

.event-feed {
  max-height: 500px;
  overflow-y: auto;
  padding: 0.15rem 0.35rem 0.15rem 0;
  scrollbar-color: var(--border-color) transparent;
  scrollbar-width: thin;
}

.event-feed::-webkit-scrollbar {
  width: 5px;
}

.event-feed::-webkit-scrollbar-track {
  background: transparent;
}

.event-feed::-webkit-scrollbar-thumb {
  background: var(--border-color);
  border-radius: var(--radius-surface);
}

@media (max-width: 768px) {
  .event-feed-section {
    padding: 1.25rem;
  }
}
</style>

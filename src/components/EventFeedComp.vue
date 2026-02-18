<template>
  <div class="event-feed-container">
    <EventItemComp
        :items="items"
        :key-prefix="keyPrefix"
        :empty-message="emptyMessage"
    >
      <template #meta="{ item }">
        <span class="event-link">
          {{ item.linkText }}
          <i class="bi bi-arrow-right"></i>
        </span>
      </template>
    </EventItemComp>
  </div>
</template>

<script lang="ts">
import EventItemComp from "@/components/EventItemComp.vue";
import {defineComponent, PropType} from "vue";
import {EventItem} from "@/types/event";

export default defineComponent({
  name: "EventFeedComp",
  components: {EventItemComp},
  props: {
    items: {
      type: Array as PropType<EventItem[]>,
      required: true,
      default: () => []
    },
    keyPrefix: {
      type: String,
      default: "event-"
    },
    emptyMessage: {
      type: String,
      default: "No events to display"
    }
  }
});
</script>

<style scoped>
.event-feed-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

/* Scrollbar styling */
.event-feed-container::-webkit-scrollbar {
  width: 6px;
}

.event-feed-container::-webkit-scrollbar-track {
  background: transparent;
}

.event-feed-container::-webkit-scrollbar-thumb {
  background: #d2d2d7;
  border-radius: 10px;
}

.event-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

.event-link i {
  font-size: 0.75rem;
}
</style>

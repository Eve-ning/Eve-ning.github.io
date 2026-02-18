<template>
  <div class="event-feed">
    <EventItemComp :items="items" :key-prefix="keyPrefix" :empty-message="emptyMessage"/>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";
import EventItemComp from "@/components/EventItemComp.vue";
import {EventItem} from "@/types/event";

export default defineComponent({
  name: "EventFeedComp",
  components: {EventItemComp},
  props: {
    items: {
      type: Array as PropType<EventItem[]>,
      required: true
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
.event-feed {
  max-height: 600px;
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

<template>
  <div class="event-feed">
    <EventItemComp :items="items" :key-prefix="keyPrefix"/>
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
  }
});
</script>

<style scoped>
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
  background: #d2d2d7;
  border-radius: 10px;
}


</style>

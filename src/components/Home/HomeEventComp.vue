<template>
  <div v-if="events.length > 0" class="list-group">
    <a
        v-for="(event, ix) in events"
        :key="`${event.title}-${event.date}-${ix}`"
        :href="event.href"
        :class="getEventClasses(ix)"
        :aria-current="isActive(ix) ? 'page' : undefined"
        :target="isExternalLink(event) ? '_blank' : undefined"
        :rel="isExternalLink(event) ? 'noopener noreferrer' : undefined"
        class="list-group-item list-group-item-action btn btn-primary"
    >
      <span>{{ event.title }}</span>
      <span v-if="hasLink(event)" class="ms-2"> >>> </span>
      <b class="badge mx-3 bg-secondary">{{ event.date }}</b>
    </a>
  </div>
  <div v-else class="alert alert-info">
    No events to display.
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";
import { NewsEvent } from "@/types/newsEvent";

export default defineComponent({
  name: "HomeEventComp",
  props: {
    events: {
      type: Array as PropType<NewsEvent[]>,
      required: true,
      default: () => []
    }
  },
  setup() {
    const isActive = (index: number): boolean => index === 0;

    const hasLink = (event: NewsEvent): boolean =>
      event.href !== '#' && event.href !== '';

    const isExternalLink = (event: NewsEvent): boolean =>
      event.href.startsWith('http://') || event.href.startsWith('https://');

    const getEventClasses = (index: number) => ({
      active: isActive(index)
    });

    return {
      isActive,
      hasLink,
      isExternalLink,
      getEventClasses
    };
  }
});
</script>

<style scoped>
.list-group-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.list-group-item span:first-child {
  flex: 1;
  text-align: left;
}
</style>

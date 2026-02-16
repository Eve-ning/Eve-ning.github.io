<template>
  <div v-if="events.length > 0" class="events-list">
    <a
        v-for="(event, ix) in events"
        :key="`${event.title}-${event.date}-${ix}`"
        :href="event.href"
        :class="['event-item', { 'event-featured': ix === 0, 'event-disabled': !hasLink(event) }]"
        :target="isExternalLink(event) ? '_blank' : undefined"
        :rel="isExternalLink(event) ? 'noopener noreferrer' : undefined"
    >
      <div class="event-content">
        <div class="event-header">
          <span class="event-title">{{ event.title }}</span>
          <span v-if="ix === 0" class="badge-new">New</span>
        </div>
        <div class="event-date">
          <i class="bi bi-calendar3"></i>
          <span>{{ event.date }}</span>
          <i v-if="isExternalLink(event)" class="bi bi-arrow-up-right external-icon"></i>
        </div>
      </div>
    </a>
  </div>
  <div v-else class="empty-state">
    <i class="bi bi-inbox"></i>
    <span>No events to display</span>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";
import { Update } from "@/types/update";

export default defineComponent({
  name: "UpdateComp",
  props: {
    events: {
      type: Array as PropType<Update[]>,
      required: true,
      default: () => []
    }
  },
  setup() {
    const hasLink = (event: Update): boolean =>
      event.href !== '#' && event.href !== '';

    const isExternalLink = (event: Update): boolean =>
      event.href.startsWith('http://') || event.href.startsWith('https://');

    return {
      hasLink,
      isExternalLink,
    };
  }
});
</script>

<style scoped>
.events-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.event-item {
  position: relative;
  display: block;
  padding: 0.875rem;
  background: #fafafa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
}

.event-item:hover:not(.event-disabled) {
  background: #fff;
  border-color: #e5e5e5;
}

.event-featured {
  background: #f5f9ff;
  border-color: #e3f2ff;
}

.event-disabled {
  cursor: default;
  opacity: 0.65;
}

.event-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.event-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.event-title {
  font-weight: 500;
  font-size: 0.875rem;
  color: #1d1d1f;
  line-height: 1.4;
  flex: 1;
}

.badge-new {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.5rem;
  background: #34c759;
  color: white;
  border-radius: 4px;
  font-size: 0.625rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  flex-shrink: 0;
}

.event-date {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: #86868b;
}

.event-date i {
  font-size: 0.75rem;
}

.external-icon {
  margin-left: auto;
  opacity: 0.5;
}

.event-featured .event-title {
  font-weight: 600;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #86868b;
  text-align: center;
}

.empty-state i {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
  opacity: 0.4;
}

.empty-state span {
  font-size: 0.875rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .event-item {
    padding: 0.75rem;
  }

  .badge-new {
    font-size: 0.5625rem;
    padding: 0.1rem 0.375rem;
  }
}
</style>

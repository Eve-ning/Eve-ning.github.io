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
          <i v-if="isExternalLink(event)" class="bi bi-box-arrow-up-right text-muted ms-2"></i>
        </div>
        <div class="event-date">
          <i class="bi bi-calendar3 me-1"></i>
          {{ event.date }}
        </div>
      </div>
      <span v-if="ix === 0" class="badge bg-success position-absolute top-0 end-0 m-2">New</span>
    </a>
  </div>
  <div v-else class="alert alert-light border text-center">
    <i class="bi bi-inbox text-muted fs-3 d-block mb-2"></i>
    <span class="text-muted">No events to display</span>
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
    const hasLink = (event: NewsEvent): boolean =>
      event.href !== '#' && event.href !== '';

    const isExternalLink = (event: NewsEvent): boolean =>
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
  gap: 0.75rem;
}

.event-item {
  position: relative;
  display: block;
  padding: 1rem;
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  transition: all 0.2s ease;
}

.event-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #0d6efd;
}

.event-featured {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-color: #0d6efd;
  border-width: 2px;
}

.event-disabled {
  cursor: default;
  opacity: 0.7;
}

.event-disabled:hover {
  transform: none;
  box-shadow: none;
  border-color: #e0e0e0;
}

.event-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.event-header {
  display: flex;
  align-items: center;
}

.event-title {
  font-weight: 500;
  color: #212529;
  line-height: 1.4;
}

.event-item:hover .event-title {
  color: #0d6efd;
}

.event-date {
  font-size: 0.875rem;
  color: #6c757d;
  display: flex;
  align-items: center;
}

.event-featured .event-title {
  font-weight: 600;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .event-item {
    padding: 0.875rem;
  }

  .event-title {
    font-size: 0.95rem;
  }

  .event-date {
    font-size: 0.8rem;
  }
}
</style>

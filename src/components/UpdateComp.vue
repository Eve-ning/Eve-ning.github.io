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
  gap: 0.625rem;
}

.event-item {
  position: relative;
  display: block;
  padding: 1rem;
  background: #fbfbfb;
  border-radius: 10px;
  text-decoration: none;
  color: inherit;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
}

.event-item:hover:not(.event-disabled) {
  background: #ffffff;
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  border-color: rgba(0, 0, 0, 0.08);
}

.event-featured {
  background: linear-gradient(135deg, #f0f7ff 0%, #f5f9ff 100%);
  border-color: rgba(0, 102, 204, 0.2);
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
  font-size: 0.9375rem;
  color: #1d1d1f;
  line-height: 1.4;
  letter-spacing: -0.01em;
  flex: 1;
}

.event-item:hover:not(.event-disabled) .event-title {
  color: #0066cc;
}

.badge-new {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.5rem;
  background: #34c759;
  color: white;
  border-radius: 6px;
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.event-date {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.8125rem;
  color: #86868b;
}

.event-date i {
  font-size: 0.75rem;
}

.external-icon {
  margin-left: auto;
  opacity: 0.6;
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
  font-size: 0.9375rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .event-item {
    padding: 0.875rem;
  }

  .event-title {
    font-size: 0.875rem;
  }

  .event-date {
    font-size: 0.75rem;
  }

  .badge-new {
    font-size: 0.625rem;
    padding: 0.1rem 0.4rem;
  }
}
</style>

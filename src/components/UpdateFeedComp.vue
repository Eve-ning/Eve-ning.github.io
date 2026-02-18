<template>
  <div class="updates-container">
    <EventItemComp
        :items="updates"
        key-prefix="update-"
        empty-message="No updates to display"
    >
      <template #meta="{ item }">
        <div class="update-date">
          <i class="bi bi-calendar3"></i>
          <span>{{ item.date }}</span>
          <i v-if="isExternalLink(item)" class="bi bi-arrow-up-right external-icon"></i>
        </div>
      </template>
    </EventItemComp>
  </div>
</template>

<script lang="ts">
import EventItemComp from "@/components/EventItemComp.vue";
import {defineComponent} from "vue";
import {UPDATES} from "@/data/updates";
import {EventItem} from "@/types/event";

export default defineComponent({
  name: "UpdateFeedComp",
  components: {EventItemComp},
  setup() {
    const isExternalLink = (item: EventItem): boolean =>
        item.link.startsWith('http://') || item.link.startsWith('https://');

    return {
      updates: UPDATES,
      isExternalLink,
    };
  },
});
</script>

<style scoped>
.updates-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

/* Scrollbar styling */
.updates-container::-webkit-scrollbar {
  width: 6px;
}

.updates-container::-webkit-scrollbar-track {
  background: transparent;
}

.updates-container::-webkit-scrollbar-thumb {
  background: #d2d2d7;
  border-radius: 10px;
}

/* Category-specific icon colors */
:deep(.update-general .card-icon) {
  background: #e3f2fd;
  color: #1976d2;
  border-color: transparent;
}

:deep(.update-vsrg .card-icon) {
  background: #f3e5f5;
  color: #7b1fa2;
  border-color: transparent;
}

:deep(.update-project .card-icon) {
  background: #e8f5e9;
  color: #388e3c;
  border-color: transparent;
}

:deep(.update-achievement .card-icon) {
  background: #fff3e0;
  color: #f57c00;
  border-color: transparent;
}

.update-date {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: #86868b;
  font-weight: 400;
}

.update-date i {
  font-size: 0.75rem;
}

.external-icon {
  margin-left: auto;
  opacity: 0.5;
}
</style>

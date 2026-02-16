<template>
  <div class="events-container">
    <section v-if="standardEvents.length > 0">
      <h5>
        <i class="bi bi-calendar-event"></i>
        General Updates
      </h5>
      <UpdateComp :events="standardEvents" />
    </section>

    <section v-if="vsrgEvents.length > 0">
      <h5>
        <i class="bi bi-controller"></i>
        VSRG / osu!mania
      </h5>
      <UpdateComp :events="vsrgEvents" />
    </section>
  </div>
</template>

<script lang="ts">
import UpdateComp from "@/components/UpdateComp.vue";
import { defineComponent } from "vue";
import { STANDARD_UPDATES, VSRG_UPDATES } from "@/data/updates";

export default defineComponent({
  name: "UpdateFeedComp",
  components: { UpdateComp },
  setup() {
    return {
      standardEvents: STANDARD_UPDATES,
      vsrgEvents: VSRG_UPDATES,
    }; 
  },
});
</script>

<style scoped>
.events-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

.events-container section:not(:last-child) {
  margin-bottom: 1.75rem;
  padding-bottom: 1.75rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.events-container h5 {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #86868b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.events-container h5 i {
  font-size: 0.875rem;
  color: #86868b;
}

/* Scrollbar styling */
.events-container::-webkit-scrollbar {
  width: 6px;
}

.events-container::-webkit-scrollbar-track {
  background: transparent;
}

.events-container::-webkit-scrollbar-thumb {
  background: #d2d2d7;
  border-radius: 10px;
  transition: background 0.2s ease;
}

.events-container::-webkit-scrollbar-thumb:hover {
  background: #a1a1a6;
}
</style>

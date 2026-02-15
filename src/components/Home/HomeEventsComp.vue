<template>
  <div class="events-container">
    <section v-if="standardEvents.length > 0" class="mb-4">
      <div class="d-flex align-items-center mb-3">
        <i class="bi bi-calendar-event text-primary me-2"></i>
        <h5 class="mb-0 fw-semibold">General Updates</h5>
      </div>
      <HomeEventComp :events="standardEvents" />
    </section>

    <section v-if="vsrgEvents.length > 0">
      <div class="d-flex align-items-center mb-3">
        <i class="bi bi-controller text-primary me-2"></i>
        <h5 class="mb-0 fw-semibold">VSRG / osu!mania</h5>
      </div>
      <HomeEventComp :events="vsrgEvents" />
    </section>
  </div>
</template>

<script lang="ts">
import HomeEventComp from "@/components/Home/HomeEventComp.vue";
import { defineComponent } from "vue";
import { STANDARD_EVENTS, VSRG_EVENTS } from "@/store/events";

export default defineComponent({
  name: "HomeEventsComp",
  components: { HomeEventComp },
  setup() {
    return {
      standardEvents: STANDARD_EVENTS,
      vsrgEvents: VSRG_EVENTS,
    };
  },
});
</script>

<style scoped>
.events-container {
  max-height: 600px;
  overflow-y: auto;
  padding-right: 8px;
}

.events-container::-webkit-scrollbar {
  width: 8px;
}

.events-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.events-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

.events-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>

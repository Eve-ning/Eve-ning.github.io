<template>
  <div>
    <section>
      <HomeEventComp :events="standardEvents" />
    </section>

    <section class="py-3">
      <h2>VSRG</h2>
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

<style scoped></style>

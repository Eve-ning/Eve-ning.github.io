<template>
  <div class="container-fluid">
    <div class="d-flex flex-wrap justify-content-between">
      <div class="text-center" v-for="ix in patterns.length" :key="ix">
        <VSRGPatternCanvasComp
          :ix="ix"
          class="m-auto border shadow-sm p-3 m-auto"
          :pattern="patterns[ix - 1]"
          :width="200"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import VSRGPatternCanvasComp from "@/components/RhythmGames/Pattern/VSRGPatternCanvasComp.vue";
import rgStore from "@/store/vsrgs";
import { defineComponent } from "vue";

export default defineComponent({
  name: "VSRGContentComp",
  components: { VSRGPatternCanvasComp },
  computed: {
    patterns() {
      return rgStore.state.patterns;
    },
  },
});
</script>

<style scoped></style>

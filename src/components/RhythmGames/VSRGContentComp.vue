<template>
  <div class="container-fluid">
    <div class="d-flex flex-wrap justify-content-between">
      <div v-for="ix in patterns.length" :key="ix" class="text-center">
        <VSRGPatternCanvasComp
            :ix="ix"
            :pattern="patterns[ix - 1]"
            :width="200"
            class="m-auto border shadow-sm p-3 m-auto"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import VSRGPatternCanvasComp from "@/components/RhythmGames/Pattern/VSRGPatternCanvasComp.vue";
import patternStore from "@/store/vsrgs";
import {defineComponent} from "vue";

export default defineComponent({
  name: "VSRGContentComp",
  components: {VSRGPatternCanvasComp},
  computed: {
    patterns() {
      return patternStore.state.content;
    },
  },
});
</script>

<style scoped></style>

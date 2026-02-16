<template>
  <div class="updates-container">
    <UpdateComp :updates="updates"/>
  </div>
</template>

<script lang="ts">
import UpdateComp from "@/components/UpdateComp.vue";
import {defineComponent} from "vue";
import {UPDATES} from "@/data/updates";

export default defineComponent({
  name: "UpdateFeedComp",
  components: {UpdateComp},
  setup() {
    return {
      updates: UPDATES,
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
</style>

<template>
  <div>
    <h1 class="text-center">{{getBlogTitle()}}</h1>
    <SeparatorComp/>
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import SeparatorComp from "@/components/Common/SeparatorComp.vue";

export default defineComponent({
  name: "BlogContentComp",
  components: {SeparatorComp},
  methods: {
    getBlogTitle(): string {
      return this.$route.meta.title as string;
    }
  }
});
</script>

<style scoped>

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

</style>

<template>
  <div>
    <BaseImageComp title="Rhythm Game Shenanigans" />

    <div class="container">
      <h1>Hello! This is still under construction</h1>
      <p class="text-secondary">Please check back later :D</p>
      <p class="text-secondary">Or check out these cool patterns!</p>
    </div>
    <div class="container-fluid">
      <div class="row py-4">
        <div class="col-lg-1 col-12 border p-5">
          <VSRGNavComp />
        </div>
        <div class="col-lg-10 col-12 border p-5">
          <VSRGContentComp />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import BaseImageComp from "@/components/BaseImageComp.vue";
import VSRGContentComp from "@/components/RhythmGames/VSRGContentComp.vue";
import VSRGNavComp from "@/components/RhythmGames/VSRGNavComp.vue";
export default {
  name: "VSRGs",
  components: { VSRGNavComp, VSRGContentComp, BaseImageComp },
};
</script>

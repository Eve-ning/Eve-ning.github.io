<template>
  <div>
    <BaseImage title="Rhythm Game Shenanigans" />

    <div class="container">
      <h1>Hello! This is still under construction</h1>
      <p class="text-secondary">Please check back later :D</p>
      <p class="text-secondary">Or check out these cool patterns!</p>
    </div>
    <div class="container-fluid">
      <div class="row py-4">
        <div class="col-lg-1 col-12 border p-5">
          <VSRGNav />
        </div>
        <div class="col-lg-10 col-12 border p-5">
          <VSRGContent />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import BaseImage from "@/components/BaseImage";
import VSRGContent from "@/components/RhythmGames/VSRGContent";
import VSRGNav from "@/components/RhythmGames/VSRGNav";
export default {
  name: "VSRGs",
  components: { VSRGNav, VSRGContent, BaseImage },
};
</script>

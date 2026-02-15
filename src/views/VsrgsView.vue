<template>
  <div>
    <HeroImageComp title="Rhythm Game Shenanigans"/>
    <div class="container-fluid">
      <div class="row py-4">
        <div class="col-lg-1 col-12 border p-5">
          <VSRGNavComp/>
        </div>
        <div class="col-lg-10 col-12 border p-5">
          <VSRGContentComp/>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import HeroImageComp from "@/components/HeroImageComp.vue";
import VSRGContentComp from "@/components/RhythmGames/VSRGContentComp.vue";
import VSRGNavComp from "@/components/RhythmGames/VSRGNavComp.vue";

export default {
  name: "VSRGs",
  components: {VSRGNavComp, VSRGContentComp, HeroImageComp},
};
</script>

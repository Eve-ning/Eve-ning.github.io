<template>
  <div>
    <HeroImageComp title="Rhythm Game Shenanigans"/>
    <VSRGContentComp/>
  </div>
</template>
<script>
import HeroImageComp from "@/components/HeroImageComp.vue";
import VSRGContentComp from "@/components/RhythmGames/VSRGContentComp.vue";

export default {
  name: "VSRGs",
  components: {VSRGContentComp, HeroImageComp},
};
</script>

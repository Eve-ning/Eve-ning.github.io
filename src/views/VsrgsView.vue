<template>
  <div>
    <HeroTextComp
        :taglines="['Exploring patterns and techniques in Vertical Scrolling Rhythm Games.']"
        title="Rhythm Game Shenanigans"
    />
    <VSRGContentComp/>
  </div>
</template>
<script>
import HeroTextComp from "@/components/HeroTextComp.vue";
import VSRGContentComp from "@/components/RhythmGames/VSRGContentComp.vue";

export default {
  name: "VSRGs",
  components: {VSRGContentComp, HeroTextComp},
};
</script>

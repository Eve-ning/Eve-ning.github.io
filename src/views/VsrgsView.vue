<template>
  <div>
    <HeroTextComp
        :taglines="['Simple pattern designs for VSRGs']"
        title="VSRG Pattern Gallery"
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

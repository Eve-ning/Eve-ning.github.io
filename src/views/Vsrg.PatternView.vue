<template>
  <div>
    <HeroTextComp
        :taglines="['Simple pattern designs for VSRGs']"
        title="VSRG Pattern Gallery"
    />
    <VsrgPatternComp/>
  </div>
</template>
<script setup lang="ts">
import HeroTextComp from "@/components/HeroTextComp.vue";
import VsrgPatternComp from "@/components/Vsrg.PatternComp.vue";
</script>

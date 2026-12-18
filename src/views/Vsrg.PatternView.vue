<template>
  <div>
    <HeroTextComp
        :taglines="['Simple pattern designs for VSRGs']"
        title="VSRG Pattern Gallery"
    />
    <VsrgPatternComp/>
  </div>
</template>
<script lang="ts" setup>
import HeroTextComp from "@/components/HeroTextComp.vue";
import VsrgPatternComp from "@/features/vsrg/Vsrg.PatternComp.vue";
</script>

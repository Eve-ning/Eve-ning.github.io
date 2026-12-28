<template>
  <div>
    <HeroTextComp
        :taglines="['Off the top of my head.']"
        title="VSRG Pattern Gallery"
    />
    <VsrgPatternComp/>
  </div>
</template>
<script lang="ts" setup>
import HeroTextComp from "@/components/HeroTextComp.vue";
import VsrgPatternComp from "@/features/vsrg/Vsrg.PatternComp.vue";
</script>

<template>
  <div>
    <HeroTextComp
        eyebrow="VSRG / PATTERN INDEX"
        :taglines="['Simple pattern designs for VSRGs']"
        section="vsrg"
        title="VSRG Pattern Gallery"
    />
    <VsrgPatternComp/>
  </div>
</template>
<script lang="ts" setup>
import HeroTextComp from "@/components/HeroTextComp.vue";
import VsrgPatternComp from "@/components/Vsrg.PatternComp.vue";
</script>

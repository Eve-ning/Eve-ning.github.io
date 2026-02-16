<template>
  <div>
    <HeroImageComp title="Projects"/>
    <ProjectsContentComp/>
  </div>
</template>

<script>
import HeroImageComp from "@/components/HeroImageComp";
import ProjectsContentComp from "@/components/Projects/ProjectsContentComp";

export default {
  components: {ProjectsContentComp, HeroImageComp},
};
</script>

<style scoped>
/* Ensures consistent theming across the app */
</style>


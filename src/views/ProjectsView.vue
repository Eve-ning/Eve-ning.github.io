<template>
  <div>
    <HeroTextComp
      title="Projects"
      :taglines="['A showcase of my work in software development and creative projects.']"
    />
    <ProjectsContentComp/>
  </div>
</template>

<script>
import HeroTextComp from "@/components/HeroTextComp.vue";
import ProjectsContentComp from "@/components/Projects/ProjectsContentComp";

export default {
  components: {HeroTextComp, ProjectsContentComp},
};
</script>

<style scoped>
/* Ensures consistent theming across the app */
</style>


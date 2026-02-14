<template>
  <div>
    <BaseImageComp title="Projects" />
    <ProjectsContentComp />
  </div>
</template>
<script>
import BaseImageComp from "@/components/BaseImageComp";
import ProjectsContentComp from "@/components/Projects/ProjectsContentComp";
export default {
  components: { ProjectsContentComp, BaseImageComp },
};
</script>

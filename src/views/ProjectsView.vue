<template>
  <div>
    <HeroTextComp
        :taglines="['A showcase of my work in software development and creative projects.']"
        title="Projects"
    />
    <div class="projects-container">
      <!-- Content Grid -->
      <div class="row g-4">
        <div class="col-12 col-lg-8">
          <EventFeedComp :items="majorProjectsEvents" title="Major Projects" icon="bi-briefcase"
                         key-prefix="major-project-"/>
        </div>
        <div class="col-12 col-lg-4">
          <EventFeedComp :items="minorProjectsEvents" title="Other Projects" icon="bi-code-slash"
                         key-prefix="minor-project-"/>
        </div>
      </div>
    </div>
  </div>

</template>

<script>
import HeroTextComp from "@/components/HeroTextComp.vue";
import {MAJOR_PROJECTS, MINOR_PROJECTS} from "@/data/projects";
import {defineComponent} from "vue";
import EventFeedComp from "@/components/EventFeedComp.vue";

export default defineComponent({
  name: "ProjectsContentComp",
  components: {EventFeedComp, HeroTextComp},
  setup() {
    return {
      majorProjectsEvents: MAJOR_PROJECTS,
      minorProjectsEvents: MINOR_PROJECTS,
    };
  },
});
</script>

<style scoped>
.projects-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}
</style>


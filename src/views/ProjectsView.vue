<template>
  <div>
    <HeroTextComp
        :taglines="['A showcase of my work in software development and creative projects.']"
        title="Projects"
    />
    <div class="projects-container">
      <!-- Major Projects Section -->
      <section class="major-projects-section">
        <h1 class="section-heading">Major Projects</h1>
        <EventItemComp
            :items="majorProjectsEvents"
            key-prefix="major-project-"
            item-class="major-project-item"
        />
      </section>

      <!-- Other Projects Section -->
      <section class="minor-projects-section">
        <h2 class="section-heading">Other Projects</h2>
        <EventItemComp
            :items="minorProjectsEvents"
            key-prefix="minor-project-"
            item-class="minor-project-item"
        />
      </section>
    </div>
  </div>

</template>

<script>
import HeroTextComp from "@/components/HeroTextComp.vue";
import EventItemComp from "@/components/EventItemComp.vue";
import {MAJOR_PROJECTS, MINOR_PROJECTS} from "@/data/projects";
import {defineComponent} from "vue";

export default defineComponent({
  name: "ProjectsContentComp",
  components: {EventItemComp, HeroTextComp},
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


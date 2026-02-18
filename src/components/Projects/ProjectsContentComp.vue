<template>
  <div class="projects-container">
    <!-- Major Projects Section -->
    <section class="major-projects-section">
      <h1 class="section-heading">Major Projects</h1>
      <EventItemComp
          :items="majorProjectsEvents"
          key-prefix="major-project-"
          item-class="major-project-item"
      >
        <template #meta="{ item }">
          <span class="project-link-text">
            {{ item.linkText }}
            <i class="bi bi-arrow-right"></i>
          </span>
        </template>
      </EventItemComp>
    </section>

    <!-- Other Projects Section -->
    <section class="minor-projects-section">
      <h2 class="section-heading">Other Projects</h2>
      <EventItemComp
          :items="minorProjectsEvents"
          key-prefix="minor-project-"
          item-class="minor-project-item"
      >
        <template #meta="{ item }">
          <span class="project-link-text">
            {{ item.linkText }}
            <i class="bi bi-arrow-right"></i>
          </span>
        </template>
      </EventItemComp>
    </section>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import EventItemComp from "@/components/EventItemComp.vue";
import {MAJOR_PROJECTS_EVENTS, MINOR_PROJECTS_EVENTS} from "@/data/projects";

export default defineComponent({
  name: "ProjectsContentComp",
  components: {EventItemComp},
  setup() {
    return {
      majorProjectsEvents: MAJOR_PROJECTS_EVENTS,
      minorProjectsEvents: MINOR_PROJECTS_EVENTS,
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

/* Section Headings */
.section-heading {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

/* Major Projects */
.major-projects-section {
  margin-bottom: 4rem;
}

/* Minor Projects */
.minor-projects-section {
  margin-bottom: 3rem;
}

.minor-projects-section .section-heading {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
}

/* Custom styling for project items */
.project-link-text {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}

/* Make major project items larger and more prominent */
:deep(.major-project-item) {
  padding: 1.5rem;
}

:deep(.major-project-item .card-title) {
  font-size: 1.125rem;
  font-weight: 700;
}

:deep(.major-project-item .card-description) {
  font-size: 0.9375rem;
  margin: 0.5rem 0;
}

:deep(.major-project-item .card-icon) {
  width: 48px;
  height: 48px;
  font-size: 1.5rem;
}

/* Minor project items styling */
:deep(.minor-project-item .card-icon) {
  width: 36px;
  height: 36px;
}
</style>

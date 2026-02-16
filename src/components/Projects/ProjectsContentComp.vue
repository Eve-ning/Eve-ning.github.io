<template>
  <div class="projects-container">
    <!-- Major Projects Section -->
    <section class="major-projects-section">
      <h1 class="section-heading">Major Projects</h1>

      <div class="projects-grid">
        <div
            v-for="(proj, index) in major"
            :key="proj.link"
            class="project-card major-project"
        >
          <a
              :href="proj.link"
              class="project-link"
              target="_blank"
              rel="noopener noreferrer"
          >
            <div class="project-header">
              <h3 class="project-title" v-html="proj.title"></h3>
              <span v-if="index < 2" class="badge-featured">Featured</span>
            </div>
            <div class="project-body" v-html="proj.body"></div>
            <div
                v-if="proj.footer"
                class="project-footer"
                v-html="proj.footer"
            ></div>
          </a>
        </div>
      </div>
    </section>

    <!-- Other Projects Section -->
    <section class="minor-projects-section">
      <h2 class="section-heading">Other Projects</h2>

      <div class="minor-projects-grid">
        <a
            v-for="proj of minor"
            :key="proj.link"
            :href="proj.link"
            class="minor-project-card"
            target="_blank"
            rel="noopener noreferrer"
        >
          <div class="minor-project-icon">
            <i class="bi bi-folder2-open"></i>
          </div>
          <div class="minor-project-body" v-html="proj.body"></div>
          <div class="minor-project-arrow">
            <i class="bi bi-arrow-right"></i>
          </div>
        </a>
      </div>
    </section>
  </div>
</template>

<script>
import {defineComponent} from "vue";
import {MAJOR_PROJECTS, MINOR_PROJECTS} from "@/data/projects";

export default defineComponent({
  name: "ProjectsContentComp",
  computed: {
    major() {
      return MAJOR_PROJECTS;
    },
    minor() {
      return MINOR_PROJECTS;
    },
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

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr));
  gap: 2rem;
}

.project-card {
  background: #fff;
  border-radius: 12px;
  border: 1px solid #e5e5e5;
}

.project-card:hover {
  border-color: #0066cc;
}

.project-link {
  display: block;
  padding: 2rem;
  text-decoration: none;
  color: inherit;
}

.project-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #0066cc;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
  letter-spacing: -0.01em;
  line-height: 1.3;
}

.badge-featured {
  padding: 0.25rem 0.75rem;
  background: #34c759;
  color: white;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  flex-shrink: 0;
}

.project-body {
  font-size: 1rem;
  line-height: 1.6;
  color: #6e6e73;
  margin-bottom: 1rem;
}

.project-body :deep(p) {
  margin-bottom: 0.75rem;
}

.project-body :deep(p:last-child) {
  margin-bottom: 0;
}

.project-footer {
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid #e5e5e5;
  font-size: 0.875rem;
  color: #86868b;
  line-height: 1.5;
}

/* Minor Projects */
.minor-projects-section {
  margin-bottom: 3rem;
}

.minor-projects-section .section-heading {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
}

.minor-projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1rem;
}

.minor-project-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
  background: #fafafa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
}

.minor-project-card:hover {
  background: #fff;
  border-color: #e5e5e5;
}


.minor-project-body {
  flex: 1;
  font-size: 0.9375rem;
  font-weight: 500;
  color: #6e6e73;
  line-height: 1.4;
  min-width: 0;
}

.minor-project-body :deep(p) {
  margin: 0;
}

.minor-project-arrow {
  flex-shrink: 0;
  color: #86868b;
  font-size: 0.875rem;
}

</style>

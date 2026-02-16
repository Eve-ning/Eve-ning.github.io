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
  margin-bottom: 2.5rem;
  letter-spacing: -0.02em;
}

/* Major Projects */
.major-projects-section {
  margin-bottom: 5rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 500px), 1fr));
  gap: 2rem;
}

.project-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.project-card:hover {
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
  transform: translateY(-4px);
}

.project-link {
  display: block;
  padding: 2rem;
  text-decoration: none;
  color: inherit;
  height: 100%;
}

.project-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.25rem;
  padding-bottom: 1.25rem;
  border-bottom: 2px solid transparent;
  border-image: linear-gradient(90deg, #0066cc 0%, transparent 100%);
  border-image-slice: 1;
  border-left: 0;
  border-right: 0;
  border-top: 0;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
  letter-spacing: -0.01em;
  line-height: 1.3;
  transition: color 0.25s ease;
}

.project-card:hover .project-title {
  color: #0066cc;
}

.badge-featured {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.75rem;
  background: linear-gradient(135deg, #34c759 0%, #30d158 100%);
  color: white;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(52, 199, 89, 0.3);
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
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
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
  background: #fbfbfb;
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
}

.minor-project-card:hover {
  background: #ffffff;
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  border-color: rgba(0, 0, 0, 0.08);
}

.minor-project-icon {
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-radius: 8px;
  color: #0066cc;
  font-size: 1.125rem;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.minor-project-card:hover .minor-project-icon {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(0, 102, 204, 0.15);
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
  transition: all 0.25s ease;
}

.minor-project-card:hover .minor-project-arrow {
  color: #0066cc;
  transform: translateX(4px);
}

/* Responsive Design */
@media (max-width: 992px) {
  .projects-container {
    padding: 3rem 1.5rem;
  }

  .major-projects-section {
    margin-bottom: 4rem;
  }

  .section-heading {
    margin-bottom: 2rem;
  }
}

@media (max-width: 768px) {
  .projects-container {
    padding: 2rem 1rem;
  }

  .projects-grid {
    gap: 1.5rem;
  }

  .project-link {
    padding: 1.5rem;
  }

  .project-title {
    font-size: 1.25rem;
  }

  .project-body {
    font-size: 0.9375rem;
  }

  .minor-projects-grid {
    grid-template-columns: 1fr;
  }

  .minor-project-card {
    padding: 1rem;
  }
}
</style>

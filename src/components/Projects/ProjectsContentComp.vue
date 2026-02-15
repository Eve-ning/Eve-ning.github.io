<template>
  <div class="container py-5">
    <!-- Major Projects Section -->
    <div class="mb-5">
      <h1 class="display-5 fw-bold mb-4">Major Projects</h1>
    </div>

    <div class="row g-4 mb-5">
      <div
          v-for="(proj, index) in major"
          :key="proj.link"
          class="col-12 col-lg-6"
      >
        <div class="card h-100 shadow-sm hover-lift position-relative">
          <div class="card-body">
            <h3 class="card-title border-start border-primary border-4 ps-3 mb-3">
              <a
                  :href="proj.link"
                  class="text-dark text-decoration-none hover-primary"
                  target="_blank"
                  rel="noopener noreferrer"
              >
                <span v-html="proj.title"></span>
              </a>
            </h3>
            <div class="card-text text-secondary lh-lg" v-html="proj.body"></div>
            <div
                v-if="proj.footer"
                class="mt-3 pt-3 border-top text-muted small"
                v-html="proj.footer"
            ></div>
          </div>
          <span
              v-if="index < 2"
              class="badge bg-success position-absolute top-0 end-0 m-3"
          >
            Featured
          </span>
        </div>
      </div>
    </div>

    <hr class="my-5">

    <!-- Other Projects Section -->
    <div class="mb-4">
      <h2 class="display-6 fw-bold mb-4">Other Projects</h2>
    </div>

    <div class="row g-3 mb-5">
      <div
          v-for="proj of minor"
          :key="proj.link"
          class="col-12 col-md-6"
      >
        <a
            :href="proj.link"
            class="text-decoration-none"
            target="_blank"
            rel="noopener noreferrer"
        >
          <div class="card border hover-card p-3">
            <div class="d-flex align-items-start">
              <i class="bi bi-folder2-open text-primary me-3 fs-5"></i>
              <div class="flex-grow-1 text-secondary fw-medium" v-html="proj.body"></div>
              <i class="bi bi-arrow-right text-muted ms-2"></i>
            </div>
          </div>
        </a>
      </div>
    </div>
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
/* Hover effects for cards */
.hover-lift {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}

.hover-card {
  transition: all 0.2s ease;
}

.hover-card:hover {
  background-color: #f8f9fa;
  border-color: #0d6efd !important;
  transform: translateX(4px);
}

/* Link hover color change */
.hover-primary:hover {
  color: #0d6efd !important;
}

.hover-card:hover .bi-arrow-right {
  color: #0d6efd !important;
  transform: translateX(4px);
}

.bi-arrow-right {
  transition: all 0.2s ease;
}


</style>

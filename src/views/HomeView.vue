<template>
  <div>
    <div class="home-container">
      <!-- Hero/Intro Section -->
      <div class="hero-section">
        <h1 class="hero-greeting">o wo)n~</h1>
        <div class="hero-content">
          <div class="hero-intro">
            <p class="intro-name">I'm Evening</p>
          </div>
          <div class="hero-roles">
            <div class="role-item">
              <a class="role-icon" href="https://github.com/Eve-ning" target="_blank">
                <i class="bi bi-github"></i>
                <i class="bi bi-arrow-right p-1"></i>
              </a>
              <span>Full-Stack Software Engineer</span>
            </div>
            <div class="role-item">
              <a class="role-icon" href="https://osu.ppy.sh/users/2193881" target="_blank">
                <i class="bi bi-music-note-beamed"></i>
                <i class="bi bi-arrow-right p-1"></i>
              </a>
              <span>Decorated osu!mania mapper</span>
            </div>
            <div class="role-item">
              <a class="role-icon" href="https://www.pixiv.net/en/users/9885588" target="_blank">
                <i class="bi bi-palette-fill"></i>
                <i class="bi bi-arrow-right p-1"></i>
              </a>
              <span>2D/3D Artist</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="row g-4">
        <!-- Achievements -->
        <div class="col-12 col-lg-7">
          <EventFeedComp
              :items="achievements"
              icon="bi-trophy"
              key-prefix="achievement-"
              title="Achievements"
          />
        </div>

        <!-- Updates -->
        <div class="col-12 col-lg-5">
          <EventFeedComp
              :items="updates"
              icon="bi-info-circle"
              key-prefix="update-"
              title="Updates"
          />
        </div>

        <div class="col-12 col-lg-7">
          <EventFeedComp :items="majorProjectsEvents" title="Major Projects" icon="bi-briefcase"
                         key-prefix="major-project-"/>
        </div>
        <div class="col-12 col-lg-5">
          <EventFeedComp :items="minorProjectsEvents" title="Other Projects" icon="bi-code-slash"
                         key-prefix="minor-project-"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import EventFeedComp from "@/components/EventFeedComp.vue";
import {ACHIEVEMENTS} from "@/data/achievements";
import {UPDATES} from "@/data/updates";
import {MAJOR_PROJECTS, MINOR_PROJECTS} from "@/data/projects";

export default defineComponent({
  components: {
    EventFeedComp
  },
  setup() {
    return {
      achievements: ACHIEVEMENTS,
      updates: UPDATES,
      majorProjectsEvents: MAJOR_PROJECTS,
      minorProjectsEvents: MINOR_PROJECTS
    };
  },
});
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}

/* Hero Section */
.hero-section {
  text-align: center;
  margin-bottom: 4rem;
}

.hero-greeting {
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
}

.hero-content {
  display: flex;
  justify-content: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.intro-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
}

.hero-roles {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.role-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: #6e6e73;
}

.role-icon {
  display: flex;
  align-items: center;
  background: #f5f5f7;
  border-radius: 1rem;
  padding: 0.1rem 0.3rem;
  color: #1d1d1f;
  font-size: 0.875rem;
}

.role-icon:hover {
  background: #e8e8ed;
}

/* Responsive Design */

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    gap: 2rem;
  }

  .home-container {
    padding: 2rem 1rem;
  }
}
</style>

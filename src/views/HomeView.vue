<template>
  <div>
    <HeroImageComp title="Good Evening."/>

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
      <div class="content-grid">
        <!-- Achievements -->
        <section class="content-section achievements-section">
          <h2 class="section-title">
            <i class="bi bi-trophy"></i>
            Achievements
          </h2>
          <EventFeedComp
              :items="achievements"
              key-prefix="achievement-"
              empty-message="No achievements to display"
          />
        </section>

        <!-- Updates -->
        <section class="content-section update-section">
          <h2 class="section-title">
            <i class="bi bi-info-circle"></i>
            Updates
          </h2>
          <EventFeedComp
              :items="updates"
              key-prefix="update-"
              empty-message="No updates to display"
          />
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import HeroImageComp from "@/components/HeroImageComp.vue";
import EventFeedComp from "@/components/EventFeedComp.vue";
import {ACHIEVEMENTS} from "@/data/achievements";
import {UPDATES} from "@/data/updates";

export default defineComponent({
  components: {
    HeroImageComp,
    EventFeedComp,
  },
  setup() {
    return {
      achievements: ACHIEVEMENTS,
      updates: UPDATES,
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

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2rem;
  align-items: start;
}

.content-section {
  background: #fff;
  border-radius: 12px;
  padding: 1.75rem;
  border: 1px solid #e5e5e5;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1d1d1f;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.section-title i {
  font-size: 1.125rem;
  opacity: 0.6;
}

/* Responsive Design */
@media (max-width: 992px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .home-container {
    padding: 3rem 1.5rem;
  }

  .hero-section {
    margin-bottom: 3rem;
  }
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    gap: 2rem;
  }

  .home-container {
    padding: 2rem 1rem;
  }

  .content-section {
    padding: 1.5rem;
  }
}
</style>

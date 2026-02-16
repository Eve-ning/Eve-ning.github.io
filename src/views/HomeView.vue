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
              <a href="https://github.com/Eve-ning" target="_blank" class="role-icon">
                <i class="bi bi-github"></i>
              </a>
              <span>Full-Stack Software Engineer</span>
            </div>
            <div class="role-item">
              <a href="https://osu.ppy.sh/users/2193881" target="_blank" class="role-icon">
                <i class="bi bi-music-note-beamed"></i>
              </a>
              <span>Decorated osu!mania mapper</span>
            </div>
            <div class="role-item">
              <a href="https://www.pixiv.net/en/users/9885588" target="_blank" class="role-icon">
                <i class="bi bi-palette-fill"></i>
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
          <AchievementFeedComp/>
        </section>

        <!-- News -->
        <section class="content-section news-section">
          <h2 class="section-title">
            <i class="bi bi-newspaper"></i>
            News
          </h2>
          <UpdateFeedComp/>
        </section>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import HeroImageComp from "@/components/HeroImageComp.vue";
import AchievementFeedComp from "@/components/AchievementFeedComp.vue";
import UpdateFeedComp from "@/components/UpdateFeedComp.vue";

export default defineComponent({
  components: {
    HeroImageComp,
    UpdateFeedComp,
    AchievementFeedComp,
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
  margin-bottom: 5rem;
  padding-bottom: 3rem;
}

.hero-greeting {
  font-size: clamp(3rem, 8vw, 5rem);
  font-weight: 700;
  background: linear-gradient(135deg, #1d1d1f 0%, #86868b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 2.5rem;
  letter-spacing: -0.02em;
}

.hero-content {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  gap: 3rem;
  flex-wrap: wrap;
}

.hero-intro {
  display: flex;
  align-items: center;
}

.intro-name {
  font-size: 1.375rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
  letter-spacing: -0.01em;
}

.hero-roles {
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  align-items: flex-start;
}

.role-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #6e6e73;
  font-size: 1.125rem;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.role-item:hover {
  color: #1d1d1f;
  transform: translateX(4px);
}

.role-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: #f5f5f7;
  border-radius: 8px;
  color: #1d1d1f;
  text-decoration: none;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 1rem;
}

.role-icon:hover {
  background: #e8e8ed;
  transform: scale(1.1);
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.5rem;
  align-items: start;
}

.content-section {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  border-radius: 18px;
  padding: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.content-section:hover {
  border-color: rgba(0, 0, 0, 0.12);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
}

.section-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1d1d1f;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.625rem;
  letter-spacing: -0.01em;
}

.section-title i {
  font-size: 1.375rem;
  opacity: 0.7;
}

/* Responsive Design */
@media (max-width: 992px) {
  .content-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .home-container {
    padding: 3rem 1.5rem;
  }

  .hero-section {
    margin-bottom: 3rem;
    padding-bottom: 2rem;
  }
}

@media (max-width: 768px) {
  .hero-content {
    flex-direction: column;
    gap: 2rem;
    align-items: center;
  }

  .hero-roles {
    align-items: center;
  }

  .home-container {
    padding: 2rem 1rem;
  }

  .content-section {
    padding: 1.5rem;
  }
}
</style>

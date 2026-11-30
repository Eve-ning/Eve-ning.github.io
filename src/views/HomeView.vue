<template>
  <div class="home-page">
    <div class="container home-container">
      <HeroTextComp :taglines="['Projects, writing, and creative work']" title="Good Evening"/>
      <section aria-label="About me" class="home-intro">
        <p class="intro-label">About</p>
        <ul class="profile-list">
          <li v-for="profile in profiles" :key="profile.url">
            <a
                :aria-label="`Visit my ${profile.label} profile`"
                :href="profile.url"
                class="profile-link"
                rel="noopener noreferrer"
                target="_blank"
            >
              <i :class="`bi ${profile.icon}`" aria-hidden="true"></i>
              <span>{{ profile.label }}</span>
              <i aria-hidden="true" class="bi bi-arrow-up-right profile-arrow"></i>
            </a>
          </li>
        </ul>
      </section>

      <!-- Content Grid -->
      <div class="row g-4 home-feeds">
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
          <EventFeedComp :items="majorProjectsEvents" icon="bi-briefcase" key-prefix="major-project-"
                         title="Major Projects"/>
        </div>
        <div class="col-12 col-lg-5">
          <EventFeedComp :items="minorProjectsEvents" icon="bi-code-slash" key-prefix="minor-project-"
                         title="Other Projects"/>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import EventFeedComp from "@/components/EventFeedComp.vue";
import {ACHIEVEMENTS} from "@/data/achievements";
import {UPDATES} from "@/data/updates";
import {MAJOR_PROJECTS, MINOR_PROJECTS} from "@/data/projects";
import HeroTextComp from "@/components/HeroTextComp.vue";

const profiles = [
  {
    url: "https://github.com/Eve-ning",
    icon: "bi-github",
    label: "Full-Stack Software Engineer",
  },
  {
    url: "https://osu.ppy.sh/users/2193881",
    icon: "bi-music-note-beamed",
    label: "Decorated osu!mania mapper",
  },
  {
    url: "https://www.pixiv.net/en/users/9885588",
    icon: "bi-palette-fill",
    label: "2D/3D Artist",
  },
];

const achievements = ACHIEVEMENTS;
const updates = UPDATES;
const majorProjectsEvents = MAJOR_PROJECTS;
const minorProjectsEvents = MINOR_PROJECTS;
</script>

<style scoped>
.home-container {
  max-width: 1160px;
}

.home-page :deep(.hero-text) {
  margin-bottom: 1.5rem;
  padding-top: 3.25rem;
}

.home-page :deep(.hero-title) {
  margin-bottom: 0.75rem;
}

.home-page :deep(.hero-tagline) {
  font-style: normal;
}

.home-intro {
  margin: 0 auto 3.5rem;
  max-width: 820px;
  padding: 1.5rem;
  border: 1px solid var(--border-color);
  border-radius: 1rem;
  background: var(--bg-card);
  box-shadow: var(--shadow-card);
  text-align: center;
}

.intro-label {
  margin-bottom: 1rem;
  color: var(--text-secondary);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.profile-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 2.75rem;
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.profile-link:hover {
  transform: translateY(-2px);
  border-color: var(--color-primary);
  background: var(--bg-card);
  color: var(--color-primary);
}

.profile-link:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.profile-arrow {
  color: var(--text-secondary);
  font-size: 0.75rem;
}

.home-feeds {
  padding-bottom: 4rem;
}

@media (max-width: 575px) {
  .home-page :deep(.hero-text) {
    padding-top: 2.5rem;
  }

  .home-intro {
    margin-bottom: 2.5rem;
    padding: 1.25rem 1rem;
  }

  .profile-list {
    align-items: stretch;
    flex-direction: column;
  }

  .profile-link {
    justify-content: flex-start;
    width: 100%;
  }

  .home-feeds {
    padding-bottom: 2.5rem;
  }
}
</style>

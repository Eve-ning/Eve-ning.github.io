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

      <main class="home-content">
        <section aria-labelledby="timeline-heading" class="home-section timeline-section">
          <div class="section-heading">
            <h2 id="timeline-heading">Highlights</h2>
          </div>
          <EventItemComp :initial-limit="6" :items="timelineEvents" variant="timeline"/>
        </section>

        <section aria-labelledby="featured-projects-heading" class="home-section projects-section">
          <div class="section-heading">
            <h2 id="featured-projects-heading">Major Projects</h2>
          </div>
          <EventItemComp :initial-limit="4" :items="majorProjectsEvents" variant="feature"/>
        </section>

        <section aria-labelledby="other-projects-heading" class="home-section other-projects-section">
          <div class="section-heading">
            <h2 id="other-projects-heading">Other Projects</h2>
          </div>
          <EventItemComp :initial-limit="6" :items="minorProjectsEvents" variant="compact"/>
        </section>
      </main>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import EventItemComp from "@/components/EventItemComp.vue";
import {ACHIEVEMENTS, MAJOR_PROJECTS, MINOR_PROJECTS, UPDATES} from "@/data/homeFeed";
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

const timelineEvents = computed(() => [...ACHIEVEMENTS, ...UPDATES]
    .map((item, index) => ({item, index}))
    .sort((left, right) => {
      if (!left.item.date && !right.item.date) return left.index - right.index;
      if (!left.item.date) return 1;
      if (!right.item.date) return -1;
      return right.item.date.localeCompare(left.item.date) || left.index - right.index;
    })
    .map(({item}) => item));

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
  padding: 0 1rem;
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
  min-height: 2.5rem;
  padding: 0.4rem 0.25rem;
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.profile-link:hover {
  transform: translateY(-2px);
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

.home-content {
  max-width: 900px;
  margin: 0 auto;
  padding-bottom: 5rem;
}

.home-section + .home-section {
  margin-top: 3.5rem;
}

.section-heading {
  margin-bottom: 1.5rem;
}

.section-heading h2 {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0;
  color: var(--text-primary);
  font-size: clamp(1.65rem, 3vw, 2rem);
  font-weight: 650;
  letter-spacing: -0.035em;
}

.section-heading h2::before {
  background: transparent;
  color: var(--color-primary);
  content: "✦";
  font-size: 0.72em;
  transform-origin: center;
}

@media (prefers-reduced-motion: no-preference) {
  .section-heading h2::before {
    animation: heading-star-twinkle 7s ease-in-out infinite;
  }

  .home-section:nth-child(2) .section-heading h2::before {
    animation-delay: -2.3s;
  }

  .home-section:nth-child(3) .section-heading h2::before {
    animation-delay: -4.6s;
  }

  @keyframes heading-star-twinkle {
    0%, 100% {
      opacity: 0.68;
      transform: scale(0.94);
    }

    50% {
      opacity: 1;
      transform: scale(1.08);
    }
  }
}

@media (max-width: 575px) {
  .home-page :deep(.hero-text) {
    padding-top: 2.5rem;
  }

  .home-intro {
    margin-bottom: 2.5rem;
    padding: 0 0.5rem;
  }

  .profile-list {
    align-items: stretch;
    flex-direction: column;
  }

  .profile-link {
    justify-content: flex-start;
    width: 100%;
  }

  .home-content {
    padding-bottom: 3rem;
  }

  .home-section + .home-section {
    margin-top: 3.25rem;
  }
}
</style>

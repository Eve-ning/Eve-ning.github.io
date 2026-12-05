<template>
  <div class="home-page">
    <div aria-hidden="true" class="home-visuals">
      <svg
          class="home-visual home-visual-orbits"
          preserveAspectRatio="xMidYMin slice"
          viewBox="0 0 1200 1500"
      >
        <circle class="orbit-track orbit-track-outer" cx="1050" cy="285" r="420"/>
        <circle class="orbit-track orbit-track-inner" cx="1050" cy="285" r="310"/>
        <path class="orbit-line orbit-line-main" d="M-180 518 C 125 218 468 206 708 382 S 1090 636 1380 356"/>
        <path class="orbit-line orbit-line-secondary" d="M-160 1120 C 175 866 430 885 678 1055 S 1075 1310 1390 1045"/>
        <path class="calibration-line" d="M100 746 H1100 M728 118 V1382"/>
        <path class="calibration-ticks" d="M720 282 H736 M720 518 H736 M720 746 H736 M720 972 H736 M720 1208 H736"/>
        <g class="quiet-spark" transform="translate(728 382)">
          <path d="M0 -9 C0 -2 2 0 9 0 C2 0 0 2 0 9 C0 2 -2 0 -9 0 C-2 0 0 -2 0 -9 Z"/>
        </g>
      </svg>
    </div>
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
.home-page {
  position: relative;
  isolation: isolate;
  overflow: clip;
}

.home-visuals {
  position: absolute;
  z-index: -1;
  inset: 0 0 auto;
  height: 1400px;
  overflow: hidden;
  pointer-events: none;
}

.home-visual {
  position: absolute;
  top: 0;
  left: 50%;
  display: block;
  width: min(100%, 1440px);
  height: 1400px;
  transform: translateX(-50%);
}

.orbit-line {
  fill: none;
  stroke: var(--color-signature-deep);
  stroke-width: 0.8;
  vector-effect: non-scaling-stroke;
}

.orbit-track {
  fill: none;
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.16;
  stroke-width: 0.8;
  stroke-dasharray: 2 7;
  vector-effect: non-scaling-stroke;
}

.orbit-track-inner {
  stroke-opacity: 0.12;
  stroke-dasharray: 1 8;
}

.orbit-line-main {
  stroke-opacity: 0.19;
  stroke-dasharray: 3 8;
}

.orbit-line-secondary {
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.14;
  stroke-width: 0.7;
  stroke-dasharray: 2 10;
}

.calibration-line,
.calibration-ticks {
  fill: none;
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.1;
  stroke-width: 0.7;
  stroke-dasharray: 2 7;
  vector-effect: non-scaling-stroke;
}

.quiet-spark {
  stroke: var(--color-primary);
  stroke-opacity: 0.55;
  stroke-width: 0.8;
  vector-effect: non-scaling-stroke;
}

.home-container {
  position: relative;
  z-index: 1;
  max-width: 1160px;
}

.home-page :deep(.hero-text) {
  max-width: 900px;
  margin-bottom: 1.5rem;
  padding-top: 3.25rem;
  padding-right: 0;
  padding-left: 0;
}

.home-page :deep(.hero-title) {
  margin-bottom: 0.75rem;
}

.home-page :deep(.hero-tagline) {
  font-style: normal;
}

.home-intro {
  margin: 0 auto 3.5rem;
  max-width: 900px;
  text-align: left;
}

.intro-label {
  margin-bottom: 1rem;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 400;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.profile-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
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
  font-size: var(--type-body);
  font-weight: 400;
  text-decoration: none;
  transition: color 0.2s ease;
}

.profile-link:hover {
  color: var(--color-primary);
}

.profile-link:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.profile-arrow {
  color: var(--text-secondary);
  font-size: var(--type-caption);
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
  font-size: var(--type-section);
  font-weight: 400;
  letter-spacing: 0.02em;
}

.section-heading h2::before {
  background: transparent;
  color: var(--color-primary);
  content: "✧";
  font-size: 0.72em;
}

@media (prefers-reduced-motion: reduce) {
  .profile-link {
    transition: none;
  }
}

@media (max-width: 575px) {
  .home-visual {
    width: 120%;
  }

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

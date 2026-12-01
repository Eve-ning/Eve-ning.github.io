<template>
  <div class="home-page">
    <div aria-hidden="true" class="home-visuals">
      <svg
          class="home-visual home-visual-orbits"
          preserveAspectRatio="xMidYMin slice"
          viewBox="0 0 1200 1500"
      >
        <circle class="orbit-track orbit-track-outer" cx="600" cy="750" r="510"/>
        <circle class="orbit-track orbit-track-inner" cx="600" cy="750" r="385"/>
        <g class="orbit-satellites">
          <path class="orbit-sweep" d="M600 240 A510 510 0 0 1 1018 458"/>
          <path class="orbit-sweep orbit-sweep-secondary" d="M600 365 A385 385 0 0 0 285 586"/>
          <circle class="orbit-satellite" cx="1090" cy="750" r="7"/>
          <circle class="orbit-satellite orbit-satellite-secondary" cx="600" cy="365" r="5"/>
        </g>
        <path class="orbit-line orbit-line-main" d="M-170 310 C 135 18 510 40 704 254 S 1110 501 1380 178"/>
        <path class="orbit-line orbit-line-secondary" d="M-180 410 C 180 65 525 110 724 325 S 1120 600 1400 275"/>
        <path class="orbit-line orbit-line-main" d="M-200 970 C 90 730 440 760 635 960 S 1070 1250 1400 900"/>
        <path class="orbit-line orbit-line-secondary" d="M-180 1090 C 160 800 440 865 660 1050 S 1090 1360 1400 1030"/>
        <circle class="orbit-node orbit-node-a" cx="278" cy="157" r="6"/>
        <circle class="orbit-node orbit-node-b" cx="1003" cy="410" r="4"/>
        <circle class="orbit-node orbit-node-c" cx="350" cy="844" r="5"/>
        <circle class="orbit-node orbit-node-a" cx="914" cy="1171" r="6"/>
      </svg>

      <svg
          class="home-visual home-visual-constellation"
          preserveAspectRatio="xMidYMin slice"
          viewBox="0 0 1200 1500"
      >
        <path class="constellation-line" d="M180 550 246 494 305 539 375 454 438 476"/>
        <path class="constellation-line" d="M800 690 865 626 930 665 1003 582 1080 607"/>
        <path class="constellation-line" d="M135 1240 202 1180 266 1218 329 1137"/>
        <g class="constellation-stars">
          <circle cx="180" cy="550" r="3"/><circle cx="246" cy="494" r="2"/>
          <circle cx="305" cy="539" r="4"/><circle cx="375" cy="454" r="2"/>
          <circle cx="438" cy="476" r="3"/><circle cx="800" cy="690" r="2"/>
          <circle cx="865" cy="626" r="4"/><circle cx="930" cy="665" r="2"/>
          <circle cx="1003" cy="582" r="3"/><circle cx="1080" cy="607" r="2"/>
          <circle cx="135" cy="1240" r="2"/><circle cx="202" cy="1180" r="4"/>
          <circle cx="266" cy="1218" r="2"/><circle cx="329" cy="1137" r="3"/>
        </g>
        <path class="spark" d="M946 205v22m-11-11h22M208 900v16m-8-8h16M1015 1360v18m-9-9h18"/>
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
  height: 1500px;
  overflow: hidden;
  pointer-events: none;
}

.home-visual {
  position: absolute;
  top: 0;
  left: 50%;
  display: block;
  width: min(100%, 1440px);
  height: 1500px;
  transform: translateX(-50%);
}

.home-visual-orbits {
  animation: orbit-drift 32s ease-in-out infinite alternate;
}

.orbit-satellites {
  transform-box: view-box;
  transform-origin: center;
  animation: satellite-turn 48s linear infinite;
}

.home-visual-constellation {
  animation: constellation-float 22s ease-in-out infinite alternate;
}

.orbit-line {
  fill: none;
  stroke: var(--color-primary);
  stroke-width: 1.2;
  vector-effect: non-scaling-stroke;
}

.orbit-track {
  fill: none;
  stroke: var(--color-primary);
  stroke-opacity: 0.08;
  stroke-width: 1;
  stroke-dasharray: 1 8;
  vector-effect: non-scaling-stroke;
}

.orbit-track-inner {
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.09;
  stroke-dasharray: 2 12;
}

.orbit-sweep {
  fill: none;
  stroke: var(--color-primary);
  stroke-opacity: 0.55;
  stroke-width: 2;
  stroke-linecap: round;
  filter: drop-shadow(0 0 5px var(--color-primary));
  vector-effect: non-scaling-stroke;
}

.orbit-sweep-secondary {
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.4;
  stroke-width: 1.5;
}

.orbit-satellite {
  fill: var(--color-primary);
  filter: drop-shadow(0 0 6px var(--color-primary));
}

.orbit-satellite-secondary {
  fill: var(--color-signature-deep);
  filter: drop-shadow(0 0 5px var(--color-signature-deep));
}

.orbit-line-main {
  stroke-opacity: 0.2;
  stroke-dasharray: 2 9;
  animation: orbit-flow 34s linear infinite;
}

.orbit-line-secondary {
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.14;
  stroke-width: 1;
  stroke-dasharray: 1 12;
  animation: orbit-flow 46s linear infinite reverse;
}

.orbit-node {
  fill: var(--bg-page);
  stroke: var(--color-primary);
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

.orbit-node-a,
.orbit-node-c {
  transform-box: fill-box;
  transform-origin: center;
  animation: node-pulse 5s ease-in-out infinite alternate;
}

.orbit-node-b {
  stroke: var(--color-signature-deep);
  transform-box: fill-box;
  transform-origin: center;
  animation: node-pulse 7s ease-in-out -2s infinite alternate;
}

.constellation-line {
  fill: none;
  stroke: var(--color-signature-deep);
  stroke-opacity: 0.2;
  stroke-width: 1;
  stroke-dasharray: 1 7;
  vector-effect: non-scaling-stroke;
}

.constellation-stars {
  fill: var(--color-primary);
  fill-opacity: 0.5;
}

.spark {
  fill: none;
  stroke: var(--color-primary);
  stroke-opacity: 0.45;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
}

@keyframes orbit-flow {
  to {
    stroke-dashoffset: -220;
  }
}

@keyframes node-pulse {
  to {
    opacity: 0.35;
    transform: scale(1.35);
  }
}

@keyframes orbit-drift {
  to {
    transform: translateX(-50%) translateY(-18px) scale(1.015);
  }
}

@keyframes satellite-turn {
  to {
    transform: rotate(360deg);
  }
}

@keyframes constellation-float {
  to {
    transform: translateX(-50%) translateY(22px);
  }
}

@keyframes entrance {
  from {
    opacity: 0;
    transform: translateY(28px) scale(0.98);
    filter: blur(4px);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
    filter: blur(0);
  }
}

.home-container {
  position: relative;
  z-index: 1;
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

.profile-list li {
  animation: entrance 750ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.profile-list li:nth-child(1) {
  animation-delay: 450ms;
}

.profile-list li:nth-child(2) {
  animation-delay: 600ms;
}

.profile-list li:nth-child(3) {
  animation-delay: 750ms;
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

.home-intro {
  animation: entrance 850ms 250ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.home-section {
  animation: entrance 900ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.home-section:nth-child(1) {
  animation-delay: 500ms;
}

.home-section:nth-child(2) {
  animation-delay: 750ms;
}

.home-section:nth-child(3) {
  animation-delay: 1000ms;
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

.home-section :deep(.card-item) {
  animation: entrance 700ms cubic-bezier(0.2, 0.75, 0.25, 1) both;
}

.home-section :deep(.card-item:nth-child(2)) {
  animation-delay: 80ms;
}

.home-section :deep(.card-item:nth-child(3)) {
  animation-delay: 160ms;
}

.home-section :deep(.card-item:nth-child(4)) {
  animation-delay: 240ms;
}

.home-section :deep(.card-item:nth-child(5)) {
  animation-delay: 320ms;
}

.home-section :deep(.card-item:nth-child(6)) {
  animation-delay: 400ms;
}

.home-section :deep(.card-item:nth-child(7)) {
  animation-delay: 480ms;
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

@media (prefers-reduced-motion: reduce) {
  .home-visual-orbits,
  .orbit-satellites,
  .home-visual-constellation,
  .orbit-line-main,
  .orbit-line-secondary,
  .orbit-node-a,
  .orbit-node-b,
  .orbit-node-c,
  .home-intro,
  .profile-list li,
  .home-section,
  .home-section :deep(.card-item),
  .section-heading h2::before {
    animation: none;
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

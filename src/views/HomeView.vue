<template>
  <div class="home-page">
    <HeroTextComp eyebrow="PORTFOLIO / INDEX" :taglines="['Building software systems and developer tools for complex technical work']" title="Good Evening">
      <template #aside>
        <p class="profile-label">Profile index</p>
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
      </template>
    </HeroTextComp>

    <main class="home-content">
      <section aria-labelledby="timeline-heading" class="home-section timeline-section">
        <div class="section-heading">
          <h2 id="timeline-heading">Highlights</h2>
        </div>
        <EventItemComp :initial-limit="3" :items="timelineEvents" variant="timeline"/>
      </section>

      <section aria-labelledby="projects-heading" class="home-section projects-section">
        <div class="section-heading">
          <h2 id="projects-heading">Projects</h2>
        </div>
        <ProjectTimelineComp :major-projects="MAJOR_PROJECTS"/>
      </section>

      <section aria-labelledby="other-projects-heading" class="home-section other-projects-section">
        <div class="section-heading">
          <h2 id="other-projects-heading">Other projects</h2>
        </div>
        <ul class="other-project-list">
          <li v-for="group in supportingProjectGroups" :key="group[0].id">
            <template v-for="(project, index) in group" :key="project.id">
              <span v-if="index > 0" aria-hidden="true" class="project-link-separator">·</span>
              <a
                  v-if="project.link"
                  :href="project.link"
                  rel="noopener noreferrer"
                  target="_blank"
              >
                {{ project.title }}
                <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
              <span v-else>{{ project.title }}</span>
            </template>
          </li>
        </ul>
      </section>

    </main>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import EventItemComp from "@/components/EventItemComp.vue";
import ProjectTimelineComp from "@/components/ProjectTimelineComp.vue";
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

const supportingProjectIds = [
  ["glcm-cupy"],
  ["vsrg-tools", "vsrg-tools-ui"],
  ["vsrg"],
  ["numpy-as-strided-guide"],
  ["osu-parse", "osu-algorithms"],
  ["mlweek-d1"],
];

const supportingProjectGroups = computed(() => supportingProjectIds.map(group => group.map(id => {
  const project = MINOR_PROJECTS.find(item => item.id === id);
  if (!project) throw new Error(`Missing supporting project "${id}".`);
  return project;
})));

</script>

<style scoped>
.home-page {
  position: relative;
  isolation: isolate;
  overflow: clip;
}

.profile-label {
  margin: 0 0 0.75rem;
  color: var(--color-primary);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.profile-label::before {
  display: inline-block;
  width: 1rem;
  height: 1px;
  margin: 0 0.6rem 0.2rem 0;
  background: var(--color-accent);
  content: "";
}

.profile-list {
  display: grid;
  gap: 0.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-link {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 2.5rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 68%, transparent);
  color: var(--text-primary);
  font-size: var(--type-body);
  font-weight: 400;
  text-decoration: none;
  transition: color 0.2s ease;
}

.profile-link > i:first-child {
  color: var(--color-primary);
}

.profile-list li:last-child .profile-link {
  border-bottom: 0;
}

.profile-link:hover {
  color: var(--color-primary);
}

.profile-link:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.profile-arrow {
  color: var(--text-secondary);
  font-size: var(--type-caption);
}

.home-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: clamp(2.5rem, 5vw, 4rem);
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem clamp(1rem, 3vw, 2rem) 5rem;
}

.home-section {
  min-width: 0;
}

.section-heading {
  display: flex;
  align-items: baseline;
  margin-bottom: 1.25rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid color-mix(in srgb, var(--color-accent) 24%, var(--border-color));
}

.section-heading h2 {
  margin: 0;
  color: var(--text-primary);
  font-size: var(--type-section);
  font-weight: 400;
  letter-spacing: 0.02em;
}

.other-project-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem 2rem;
  margin: 0;
  padding-left: 1.25rem;
}

.other-project-list li::marker {
  color: var(--color-accent);
}

.other-project-list a,
.other-project-list span {
  color: var(--text-secondary);
  font-size: var(--type-body);
  line-height: 1.45;
  text-decoration: none;
}

.other-project-list a:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 0.2em;
}

.other-project-list a:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.other-project-list i {
  color: var(--text-secondary);
  font-size: var(--type-caption);
}

.project-link-separator {
  margin: 0 0.4rem;
  color: var(--color-accent);
}

@media (prefers-reduced-motion: reduce) {
  .profile-link {
    transition: none;
  }
}

@media (max-width: 575px) {
  .home-content {
    padding-bottom: 3rem;
  }

  .other-project-list {
    grid-template-columns: minmax(0, 1fr);
  }

}
</style>

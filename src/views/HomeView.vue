<template>
  <div class="home-page">
    <HeroTextComp
        eyebrow="Portfolio / Index"
        section="home"
        title="Good Evening."
        title-id="home-title"
        :display="true"
        :taglines="['Creating for people.']"
    >
      <template #aside>
        <aside aria-label="Profile index" class="profile-index">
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
                <i :class="`bi ${profile.icon}`" aria-hidden="true" class="profile-platform-icon"></i>
                <span>{{ profile.label }}</span>
                <i aria-hidden="true" class="bi bi-arrow-up-right profile-external-icon"></i>
              </a>
            </li>
          </ul>
        </aside>
      </template>
    </HeroTextComp>

    <div class="home-content editorial-container">
      <EditorialSection
          description="Stints."
          index="01 / Career"
          section-id="career"
          title="Career"
          :divided="true"
          class="career-section"
      >
        <CareerTimelineComp :experiences="CAREER"/>
      </EditorialSection>

      <EditorialSection
          description="Milestones and updates."
          index="02 / Selected moments"
          section-id="highlights"
          title="Highlights"
          :divided="true"
          class="timeline-section"
      >
        <EventItemComp :initial-limit="3" :items="timelineEvents" variant="timeline"/>
      </EditorialSection>

      <EditorialSection
          description="Tools, systems, research, and experiments."
          index="03 / Selected work"
          section-id="projects"
          title="Projects"
          :divided="true"
          class="projects-section"
      >
        <template #ornament>
          <svg aria-hidden="true" class="section-orbit" fill="none" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="45" stroke="currentColor"/>
            <circle cx="60" cy="60" r="31" stroke="currentColor" stroke-dasharray="2 5"/>
            <path d="M15 60h90M60 15v90" stroke="currentColor" opacity=".5"/>
            <circle cx="60" cy="15" r="2" fill="currentColor"/>
          </svg>
        </template>
        <ProjectTimelineComp :major-projects="MAJOR_PROJECTS"/>
      </EditorialSection>

      <EditorialSection
          description="More tools, guides, and smaller works."
          index="04 / Supporting index"
          section-id="other-projects"
          title="Other projects"
      >
        <ul class="other-project-list">
          <li v-for="project in supportingProjects" :key="project.id">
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
          </li>
        </ul>
      </EditorialSection>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import CareerTimelineComp from "@/components/CareerTimelineComp.vue";
import EditorialSection from "@/components/EditorialSection.vue";
import EventItemComp from "@/components/EventItemComp.vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import ProjectTimelineComp from "@/components/ProjectTimelineComp.vue";
import {CAREER} from "@/data/career";
import {ACHIEVEMENTS, MAJOR_PROJECTS, MINOR_PROJECTS, UPDATES} from "@/data/homeFeed";

const profiles = [
  {
    url: "https://github.com/Eve-ning",
    icon: "bi-github",
    label: "GitHub",
  },
  {
    url: "https://www.pixiv.net/en/users/9885588",
    icon: "bi-brush",
    label: "pixiv",
  },
  {
    url: "https://osu.ppy.sh/users/2193881",
    icon: "bi-music-note-beamed",
    label: "osu!",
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

const supportingProjects = computed(() => supportingProjectIds.flatMap(group => group.map(id => {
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

.home-content { padding-bottom: 5rem; }

.profile-index {
  min-width: 0;
}

.profile-label {
  color: var(--hero-accent);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.profile-label { margin: 0 0 .8rem; }

.profile-list {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-link {
  display: inline-flex;
  align-items: baseline;
  gap: .45rem;
  color: var(--hero-muted);
  font-size: .82rem;
  text-decoration: none;
  transition: color .2s ease;
}

.profile-platform-icon {
  color: var(--hero-accent);
  font-size: .9em;
}

.profile-link:hover {
  color: var(--hero-foreground);
  text-decoration: underline;
  text-decoration-color: var(--hero-accent);
  text-underline-offset: .2em;
}

.profile-external-icon {
  color: var(--hero-accent);
  font-size: .68rem;
}

.profile-link:focus-visible {
  outline: 2px solid var(--hero-accent);
  outline-offset: 3px;
}

.timeline-section :deep(.card-list-timeline::before) {
  background: color-mix(in srgb, var(--color-accent) 58%, var(--border-color));
}

.timeline-section :deep(.card-item-timeline) { padding-bottom: 1.6rem; }

.timeline-section :deep(.card-item-timeline .card-icon) {
  border-color: var(--color-accent);
  background: var(--bg-page);
}

.timeline-section :deep(.card-title) {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.2;
}

.timeline-section :deep(.card-description) {
  max-width: 58rem;
  margin-top: .5rem;
  line-height: 1.65;
}

.timeline-section :deep(.card-date) {
  font-family: var(--font-mono);
  font-size: .65rem;
  letter-spacing: .1em;
}

.projects-section :deep(.timeline-item) {
  grid-template-columns: .75rem minmax(0, 1fr);
  gap: 1.15rem;
  padding-bottom: 1.9rem;
}

.projects-section :deep(.timeline-marker) {
  width: .72rem;
  height: .72rem;
  margin-top: .5rem;
  border-color: var(--color-accent);
  background: var(--bg-page);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 10%, transparent);
}

.projects-section :deep(.timeline-story) { padding: 0 0 1.45rem; }

.projects-section :deep(.story-copy h3) {
  font-family: var(--font-display);
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: .01em;
}

.projects-section :deep(.project-disciplines) {
  gap: .35rem;
  margin: .65rem 0 .6rem;
}

.projects-section :deep(.project-disciplines li) {
  padding: .12rem .5rem;
  border: 1px solid color-mix(in srgb, var(--color-accent) 48%, var(--border-color));
  border-radius: var(--radius-round);
  background: var(--bg-card);
  color: var(--color-primary);
  font-size: .67rem;
  font-weight: 500;
  letter-spacing: .03em;
}

.projects-section :deep(.project-disciplines li + li::before) { content: none; }

.projects-section :deep(.story-summary) {
  max-width: 58rem;
  margin-top: .35rem;
  line-height: 1.6;
}

.projects-section :deep(.story-languages),
.projects-section :deep(.technology-group) {
  font-size: .72rem;
  line-height: 1.6;
}

.projects-section :deep(.languages-label),
.projects-section :deep(.technology-label) {
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: .63rem;
  letter-spacing: .08em;
  text-transform: uppercase;
}

.projects-section :deep(.story-links) { margin-top: .65rem; }

.projects-section :deep(.story-links a),
.projects-section :deep(.story-links span) {
  padding: .2rem .5rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-round);
  background: var(--bg-card);
}

.section-orbit { display: block; }

.other-project-list {
  display: flex;
  flex-wrap: wrap;
  gap: .65rem 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.other-project-list li {
  display: flex;
  align-items: baseline;
  gap: .45rem;
}

.other-project-list li::before {
  color: var(--color-accent);
  font-size: .72rem;
  content: "✳";
}

.other-project-list a,
.other-project-list li > span {
  color: var(--text-secondary);
  font-size: .84rem;
  line-height: 1.55;
  text-decoration: none;
}

.other-project-list a:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: .2em;
}

.other-project-list a:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; }
.other-project-list a i { color: var(--color-accent); font-size: .68rem; }

@media (prefers-reduced-motion: reduce) {
  .profile-link { transition: none; }
}

@media (max-width: 575px) {
  .home-content { padding-bottom: 3rem; }
}
</style>

<template>
  <div class="home-page">
    <HeroTextComp
        eyebrow="Portfolio / Index"
        section="home"
        title="Good Evening"
        title-id="home-title"
        :display="true"
        :taglines="['Building software systems and developer tools for complex technical work.']"
    >
      <template #aside>
        <aside aria-label="Profile index" class="profile-index-panel">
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
        </aside>
      </template>
    </HeroTextComp>

    <nav aria-label="Home page sections" class="section-nav">
      <a href="#highlights">01 / Highlights</a>
      <a href="#projects">02 / Projects</a>
      <a href="#other-projects">03 / Other projects</a>
    </nav>

    <div class="home-content editorial-container">
      <EditorialSection
          description="Milestones and updates."
          index="01 / Selected moments"
          section-id="highlights"
          title="Highlights"
          :divided="true"
          class="timeline-section"
      >
        <EventItemComp :initial-limit="3" :items="timelineEvents" variant="timeline"/>
      </EditorialSection>

      <EditorialSection
          description="Tools, systems, research, and experiments."
          index="02 / Selected work"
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
          index="03 / Supporting index"
          section-id="other-projects"
          title="Other projects"
      >
        <ul class="other-project-list">
          <li v-for="(group, groupIndex) in supportingProjectGroups" :key="group[0].id">
            <span aria-hidden="true" class="project-group-index">{{ String(groupIndex + 1).padStart(2, "0") }}</span>
            <div class="project-group-links">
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
            </div>
          </li>
        </ul>
      </EditorialSection>
    </div>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import EditorialSection from "@/components/EditorialSection.vue";
import EventItemComp from "@/components/EventItemComp.vue";
import HeroTextComp from "@/components/HeroTextComp.vue";
import ProjectTimelineComp from "@/components/ProjectTimelineComp.vue";
import {ACHIEVEMENTS, MAJOR_PROJECTS, MINOR_PROJECTS, UPDATES} from "@/data/homeFeed";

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

.section-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .7rem 2rem;
  padding: 1.15rem 1rem;
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-card);
}

.section-nav a {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: .68rem;
  letter-spacing: .09em;
  text-decoration: none;
  text-transform: uppercase;
  transition: color .2s ease;
}

.section-nav a:hover { color: var(--color-primary); }
.section-nav a:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 3px; }

.home-content { padding-bottom: 5rem; }

.profile-index-panel {
  min-width: 0;
  padding: 1.1rem;
  border: 1px solid color-mix(in srgb, var(--brand-mist) 15%, transparent);
  border-radius: var(--radius-surface);
  background: color-mix(in srgb, var(--brand-surface) 55%, transparent);
  backdrop-filter: blur(8px);
}

.profile-label,
.project-group-index {
  color: var(--brand-brass);
  font-family: var(--font-mono);
  font-size: .68rem;
  font-weight: 500;
  letter-spacing: .16em;
  text-transform: uppercase;
}

.profile-label { margin: 0 0 .65rem; }

.profile-list {
  display: grid;
  gap: .45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.profile-link {
  display: inline-flex;
  width: 100%;
  align-items: center;
  gap: .75rem;
  min-height: 2.85rem;
  padding: .5rem .65rem;
  border: 1px solid color-mix(in srgb, var(--brand-mist) 10%, transparent);
  border-radius: 7px;
  color: var(--brand-mist);
  font-size: .86rem;
  font-weight: 400;
  text-decoration: none;
  transition: border-color .2s ease, background-color .2s ease, transform .2s ease;
}

.profile-link > i:first-child { color: var(--brand-brass); }
.profile-link:hover {
  transform: translateX(2px);
  border-color: color-mix(in srgb, var(--brand-brass) 50%, transparent);
  background: color-mix(in srgb, var(--brand-ground) 65%, transparent);
}

.profile-link:focus-visible {
  outline: 2px solid var(--brand-brass);
  outline-offset: 3px;
}

.profile-arrow {
  margin-left: auto;
  color: color-mix(in srgb, var(--brand-mist) 70%, var(--brand-mid));
  font-size: .75rem;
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
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .7rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.other-project-list li {
  position: relative;
  display: flex;
  min-height: 5rem;
  align-items: flex-start;
  gap: .85rem;
  padding: .9rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-surface);
  background: var(--bg-card);
  transition: border-color .2s ease, transform .2s ease, box-shadow .2s ease;
}

.other-project-list li:hover {
  transform: translateY(-2px);
  border-color: var(--color-accent);
  box-shadow: var(--shadow-card);
}

.project-group-index {
  flex: 0 0 auto;
  font-size: .66rem;
  letter-spacing: .1em;
}

.project-group-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: .25rem .4rem;
}

.other-project-list a,
.other-project-list .project-group-links > span:not(.project-link-separator) {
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
.project-link-separator { margin: 0 .1rem; color: var(--color-accent); }

@media (prefers-reduced-motion: reduce) {
  .profile-link,
  .section-nav a,
  .other-project-list li { transition: none; }
}

@media (max-width: 768px) {
  .other-project-list { grid-template-columns: minmax(0, 1fr); }
}

@media (max-width: 575px) {
  .home-content { padding-bottom: 3rem; }
  .section-nav { justify-content: flex-start; gap: .7rem 1rem; }
  .section-nav a { font-size: .62rem; }
}
</style>

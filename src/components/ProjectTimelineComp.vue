<template>
  <div class="project-timeline">
    <ul class="timeline-list">
      <li v-for="story in timelineStories" :key="story.id" class="timeline-item">
        <span aria-hidden="true" class="timeline-marker"></span>
        <article class="timeline-story">
          <div class="story-copy">
            <h3>
              <a
                  v-if="story.projects[0].link"
                  :href="story.projects[0].link"
                  :rel="story.projects[0].link.startsWith('http') ? 'noopener noreferrer' : undefined"
                  :target="story.projects[0].link.startsWith('http') ? '_blank' : undefined"
              >
                {{ story.title }}
                <i
                    v-if="story.projects[0].link.startsWith('http')"
                    class="bi bi-arrow-up-right"
                    aria-hidden="true"
                ></i>
              </a>
              <span v-else>{{ story.title }}</span>
            </h3>
            <ul class="role-keywords" aria-label="Project focus areas">
              <li v-for="keyword in story.roleKeywords" :key="keyword">{{ keyword }}</li>
            </ul>
            <p class="story-summary">{{ story.summary }}</p>
            <p v-if="story.languages.length" class="story-languages">
              <span class="languages-label">Languages</span>
              {{ story.languages.join(" · ") }}
            </p>
            <div v-if="story.technologyGroups.length" class="story-technology">
              <p v-for="group in story.technologyGroups" :key="group.label" class="technology-group">
                <span class="technology-label">{{ group.label }}</span>
                {{ group.items.join(" · ") }}
              </p>
            </div>
          </div>
          <div v-if="story.projects.length > 1" class="story-links">
            <template v-for="project in story.projects.slice(1)" :key="project.id">
              <a
                  v-if="project.link"
                  :href="project.link"
                  :rel="project.link.startsWith('http') ? 'noopener noreferrer' : undefined"
                  :target="project.link.startsWith('http') ? '_blank' : undefined"
              >
                {{ project.title }}
                <i v-if="project.link.startsWith('http')" class="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
              <span v-else>{{ project.title }}</span>
            </template>
          </div>
        </article>
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import type {EventItem, TechnologyGroup} from "@/types/event";

interface Props {
  majorProjects: EventItem[];
}

interface StoryDefinition {
  id: string;
  title: string;
  summary: string;
  projectIds: string[];
}

const props = defineProps<Props>();

const stories: StoryDefinition[] = [
  {
    id: "frmodel",
    title: "FRModel",
    summary: "Led a team in architecting an end-to-end machine-learning and computer-vision solution for multispectral forest research on Google Cloud.",
    projectIds: ["frmodel"],
  },
  {
    id: "reamber",
    title: "re:amber",
    summary: "Built a C++/Qt game editor with Lagrangian waypoint interpolation; downloaded thousands of times.",
    projectIds: ["reamber"],
  },
  {
    id: "reamberpy-ecosystem",
    title: "re:amberPy ecosystem",
    summary: "Created a Python VSRG format library, then took its analysis tool online with Django before rebuilding it for Streamlit Cloud.",
    projectIds: ["reamberpy", "django-reamberpy", "streamlit-reamberpy"],
  },
  {
    id: "this-website",
    title: "This Website",
    summary: "Built the Vue/JavaScript portfolio and implemented its interactive VSRG pattern experience.",
    projectIds: ["this-website"],
  },
];

const findProject = (id: string): EventItem => {
  const project = props.majorProjects.find(item => item.id === id);
  if (!project) throw new Error(`Missing featured project "${id}".`);
  return project;
};

const timelineStories = computed(() => stories.map(story => {
  const projects = story.projectIds.map(findProject);
  const roleKeywords = [...new Set(projects.flatMap(project => project.roleKeywords ?? []))];
  const languages = [...new Set(projects.flatMap(project => project.languages ?? []))];
  const technologyGroups: TechnologyGroup[] = [];
  for (const project of projects) {
    for (const group of project.technologyGroups ?? []) {
      let existingGroup = technologyGroups.find(item => item.label === group.label);
      if (!existingGroup) {
        existingGroup = {label: group.label, items: []};
        technologyGroups.push(existingGroup);
      }
      for (const item of group.items) {
        if (!existingGroup.items.includes(item)) existingGroup.items.push(item);
      }
    }
  }
  if (roleKeywords.length === 0) throw new Error(`Missing focus keywords for featured story "${story.title}".`);
  if (languages.length === 0) throw new Error(`Missing language metadata for featured story "${story.title}".`);
  if (technologyGroups.length === 0) throw new Error(`Missing technology metadata for featured story "${story.title}".`);

  return {...story, projects, roleKeywords, languages, technologyGroups};
}));
</script>

<style scoped>
.project-timeline {
  display: grid;
  gap: 1.5rem;
}

.timeline-list {
  position: relative;
  display: grid;
  gap: 0;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline-list::before {
  position: absolute;
  top: 0.45rem;
  bottom: 0.45rem;
  left: 0.32rem;
  width: 1px;
  background: color-mix(in srgb, var(--color-accent) 48%, var(--border-color));
  content: "";
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 0.65rem minmax(0, 1fr);
  gap: 1rem;
  padding-bottom: 1.5rem;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-marker {
  z-index: 1;
  display: grid;
  width: 0.65rem;
  height: 0.65rem;
  margin-top: 0.4rem;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-round);
  background: var(--bg-page);
}

.timeline-story {
  min-width: 0;
  padding: 0.05rem 0 1rem;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 72%, transparent);
}

.timeline-item:last-child .timeline-story {
  border-bottom: 0;
}

.story-copy {
  min-width: 0;
}

.story-copy h3 {
  margin: 0;
  color: var(--text-primary);
  font-size: var(--type-body);
  font-weight: 500;
  line-height: 1.35;
}

.story-copy h3 a {
  color: inherit;
  text-decoration: none;
}

.story-copy h3 a:hover,
.story-links a:hover {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: 0.2em;
}

.story-copy h3 a:focus-visible,
.story-links a:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}

.story-copy h3 i,
.story-links i {
  color: var(--text-secondary);
  font-size: var(--type-caption);
}

.role-keywords {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0;
  margin: 0.4rem 0 0;
  padding: 0;
  list-style: none;
}

.role-keywords li {
  color: var(--color-primary);
  font-size: var(--type-body);
  font-weight: 600;
  letter-spacing: 0.015em;
  line-height: 1.35;
  white-space: nowrap;
}

.role-keywords li + li::before {
  margin: 0 0.65rem;
  color: var(--color-accent);
  content: "·";
}

.story-summary {
  margin: 0.25rem 0 0;
  color: var(--text-secondary);
  font-size: var(--type-body);
  line-height: 1.45;
}

.story-languages {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0.4rem 0 0;
  color: var(--text-secondary);
  font-size: var(--type-caption);
  line-height: 1.4;
}

.languages-label {
  color: var(--text-primary);
  font-weight: 500;
}

.story-technology {
  display: grid;
  gap: 0.2rem;
  margin-top: 0.35rem;
}

.technology-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0;
  color: var(--text-secondary);
  font-size: var(--type-caption);
  line-height: 1.4;
}

.technology-label {
  color: var(--text-primary);
  font-weight: 500;
}

.story-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.35rem 1rem;
}

.story-links {
  margin-top: 0.4rem;
}

.story-links a,
.story-links span {
  color: var(--text-secondary);
  font-size: var(--type-caption);
  line-height: 1.45;
  text-decoration: none;
}

@media (prefers-reduced-motion: reduce) {
  .story-copy h3 a,
  .story-links a {
    transition: none;
  }
}
</style>

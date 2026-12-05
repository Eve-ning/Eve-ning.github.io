<template>
  <div class="project-timeline">
    <ul class="stack-legend" aria-label="Stack indicator order">
      <li v-for="layer in layers" :key="layer.id">
        <span aria-hidden="true" class="stack-segment is-active"></span>
        {{ layer.shortTitle }}
      </li>
    </ul>

    <ul class="timeline-list">
      <li v-for="story in timelineStories" :key="story.id" class="timeline-item">
        <span aria-hidden="true" class="timeline-marker"></span>
        <article class="timeline-story">
          <div class="story-heading">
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
              <p>{{ story.summary }}</p>
            </div>
            <div
                :aria-label="`Stack coverage: ${story.stackLayers.map(layerTitle).join(', ') || 'none mapped'}`"
                class="stack-meter"
                role="img"
            >
              <span
                  v-for="layer in layers"
                  :key="layer.id"
                  :class="['stack-segment', {'is-active': story.stackLayers.includes(layer.id)}]"
              ></span>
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
import type {EventItem, ProjectStackLayer} from "@/types/event";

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

const layers: {id: ProjectStackLayer; title: string; shortTitle: string}[] = [
  {id: "interface", title: "Interface / UI", shortTitle: "UI"},
  {id: "application", title: "Application & Tools", shortTitle: "Apps"},
  {id: "data-ml", title: "Data & ML", shortTitle: "Data / ML"},
  {id: "cloud", title: "Cloud & Deployment", shortTitle: "Cloud"},
];

const stories: StoryDefinition[] = [
  {
    id: "frmodel",
    title: "FRModel",
    summary: "Led a three-person team and architected a Python SDK for multispectral forest research on GCP.",
    projectIds: ["frmodel"],
  },
  {
    id: "reamber",
    title: "re:amber",
    summary: "Built a C++/Qt SV/BPM editor with Lagrangian waypoint interpolation; downloaded thousands of times.",
    projectIds: ["reamber"],
  },
  {
    id: "reamberpy-ecosystem",
    title: "re:amberPy ecosystem",
    summary: "Created a Python VSRG format library and extended it into Django and Streamlit web tools.",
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
  const stackLayers = layers
      .map(layer => layer.id)
      .filter(layer => projects.some(project => project.stackLayers?.includes(layer)));

  return {...story, projects, stackLayers};
}));

const layerTitle = (layer: ProjectStackLayer) =>
    layers.find(item => item.id === layer)?.title ?? layer;
</script>

<style scoped>
.project-timeline {
  display: grid;
  gap: 1.5rem;
}

.stack-legend,
.other-project-links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.4rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.stack-legend li {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--text-secondary);
  font-size: var(--type-caption);
}

.stack-segment {
  display: inline-block;
  width: 0.65rem;
  height: 0.28rem;
  border: 1px solid color-mix(in srgb, var(--border-color) 75%, transparent);
  background: transparent;
}

.stack-segment.is-active {
  border-color: var(--color-accent);
  background: var(--color-accent);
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

.story-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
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

.story-copy p {
  margin: 0.25rem 0 0;
  color: var(--text-secondary);
  font-size: var(--type-body);
  line-height: 1.45;
}

.stack-meter {
  display: inline-flex;
  flex: 0 0 auto;
  gap: 0.2rem;
  padding-top: 0.45rem;
}

.stack-meter .stack-segment {
  width: 0.85rem;
  height: 0.35rem;
}

.story-links,
.other-project-links {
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

@media (max-width: 575px) {
  .story-heading {
    flex-direction: column;
    gap: 0.35rem;
  }

  .stack-meter {
    padding-top: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .story-copy h3 a,
  .story-links a,
  .other-project-links a {
    transition: none;
  }
}
</style>

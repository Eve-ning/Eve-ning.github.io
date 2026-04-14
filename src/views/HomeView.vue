<template>
  <div>
    <div class="container">
      <HeroTextComp title="Good Evening"/>
      <!-- Hero/Intro Section -->
      <div class="my-5 py-5 d-flex justify-content-center gap-2">
        <p class="fs-6 fw-semibold">I'm a</p>
        <div class="d-flex flex-column gap-2">
          <div v-for="profile in profiles" :key="profile.url" class="d-flex align-items-center gap-2">
            <a :href="profile.url" class="badge rounded-pill bg-secondary" target="_blank">
              <i :class="`bi ${profile.icon}`"></i>
              <i class="bi bi-arrow-right ms-1"></i>
            </a>
            <span>{{ profile.label }}</span>
          </div>
        </div>
      </div>

      <!-- Content Grid -->
      <div class="row g-4">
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
.badge {
  color: var(--text-primary);
  background: var(--bg-secondary) !important;
  transition: all 0.2s ease;
}

.badge:hover {
  background: var(--color-primary) !important;
}
</style>

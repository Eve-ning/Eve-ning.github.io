<template>
  <ol aria-label="Career timeline" class="career-timeline">
    <li v-for="experience in experiences" :key="experience.employer" class="career-entry">
      <span aria-hidden="true" class="career-marker"></span>
      <div class="career-entry-content">
        <div class="career-employer-row">
          <h3 class="career-employer">{{ experience.employer }}</h3>
          <span class="career-location">{{ experience.location }}</span>
        </div>
        <ul class="career-roles">
          <li v-for="role in experience.roles" :key="role.title" class="career-role">
            <span class="career-role-title">{{ role.title }}</span>
            <span class="career-role-period">{{ role.period }}</span>
          </li>
        </ul>
        <ul aria-label="Skills" class="career-tags">
          <li v-for="tag in experience.tags" :key="tag">{{ tag }}</li>
        </ul>
        <p class="career-summary">{{ experience.summary }}</p>
        <router-link
            v-if="experience.projectLink && !experience.projectLink.startsWith('http')"
            :to="experience.projectLink"
            class="career-project-link"
        >
          View FRModel
          <i class="bi bi-arrow-right" aria-hidden="true"></i>
        </router-link>
        <a
            v-else-if="experience.projectLink"
            :href="experience.projectLink"
            class="career-project-link"
            rel="noopener noreferrer"
            target="_blank"
        >
          View FRModel
          <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </li>
  </ol>
</template>

<script lang="ts" setup>
import type {CareerExperience} from "@/data/career";

interface Props {
  experiences: CareerExperience[];
}

defineProps<Props>();
</script>

<style scoped>
.career-timeline {
  position: relative;
  display: grid;
  gap: 2rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.career-timeline::before {
  position: absolute;
  top: .6rem;
  bottom: .6rem;
  left: .4rem;
  width: 1px;
  background: color-mix(in srgb, var(--color-accent) 58%, var(--border-color));
  content: "";
}

.career-entry {
  position: relative;
  padding-left: 2rem;
}

.career-marker {
  position: absolute;
  top: .3rem;
  left: 0;
  width: .85rem;
  height: .85rem;
  border: 1px solid var(--color-accent);
  border-radius: 50%;
  background: var(--bg-page);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 10%, transparent);
}

.career-employer-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .35rem 1rem;
}

.career-employer {
  margin: 0;
  color: var(--text-primary);
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 500;
}

.career-location {
  color: var(--text-secondary);
  font-size: .72rem;
}

.career-roles {
  display: grid;
  gap: .45rem;
  margin: .65rem 0 0;
  padding: 0;
  list-style: none;
}

.career-role {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: .2rem 1rem;
  padding-bottom: .45rem;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 68%, transparent);
}

.career-role-title {
  color: var(--text-primary);
  font-size: .9rem;
  font-weight: 500;
}

.career-role-period {
  color: var(--text-secondary);
  font-family: var(--font-mono);
  font-size: .65rem;
  letter-spacing: .04em;
}

.career-tags {
  display: flex;
  flex-wrap: wrap;
  gap: .35rem;
  margin: .65rem 0 .6rem;
  padding: 0;
  list-style: none;
}

.career-tags li {
  padding: .12rem .5rem;
  border: 1px solid color-mix(in srgb, var(--color-accent) 48%, var(--border-color));
  border-radius: var(--radius-round);
  background: var(--bg-card);
  color: var(--color-primary);
  font-size: .67rem;
  font-weight: 500;
  letter-spacing: .03em;
}

.career-summary {
  max-width: 58rem;
  margin: .75rem 0 0;
  color: var(--text-secondary);
  font-size: .86rem;
  line-height: 1.65;
}

.career-project-link {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  margin-top: .65rem;
  color: var(--color-primary);
  font-size: .72rem;
  font-weight: 500;
  letter-spacing: .06em;
  text-decoration: none;
  text-transform: uppercase;
}

.career-project-link:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-accent);
  text-underline-offset: .2em;
}

.career-project-link:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}
</style>

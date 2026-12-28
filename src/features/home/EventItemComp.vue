<template>
  <div v-if="items.length > 0">
    <div class="card-list card-list-timeline">
      <div
          v-for="item in visibleItems"
          :key="item.id"
          class="card-item card-item-timeline"
      >
        <div :class="item.iconColor" class="card-icon">
          <i :class="item.icon" class="bi"></i>
        </div>
        <div class="card-content">
          <div class="card-header">
            <span class="card-title">{{ item.title }}</span>
          </div>

          <div v-if="item.date" class="card-date">
            <i class="bi bi-calendar-event"></i>
            {{ formatDate(item.date) }}
          </div>

          <div v-if="item.descriptionHtml" class="card-description" v-html="item.descriptionHtml"></div>

          <router-link
              v-if="item.link && !item.link.startsWith('http')"
              :to="item.link"
              class="card-link"
          >
            {{ item.linkText || "Learn more" }}
            <i class="bi bi-arrow-right"></i>
          </router-link>
          <a
              v-else-if="item.link"
              :href="item.link"
              rel="noopener noreferrer"
              target="_blank"
              class="card-link"
          >
            {{ item.linkText || "Learn more" }}
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
    <CollectionToggle
        v-if="initialLimit && items.length > initialLimit"
        v-model="expanded"
        class="show-more-button"
        expanded-label="Show less"
        :collapsed-label="`Show all ${items.length}`"
    />
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
import CollectionToggle from "@/components/CollectionToggle.vue";
import {CATEGORY_CONFIGS, type EventItem} from "@/types/event";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  timeZone: "UTC",
  year: "numeric",
});

const formatDate = (date: string) => dateFormatter.format(new Date(`${date}T00:00:00Z`));

interface Props {
  items: EventItem[];
  initialLimit?: number;
}

const props = withDefaults(defineProps<Props>(), {initialLimit: 0});
const expanded = ref(false);

const enrichedItems = computed(() => {
  return props.items.map(item => ({
    ...item,
    icon: item.icon || CATEGORY_CONFIGS[item.category].icon,
    iconColor: item.iconColor || CATEGORY_CONFIGS[item.category].iconColor
  }));
});

const visibleItems = computed(() =>
    props.initialLimit > 0 && !expanded.value
        ? enrichedItems.value.slice(0, props.initialLimit)
        : enrichedItems.value);
</script>

<style scoped>
.card-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-item {
  display: flex;
  gap: 0.9rem;
  padding: 1rem 1.1rem;
  background: var(--bg-secondary);
  border-radius: var(--radius-surface);
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--border-color);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.card-link:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.card-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  border-radius: var(--radius-surface);
  font-size: 1.25rem;
  border: 1px solid var(--border-color);
  transition: all 0.2s ease;
}

.event-icon--general,
.event-icon--vsrg {
  color: var(--color-signature-deep);
}

.event-icon--game,
.event-icon--achievement {
  color: var(--color-primary);
}

.event-icon--programming,
.event-icon--project {
  color: var(--text-secondary);
}

.card-header {
  display: flex;
}

.card-title {
  font-family: var(--font-body);
  font-size: var(--type-body);
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.3;
}

.card-description {
  color: var(--text-secondary);
  margin: 0.4rem 0 0;
  line-height: 1.55;
}

.card-description :deep(p) {
  margin: 0 0 0.65rem;
}

.card-description :deep(p:last-child) {
  margin-bottom: 0;
}

.card-link, .card-date {
  font-size: var(--type-caption);
}

.card-date {
  margin-top: 0.45rem;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.card-date i {
  margin-right: 0.2rem;
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.55rem;
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: var(--type-caption);
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
}

.card-link i {
  transition: transform 0.2s ease;
}

.show-more-button {
  margin-left: 2.25rem;
}

.card-list-timeline {
  position: relative;
  display: grid;
  gap: 0;
}

.card-list-timeline::before {
  position: absolute;
  top: 0.6rem;
  bottom: 0.6rem;
  left: 0.72rem;
  width: 1px;
  background: color-mix(in srgb, var(--color-accent) 48%, var(--border-color));
  content: "";
}

.card-item-timeline {
  position: relative;
  gap: 0.75rem;
  padding: 0.25rem 0 1.2rem 2rem;
  background: transparent;
  border: 0;
  border-radius: 0;
}

.card-item-timeline:last-child {
  padding-bottom: 0;
}

.card-item-timeline .card-icon {
  position: absolute;
  top: 0.25rem;
  left: 0;
  z-index: 1;
  width: 1.5rem;
  height: 1.5rem;
  background: var(--bg-page);
  border: 1px solid color-mix(in srgb, var(--color-accent) 70%, var(--border-color));
  border-radius: 50%;
  font-size: 0.75rem;
}

.card-item-timeline .card-content {
  padding-top: 0.1rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .card-item {
    padding: 0.875rem;
    gap: 0.875rem;
  }

  .card-item-timeline {
    padding-top: 0.25rem;
    padding-left: 2rem;
  }

  .card-icon {
    width: 36px;
    height: 36px;
    font-size: 1.125rem;
  }

}

.card-list-timeline::before {
  background: color-mix(in srgb, var(--color-accent) 58%, var(--border-color));
}

.card-item-timeline,
.card-item-timeline:last-child { padding-bottom: 1.6rem; }

.card-item-timeline .card-icon {
  border-color: var(--color-accent);
  background: var(--bg-page);
}

.card-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 500;
  line-height: 1.2;
}

.card-description {
  max-width: 58rem;
  margin-top: .5rem;
  line-height: 1.65;
}

.card-date {
  font-family: var(--font-mono);
  font-size: .65rem;
  letter-spacing: .1em;
}
</style>

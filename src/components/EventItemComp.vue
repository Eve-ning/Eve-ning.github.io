<template>
  <div v-if="items.length > 0">
    <div :class="['card-list', `card-list-${variant}`]">
      <div
          v-for="item in visibleItems"
          :key="item.id"
          :class="['card-item', `card-item-${variant}`, itemClass, {'card-item-link': item.link}]"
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

          <a
              v-if="item.link"
              :href="item.link"
              :rel="item.link.startsWith('http') ? 'noopener noreferrer' : undefined"
              :target="item.link.startsWith('http') ? '_blank' : undefined"
              class="card-link"
          >
            {{ item.linkText || "Learn more" }}
            <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
    <button
        v-if="initialLimit && items.length > initialLimit"
        :aria-expanded="expanded"
        class="show-more-button"
        type="button"
        @click="expanded = !expanded"
    >
      {{ expanded ? "Show less" : `Show all ${items.length}` }}
      <i :class="expanded ? 'bi-chevron-up' : 'bi-chevron-down'" class="bi" aria-hidden="true"></i>
    </button>
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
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
  itemClass?: string;
  variant?: "cards" | "timeline" | "feature" | "compact";
  initialLimit?: number;
}

const props = withDefaults(defineProps<Props>(), {itemClass: "", variant: "cards", initialLimit: 0});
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
  gap: 0.55rem;
}

.card-item {
  display: flex;
  gap: 0.9rem;
  padding: 1rem 1.1rem;
  background: var(--bg-secondary);
  border-radius: 0.55rem;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--border-color);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.card-list-cards .card-item-link:hover {
  background: var(--bg-card);
  border-color: var(--color-primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-card);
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
  border-radius: 0.65rem;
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

.card-list-cards .card-item-link:hover .card-icon {
  transform: scale(1.05);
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
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 1rem 0 0 2.25rem;
  padding: 0.4rem 0;
  color: var(--color-primary);
  font-size: var(--type-body);
  font-weight: 500;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.show-more-button:hover {
  color: var(--color-primary-hover);
}

.show-more-button:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 3px;
}

.card-list-feature + .show-more-button,
.card-list-compact + .show-more-button {
  margin-left: 0;
}

.card-list-cards .card-item-link:hover .card-link i {
  transform: translateX(3px);
}

.card-list-timeline {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 0;
}

.card-item-timeline {
  gap: 0.75rem;
  padding: 0.8rem 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 68%, transparent);
  border-radius: 0;
}

.card-item-timeline .card-icon {
  width: 1.5rem;
  height: 1.5rem;
  margin-top: 0.05rem;
  background: transparent;
  border: 0;
  border-radius: 50%;
  font-size: 0.95rem;
}

.card-item-timeline .card-content {
  padding-top: 0.1rem;
}

.card-list-feature {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 2.5rem;
  row-gap: 0;
}

.card-item-feature {
  gap: 0.8rem;
  padding: 1rem 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 68%, transparent);
  border-radius: 0;
}

.card-item-feature .card-icon {
  width: 1.5rem;
  height: 1.5rem;
  background: transparent;
  border: 0;
  font-size: 1rem;
}

.card-item-feature .card-title {
  font-size: var(--type-body);
}

.card-item-feature .card-description {
  font-size: var(--type-body);
}

.card-list-compact {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 2rem;
  row-gap: 0;
}

.card-item-compact {
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.9rem 0;
  background: transparent;
  border: 0;
  border-bottom: 1px solid color-mix(in srgb, var(--border-color) 68%, transparent);
  border-radius: 0;
}

.card-item-compact .card-icon {
  width: 1.5rem;
  height: 1.5rem;
  background: transparent;
  border: 0;
  font-size: 1rem;
}

.card-item-compact .card-title {
  font-size: var(--type-body);
}

.card-item-compact .card-link {
  margin-top: 0.35rem;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .card-item {
    padding: 0.875rem;
    gap: 0.875rem;
  }

  .card-icon {
    width: 36px;
    height: 36px;
    font-size: 1.125rem;
  }

  .card-list-compact {
    grid-template-columns: minmax(0, 1fr);
  }

  .card-list-timeline,
  .card-list-feature {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>

<template>
  <div v-if="items.length > 0" class="card-list">
    <div
        v-for="item in enrichedItems"
        :key="item.id"
        :class="['card-item', itemClass, {'card-item-link': item.link}]"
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
</template>

<script lang="ts" setup>
import {computed} from "vue";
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
}

const props = withDefaults(defineProps<Props>(), {itemClass: ""});

const enrichedItems = computed(() => {
  return props.items.map(item => ({
    ...item,
    icon: item.icon || CATEGORY_CONFIGS[item.category].icon,
    iconColor: item.iconColor || CATEGORY_CONFIGS[item.category].iconColor
  }));
});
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
  padding: 0.95rem;
  background: var(--bg-secondary);
  border-radius: 0.75rem;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--border-color);
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.card-item-link:hover {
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

.card-item-link:hover .card-icon {
  transform: scale(1.05);
}

.card-header {
  display: flex;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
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
  font-size: 0.8125rem;
}

.card-date {
  margin-top: 0.45rem;
  color: var(--text-secondary);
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
  font-weight: 500;
  text-decoration: none;
}

.card-link i {
  transition: transform 0.2s ease;
}

.card-item-link:hover .card-link i {
  transform: translateX(3px);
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
}
</style>

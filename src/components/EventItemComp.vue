<template>
  <div v-if="items.length > 0" class="card-list">
    <component
        :is="item.link ? 'a' : 'div'"
        v-for="(item, index) in enrichedItems"
        :key="keyPrefix + index"
        :class="['card-item', itemClass]"
        :href="item.link"
        :rel="item.link?.startsWith('http') ? 'noopener noreferrer' : undefined"
        :target="item.link?.startsWith('http') ? '_blank' : undefined"
    >
      <!-- Icon -->
      <div :class="item.iconColor" class="card-icon">
        <i :class="item.icon" class="bi"></i>
      </div>
      <div class="card-content">
        <!-- Title -->
        <div class="card-header">
          <span class="card-title" v-html="item.title"></span>
        </div>

        <!-- Only show the date if it's provided -->
        <div v-if="item.date" class="card-date">
          <i class="bi bi-calendar-event"></i>
          {{ item.date }}
        </div>

        <!-- Only show the description if it's provided -->
        <div v-if="item.description" class="card-description" v-html="item.description"></div>

        <!-- Only show the link if it's provided -->
        <div v-if="item.link" class="card-link">
          <slot :index="index" :item="item" name="meta">
            {{ item.linkText || "Learn more" }}
          </slot>
          <i class="bi bi-arrow-right"></i>
        </div>
      </div>
    </component>
  </div>
</template>

<script lang="ts" setup>
import {computed} from "vue";
import {CATEGORY_CONFIGS, type EventItem} from "@/types/event";

interface Props {
  items: EventItem[];
  keyPrefix?: string;
  itemClass?: string;
}

const props = withDefaults(defineProps<Props>(), {
  keyPrefix: "card-",
  itemClass: "",
});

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

.card-item[href]:hover {
  background: var(--bg-card);
  border-color: var(--color-primary);
  transform: translateY(-1px);
  box-shadow: var(--shadow-card);
}

.card-item[href]:focus-visible {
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

.card-item[href]:hover .card-icon {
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
}

.card-link i {
  transition: transform 0.2s ease;
}

.card-item[href]:hover .card-link i {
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

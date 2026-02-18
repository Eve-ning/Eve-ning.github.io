<template>
  <div v-if="items.length > 0" class="card-list">
    <component
        v-for="(item, index) in enrichedItems"
        :key="keyPrefix + index"
        :is="item.link ? 'a' : 'div'"
        :class="['card-item', itemClass]"
        :href="item.link"
        :rel="item.link?.startsWith('http') ? 'noopener noreferrer' : undefined"
        :target="item.link?.startsWith('http') ? '_blank' : undefined"
    >
      <!-- Icon -->
      <div class="card-icon" :class="item.iconColor">
        <i class="bi" :class="item.icon"></i>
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
          <slot name="meta" :item="item" :index="index">
            {{ item.linkText || "Learn more" }}
          </slot>
          <i class="bi bi-arrow-right"></i>
        </div>
      </div>
    </component>
  </div>
</template>

<script lang="ts">
import {computed, defineComponent, PropType} from "vue";
import {CATEGORY_CONFIGS, EventItem} from "@/types/event";

export default defineComponent({
  name: "EventItemComp",
  props: {
    items: {
      type: Array as PropType<EventItem[]>,
      required: true,
      default: () => []
    },
    keyPrefix: {
      type: String,
      default: "card-"
    },
    itemClass: {
      type: String,
      default: ""
    }
  },
  setup(props) {
    const enrichedItems = computed(() => {
      return props.items.map(item => ({
        ...item,
        icon: item.icon || CATEGORY_CONFIGS[item.category].icon,
        iconColor: item.iconColor || CATEGORY_CONFIGS[item.category].iconColor
      }));
    });

    return {enrichedItems};
  }
});
</script>

<style scoped>
.card-list {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.card-item {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #fafafa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.card-item[href]:hover {
  background: #fff;
  border-color: #e5e5e5;
  transform: translateY(-1px);
  cursor: pointer;
}

.card-icon {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border-radius: 8px;
  font-size: 1.25rem;
  border: 1px solid #e5e5e5;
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
  color: #1d1d1f;
  line-height: 1.3;
}

.card-description {
  color: #86868b;
  margin: 0.25rem 0;
  line-height: 1.4;
}

.card-link, .card-date, .card-description {
  font-size: 0.8125rem;
}

.card-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: #0070f3;
  font-weight: 500;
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

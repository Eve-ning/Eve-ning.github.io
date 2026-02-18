<template>
  <div v-if="enrichedItems.length > 0" class="card-list">
    <a
        v-for="(item, index) in enrichedItems"
        :key="keyPrefix + index"
        :class="['card-item', itemClass, { 'card-disabled': !hasLink(item) }]"
        :href="item.link || '#'"
        :rel="isExternal(item) ? 'noopener noreferrer' : undefined"
        :target="isExternal(item) ? '_blank' : undefined"
    >
      <div class="card-icon" :class="item.iconColor">
        <i class="bi" :class="item.icon"></i>
      </div>
      <div class="card-content">
        <div class="card-header">
          <span class="card-title">{{ item.title }}</span>
        </div>
        <p v-if="item.description" class="card-description">{{ item.description }}</p>
        <div class="card-meta">
          <slot name="meta" :item="item" :index="index">
            {{ item.linkText || item.date }}
          </slot>
        </div>
      </div>
    </a>
  </div>
  <div v-else class="empty-state">
    <i class="bi bi-inbox"></i>
    <span>{{ emptyMessage }}</span>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType, computed} from "vue";
import {EventItem, CATEGORY_CONFIGS} from "@/types/event";


export default defineComponent({
  name: "EventItemComp",
  props: {
    items: {
      type: Array as PropType<EventItem[]>,
      required: true,
      default: () => []
    },
    emptyMessage: {
      type: String,
      default: "No items to display"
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
    const hasLink = (item: EventItem): boolean => {
      return item.link !== '';
    };

    const isExternal = (item: EventItem): boolean => {
      return item.link.startsWith('http://') || item.link.startsWith('https://');
    };

    const enrichedItems = computed(() => {
      return props.items.map(item => ({
        ...item,
        icon: item.icon || CATEGORY_CONFIGS[item.category].icon,
        iconColor: item.iconColor || CATEGORY_CONFIGS[item.category].iconColor
      }));
    });

    return {
      hasLink,
      isExternal,
      enrichedItems
    };
  }
});
</script>

<style scoped>
.card-list {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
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

.card-item:hover:not(.card-disabled) {
  background: #fff;
  border-color: #e5e5e5;
  transform: translateY(-1px);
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

.card-item:hover:not(.card-disabled) .card-icon {
  transform: scale(1.05);
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.card-title {
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1d1d1f;
  margin: 0;
  line-height: 1.3;
}

.card-description {
  font-size: 0.8125rem;
  color: #86868b;
  margin: 0.25rem 0 0.5rem 0;
  line-height: 1.4;
}

.card-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: #0066cc;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #86868b;
  text-align: center;
}

.empty-state i {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
  opacity: 0.4;
}

.empty-state span {
  font-size: 0.875rem;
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

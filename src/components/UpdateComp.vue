<template>
  <div v-if="updates.length > 0" class="updates-list">
    <a
        v-for="(update, ix) in updates"
        :key="`${update.title}-${update.date}-${ix}`"
        :class="['update-item', `update-${update.category}`, { 'update-featured': ix === 0, 'update-disabled': !hasLink(update) }]"
        :href="update.href"
        :rel="isExternalLink(update) ? 'noopener noreferrer' : undefined"
        :target="isExternalLink(update) ? '_blank' : undefined"
    >
      <div class="update-category-indicator">
        <i :class="getCategoryIcon(update.category)"></i>
      </div>
      <div class="update-content">
        <div class="update-header">
          <span class="update-title">{{ update.title }}</span>
        </div>
        <div class="update-date">
          <i class="bi bi-calendar3"></i>
          <span>{{ update.date }}</span>
          <i v-if="isExternalLink(update)" class="bi bi-arrow-up-right external-icon"></i>
        </div>
      </div>
    </a>
  </div>
  <div v-else class="empty-state">
    <i class="bi bi-inbox"></i>
    <span>No updates to display</span>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType} from "vue";
import {Update, UpdateCategory} from "@/types/update";

export default defineComponent({
  name: "UpdateComp",
  props: {
    updates: {
      type: Array as PropType<Update[]>,
      required: true,
      default: () => []
    }
  },
  setup() {
    const hasLink = (update: Update): boolean =>
        update.href !== '#' && update.href !== '';

    const isExternalLink = (update: Update): boolean =>
        update.href.startsWith('http://') || update.href.startsWith('https://');

    const getCategoryIcon = (category: UpdateCategory): string => {
      const iconMap: Record<UpdateCategory, string> = {
        [UpdateCategory.GENERAL]: 'bi bi-calendar-event',
        [UpdateCategory.VSRG]: 'bi bi-controller',
        [UpdateCategory.PROJECT]: 'bi bi-code-square',
        [UpdateCategory.ACHIEVEMENT]: 'bi bi-trophy'
      };
      return iconMap[category] || 'bi bi-circle';
    };

    return {
      hasLink,
      isExternalLink,
      getCategoryIcon,
    };
  }
});
</script>

<style scoped>
.updates-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.update-item {
  position: relative;
  display: flex;
  gap: 0.75rem;
  padding: 0.875rem;
  background: #fafafa;
  border-radius: 8px;
  text-decoration: none;
  color: inherit;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.update-item:hover:not(.update-disabled) {
  background: #fff;
  border-color: #e5e5e5;
  transform: translateY(-1px);
}

.update-category-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 6px;
  flex-shrink: 0;
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

/* Category Colors */
.update-general .update-category-indicator {
  background: #e3f2fd;
  color: #1976d2;
}

.update-vsrg .update-category-indicator {
  background: #f3e5f5;
  color: #7b1fa2;
}

.update-project .update-category-indicator {
  background: #e8f5e9;
  color: #388e3c;
}

.update-achievement .update-category-indicator {
  background: #fff3e0;
  color: #f57c00;
}

.update-item:hover:not(.update-disabled) .update-category-indicator {
  transform: scale(1.05);
}

.update-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
  min-width: 0;
}

.update-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.update-title {
  font-weight: 500;
  font-size: 0.875rem;
  color: #1d1d1f;
  line-height: 1.4;
  flex: 1;
}

.update-date {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: #86868b;
}

.update-date i {
  font-size: 0.75rem;
}

.external-icon {
  margin-left: auto;
  opacity: 0.5;
}

.update-featured .update-title {
  font-weight: 600;
}

.update-disabled {
  cursor: default;
  opacity: 0.7;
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
  .update-item {
    padding: 0.75rem;
  }

  .update-category-indicator {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.75rem;
  }
}
</style>

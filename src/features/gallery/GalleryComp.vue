<template>
  <div>
    <div class="gallery-grid">
      <button
          v-for="(image, index) in visibleImages"
          :key="keyPrefix + index"
          :aria-label="`View ${image.description}`"
          class="gallery-item"
          type="button"
          @click="openModal(image)"
      >
        <div class="gallery-image-wrapper">
          <img
              :alt="image.description"
              :src="image.src"
              class="gallery-image"
              decoding="async"
              loading="lazy"
          />
          <div class="gallery-overlay">
            <i aria-hidden="true" class="bi bi-zoom-in"></i>
          </div>
        </div>
        <div class="gallery-description">
          <i aria-hidden="true" class="bi bi-camera"></i>
          <span>{{ image.description }}</span>
          <i aria-hidden="true" class="bi bi-arrow-up-right gallery-open-icon"></i>
        </div>
      </button>
    </div>
    <button
        v-if="images.length > 9"
        :aria-expanded="expanded"
        class="collection-toggle"
        type="button"
        @click="expanded = !expanded"
    >
      {{ expanded ? "Show fewer images" : `Show all ${images.length} images` }}
      <i :class="expanded ? 'bi-chevron-up' : 'bi-chevron-down'" aria-hidden="true" class="bi"></i>
    </button>

    <GalleryLightbox
        v-if="selectedImage"
        :image="selectedImage"
        @close="selectedImage = null"
    />
  </div>
</template>

<script lang="ts" setup>
import {computed, ref} from "vue";
import GalleryLightbox from "@/components/GalleryLightbox.vue";
import type {HeroImage} from "@/types/heroImage";

interface Props {
  images: (HeroImage & { src: string })[];
  keyPrefix?: string;
}

const props = withDefaults(defineProps<Props>(), {
  keyPrefix: "gallery-",
});

const INITIAL_IMAGE_LIMIT = 9;
const expanded = ref(false);
const visibleImages = computed(() =>
    expanded.value ? props.images : props.images.slice(0, INITIAL_IMAGE_LIMIT));
const selectedImage = ref<(HeroImage & { src: string }) | null>(null);

const openModal = (image: HeroImage & { src: string }) => {
  selectedImage.value = image;
};
</script>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
  gap: clamp(1.5rem, 3vw, 2rem);
}

.gallery-item {
  display: block;
  width: 100%;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  background: var(--bg-card);
  border-radius: var(--radius-surface);
  overflow: hidden;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
  border: 1px solid var(--border-color);
  cursor: pointer;
}

.gallery-item:hover {
  border-color: var(--color-primary);
  transform: translateY(-3px);
  box-shadow: var(--shadow-card-elevated);
}

.gallery-item:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.gallery-image-wrapper {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--bg-secondary);
  position: relative;
}

.gallery-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.gallery-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--bg-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-overlay i {
  color: var(--text-primary);
  font-size: 2rem;
}

.gallery-item:hover .gallery-overlay {
  opacity: 1;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.035);
}

.gallery-description {
  min-height: 3.75rem;
  padding: 0.9rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: var(--text-primary);
  font-size: var(--type-body);
  font-weight: 500;
  line-height: 1.45;
}

.gallery-description span {
  flex: 1;
}

.gallery-description i {
  color: var(--text-secondary);
  font-size: 1rem;
}

.gallery-description .gallery-open-icon {
  color: var(--color-primary);
  opacity: 0;
  transform: translate(-2px, 2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.gallery-item:hover .gallery-open-icon,
.gallery-item:focus-visible .gallery-open-icon {
  opacity: 1;
  transform: translate(0, 0);
}

@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  }

  .gallery-description {
    min-height: 3.5rem;
    padding: 0.75rem;
    font-size: var(--type-body);
  }
}

@media (max-width: 480px) {
  .gallery-description .gallery-open-icon {
    opacity: 1;
    transform: none;
  }
}

</style>

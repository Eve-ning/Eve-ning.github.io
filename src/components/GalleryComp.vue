<template>
  <div>
    <div class="gallery-grid">
      <button
          v-for="(image, index) in images"
          :key="keyPrefix + index"
          :aria-label="`View ${image.description}`"
          class="gallery-item"
          type="button"
          @click="openModal(image)"
      >
        <div class="gallery-image-wrapper">
          <img :alt="image.description" :src="image.src" class="gallery-image"/>
          <div class="gallery-overlay">
            <i aria-hidden="true" class="bi bi-zoom-in"></i>
          </div>
        </div>
        <div class="gallery-description">
          <i aria-hidden="true" class="bi bi-camera"></i>
          <span>{{ image.description }}</span>
        </div>
      </button>
    </div>

    <GalleryLightbox
        v-if="selectedImage"
        :image="selectedImage"
        @close="selectedImage = null"
    />
  </div>
</template>

<script lang="ts" setup>
import {ref} from "vue";
import GalleryLightbox from "@/components/GalleryLightbox.vue";
import type {HeroImage} from "@/types/heroImage";

interface Props {
  images: (HeroImage & { src: string })[];
  keyPrefix?: string;
}

withDefaults(defineProps<Props>(), {
  keyPrefix: "gallery-",
});

const selectedImage = ref<(HeroImage & { src: string }) | null>(null);

const openModal = (image: HeroImage & { src: string }) => {
  selectedImage.value = image;
};
</script>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.gallery-item {
  display: block;
  width: 100%;
  padding: 0;
  color: inherit;
  font: inherit;
  text-align: left;
  background: var(--bg-secondary);
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  cursor: pointer;
}

.gallery-item:hover {
  background: var(--bg-card);
  border-color: var(--border-color);
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-elevated);
}

.gallery-item:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.gallery-image-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--bg-secondary);
  position: relative;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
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
  transform: scale(1.1);
}

.gallery-description {
  padding: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 500;
}

.gallery-description i {
  color: var(--text-secondary);
  font-size: 1rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .gallery-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1rem;
  }

  .gallery-description {
    padding: 0.75rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .gallery-grid {
    grid-template-columns: 1fr;
  }
}

</style>

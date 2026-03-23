<template>
  <div>
    <div class="gallery-grid">
      <div
          v-for="(image, index) in images"
          :key="keyPrefix + index"
          class="gallery-item"
          @click="openModal(image)"
      >
        <div class="gallery-image-wrapper">
          <img :alt="image.description" :src="image.src" class="gallery-image"/>
          <div class="gallery-overlay">
            <i class="bi bi-zoom-in"></i>
          </div>
        </div>
        <div class="gallery-description">
          <i class="bi bi-camera"></i>
          <span>{{ image.description }}</span>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div
        v-if="showModal && selectedImage"
        class="modal-overlay"
        @click="closeModal"
    >
      <img
          :alt="selectedImage.description"
          :src="selectedImage.src"
          class="modal-image"
          @click.stop
      />
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent, PropType, ref} from "vue";
import {HeroImage} from "@/types/heroImage";

export default defineComponent({
  name: "GalleryComp",
  props: {
    images: {
      type: Array as PropType<(HeroImage & { src: string })[]>,
      required: true,
    },
    keyPrefix: {
      type: String,
      default: "gallery-",
    },
  },
  setup() {
    const selectedImage = ref<(HeroImage & { src: string }) | null>(null);
    const showModal = ref(false);

    const openModal = (image: HeroImage & { src: string }) => {
      selectedImage.value = image;
      showModal.value = true;
      document.body.classList.add("modal-open");
    };

    const closeModal = () => {
      showModal.value = false;
      document.body.classList.remove("modal-open");
      setTimeout(() => {
        selectedImage.value = null;
      }, 300);
    };

    return {
      selectedImage,
      showModal,
      openModal,
      closeModal,
    };
  },
});
</script>

<style scoped>
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.gallery-item {
  background: #fafafa;
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
  border: 1px solid transparent;
  cursor: pointer;
}

.gallery-item:hover {
  background: #fff;
  border-color: #e5e5e5;
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
}

.gallery-image-wrapper {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: #e5e5e5;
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
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.gallery-overlay i {
  color: white;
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
  color: #1d1d1f;
  font-size: 0.9rem;
  font-weight: 500;
}

.gallery-description i {
  color: #6e6e73;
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

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 2rem;
  cursor: pointer;
}

.modal-image {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  cursor: default;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .modal-overlay {
    padding: 1rem;
  }

  .modal-image {
    max-height: 85vh;
  }
}
</style>

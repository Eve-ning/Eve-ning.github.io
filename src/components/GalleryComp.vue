<template>
  <div>
    <div class="gallery-grid">
      <div
          v-for="(image, index) in images"
          :key="keyPrefix + index"
          class="gallery-item"
          @click="openModal(image, index)"
      >
        <div class="gallery-image-wrapper">
          <img :src="image.src" :alt="image.description" class="gallery-image"/>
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
        v-if="selectedImage"
        class="modal fade"
        :class="{ show: showModal }"
        :style="{ display: showModal ? 'block' : 'none' }"
        tabindex="-1"
        @click.self="closeModal"
    >
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">
              <i class="bi bi-camera me-2"></i>
              {{ selectedImage.description }}
            </h5>
            <button
                type="button"
                class="btn-close"
                @click="closeModal"
                aria-label="Close"
            ></button>
          </div>
          <div class="modal-body">
            <img
                :src="selectedImage.src"
                :alt="selectedImage.description"
                class="modal-image"
            />
          </div>
          <div class="modal-footer">
            <button
                type="button"
                class="btn btn-secondary"
                @click="closeModal"
            >
              <i class="bi bi-x-circle me-1"></i>
              Close
            </button>
            <a
                :href="selectedImage.src"
                :download="getFilename(selectedImageIndex)"
                class="btn btn-primary"
            >
              <i class="bi bi-download me-1"></i>
              Download
            </a>
          </div>
        </div>
      </div>
    </div>
    <div
        v-if="showModal"
        class="modal-backdrop fade show"
        @click="closeModal"
    ></div>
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
  setup(props) {
    const selectedImage = ref<(HeroImage & { src: string }) | null>(null);
    const selectedImageIndex = ref<number>(0);
    const showModal = ref(false);

    const openModal = (image: HeroImage & { src: string }, index: number) => {
      selectedImage.value = image;
      selectedImageIndex.value = index;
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

    const getFilename = (index: number) => {
      const image = props.images[index];
      // Extract a clean filename from the description
      const cleanName = image.description
          .replace(/[^a-zA-Z0-9\s]/g, "")
          .replace(/\s+/g, "-")
          .toLowerCase();
      return `${cleanName}.jpg`;
    };

    return {
      selectedImage,
      selectedImageIndex,
      showModal,
      openModal,
      closeModal,
      getFilename,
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
  transform: scale(1.05);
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
.modal {
  z-index: 1050;
}

.modal.show {
  display: block !important;
}

.modal-backdrop {
  z-index: 1040;
  background-color: rgba(0, 0, 0, 0.75);
}

.modal-content {
  border: none;
  border-radius: 12px;
  overflow: hidden;
}

.modal-header {
  background: #f5f5f7;
  border-bottom: 1px solid #e5e5e5;
  padding: 1.25rem 1.5rem;
}

.modal-title {
  font-weight: 600;
  color: #1d1d1f;
  font-size: 1.125rem;
  display: flex;
  align-items: center;
}

.modal-body {
  padding: 0;
  background: #000;
  display: flex;
  align-items: center;
  justify-content: center;
  max-height: 70vh;
}

.modal-image {
  width: 100%;
  height: auto;
  object-fit: contain;
}

.modal-footer {
  background: #f5f5f7;
  border-top: 1px solid #e5e5e5;
  padding: 1rem 1.5rem;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.btn {
  border-radius: 8px;
  font-weight: 500;
  padding: 0.5rem 1rem;
  display: inline-flex;
  align-items: center;
  transition: all 0.2s ease;
}

.btn-secondary {
  background: #6e6e73;
  border: none;
}

.btn-secondary:hover {
  background: #5a5a5f;
  transform: translateY(-1px);
}

.btn-primary {
  background: #0070f3;
  border: none;
  text-decoration: none;
  color: white;
}

.btn-primary:hover {
  background: #0051cc;
  transform: translateY(-1px);
  color: white;
}

.btn-close {
  background: transparent url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='%23000'%3e%3cpath d='M.293.293a1 1 0 011.414 0L8 6.586 14.293.293a1 1 0 111.414 1.414L9.414 8l6.293 6.293a1 1 0 01-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 01-1.414-1.414L6.586 8 .293 1.707a1 1 0 010-1.414z'/%3e%3c/svg%3e") center/1em auto no-repeat;
  opacity: 0.5;
  transition: opacity 0.2s ease;
}

.btn-close:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .modal-body {
    max-height: 60vh;
  }

  .modal-footer {
    flex-direction: column;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>

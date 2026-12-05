<template>
  <dialog
      ref="dialog"
      :aria-label="`Image preview: ${image.description}`"
      aria-modal="true"
      class="lightbox"
      @cancel.prevent="emit('close')"
      @click="closeOnBackdrop"
  >
    <button
        aria-label="Close image preview"
        class="lightbox-close"
        type="button"
        @click="emit('close')"
    >
      <i aria-hidden="true" class="bi bi-x-lg"></i>
    </button>
    <img :alt="image.description" :src="image.src" class="lightbox-image"/>
  </dialog>
</template>

<script lang="ts" setup>
import {onBeforeUnmount, onMounted, ref} from "vue";
import type {HeroImage} from "@/types/heroImage";

defineProps<{
  image: HeroImage & { src: string };
}>();

const emit = defineEmits<{
  close: [];
}>();

const dialog = ref<HTMLDialogElement | null>(null);

const closeOnBackdrop = (event: MouseEvent) => {
  if (event.target === dialog.value) emit("close");
};

onMounted(() => {
  dialog.value?.showModal();
});

onBeforeUnmount(() => {
  if (dialog.value?.open) dialog.value.close();
});
</script>

<style scoped>
.lightbox {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100vw;
  max-width: none;
  height: 100vh;
  max-height: none;
  margin: 0;
  padding: 2rem;
  border: 0;
  background: var(--bg-overlay-strong);
  cursor: pointer;
}

.lightbox-close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  display: grid;
  width: 2.75rem;
  height: 2.75rem;
  place-items: center;
  border: 1px solid rgb(237 241 242 / 32%);
  border-radius: 999px;
  background: rgb(10 25 38 / 72%);
  color: #edf1f2;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.lightbox-close:hover {
  background: rgb(10 25 38 / 92%);
  transform: scale(1.05);
}

.lightbox-close:focus-visible {
  outline: 2px solid #dfc38d;
  outline-offset: 3px;
}

.lightbox::backdrop {
  background: transparent;
}

.lightbox-image {
  max-width: 100%;
  max-height: 90vh;
  object-fit: contain;
  border-radius: 8px;
  cursor: default;
}

@media (max-width: 768px) {
  .lightbox {
    padding: 1rem;
  }

  .lightbox-close {
    top: 0.75rem;
    right: 0.75rem;
  }

  .lightbox-image {
    max-height: 85vh;
  }
}
</style>

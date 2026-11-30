<template>
  <dialog
      ref="dialog"
      aria-label="Image preview"
      aria-modal="true"
      class="lightbox"
      @cancel.prevent="emit('close')"
      @click="closeOnBackdrop"
  >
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

  .lightbox-image {
    max-height: 85vh;
  }
}
</style>

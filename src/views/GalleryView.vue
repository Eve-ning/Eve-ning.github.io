<template>
  <div>
    <HeroTextComp
        eyebrow="VISUAL ARCHIVE / SELECTED WORK"
        :taglines="['A collection of my photography, digital art, and 3D renders.']"
        title="Gallery"
    />
    <div class="container gallery-container">
      <GalleryComp :images="galleryImages"/>
    </div>
  </div>
</template>

<script lang="ts" setup>
import GalleryComp from "@/components/GalleryComp.vue";
import {GALLERY_IMAGES} from "@/data/gallery";
import HeroTextComp from "@/components/HeroTextComp.vue";

const galleryImages = GALLERY_IMAGES;
</script>

<style scoped>
.gallery-container {
  max-width: 1200px;
  padding: 1.75rem 1rem 5rem;
}

@media (max-width: 575px) {
  .gallery-container {
    padding-bottom: 3rem;
  }
}
</style>

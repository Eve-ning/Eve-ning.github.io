<template>
  <div>
    <HeroTextComp :taglines="[' A collection of my photography, digital art, and 3D renders.']" title="Gallery"/>
    <div class="container mx-auto py-5 px-4" style="max-width: 1200px;">
      <GalleryComp :images="galleryImages"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import GalleryComp from "@/components/GalleryComp.vue";
import {GALLERY_IMAGES} from "@/data/gallery";
import HeroTextComp from "@/components/HeroTextComp.vue";

const galleryImages = GALLERY_IMAGES;
</script>

<style scoped></style>

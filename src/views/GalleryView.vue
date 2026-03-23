<template>
  <div>
    <HeroTextComp :taglines="[' A collection of my photography, digital art, and 3D renders.']" title="Gallery"/>
    <div class="gallery-container">
      <GalleryComp :images="galleryImages"/>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import GalleryComp from "@/components/GalleryComp.vue";
import {GALLERY_IMAGES} from "@/data/gallery";
import HeroTextComp from "@/components/HeroTextComp.vue";

export default defineComponent({
  name: "GalleryView",
  components: {
    HeroTextComp,
    GalleryComp,
  },
  setup() {
    return {
      galleryImages: GALLERY_IMAGES,
    };
  },
});
</script>

<style scoped>
.gallery-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 4rem 2rem;
}
</style>

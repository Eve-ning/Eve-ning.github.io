<template>
  <div>
    <div class="gallery-container">
      <!-- Intro Section -->
      <div class="gallery-intro">
        <h2 class="gallery-heading">Gallery</h2>
        <p class="gallery-subheading">
          A collection of my photography, digital art, and 3D renders.
        </p>
      </div>

      <!-- Gallery Grid -->
      <GalleryComp :images="galleryImages"/>
    </div>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import GalleryComp from "@/components/GalleryComp.vue";
import {GALLERY_IMAGES} from "@/data/gallery";

export default defineComponent({
  name: "GalleryView",
  components: {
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

.gallery-intro {
  text-align: center;
  margin-bottom: 3rem;
}

.gallery-heading {
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: #1d1d1f;
  margin-bottom: 1rem;
  letter-spacing: -0.02em;
}

.gallery-subheading {
  font-size: 1.125rem;
  color: #6e6e73;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.5;
}

/* Responsive Design */
@media (max-width: 768px) {
  .gallery-container {
    padding: 2rem 1rem;
  }

  .gallery-intro {
    margin-bottom: 2rem;
  }

  .gallery-subheading {
    font-size: 1rem;
  }
}
</style>

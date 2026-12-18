<template>
  <div>
    <HeroTextComp
        :taglines="['A collection of my photography, digital art, and 3D renders.']"
        title="Gallery"
    />
    <EditorialSection
        index="01 / Selected frames"
        section-id="gallery-archive"
        title="Selected frames"
        class="editorial-container gallery-section"
    >
      <template #ornament>
        <svg aria-hidden="true" class="gallery-ornament" fill="none" viewBox="0 0 120 120">
          <path d="M17 33V17h16M87 17h16v16M17 87v16h16M87 103h16V87" stroke="currentColor"/>
          <circle cx="60" cy="60" r="31" stroke="currentColor"/>
          <path d="M29 60h62M60 29v62" opacity=".55" stroke="currentColor" stroke-dasharray="2 5"/>
          <circle cx="60" cy="29" r="2" fill="currentColor"/>
        </svg>
      </template>
      <GalleryComp :images="galleryImages"/>
    </EditorialSection>
  </div>
</template>

<script lang="ts" setup>
import GalleryComp from "@/features/gallery/GalleryComp.vue";
import EditorialSection from "@/components/EditorialSection.vue";
import {GALLERY_IMAGES} from "@/features/gallery/gallery";
import HeroTextComp from "@/components/HeroTextComp.vue";

const galleryImages = GALLERY_IMAGES;
</script>

<style scoped>
.gallery-section {
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.gallery-section :deep(.editorial-section__rail) {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
}

.gallery-section :deep(.editorial-section__title) {
  grid-column: 1;
}

.gallery-section :deep(.editorial-section__ornament) {
  grid-column: 2;
  grid-row: 1 / 3;
}

.gallery-section :deep(.editorial-section__ornament svg) {
  width: 72px;
  margin: 0;
}
</style>

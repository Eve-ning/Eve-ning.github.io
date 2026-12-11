<template>
  <div>
    <HeroTextComp
        eyebrow="VISUAL ARCHIVE / SELECTED WORK"
        :taglines="['A collection of my photography, digital art, and 3D renders.']"
        section="gallery"
        title="Gallery"
    />
    <EditorialSection
        index="01 / Selected frames"
        section-id="gallery-archive"
        title="Selected frames"
        class="editorial-container"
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
import GalleryComp from "@/components/GalleryComp.vue";
import EditorialSection from "@/components/EditorialSection.vue";
import {GALLERY_IMAGES} from "@/data/gallery";
import HeroTextComp from "@/components/HeroTextComp.vue";

const galleryImages = GALLERY_IMAGES;
</script>

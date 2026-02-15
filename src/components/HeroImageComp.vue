<template>
  <div class="row mt-0 ms-0 me-0 mb-5 border-bottom shadow-sm">
    <div class="col-12 col-md-4 m-auto text-center">
      <h1>{{ title }}</h1>
      <p>{{ randomImage.description }}</p>
      <p class="text-secondary mt-auto">
        All images are by me!
      </p>
    </div>
    <div class="col-12 col-md-8 h-100">
      <img :src="randomImage.src" alt="Background Image" class="img-fluid"/>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import heroImagesStore from "@/store/heroImages";
import {HeroImage} from "@/types/heroImage";

export default defineComponent({
  name: "HeroImageComp",
  props: {
    title: String,
  },
  data(): {
    randomImage: HeroImage & { src: string };
  } {
    return {
      randomImage: { description: "", src: "" },
    };
  },
  beforeMount(): void {
    this.randomImage = heroImagesStore.getters.getRandomImage();
  },
});
</script>

<style scoped></style>

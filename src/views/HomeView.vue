<template>
  <div>
    <BaseImageComp title="Good Evening." />
    <div class="container">
      <div class="row">
        <HeaderComp subtitle="Thanks for visiting!">o wo)n~</HeaderComp>
      </div>
      <div class="row">
        <div class="col">
          <h1>Who Am I?</h1>
          <div class="border-start ps-3 mt-4 border-3">
            <p>
              You may have heard of me from
              <a href="https://osu.ppy.sh/" class="text-decoration-none"
                >osu!mania</a
              >. I'm a mapper there
            </p>
            <p>
              I'm a <span class="fw-bold">Data Magician</span>! I have a passion
              in transforming data!
            </p>
            <p>I too enjoy designing & photography on the side :D</p>
          </div>
          <h2>More details on the top navigation bar!</h2>
          <p>Many pages are still under construction, please wait o wo)'</p>
        </div>
        <div class="col">
          <HomeTopicsComp class="border-bottom" :title="title" :content="content" />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import HomeTopicsComp from "@/components/Home/HomeEventsComp.vue";
import HeaderComp from "@/components/HeaderComp.vue";
import BaseImageComp from "@/components/BaseImageComp.vue";

export default defineComponent({
  components: {
    BaseImageComp,
    HeaderComp,
    HomeTopicsComp,
  },
  data(): { title: string; content: string } {
    return {
      title: "About me",
      // language=HTML
      content: `
      I'm an AI & ML data scientist from Singapore</br>
      Enjoying programming & 3D art on the side.</br>
      `,
    };
  },
});
</script>

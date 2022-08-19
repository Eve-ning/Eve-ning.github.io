<template>
  <div>
    <div class="row border-bottom border-4">
      <h1>News!</h1>
    </div>

    <div class="row py-3">
      <div class="col">
        <HomeEvent :events="standardEvents" />
      </div>
    </div>
    <div class="row py-3">
      <div class="col">
        <h2>VSRG</h2>
        <HomeEvent :events="vsrgEvents" />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import HomeEvent from "@/components/Home/HomeEvent.vue";
import { defineComponent } from "vue";

export default defineComponent({
  name: "HomeEvents",
  components: { HomeEvent },
  data(): {
    standardEvents: Array<{ href: string; title: string }>;
    vsrgEvents: Array<{ href: string; title: string }>;
  } {
    return {
      standardEvents: [
        { href: "#", title: "I am in the midst of a house renovation, things will be slow!" },
        { href: "#", title: "I am on internship as an AI Scientist o wo)b" },
        { href: "#", title: "Reservist is done :D" },
        { href: "#", title: "Reservist, see you soon!" }
      ],
      vsrgEvents: [
        {
          href: "https://osu.ppy.sh/beatmapsets/1825212#mania/3745767",
          title: "Japanese Soul Brothers Released! Thanks for the support ' w')9",
        },
        {
          href: "/#/release",
          title: "Added 3 more maps to express",
        },
        {
          href: "/#/release",
          title: "New Map Pack: express",
        },
        {
          href: "https://osu.ppy.sh/beatmapsets/1647221#mania/3362200",
          title: "Shinbatsu Ranked!",
        },
        {
          href: "https://share.streamlit.io/eve-ning/streamlit-example/analysis.py",
          title: "re:amber deployed on Streamlit!",
        },
        {
          href: "https://osu.ppy.sh/beatmapsets/1188950#mania/2477481",
          title: "xi - PEACE BREAKER Loved!",
        },
      ],
    };
  },
});
</script>

<style scoped></style>

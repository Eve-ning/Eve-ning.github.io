<template>
  <div>
    <div class="container">
      <div class="row g-5">
        <h1>Major Projects</h1>
        <div v-for="proj of major" :key="proj.link" class="col-6 border-bottom">
          <h2>
            <a
                :href="proj.link"
                class="text-decoration-none fw-bold"
                v-html="proj.title"
            />
          </h2>
          <div v-html="proj.body"/>
        </div>
      </div>

      <SeparatorComp/>

      <div class="row g-5">
        <h1>Other Projects</h1>
        <div
            v-for="proj of minor"
            :key="proj.link"
            class="col-12 border-bottom"
        >
          <h4>
            <a
                :href="proj.link"
                class="text-decoration-none fw-bold"
                v-html="proj.body"
            />
          </h4>
        </div>
      </div>

      <SeparatorComp/>
    </div>
  </div>
</template>

<script>
import {defineComponent} from "vue";
import store from "@/store/projects";
import SeparatorComp from "@/components/Common/SeparatorComp.vue";

export default defineComponent({
  name: "ProjectsContentComp",
  components: {SeparatorComp},
  computed: {
    // motive() { return store.state.motive },
    major() {
      return store.state.major;
    },
    minor() {
      return store.state.minor;
    },
  },
});
</script>

<style scoped></style>

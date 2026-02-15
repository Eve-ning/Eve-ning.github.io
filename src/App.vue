<template>
  <div id="app" class="d-flex flex-column min-vh-100 m-0 p-0">
    <NavComp/>
    <main class="flex-grow-1">
      <router-view v-slot="{ Component }">
        <component :is="Component"/>
      </router-view>
    </main>
    <FooterComp/>
  </div>
</template>

<script>
import NavComp from "@/components/NavComp.vue";
import FooterComp from "@/components/FooterComp.vue";

export default {
  components: {FooterComp, NavComp},
};
</script>

<style>
#app {
  font-family: "Segoe UI", serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  background: rgb(250, 250, 250);
}

#nav a {
  font-weight: bold;
  color: #2c3e50;
}

h1,
h2,
h3,
h4,
h5 {
  font-family: "Cambria", serif;
}
</style>

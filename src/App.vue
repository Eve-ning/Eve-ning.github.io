<template>
  <div id="app" class="d-flex flex-column min-vh-100 m-0 p-0">
    <NavComp/>
    <main class="flex-grow-1">
      <router-view v-slot="{ Component }">
        <keep-alive>
          <transition mode="out-in" name="fade">
            <component :is="Component"/>
          </transition>
        </keep-alive>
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

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

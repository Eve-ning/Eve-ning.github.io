<template>
  <div class="col text-end sticky-top pt-5 pl-0 ml-0">
    <h1 class="text-secondary">Articles</h1>
    <ul class="list-group g-2" v-for="ix in blogTitles.length" :key="ix" >
      <router-link class="btn shadow-sm btn-outline-secondary m-1 link"
          :class="{ active : ixIsCurrent(blogTitles.length - ix) }"
          :to="ixToLink(blogTitles.length - ix)">
        {{blogTitles[blogTitles.length - ix]}}</router-link>
    </ul>
  </div>
</template>

<script lang="ts">
import {defineComponent} from "vue";
import store from "@/store/blog";

export default defineComponent({
  name: "BlogNavComp",
  methods: {
    setIx(i: number){
      store.dispatch('setBlogIx', i)
    },
    ixToLink(ix: number) : string{
      return "/blog/" + ("00" + ix).slice(-3) + "/"
    },
    ixIsCurrent(ix:number) : boolean{
      return ix === this.currentPageIx;
    }
  },
  computed: {
    blogTitles() : Array<string> {
      return store.state.blogTitles;
    },
    currentPageIx(): number {
      return this.$route.meta.ix as number;
    }
  },
});
</script>

<style scoped>
.link {
  text-align: end;
}

</style>

<template xmlns="http://www.w3.org/1999/xhtml">
  <div>
    <BaseImageComp title="Blog" />
    <div class="container-fluid">
      <div class="row py-4">
        <div class="col-lg-3 col-12 border p-5">
          <BlogNavComp />
        </div>
        <div class="col-lg-7 col-12 border p-5">
          <BlogContentComp />
        </div>
      </div>
    </div>
  </div>
</template>
<script>

import BaseImageComp from "@/components/BaseImageComp.vue";
import BlogContentComp from "@/components/Blog/BlogContentComp.vue";
import BlogNavComp from "@/components/Blog/BlogNavComp.vue";
export default {
  components: { BlogNavComp, BlogContentComp, BaseImageComp, },
};
</script>

<style scoped></style>

import { createRouter, createWebHashHistory } from "vue-router";
import blogRoute from "@/router/blog";
import routes from "@/router/app";

routes.push(blogRoute);
const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;

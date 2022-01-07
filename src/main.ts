import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import blogStore from "./store/blog";
import projectStore from "./store/projects";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import FontAwesomeIcon from "@/fa-icons.ts";


import { dom } from "@fortawesome/fontawesome-svg-core";
import rgStore from "@/store/vsrgs";

dom.watch();
createApp(App)
  .component("font-awesome-icon", FontAwesomeIcon)
  .use(blogStore)
  .use(projectStore)
  .use(rgStore)
  .use(router)
  .mount("#app");

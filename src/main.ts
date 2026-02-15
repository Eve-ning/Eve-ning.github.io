import {createApp} from "vue";
import App from "./App.vue";
import router from "./router";
import projectStore from "./store/projects";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import FontAwesomeIcon from "@/fa-icons";


import {dom} from "@fortawesome/fontawesome-svg-core";
import patternStore from "@/store/vsrgs";

dom.watch();
createApp(App)
    .component("font-awesome-icon", FontAwesomeIcon)
    .use(projectStore)
    .use(patternStore)
    .use(router)
    .mount("#app");

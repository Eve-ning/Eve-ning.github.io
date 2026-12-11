import {createApp} from "vue";
import App from "./App.vue";
import router from "./router";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap";
import FontAwesomeIcon from "@/fa-icons";
import "./assets/theme.css";
import "./assets/editorial.css";


import {dom} from "@fortawesome/fontawesome-svg-core";

dom.watch();
createApp(App)
    .component("font-awesome-icon", FontAwesomeIcon)
    .use(router)
    .mount("#app");

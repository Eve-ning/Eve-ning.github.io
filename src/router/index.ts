import {createRouter, createWebHashHistory} from "vue-router";
import routes from "@/router/app";
import releaseRoute from "@/router/release";

routes.push(releaseRoute)
const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router;

import {createRouter, createWebHashHistory, RouteRecordRaw} from "vue-router";
import HomeView from "@/views/HomeView.vue";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "Home",
        component: HomeView,
    },
    {
        path: "/projects",
        name: "Projects",
        component: () => import("@/views/ProjectsView.vue"),
    },
    {
        path: "/vsrgs",
        name: "Vsrgs",
        component: () => import("@/views/VsrgsView.vue"),
    },
    {
        path: "/express",
        name: "Express",
        component: () => import("@/views/ExpressView.vue"),
    },
];

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router;

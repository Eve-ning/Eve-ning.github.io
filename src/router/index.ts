import {createRouter, createWebHistory, RouteRecordRaw} from "vue-router";
import HomeView from "@/views/HomeView.vue";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "Home",
        component: HomeView,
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
    {
        path: "/gallery",
        name: "Gallery",
        component: () => import("@/views/GalleryView.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),
    routes,
});

export default router;

import {nextTick} from "vue";
import {createRouter, createWebHistory, RouteRecordRaw} from "vue-router";
import HomeView from "@/views/HomeView.vue";
import {recordPageEntry} from "@/composables/pageMotion";

const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "Home",
        component: HomeView,
    },
    {
        path: "/vsrg/pattern",
        name: "Vsrgs",
        component: () => import("@/views/Vsrg.PatternView.vue"),
    },
    {
        path: "/vsrg/express",
        name: "Express",
        component: () => import("@/views/Vsrg.ExpressView.vue"),
    },
    {
        path: "/gallery",
        name: "Gallery",
        component: () => import("@/views/GalleryView.vue"),
    },
    {
        path: "/design-system",
        name: "DesignSystem",
        component: () => import("@/views/DesignSystemView.vue"),
    },
    {
        path: "/projects/frmodel",
        name: "FRModel",
        component: () => import("@/views/FRModelView.vue"),
    },
    {
        path: "/blog",
        name: "Blog",
        component: () => import("@/views/BlogView.vue"),
    },
    {
        path: "/blog/:id",
        name: "BlogPost",
        component: () => import("@/views/BlogPostView.vue"),
    },
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});

let finishViewTransition: (() => void) | null = null;

router.beforeResolve((to, from) => {
    const canAnimate = typeof document.startViewTransition === "function"
        && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        && from.matched.length > 0
        && to.path !== from.path;
    if (!canAnimate) return;

    return new Promise<void>(resolve => {
        document.startViewTransition(() => {
            resolve();
            return new Promise<void>(done => {
                finishViewTransition = done;
            });
        });
    });
});

router.afterEach(async (to, from, failure) => {
    if (!failure && (from.matched.length === 0 || to.path !== from.path)) recordPageEntry(to.path);
    if (!finishViewTransition) return;
    const finish = finishViewTransition;
    finishViewTransition = null;
    await nextTick();
    finish();
});

export default router;

import {RouteRecordRaw} from "vue-router";
import HomeView from "@/views/HomeView.vue";


const routes: Array<RouteRecordRaw> = [
    {
        path: "/",
        name: "Home",
        component: HomeView,
    },
];

const pascalNames: Array<string> = [
    "Projects",
    "Vsrgs",
    "Programming",
    "Art",
    "About",
    "Contact",
    "Release",
    "Test",
];
for (const pascal of pascalNames) {
    const kebab: string = pascal
        .replace(/(?:^|\.?)([A-Z])/g, function (x, y) {
            return "-" + y.toLowerCase();
        })
        .replace(/^-/, "");
    routes.push({
        path: "/" + kebab.toString(),
        name: pascal,
        component: () => import("@/views/" + pascal + "View.vue"),
    });
}
export default routes;

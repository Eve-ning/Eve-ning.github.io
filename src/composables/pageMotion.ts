import {ref} from "vue";

export const pageMotionEntry = ref<"first" | "return">("first");

const visitedPaths = new Set<string>();
let storageAvailable = true;

export const recordPageEntry = (path: string): void => {
    const key = `page-motion:${path.replace(/\/+$/, "") || "/"}`;
    let visited = visitedPaths.has(key);

    if (storageAvailable) {
        try {
            visited = visited || sessionStorage.getItem(key) === "seen";
            sessionStorage.setItem(key, "seen");
        } catch (error) {
            storageAvailable = false;
            console.warn("Page animation history is unavailable for this tab:", error);
        }
    }

    visitedPaths.add(key);
    pageMotionEntry.value = visited ? "return" : "first";
};

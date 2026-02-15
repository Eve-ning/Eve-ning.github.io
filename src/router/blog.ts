import { RouteRecordRaw } from "vue-router";
import store from "@/store/blog";

/**
 * Converts a number to a zero-padded 3-digit string
 * @param index - The number to format (e.g., 0 -> "000", 42 -> "042")
 */
function formatBlogIndex(index: number): string {
  return index.toString().padStart(3, "0");
}

const blogTitles = store.state.blogTitles;
const latestBlogIndex = blogTitles.length - 1;

/**
 * Creates child routes for each blog post
 */
function createBlogChildRoutes(): RouteRecordRaw[] {
  return blogTitles.map((title, index) => {
    const formattedIndex = formatBlogIndex(index);
    return {
      name: formattedIndex,
      path: `/blog/${formattedIndex}`,
      component: () => import(`@/views/Blog/Blog${formattedIndex}View.vue`),
      meta: {
        ix: index,
        title,
      },
    };
  });
}

const blogRoute: RouteRecordRaw = {
  path: "/blog",
  name: "Blog",
  component: () => import("@/views/BlogView.vue"),
  children: createBlogChildRoutes(),
  redirect: `/blog/${formatBlogIndex(latestBlogIndex)}`,
};

export default blogRoute;

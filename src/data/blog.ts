import {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";
import * as yaml from "js-yaml";

/**
 * List of blog post IDs (markdown filenames without .md extension)
 */
const BLOG_POST_IDS = [
    "2000-01-01-all-my-old-websites",
    "2000-01-01-hello-world",
    "2018-03-23-amber",
    "2019-03-31-ppshift",
    "2019-05-26-SV-Crash-Course-LaTeX",
    "2019-08-04-vsrgtools",
    "2020-02-23-website-jekyll",
    "2020-06-16-reamber",
    "2020-07-29-aleph0",
    "2020-12-21-numpy-as-strided-guide",
    "2021-03-01-django-reamberpy",
    "2021-06-15-arxscore",
    "2021-07-25-website-html",
    "2021-08-02-website-vue-1",
    "2021-11-06-monkeydance",
    "2021-11-16-jio",
    "2021-12-20-website-vue-2",
    "2023-06-16-estimate-difficulty-of-vsrg-difficulty-estimate",
    "2023-10-01-opal",
    "2023-10-13-glcm-cupy",
    "2023-12-03-website-svelte",
    "2024-01-01-osu-data",
    "2024-03-23-reamberpy",
    "2024-05-22-streamlit-reamberpy",
    "2024-06-17-thoughts-on-statistically-understanding-tournament-difficulty",
    "2024-07-06-frml",
    "2024-07-07-lapis-lazuli",
    "2024-07-10-frdc",
    "2024-07-25-how-to-detect-if-docker-mysql-is-done-initializing",
    "2024-07-25-osu-dataset",
    "2024-07-26-opal-v2",
    "2024-10-04-hitsounds",
    "2025-01-05-sdk",
    "2025-12-21-poison-srs-end-game"
];


/**
 * Parses frontmatter from markdown content
 */
function parseFrontmatter(markdown: string): { data: Record<string, unknown>; content: string } {
    const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = markdown.match(frontmatterRegex);

    if (!match) return {data: {}, content: markdown};

    try {
        const data = yaml.load(match[1]) as Record<string, unknown>;
        return {data, content: match[2]};
    } catch (error) {
        console.error('[Blog] Failed to parse YAML:', error);
        return {data: {}, content: markdown};
    }
}

/**
 * Extracts date from filename in format YYYY-MM-DD-title
 */
function extractDateFromFilename(filename: string): string | null {
    const match = filename.match(/^(\d{4})-(\d{2})-(\d{2})-/);
    return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
}

/**
 * Loads all blog posts from markdown files with frontmatter
 */
export const loadAllBlogPosts = async (): Promise<BlogPost[]> => {
    const posts: BlogPost[] = [];

    for (const id of BLOG_POST_IDS) {
        try {
            const response = await fetch(`${process.env.BASE_URL}blog/${id}.md`);
            if (!response.ok) continue;

            const markdown = await response.text();
            const {data, content} = parseFrontmatter(markdown);
            const date = extractDateFromFilename(id) || (data.date as string) || '1970-01-01';

            // Skip posts missing essential data
            if (!data.title) {
                console.warn(`[Blog] Skipping "${id}" - missing title or excerpt`);
                continue;
            }

            posts.push({
                id,
                title: data.title as string,
                date,
                excerpt: data.excerpt as string,
                tags: (data.tags as string[]) || [],
                type: data.type as EventCategory | undefined,
                link: data.link as string | undefined,
                content,
            });
        } catch (error) {
            console.error(`[Blog] Failed to load "${id}":`, error);
        }
    }

    // Sort by date (newest first)
    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

/**
 * Gets a single blog post by ID
 */
export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
    const posts = await loadAllBlogPosts();
    return posts.find(p => p.id === id) || null;
};

/**
 * Gets all blog posts (alias for loadAllBlogPosts)
 */
export const getBlogPosts = loadAllBlogPosts;


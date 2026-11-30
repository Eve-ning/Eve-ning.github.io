import {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";
import * as yaml from "js-yaml";

/**
 * List of blog post IDs (markdown filenames without .md extension)
 */
const BLOG_POST_IDS = [
    "2000-01-01-all-my-old-websites",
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

// Cache for blog posts metadata
let cachedPosts: BlogPost[] | null = null;
const cachedFullPosts: Map<string, BlogPost> = new Map();

/**
 * Loads blog post metadata (without full content) - fast for listing
 */
export const loadBlogPostsMetadata = async (): Promise<BlogPost[]> => {
    if (cachedPosts) return cachedPosts;

    const posts: BlogPost[] = [];

    // Fetch all posts in parallel for speed
    const fetchPromises = BLOG_POST_IDS.map(async (id) => {
        try {
            const response = await fetch(`${import.meta.env.BASE_URL}blog/${id}.md`);
            if (!response.ok) return null;

            const markdown = await response.text();
            const {data} = parseFrontmatter(markdown);
            const date = extractDateFromFilename(id) || (data.date as string) || '1970-01-01';

            // Skip posts missing essential data
            if (!data.title) {
                console.warn(`[Blog] Skipping "${id}" - missing title`);
                return null;
            }

            return {
                id,
                title: data.title as string,
                date,
                excerpt: data.excerpt as string,
                tags: (data.tags as string[]) || [],
                type: data.type as EventCategory | undefined,
                link: data.link as string | undefined,
                content: '', // Don't load content for listing
            } as BlogPost;
        } catch (error) {
            console.error(`[Blog] Failed to load "${id}":`, error);
            return null;
        }
    });

    const results = await Promise.all(fetchPromises);
    posts.push(...results.filter((p): p is BlogPost => p !== null));

    // Sort by date (newest first)
    cachedPosts = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return cachedPosts;
}

/**
 * Loads all blog posts from markdown files with frontmatter (includes full content)
 */
export const loadAllBlogPosts = async (): Promise<BlogPost[]> => {
    const posts: BlogPost[] = [];

    // Fetch all posts in parallel for speed
    const fetchPromises = BLOG_POST_IDS.map(async (id) => {
        try {
            const response = await fetch(`${import.meta.env.BASE_URL}blog/${id}.md`);
            if (!response.ok) return null;

            const markdown = await response.text();
            const {data, content} = parseFrontmatter(markdown);
            const date = extractDateFromFilename(id) || (data.date as string) || '1970-01-01';

            // Skip posts missing essential data
            if (!data.title) {
                console.warn(`[Blog] Skipping "${id}" - missing title`);
                return null;
            }

            const post = {
                id,
                title: data.title as string,
                date,
                excerpt: data.excerpt as string,
                tags: (data.tags as string[]) || [],
                type: data.type as EventCategory | undefined,
                link: data.link as string | undefined,
                content,
            } as BlogPost;

            cachedFullPosts.set(id, post);
            return post;
        } catch (error) {
            console.error(`[Blog] Failed to load "${id}":`, error);
            return null;
        }
    });

    const results = await Promise.all(fetchPromises);
    posts.push(...results.filter((p): p is BlogPost => p !== null));

    // Sort by date (newest first)
    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

/**
 * Gets a single blog post by ID with full content
 */
export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
    // Check cache first
    if (cachedFullPosts.has(id)) {
        return cachedFullPosts.get(id)!;
    }

    // Fetch individual post
    try {
        const response = await fetch(`${import.meta.env.BASE_URL}blog/${id}.md`);
        if (!response.ok) return null;

        const markdown = await response.text();
        const {data, content} = parseFrontmatter(markdown);
        const date = extractDateFromFilename(id) || (data.date as string) || '1970-01-01';

        if (!data.title) return null;

        const post = {
            id,
            title: data.title as string,
            date,
            excerpt: data.excerpt as string,
            tags: (data.tags as string[]) || [],
            type: data.type as EventCategory | undefined,
            link: data.link as string | undefined,
            content,
        } as BlogPost;

        cachedFullPosts.set(id, post);
        return post;
    } catch (error) {
        console.error(`[Blog] Failed to load "${id}":`, error);
        return null;
    }
};

/**
 * Gets all blog posts metadata (fast, for listing - no full content)
 */
export const getBlogPosts = loadBlogPostsMetadata;

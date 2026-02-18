import {BlogPost} from "@/types/blog";
import * as yaml from "js-yaml";

/**
 * Parses frontmatter from markdown content
 * Compatible with browser environments (no Buffer dependency)
 */
function parseFrontmatter(markdown: string): { data: Record<string, unknown>; content: string } {
    const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = markdown.match(frontmatterRegex);

    if (!match) {
        return {data: {}, content: markdown};
    }

    try {
        const data = yaml.load(match[1]) as Record<string, unknown>;
        return {data, content: match[2]};
    } catch (error) {
        console.error('[Blog] Failed to parse YAML:', error);
        return {data: {}, content: markdown};
    }
}

/**
 * List of blog post IDs (markdown filenames without .md extension)
 * Add new post IDs here after creating the markdown file with frontmatter
 */
const BLOG_POST_IDS = [
    "2025-12-21-poison-srs-end-game"
];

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

            // Validate required fields
            if (!data.title || !data.date || !data.excerpt) {
                console.warn(`[Blog] Post "${id}" missing required frontmatter`);
                continue;
            }

            posts.push({
                id,
                title: data.title as string,
                date: data.date as string,
                excerpt: data.excerpt as string,
                tags: (data.tags as string[]) || [],
                content,
            });
        } catch (error) {
            console.error(`[Blog] Failed to load "${id}":`, error);
        }
    }

    // Sort by date (newest first)
    posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return posts;
};

/**
 * Gets all blog posts
 */
export const getBlogPosts = async (): Promise<BlogPost[]> => {
    return await loadAllBlogPosts();
};

/**
 * Gets a single blog post by ID
 */
export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
    const posts = await loadAllBlogPosts();
    return posts.find(p => p.id === id) || null;
};


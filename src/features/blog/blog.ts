import type {BlogPost} from "./blog.types";
import {EventCategory} from "@/types/event";
import {parseFrontmatter} from "@/content/frontmatter.mjs";
import {getBlogMetadata} from "@/content/blogMetadata.mjs";

type Frontmatter = Record<string, unknown>;

interface ParsedMarkdown {
    metadata: Frontmatter;
    content: string;
}

const cachedPosts = new Map<string, BlogPost>();
let cachedPostList: BlogPost[] | null = null;
let pendingPostList: Promise<BlogPost[]> | null = null;

const getPostUrl = (id: string): string => `${import.meta.env.BASE_URL}blog/${id}.md`;

const parseMarkdown = (markdown: string): ParsedMarkdown => {
    const parsed = parseFrontmatter(markdown);
    if (parsed.status === "invalid") console.error("[Blog] Failed to parse YAML frontmatter:", parsed.error);
    return {metadata: parsed.status === "ok" ? parsed.metadata : {}, content: parsed.content};
};

const getCategory = (value: unknown): EventCategory | undefined =>
    Object.values(EventCategory).find(category => category === value);

const createBlogPost = (id: string, markdown: string, includeContent: boolean): BlogPost | null => {
    const {metadata, content} = parseMarkdown(markdown);
    const post = getBlogMetadata(id, metadata);

    if (!post.title) {
        console.warn(`[Blog] Skipping "${id}" - missing title`);
        return null;
    }

    return {
        ...post,
        type: getCategory(post.type),
        content: includeContent ? content : "",
    };
};

const fetchBlogPost = async (id: string, includeContent: boolean): Promise<BlogPost | null> => {
    try {
        const response = await fetch(getPostUrl(id));
        if (!response.ok) return null;

        const markdown = await response.text();
        return createBlogPost(id, markdown, includeContent);
    } catch (error) {
        console.error(`[Blog] Failed to load "${id}":`, error);
        return null;
    }
};

export const loadBlogPostsMetadata = async (): Promise<BlogPost[]> => {
    if (cachedPostList) return cachedPostList;
    if (pendingPostList) return pendingPostList;

    pendingPostList = fetch(`${import.meta.env.BASE_URL}blog-index.json`)
        .then(async response => {
            if (!response.ok) {
                throw new Error(`Failed to load blog index (${response.status} ${response.statusText}).`);
            }
            const posts: BlogPost[] = await response.json();
            cachedPostList = posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            return cachedPostList;
        })
        .catch(error => {
            console.error("[Blog] Failed to load post index:", error);
            throw error;
        })
        .finally(() => {
            pendingPostList = null;
        });

    return pendingPostList;
};

export const getBlogPost = async (id: string): Promise<BlogPost | null> => {
    const cachedPost = cachedPosts.get(id);
    if (cachedPost) return cachedPost;

    const post = await fetchBlogPost(id, true);
    if (post) cachedPosts.set(id, post);
    return post;
};

export const getBlogPosts = loadBlogPostsMetadata;

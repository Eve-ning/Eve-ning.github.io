import * as yaml from "js-yaml";
import type {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";

type Frontmatter = Record<string, unknown>;

interface ParsedMarkdown {
    metadata: Frontmatter;
    content: string;
}

const cachedPosts = new Map<string, BlogPost>();
let cachedPostList: BlogPost[] | null = null;
let pendingPostList: Promise<BlogPost[]> | null = null;

const getPostUrl = (id: string): string => `${import.meta.env.BASE_URL}blog/${id}.md`;

const isRecord = (value: unknown): value is Frontmatter =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const parseMarkdown = (markdown: string): ParsedMarkdown => {
    const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
    if (!match) return {metadata: {}, content: markdown};

    try {
        const parsed = yaml.load(match[1]);
        return {
            metadata: isRecord(parsed) ? parsed : {},
            content: match[2],
        };
    } catch (error) {
        console.error("[Blog] Failed to parse YAML frontmatter:", error);
        return {metadata: {}, content: match[2]};
    }
};

const getString = (value: unknown): string | undefined =>
    typeof value === "string" ? value : undefined;

const extractDate = (id: string, metadata: Frontmatter): string => {
    const filenameDate = id.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1];
    return filenameDate ?? getString(metadata.date) ?? "1970-01-01";
};

const getCategory = (value: unknown): EventCategory | undefined =>
    Object.values(EventCategory).find(category => category === value);

const createBlogPost = (id: string, markdown: string, includeContent: boolean): BlogPost | null => {
    const {metadata, content} = parseMarkdown(markdown);
    const title = getString(metadata.title);

    if (!title) {
        console.warn(`[Blog] Skipping "${id}" - missing title`);
        return null;
    }

    return {
        id,
        title,
        date: extractDate(id, metadata),
        excerpt: getString(metadata.excerpt) ?? "",
        tags: Array.isArray(metadata.tags)
            ? metadata.tags.filter((tag): tag is string => typeof tag === "string")
            : [],
        type: getCategory(metadata.type),
        link: getString(metadata.link),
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

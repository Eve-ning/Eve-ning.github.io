import * as yaml from "js-yaml";
import type {BlogPost} from "@/types/blog";
import {EventCategory} from "@/types/event";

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
    "2025-12-21-poison-srs-end-game",
];

type Frontmatter = Record<string, unknown>;

interface ParsedMarkdown {
    metadata: Frontmatter;
    content: string;
}

const cachedPosts = new Map<string, BlogPost>();
let cachedPostList: BlogPost[] | null = null;
let pendingPostList: Promise<BlogPost[]> | null = null;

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
        const response = await fetch(`${import.meta.env.BASE_URL}blog/${id}.md`);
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

    pendingPostList = Promise.all(BLOG_POST_IDS.map(id => fetchBlogPost(id, false)))
        .then(posts => {
            cachedPostList = posts.filter((post): post is BlogPost => post !== null)
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            return cachedPostList;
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

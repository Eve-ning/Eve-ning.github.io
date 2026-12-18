import {EventCategory} from '@/types/event';

/**
 * Blog post metadata and content
 */
export interface BlogPost {
    /** Unique identifier (must match markdown filename) */
    id: string;
    /** Post title */
    title: string;
    /** Publication date in YYYY-MM-DD format */
    date: string;
    /** Short description for blog listing */
    excerpt: string;
    /** Markdown content, loaded only when opening a post */
    content?: string;
    /** Categorization tags */
    tags: string[];
    /** Blog post type/category (optional) */
    type?: EventCategory;
    /** External link (optional) */
    link?: string;
}

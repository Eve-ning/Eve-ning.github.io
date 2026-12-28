export function getBlogMetadata(id: string, metadata: Record<string, unknown>): {
    id: string;
    title: string;
    date: string;
    excerpt: string;
    tags: string[];
    type?: string;
    link?: string;
};

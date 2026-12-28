import {getBlogDate} from "./blogDate.mjs";

export const getBlogMetadata = (id, metadata) => {
    const string = value => typeof value === "string" ? value : undefined;
    return {
        id,
        title: string(metadata.title)?.trim() ?? "",
        date: getBlogDate(id, metadata) ?? "1970-01-01",
        excerpt: string(metadata.excerpt) ?? "",
        tags: Array.isArray(metadata.tags) ? metadata.tags.filter(tag => typeof tag === "string") : [],
        type: string(metadata.type),
        link: string(metadata.link),
    };
};

export const getBlogDate = (id, metadata) => {
    const date = id.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1] ?? metadata.date;
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
        return date.toISOString().slice(0, 10);
    }
    return typeof date === "string" ? date : null;
};

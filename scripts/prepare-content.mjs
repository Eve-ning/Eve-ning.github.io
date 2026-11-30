import {readdir, readFile, stat, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import * as yaml from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDirectory = path.join(root, "public", "blog");
const galleryDirectory = path.join(root, "src", "assets", "gallery");
const galleryManifestPath = path.join(root, "src", "content", "gallery.json");
const blogIndexPath = path.join(blogDirectory, "index.json");
const validCategories = new Set([
    "general",
    "vsrg",
    "game",
    "programming",
    "project",
    "achievement",
]);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const errors = [];

const isRecord = value => typeof value === "object" && value !== null && !Array.isArray(value);

const parseDate = (id, metadata) => {
    const filenameDate = id.match(/^(\d{4}-\d{2}-\d{2})-/)?.[1];
    const date = filenameDate ?? metadata.date;
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
        return date.toISOString().slice(0, 10);
    }

    return typeof date === "string" ? date : null;
};

const readBlogPosts = async () => {
    const posts = [];
    const filenames = (await readdir(blogDirectory))
        .filter(filename => filename.toLowerCase().endsWith(".md"))
        .sort();

    for (const filename of filenames) {
        const id = filename.slice(0, -3);
        const markdown = await readFile(path.join(blogDirectory, filename), "utf8");
        const match = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);

        if (!match) {
            errors.push(`${filename}: missing YAML frontmatter.`);
            continue;
        }

        let metadata;
        try {
            metadata = yaml.load(match[1]);
        } catch (error) {
            errors.push(`${filename}: invalid YAML frontmatter (${error.message}).`);
            continue;
        }

        if (!isRecord(metadata)) {
            errors.push(`${filename}: frontmatter must be a YAML object.`);
            continue;
        }

        const title = typeof metadata.title === "string" ? metadata.title.trim() : "";
        if (!title) errors.push(`${filename}: add a non-empty "title".`);

        const date = parseDate(id, metadata);
        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
            errors.push(`${filename}: use a YYYY-MM-DD date in the filename or frontmatter.`);
        }

        if (metadata.excerpt !== undefined && typeof metadata.excerpt !== "string") {
            errors.push(`${filename}: "excerpt" must be a string.`);
        }

        const tags = metadata.tags ?? [];
        if (!Array.isArray(tags) || !tags.every(tag => typeof tag === "string")) {
            errors.push(`${filename}: "tags" must be a list of strings.`);
        }

        if (metadata.type !== undefined && !validCategories.has(metadata.type)) {
            errors.push(`${filename}: unknown type "${metadata.type}".`);
        }

        if (metadata.link !== undefined && typeof metadata.link !== "string") {
            errors.push(`${filename}: "link" must be a string.`);
        }

        posts.push({
            id,
            title,
            date: date ?? "1970-01-01",
            excerpt: metadata.excerpt ?? "",
            tags,
            ...(metadata.type ? {type: metadata.type} : {}),
            ...(metadata.link ? {link: metadata.link} : {}),
        });
    }

    return posts.sort((a, b) => b.date.localeCompare(a.date));
};

const validateGallery = async () => {
    let entries;
    try {
        entries = JSON.parse(await readFile(galleryManifestPath, "utf8"));
    } catch (error) {
        errors.push(`Gallery manifest could not be read: ${error.message}.`);
        return;
    }

    if (!Array.isArray(entries)) {
        errors.push("src/content/gallery.json must contain a list.");
        return;
    }

    const filenames = new Set();
    for (const [index, entry] of entries.entries()) {
        if (!isRecord(entry) || typeof entry.filename !== "string" || typeof entry.description !== "string") {
            errors.push(`Gallery entry ${index + 1} needs a filename and description.`);
            continue;
        }

        if (path.basename(entry.filename) !== entry.filename || !imageExtensions.has(path.extname(entry.filename).toLowerCase())) {
            errors.push(`Gallery entry ${index + 1} has an invalid image filename "${entry.filename}".`);
            continue;
        }

        if (filenames.has(entry.filename)) errors.push(`Gallery image "${entry.filename}" is listed more than once.`);
        filenames.add(entry.filename);

        try {
            if (!(await stat(path.join(galleryDirectory, entry.filename))).isFile()) {
                errors.push(`Gallery image "${entry.filename}" is not a file.`);
            }
        } catch {
            errors.push(`Gallery image "${entry.filename}" does not exist in src/assets/gallery.`);
        }

        if (!entry.description.trim()) errors.push(`Gallery image "${entry.filename}" needs a description.`);
    }

    const assets = (await readdir(galleryDirectory)).filter(filename =>
        imageExtensions.has(path.extname(filename).toLowerCase()));
    for (const filename of assets) {
        if (!filenames.has(filename)) {
            errors.push(`Gallery image "${filename}" is not listed in src/content/gallery.json.`);
        }
    }
};

const posts = await readBlogPosts();
await validateGallery();

if (errors.length) {
    console.error("Content validation failed:");
    errors.forEach(error => console.error(`- ${error}`));
    process.exitCode = 1;
} else if (process.argv.includes("--check")) {
    console.log(`Content is valid: ${posts.length} blog posts and gallery entries are ready.`);
} else {
    await writeFile(blogIndexPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
    console.log(`Prepared metadata for ${posts.length} blog posts.`);
}

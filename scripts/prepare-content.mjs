import {readdir, readFile, stat, unlink, writeFile} from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import * as yaml from "js-yaml";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDirectory = path.join(root, "public", "blog");
const galleryDirectory = path.join(root, "src", "assets", "gallery");
const galleryManifestPath = path.join(root, "src", "content", "gallery.json");
const homeFeedDirectory = path.join(root, "src", "content", "home-feed");
const blogIndexPath = path.join(root, "public", "blog-index.json");
const legacyBlogIndexPath = path.join(blogDirectory, "index.json");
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

const isHttpUrl = value => {
    try {
        return ["http:", "https:"].includes(new URL(value).protocol);
    } catch {
        return false;
    }
};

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

const validateHomeFeed = async () => {
    const files = [];
    const visitDirectory = async directory => {
        let entries;
        try {
            entries = await readdir(directory, {withFileTypes: true});
        } catch (error) {
            errors.push(`Home feed directory could not be read: ${error.message}.`);
            return;
        }

        for (const entry of entries) {
            const filename = path.join(directory, entry.name);
            if (entry.isDirectory()) {
                await visitDirectory(filename);
            } else if (entry.isFile()) {
                if (path.extname(entry.name).toLowerCase() !== ".md") {
                    errors.push(`${path.relative(root, filename)}: home feed entries must be Markdown files.`);
                } else {
                    files.push(filename);
                }
            }
        }
    };
    await visitDirectory(homeFeedDirectory);

    const ids = new Set();
    for (const filename of files.sort()) {
        const relative = path.relative(homeFeedDirectory, filename).split(path.sep);
        const relativeLabel = path.relative(root, filename);
        let group;
        if (relative.length === 2 && relative[0] === "achievements") {
            group = "achievements";
            if (!/^\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(relative[1])) {
                errors.push(`${relativeLabel}: achievement filenames must use a two-digit order prefix and kebab-case name.`);
            }
        } else if (relative.length === 2 && relative[0] === "updates") {
            group = "updates";
        } else if (relative.length === 3 && relative[0] === "projects" && ["major", "other", "archive"].includes(relative[1])) {
            group = relative[1] === "major" ? "majorProjects"
                : relative[1] === "other" ? "otherProjects" : "archiveProjects";
            if (!/^\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(relative[2])) {
                errors.push(`${relativeLabel}: project filenames must use a two-digit order prefix and kebab-case name.`);
            }
        } else {
            errors.push(`${relativeLabel}: place entries in achievements, updates, projects/major, projects/other, or projects/archive.`);
            continue;
        }

        const markdown = await readFile(filename, "utf8");
        const match = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if (!match) {
            errors.push(`${relativeLabel}: missing YAML frontmatter.`);
            continue;
        }

        let metadata;
        try {
            metadata = yaml.load(match[1]);
        } catch (error) {
            errors.push(`${relativeLabel}: invalid YAML frontmatter (${error.message}).`);
            continue;
        }

        if (!isRecord(metadata)) {
            errors.push(`${relativeLabel}: frontmatter must be a YAML object.`);
            continue;
        }

        const id = typeof metadata.id === "string" ? metadata.id.trim() : "";
        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) {
            errors.push(`${relativeLabel}: add a kebab-case "id".`);
        } else if (ids.has(id)) {
            errors.push(`${relativeLabel}: duplicate home feed id "${id}".`);
        } else {
            ids.add(id);
        }

        if (typeof metadata.title !== "string" || !metadata.title.trim()) {
            errors.push(`${relativeLabel}: add a non-empty "title".`);
        }

        if (!validCategories.has(metadata.category)) {
            errors.push(`${relativeLabel}: unknown category "${metadata.category}".`);
        } else if (group.startsWith("major") || group === "otherProjects" || group === "archiveProjects") {
            if (metadata.category !== "project") {
                errors.push(`${relativeLabel}: project entries must use the "project" category.`);
            }
        }

        if (group.startsWith("major") || group === "otherProjects" || group === "archiveProjects") {
            const hasProjectMetadata = ["disciplines", "languages", "technologyGroups"]
                .some(key => metadata[key] !== undefined);
            const requiresProjectMetadata = group.startsWith("major") && hasProjectMetadata;
            for (const key of ["disciplines", "languages"]) {
                const values = metadata[key];
                if (values === undefined) {
                    if (requiresProjectMetadata) {
                        errors.push(`${relativeLabel}: featured projects need a "${key}" list.`);
                    }
                    continue;
                }
                if (!Array.isArray(values) || values.length === 0 || !values.every(value =>
                    typeof value === "string" && value.trim().length > 0)) {
                    errors.push(`${relativeLabel}: "${key}" must be a non-empty list of strings.`);
                } else if (new Set(values).size !== values.length) {
                    errors.push(`${relativeLabel}: "${key}" must not contain duplicates.`);
                }
            }
            const technologyGroups = metadata.technologyGroups;
            if (technologyGroups === undefined) {
                if (requiresProjectMetadata) {
                    errors.push(`${relativeLabel}: featured projects need "technologyGroups".`);
                }
            } else if (!Array.isArray(technologyGroups) || technologyGroups.length === 0) {
                errors.push(`${relativeLabel}: "technologyGroups" must be a non-empty list.`);
            } else {
                const labels = [];
                for (const technologyGroup of technologyGroups) {
                    if (!isRecord(technologyGroup)
                        || typeof technologyGroup.label !== "string"
                        || !technologyGroup.label.trim()
                        || !Array.isArray(technologyGroup.items)
                        || technologyGroup.items.length === 0
                        || !technologyGroup.items.every(item => typeof item === "string" && item.trim())) {
                        errors.push(`${relativeLabel}: each technology group needs a label and non-empty string items.`);
                        continue;
                    }
                    labels.push(technologyGroup.label);
                    if (new Set(technologyGroup.items).size !== technologyGroup.items.length) {
                        errors.push(`${relativeLabel}: technology group "${technologyGroup.label}" has duplicate items.`);
                    }
                }
                if (new Set(labels).size !== labels.length) {
                    errors.push(`${relativeLabel}: "technologyGroups" must not repeat group labels.`);
                }
            }
        } else if (metadata.disciplines !== undefined || metadata.languages !== undefined
            || metadata.technologyGroups !== undefined) {
            errors.push(`${relativeLabel}: project metadata is only valid for project entries.`);
        }

        let date = metadata.date;
        if (date instanceof Date && !Number.isNaN(date.getTime())) {
            date = date.toISOString().slice(0, 10);
        }
        if (date !== undefined) {
            const validDate = typeof date === "string"
                && /^\d{4}-\d{2}-\d{2}$/.test(date)
                && !Number.isNaN(Date.parse(`${date}T00:00:00Z`))
                && new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date;
            if (!validDate) {
                errors.push(`${relativeLabel}: date must be a real YYYY-MM-DD date.`);
            }
        } else if (group === "updates") {
            errors.push(`${relativeLabel}: updates need a date so they can be ordered newest first.`);
        }

        for (const key of ["link", "linkText"]) {
            if (metadata[key] !== undefined && (typeof metadata[key] !== "string" || !metadata[key].trim())) {
                errors.push(`${relativeLabel}: "${key}" must be a non-empty string.`);
            }
        }

        if (metadata.link !== undefined && typeof metadata.link === "string") {
            const validLocalLink = metadata.link.startsWith("/") && !metadata.link.startsWith("//");
            const validExternalLink = isHttpUrl(metadata.link);
            if (!validLocalLink && !validExternalLink) {
                errors.push(`${relativeLabel}: link must be a local path or an HTTP(S) URL.`);
            }
        }
    }

    return files.length;
};

const posts = await readBlogPosts();
await validateGallery();
const homeFeedEntries = await validateHomeFeed();

if (errors.length) {
    console.error("Content validation failed:");
    errors.forEach(error => console.error(`- ${error}`));
    process.exitCode = 1;
} else if (process.argv.includes("--check")) {
    console.log(`Content is valid: ${posts.length} blog posts, gallery entries, and ${homeFeedEntries} home feed entries are ready.`);
} else {
    try {
        await unlink(legacyBlogIndexPath);
    } catch (error) {
        if (error.code !== "ENOENT") throw error;
    }
    await writeFile(blogIndexPath, `${JSON.stringify(posts, null, 2)}\n`, "utf8");
    console.log(`Prepared metadata for ${posts.length} blog posts and validated ${homeFeedEntries} home feed entries.`);
}

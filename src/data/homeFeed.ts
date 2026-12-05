import MarkdownIt from "markdown-it";
import * as yaml from "js-yaml";
import type {EventItem, ProjectStackLayer} from "@/types/event";
import {EventCategory, PROJECT_STACK_LAYERS} from "@/types/event";

type RawFile = Record<string, string>;
type Metadata = Record<string, unknown>;

const markdown = new MarkdownIt({html: false, linkify: true, typographer: true});

const achievements = import.meta.glob<string>("../content/home-feed/achievements/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const updates = import.meta.glob<string>("../content/home-feed/updates/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const majorProjects = import.meta.glob<string>("../content/home-feed/projects/major/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const otherProjects = import.meta.glob<string>("../content/home-feed/projects/other/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});

const isMetadata = (value: unknown): value is Metadata =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isEventCategory = (value: unknown): value is EventCategory =>
    Object.values(EventCategory).some(category => category === value);

const isProjectStackLayer = (value: unknown): value is ProjectStackLayer =>
    PROJECT_STACK_LAYERS.some(layer => layer === value);

const parseEvent = (filename: string, source: string): EventItem => {
    const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) throw new Error(`${filename}: missing YAML frontmatter.`);

    const metadata: unknown = yaml.load(match[1]);
    if (!isMetadata(metadata)) throw new Error(`${filename}: frontmatter must be a YAML object.`);

    if (typeof metadata.id !== "string" || typeof metadata.title !== "string") {
        throw new Error(`${filename}: frontmatter must include a string id and title.`);
    }
    if (!isEventCategory(metadata.category)) {
        throw new Error(`${filename}: unknown event category "${String(metadata.category)}".`);
    }

    const rawStackLayers = metadata.stackLayers;
    let stackLayers: ProjectStackLayer[] | undefined;
    if (metadata.category === EventCategory.PROJECT) {
        if (!Array.isArray(rawStackLayers) || !rawStackLayers.every(isProjectStackLayer)) {
            throw new Error(`${filename}: project entries must include valid "stackLayers".`);
        }
        stackLayers = rawStackLayers;
        if (new Set(stackLayers).size !== stackLayers.length) {
            throw new Error(`${filename}: "stackLayers" must not contain duplicates.`);
        }
    } else if (rawStackLayers !== undefined) {
        throw new Error(`${filename}: "stackLayers" is only valid for project entries.`);
    }

    const optionalString = (key: string): string | undefined => {
        const value = metadata[key];
        if (value === undefined) return undefined;
        if (typeof value !== "string") throw new Error(`${filename}: "${key}" must be a string.`);
        return value;
    };

    const rawDate = metadata.date;
    const date = rawDate instanceof Date && !Number.isNaN(rawDate.getTime())
        ? rawDate.toISOString().slice(0, 10)
        : rawDate;
    if (date !== undefined && typeof date !== "string") {
        throw new Error(`${filename}: "date" must be an ISO date string.`);
    }

    const link = optionalString("link");
    const linkText = optionalString("linkText");
    const body = source.slice(match[0].length).trim();
    return {
        id: metadata.id,
        title: metadata.title,
        category: metadata.category,
        ...(date ? {date} : {}),
        ...(link ? {link} : {}),
        ...(linkText ? {linkText} : {}),
        ...(stackLayers ? {stackLayers} : {}),
        ...(body ? {descriptionHtml: markdown.render(body)} : {}),
    };
};

const parseFiles = (files: RawFile): EventItem[] =>
    Object.entries(files)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([filename, source]) => parseEvent(filename, source));

export const ACHIEVEMENTS = parseFiles(achievements);
export const UPDATES = parseFiles(updates).sort((left, right) =>
    (right.date ?? "").localeCompare(left.date ?? ""));
export const MAJOR_PROJECTS = parseFiles(majorProjects);
export const MINOR_PROJECTS = parseFiles(otherProjects);

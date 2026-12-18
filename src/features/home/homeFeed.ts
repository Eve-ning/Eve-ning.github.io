import MarkdownIt from "markdown-it";
import * as yaml from "js-yaml";
import type {EventItem, TechnologyGroup} from "@/types/event";
import {EventCategory} from "@/types/event";

type RawFile = Record<string, string>;
type Metadata = Record<string, unknown>;

const markdown = new MarkdownIt({html: false, linkify: true, typographer: true});

const achievements = import.meta.glob<string>("../../content/home-feed/achievements/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const updates = import.meta.glob<string>("../../content/home-feed/updates/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const majorProjects = import.meta.glob<string>("../../content/home-feed/projects/major/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});
const otherProjects = import.meta.glob<string>("../../content/home-feed/projects/other/*.md", {
    eager: true,
    import: "default",
    query: "?raw",
});

const isMetadata = (value: unknown): value is Metadata =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const isEventCategory = (value: unknown): value is EventCategory =>
    Object.values(EventCategory).some(category => category === value);

const isStringList = (value: unknown): value is string[] =>
    Array.isArray(value) && value.length > 0
    && value.every(item => typeof item === "string" && item.trim().length > 0);

const isTechnologyGroup = (value: unknown): value is TechnologyGroup =>
    isMetadata(value)
    && typeof value.label === "string"
    && value.label.trim().length > 0
    && isStringList(value.items);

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

    const optionalStringList = (key: "disciplines" | "languages"): string[] | undefined => {
        const value = metadata[key];
        if (value === undefined) return undefined;
        if (!isStringList(value)) {
            throw new Error(`${filename}: "${key}" must be a non-empty list of strings.`);
        }
        if (new Set(value).size !== value.length) {
            throw new Error(`${filename}: "${key}" must not contain duplicates.`);
        }
        return value;
    };

    const disciplines = optionalStringList("disciplines");
    const languages = optionalStringList("languages");
    const rawTechnologyGroups = metadata.technologyGroups;
    let technologyGroups: TechnologyGroup[] | undefined;
    if (rawTechnologyGroups !== undefined) {
        if (!Array.isArray(rawTechnologyGroups) || rawTechnologyGroups.length === 0
            || !rawTechnologyGroups.every(isTechnologyGroup)) {
            throw new Error(`${filename}: "technologyGroups" must contain labeled, non-empty string lists.`);
        }
        const groupLabels = rawTechnologyGroups.map(group => group.label);
        if (new Set(groupLabels).size !== groupLabels.length) {
            throw new Error(`${filename}: "technologyGroups" must not repeat group labels.`);
        }
        for (const group of rawTechnologyGroups) {
            if (new Set(group.items).size !== group.items.length) {
                throw new Error(`${filename}: technology group "${group.label}" must not contain duplicates.`);
            }
        }
        technologyGroups = rawTechnologyGroups;
    }

    if (metadata.category !== EventCategory.PROJECT && (disciplines || languages || technologyGroups)) {
        throw new Error(`${filename}: project metadata is only valid for project entries.`);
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
        ...(disciplines ? {disciplines} : {}),
        ...(languages ? {languages} : {}),
        ...(technologyGroups ? {technologyGroups} : {}),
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

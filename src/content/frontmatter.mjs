import * as yaml from "js-yaml";

export const parseFrontmatter = source => {
    const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) return {status: "missing", content: source};

    const content = source.slice(match[0].length);
    try {
        const metadata = yaml.load(match[1]);
        if (typeof metadata !== "object" || metadata === null || Array.isArray(metadata)) {
            return {status: "not-object", content};
        }
        return {status: "ok", metadata, content};
    } catch (error) {
        return {status: "invalid", error, content};
    }
};

export function parseFrontmatter(source: string):
    | {status: "missing"; content: string}
    | {status: "not-object"; content: string}
    | {status: "invalid"; error: unknown; content: string}
    | {status: "ok"; metadata: Record<string, unknown>; content: string};

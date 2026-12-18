export interface Pattern {
    content: Array<PatternContent>;
    meta: { [name: string]: PatternMeta };
}

export interface PatternContent {
    tags: Array<string>;
    keys: number;
    lines: number;
    data: string[];
}

export interface PatternMeta {
    title: string;
    body: string;
    complexity: number;
}


import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import 'katex/dist/katex.min.css';
import markdownItKatex from '@vscode/markdown-it-katex';
import markdownItFootnote from 'markdown-it-footnote';
const initializeMermaid = (mermaid: typeof import("mermaid").default, isDark: boolean): void => {
    const rootStyles = getComputedStyle(document.documentElement);
    const textColor = rootStyles.getPropertyValue("--text-primary").trim();
    const accentColor = rootStyles.getPropertyValue("--color-primary").trim();

    mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        theme: isDark ? 'dark' : 'default',
        gantt: {useWidth: 900},
        sequence: {useWidth: 900},
        flowchart: {useWidth: 900, layout: 'dagre'},
        journey: {useWidth: 900},
        timeline: {useWidth: 900},
        class: {useWidth: 900},
        state: {useWidth: 900},
        er: {useWidth: 900},
        pie: {useWidth: 900},
        themeVariables: {
            fontSize: '16px',
            fontFamily: '"Segoe UI", serif',
            taskTextDarkColor: textColor,
            taskTextOutsideColor: textColor,
            taskTextClickableColor: accentColor,
        },
    });
};

const mermaidSources = new WeakMap<HTMLElement, string>();
let mermaidRenderQueue = Promise.resolve();
let mermaidThemeObserver: MutationObserver | undefined;

const queueMermaidRender = (element: HTMLElement, source: string): void => {
    mermaidRenderQueue = mermaidRenderQueue.then(async () => {
        if (!element.isConnected) return;

        try {
            const {default: mermaid} = await import("mermaid");
            const isDark = document.documentElement.classList.contains("dark");
            initializeMermaid(mermaid, isDark);
            const result = await mermaid.render(`svg-${element.id}`, source);
            if (element.isConnected) element.innerHTML = result.svg;
        } catch (error) {
            console.error("Mermaid error:", error);
            const message = document.createElement("pre");
            message.className = "mermaid-error";
            message.textContent = `Mermaid error: ${error instanceof Error ? error.message : String(error)}`;
            if (element.isConnected) element.replaceChildren(message);
        }
    });
};

const observeMermaidTheme = (): void => {
    if (mermaidThemeObserver) return;

    mermaidThemeObserver = new MutationObserver(() => {
        document.querySelectorAll<HTMLElement>(".mermaid").forEach(element => {
            const source = mermaidSources.get(element);
            if (source) queueMermaidRender(element, source);
        });
    });
    mermaidThemeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
};

const renderMermaid = (id: string, source: string): void => {
    const element = document.getElementById(id);
    if (!element) return;

    mermaidSources.set(element, source);
    observeMermaidTheme();
    queueMermaidRender(element, source);
};

const renderChart = async (id: string, source: string): Promise<void> => {
    const element = document.getElementById(id);
    if (!element) return;

    try {
        const {Chart} = await import("chart.js/auto");
        const canvas = document.createElement("canvas");
        const config: unknown = JSON.parse(source);

        if (!config || typeof config !== "object" || !("type" in config) || !("data" in config)) {
            throw new Error("Chart config must include a type and data.");
        }

        element.replaceChildren(canvas);
        new Chart(canvas, config as ConstructorParameters<typeof Chart>[1]);
    } catch (error) {
        console.error("Chart rendering error:", error);
        const message = document.createElement("pre");
        message.className = "chart-error";
        message.textContent = `Chart error: ${error instanceof Error ? error.message : String(error)}`;
        element.replaceChildren(message);
    }
};

/**
 * Creates a configured MarkdownIt instance with:
 * - Syntax highlighting via highlight.js
 * - LaTeX/math rendering via KaTeX
 * - Footnotes via markdown-it-footnote
 * - Mermaid diagrams
 * - HTML support, linkify, and typographer
 */
export const createMarkdownRenderer = (): ReturnType<typeof MarkdownIt> => {
    const md = new MarkdownIt({
        html: true,
        linkify: true,
        typographer: true,
        highlight: (str: string, lang: string): string => {
            // Handle Mermaid diagrams
            if (lang === 'mermaid') {
                const id = `mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
                setTimeout(() => void renderMermaid(id, str), 0);
                return `<div class="mermaid" id="${id}"></div>`;
            }

            if (lang === 'chart') {
                const id = `chart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
                setTimeout(() => void renderChart(id, str), 0);
                return `<div class="markdown-chart" id="${id}"></div>`;
            }

            // Handle syntax highlighting
            if (lang && hljs.getLanguage(lang)) {
                try {
                    return `<pre><code class="hljs language-${lang}">${
                        hljs.highlight(str, {language: lang, ignoreIllegals: true}).value
                    }</code></pre>`;
                } catch (error) {
                    console.error('Syntax highlighting error:', error);
                }
            }
            return `<pre><code class="hljs">${md.utils.escapeHtml(str)}</code></pre>`;
        }
    });

    // Add KaTeX for math rendering
    md.use(markdownItKatex, {
        throwOnError: false,
        errorColor: 'var(--color-danger)'
    });

    // Add footnote support
    md.use(markdownItFootnote);

    return md;
};

/** Singleton markdown renderer instance */
export const md = createMarkdownRenderer();

export interface MarkdownHeading {
    id: string;
    text: string;
    level: number;
}

export const renderMarkdownWithHeadings = (source: string): {
    html: string;
    headings: MarkdownHeading[];
} => {
    const tokens = md.parse(source, {});
    const headings: MarkdownHeading[] = [];
    const slugCounts = new Map<string, number>();

    tokens.forEach((token, index) => {
        if (token.type !== "heading_open") return;

        const inline = tokens[index + 1];
        if (inline?.type !== "inline") return;

        const text = inline.children
            ?.filter(child => ["text", "code_inline", "image"].includes(child.type))
            .map(child => child.content)
            .join("")
            .trim() || inline.content.trim();
        const baseId = text
            .normalize("NFKD")
            .replace(/\p{M}/gu, "")
            .toLowerCase()
            .replace(/[^\p{L}\p{N}]+/gu, "-")
            .replace(/^-|-$/g, "") || "section";
        const occurrence = slugCounts.get(baseId) ?? 0;
        slugCounts.set(baseId, occurrence + 1);

        const id = occurrence === 0 ? baseId : `${baseId}-${occurrence + 1}`;
        token.attrSet("id", id);
        headings.push({
            id,
            text,
            level: Number(token.tag.slice(1)),
        });
    });

    return {
        html: md.renderer.render(tokens, md.options, {}),
        headings,
    };
};

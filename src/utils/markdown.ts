
import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css';
import 'katex/dist/katex.min.css';
import markdownItKatex from '@vscode/markdown-it-katex';
import markdownItFootnote from 'markdown-it-footnote';
import mermaid from 'mermaid';

/**
 * Creates a configured MarkdownIt instance with:
 * - Syntax highlighting via highlight.js
 * - LaTeX/math rendering via KaTeX
 * - Footnotes via markdown-it-footnote
 * - Mermaid diagrams
 * - HTML support, linkify, and typographer
 */
export const createMarkdownRenderer = (): MarkdownIt => {
    const commonConfig = {
        useWidth: 900
    };

    mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'loose',
        theme: 'default',
        gantt: commonConfig,
        sequence: commonConfig,
        flowchart: commonConfig,
        journey: commonConfig,
        timeline: commonConfig,
        class: commonConfig,
        state: commonConfig,
        er: commonConfig,
        pie: commonConfig,
        themeVariables: {
            fontSize: '16px',
            fontFamily: '"Segoe UI", serif',
        },
    });

    const md = new MarkdownIt({
        html: true,
        linkify: true,
        typographer: true,
        highlight: (str: string, lang: string): string => {
            // Handle Mermaid diagrams
            if (lang === 'mermaid') {
                const id = `mermaid-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
                setTimeout(() => {
                    const element = document.getElementById(id);
                    if (element) {
                        mermaid.render(`svg-${id}`, str)
                            .then(result => {
                                element.innerHTML = result.svg;
                                // Remove fixed dimensions to make SVG responsive to zoom
                                // const svg = element.querySelector('svg');
                                // if (svg) {
                                //     svg.removeAttribute('width');
                                //     svg.removeAttribute('height');
                                //     svg.style.maxWidth = 'none';
                                // }
                            })
                            .catch(error => {
                                console.error('Mermaid error:', error);
                                element.innerHTML = `<pre class="mermaid-error">Mermaid error: ${error.message}</pre>`;
                            });
                    }
                }, 0);
                return `<div class="mermaid" id="${id}"></div>`;
            }

            // Handle syntax highlighting
            if (lang && hljs.getLanguage(lang)) {
                try {
                    return `<pre><code class="hljs language-${lang}">${
                        hljs.highlight(str, { language: lang, ignoreIllegals: true }).value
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
        errorColor: '#cc0000'
    });

    // Add footnote support
    md.use(markdownItFootnote);

    return md;
};

/** Singleton markdown renderer instance */
export const md = createMarkdownRenderer();

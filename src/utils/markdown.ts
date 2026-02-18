import MarkdownIt from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/github-dark.css';
import 'katex/dist/katex.min.css';
import markdownItKatex from '@vscode/markdown-it-katex';
import markdownItFootnote from 'markdown-it-footnote';

/**
 * Creates a configured MarkdownIt instance with:
 * - Syntax highlighting via highlight.js
 * - LaTeX/math rendering via KaTeX
 * - Footnotes via markdown-it-footnote
 * - HTML support, linkify, and typographer
 */
export const createMarkdownRenderer = (): MarkdownIt => {
    const md = new MarkdownIt({
        html: true,
        linkify: true,
        typographer: true,
        highlight: (str: string, lang: string): string => {
            if (lang && hljs.getLanguage(lang)) {
                try {
                    return `<pre class="hljs"><code>${
                        hljs.highlight(str, { language: lang, ignoreIllegals: true }).value
                    }</code></pre>`;
                } catch (error) {
                    console.error('Syntax highlighting error:', error);
                }
            }
            return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`;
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

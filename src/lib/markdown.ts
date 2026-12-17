import fs from "node:fs";
import { Marked } from "marked";

/* Shared by every content section (blog, changelog, academy, case studies,
   jobs, legal pages): markdown rendering, JSON reading and date helpers. */

export const SITE_URL = "https://www.cvat.ai";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
/* URLs here have no trailing slash (the site's Next.js default, and the old
   Webflow site's). The engine writes canonicals with one; they're normalized. */
export const noTrailing = (u: string) => (u.length > 1 ? u.replace(/\/+$/, "") : u);

export function readJson<T>(file: string): T | null {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8")) as T;
  } catch {
    return null;
  }
}

/** Heading text for the table of contents is plain text, not HTML. */
const decodeEntities = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Markdown to HTML; the leading `# Title` is dropped because the page renders the title. */
export function renderMarkdown(md: string): { html: string; headings: { id: string; text: string }[] } {
  const headings: { id: string; text: string }[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        // The page renders the title as its H1, so a body H1 is demoted.
        const level = Math.max(2, depth);
        let id = slugify(inner) || "section";
        const n = used.get(id) ?? 0;
        used.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (level === 2) headings.push({ id, text: decodeEntities(inner.replace(/<[^>]+>/g, "")) });
        return `<h${level} id="${id}">${inner}</h${level}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?cvat\.ai(\/|$)/i.test(href);
        const t = title ? ` title="${esc(title)}"` : "";
        if (external) return `<a href="${esc(href)}"${t} target="_blank" rel="noopener">${text}</a>`;
        // Own pages link site-relative, without the trailing slash the engine writes.
        const local = href.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "") || "/";
        const [p, rest = ""] = local.split(/(?=[?#])/);
        return `<a href="${esc(noTrailing(p ?? "/") + rest)}"${t}>${text}</a>`;
      },
      table(token) {
        // Wide tables scroll inside their own box instead of the page.
        const html = marked.Renderer.prototype.table.call(this, token);
        return `<div class="blog-table">${html}</div>`;
      },
    },
  });
  const body = md.replace(/^\s*#\s+.+\n/, "");
  return { html: marked.parse(body, { async: false }) as string, headings };
}

export function readingMinutes(md: string): number {
  return Math.max(1, Math.round(md.split(/\s+/).filter(Boolean).length / 230));
}

/** The engine's URLs end in "/"; the site's don't. Align the JSON-LD with the canonical. */
export function noTrailingInSchema(schema: unknown): unknown {
  if (schema == null) return null;
  return JSON.parse(JSON.stringify(schema).replace(/(https:\/\/www\.cvat\.ai\/[^"#?]*?)\/+(?=["#?])/g, "$1"));
}

export const time = (d?: string) => (d ? Date.parse(d) || 0 : 0);

export function formatDate(d?: string): string | null {
  if (!d || !time(d)) return null;
  return new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}

/** "https://www.cvat.ai/x/y" or "/x/y/" -> "/x/y". */
export function localPath(url: string): string {
  return noTrailing(url.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "")) || "/";
}

/** One line of markdown (bold, italics, links) to HTML, with the site's link rules. */
export function renderInline(md: string): string {
  const marked = new Marked({ gfm: true, breaks: true });
  marked.use({
    renderer: {
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?cvat\.ai(\/|$)/i.test(href);
        const t = title ? ` title="${esc(title)}"` : "";
        if (external || /^(mailto|tel):/i.test(href)) return `<a href="${esc(href)}"${t}${external ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
        const local = href.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "") || "/";
        const [p, rest = ""] = local.split(/(?=[?#])/);
        return `<a href="${esc(noTrailing(p ?? "/") + rest)}"${t}>${text}</a>`;
      },
    },
  });
  return marked.parseInline(md, { async: false }) as string;
}

/** A site link: cvat.ai URLs become site-relative; everything else is left alone. */
export function siteHref(href: string): string {
  if (!/^https?:\/\/(www\.)?cvat\.ai(\/|$|[?#])/i.test(href)) return href;
  const local = href.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "") || "/";
  const [p, rest = ""] = local.split(/(?=[?#])/);
  return noTrailing(p || "/") + rest;
}

import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { SITE_URL, noTrailing, noTrailingInSchema, readJson, readingMinutes, renderMarkdown, time } from "./markdown";

export { SITE_URL, formatDate } from "./markdown";

/*
 * Blog content lives in the repo: src/content/blog/<path>/ holds one page as
 * index.md (the body), meta.json (title, description, canonical, dates,
 * breadcrumbs, hero) and schema.json (its JSON-LD @graph). The hero sits at
 * public/assets/blog/<path>/header.png. The blog engine writes these files
 * through a pull request; editing them by hand works the same way.
 * <path> may nest (pillar/hub/page), and becomes /resources/blog/<path>/.
 */

export const BLOG_PATH = "/resources/blog";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");

export interface PostMeta {
  title: string;
  html_title?: string;
  meta_description?: string;
  canonical_url?: string;
  page_role?: string;
  article_type?: string;
  author?: string;
  publish_date?: string;
  modified_date?: string;
  hero_image?: string;
  hero_image_alt?: string;
  /** Pixel size of the hero; engine heroes are 1200×600, migrated ones vary. */
  hero_width?: number;
  hero_height?: number;
  category?: string;
  breadcrumbs?: { name: string; url: string }[];
}

export interface Post {
  /** Path segments below /resources/blog. */
  slug: string[];
  href: string;
  meta: PostMeta;
}

export interface PostWithBody extends Post {
  html: string;
  headings: { id: string; text: string }[];
  readingMinutes: number;
  schema: unknown | null;
}

/** Every folder under the content dir that has both an index.md and a meta.json. */
function findPosts(dir: string, segments: string[] = []): Post[] {
  if (!fs.existsSync(dir)) return [];
  const out: Post[] = [];
  const here = fs.readdirSync(dir, { withFileTypes: true });
  const names = new Set(here.filter((e) => e.isFile()).map((e) => e.name));
  if (segments.length && names.has("index.md") && names.has("meta.json")) {
    const meta = readJson<PostMeta>(path.join(dir, "meta.json"));
    if (meta?.title) out.push({ slug: segments, href: `${BLOG_PATH}/${segments.join("/")}`, meta });
  }
  for (const e of here) if (e.isDirectory()) out.push(...findPosts(path.join(dir, e.name), [...segments, e.name]));
  return out;
}

/** All posts, newest first. */
export const getAllPosts = cache((): Post[] =>
  findPosts(CONTENT_DIR).sort((a, b) => time(b.meta.publish_date) - time(a.meta.publish_date) || a.href.localeCompare(b.href)),
);

export const getPost = cache((slug: string[]): PostWithBody | null => {
  if (!slug.every((s) => /^[a-z0-9][a-z0-9._-]*$/i.test(s))) return null;
  const post = getAllPosts().find((p) => p.slug.join("/") === slug.join("/"));
  if (!post) return null;
  const dir = path.join(CONTENT_DIR, ...slug);
  const md = fs.readFileSync(path.join(dir, "index.md"), "utf-8");
  const { html, headings } = renderMarkdown(md);
  return {
    ...post,
    html,
    headings,
    readingMinutes: readingMinutes(md),
    schema: noTrailingInSchema(readJson(path.join(dir, "schema.json"))),
  };
});

/** The canonical URL a post claims, or the one its folder implies. */
export function canonicalOf(post: Post): string {
  return noTrailing(post.meta.canonical_url || `${SITE_URL}${post.href}`);
}

export interface BlogCategory {
  slug: string;
  /** Matches a post's meta.category. */
  name: string;
  html_title: string;
}

/** Blog categories, at /resources/blog-category/<slug> as on the Webflow site. */
export const getBlogCategories = cache((): BlogCategory[] => readJson<BlogCategory[]>(path.join(CONTENT_DIR, "categories.json")) ?? []);

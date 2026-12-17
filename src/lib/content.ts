import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { noTrailingInSchema, readJson, readingMinutes, renderMarkdown, time } from "./markdown";

/*
 * Flat content collections migrated from the Webflow site. Each entry is a
 * folder src/content/<collection>/<slug>/ with index.md (body), meta.json
 * (fields) and, for most, schema.json (JSON-LD). Media lives under
 * public/assets/<collection>/<slug>/. Collection-level copy and structure
 * sit next to the folders as JSON (index.json, course.json, categories.json).
 */

const ROOT = path.join(process.cwd(), "src/content");

export interface Entry<M> {
  slug: string;
  meta: M;
}

export interface EntryWithBody<M> extends Entry<M> {
  html: string;
  headings: { id: string; text: string }[];
  readingMinutes: number;
  schema: unknown | null;
}

const SAFE = /^[a-z0-9][a-z0-9._-]*$/i;

function collection<M>(name: string, sort?: (a: Entry<M>, b: Entry<M>) => number) {
  const dir = path.join(ROOT, name);
  const all = cache((): Entry<M>[] => {
    if (!fs.existsSync(dir)) return [];
    const out: Entry<M>[] = [];
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      const meta = readJson<M>(path.join(dir, e.name, "meta.json"));
      if (meta && fs.existsSync(path.join(dir, e.name, "index.md"))) out.push({ slug: e.name, meta });
    }
    return sort ? out.sort(sort) : out.sort((a, b) => a.slug.localeCompare(b.slug));
  });
  const get = cache((slug: string): EntryWithBody<M> | null => {
    if (!SAFE.test(slug)) return null;
    const entry = all().find((e) => e.slug === slug);
    if (!entry) return null;
    const md = fs.readFileSync(path.join(dir, slug, "index.md"), "utf-8");
    const { html, headings } = renderMarkdown(md);
    return { ...entry, html, headings, readingMinutes: readingMinutes(md), schema: noTrailingInSchema(readJson(path.join(dir, slug, "schema.json"))) };
  });
  const data = <T,>(file: string) => cache((): T => readJson<T>(path.join(dir, file)) as T);
  return { all, get, data };
}

// ── changelog ──────────────────────────────────────────────────────────────

export interface ChangelogMeta {
  title: string;
  card_title: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
  date: string;
  category: string;
  category_slug: string;
  available_in: string[];
  hero_image?: string;
  hero_width?: number;
  hero_height?: number;
  thumbnail?: string;
}

export interface SectionCopy {
  title: string;
  intro: string;
  html_title: string;
  meta_description: string;
}

export interface ChangelogIndex extends SectionCopy {
  categories: { slug: string; category: string; name: string; intro: string; html_title: string; meta_description: string }[];
}

const changelogCollection = collection<ChangelogMeta>("changelog", (a, b) => time(b.meta.date) - time(a.meta.date) || a.slug.localeCompare(b.slug));
export const changelog = { all: changelogCollection.all, get: changelogCollection.get, index: changelogCollection.data<ChangelogIndex>("index.json") };

// ── academy ────────────────────────────────────────────────────────────────

export interface LessonMeta {
  title: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
  lecture: number;
  lecture_title: string;
  order: number;
  kind: "video" | "article";
  video?: string;
  hero_image?: string;
  /** The lesson's card image on the Academy index. */
  thumbnail?: string;
  thumbnail_width?: number;
  thumbnail_height?: number;
}

export interface Course {
  title: string;
  description: string;
  html_title: string;
  meta_description: string;
  lectures: { number: number; title: string; lessons: string[] }[];
  categories: { slug: string; kind: "video" | "article"; html_title: string; meta_description: string }[];
}

const academyCollection = collection<LessonMeta>("academy", (a, b) => a.meta.order - b.meta.order);
export const academy = { all: academyCollection.all, get: academyCollection.get, course: academyCollection.data<Course>("course.json") };

// ── case studies ───────────────────────────────────────────────────────────

export interface CaseStudyMeta {
  title: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
  customer: string;
  about: string;
  website: string;
  headquarters: string;
  flag: string;
  industry: string[];
  use_case: string;
  stack: string[];
  logo: string;
  conversation: { name: string; role: string; photo: string };
  quote: { text: string; by: string; role: string } | null;
  challenge: string;
  solution: string;
  impact: string;
  categories: string[];
  hero_image: string;
  hero_width?: number;
  hero_height?: number;
}

const caseStudyCollection = collection<CaseStudyMeta>("case-studies");
export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  logo: string;
}

export const caseStudies = {
  all: caseStudyCollection.all,
  get: caseStudyCollection.get,
  index: caseStudyCollection.data<SectionCopy & { featured?: string; testimonials_title?: string; testimonials_intro?: string }>("index.json"),
  /** Customer quotes and the logo strip from the Webflow case studies page. */
  testimonials: caseStudyCollection.data<{ testimonials: Testimonial[]; logos: { src: string; name: string }[] }>("testimonials.json"),
  categories: caseStudyCollection.data<{ slug: string; name: string; html_title: string }[]>("categories.json"),
};

// ── jobs ───────────────────────────────────────────────────────────────────

export interface JobMeta {
  title: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
  employment_type: string;
  location: string;
  summary: string;
  /** Where to apply: a form URL or a mailto: link, as on the Webflow job page. */
  apply_url: string;
}

const jobsCollection = collection<JobMeta>("jobs");
export const jobs = { all: jobsCollection.all, get: jobsCollection.get, careers: jobsCollection.data<{ title: string; html_title: string; meta_description: string }>("careers.json") };

// ── standalone pages (legal) ───────────────────────────────────────────────

export interface PageMeta {
  title: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
}

export const pages = collection<PageMeta>("pages");

// ── resources: hub copy, videos, playbooks ─────────────────────────────────

export interface VideoItem {
  title: string;
  category: string;
  date: string;
  url: string;
  embed: string;
  thumbnail: string;
}

export interface Playbook {
  slug: string;
  title: string;
  category: string;
  thumbnail: string;
  download_page: string;
  download_title: string;
  download_html_title: string;
  thankyou_html_title: string;
  file: string;
}

const resourceData = collection<never>("resources");
export const resources = {
  index: resourceData.data<SectionCopy>("index.json"),
  videos: resourceData.data<{ title: string; html_title: string; meta_description: string; items: VideoItem[] }>("videos.json"),
  playbooks: resourceData.data<{ title: string; html_title: string; meta_description: string; items: Playbook[] }>("playbooks.json"),
};

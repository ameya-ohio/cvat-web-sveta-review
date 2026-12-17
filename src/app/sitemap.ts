import fs from "node:fs";
import path from "node:path";
import type { MetadataRoute } from "next";
import { getAllPosts, getBlogCategories, canonicalOf } from "@/lib/blog";
import { academy, caseStudies, changelog, jobs } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";
import { pageParams } from "@/components/content/paged";

/* /sitemap.xml: every static page in src/app plus every content entry. */

const SKIP = [/\/hero-options$/, /^\/abx/, /^\/resources\/thankyou-pdf$/];

function staticRoutes(dir = path.join(process.cwd(), "src/app"), route = ""): string[] {
  const out: string[] = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) {
      if (e.name === "page.tsx") out.push(route || "/");
      continue;
    }
    if (e.name.startsWith("[") || e.name.startsWith("_")) continue;
    const seg = e.name.startsWith("(") ? "" : `/${e.name}`;
    out.push(...staticRoutes(path.join(dir, e.name), route + seg));
  }
  return out;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticRoutes()
    .filter((r) => !SKIP.some((re) => re.test(r)))
    .map((r) => ({ url: `${SITE_URL}${r === "/" ? "" : r}` || SITE_URL }));
  const categories = [
    ...getBlogCategories().map((c) => `/resources/blog-category/${c.slug}`),
    ...changelog.index().categories.map((c) => `/resources/changelog-category/${c.slug}`),
    ...academy.course().categories.map((c) => `/resources/academy-category/${c.slug}`),
    ...caseStudies.categories().map((c) => `/resources/case-studies-category/${c.slug}`),
  ].map((r) => ({ url: `${SITE_URL}${r}` }));
  // Pages 2..N of the paged indexes.
  const paged = (
    [
      ["/resources/blog", getAllPosts().length],
      ["/resources/changelog", changelog.all().length],
      ["/resources/academy", academy.all().length],
    ] as const
  ).flatMap(([base, total]) => pageParams(total).map(({ n }) => ({ url: `${SITE_URL}${base}/page/${n}` })));
  return [
    ...pages,
    ...categories,
    ...paged,
    ...getAllPosts().map((p) => ({ url: canonicalOf(p), ...(p.meta.modified_date || p.meta.publish_date ? { lastModified: p.meta.modified_date || p.meta.publish_date } : {}) })),
    ...changelog.all().map((e) => ({ url: `${SITE_URL}/resources/changelog/${e.slug}`, ...(e.meta.date ? { lastModified: e.meta.date } : {}) })),
    ...academy.all().map((l) => ({ url: `${SITE_URL}/academy/${l.slug}` })),
    ...caseStudies.all().map((c) => ({ url: `${SITE_URL}/case-study/${c.slug}` })),
    ...jobs.all().map((j) => ({ url: `${SITE_URL}/job/${j.slug}` })),
  ];
}

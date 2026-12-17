import type { MetadataRoute } from "next";
import { BLOG_PATH, SITE_URL, canonicalOf, getAllPosts } from "@/lib/blog";

/* /resources/blog/sitemap.xml — the blog's own sitemap, built from the content folders. */
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts.map((p) => p.meta.modified_date || p.meta.publish_date).filter(Boolean).sort().at(-1);
  return [
    { url: `${SITE_URL}${BLOG_PATH}`, ...(latest ? { lastModified: latest } : {}) },
    ...posts.map((p) => ({
      url: canonicalOf(p),
      ...(p.meta.modified_date || p.meta.publish_date ? { lastModified: p.meta.modified_date || p.meta.publish_date } : {}),
      ...(p.meta.hero_image ? { images: [`${SITE_URL}${p.meta.hero_image}`] } : {}),
    })),
  ];
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/article/ArticlePage";
import { BlogIndex } from "@/components/content/BlogIndex";
import { pageParams, parsePage } from "@/components/content/paged";
import { related } from "@/lib/related";
import { BLOG_PATH, SITE_URL, canonicalOf, formatDate, getAllPosts, getBlogCategories, getPost } from "@/lib/blog";

/* One page per folder in src/content/blog; anything else is a 404 at build time. */
export const dynamicParams = false;

/* /resources/blog/page/<n> is page n of the index; no post lives in a folder named "page". */
const indexPage = (slug: string[]) => (slug.length === 2 && slug[0] === "page" ? parsePage(slug[1], getAllPosts().length) : null);

export function generateStaticParams() {
  return [...getAllPosts().map((p) => ({ slug: p.slug })), ...pageParams(getAllPosts().length).map(({ n }) => ({ slug: ["page", n] }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = indexPage(slug);
  if (page) {
    return {
      title: `Blog, page ${page} | CVAT.ai`,
      description: "Guides, comparisons and field notes on data annotation for computer vision and audio AI, from the CVAT team.",
      alternates: { canonical: `${SITE_URL}${BLOG_PATH}/page/${page}` },
    };
  }
  const post = getPost(slug);
  if (!post) return {};
  const { meta } = post;
  const canonical = canonicalOf(post);
  return {
    title: meta.html_title || `${meta.title} | CVAT Blog`,
    description: meta.meta_description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: meta.title,
      description: meta.meta_description,
      siteName: "CVAT.ai",
      ...(meta.publish_date ? { publishedTime: meta.publish_date } : {}),
      ...(meta.modified_date ? { modifiedTime: meta.modified_date } : {}),
      ...(meta.author ? { authors: [meta.author] } : {}),
      ...(meta.hero_image
        ? { images: [{ url: meta.hero_image, width: meta.hero_width ?? 1200, height: meta.hero_height ?? 600, alt: meta.hero_image_alt ?? "" }] }
        : {}),
    },
    twitter: { card: meta.hero_image ? "summary_large_image" : "summary" },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = indexPage(slug);
  if (page) return <BlogIndex page={page} />;
  const post = getPost(slug);
  if (!post) notFound();
  const { meta } = post;
  const publishedOn = formatDate(meta.publish_date);
  const modifiedOn = formatDate(meta.modified_date);
  // Breadcrumbs from the engine end with the page itself; show its ancestors.
  const trail = (meta.breadcrumbs ?? []).filter((b) => b.name && b.url);
  const ancestors = trail.length ? trail.slice(0, -1) : [];
  // A pillar or hub that isn't published yet shows as text, not a 404 link.
  const published = new Set([...getAllPosts().map((p) => p.href), ...getBlogCategories().map((c) => `/resources/blog-category/${c.slug}`)]);
  const local = (url: string) => url.replace(/^https?:\/\/(www\.)?cvat\.ai/i, "").replace(/\/+$/, "") || "/";

  // Picked per article: the posts that share the most with this one (src/lib/related.ts).
  const asRelatable = (p: ReturnType<typeof getAllPosts>[number]) => ({
    key: p.href,
    title: p.meta.title,
    description: p.meta.meta_description ?? "",
    category: p.meta.category ?? "",
    date: p.meta.publish_date ?? "",
    post: p,
  });
  const recommended = related(asRelatable(post), getAllPosts().map(asRelatable), 3)
    .map((r) => r.post)
    .map((p) => ({
      href: p.href,
      title: p.meta.title,
      ...(p.meta.hero_image ? { image: p.meta.hero_image } : {}),
      ...(p.meta.category ? { eyebrow: p.meta.category } : {}),
      ...(formatDate(p.meta.publish_date) ? { date: formatDate(p.meta.publish_date)! } : {}),
    }));

  return (
    <ArticlePage
      crumbs={[{ label: "Blog", href: BLOG_PATH }, ...ancestors.map((b) => (published.has(local(b.url)) ? { label: b.name, href: local(b.url) } : { label: b.name }))]}
      title={meta.title}
      byline={
        <>
          {meta.author && <span className="text-surface/80">{meta.author}</span>}
          {publishedOn && (
            <span>
              <span aria-hidden className="mr-3 text-surface/30">
                |
              </span>
              <time dateTime={meta.publish_date}>{publishedOn}</time>
            </span>
          )}
          {modifiedOn && modifiedOn !== publishedOn && (
            <span>
              · Last updated <time dateTime={meta.modified_date}>{modifiedOn}</time>
            </span>
          )}
          <span>· {post.readingMinutes} min read</span>
        </>
      }
      {...(meta.hero_image ? { hero: { src: meta.hero_image, alt: meta.hero_image_alt ?? "", width: meta.hero_width ?? 1200, height: meta.hero_height ?? 600 } } : {})}
      html={post.html}
      headings={post.headings}
      schema={post.schema}
      recommended={recommended}
    />
  );
}

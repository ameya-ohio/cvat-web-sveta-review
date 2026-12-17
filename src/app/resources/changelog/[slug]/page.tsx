import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pill } from "@/components/content/kit";
import { ArticlePage } from "@/components/article/ArticlePage";
import { related } from "@/lib/related";
import { CHANGELOG_PATH } from "@/components/content/changelog";
import { changelog } from "@/lib/content";
import { formatDate, noTrailing } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return changelog.all().map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = changelog.get((await params).slug);
  if (!e) return {};
  const { meta } = e;
  return {
    title: meta.html_title,
    description: meta.meta_description,
    alternates: { canonical: noTrailing(meta.canonical_url) },
    openGraph: {
      type: "article",
      url: noTrailing(meta.canonical_url),
      title: meta.title,
      description: meta.meta_description,
      siteName: "CVAT.ai",
      ...(meta.date ? { publishedTime: meta.date } : {}),
      ...(meta.hero_image ? { images: [{ url: meta.hero_image, width: meta.hero_width, height: meta.hero_height }] } : {}),
    },
    twitter: { card: meta.hero_image ? "summary_large_image" : "summary" },
  };
}

export default async function ChangelogEntryPage({ params }: Props) {
  const e = changelog.get((await params).slug);
  if (!e) notFound();
  const { meta } = e;
  // Picked per entry: the entries that share the most with this one (src/lib/related.ts).
  const asRelatable = (x: ReturnType<typeof changelog.all>[number]) => ({
    key: x.slug,
    title: x.meta.title,
    description: x.meta.meta_description,
    category: x.meta.category_slug,
    date: x.meta.date,
    entry: x,
  });
  const recommended = related(asRelatable(e), changelog.all().map(asRelatable), 3)
    .map((r) => r.entry)
    .map((x) => ({
      href: `${CHANGELOG_PATH}/${x.slug}`,
      title: x.meta.card_title || x.meta.title,
      ...(x.meta.thumbnail || x.meta.hero_image ? { image: x.meta.thumbnail || x.meta.hero_image } : {}),
      eyebrow: x.meta.category,
      ...(formatDate(x.meta.date) ? { date: formatDate(x.meta.date)! } : {}),
    }));
  return (
    <ArticlePage
      crumbs={[
        { label: "Changelog", href: CHANGELOG_PATH },
        ...(meta.category_slug ? [{ label: meta.category, href: `/resources/changelog-category/${meta.category_slug}` }] : []),
      ]}
      title={meta.title}
      byline={
        <>
          <span className="text-surface/80">CVAT Team</span>
          {formatDate(meta.date) && (
            <span>
              <span aria-hidden className="mr-3 text-surface/30">
                |
              </span>
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
            </span>
          )}
          <span>· {e.readingMinutes} min read</span>
        </>
      }
      {...(meta.available_in.length
        ? {
            extra: (
              <p className="mt-4 flex flex-wrap items-center gap-2 text-[14px] text-surface/60">
                Available in:
                {meta.available_in.map((p) => (
                  <Pill key={p} tone="orange">
                    {p}
                  </Pill>
                ))}
              </p>
            ),
          }
        : {})}
      {...(meta.hero_image ? { hero: { src: meta.hero_image, alt: meta.title, width: meta.hero_width ?? 1200, height: meta.hero_height ?? 600 } } : {})}
      html={e.html}
      headings={e.headings}
      schema={e.schema}
      recommended={recommended}
    />
  );
}

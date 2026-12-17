import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout, Breadcrumbs, Eyebrow, Hero, JsonLd, MetaLine, Prose, Shell, Title, VideoEmbed } from "@/components/content/kit";
import { ACADEMY_PATH, CourseOutline, LessonPager } from "@/components/content/academy";
import { academy } from "@/lib/content";
import { noTrailing } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return academy.all().map((l) => ({ slug: l.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = academy.get((await params).slug);
  if (!l) return {};
  return {
    title: l.meta.html_title,
    description: l.meta.meta_description,
    alternates: { canonical: noTrailing(l.meta.canonical_url) },
    openGraph: {
      type: "article",
      url: noTrailing(l.meta.canonical_url),
      title: l.meta.title,
      description: l.meta.meta_description,
      siteName: "CVAT.ai",
      ...(l.meta.thumbnail ? { images: [l.meta.thumbnail] } : {}),
    },
  };
}

export default async function LessonPage({ params }: Props) {
  const l = academy.get((await params).slug);
  if (!l) notFound();
  const { meta } = l;
  const hasBody = l.html.trim().length > 0;
  return (
    <Shell>
      <ArticleLayout
        aside={
          <div className="rounded-[14px] bg-paper p-5">
            <p className="font-mono text-[11px] tracking-[0.13em] text-surface/50 uppercase">Course outline</p>
            <div className="mt-4 max-h-[70vh] overflow-y-auto pr-1">
              <CourseOutline current={l.slug} compact />
            </div>
          </div>
        }
      >
        <Breadcrumbs items={[{ label: "Resources", href: "/resources" }, { label: "CVAT Academy", href: ACADEMY_PATH }]} />
        <Eyebrow className="mt-5">
          Lecture {meta.lecture} · {meta.lecture_title}
        </Eyebrow>
        <Title>{meta.title}</Title>
        <MetaLine parts={[meta.kind === "video" ? "Video lesson" : "Article", hasBody && `${l.readingMinutes} min read`]} />
        {meta.video && <VideoEmbed src={meta.video} title={meta.title} />}
        {!meta.video && (
          <Hero
            src={meta.hero_image ?? meta.thumbnail}
            alt={meta.title}
            {...(!meta.hero_image && meta.thumbnail_width ? { width: meta.thumbnail_width, height: meta.thumbnail_height } : {})}
          />
        )}
        {hasBody && <Prose html={l.html} className="mt-10" />}
        <LessonPager slug={l.slug} />
      </ArticleLayout>
      <JsonLd data={l.schema} />
    </Shell>
  );
}

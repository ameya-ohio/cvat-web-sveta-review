import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout, Breadcrumbs, MetaLine, Prose, Shell, Title } from "@/components/content/kit";
import { jobs } from "@/lib/content";
import { noTrailing } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.all().map((j) => ({ slug: j.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = jobs.get((await params).slug);
  if (!j) return {};
  return { title: j.meta.html_title, description: j.meta.meta_description, alternates: { canonical: noTrailing(j.meta.canonical_url) } };
}

export default async function JobPage({ params }: Props) {
  const j = jobs.get((await params).slug);
  if (!j) notFound();
  return (
    <Shell>
      <ArticleLayout>
        <Breadcrumbs items={[{ label: "Careers", href: "/careers" }]} />
        <Title>{j.meta.title}</Title>
        <MetaLine parts={[j.meta.employment_type, j.meta.location]} />
        <Prose html={j.html} className="mt-10" />
        {j.meta.apply_url && (
          <a
            href={j.meta.apply_url}
            {...(j.meta.apply_url.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
            className="mt-12 inline-flex h-11 items-center rounded-full bg-surface px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-90"
          >
            Apply
          </a>
        )}
      </ArticleLayout>
    </Shell>
  );
}

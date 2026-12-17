import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeader, Shell } from "@/components/content/kit";
import { CaseStudyGrid } from "@/components/content/case-studies";
import { caseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.categories().map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };
const find = (slug: string) => caseStudies.categories().find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).category);
  if (!c) return {};
  return { title: c.html_title, description: `CVAT case studies: ${c.name}.`, alternates: { canonical: `${SITE_URL}/resources/case-studies-category/${c.slug}` } };
}

export default async function CaseStudyCategoryPage({ params }: Props) {
  const c = find((await params).category);
  if (!c) notFound();
  return (
    <Shell>
      <SectionHeader eyebrow="Case studies" title={c.name} />
      <CaseStudyGrid category={c.slug} />
    </Shell>
  );
}

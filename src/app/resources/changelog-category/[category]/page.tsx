import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeader, Shell } from "@/components/content/kit";
import { ChangelogGrid } from "@/components/content/changelog";
import { changelog } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return changelog.index().categories.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };
const find = (slug: string) => changelog.index().categories.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).category);
  if (!c) return {};
  return { title: c.html_title, description: c.meta_description, alternates: { canonical: `${SITE_URL}/resources/changelog-category/${c.slug}` } };
}

export default async function ChangelogCategoryPage({ params }: Props) {
  const c = find((await params).category);
  if (!c) notFound();
  return (
    <Shell>
      <SectionHeader eyebrow="Changelog" title={c.name} intro={c.intro} />
      <ChangelogGrid category={c.slug} />
    </Shell>
  );
}

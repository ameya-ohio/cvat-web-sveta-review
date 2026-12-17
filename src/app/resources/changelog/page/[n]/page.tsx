import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeader, Shell } from "@/components/content/kit";
import { CHANGELOG_PATH, ChangelogGrid } from "@/components/content/changelog";
import { pageParams, parsePage } from "@/components/content/paged";
import { changelog } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

/* Pages 2..N of the changelog index; page 1 is /resources/changelog. */
export const dynamicParams = false;

export function generateStaticParams() {
  return pageParams(changelog.all().length);
}

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).n, changelog.all().length);
  if (!page) return {};
  const idx = changelog.index();
  return {
    title: idx.html_title.replace(/\s*\|/, `, page ${page} |`),
    description: idx.meta_description,
    alternates: { canonical: `${SITE_URL}${CHANGELOG_PATH}/page/${page}` },
  };
}

export default async function ChangelogIndexPage({ params }: Props) {
  const page = parsePage((await params).n, changelog.all().length);
  if (!page) notFound();
  const idx = changelog.index();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={idx.title} intro={idx.intro} />
      <ChangelogGrid page={page} />
    </Shell>
  );
}

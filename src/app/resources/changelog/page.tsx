import type { Metadata } from "next";
import { SectionHeader, Shell } from "@/components/content/kit";
import { CHANGELOG_PATH, ChangelogGrid } from "@/components/content/changelog";
import { changelog } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export function generateMetadata(): Metadata {
  const idx = changelog.index();
  return { title: idx.html_title, description: idx.meta_description, alternates: { canonical: `${SITE_URL}${CHANGELOG_PATH}` } };
}

export default function ChangelogPage() {
  const idx = changelog.index();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={idx.title} intro={idx.intro} />
      <ChangelogGrid />
    </Shell>
  );
}

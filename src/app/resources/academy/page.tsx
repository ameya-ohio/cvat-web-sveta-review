import type { Metadata } from "next";
import { SectionHeader, Shell } from "@/components/content/kit";
import { ACADEMY_PATH, AcademyIndex } from "@/components/content/academy";
import { academy } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export function generateMetadata(): Metadata {
  const c = academy.course();
  return { title: c.html_title, description: c.meta_description, alternates: { canonical: `${SITE_URL}${ACADEMY_PATH}` } };
}

export default function AcademyPage() {
  const c = academy.course();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={c.title} intro={c.description} />
      <AcademyIndex />
    </Shell>
  );
}

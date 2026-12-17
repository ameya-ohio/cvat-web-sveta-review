import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeader, Shell } from "@/components/content/kit";
import { AcademyIndex } from "@/components/content/academy";
import { academy } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export const dynamicParams = false;

export function generateStaticParams() {
  return academy.course().categories.map((c) => ({ category: c.slug }));
}

type Props = { params: Promise<{ category: string }> };
const find = (slug: string) => academy.course().categories.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = find((await params).category);
  if (!c) return {};
  return { title: c.html_title, description: c.meta_description, alternates: { canonical: `${SITE_URL}/resources/academy-category/${c.slug}` } };
}

export default async function AcademyCategoryPage({ params }: Props) {
  const c = find((await params).category);
  if (!c) notFound();
  const course = academy.course();
  return (
    <Shell>
      <SectionHeader eyebrow="CVAT Academy" title={c.kind === "video" ? "Video lessons" : "Articles"} intro={course.description} />
      <AcademyIndex kind={c.kind} />
    </Shell>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHeader, Shell } from "@/components/content/kit";
import { ACADEMY_PATH, AcademyIndex } from "@/components/content/academy";
import { pageParams, parsePage } from "@/components/content/paged";
import { academy } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

/* Pages 2..N of the Academy index; page 1 is /resources/academy. */
export const dynamicParams = false;

export function generateStaticParams() {
  return pageParams(academy.all().length);
}

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).n, academy.all().length);
  if (!page) return {};
  const c = academy.course();
  return {
    title: c.html_title.replace(/\s*\|/, `, page ${page} |`),
    description: c.meta_description,
    alternates: { canonical: `${SITE_URL}${ACADEMY_PATH}/page/${page}` },
  };
}

export default async function AcademyIndexPage({ params }: Props) {
  const page = parsePage((await params).n, academy.all().length);
  if (!page) notFound();
  const c = academy.course();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={c.title} intro={c.description} />
      <AcademyIndex page={page} />
    </Shell>
  );
}

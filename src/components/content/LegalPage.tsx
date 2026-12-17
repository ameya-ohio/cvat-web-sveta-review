import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout, Prose, Shell, Title } from "./kit";
import { pages } from "@/lib/content";
import { noTrailing } from "@/lib/markdown";

export function legalMetadata(slug: string): Metadata {
  const p = pages.get(slug);
  if (!p) return {};
  return { title: p.meta.html_title, description: p.meta.meta_description, alternates: { canonical: noTrailing(p.meta.canonical_url) } };
}

export function LegalPage({ slug }: { slug: string }) {
  const p = pages.get(slug);
  if (!p) notFound();
  return (
    <Shell>
      <ArticleLayout>
        <Title>{p.meta.title}</Title>
        <Prose html={p.html} className="mt-10" />
      </ArticleLayout>
    </Shell>
  );
}

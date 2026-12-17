import type { Metadata } from "next";
import { Card, Grid, Pill, SectionHeader, Shell } from "@/components/content/kit";
import { resources } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export function generateMetadata(): Metadata {
  const p = resources.playbooks();
  return { title: p.html_title, description: p.meta_description, alternates: { canonical: `${SITE_URL}/resources/playbooks` } };
}

export default function PlaybooksPage() {
  const p = resources.playbooks();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={p.title} intro={p.meta_description} />
      <Grid>
        {p.items.map((it) => (
          <Card key={it.slug} href={it.download_page} image={it.thumbnail} eyebrow={<Pill tone="orange">{it.category}</Pill>} title={it.title} />
        ))}
      </Grid>
    </Shell>
  );
}

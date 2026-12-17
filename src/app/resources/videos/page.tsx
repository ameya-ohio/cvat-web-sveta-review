import type { Metadata } from "next";
import { Card, Grid, Pill, SectionHeader, Shell } from "@/components/content/kit";
import { resources } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";

export function generateMetadata(): Metadata {
  const v = resources.videos();
  return { title: v.html_title, description: v.meta_description, alternates: { canonical: `${SITE_URL}/resources/videos` } };
}

export default function VideosPage() {
  const v = resources.videos();
  return (
    <Shell>
      <SectionHeader eyebrow="Resources" title={v.title} intro={v.meta_description} />
      <Grid>
        {v.items.map((it) => (
          <Card
            key={it.url}
            href={it.url}
            external
            image={it.thumbnail}
            eyebrow={
              <>
                {it.category && <Pill tone="orange">{it.category}</Pill>}
                {it.date && <span>{it.date}</span>}
              </>
            }
            title={it.title}
          />
        ))}
      </Grid>
    </Shell>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Card, Grid, Pill, SectionHeader, Shell } from "@/components/content/kit";
import { academy, caseStudies, changelog, resources } from "@/lib/content";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL, formatDate } from "@/lib/markdown";

const SECTIONS = [
  { label: "Changelog", href: "/resources/changelog", blurb: "Release notes and feature highlights" },
  { label: "Blog", href: "/resources/blog", blurb: "Guides, comparisons and field notes" },
  { label: "Case Studies", href: "/resources/case-studies", blurb: "How teams ship with CVAT" },
  { label: "Academy", href: "/resources/academy", blurb: "A free course in professional annotation" },
  { label: "Videos", href: "/resources/videos", blurb: "Tutorials, demos and webinars" },
  { label: "Playbooks", href: "/resources/playbooks", blurb: "Templates and downloadable guides" },
  { label: "Docs", href: "https://docs.cvat.ai/docs/", blurb: "Product documentation" },
];

export function generateMetadata(): Metadata {
  const r = resources.index();
  return { title: r.html_title, description: r.meta_description, alternates: { canonical: `${SITE_URL}/resources` } };
}

function Section({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="mt-[clamp(56px,7vw,96px)]">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-h2">{title}</h2>
        <Link href={href} className="text-[15px] text-surface/65 underline decoration-surface/30 underline-offset-4 hover:text-surface">
          View all
        </Link>
      </div>
      {children}
    </section>
  );
}

export default function ResourcesPage() {
  const r = resources.index();
  const posts = getAllPosts().slice(0, 3);
  return (
    <Shell>
      <SectionHeader title={r.title} intro={r.intro} />
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SECTIONS.map((s) => (
          <li key={s.href}>
            <a
              href={s.href}
              {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
              className="block h-full rounded-[14px] border border-surface/10 p-5 transition-colors hover:border-surface/30"
            >
              <span className="text-[17px] font-semibold">{s.label}</span>
              <span className="mt-1 block text-[14px] text-surface/60">{s.blurb}</span>
            </a>
          </li>
        ))}
      </ul>

      <Section title="Changelog" href="/resources/changelog">
        <Grid>
          {changelog.all().slice(0, 3).map((e) => (
            <Card
              key={e.slug}
              href={`/resources/changelog/${e.slug}`}
              image={e.meta.thumbnail || e.meta.hero_image}
              eyebrow={
                <>
                  <Pill tone="orange">{e.meta.category}</Pill>
                  {formatDate(e.meta.date)}
                </>
              }
              title={e.meta.card_title || e.meta.title}
            />
          ))}
        </Grid>
      </Section>

      <Section title="Blog" href="/resources/blog">
        <Grid>
          {posts.map((p) => (
            <Card key={p.href} href={p.href} image={p.meta.hero_image} eyebrow={p.meta.category && <Pill tone="orange">{p.meta.category}</Pill>} title={p.meta.title} />
          ))}
        </Grid>
      </Section>

      <Section title="Case Studies" href="/resources/case-studies">
        <Grid>
          {caseStudies.all().slice(0, 3).map((c) => (
            <Card key={c.slug} href={`/case-study/${c.slug}`} image={c.meta.hero_image} eyebrow={c.meta.industry[0] && <Pill tone="orange">{c.meta.industry[0]}</Pill>} title={c.meta.title} />
          ))}
        </Grid>
      </Section>

      <Section title="Academy" href="/resources/academy">
        <Grid>
          {academy.all().slice(0, 3).map((l) => (
            <Card key={l.slug} href={`/academy/${l.slug}`} image={l.meta.thumbnail ?? l.meta.hero_image} eyebrow={<Pill tone="orange">Lecture {l.meta.lecture}</Pill>} title={l.meta.title} />
          ))}
        </Grid>
      </Section>
    </Shell>
  );
}

import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { JsonLd } from "@/components/content/kit";
import { readJson, renderMarkdown } from "@/lib/markdown";
import { SiteSections, faqsOf, type Section } from "./Blocks";
import "@/components/blog/blog.css";

/* A marketing page migrated from Webflow: src/content/site/<slug>.json. */

interface SitePageData {
  path: string;
  html_title: string;
  meta_description: string;
  canonical_url: string;
  og_image?: string;
  sections: Section[];
}

const load = (slug: string) => readJson<SitePageData>(path.join(process.cwd(), "src/content/site", `${slug}.json`));

export function siteMetadata(slug: string): Metadata {
  const p = load(slug);
  if (!p) return {};
  return {
    title: p.html_title,
    description: p.meta_description,
    alternates: { canonical: p.canonical_url },
    openGraph: { url: p.canonical_url, title: p.html_title, description: p.meta_description, siteName: "CVAT.ai", ...(p.og_image ? { images: [p.og_image] } : {}) },
  };
}

export function SitePage({ slug }: { slug: string }) {
  const p = load(slug);
  if (!p) notFound();
  const faqs = faqsOf(p.sections);
  return (
    <>
      <Nav />
      <main>
        <SiteSections sections={p.sections} />
      </main>
      <Footer />
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: renderMarkdown(f.a).html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() },
            })),
          }}
        />
      )}
    </>
  );
}

import type { Metadata } from "next";
import { SectionHeader, Shell } from "@/components/content/kit";
import { G2Rating } from "@/components/G2Rating";
import { CASE_STUDIES_PATH } from "@/components/content/case-studies";
import { CaseStudySlider } from "@/components/content/CaseStudySlider";
import { StoriesBento } from "@/components/content/StoriesBento";
import { caseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/markdown";
import { featuredStories, photoStories, rotatingQuotes } from "./stories";

export function generateMetadata(): Metadata {
  const idx = caseStudies.index();
  return { title: idx.html_title, description: idx.meta_description, alternates: { canonical: `${SITE_URL}${CASE_STUDIES_PATH}` } };
}

/* Featured case studies in a slider, then a bento of customers' words. */
export default function CaseStudiesPage() {
  const idx = caseStudies.index();
  return (
    <Shell>
      <SectionHeader eyebrow="Case studies" title={idx.title} intro={idx.intro}>
        <G2Rating className="mt-7" />
      </SectionHeader>
      <div className="mt-[clamp(32px,4vw,48px)]">
        <CaseStudySlider slides={featuredStories()} />
      </div>
      <section aria-labelledby="customers-heading" className="mt-[clamp(64px,8vw,120px)]">
        <h2 id="customers-heading" className="text-[clamp(24px,2.4vw,32px)] leading-[1.2] font-normal tracking-[-0.015em]">
          {idx.testimonials_title ?? "Why AI teams choose CVAT for labeling their data"}
        </h2>
        {idx.testimonials_intro && <p className="mt-3 max-w-[560px] text-[15px] font-light text-surface/60">{idx.testimonials_intro}</p>}
        <div className="mt-8">
          <StoriesBento photos={photoStories()} quotes={rotatingQuotes()} />
        </div>
      </section>
    </Shell>
  );
}

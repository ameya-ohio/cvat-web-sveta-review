import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { CaseStudy } from "@/components/solutions/v2/CaseStudy";
import { HeroDeck } from "@/components/solutions/v2/HeroDeck";
import { WorkflowTabs } from "@/components/solutions/v2/WorkflowTabs";
import { CLOSING_CTA, HERO, MOCKUPS, STORY, USE_CASES, USE_CASES_HEADING, WORKFLOW } from "./content";

export const metadata: Metadata = {
  title: "Healthcare & Medical Imaging Data Annotation | CVAT.ai",
  description:
    "Turn surgical video, medical scans, and microscopy into validated training data for detection, segmentation, and clinical decision support.",
};

export default function HealthcarePage() {
  return (
    <>
      <Nav />
      <main>
        <HeroDeck hero={HERO} useCases={{ eyebrow: "Use cases", heading: USE_CASES_HEADING, items: USE_CASES }} />
        <WorkflowTabs heading="How it Works" cta={HERO.cta} tabs={WORKFLOW} mockups={MOCKUPS} />
        <CaseStudy {...STORY} />
        <SolutionCta {...CLOSING_CTA} divider={false} />
      </main>
      <Footer />
    </>
  );
}

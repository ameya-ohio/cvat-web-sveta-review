import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { CaseStudy } from "@/components/solutions/v2/CaseStudy";
import { HeroDeck } from "@/components/solutions/v2/HeroDeck";
import { WorkflowTabs } from "@/components/solutions/v2/WorkflowTabs";
import { CLOSING_CTA, HERO, MOCKUPS, STORY, USE_CASES, USE_CASES_HEADING, WORKFLOW } from "./content";

export const metadata: Metadata = {
  title: "Infrastructure & Utilities Data Annotation | CVAT.ai",
  description:
    "Turn drone, helicopter, and fixed-camera inspection imagery into validated training data for asset inspection, defect detection, and vegetation management.",
};

export default function InfrastructurePage() {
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

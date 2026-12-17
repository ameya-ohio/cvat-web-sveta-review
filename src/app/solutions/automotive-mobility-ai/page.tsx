import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { SolutionCta } from "@/components/solutions/SolutionCta";
import { CaseStudy } from "@/components/solutions/v2/CaseStudy";
import { HeroDeck } from "@/components/solutions/v2/HeroDeck";
import { WorkflowTabs } from "@/components/solutions/v2/WorkflowTabs";
import { CLOSING_CTA, MOCKUPS, STORY_CARD, USE_CASES } from "./content";

export const metadata: Metadata = {
  title: "Automotive & Mobility Data Annotation | CVAT.ai",
  description:
    "Turn multi-camera video, LiDAR, and radar into training-ready datasets for autonomous driving, ADAS, and in-cabin perception.",
};

const DEMO = { label: "Book a demo", href: "/#demo" };
export default function AutomotivePage() {
  return (
    <>
      <Nav />
      <main>
        <HeroDeck
          hero={{
            title: ["CVAT for Autonomous Driving", "& ADAS Perception"],
            description:
              "CVAT turns camera, LiDAR, and radar drives into validated training data for the corner cases behind perception failures, trusted in production by autonomy teams like FERNRIDE.",
            cta: DEMO,
          }}
          useCases={{ eyebrow: "Use cases", heading: "Turn Drive Data Into Safer Perception", items: USE_CASES }}
        />
        <WorkflowTabs
          heading="How it Works"
          cta={DEMO}
          mockups={MOCKUPS}
          tabs={[
            {
              label: "Integrate Seamlessly",
              title: "Start labeling without changing how you work",
              description:
                "Connect your storage, labels, and review stages as they are. Nothing to re-plumb.",
              ui: "connect",
            },
            {
              label: "Accelerate Validation",
              title: "Clear labeling backlogs faster",
              description:
                "AI pre-labels every frame. Your team or our experts fix what it misses.",
              ui: "label",
            },
            {
              label: "Ship with Confidence",
              title: "Catch label errors before they reach training",
              description:
                "Every job is scored against ground truth, so only clean data reaches training.",
              ui: "review",
            },
          ]}
        />
        <CaseStudy {...STORY_CARD} />
        <SolutionCta {...CLOSING_CTA} divider={false} />
      </main>
      <Footer />
    </>
  );
}

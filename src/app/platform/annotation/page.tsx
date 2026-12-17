import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { AnnotationDemo } from "@/components/platform/AnnotationDemo";
import { DataTypes } from "@/components/platform/DataTypes";
import { Orchestration } from "@/components/platform/Orchestration";
import { ProductHero } from "@/components/platform/ProductHero";
import { SolutionCta } from "@/components/solutions/SolutionCta";

export const metadata: Metadata = {
  title: "Annotation & Labeling | CVAT.ai",
  description: "The multimodal AI workspace for production-grade, training-ready data.",
};

/* Hero demo, the workspace, orchestration, then the solutions-style closing CTA. AI models and services have their own
   pages, so this one stays on the workspace and the workflow around it. */
export default function AnnotationPage() {
  return (
    <>
      <Nav />
      <main>
        <ProductHero
          title={"Annotation & labeling for real\u2011world AI"}
          description={"The multimodal AI workspace for production\u2011grade, training\u2011ready data."}
          cta={{ label: "Book a demo", href: "/#demo" }}
        >
          <AnnotationDemo />
        </ProductHero>
        <DataTypes />
        <Orchestration />
        <div className="pt-[clamp(96px,10vw,160px)]">
          <SolutionCta
            title={["CVAT is how ML teams", "ship real-world AI."]}
            cta={{ label: "Book a demo", href: "/#demo" }}
            image={{ src: "/assets/platform/annotation/cta-depot.jpg", alt: "Autonomous yard truck in a dark depot, lit by low sun under a half-raised door" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

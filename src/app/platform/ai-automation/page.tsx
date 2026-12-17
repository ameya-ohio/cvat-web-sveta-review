import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { ModelSteps } from "@/components/platform/ModelSteps";
import { ModelsPrivacy } from "@/components/platform/ModelsPrivacy";
import { ModelsHero } from "@/components/platform/ModelsHero";
import { SolutionCta } from "@/components/solutions/SolutionCta";

export const metadata: Metadata = {
  title: "AI Automation | CVAT.ai",
  description: "Connect open-source, hosted or in-house models and put them to work on every dataset you label.",
};

/* Model flexibility: any model, from anywhere, in the labeling workflow. Pipelines and scripting live on SDK / API;
   people on Human Protocol. Hero, connect/match/run, your models stay yours, then the closing CTA. */
export default function AiAutomationPage() {
  return (
    <>
      <Nav />
      <main>
        <ModelsHero
          title="AI automation with any model, from anywhere"
          description={"Connect open‑source, hosted or in‑house models and put them to work on every dataset you label."}
          cta={{ label: "Book a demo", href: "/#demo" }}
        />
        <ModelSteps />
        <ModelsPrivacy />
        <div className="pt-[clamp(96px,10vw,160px)]">
          <SolutionCta
            title={["CVAT is how ML teams", "ship real-world AI."]}
            cta={{ label: "Book a demo", href: "/#demo" }}
            image={{ src: "/assets/platform/ai-automation/cta-port.jpg", alt: "A driverless straddle carrier moving between container stacks under a ship-to-shore crane" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

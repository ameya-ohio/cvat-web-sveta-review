import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { HumanHero } from "@/components/platform/HumanHero";
import { HumanQuality } from "@/components/platform/HumanQuality";
import { ProjectBento } from "@/components/platform/ProjectBento";
import { SolutionCta } from "@/components/solutions/SolutionCta";

export const metadata: Metadata = {
  title: "Annotation Services | CVAT.ai",
  description: "CVAT-vetted specialists label image, video, 3D and audio, with domain experience across industries.",
};

/* Services: on-demand annotators through HUMAN Protocol. One benefit per section: capacity (hero, with a coverflow of
   industry work), then ease of project management (bento),
   then the quality story, then the closing CTA. Models live on
   AI Automation; pipelines on SDK / API. */
export default function HumanProtocolPage() {
  return (
    <>
      <Nav />
      <main>
        <HumanHero
          title="Add labeling capacity without hiring"
          description={"CVAT\u2011vetted specialists label image, video, 3D and audio, with domain experience across industries."}
          cta={{ label: "Book a demo", href: "/#demo" }}
        />
        <ProjectBento />
        <HumanQuality />
        <div className="pt-[clamp(96px,10vw,160px)]">
          <SolutionCta
            title={["CVAT is how ML teams", "ship real-world AI."]}
            cta={{ label: "Book a demo", href: "/#demo" }}
            image={{ src: "/assets/platform/human-protocol/cta-farm.jpg", alt: "An autonomous field robot working a row of a vegetable farm" }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

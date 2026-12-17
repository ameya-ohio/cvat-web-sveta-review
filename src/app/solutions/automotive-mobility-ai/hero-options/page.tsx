import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { HeroFullBleed, HeroStacked } from "@/components/solutions/HeroVariants";

/* Temporary review page for choosing the automotive hero. Delete once a direction is picked. */
export const metadata: Metadata = { title: "Hero options | CVAT.ai", robots: { index: false, follow: false } };

const ASSETS = "/assets/solutions/automotive";
const CTA = { label: "Book a demo", href: "/#demo" };

function Label({ children }: { children: string }) {
  return (
    <p className="bg-[#f1f1ed] px-gutter py-3 font-mono text-[12px] tracking-[0.1em] text-surface/70 uppercase">{children}</p>
  );
}

export default function HeroOptions() {
  return (
    <>
      <Nav />
      <main>
        <Label>Option 1: Scale national security style</Label>
        <HeroStacked
          title={["CVAT for Autonomous", "Driving & ADAS"]}
          description="CVAT turns camera, LiDAR, and radar drives into validated training data for the corner cases behind perception failures, trusted in production by autonomy teams like FERNRIDE."
          cta={CTA}
          photos={[
            { src: `${ASSETS}/edge.webp`, alt: "" },
            { src: `${ASSETS}/driver.webp`, alt: "" },
            { src: `${ASSETS}/signs.webp`, alt: "" },
            { src: `${ASSETS}/adas.webp`, alt: "" },
          ]}
        />

        <Label>Option 2: Scale insurance style</Label>
        <HeroFullBleed
          title={["Turn Drive Data Into", "Safer Perception"]}
          description="Label camera, LiDAR, and radar data across the corner cases that matter, from rain and glare to night driving and near-misses, to cut perception failures, shorten validation cycles, and ship ADAS with confidence."
          cta={CTA}
          photo={{
            src: `${ASSETS}/interchange-night.jpg`,
            width: 2400,
            height: 1599,
            alt: "Aerial view of a lit highway interchange at night",
          }}
        />
      </main>
    </>
  );
}

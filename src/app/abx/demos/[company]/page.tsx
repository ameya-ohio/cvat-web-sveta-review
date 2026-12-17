import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { AbxHero } from "@/components/abx/AbxHero";
import { GuidedDemo } from "@/components/abx/GuidedDemo";
import { HowCvatHelps } from "@/components/abx/HowCvatHelps";
import { WhyNow } from "@/components/abx/WhyNow";
import { ABX_DEMOS } from "@/content/abx";

/* Tailored demo pages, one per prospect, sent directly by a rep. Private by default: not indexed, not in nav. */

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(ABX_DEMOS).map((company) => ({ company }));
}

export async function generateMetadata({ params }: { params: Promise<{ company: string }> }): Promise<Metadata> {
  const { company } = await params;
  const data = ABX_DEMOS[company];
  return {
    title: data ? `CVAT for ${data.company}` : "CVAT",
    robots: { index: false, follow: false },
  };
}

export default async function AbxDemoPage({ params }: { params: Promise<{ company: string }> }) {
  const { company } = await params;
  const data = ABX_DEMOS[company];
  if (!data) notFound();
  return (
    <>
      <Nav />
      <main>
        <AbxHero data={data} />
        <WhyNow data={data} />
        <GuidedDemo data={data} />
        <HowCvatHelps data={data} />
      </main>
      <Footer />
    </>
  );
}

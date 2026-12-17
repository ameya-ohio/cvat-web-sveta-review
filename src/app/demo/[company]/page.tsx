import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/footer/Footer";
import { AbxHero } from "@/components/abx/AbxHero";
import { DemoHeader } from "@/components/abx/DemoHeader";
import { Testimonials } from "@/components/abx/Testimonials";
import { GuidedDemo } from "@/components/abx/GuidedDemo";
import { HowCvatHelps } from "@/components/abx/HowCvatHelps";
import { WhyNow } from "@/components/abx/WhyNow";
import { getDemoPage } from "@/lib/demoPages";

/* Tailored demo pages built by the demo agent and approved by the owning AE (see src/lib/demoPages.ts). Same page as
   /abx/demos, loaded from data. Private: not indexed, not in nav. A draft renders only with the AE's ?preview= token. */

type Props = { params: Promise<{ company: string }>; searchParams: Promise<{ preview?: string }> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { company } = await params;
  const { preview } = await searchParams;
  const data = await getDemoPage(company, preview);
  return { title: data ? `CVAT for ${data.company}` : "CVAT", robots: { index: false, follow: false } };
}

export default async function DemoPage({ params, searchParams }: Props) {
  const { company } = await params;
  const { preview } = await searchParams;
  const data = await getDemoPage(company, preview);
  if (!data) notFound();
  return (
    <>
      <DemoHeader rep={data.rep} />
      <main>
        <AbxHero data={data} />
        <WhyNow data={data} />
        <GuidedDemo data={data} />
        <HowCvatHelps data={data} />
        <Testimonials scenario={data.demo.scenario} />
      </main>
      <Footer g2Badges />
    </>
  );
}

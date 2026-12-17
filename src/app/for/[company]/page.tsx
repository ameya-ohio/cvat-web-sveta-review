import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { InstantDemoLanding } from "@/components/instant-demo/InstantDemoLanding";
import { prefill } from "@/lib/instantDemo";

/* go.cvat.ai/for/<company>: the AI SDR's outreach link (Kyle 11/11). A company that already has a page goes straight to
   it; otherwise the /demo form opens with their website filled in, so one click builds their demo. It never builds on
   its own: mail scanners open links, and a build costs money and counts against the daily cap. */

type Props = { params: Promise<{ company: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pf = await prefill((await params).company);
  return {
    title: pf?.company ? `A CVAT demo for ${pf.company}` : "Get your instant CVAT demo",
    description: "Get a live CVAT demo built around your company and your kind of data. No meeting needed.",
  };
}

export default async function ForCompanyPage({ params }: Props) {
  const pf = await prefill((await params).company);
  if (pf?.pageUrl) redirect(pf.pageUrl);
  return <InstantDemoLanding website={pf?.website} company={pf?.company} />;
}

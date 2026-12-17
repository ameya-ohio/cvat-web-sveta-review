import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { SdkDemo } from "@/components/platform/sdk/SdkDemo";
import { SdkHero } from "@/components/platform/sdk/SdkHero";
import { StackBento } from "@/components/platform/sdk/StackBento";
import { SdkStart, compact, getStats } from "@/components/platform/sdk/SdkSections";

export const metadata: Metadata = {
  title: "SDK & API | CVAT.ai",
  description: "A unified API, SDK and CLI that runs the whole loop from code — import, pre-label with your own models, gate on quality, export, repeat.",
};

/* Developer page, laid out after ai-sdk.dev. Thesis: the UI is where your team labels; the API, SDK and CLI are where your
   pipeline labels. Hero + a demo whose tabs walk the pipeline, integrations, live numbers, then a
   start-building closer (docs and recipes first, demo as the quiet secondary). */
export default async function SdkApiPage() {
  const st = await getStats();
  const stats = {
    stars: compact(st.stars),
    downloads: compact(st.downloads30),
    contributors: compact(st.contributors),
    daily: st.daily,
    avatars: st.avatars,
  };
  return (
    <>
      <Nav />
      <main>
        <SdkHero
          title="The labeling layer for your ML pipeline"
          description="A unified API, SDK and CLI that runs the whole loop from code — import, pre-label with your own models, gate on quality, export, repeat."
        />
        <SdkDemo />
        <StackBento stats={stats} />
        <SdkStart />
      </main>
      <Footer />
    </>
  );
}

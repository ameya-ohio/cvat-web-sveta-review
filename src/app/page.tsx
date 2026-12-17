import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/features/Features";
import { LogoStrip } from "@/components/logos/LogoStrip";
import { Footer } from "@/components/footer/Footer";
import { Enterprise } from "@/components/enterprise/Enterprise";
import { CtaBanner } from "@/components/cta/CtaBanner";
import { HomeStories } from "@/components/stories/HomeStories";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Enterprise />
        <HomeStories />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}

import Image from "next/image";
import { Download } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/footer/Footer";
import { PillButton } from "@/components/PillButton";
import { siteMetadata } from "@/components/site/SitePage";
import { PAGE, PageIntro } from "@/components/contact/ContactSections";
import { H2, ITEM_BODY, ITEM_TITLE } from "@/components/services/ServiceSections";
import { ABOUT, ASSETS, IDEA, INTRO } from "./content";

/* Title, description and canonical carry over from the Webflow page (src/content/site/media-kit.json). */
export const metadata = siteMetadata("media-kit");

/* Media kit: the logo and icon downloads, with the usage note. The logo file is white, so it sits on a dark card. */
export default function MediaKitPage() {
  return (
    <>
      <Nav />
      <main>
        <section className={`${PAGE} pb-[clamp(72px,8vw,120px)]`}>
          <PageIntro title={INTRO.title} description={INTRO.description}>
            <div className="mt-10">
              <PillButton href={INTRO.cta.href} variant="dark">
                {INTRO.cta.label}
              </PillButton>
            </div>
          </PageIntro>

          <div className="mt-[clamp(56px,7vw,112px)] grid gap-[clamp(12px,1.4vw,20px)] md:grid-cols-3">
            <div className="rounded-2xl border border-surface/10 p-[clamp(20px,2.4vw,32px)]">
              <h2 className={ITEM_TITLE}>{ABOUT.title}</h2>
              <div className={`mt-3 flex flex-col gap-2 ${ITEM_BODY}`}>
                {ABOUT.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            {ASSETS.map((a) => (
              <a key={a.label} href={a.href} target="_blank" rel="noopener noreferrer" className={`group flex flex-col rounded-2xl p-[clamp(20px,2.4vw,32px)] ${a.label === "LOGO" ? "bg-surface text-white" : "bg-[#f4f4f1]"}`}>
                <span className="flex flex-1 items-center justify-center py-10">
                  <Image src={a.src} alt={`CVAT ${a.label.toLowerCase()}`} width={a.width} height={a.height} className={a.label === "ICON" ? "size-24 rounded-2xl" : "h-8 w-auto"} />
                </span>
                <span className="flex items-center justify-between text-[14px] tracking-[0.08em]">
                  {a.label}
                  <Download className="size-4 opacity-55 transition-transform group-hover:translate-y-0.5" aria-hidden />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-[clamp(72px,8vw,120px)] flex flex-col items-start gap-8 border-t border-surface/10 pt-10 md:flex-row md:items-end md:justify-between">
            <h2 className={H2}>
              {IDEA.title.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
            <PillButton href={IDEA.cta.href} variant="soft">
              {IDEA.cta.label}
            </PillButton>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

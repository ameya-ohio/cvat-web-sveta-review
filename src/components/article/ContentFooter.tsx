import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { CvatWordmark, DiscordIcon, GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import { LINKS } from "@/lib/site";
import { COMPLIANCE_BADGES, LEGAL_LINKS } from "@/components/footer/footer-data";
import { NewsletterForm } from "@/components/footer/NewsletterForm";

/*
 * Footer for the content pages (blog, changelog): the job here is the
 * newsletter, so it leads with the signup, then a thin bar with the logo,
 * compliance badges, legal links and socials.
 */

const SOCIALS: { label: string; href: string; icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { label: "CVAT on GitHub", href: LINKS.github, icon: GitHubIcon },
  { label: "CVAT on Discord", href: LINKS.discord, icon: DiscordIcon },
  { label: "CVAT on YouTube", href: LINKS.youtube, icon: YouTubeIcon },
  { label: "CVAT on LinkedIn", href: LINKS.linkedin, icon: LinkedInIcon },
];

export function ContentFooter() {
  return (
    <footer className="bg-surface text-white">
      <section id="subscribe" aria-labelledby="subscribe-heading" className="scroll-mt-24 px-gutter py-[clamp(56px,8vw,112px)]">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="font-mono text-[12px] tracking-[0.13em] text-white/50 uppercase">The CVAT newsletter</p>
            <h2 id="subscribe-heading" className="mt-4 text-[clamp(30px,3.6vw,48px)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
              Annotation insights and product updates, once a month.
            </h2>
          </div>
          <div className="max-w-[440px]">
            <NewsletterForm />
          </div>
        </div>
      </section>

      <div className="border-t border-white/12 px-gutter py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href="/" aria-label="CVAT home" className="inline-block">
              <CvatWordmark className="h-3.5 w-[77px]" aria-hidden />
            </Link>
            <span className="text-[12px] text-white/50">© 2026 CVAT.ai Corporation</span>
            <ul aria-label="Compliance" className="flex flex-wrap items-center gap-1.5">
              {COMPLIANCE_BADGES.map((b) => (
                <li key={b} className="inline-flex h-5 items-center rounded border border-white/15 px-1.5 text-[11px] text-white/55">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <ul aria-label="Legal" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="text-white/55 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex items-center">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid size-8 place-items-center rounded-full text-white/55 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="size-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

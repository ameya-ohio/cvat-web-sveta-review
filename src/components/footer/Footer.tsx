import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { CvatWordmark, DiscordIcon, GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";
import { LINKS } from "@/lib/site";
import { G2Badges } from "@/components/G2Rating";
import { COMPLIANCE_BADGES, FOOTER_COLUMNS, LEGAL_LINKS, type FooterLink } from "./footer-data";
import { NewsletterForm } from "./NewsletterForm";

const SOCIALS: { label: string; href: string; icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { label: "CVAT on GitHub", href: LINKS.github, icon: GitHubIcon },
  { label: "CVAT on Discord", href: LINKS.discord, icon: DiscordIcon },
  { label: "CVAT on YouTube", href: LINKS.youtube, icon: YouTubeIcon },
  { label: "CVAT on LinkedIn", href: LINKS.linkedin, icon: LinkedInIcon },
];

function FooterAnchor({ link, strong }: { link: FooterLink; strong?: boolean }) {
  const external = link.href.startsWith("http");
  return (
    <a
      href={link.href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`transition-colors duration-150 hover:text-white ${strong ? "text-white/90" : "text-white/60"}`}
    >
      {link.label}
    </a>
  );
}

/* g2Badges: the G2 badges in the bottom row (built demo pages, Kyle 12/4). */
export function Footer({ g2Badges = false }: { g2Badges?: boolean } = {}) {
  return (
    <footer className="bg-surface px-gutter pt-[clamp(56px,9vh,96px)] pb-10 text-white">
      <h2 className="sr-only">Site footer</h2>
      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2.8fr)]">
        <div className="max-w-[400px]">
          <Link href="/" aria-label="CVAT home" className="inline-block">
            <CvatWordmark className="h-4 w-[88px]" aria-hidden />
          </Link>
          <p className="mt-6 text-[15px] text-white/85">Product updates and annotation insights, monthly.</p>
          <NewsletterForm />
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {FOOTER_COLUMNS.map((column, i) => (
            <div key={i} className="flex flex-col gap-8">
              {column.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[15px] font-medium text-white/50">{group.title}</h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}`} className="text-[15px] leading-6 font-medium">
                        <FooterAnchor link={link} strong />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-14 flex flex-col gap-6 border-t border-white/12 pt-6 md:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {g2Badges && <G2Badges className="h-[72px]" />}
            <ul aria-label="Compliance" className="flex flex-wrap items-center gap-2">
              {COMPLIANCE_BADGES.map((badge) => (
                <li
                  key={badge}
                  className="inline-flex h-6 items-center rounded-md border border-white/15 px-2 text-[12px] font-medium tracking-[0.02em] text-white/60"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>
          <ul className="flex items-center gap-1">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col-reverse gap-3 text-[13px] md:flex-row md:items-center md:justify-between">
          <p className="text-white/55">© 2026 CVAT.ai Corporation</p>
          <ul aria-label="Legal" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <FooterAnchor link={link} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

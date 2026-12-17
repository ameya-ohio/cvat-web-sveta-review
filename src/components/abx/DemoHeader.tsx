import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { PillButton } from "@/components/PillButton";
import { GitHubIcon } from "@/components/icons";
import { G2Chip } from "@/components/G2Rating";
import { githubStars, starsLabel } from "@/lib/github-stars";
import { RepAvatar } from "./RepAvatar";
import type { Person } from "./types";

/* The slim header on demo pages and the /demo form (Kyle 11/4): no site menu, just the CVAT logo, GitHub stars and a
   "Book a demo" button that goes to the page's own rep when there is one. */
/* G2 chip beside the GitHub stars (Kyle 12/4); on phones only when there is no button competing for the room. */
/* cta={false} on the /demo form page (Kyle 11/20): one action per page, no "Book a demo" competing with the form. */
export async function DemoHeader({ rep, cta = true }: { rep?: Person & { bookingUrl: string }; cta?: boolean }) {
  const count = await githubStars();
  return (
    <header className="sticky top-0 z-[100] flex h-[76px] items-center justify-between border-b border-surface/[0.06] bg-white/90 px-gutter backdrop-blur-[10px]">
      <Link href="/" aria-label="CVAT home" className="shrink-0">
        <Image src="/images/cvat-logo-black.svg" alt="CVAT" width={88} height={16} priority className="h-4 w-auto" />
      </Link>
      <div className="flex items-center gap-5">
        <a
          href="https://github.com/cvat-ai/cvat"
          target="_blank"
          rel="noreferrer"
          aria-label={`CVAT on GitHub, ${count.toLocaleString("en-US")} stars`}
          className="hidden items-center gap-1.5 text-[15px] font-medium text-surface/80 transition-colors hover:text-surface sm:flex"
        >
          <GitHubIcon className="size-[19px]" />
          <span>{starsLabel(count)}</span>
          <Star aria-hidden className="size-3.5 fill-current" />
        </a>
        <G2Chip className={cta ? "hidden sm:flex" : "flex"} />
        {!cta ? null : rep ? (
          <span className="flex items-center gap-3">
            <RepAvatar rep={rep} className="size-9 max-sm:hidden" />
            {/* Phones: the rep's name pushed the button over the logo (11/19). */}
            <PillButton href={rep.bookingUrl}>Book a demo<span className="max-sm:hidden"> with {rep.name.split(" ")[0]}</span></PillButton>
          </span>
        ) : (
          <PillButton href="/sales">Book a demo</PillButton>
        )}
      </div>
    </header>
  );
}

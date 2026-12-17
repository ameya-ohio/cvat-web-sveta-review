import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PillButton } from "@/components/PillButton";
import { GitHubIcon } from "@/components/icons";
import { H2, ITEM_BODY, ITEM_TITLE, SECTION, SENTENCE } from "@/components/services/ServiceSections";
import { cn } from "@/lib/utils";

/* Sections for /about, in the services pages' type scale and spacing. */

type Event = { year: string; body?: string; before?: string; acronym?: readonly string[]; after?: string };

/** The company's history: four dates on a hairline, each with its paragraph. */
export function Timeline({ id, title, events }: { id: string; title: string; events: readonly Event[] }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <h2 id={id} className={cn(H2, "max-w-[22ch]")}>
        {title}
      </h2>
      <ol className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(24px,3vw,48px)] sm:grid-cols-2 lg:grid-cols-4">
        {events.map((e) => (
          <li key={e.year} className="border-t border-surface/10 pt-6 pb-10">
            <p className="text-[clamp(28px,2.6vw,40px)] leading-none tracking-[-0.05em]">{e.year}</p>
            <p className={cn("mt-5", ITEM_BODY)}>
              {e.body ?? (
                <>
                  {e.before}
                  {e.acronym?.map((w, i) => (
                    <span key={w}>
                      {i > 0 && " "}
                      <span className="text-orange-deep">{w[0]}</span>
                      {w.slice(1)}
                    </span>
                  ))}
                  {e.after}
                </>
              )}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Mission({ id, title, body, image }: { id: string; title: string; body: string; image: { src: string; width: number; height: number } }) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <h2 id={id} className={H2}>
          {title}
        </h2>
        <p className="text-[clamp(20px,1.8vw,26px)] leading-[1.35] tracking-[-0.035em] text-pretty">{body}</p>
      </div>
      <Image src={image.src} alt="" width={image.width} height={image.height} className="mt-[clamp(40px,5vw,72px)] h-auto w-full" />
    </section>
  );
}

type Person = { name: string; role: string; photo: string; bio?: string };

export function Team({
  id,
  title,
  founders,
  members,
  community,
}: {
  id: string;
  title: string;
  founders: readonly (Person & { bio: string })[];
  members: readonly Person[];
  community: { name: string; role: string; href: string };
}) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      <ul className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(16px,2vw,28px)] md:grid-cols-2">
        {founders.map((f) => (
          <li key={f.name} className="flex flex-col gap-6 rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)] sm:flex-row sm:items-start">
            <Image src={f.photo} alt={f.name} width={600} height={600} className="size-[clamp(112px,10vw,148px)] flex-none rounded-xl object-cover" />
            <div>
              <h3 className="text-[clamp(22px,1.8vw,26px)] leading-[1.15] tracking-[-0.04em]">{f.name}</h3>
              <p className="mt-1.5 text-[14px] tracking-[-0.01em] text-surface/55">{f.role}</p>
              <p className={cn("mt-4", ITEM_BODY)}>{f.bio}</p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-[clamp(28px,3vw,44px)] grid grid-cols-2 gap-x-[clamp(16px,2vw,28px)] gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {members.map((m) => (
          <li key={m.name}>
            <Image src={m.photo} alt={m.name} width={240} height={240} className="aspect-square w-full rounded-xl bg-[#f3f3f3] object-cover" />
            <h3 className="mt-4 text-[16px] leading-[1.25] tracking-[-0.025em]">{m.name}</h3>
            <p className="mt-1 text-[14px] leading-[1.35] tracking-[-0.01em] text-surface/55">{m.role}</p>
          </li>
        ))}
        <li>
          <a href={community.href} target="_blank" rel="noopener noreferrer" className="group block">
            <span className="grid aspect-square w-full place-items-center rounded-xl bg-surface text-white transition-colors group-hover:bg-black">
              <GitHubIcon className="size-[34%]" />
            </span>
            <span className="mt-4 flex items-center gap-1 text-[16px] leading-[1.25] tracking-[-0.025em]">
              {community.name}
              <ArrowUpRight className="size-3.5 text-surface/45" aria-hidden />
            </span>
            <span className="mt-1 block text-[14px] leading-[1.35] tracking-[-0.01em] text-surface/55">{community.role}</span>
          </a>
        </li>
      </ul>
    </section>
  );
}

/** Offices on the left, the three onward links on the right. */
export function Contact({
  id,
  title,
  offices,
  links,
}: {
  id: string;
  title: string;
  offices: readonly { title: string; address: string; href: string }[];
  links: readonly { title: string; body: string; cta: { label: string; href: string } }[];
}) {
  return (
    <section aria-labelledby={id} className={SECTION}>
      <div className="grid gap-x-[clamp(32px,6vw,120px)] gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <h2 id={id} className={H2}>
            {title}
          </h2>
          <ul className="mt-10 flex flex-col">
            {offices.map((o) => (
              <li key={o.title} className="border-t border-surface/10 py-6">
                <h3 className={ITEM_TITLE}>{o.title}</h3>
                <a
                  href={o.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn("mt-2 inline-block underline decoration-surface/20 underline-offset-4 hover:decoration-surface/60", SENTENCE)}
                >
                  {o.address}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid content-start gap-[clamp(12px,1.4vw,20px)]">
          {links.map((l) => (
            <li key={l.title} className="flex flex-col gap-5 rounded-2xl bg-[#f4f4f1] p-[clamp(20px,2.4vw,32px)] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className={ITEM_TITLE}>{l.title}</h3>
                <p className={cn("mt-2", ITEM_BODY)}>{l.body}</p>
              </div>
              <div className="flex-none">
                <PillButton href={l.cta.href} variant="light">
                  {l.cta.label}
                </PillButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


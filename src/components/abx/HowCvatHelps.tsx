import { PillButton } from "@/components/PillButton";
import { RepAvatar } from "./RepAvatar";
import type { AbxDemo } from "./types";

/* Closing section: what CVAT does for this company, one point per signal, then the rep and a way to book time. */
export function HowCvatHelps({ data }: { data: AbxDemo }) {
  const { help, rep } = data;
  return (
    <section aria-labelledby="help-title" className="bg-surface bg-[radial-gradient(90%_70%_at_100%_100%,rgba(255,115,0,0.32),transparent_60%),radial-gradient(60%_50%_at_0%_0%,rgba(255,168,0,0.10),transparent_60%)] px-gutter py-[clamp(72px,8.6vw,124px)] text-white">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[640px]">
          <p className="mb-3 text-[14px] font-medium tracking-[0.12em] text-orange uppercase">How CVAT helps</p>
          <h2 id="help-title" className="text-[clamp(32px,3.33vw,48px)] leading-[1.1] tracking-[-0.05em] text-balance">
            {help.title}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.4] text-white/65">{help.description}</p>
        </div>
        <ul className="mt-[clamp(40px,5vw,64px)] grid gap-4 md:grid-cols-3">
          {help.points.map((p) => (
            <li key={p.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7">
              <span aria-hidden className="mb-4 block h-1 w-10 rounded-full bg-orange" />
              <h3 className="text-[20px] leading-[1.2] font-medium tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.5] text-white/65">{p.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-[clamp(48px,6vw,80px)] flex flex-col items-start gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-3 text-[15px] text-white/60">
            <RepAvatar rep={rep} className="size-12 text-[13px] ring-2 ring-orange" />
            <span>
              <span className="block text-white">{rep.name}</span>
              {rep.title}
            </span>
          </span>
          <PillButton href={rep.bookingUrl}>
            Book time with {rep.name.split(" ")[0]}
          </PillButton>
        </div>
      </div>
    </section>
  );
}

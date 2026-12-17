import { PillButton } from "@/components/PillButton";

type Cta = { label: string; href: string };

/** Closing call to action: a gradient panel in the same family as the feature panels. Defaults are the homepage's. */
export function CtaBanner({
  title = "Ship your next model on data you control.",
  description = "Start with the open-source core, or talk to us about running CVAT at enterprise scale.",
  ctas = [{ label: "Book a demo", href: "#demo" }],
  note,
}: {
  title?: string;
  description?: string;
  ctas?: readonly Cta[];
  /** Small print under the buttons. */
  note?: string;
} = {}) {
  return (
    <section aria-labelledby="cta-title" className="bg-white pt-[clamp(8px,2vh,24px)] text-surface">
      <div className="cta-panel relative isolate flex min-h-[clamp(360px,48vh,520px)] flex-col items-center justify-center overflow-hidden px-gutter py-14 text-center">
        <h2 id="cta-title" className="text-h2 max-w-[22ch] text-balance">
          {title}
        </h2>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.5] text-surface/70">{description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {ctas.map((c, i) => (
            <PillButton key={c.href} href={c.href} variant={i === 0 ? "dark" : "light"}>
              {c.label}
            </PillButton>
          ))}
        </div>
        {note && <p className="mt-6 text-[13px] tracking-[-0.01em] text-surface/55">{note}</p>}
      </div>
    </section>
  );
}

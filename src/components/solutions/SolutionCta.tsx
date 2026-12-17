import Image from "next/image";
import { PillButton } from "@/components/PillButton";

type Props = {
  /** One line per array entry. */
  title: readonly string[];
  cta: { label: string; href: string };
  image: { src: string; alt: string; position?: string };
  /** Optional short list under the headline. */
  points?: readonly string[];
  /** Hairline above the block. Off when the section above already closes with its own spacing. */
  divider?: boolean;
};

/** Closing call to action: headline and one button on the left, a tall captioned photo on the right. */
export function SolutionCta({ title, cta, image, points, divider = true }: Props) {
  return (
    <section aria-labelledby="cta-title" className="bg-white px-gutter pt-8 pb-20 text-surface">
      <div className={`grid items-center gap-10 md:grid-cols-2 ${divider ? "border-t border-surface/10 pt-12" : ""}`}>
        <div>
          <h2 id="cta-title" className="text-[clamp(32px,3.33vw,48px)] leading-[1.1] font-normal tracking-[-0.05em]">
            {title.map((line, i) => (
              <span key={line} className="sm:block">
                {i > 0 ? " " : null}
                {line}
              </span>
            ))}
          </h2>
          {points && (
            <ul className="mt-8 flex flex-col gap-3">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[16px] leading-[1.35] tracking-[-0.02em] text-surface/65">
                  <span aria-hidden className="mt-[0.45em] size-1.5 flex-none rounded-full bg-orange" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-10">
            <PillButton href={cta.href} variant="soft">
              {cta.label}
            </PillButton>
          </div>
        </div>

        <figure className="relative aspect-[390/486] w-full overflow-hidden rounded-[3px] bg-[#f1f1ed] md:max-w-[390px] md:justify-self-end">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 390px, 100vw" className={`object-cover ${image.position ?? ""}`} />
          <figcaption className="absolute bottom-4 left-4 flex items-center rounded-full bg-white/90 px-3 py-2 backdrop-blur-sm">
            <Image src="/images/cvat-logo-black.svg" alt="CVAT" width={88} height={16} className="h-2.5 w-auto" />
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

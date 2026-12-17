import { PillButton } from "./PillButton";
import { DitherBackground } from "./DitherBackground";
import { Workspace } from "./workspace/workspace";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-white text-surface">
      <div className="grid items-end gap-8 px-gutter pt-[clamp(48px,9vh,120px)] pb-[clamp(36px,6vh,72px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-10">
        <div>
          <h1
            id="hero-title"
            className="text-h1 text-balance"
          >
            CVAT is how ML teams ship <span className="whitespace-nowrap">real-world</span> AI.
          </h1>
        </div>

        <div className="pb-2">
          <p className="mb-6 max-w-[36ch] text-[17px] leading-[1.5] text-surface/65">
            The open-source annotation platform thousands of teams already run, now built for enterprise scale
            and security.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href="#demo">Book a demo</PillButton>
            <PillButton href="https://app.cvat.ai/auth/register" variant="outline">
              Get started
            </PillButton>
          </div>
        </div>
      </div>

      <div className="relative bg-surface">
        <DitherBackground className="absolute inset-0 size-full" />
        <Workspace />
      </div>

    </section>
  );
}

"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Box, Sparkles, CircleDot, Grip, MousePointer2, Move, Pentagon, RectangleHorizontal, RotateCcw, ScanSearch, Spline, Square, Tag, WandSparkles } from "lucide-react";
import { BLUE, CVAT_FONT } from "@/components/platform/cvat-ui";
import { Deck } from "./Deck";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { PillButton } from "@/components/PillButton";
import { DitherBackground } from "@/components/DitherBackground";
import { Workspace } from "@/components/workspace/workspace";
import { JobBoard } from "@/components/platform/Orchestration";
import { StorageVisual } from "@/components/platform/sdk/StackBento";
import { HoneypotScene, ReviewScene } from "@/components/platform/HumanQuality";
import type { SceneProps } from "@/components/platform/StepsSplit";
import type { CaseStudyProps } from "@/components/solutions/v2/CaseStudy";
import { logoFit } from "@/lib/logo-fit";
import { SURFACE_CLASS, inkLift } from "@/components/brand/surfaces";
import "@/components/brand/brand-gradient.css";

/* The generic CVAT sales deck. Every visual is a live component or asset from the site, so the deck moves with the
   product pages. Type is sized in vh so a 16:9 screen of any resolution shows the same slide. */

const H1 = "text-[clamp(44px,7.4vh,96px)] leading-[1.02] tracking-[-0.05em] text-balance";
const H2 = "text-[clamp(36px,5.6vh,72px)] leading-[1.05] tracking-[-0.05em] text-balance";
const H3 = "text-[clamp(18px,2.6vh,30px)] leading-[1.15] tracking-[-0.04em]";
const BODY = "text-[clamp(14px,1.9vh,21px)] leading-[1.35] tracking-[-0.02em] text-surface/65";
const PAD = "px-[5vw] py-[7vh]";

/* Grey product panel, the same surface the platform bentos use. */
function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("relative min-h-0 overflow-hidden rounded-[4px] bg-[#e4e4df] bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(255,255,255,0.85),transparent)]", className)}>{children}</div>;
}

/* ---------- 1. Title ---------- */

function TitleSlide() {
  return (
    <section className="grid h-full grid-cols-[minmax(0,4fr)_minmax(0,7fr)] bg-white text-surface">
      <div className={cn("flex flex-col justify-between", PAD)}>
        <Image src="/images/cvat-logo-black.svg" alt="CVAT" width={110} height={20} priority className="h-[2.4vh] w-auto self-start" />
        <h1 className={cn(H1, "text-[clamp(40px,6.4vh,84px)] leading-[1.02]")}>The data labeling solution for real‑world AI</h1>
      </div>
      <div className="relative flex items-center overflow-hidden bg-surface">
        <DitherBackground className="absolute inset-0 size-full" />
        <Workspace />
      </div>
    </section>
  );
}

/* ---------- 2. The platform ---------- */

function Tile({ title, line, children, className }: { title: string; line: string; children: ReactNode; className?: string }) {
  return (
    <Panel className={cn("flex flex-col p-[2.6vh]", className)}>
      <div className="grid min-h-0 flex-1 place-items-center overflow-hidden">{children}</div>
      <h3 className={cn(H3, "mt-[2vh]")}>{title}</h3>
      <p className={cn(BODY, "mt-[0.8vh]")}>{line}</p>
    </Panel>
  );
}

/* Model flexibility: Segment Anything, model hubs and your own models all feed CVAT. Boxes share one width so every
   line starts at the same x; the top and bottom lines mirror each other into the CVAT tile. */
const SOURCE_BOX = "flex w-full items-center gap-[0.8vh] rounded-xl border border-surface/10 bg-white px-[1.2vh] py-[0.9vh] text-[clamp(11px,1.5vh,16px)] whitespace-nowrap shadow-[0_8px_20px_-12px_rgba(26,26,26,0.3)]";
const sdkLogo = (n: string) => `/assets/platform/sdk/logos/${n}.svg`;
const BOX_W = 46; // % of the diagram
const TILE_W = 22; // % of the diagram

function ModelFlexibility() {
  const x0 = BOX_W;
  const x1 = 100 - TILE_W;
  const mid = (x0 + x1) / 2;
  const curve = (y: number) => `M ${x0} ${y} H ${mid - 4} Q ${mid} ${y} ${mid} ${y + (50 - y) * 0.2} V ${50 - (50 - y) * 0.2} Q ${mid} 50 ${mid + 4} 50 H ${x1}`;
  return (
    <div aria-hidden className="relative h-full w-full">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {[curve(18), `M ${x0} 50 H ${x1}`, curve(82)].map((d, i) => (
          <path key={i} d={d} fill="none" stroke="#f5b14a" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {[
        { top: "18%", body: <><Sparkles className="size-[1.9vh] text-[#0866ff]" strokeWidth={2} /> Segment Anything</> },
        {
          top: "50%",
          body: (
            <>
              <Image src={sdkLogo("huggingface")} alt="" width={18} height={18} className="size-[1.9vh]" />
              <Image src={sdkLogo("roboflow")} alt="" width={18} height={18} className="size-[1.9vh]" />
              Model hubs
            </>
          ),
        },
        { top: "82%", body: <><Box className="size-[1.9vh] text-orange" strokeWidth={2} /> Custom models</> },
      ].map((b) => (
        <div key={b.top} className="absolute left-0 -translate-y-1/2" style={{ top: b.top, width: `${BOX_W}%` }}>
          <span className={SOURCE_BOX}>{b.body}</span>
        </div>
      ))}
      <div className="absolute top-1/2 right-0 grid aspect-square -translate-y-1/2 place-items-center rounded-2xl bg-surface shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)]" style={{ width: `${TILE_W}%` }}>
        <Image src="/images/cvat-logo.svg" alt="" width={60} height={11} className="w-[68%]" />
      </div>
    </div>
  );
}

/* CVAT's annotation tool rail (cursor, move, rotate · fit, zoom · AI tools, shapes, tag), laid in one row to fit
   the tile. */
const TOOL_GROUPS = [
  [MousePointer2, Move, RotateCcw],
  [RectangleHorizontal, ScanSearch],
  [WandSparkles, Square, Pentagon, Spline, Grip, CircleDot, Box, Tag],
] as const;

function ToolBar() {
  return (
    <div aria-hidden className="flex items-center gap-[min(0.5vh,0.25vw)] rounded-2xl border border-surface/10 bg-white px-[min(1.2vh,0.6vw)] py-[1vh] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.35)]">
      {TOOL_GROUPS.map((group, g) => (
        <span key={g} className="flex items-center gap-[min(0.5vh,0.25vw)]">
          {g > 0 ? <span className="mx-[0.3vh] h-[2.4vh] w-px bg-surface/15" /> : null}
          {group.map((Icon, i) => (
            <span key={i} className={cn("grid size-[min(3.1vh,1.55vw)] place-items-center rounded-lg text-surface/80", g === 0 && i === 0 && "bg-surface/[0.07] text-surface")}>
              <Icon className="size-[min(1.8vh,0.95vw)]" strokeWidth={1.75} fill={g === 0 && i === 0 ? "currentColor" : "none"} />
            </span>
          ))}
        </span>
      ))}
    </div>
  );
}

function PlatformSlide() {
  return (
    <section className={cn("flex h-full flex-col bg-white text-surface", PAD)}>
      <h2 className={H2}>Everything you need to label real‑world data</h2>
      <div className="mt-[4vh] grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-[1.6vh]">
        <Tile title="Data labeling service, on demand" line="Expert annotators join your project when you need them." className="row-span-2">
          <Image src="/assets/deck/labeling-services.webp" alt="An annotator reviewing labeled construction equipment in CVAT" width={1130} height={700} sizes="30vw" className="h-auto max-h-full w-full object-contain" />
        </Tile>
        <Tile title="AI-assisted labeling" line="Supports open‑source, hosted and in‑house models.">
          <ModelFlexibility />
        </Tile>
        <Tile title="Full-featured annotation tools" line="Dedicated multi-modal controls for simple and complex tasks.">
          <ToolBar />
        </Tile>
        <Tile title="Integrations" line="SDK, API and your cloud storage.">
          <StorageVisual />
        </Tile>
        <Tile title="Custom workflows" line="Stages, roles and reviews your team defines.">
          <div className="w-[150%] origin-center scale-[0.66]">
            <JobBoard />
          </div>
        </Tile>
      </div>
    </section>
  );
}

/* ---------- 3. Quality ---------- */
/* Annotation quality workflows: CVAT's Quality control requirements, one per aspect of quality. Requirement names are
   set by the team; metrics and thresholds are CVAT's (Recall, Jaccard Index, Accuracy, Precision). */
const REQUIREMENTS = [
  { name: "Completeness", metric: "Recall", threshold: "95%" },
  { name: "Geometric accuracy", metric: "Jaccard Index", threshold: "85%" },
  { name: "Consistency", metric: "Accuracy", threshold: "92%" },
  { name: "Compliance", metric: "Precision", threshold: "90%" },
] as const;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function RequirementsScene(_: SceneProps) {
  return (
    <div className="absolute inset-0 grid place-items-center p-[2.4vh]">
      <div className="w-full rounded-xl bg-white p-[2vh] text-[clamp(11px,1.45vh,16px)] text-[#262626] shadow-[0_12px_30px_-20px_rgba(0,0,0,0.35)]" style={CVAT_FONT}>
        <p className="text-[clamp(13px,1.8vh,20px)]">Quality control</p>
        <div className="mt-[1vh] flex border-b border-[#f0f0f0]">
          {["Requirements", "Jobs", "Settings"].map((t, i) => (
            <span key={t} className={cn("px-[1vh] py-[0.8vh]", i === 0 ? "border-b-2" : "text-[#8c8c8c]")} style={i === 0 ? { borderColor: BLUE, color: BLUE } : undefined}>
              {t}
            </span>
          ))}
        </div>
        <div className="mt-[1vh] grid grid-cols-[1.5fr_1fr_0.7fr_auto] items-center gap-x-[1vh] text-[#8c8c8c]">
          <span className="py-[0.6vh]">Name</span>
          <span>Target metric</span>
          <span>Threshold</span>
          <span>Enabled</span>
        </div>
        {REQUIREMENTS.map((r) => (
          <div key={r.name} className="grid grid-cols-[1.5fr_1fr_0.7fr_auto] items-center gap-x-[1vh] border-t border-[#f0f0f0] py-[1vh]">
            <span>{r.name}</span>
            <span className="text-[#595959]">{r.metric}</span>
            <span className="tabular-nums">≥ {r.threshold}</span>
            <span className="relative inline-block h-[1.8vh] w-[3.4vh] rounded-full" style={{ background: BLUE }}>
              <span className="absolute top-[0.2vh] right-[0.2vh] size-[1.4vh] rounded-full bg-white" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const QUALITY = [
  {
    lead: "Manual validation.",
    line: "Experts review every job or a sample, open issues right on the object and send work back for rework. Cross‑validation adds consensus scores.",
    Scene: ReviewScene,
  },
  {
    lead: "Automatic validation.",
    line: "Ground Truth benchmarks every annotator against a gold standard.",
    Scene: HoneypotScene,
  },
  {
    lead: "Annotation quality workflows.",
    line: "Set the requirements each dataset must meet for completeness, accuracy, consistency and compliance.",
    Scene: RequirementsScene,
  },
] as const;

function QualitySlide() {
  const reduced = useReducedMotion();
  return (
    <section className={cn("flex h-full flex-col bg-[#fafafa] text-surface", PAD)}>
      <h2 className={H2}>Create high‑quality training data</h2>
      <p className={cn(BODY, "mt-[1.6vh] max-w-[60ch]")}>Define your own custom validation workflows for scalable quality control.</p>
      <div className="mt-[4.5vh] grid min-h-0 flex-1 grid-cols-3 gap-[2.4vw]">
        {QUALITY.map(({ lead, line, Scene }) => (
          <div key={lead} className="flex min-h-0 flex-col">
            <Panel className="aspect-square h-[min(48vh,28vw)] self-start">
              <Scene active reduced={reduced} />
            </Panel>
            <p className="mt-[2.6vh] max-w-[36ch] text-[clamp(15px,2.2vh,24px)] leading-[1.3] tracking-[-0.03em] text-surface/60">
              <span className="text-surface">{lead}</span> {line}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- 4. Customer stories ---------- */

/* The case-studies page's photo tiles (photo, orange logo square, glass caption), condensed for a slide. Industries
   are the solutions page each story belongs to; results are the case studies' own figures. */
const INDUSTRY: Record<string, string> = {
  FERNRIDE: "Autonomous trucking",
  "UIC Urology": "Surgical AI",
  Robonotic: "Environmental AI",
  ProMetronics: "Industrial AI",
  Jama: "Waste management",
};

type Size = "l" | "m" | "s";
const SPAN: Record<Size, string> = { l: "col-span-2 row-span-2", m: "col-span-2", s: "" };

function StoryTile({ s, size }: { s: CaseStudyProps; size: Size }) {
  const stat = size !== "s" ? s.stats?.[0] : undefined;
  const big = size === "l";
  return (
    <figure className={cn("relative isolate m-0 flex min-h-0 flex-col justify-between overflow-hidden rounded-2xl", big ? "p-[2.6vh]" : "p-[1.8vh]", SPAN[size])}>
      <Image src={s.photo.src} alt={s.photo.alt} fill sizes={big ? "42vw" : size === "m" ? "36vw" : "18vw"} className={cn("-z-10 object-cover", s.photo.position ?? "object-center")} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/15 to-black/0" />
      <span className={cn("grid place-items-center self-end rounded-xl bg-orange shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)]", big ? "size-[7.4vh]" : "size-[5.6vh]")}>
        <Image src={s.logo.src} alt={s.company} width={s.logo.width} height={s.logo.height} className="h-auto brightness-0 invert" style={{ width: logoFit(s.logo.width, s.logo.height) }} />
      </span>
      <figcaption className={cn("self-start rounded-xl border border-white/15 bg-black/35 text-white shadow-[0_20px_50px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl backdrop-saturate-150", big ? "max-w-[78%] p-[2.2vh]" : "p-[1.6vh]")}>
        {stat ? (
          <p className="mb-[1.2vh] flex items-baseline gap-[1.2vh]">
            <span className={cn("leading-none tracking-[-0.04em]", big ? "text-[clamp(32px,5.6vh,68px)]" : "text-[clamp(24px,3.8vh,44px)]")}>{stat.value}</span>
            <span className="text-[clamp(12px,1.6vh,18px)] leading-[1.3] text-white/75">{stat.label}</span>
          </p>
        ) : null}
        <p className={cn("leading-[1.2] tracking-[-0.02em]", big ? "text-[clamp(16px,2.4vh,28px)]" : "text-[clamp(14px,2vh,22px)]")}>{s.company}</p>
        <p className="mt-[0.3vh] text-[clamp(12px,1.6vh,18px)] leading-[1.3] text-white/70">{INDUSTRY[s.company]}</p>
      </figcaption>
    </figure>
  );
}

/* Five stories in three sizes, on a 5 x 2 grid: the large one leads, mediums and smalls interlock around it. */
const LAYOUT: readonly { company: string; size: Size }[] = [
  { company: "FERNRIDE", size: "l" },
  { company: "UIC Urology", size: "m" },
  { company: "Robonotic", size: "s" },
  { company: "ProMetronics", size: "s" },
  { company: "Jama", size: "m" },
];

function StoriesSlide({ stories }: { stories: readonly CaseStudyProps[] }) {
  const tiles = LAYOUT.flatMap((t) => {
    const s = stories.find((x) => x.company === t.company);
    return s ? [{ s, size: t.size }] : [];
  });
  return (
    <section className={cn("flex h-full flex-col bg-white text-surface", PAD)}>
      <h2 className={H2}>Trusted by teams shipping real‑world AI</h2>
      <div className="mt-[4.5vh] grid min-h-0 flex-1 grid-flow-dense grid-cols-5 grid-rows-2 gap-[2.2vh]">
        {tiles.map(({ s, size }) => (
          <StoryTile key={s.company} s={s} size={size} />
        ))}
      </div>
    </section>
  );
}

/* ---------- 5. Close ---------- */

function CloseSlide() {
  return (
    <section className={cn(SURFACE_CLASS, "flex h-full flex-col justify-between text-white", PAD)} style={inkLift()}>
      <Image src="/images/cvat-logo.svg" alt="CVAT" width={110} height={20} className="h-[2.4vh] w-auto self-start" />
      <div>
        <h2 className={cn(H1, "max-w-[16ch]")}>CVAT is how ML teams ship real‑world AI.</h2>
        <div className="mt-[5vh] flex items-center gap-6">
          <PillButton href="https://www.cvat.ai" variant="light">
            cvat.ai
          </PillButton>
        </div>
      </div>
    </section>
  );
}

export function SalesDeck({ stories }: { stories: readonly CaseStudyProps[] }) {
  const slides: readonly ReactNode[] = [
    <TitleSlide key="title" />,
    <PlatformSlide key="platform" />,
    <QualitySlide key="quality" />,
    <StoriesSlide key="stories" stories={stories} />,
    <CloseSlide key="close" />,
  ];
  return <Deck slides={slides} />;
}

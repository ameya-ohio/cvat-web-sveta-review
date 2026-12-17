"use client";

import { useMemo } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { StepsSplit, type SceneProps, type Step } from "@/components/platform/StepsSplit";

/*
 * StepsSplit with still images (or a looping video) for the windows: one fills the window, four tile it 2×2. Server pages can't
 * pass components to a client component, so rows arrive as data and their scenes are made here.
 */

type Img = { src: string; alt: string; position?: string };
export type ImageRow = { id: string; title: string; body?: string; items?: readonly string[]; images: readonly Img[]; fit?: "cover" | "contain" };

function sceneFor(images: readonly Img[], fit: "cover" | "contain") {
  function ImageScene({ active }: SceneProps) {
    return (
      <div className={cn("absolute inset-0 grid bg-[#f2f2f2] transition-opacity duration-500", images.length > 1 && "grid-cols-2 gap-1", active ? "opacity-100" : "opacity-90")}>
        {images.map((im) => (
          <div key={im.src} className="relative">
            {/\.(mp4|webm)(\?|$)/i.test(im.src) ? (
              <video src={im.src} aria-label={im.alt} autoPlay muted loop playsInline preload="metadata" className={cn("absolute inset-0 size-full", fit === "contain" ? "object-contain" : "object-cover")} />
            ) : (
              <Image src={im.src} alt={im.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className={cn(fit === "contain" ? "object-contain" : "object-cover", im.position)} />
            )}
          </div>
        ))}
      </div>
    );
  }
  return ImageScene;
}

function Body({ row }: { row: ImageRow }) {
  return (
    <>
      {row.body && <p>{row.body}</p>}
      {row.items &&
        // Short task names read as pills; sentences wrap badly inside one, so they get a plain list.
        (row.items.every((it) => it.length <= 34) ? (
          <ul className={cn("flex flex-wrap gap-2", row.body && "mt-4")}>
            {row.items.map((it) => (
              <li key={it} className="rounded-full border border-surface/15 px-3 py-1 text-[14px] tracking-[-0.01em]">
                {it}
              </li>
            ))}
          </ul>
        ) : (
          <ul className={cn("flex flex-col gap-2", row.body && "mt-4")}>
            {row.items.map((it) => (
              <li key={it} className="flex items-start gap-2.5 text-[15px] leading-[1.4] tracking-[-0.015em]">
                <span aria-hidden className="mt-[0.5em] size-1.5 flex-none rounded-full bg-orange" />
                {it}
              </li>
            ))}
          </ul>
        ))}
    </>
  );
}

export function ServiceSteps({ id, title, description, rows, aspect }: { id: string; title: string; description?: string; rows: readonly ImageRow[]; aspect?: string }) {
  const steps = useMemo<Step[]>(
    () => rows.map((r) => ({ id: r.id, title: r.title, body: <Body row={r} />, Scene: sceneFor(r.images, r.fit ?? "cover") })),
    [rows],
  );
  return <StepsSplit id={id} title={title} description={description} steps={steps} aspect={aspect} />;
}

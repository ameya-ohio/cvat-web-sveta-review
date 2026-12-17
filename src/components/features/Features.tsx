"use client";

import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { AnnotatorsCard } from "./AnnotatorsCard";
import { AutomationCard, OperationsCard, PipelineCard } from "./cards";

type Feature = {
  title: string;
  body: string;
  cta: string;
  href: string;
  Card: ComponentType<{ active?: boolean }>;
};

const FEATURES: readonly Feature[] = [
  {
    title: "Multimodal workspace",
    body: "Label images, video, 3D point clouds, and audio in one place, with quality controls built in.",
    cta: "Explore annotation & labeling",
    href: "#annotation",
    Card: OperationsCard,
  },
  {
    title: "AI-assisted labeling",
    body: "Cut labeling time by up to 80%. Pre-label with SAM, YOLO, Hugging Face, or your own models, then let your team verify.",
    cta: "Explore AI automation",
    href: "#automation",
    Card: AutomationCard,
  },
  {
    title: "Programmable pipelines",
    body: "Automate task creation, sync cloud storage, and stream verified data into training, all via Python SDK and REST API.",
    cta: "Explore Python SDK & API",
    href: "#sdk",
    Card: PipelineCard,
  },
  {
    title: "On-demand annotators",
    body: "Add vetted annotators to your own CVAT instance for heavy labeling sprints, with no hiring.",
    cta: "Explore Annotation Services",
    href: "#human-protocol",
    Card: AnnotatorsCard,
  },
];

export function Features() {
  const articleRefs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(-1);

  // the "current" card is the last one that has risen into the upper part of the viewport
  useEffect(() => {
    const onScroll = () => {
      let cur = -1;
      articleRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.6) cur = i;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="platform" aria-label="Key features" className="bg-white text-surface">
      <div className="px-gutter pt-[clamp(64px,10vh,120px)] pb-[clamp(36px,6vh,72px)] text-center">
        <span className="mb-[18px] block font-mono text-[11px] font-medium tracking-[0.13em] text-surface/55 uppercase">
          key features
        </span>
        <h2 className="text-h2 text-balance">Annotate, automate, and review in one platform.</h2>
        <p className="mx-auto mt-4 max-w-[44ch] text-[17px] text-surface/60">
          Every modality, every annotation type, from first label to production pipeline.
        </p>
      </div>

      <div className="kf-list">
        {FEATURES.map((f, i) => (
          <article
            key={f.title}
            ref={(el) => {
              articleRefs.current[i] = el;
            }}
            className="kf-feature"
            style={{ "--i": i } as CSSProperties}
          >
            <div>
              <div className="kf-row-head">
                <span className="kf-num">0{i + 1}</span>
                <h3>{f.title}</h3>
              </div>
              <div className="kf-detail">
                <p>{f.body}</p>
                <a className="kf-learn" href={f.href}>
                  {f.cta}
                </a>
              </div>
            </div>
            <div className={`kf-panel kf-p${i + 1}`}>
              <f.Card active={i === active} />
            </div>
          </article>
        ))}
        <div className="kf-tail" aria-hidden />
      </div>
    </section>
  );
}

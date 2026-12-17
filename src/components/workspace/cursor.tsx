import type { CSSProperties, Ref } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/** Scripted pointer. The parent positions it (left/top); this draws the arrow, AI badge and click ripple. */
export function DemoCursor({
  ref,
  visible,
  ai,
  clicks,
  style,
  className,
}: {
  ref?: Ref<HTMLDivElement>;
  visible: boolean;
  ai: boolean;
  clicks: number;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div
      ref={ref}
      data-visible={visible}
      className={cn("hero-cursor pointer-events-none absolute z-30", className)}
      style={style}
    >
      {clicks > 0 && <span key={clicks} className="hero-cursor-ripple" />}
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        className="relative drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]"
      >
        <path
          d="M2.5 1.8 15 8.9l-5.6 1.3-2.8 5.4L2.5 1.8Z"
          fill="#fff"
          stroke="#0b0b0b"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        data-on={ai}
        className="hero-cursor-badge absolute top-4 left-4 flex size-[18px] items-center justify-center rounded-full border border-white/15 bg-[#1e1e1e] text-white"
      >
        <Sparkles className="size-2.5" strokeWidth={2} />
      </span>
    </div>
  );
}

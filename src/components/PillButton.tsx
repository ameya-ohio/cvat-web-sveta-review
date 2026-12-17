import { ArrowUpRight } from "lucide-react";

type Props = { href: string; children: React.ReactNode; variant?: "orange" | "light" | "ghost" | "soft" | "dark" | "outline" };

const VARIANTS = {
  orange: "bg-orange text-white",
  light: "bg-white text-surface",
  ghost: "border border-white/25 text-white",
  soft: "bg-[#f1f1ed] text-surface",
  dark: "bg-surface text-white",
  outline: "border border-surface/25 text-surface hover:border-surface/50",
} as const;

const ARROW = {
  orange: "bg-white text-surface",
  light: "bg-surface text-white",
  ghost: "bg-white/15 text-white",
  soft: "bg-white text-surface",
  dark: "bg-white text-surface",
  outline: "bg-surface/[0.07] text-surface",
} as const;

export function PillButton({ href, children, variant = "orange" }: Props) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full py-2.5 pr-2 pl-6 text-[15px] font-medium transition duration-200 hover:-translate-y-px hover:shadow-[0_12px_32px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange/40 ${VARIANTS[variant]}`}
    >
      {children}
      <span className={`flex size-7 flex-none items-center justify-center rounded-full ${ARROW[variant]}`}>
        <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden />
      </span>
    </a>
  );
}

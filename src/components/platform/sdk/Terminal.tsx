import { cn } from "@/lib/utils";

/* Dark terminal output for code results. */
export function Terminal({ lines }: { lines: readonly { t: string; dim?: boolean; ok?: boolean }[] }) {
  return (
    <div className="w-full overflow-hidden rounded-xl bg-[#0d1117] p-4 font-mono text-[12px] leading-[1.8] sm:text-[12.5px]">
      {lines.map((l, i) => (
        <p key={i} className={cn("whitespace-pre", l.dim ? "text-white/45" : l.ok ? "text-[#56d364]" : "text-white/85")}>
          {l.t}
        </p>
      ))}
    </div>
  );
}

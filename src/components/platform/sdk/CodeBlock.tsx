import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* A light code editor: file tab, line numbers and a small Python/shell highlighter. */

const KEYWORDS = new Set(["from", "import", "with", "as", "for", "in", "def", "return", "if", "not", "and", "or", "None", "True", "False", "print", "lambda"]);
const COLOR = { kw: "#cf222e", str: "#0a3069", com: "#6e7781", num: "#0550ae", fn: "#8250df", plain: "#1f2328" } as const;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(line))) {
    const [tok, com, str, num, fn, word] = m;
    const c = com ? COLOR.com : str ? COLOR.str : num ? COLOR.num : fn ? (KEYWORDS.has(fn) ? COLOR.kw : COLOR.fn) : word && KEYWORDS.has(word) ? COLOR.kw : COLOR.plain;
    out.push(
      <span key={k++} style={{ color: c }}>
        {tok}
      </span>,
    );
  }
  return out;
}

export function CodeBlock({ file, code, className }: { file: string; code: string; className?: string }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <div className={cn("flex min-w-0 flex-col overflow-hidden rounded-xl border border-surface/10 bg-white", className)}>
      <div className="flex items-center gap-2 border-b border-surface/[0.07] px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-surface/15" />
          <span className="size-2.5 rounded-full bg-surface/15" />
          <span className="size-2.5 rounded-full bg-surface/15" />
        </span>
        <span className="ml-2 font-mono text-[12px] text-surface/60">{file}</span>
      </div>
      <pre className="min-h-0 flex-1 overflow-x-auto py-3 font-mono text-[12px] leading-[1.7] sm:text-[12.5px]">
        {lines.map((l, i) => (
          <div key={i} className="flex">
            <span className="w-9 flex-none pr-3 text-right text-surface/25 select-none">{i + 1}</span>
            <span className="pr-4 whitespace-pre">{highlight(l)}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}

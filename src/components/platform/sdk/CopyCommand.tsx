"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/* An install / run command with a copy button. */
export function CopyCommand({ command, className }: { command: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${command}`}
      className={cn("inline-flex max-w-full items-center gap-3 rounded-full border border-surface/15 bg-white px-4 py-2 font-mono text-[13px] text-surface transition hover:border-surface/30", className)}
    >
      <span className="text-surface/40">$</span>
      <span className="truncate">{command}</span>
      {copied ? <Check className="size-3.5 flex-none text-[#16a34a]" strokeWidth={2.5} /> : <Copy className="size-3.5 flex-none text-surface/45" strokeWidth={1.75} />}
    </button>
  );
}

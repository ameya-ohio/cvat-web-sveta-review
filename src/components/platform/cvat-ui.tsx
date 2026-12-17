import type { CSSProperties, ReactNode } from "react";
import { ChevronDown, ListFilter, Pencil, Plus, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";

/* Pieces of CVAT's real UI (Ant Design), copied from the task page, job list and issue popover in docs.cvat.ai, so
   marketing mockups look like the product. */

export const CVAT_FONT: CSSProperties = {
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
};
export const BLUE = "#1890ff";

/* Constructor label pill: solid pastel fill with edit and delete icons. */
export function LabelPill({ name, color }: { name: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[13px] text-white" style={{ background: color }}>
      {name}
      <Pencil className="size-3" strokeWidth={1.75} />
      <Trash2 className="size-3" strokeWidth={1.75} />
    </span>
  );
}

export function AntButton({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#d9d9d9] bg-white px-2.5 py-1 text-[13px] whitespace-nowrap text-[#262626]">
      {children}
      {icon}
    </span>
  );
}

export function AntSelect({ value, open, className }: { value: string; open?: boolean; className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center justify-between gap-2 overflow-hidden rounded-md border bg-white px-2.5 py-1 text-[13px] whitespace-nowrap text-[#262626]", open ? "border-[#1890ff]" : "border-[#d9d9d9]", className)}>
      {value}
      <ChevronDown className="size-3.5 text-[#bfbfbf]" strokeWidth={2} />
    </span>
  );
}

/* "Jobs" bar above the job list. */
export function JobsBar() {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[17px] font-semibold text-[#262626]">Jobs</span>
      <span className="flex items-center gap-1.5">
        <AntButton icon={<ListFilter className="size-3.5" strokeWidth={1.75} />}>Sort by</AntButton>
        <span className="max-sm:hidden">
          <AntButton icon={<ListFilter className="size-3.5" strokeWidth={1.75} />}>Filter</AntButton>
        </span>
        <span className="grid size-7 place-items-center rounded-md text-white" style={{ background: BLUE }}>
          <Plus className="size-4" strokeWidth={2} />
        </span>
      </span>
    </div>
  );
}

/* One job card from the task page's job list. */
export function JobRow({ id, assignee, stage, state, frames, className, stageOpen }: { id: number; assignee: string; stage: string; state: string; frames: string; className?: string; stageOpen?: boolean }) {
  return (
    <div className={cn("grid grid-cols-[auto_1fr_1fr] items-end gap-2.5 sm:gap-3 rounded-lg border border-[#f0f0f0] bg-white px-3.5 py-3 text-[12px] text-[#262626] sm:grid-cols-[1.1fr_1fr_1fr_1fr]", className)}>
      <span>
        <span className="block text-[13px] whitespace-nowrap" style={{ color: BLUE }}>
          Job #{id}
        </span>
        <span className="mt-1 block whitespace-nowrap text-[#8c8c8c] max-sm:hidden">Frames {frames}</span>
      </span>
      <span className="min-w-0">
        <span className="mb-1 block text-[#595959]">Assignee:</span>
        <AntSelect value={assignee} />
      </span>
      <span className="min-w-0">
        <span className="mb-1 block text-[#595959]">Stage:</span>
        <AntSelect value={stage} open={stageOpen} />
      </span>
      <span className="max-sm:hidden">
        <span className="mb-1 block text-[#595959]">State:</span>
        <AntSelect value={state} />
      </span>
    </div>
  );
}

/* The issue popover from the annotation view. */
export function IssuePopover({ id, comments, resolved, className }: { id: number; comments: readonly { who: string; text: string }[]; resolved?: boolean; className?: string }) {
  return (
    <div className={cn("w-[min(280px,80%)] rounded-lg bg-[#f0f0f0] p-2.5 text-[13px] text-[#262626] shadow-[0_6px_16px_rgba(0,0,0,0.12)]", className)} style={CVAT_FONT}>
      <div className="flex items-center justify-between px-1 pb-2">
        <span className="text-[16px]">Issue #{id}</span>
        <X className="size-4 text-[#595959]" strokeWidth={1.75} />
      </div>
      <div className="space-y-1.5">
        {comments.map((c) => (
          <div key={c.text} className="rounded-md bg-white px-2.5 py-2">
            <p className="text-[11px]">
              {c.who} <span className="ml-2 text-[#bfbfbf]">an hour ago</span>
            </p>
            <p className="mt-0.5">{c.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-1.5 rounded-md border border-[#d9d9d9] bg-white px-2.5 py-1.5 text-[#bfbfbf]">Type a comment here..</div>
      <div className="mt-2 flex items-center justify-between px-1">
        <span className="text-[#ff4d4f]">Remove</span>
        <span className="rounded-md px-3.5 py-1 text-white transition-colors" style={{ background: resolved ? "#52c41a" : BLUE }}>
          {resolved ? "Resolved" : "Resolve"}
        </span>
      </div>
    </div>
  );
}

/** A comparison table cell: "✓", "—", text, or text with a footnote (inline markdown). */
export type Cell = string | { text: string; note?: string };
export type CompareRow = { feature: string; note?: string; values: readonly Cell[] };
export type CompareGroup = { title: string; note?: string; rows: readonly CompareRow[] };
export type Comparison = { columns: readonly string[]; groups: readonly CompareGroup[] };

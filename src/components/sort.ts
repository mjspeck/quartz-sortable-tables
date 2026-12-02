// Sort rules for ordinary Markdown tables. Pure functions: the inline script
// bundles them into the page, and the unit tests import them directly.

export type ColumnKind = "date" | "number" | "text";
export type SortDirection = "ascending" | "descending" | "none";
type SortKey = number | string | null;

export const ISO_DATE =
  /^\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/;
export const NUMBER = /^[-+]?\d[\d,]*(?:\.\d+)?%?$|^[-+]?\.\d+%?$/;

// "date" when every non-empty cell is an ISO date, "number" when every one is a
// number, otherwise "text". An all-empty column is "text".
export function columnKind(texts: string[]): ColumnKind {
  const filled = texts.map((t) => t.trim()).filter((t) => t !== "");
  if (filled.length === 0) return "text";
  if (filled.every((t) => ISO_DATE.test(t) && !Number.isNaN(Date.parse(t)))) return "date";
  if (filled.every((t) => NUMBER.test(t))) return "number";
  return "text";
}

export function sortKey(text: string, kind: ColumnKind): SortKey {
  const t = text.trim();
  if (t === "") return null;
  if (kind === "date") return Date.parse(t);
  if (kind === "number") return parseFloat(t.replace(/[,%+]/g, ""));
  return t;
}

// Ascending comparison. Empty cells (null keys) sort after everything, in both
// directions, so `dir` applies only to non-empty pairs.
export function compareKeys(a: SortKey, b: SortKey, kind: ColumnKind, dir: SortDirection): number {
  if (a === null || b === null) return a === b ? 0 : a === null ? 1 : -1;
  const c =
    kind === "text"
      ? String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" })
      : (a as number) - (b as number);
  return dir === "descending" ? -c : c;
}

// Row order for one column: indices into `texts` (one cell text per row).
// "none" keeps the original order; ties keep their original order.
export function sortOrder(texts: string[], dir: SortDirection): number[] {
  const idx = texts.map((_, i) => i);
  if (dir === "none") return idx;
  const kind = columnKind(texts);
  const keys = texts.map((t) => sortKey(t, kind));
  return idx.sort((i, j) => compareKeys(keys[i] ?? null, keys[j] ?? null, kind, dir) || i - j);
}

// Header clicks cycle ascending → descending → original order.
export const NEXT: Record<SortDirection, SortDirection> = {
  none: "ascending",
  ascending: "descending",
  descending: "none",
};

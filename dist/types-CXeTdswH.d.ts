import '@quartz-community/types';

type ColumnKind = "date" | "number" | "text";
type SortDirection = "ascending" | "descending" | "none";
type SortKey = number | string | null;
declare const ISO_DATE: RegExp;
declare const NUMBER: RegExp;
declare function columnKind(texts: string[]): ColumnKind;
declare function sortKey(text: string, kind: ColumnKind): SortKey;
declare function compareKeys(a: SortKey, b: SortKey, kind: ColumnKind, dir: SortDirection): number;
declare function sortOrder(texts: string[], dir: SortDirection): number[];
declare const NEXT: Record<SortDirection, SortDirection>;

export { type ColumnKind as C, ISO_DATE as I, NEXT as N, type SortDirection as S, NUMBER as a, compareKeys as b, columnKind as c, sortOrder as d, sortKey as s };

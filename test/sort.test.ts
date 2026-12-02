import { describe, expect, test } from "vitest";
import { columnKind, sortOrder, type SortDirection } from "../src/components/sort";

const sorted = (texts: string[], dir: SortDirection) => sortOrder(texts, dir).map((i) => texts[i]);

describe("sort", () => {
  test("columnKind detects dates, numbers and text", () => {
    expect(columnKind(["2026-10-08", "2026-11-11", ""])).toBe("date");
    expect(columnKind(["2026-11-12T02:43:40Z", "2026-10-08 14:30"])).toBe("date");
    expect(columnKind(["10", "9", "1,200", "-3.5", "40%"])).toBe("number");
    expect(columnKind(["10", "nine"])).toBe("text");
    expect(columnKind(["2026-13-45"])).toBe("text");
    expect(columnKind(["", "  "])).toBe("text");
  });

  test("numbers sort numerically, not as text", () => {
    expect(sorted(["10", "9", "1,200", "-3"], "ascending")).toEqual(["-3", "9", "10", "1,200"]);
    expect(sorted(["10", "9", "1,200", "-3"], "descending")).toEqual(["1,200", "10", "9", "-3"]);
  });

  test("dates sort chronologically", () => {
    const d = ["2026-11-11", "2025-01-02", "2026-10-08"];
    expect(sorted(d, "ascending")).toEqual(["2025-01-02", "2026-10-08", "2026-11-11"]);
  });

  test("text uses localeCompare, case-insensitive, numeric-aware", () => {
    expect(sorted(["beta", "Alpha", "item 10", "item 2"], "ascending")).toEqual([
      "Alpha",
      "beta",
      "item 2",
      "item 10",
    ]);
  });

  test("empty cells stay last in both directions", () => {
    expect(sorted(["b", "", "a"], "ascending")).toEqual(["a", "b", ""]);
    expect(sorted(["b", "", "a"], "descending")).toEqual(["b", "a", ""]);
  });

  test("none restores original order and ties keep original order", () => {
    expect(sortOrder(["b", "a", "c"], "none")).toEqual([0, 1, 2]);
    expect(sortOrder(["x", "a", "X"], "ascending")).toEqual([1, 0, 2]);
  });
});

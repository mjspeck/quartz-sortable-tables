// Browser script: makes every ordinary Markdown table sortable by clicking or
// pressing Enter/Space on a column header. BasesPage tables (.bases-table) are
// left alone. Quartz fires "nav" on the first load and after every SPA
// navigation, and runs the functions given to window.addCleanup before it swaps
// the page content.
import { NEXT, sortOrder, type SortDirection } from "../sort";

// Binds every Markdown table under `root`; returns a function that unbinds them.
function bindSortableTables(root: Document): () => void {
  const unbind: Array<() => void> = [];
  const tables = root.querySelectorAll<HTMLTableElement>(
    ".table-container > table:not(.bases-table)",
  );
  for (const table of tables) {
    const headRow = table.tHead?.rows[0];
    const body = table.tBodies[0];
    if (!headRow || !body || table.dataset.sortable === "true") continue;
    const headers = [...headRow.cells].filter((c) => c.tagName === "TH");
    if (headers.length === 0) continue;

    const original = [...body.rows];
    let active: HTMLTableCellElement | null = null;
    let dir: SortDirection = "none";

    for (const th of headers) {
      th.classList.add("sortable-th");
      th.tabIndex = 0;
      th.setAttribute("aria-sort", "none");
    }

    const apply = (th: HTMLTableCellElement) => {
      dir = th === active ? NEXT[dir] : "ascending";
      active = dir === "none" ? null : th;
      for (const h of headers) h.setAttribute("aria-sort", h === active ? dir : "none");
      const col = th.cellIndex;
      const texts = original.map((r) => r.cells[col]?.textContent ?? "");
      body.append(...sortOrder(texts, dir).map((i) => original[i]!));
    };
    const onClick = (e: Event) => {
      const target = e.target as Element;
      const th = target.closest("th");
      if (!th || !headers.includes(th) || target.closest("a")) return;
      apply(th);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const th = e.target as HTMLTableCellElement;
      if (!headers.includes(th)) return;
      e.preventDefault();
      apply(th);
    };

    headRow.addEventListener("click", onClick);
    headRow.addEventListener("keydown", onKey);
    table.dataset.sortable = "true";
    unbind.push(() => {
      headRow.removeEventListener("click", onClick);
      headRow.removeEventListener("keydown", onKey);
      delete table.dataset.sortable;
    });
  }
  return () => unbind.forEach((fn) => fn());
}

document.addEventListener("nav", () => {
  const unbind = bindSortableTables(document);
  window.addCleanup?.(unbind);
});

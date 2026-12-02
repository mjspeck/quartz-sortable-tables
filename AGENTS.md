# Agents

Quartz 5 community plugin, created from `quartz-community/plugin-template`. It provides one
component, `SortableTables`, that makes Markdown tables sortable in the browser.

- `src/components/sort.ts`: pure sort rules, unit-tested in `test/sort.test.ts`.
- `src/components/scripts/sortable-tables.inline.ts`: browser script; tsup bundles it with
  `sort.ts` into a string for `afterDOMLoaded`.
- `src/components/styles/sortable-tables.scss`: header cursor, indicator and focus styles.
- `dist/` is committed. Run `npm run build` and commit `dist/` with every source change.

Run `npm run check` and `npm run build` before committing.

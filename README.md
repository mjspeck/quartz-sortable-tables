# quartz-sortable-tables

Makes every Markdown table on a Quartz page sortable: click a column header to sort its rows.

## Installation

```bash
npx quartz plugin add github:mjspeck/quartz-sortable-tables
```

## Usage

```yaml title="quartz.config.yaml"
plugins:
  - source: github:mjspeck/quartz-sortable-tables
    enabled: true
    layout:
      position: afterBody
      priority: 90
```

The component renders nothing. It ships a small script and stylesheet, so any layout position works.

## Behaviour

- Clicking a header sorts the table by that column ascending, a second click sorts descending, and a third click restores the original order. Clicking a link inside a header follows the link instead.
- Headers are focusable, and Enter or Space sorts the same way as a click.
- Each column is sorted as dates when every non-empty cell is an ISO 8601 date (`2026-11-12`, `2026-11-12T02:43:40Z`), as numbers when every non-empty cell is a number (commas, a sign and a trailing `%` are allowed), and otherwise as text with a case-insensitive, numeric-aware `localeCompare`.
- Empty cells stay at the bottom in both directions, and rows with equal values keep their original order.
- Headers carry `aria-sort`, and an indicator shows `↕`, `▲` or `▼`, coloured with the theme's `--gray` and `--secondary`.
- The script binds on Quartz's `nav` event and unbinds through `window.addCleanup`, so it works with SPA navigation.
- Only tables inside `.table-container` are touched. Tables rendered by the BasesPage plugin (`.bases-table`) are left alone, since BasesPage has its own view.

## Configuration

This plugin has no configuration options. Use the entry's `enabled` field to turn it on or off.

## Development

```bash
npm install
npm run check   # typecheck, lint, format, unit tests
npm run build   # rebuild dist/, which is committed so installs skip the build
```

## License

MIT

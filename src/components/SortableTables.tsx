import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types";
import style from "./styles/sortable-tables.scss";
// @ts-expect-error - inline script import handled by the inline-script loader in tsup.config.ts
import script from "./scripts/sortable-tables.inline.ts";

// Renders nothing; it only ships the script and styles that make Markdown
// tables sortable.
export default (() => {
  const Component: QuartzComponent = () => null;
  Component.css = style;
  Component.afterDOMLoaded = script;
  return Component;
}) satisfies QuartzComponentConstructor;

// Builds components/INDEX.md and components/gallery.html from the fragment headers.
// Run after adding or editing a component: node scripts/build-components.mjs
// With --check it exits 1 when the built files are out of date (used by the tests).
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "components");
const check = process.argv.includes("--check");
const GROUPS = [
  ["inputs", "Inputs and feedback"],
  ["data", "Data"],
  ["ai", "AI interfaces"],
  ["page", "Page sections"],
];
const KEYS = ["name", "title", "group", "aliases", "use-for", "content-needed", "never-use-for", "states", "a11y", "replaces", "react"];

export function readComponents() {
  return readdirSync(join(root, "html"))
    .filter((f) => f.endsWith(".html"))
    .sort()
    .map((file) => {
      const src = readFileSync(join(root, "html", file), "utf8");
      const head = src.match(/^<!--\n([\s\S]*?)\n-->/);
      if (!head) throw new Error(`${file}: missing header comment`);
      const meta = Object.fromEntries(head[1].split("\n").map((l) => { const i = l.indexOf(": "); return [l.slice(0, i), l.slice(i + 2)]; }));
      for (const k of KEYS) if (!meta[k]) throw new Error(`${file}: missing "${k}"`);
      if (`${meta.name}.html` !== file) throw new Error(`${file}: name "${meta.name}" does not match the file`);
      if (!existsSync(join(root, meta.react))) throw new Error(`${file}: ${meta.react} not found`);
      let body = src.slice(head[0].length).trim();
      // Third-party code a component needs: inlined into the gallery as a classic script,
      // because browsers block module imports from file:// pages.
      if (meta.vendor) {
        const lib = readFileSync(join(root, meta.vendor), "utf8").replace(/^export /gm, "");
        const fn = meta.vendor.split("/").pop().replace(/\.js$/, "");
        body = `<script>\n(() => {\n${lib}\nwindow.${fn} = ${fn};\n})();\n</script>\n${body}`;
      }
      return { file, meta, body };
    });
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const cell = (s) => s.replace(/\|/g, "\\|");

function index(list) {
  let md = `# Component index

Built from the headers in \`html/\` by \`scripts/build-components.mjs\`. Do not edit by hand.

Find the component by its name or an alias, check the "Never for" column, then open its
file. The header of each file holds what it is for, the content it needs, when never to use
it, its states and its accessibility notes. The React file is \`react/<Name>.tsx\`; the HTML
file is \`html/<name>.html\` and needs \`tokens.css\` (or the project's tokens) loaded. Use
the React file in a React project and the HTML file anywhere else. Open \`gallery.html\` in a
browser to see every component working.

`;
  for (const [g, label] of GROUPS) {
    const items = list.filter((c) => c.meta.group === g);
    if (!items.length) continue;
    md += `## ${label}\n\n| Name | Also called | Use for | Never for |\n| --- | --- | --- | --- |\n`;
    for (const { meta } of items) {
      md += `| \`${meta.name}\`${meta.title.includes("opt-in") ? " (opt-in only)" : ""} | ${cell(meta.aliases)} | ${cell(meta["use-for"])} | ${cell(meta["never-use-for"])} |\n`;
    }
    md += "\n";
  }
  md += `## Not in the library, and why

Requests for these are common. They are left out on purpose: each is an ordinary default
(see "Ordinary forms" in \`references/components.md\`). Offer the alternative first; build
the requested form only if the user still wants it, with real content.

| Request | Instead |
| --- | --- |
| Logo row of customers or press | One named quote with its result (\`testimonial\`), or one sourced proof point. Real, approved logos only if the user insists |
| Carousel or slider of testimonials or cards | \`testimonial\` for one quote; for cards, show them all at once |
| Stat card with a sparkline and a sentence | \`kpi-strip\` (one number, one label, detail on hover) and one \`annotated-chart\` for the trend |
| Two-point comparison chart | Two numbers and the change: \`kpi-strip\` with the change in the detail |
| Three icon cards in a row | \`feature-tabs\`, each feature showing its own UI |
| Centered CTA band repeated down the page | One \`closing-action\` |
| Newsletter band above the footer | Nothing, unless the brief asks; then one plain field in \`site-footer\` |
| A "Most popular" badge | Only with real usage data, in \`pricing\` |
| Bare "Thinking..." spinner | \`agent-steps\`, or nothing for a reply under a second |

Not yet in the library: app shell and sidebar navigation, dialog and confirm, select and
combobox, command palette, filter bar with date range, message thread. Build these from the
rules in \`references/components.md\`.
`;
  return md.trimEnd() + "\n";
}

function gallery(list) {
  const tokens = readFileSync(join(root, "tokens.css"), "utf8");
  const nav = GROUPS.map(([g, label]) => `<li><a href="#g-${g}">${label}</a></li>`).join("");
  const sections = GROUPS.map(([g, label]) => {
    const items = list.filter((c) => c.meta.group === g);
    return `<section class="g-group" id="g-${g}"><h2 class="g-h2">${label}</h2>${items.map(({ meta, body }) => `
<article class="g-item" id="${meta.name}">
  <header class="g-head">
    <h3 class="g-h3">${esc(meta.title)} <code>${meta.name}</code></h3>
    <p class="g-use">${esc(meta["use-for"])}</p>
    <p class="g-never"><span>Never for:</span> ${esc(meta["never-use-for"])}</p>
    <p class="g-never"><span>States:</span> ${esc(meta.states)}</p>
  </header>
  <div class="g-stage">
${body}
  </div>
</article>`).join("\n")}</section>`;
  }).join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Component library, ai-slop-detector</title>
<style>
${tokens}
  * { box-sizing: border-box; }
  html { scroll-padding-top: var(--s-20); }
  body { margin: 0; background: var(--background); color: var(--foreground); font-family: var(--font-body); font-size: var(--type-base); line-height: var(--line-base); font-weight: var(--weight); }
  .g-top { position: sticky; top: 0; z-index: 40; display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-4) var(--s-8); padding: var(--s-3) var(--s-6); border-bottom: 1px solid var(--border); background: var(--background); }
  .g-top b { font-weight: var(--weight); }
  .g-top ul { display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-5); margin: 0; padding: 0; list-style: none; font-size: var(--type-sm); }
  .g-top a { color: var(--foreground-secondary); text-decoration: none; }
  .g-top a:hover { color: var(--foreground); }
  @media (max-width: 640px) { .g-top { position: static; } }
  .g-theme { margin-left: auto; height: 32px; padding: 0 var(--s-3); border: 1px solid var(--input); border-radius: var(--corner); background: var(--card); color: var(--foreground); font: inherit; font-size: var(--type-sm); cursor: pointer; }
  .g-main { max-width: 1120px; margin: 0 auto; padding: var(--s-10) var(--s-6) var(--s-24); }
  .g-intro { margin: 0 0 var(--s-12); max-width: 65ch; color: var(--foreground-secondary); }
  .g-intro code, .g-h3 code { font-family: var(--font-code); font-size: var(--type-sm); color: var(--muted-foreground); }
  .g-group { display: grid; gap: var(--s-12); margin-bottom: var(--s-16); }
  .g-h2 { margin: 0; font-size: var(--type-lg); line-height: var(--line-lg); font-weight: var(--weight); }
  .g-item { display: grid; gap: var(--s-5); min-width: 0; scroll-margin-top: var(--s-20); }
  .g-item > * { min-width: 0; }
  .g-head { display: grid; gap: var(--s-1); max-width: 72ch; }
  .g-h3 { margin: 0; font-size: var(--type-base); font-weight: var(--weight); }
  .g-use, .g-never { margin: 0; font-size: var(--type-sm); line-height: var(--line-sm); color: var(--foreground-secondary); }
  .g-never span { color: var(--muted-foreground); }
  .g-stage { position: relative; padding: var(--s-6); border: 1px solid var(--border); border-radius: var(--corner-lg); background: var(--background); }
</style>
</head>
<body>
<header class="g-top"><b>Component library</b><ul>${nav}</ul><button class="g-theme" type="button" aria-pressed="false">Dark theme</button></header>
<main class="g-main">
<p class="g-intro">${list.length} components from the ai-slop-detector skill, built to its house rules: one typeface in three sizes, medium weight, spacing from the scale, every state designed. Ask your agent for one by name, for example <code>use the bulk-action-bar</code>, and it adapts the component to your project's tokens and stack. The sample data is shared across components so the numbers agree; replace it with real data.</p>
${sections}
</main>
<script>
(() => {
  const b = document.querySelector(".g-theme");
  b.addEventListener("click", () => {
    const dark = document.documentElement.toggleAttribute("data-theme");
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    b.setAttribute("aria-pressed", String(dark));
    b.textContent = dark ? "Light theme" : "Dark theme";
  });
})();
</script>
</body>
</html>
`;
}

const list = readComponents();
const out = { "INDEX.md": index(list), "gallery.html": gallery(list) };
let stale = false;
for (const [f, text] of Object.entries(out)) {
  const p = join(root, f);
  if (check) { if (!existsSync(p) || readFileSync(p, "utf8") !== text) { stale = true; console.log(`${f} is out of date: run node scripts/build-components.mjs`); } }
  else writeFileSync(p, text);
}
if (!check) console.log(`Built INDEX.md and gallery.html from ${list.length} components.`);
process.exit(stale ? 1 : 0);

// Fixture tests for scripts/scan.mjs. Run: node tests/run.mjs
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
// Markdown fixtures go to the writing skill's scanner, code fixtures to the UI skill's.
const scannerFor = (file) => join(here, "..", "skills", file.endsWith(".md") ? "slop-free-writing" : "ai-slop-detector", "scripts", "scan.mjs");
const run = (file, ...flags) => {
  try {
    return JSON.parse(execFileSync("node", [scannerFor(file), join(here, "fixtures", file), "--json", ...flags]).toString());
  } catch (e) {
    return JSON.parse(e.stdout.toString());
  }
};
const patterns = (r) => new Set(r.hits.map((h) => h.pattern));
const serious = (r) => r.hits.filter((h) => h.severity !== "L");

const cases = [
  ["slop-dashboard.jsx", (r) => [9, 21, 3, 110, 107, 118, 22, 24, 25, 105, 131, 133, 132, 124, 127, 130, 41, 39, 112, 111, 36, 125, 26, 194, 197].every((p) => patterns(r).has(p)), "finds the vibecoded dashboard tells"],
  ["slop-post.md", (r) => [69, 51, 60, 72, 77, 78, 71, 56, 87, 86, 17, 73].every((p) => patterns(r).has(p)), "finds the writing tells"],
  ["slop-chat.jsx", (r) => [141, 142, 145, 152, 153, 156, 159, 163, 164, 168].every((p) => patterns(r).has(p)) && r.hits.some((h) => h.ref === "quality-floor"), "finds AI interface and craft tells"],
  ["slop-essay.md", (r) => [169, 170, 172, 173, 174, 175, 176, 178, 179, 180, 183, 184, 185, 190, 71].every((p) => patterns(r).has(p)), "finds the writing mechanics"],
  ["clean-essay.md", (r) => serious(r).length === 0 && !patterns(r).has(57) && !patterns(r).has(58), "no hits and no shape flags on human prose"],
  ["clean-dashboard.jsx", (r) => r.hits.length === 0, "no hits at all on the clean dashboard"],
  ["slop-dashboard.jsx", (r) => [192, 194, 107].every((p) => patterns(r).has(p)), "house mode adds type size, spacing scale and weight", "--house"],
  ["clean-dashboard.jsx", (r) => r.hits.length === 0, "no hits on the clean dashboard in house mode either", "--house"],
  ["clean-post.md", (r) => serious(r).length === 0, "no M or H hits on the clean post"],
];

let failed = 0;
for (const [file, test, name, ...flags] of cases) {
  const r = run(file, ...flags);
  const ok = test(r);
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${name}  (${r.hits.length} hits, patterns ${[...patterns(r)].sort((a, b) => a - b).join(" ")})`);
}
// The component library: index and gallery are current, and every component passes house mode.
const ui = join(here, "..", "skills", "ai-slop-detector");
const extra = [
  ["components: INDEX.md and gallery.html are built from the current headers", () => { try { execFileSync("node", [join(ui, "scripts", "build-components.mjs"), "--check"]); return true; } catch { return false; } }],
  ["components: no hits in house mode", () => { try { execFileSync("node", [join(ui, "scripts", "scan.mjs"), join(ui, "components"), "--house", "--exclude", "vendor"]); return true; } catch { return false; } }],
];
for (const [name, test] of extra) {
  const ok = test();
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"}  ${name}`);
}
process.exit(failed ? 1 : 0);

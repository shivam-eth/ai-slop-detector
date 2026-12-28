# AI Slop Detector

Two skills for Claude Code, Codex, Cursor and any agent that reads `SKILL.md` files. They stop
AI-generated work from looking and sounding like the average of everything a model has seen.

Most taste and de-slop skills either ban a list of patterns or push one look. This one decides
a direction from your product first, works inside your own design system, removes defaults by
stable pattern numbers a scanner can find, has the result tested by a fresh-eyes sub-agent
before you see it, and ships 25 components for product and AI-agent screens that carry their
own "when not to use me" notes.

| Skill | For | What it does |
| --- | --- | --- |
| `ai-slop-detector` | Websites, app screens, dashboards, AI chat and agent UIs, components, decks, posters, generated images | Decides a direction from the product before building, removes the default tells, and finishes the states and real data a demo skips |
| `slop-free-writing` | Posts, articles, cover letters, emails, READMEs, PRDs, release notes | Writes from real facts only, edits your drafts with the smallest change that keeps your voice, and flags tells by number |

## Install

```bash
npx skills add shivam-eth/ai-slop-detector                             # choose one or both
npx skills add shivam-eth/ai-slop-detector --skill ai-slop-detector    # UI only
npx skills add shivam-eth/ai-slop-detector --skill slop-free-writing   # writing only
```

## How the UI skill works

**Decide, remove, finish.** Removing tells without a direction leaves a thin page that still
looks generated, so the skill writes five lines first: what the product does, its character,
the world it belongs to, the one moment that gets the richness, one signature detail. Then it
removes tells in a fixed order (spacing, color, icons, copy, type, layout, details, visuals,
motion) and finishes with states, the quality floor, a pass with the worst realistic content,
and a fresh-eyes test: a sub-agent that never saw the reasoning uses the output as a
first-time user and reports UX issues before anything is delivered.

**It works inside what you already have.** A company template, `DESIGN.md`, Tailwind config or
shadcn setup wins over the skill's own rules; it audits consistency within your system instead
of rewriting it.

**Two profiles.** Product screens (apps, dashboards, flows, AI panels) follow the house rules:
one typeface in three sizes (20, 16, 14px), medium weight by default and semibold at most,
hierarchy from color, every spacing value from the scale, KPI tiles with one number and one
label, one icon pack, real data, no layout shifts or abrupt motion. Expressive work (landing
pages, decks, posters) lets the direction set type, scale and color, so the result is not one
quiet template everywhere.

The house rules are one product team's standards, written down so an agent can follow them.
They apply only where your project has no system of its own: your `DESIGN.md`, tokens or
Tailwind config always win. To change them, edit the "House rules" section of the skill's
`SKILL.md`.

**Three fidelities.** Wireframe, prototype or production, so a sprint wireframe doesn't get the
full production treatment.

Three modes: **Build** (runs silently while you build), **Review** (findings and a verdict,
no changes) and **Fix** (depth set by the verdict, or by "too loud", "cluttered", "polish").

```
Review this landing page for AI slop
Unslop the dashboard in src/app/billing
This settings screen feels too loud, calm it down
```

## Component library

25 components built to the house rules, each in HTML and React, with the states each one needs
(loading, empty, error, done, as listed in its file) and keyboard and screen-reader support. Ask for one by name and
the skill reads its notes, checks it fits, ports it to your stack and maps it to your tokens:

```
Add a bulk-action-bar to the invoices table
Use the approval-card before the agent sends anything
Build the pricing section with our two plans
```

| Group | Components |
| --- | --- |
| Inputs and feedback | stateful-button, field, otp-input, copy-field, undo-toast, bulk-action-bar, empty-state, skeleton |
| Data | kpi-strip, data-table, status-pill, uptime-strip, annotated-chart |
| AI interfaces | agent-steps, cited-answer, approval-card, diff-review, composer |
| Page sections | product-hero, feature-tabs, pricing, testimonial, closing-action, site-footer, faq |
| Opt-in only | symbiote-toggle: a wild animated dark and light switch, used only when asked for on a casual site |

Each file says what the component is for, the content it needs and when never to use it, so
the library does not become a new set of defaults. Color tokens use shadcn/ui names (a shadcn
project adds three: `foreground-secondary`, `success`, `warning`); other projects map them or
load `components/tokens.css`. The React files need React 18+, Tailwind v4 (v3 works with the
color names added to the config) and `lucide-react`, or your own icon pack in its place. Open
`components/gallery.html` to see every component working, in light and dark.

![The component gallery: KPI strip, data table, agent steps and approval card](docs/gallery.png)

## How the writing skill works

Three modes: **Write** (from the facts you give it, nothing invented), **Edit** (your draft,
minimum change, your voice kept, plus a short "What changed") and **Detect** (each pattern with
the quoted line and a fix, no rewrite).

```
Write a LinkedIn post about our launch
Make this email sound less like AI, keep my voice
Just flag the AI patterns in this README
```

## Scanners

Each skill ships a dependency-free scanner (Node 18+). After `npx skills add`, the skills sit
in your agent's skills folder (for Claude Code, `.claude/skills/` in the project or
`~/.claude/skills/`), so run the scanner from there, or ask the agent to "scan src/ for slop". Hits are candidates; the agent reads
each in context before changing anything. By default the UI scanner audits one-off values and
raw colors that bypass your own design system, and skips vendored shadcn components and code
blocks; `--house` adds the strict type and spacing scales for new work.

```bash
node skills/ai-slop-detector/scripts/scan.mjs src/        # HTML, CSS, JSX, TSX, Vue, Svelte, Astro
node skills/ai-slop-detector/scripts/scan.mjs src/ --house           # strict house scales, new work
node skills/ai-slop-detector/scripts/scan.mjs src/ --exclude generated
node skills/slop-free-writing/scripts/scan.mjs docs/      # Markdown and text, plus prose shape
node tests/run.mjs                                        # fixture tests for both
```

The prompts used to test the skills before release are in [evals/prompts.md](evals/prompts.md).

## What's inside

```
skills/ai-slop-detector/
  SKILL.md                    the loop, core tells, rules
  references/patterns.md      tells grouped by area, with severity and fix
  references/direction.md     reading the brand, the five lines, the two tests
  references/tokens.md        spacing, color, type, radius, depth, craft values
  references/components.md    app screens, AI interfaces, components, effects watchlist
  references/motion.md        whether and how things move
  references/quality-floor.md accessibility, focus, forms, browser surfaces
  references/review.md        critique, quieter, distill, polish, break it, fresh-eyes test
  references/example-landing.md  worked before/after of a landing page
  components/INDEX.md         the components by name and alias
  components/vendor/          third-party code a component needs, with its licence
  components/html/            one HTML file per component (load tokens.css with it)
  components/react/           the same components in React and Tailwind
  components/gallery.html     every component working, light and dark
  components/tokens.css       fallback tokens, named as in shadcn/ui
  scripts/scan.mjs
  scripts/build-components.mjs  rebuilds INDEX.md and the gallery
skills/slop-free-writing/
  SKILL.md                    write, edit, detect
  references/patterns.md      tells grouped by kind, with severity and fix
  references/formats.md       posts, cover letters, emails, READMEs, product docs
  scripts/scan.mjs
```

Pattern numbers (#1 to #222) are stable across versions, so earlier audits still resolve.

## Credits

Damir Sokolovsky's [unslop](https://github.com/heydamir/unslop), Leon Lin's
[taste-skill](https://github.com/Leonxlnx/taste-skill), Peter Yang's
[no-ai-slop](https://github.com/petergyang/no-ai-slop), aashaexo's
[soundshuman](https://github.com/aashaexo/soundshuman), Paul Bakaus's
[impeccable](https://github.com/pbakaus/impeccable),
Anthropic's frontend-design skill, Vercel's Web Interface Guidelines, Emil Kowalski, ibelick,
Jakub Krehel, Raphael Salaja, @gkurttech's "How to unslop your UI" series, parts 1 to 3, and @gwevans6's "How to deslop your UI" (ideas only), Vishal Kaithoju's [Symbiote](https://github.com/vishalx0707/symbiote)
(MIT, vendored for the opt-in theme switch), Hewar (@hewarsaber), Beautiful UI, beUI and EasyUI. Details and
licences in [CREDITS.md](CREDITS.md).

## License

MIT, except `skills/ai-slop-detector/references/tokens.md`, which adapts CC BY 4.0 material and
stays under CC BY 4.0.

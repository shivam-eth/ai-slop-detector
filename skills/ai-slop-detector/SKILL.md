---
name: ai-slop-detector
description: >-
  Find, fix and prevent AI slop in visual work: websites, landing pages, app
  screens and multi-step flows (onboarding, checkout, settings), dashboards,
  AI chat and agent interfaces, components, wireframes, slide decks, posters
  and generated images. Use it proactively whenever you build or restyle any
  of these, and when someone asks to review, audit, polish, calm down,
  simplify, unslop or redesign something that looks generic, templated,
  vibecoded or AI-generated. Skip it for small functional edits that change no
  visual design. It decides a direction from the product, respects the
  project's own design system, removes the default tells, and has the output
  tested before delivery. Ships 25 named components (HTML and React) a designer
  can ask for by name, such as "use the bulk-action-bar". For the words on
  slides and pages as prose, also use slop-free-writing if installed.
license: MIT (references/tokens.md adapts CC BY 4.0 material)
metadata:
  version: 4.4.0
  author: shivam-eth
---

# AI Slop Detector

Slop is a default nobody chose. A cream page, an amber button, three icon cards and a
sparkle next to "AI" each look fine alone. Together they say the work came from the average
of everything a model has seen. The fix has three moves:

1. **Decide** a direction from the product before building anything.
2. **Remove** the default tells.
3. **Finish** what a demo skips: states, real data, and a test by fresh eyes.

Removing without deciding leaves a thin page that still looks generated (#136).

## What wins

When rules disagree, the higher one wins:

1. **The user's brief.** If they ask for a look on the pattern list, build it and mention it once.
2. **The project's own system:** a company template (.potx, Figma library, brand guide), a
   `DESIGN.md`, design tokens, `tailwind.config`, CSS variables, `components.json`. Inside an
   existing system, audit consistency within it: values outside its own tokens, raw colors,
   mixed icon packs. Never rewrite it to the house numbers, never flag a template's own fonts,
   sizes or master layouts, never swap an existing icon pack. Report a clash once.
3. **The house rules** below, on new work with no system.
4. **The defaults** in the reference files.

## Profile and fidelity

Pick both before starting; they decide how much of this file applies.

| Profile | For | Type, scale, weight, color |
| --- | --- | --- |
| Product | App screens, dashboards, settings, flows, AI panels, components | House rules, strictly |
| Expressive | Landing and marketing pages, decks, posters, images | The direction decides. House rules are defaults; the Moment may break them with a stated reason |

| Fidelity | Do | Skip |
| --- | --- | --- |
| Wireframe | Product line of the direction, real labels and data, greyscale, one typeface, states listed | World, Moment, Signature, tokens, motion, quality floor |
| Prototype | Everything below except public-page metadata | Shareable-page metadata, browser-surface theming |
| Production | Everything | Nothing |

Default to prototype when the user does not say.

## Modes

| Mode | When | What you do |
| --- | --- | --- |
| Build | Making or restyling something | Decide silently, build, then Remove and Finish as checks. No questions and no waiting unless the brief is unusable |
| Review | "Review", "audit", "does this look AI-made" | Look, list findings, give a verdict. Change nothing |
| Fix | "Fix", "unslop", "redesign", "too loud", "cluttered", "polish" | Review, show the verdict and direction, wait for a yes, then fix at the depth the verdict calls for |

**In an existing codebase,** Build skips Decide: read the project's system and build inside it.
**The verdict sets the depth of a fix.** *Heavy*: many tells across color, type, icons and copy;
run the full loop with a new direction. *Light*: fix only what the review found. *None*: say so
and offer two or three refinements; change nothing unless asked. "Too loud", "cluttered" and
"polish" have their own recipes in `references/review.md`.

## The loop

**1. Look.** Review a render or screenshot, not only the code. From source alone, say so.

**2. Decide.** Read what exists first. Then write five lines (`references/direction.md`):

- **Product:** what it does and for whom, in one plain sentence.
- **Character:** two or three concrete words. Not clean, modern, sleek, minimal or premium. <!-- scan:ignore -->
- **World:** the place or material the product belongs to. It sets the neutrals, accent, typeface and visual.
- **Moment:** the one place at full volume: type, scale, color, layout, material or motion.
- **Signature:** one small detail only this product would have.

For a product flow (checkout, booking, onboarding, settings), first look at how two or three
well-made apps in the category solve it, and keep the conventions people already know.

Test it: would a similar prompt for a similar product land in the same place? Would the
nearest competitor's name fit the headline? If yes, push further. Once a direction is
approved, offer to save it as `DESIGN.md`.

**3. Remove.** Check the core tells below, then `references/patterns.md`. Run
`node scripts/scan.mjs <path>` from this skill's folder when Node is available. Add `--house`
for product screens on new work with no design system; never on decks or expressive pages,
whose sizes the direction sets. It skips lines that mark the hero or Moment (`data-moment`,
or a `hero` or `display` class), so set the display size there. It reads literal values only;
sizes set through CSS variables need a look by eye. Fix in this order, each pass across the whole piece:

1. **Spacing:** every value from the scale; related things close, unrelated things apart.
2. **Color:** one ramp, three text roles, one accent used rarely; hierarchy from position and
   color before size or weight.
3. **Icons:** one pack and one weight, sized to the text. No emoji, glyphs or decorative tiles.
4. **Copy:** delete filler first: eyebrows, supporting paragraphs, sentences that repeat what a
   number or chart shows. Buttons say what happens; titles name the context; headlines two
   lines or fewer. If deleting leaves it thin, add real content from the brief, never
   decoration.
5. **Type:** as the profile and the project's system say (`references/tokens.md`).
6. **Layout:** keep the content and order; fix alignment and proportion. The first screen is
   full and balanced at desktop and phone width: no column ending halfway down beside a tall
   visual.
7. **Details:** nested radius, charts, cards, states, AI surfaces, decks
   (`references/components.md`).
8. **Visuals:** the product itself or one image from its world, not filler. Use photos of
   people only when the user supplies them; otherwise build an interactive or real-looking
   artifact (a demo, a terminal, a dashboard, an invoice).
9. **Motion:** smooth transitions where something changes; nothing decorative
   (`references/motion.md`).

**4. Finish.**

- Meet `references/quality-floor.md` at the chosen fidelity, including every state.
- On anything that shows data, break it with the worst realistic content (`references/review.md`).
- **Fresh-eyes test before delivery.** When your tool can start a sub-agent (Claude Code, Codex
  and Antigravity can), give one the brief and the output only, never your reasoning, and the
  task in `references/review.md` §4: use it as a first-time user and report UX issues,
  layout breaks, missing states, numbers that do not add up, leftover placeholders and tells.
  Fix what it confirms, then deliver. Without sub-agents, run the same checklist yourself
  against the screenshots as if someone else had built it, and say in the report that the
  independent test was not available.
- Remove one accessory: the least necessary decoration left, such as a divider, a badge, a
  hover effect or an icon that adds nothing.
- Critique it, then delete more. Look at the finished screen as a stranger and cut what it
  does not need for its one job: the welcome line, KPI tiles nobody asked for, filter chips
  over four rows, a meta line on every row. Each cut makes what is left easier to read.

## House rules

Product profile on new work. Expressive work treats them as defaults.

- **KPI tiles hold one number and one short label.** Details on hover, focus and tap; in static
  output (decks, PDFs, screenshots) as a caption under the panel. Object, insight and pricing
  cards may carry more (#191).
- **One typeface, three sizes:** 20px titles, 16px headings and body, 14px small text and dense
  tables. Monospace only for code (#192).
- **Medium is the default weight, semibold the maximum** (#107).
- **Hierarchy from color, not weight:** a step on the neutral ramp first, keeping text
  contrast at 4.5:1 or more (#193).
- **Every spacing value comes from the scale** in `references/tokens.md` (#194).
- **No layout shifts, no abrupt motion:** reserve space so nothing jumps unexpectedly; a change
  the user makes may reflow, with a transition. Never keep wrong content on screen (a tax line
  that does not apply, a zero row) just to hold the layout (#157, #195).
- **One icon pack and one weight** across the product (#148).
- **Real content and real data.** Read the schema and backend limits for real lengths and
  ranges (#130).
- **Motion carries a message:** feedback, a change of state, or the direction's feeling.
- **Break it before the client sees it** with the worst realistic content.

## Components

`components/` holds 25 ready components built to these rules, each in HTML and React, with
every state designed: inputs and feedback (stateful-button, field, otp-input, undo-toast,
bulk-action-bar, empty-state, skeleton, copy-field), data (kpi-strip, data-table, status-pill,
uptime-strip, annotated-chart), AI interfaces (agent-steps, cited-answer, approval-card,
diff-review, composer) and page sections (product-hero, feature-tabs, pricing, testimonial,
closing-action, site-footer, faq).
One opt-in extra: `symbiote-toggle`, a wild animated dark and light switch (tendrils spread
over the page). Use it only when the user asks for a playful or out-of-the-box theme switch
on a casual site; never suggest it otherwise.

When the user names one, or a build needs one:

1. Find it in `components/INDEX.md` by name or alias, and read the header of its file: what it
   is for, the content it needs, when never to use it, its states and accessibility notes.
2. Check it earns its place. If the header's "never use for" matches the request, say so and
   offer the better fit.
3. Take the React file in a React project, the HTML file anywhere else, and port it to the
   project's stack (Vue, Svelte, plain CSS) when neither fits.
4. Map it to the project's system. The project's own tokens and type scale win over the
   component's. Colors use shadcn/ui names, so a shadcn project has all but three
   (`foreground-secondary`, `success`, `warning`: add them, see `tailwind-theme.css`). Any
   other project maps the names to its own tokens, or loads `components/tokens.css` as the
   fallback; the HTML files need one or the other. React files use lucide-react icons: swap
   them to the project's pack.
5. Replace the sample data with real data, keep every state, and run the Finish step on it.
6. Give it the product's character. The library is neutral on purpose (grey, black primary),
   so a screen assembled from it alone reads as a stock dashboard. The accent, the world and
   the Moment from the direction still apply; a blind review of a screen built from the
   library scored it ahead on states, approval flow, accessibility and phone, and level on
   visual character.

The sample data is shared across components so the numbers agree; never ship it. Open
`components/gallery.html` in a browser to see them all, in light and dark.

## Core tells

- Default palettes: cream with amber, purple-to-blue gradients, cream with terracotta (#1, #9, #101)
- A fake dashboard tilted in 3D; stock people the user did not supply (#18, #19, #198)
- Numbers that disagree across the page; the same CTA banner repeated; SEO-keyword headings (#199-201)
- Everything in threes: steps, features, testimonials, tiers (#4, #16, #33-35)
- Sparkle, wand, brain or robot standing for "AI" (#22-25, #168)
- Emoji or glyphs as icons; an icon tile on top of every card (#29, #118, #146)
- Tiny tracked caps labels, monospace as a "technical" voice, fake 01/02/03 numbering (#3, #110, #114)
- One word in italic serif or gradient text (#2, #21)
- Invented proof: logo strips, round stats, generic testimonials (#17, #41-46)
- Glows, glass, blobs, grain and shader backgrounds as decoration (#11, #12, #105, #152)
- Stat cards stuffed with sparklines or sentences; the same chart in four equal cards (#115, #116, #191)
- Missing empty, error and loading states; best-case or fake mock data (#130, #139)
- Product UI: colored left-border stripes, modals inside modals, a badge on every row, marketing voice in labels, helper text under every field (#141, #203, #204, #208, #209)
- Inconsistency: dates and money written several ways, the same setting as different controls, several primary buttons, page widths and edges that shift (#109, #210-213)
- AI surfaces with a bare "Thinking...", no sources, or edits with no diff (#159, #161, #162)

## Rules

- **Make the case.** A page or deck exists to persuade. Use every fact the brief gives, and
  connect them into an argument: linking given facts (growth that needs capacity, a plan that
  needs a hire) is reasoning, not fabrication. Answer the questions the reader brings (what is
  free, what it costs, who holds the money, what happens to my data) wherever the brief
  answers them; list the rest in the report.
- **Never fabricate, and never ship an unusable piece.** No invented stats, logos, quotes,
  testimonials, features, prices or confidence scores. Do compute what the given facts imply
  (growth rates, totals, dates). When a fact is missing, reshape or cut that part so the piece
  works on the facts you have, and list what is missing in the report to the user. Visible
  placeholders on the delivered page are a last resort, for the one fact the piece cannot work
  without, and the report says so.
- **Keep the product.** Features, content, order and a real brand stay unless asked.
- **No swaps.** Never replace removed decoration with the next trend.

## Report

```
Verdict: heavy | light | none. [What is mainly responsible.]

| # | Pattern | Where | Fix |
| --- | --- | --- | --- |
| 113 | Headline over two lines | Hero h1 at 390px | Cut to 5 words, move the rest to the subhead |

Top fixes, in order of impact:
1. ...
```

At most 5 findings for a quick review and 15 for a full one, each pointing at an element. For a
fix or a build, add the direction lines, what changed per pass, what the fresh-eyes test found,
and the facts the user should supply.

## What to read

| Making | Read |
| --- | --- |
| Landing or marketing page | direction, tokens, patterns 1-5 and 7, motion, example-landing |
| Dashboard or app screen | tokens, components §1, patterns 3-4 and 8-9 |
| AI chat or agent UI | tokens, components §1-2, patterns 8-10 |
| Deck | direction, tokens (spacing), components §5, patterns 1-3 |
| Wireframe | components §6, patterns 7 only |
| Any review or fix | patterns (all), review, example-landing |
| A named component | components/INDEX.md, then that component's file |

For the Finish step of any build above fidelity wireframe, also read quality-floor and review
§3-4.

`scripts/scan.mjs` exits 1 when it finds a medium or high hit; that is a finding, not a crash.

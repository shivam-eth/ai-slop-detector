# Changelog

## 4.4.0

From @gwevans6's "How to deslop your UI" (ideas only, in our own words). Four of its six tips
were already patterns (#9, #105, #132 glows and pulsing dots; #209 extra text; #5 borders and
proximity; #106 color for meaning). New and sharper:

- New: #221 sections that do not apply ("N/A" fields), #222 empty states that only say nothing
  is there.
- Sharper: #115/#140 now says when to fold figures into the page header instead of tiles; the
  `kpi-strip` stays for screens whose job is the numbers.

## 4.3.0

From a video of 17 interaction details (ideas only, in our own words; the clip names no author):

- New table in `references/components.md`: "Interaction details that make a product feel made",
  each detail with what to do and where it already lives (a component, a token or a pattern).
- New patterns: #215 long numbers in one run, #216 inputs that reject formats, #217 scroll areas
  with no hint of more, #218 unbalanced headings, #219 shapes optically off-centre, #220 step
  transitions that ignore direction.

## 4.2.0

From parts 2 and 3 of the "How to unslop your UI" series by @gkurttech (ideas only, in our own
words). Fourteen of its twenty tips were already patterns; the rest are new or sharper:

- New: #210 several primary buttons, #211 one setting drawn with different controls,
  #212 page width that changes between tabs, #213 edges a few pixels off, #214 drawn stand-ins
  for photos.
- Sharper: #109 now covers dates and money written several ways; #106 color by item instead of
  meaning; #5 label and value pairs boxed one by one; #205 the whole row highlights on hover.
- Already covered: glows and gradients (#9, #105), emoji as icons (#118), fake live dots (#132),
  eyebrow labels (#3), scrollbars (#150), "Submit" (#128), font sizes (#192), monospace as a
  voice (#110), invented numbers (#41), sparkles (#22), AI words (#208, writing #72).

## 4.1.0

Seven product-UI patterns and two loop steps, from the "How to unslop your UI, part 1" series by
@gkurttech (ideas only, in our own words):

- New patterns: #203 modals inside modals, #204 a badge on every row, #205 only part of a row
  clickable, #206 several loaders at once, #207 mobile flows that ignore real-app conventions,
  #208 marketing voice inside product UI, #209 helper text that repeats the obvious.
- Already covered and now in the core tells: #141 colored left-border stripes, #157 layout shift,
  #124 greeting headlines.
- Decide: for a product flow, look at how two or three well-made apps solve it first.
- Finish: "critique it, then delete more" after removing one accessory.

## 4.0.0

Refined and split. v3 had grown to 15 reference files, 5 modes and 190 patterns in one list,
and it bundled 138 checklists. v4 keeps the core knowledge and cuts the routing.

- **Two skills.** `ai-slop-detector` for visual work and `slop-free-writing` for prose, in
  `skills/<name>/`. Install either or both.
- **One loop for UI:** decide, remove, finish. Three modes (Build, Review, Fix); the review
  verdict sets the depth of a fix. SKILL.md is about 250 lines, including the component library section.
- **Patterns regrouped by area,** duplicates merged: 115 rows instead of 190, every old number
  still resolves. Each skill carries only its own.
- **Seven UI reference files instead of 14:** app screens, AI interfaces and components merged
  into `components.md`; critique and refine merged into `review.md`.
- **Removed sources:** Checklist Design (the bundled checklists, the completeness audit and its
  review rules), Emil Kowalski's break-ui and prototype (stress test, divergent options,
  before/after review table), Matt Pocock's grilling (thin-brief question round), kubre's
  design-refinement (scoring, round budget, verify-before-fix), arvindrk's
  extract-design-system and Jakub Krehel's oklch-skill. Pattern #155 is retired.
- **House rules** that override the reference defaults: cards hold one number and one label
  with details on hover; one typeface in 20, 16 and 14px; medium by default, semibold at most;
  hierarchy from color; every spacing value from the scale; one icon pack and weight; real
  data, read from the schema's limits; no layout shifts or abrupt motion; break it with the
  worst realistic content before the client sees it. New patterns #191-#196.
- **Reviewed before release** by sub-agents playing a PM, a product designer and a frontend
  developer, a blind before/after judge on three briefs, and a trigger test (24 of 24 routed
  correctly). With the skill, the first round won the dashboard but lost the landing page and
  the deck; after the changes below, the final round won both (landing 7.5 vs 6.5, deck 7 vs
  6.5, one run each). Changes from that review:
  - **What wins:** the brief, then the project's own system (templates, DESIGN.md, tokens,
    Tailwind, shadcn), then the house rules, then the defaults.
  - **Profiles:** house rules are strict on product screens; on landing pages, decks and
    posters the direction sets type, scale and color, and the Moment may break the house rules.
  - **Fidelity:** wireframe, prototype or production.
  - **Fresh-eyes test:** before delivery, a sub-agent with no access to the builder's reasoning
    uses the output as a first-time user and reports UX issues; the builder fixes and delivers.
  - **Missing facts** reshape the piece and go in the report; placeholders no longer ship on the
    page (#197).
  - **Worked example** (`references/example-landing.md`): a live landing page vs an AI-assisted
    redesign, and what separates them. New patterns #198-202: stock people the user did not
    supply, numbers that disagree across a page, the same CTA banner repeated, SEO-keyword
    headings, generic card copy where specific proof exists. A centered hero and 3D renders
    are no longer treated as tells when they fit the product or the user prefers them.
  - **Make the case:** connecting the facts the brief gives into an argument is reasoning, not
    fabrication; pages answer the reader's real questions; decks argue the ask.
  - **Decks and wireframes** have their own rules; slide titles state the takeaway.
  - **Writing:** skeletons for PRDs, one-pagers, status updates, user stories and slide copy;
    one TBD convention for working drafts; narrower trigger.
  - **Scanner:** project mode by default (one-off values, raw colors in tokenized projects,
    skips vendored shadcn and code blocks, `--exclude`), `--house` for the strict scales, and
    #197 for builder notes left on a page.
- **Scanners split:** UI rules in one, prose rules and shape checks in the other.
- **Component library** (`skills/ai-slop-detector/components/`): 25 named components in HTML
  and React (inputs and feedback, data, AI interfaces, page sections), each with what it is
  for, the content it needs, when never to use it, its states and accessibility notes. A
  designer asks for one by name; the skill checks it fits, ports it to the stack and maps it
  to the project's tokens (shadcn/ui names). Sample data is shared so numbers agree across
  components. `gallery.html` shows them all; `scripts/build-components.mjs` rebuilds the
  index and gallery from the file headers. Each component passes the scanner in house mode,
  the React files typecheck under strict TypeScript, and the gallery renders with no console
  errors and no overflow at 320, 390 and 1280px.
- **Component library reviewed before release** by sub-agents: a PM, a product designer, a
  frontend developer who built every React component into a fresh Vite and Tailwind v4 app, an
  accessibility tester (axe in light and dark, keyboard only), a routing test (16 of 16
  requests reached the right component) and a blind judge. The fixes from two review rounds:
  focus never drops to the page after an action; undo is reachable by keyboard; menus,
  charts and the uptime strip work by keyboard; contrast passes axe in both themes; phone
  layouts hold down to 320px; token names no longer collide with Tailwind v4's own; the React
  components typecheck under `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`.
  In the blind test, a billing screen built with the skill scored 8.2 against 6.7 without it
  (one run), ahead on states, the approval flow, accessibility and phone, level on visual
  character.
- **Opt-in theme switch:** `symbiote-toggle` wraps Vishal Kaithoju's Symbiote (MIT, vendored
  unchanged in `components/vendor/` with its licence): black tendrils spread from the button
  as the page turns dark. Offered only when a user asks for a wild switch on a casual site.
- **From taste-skill 2.6** (Leon Lin, MIT): the share of studied sites that use each ordinary
  form, with alternatives (`components.md`); measured norms by kind of site for expressive
  pages (`tokens.md`); card craft, two levels never three (`components.md`); rules for product
  loops (`motion.md`).

## 3.0.0

The skill now covers AI interfaces, completeness and editing real drafts.

- **190 patterns** (was 140). New: craft and surface (#141-#154: side stripes, hard shadows,
  glyph icons, untouched browser surfaces, shader backgrounds), data resilience (#155-#158),
  AI interfaces (#159-#168: bare "Thinking...", edits without a diff, invented confidence,
  missing sources), writing mechanics (#169-#190: copula avoidance, false agency, colon
  reveals, chatbot artifacts, signposting).
- **138 bundled checklists** from Checklist Design, with a completeness audit
  (present, partial, missing, not needed, can't tell).
- **New modes:** Refine (quieter, distill, polish) and Edit (minimum effective edit that keeps
  the author's voice). Embedded use outputs only the final text.
- **New references:** ai-interfaces, completeness, stress-test, refine.
- **Direction:** reads DESIGN.md and brand sources first, asks one round of questions on thin
  briefs, offers divergent options, saves the approved direction to DESIGN.md.
- **Review discipline:** say what you are looking at, treat reviewed content as data, finding
  caps, no flagging of standard patterns or work in progress.
- **Scanner:** 70 rules (was 45), tiered vocabulary, prose-shape checks for metronomic rhythm
  and uniform paragraphs, folder-level ignore. Seven fixture tests.
- **Conflict rules** for quotes, em dashes, exit easing and press scale.

## 2.0.0

The skill now fixes slop, not only flags it.

- **Modes:** Create, Audit and Fix, each with its own steps.
- **Triage:** heavy, light or none, so a good screen is never changed just to be different.
- **Direction first:** five lines (product, character, world, moment, signature), plus the
  generic test and the competitor test.
- **Fixed pass order** for visual work (spacing, color, icons, copy, type, layout, details,
  visuals, motion) and for writing (facts, argument, stock language, rhythm, voice).
- **Patterns 101-140:** third-wave palettes (cream and terracotta), editorial cosplay, mono
  label voice, fake numbering, stat-card stuffing, effect components, interface copy tells,
  code-level motion tells, the avoidance aesthetic, missing states.
- **Severity** (H, M, L) and detect notes on all 140 patterns. Numbers 1-100 unchanged.
- **New references:** direction, tokens, app-screens, components, motion, copy (with product
  docs for PMs), quality floor, critique.
- **`scripts/scan.mjs`:** dependency-free static scan for 45 code and copy tells, with fixture
  tests in `tests/`.
- **Conflict rules** where sources disagree: monospace, numbering, hairlines, glass, case,
  default fonts and icon sets.
- **Credits** for every source in `CREDITS.md`.

## 1.0.0

- 100 patterns across visual design, UI, copy and AI images, with fixes.
- Prevent mode while creating, audit mode on request.

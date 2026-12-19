# Review

Everything that happens after the first build: looking at the render, the three kinds of fix
people ask for by feel, and breaking it on purpose.

1. Critique: capture, look passes, finding discipline
2. Quieter, distill, polish
3. Break it: the worst realistic content, before the client sees it
4. Fresh-eyes test: a sub-agent checks the output before delivery

## 1. Critique

Passing the checklist means nothing banned is present. It does not mean the work is good.
Critique the render, not the code: you wrote the code and will read your intentions into it.
A screenshot only shows what is there.

### 1. Capture

When you can run or open the work, take screenshots at desktop (1440), tablet (768) and
phone (390) widths, in light and dark if both exist. Include menus, dialogs, empty and
error states. Without a browser, critique from the code and say so in the report.

With Playwright (or any headless browser): set the viewport size rather than the window size
(windows often cannot go below 500px), wait about a second, and turn off entrance animations
first (for example with an injected `*{animation:none!important;transition:none!important}`),
or a half-finished fade will look like a broken page. Take full-page shots for pages and one
shot per slide for decks.

### 2. Look passes

Make each pass on its own.

1. **One second, then five.** Glance and look away: what did you see? There should be one
   answer. Then read the first screen as a stranger for five seconds: what is this, who is it
   for, what do I do next?
2. **Squint.** Blur until text becomes grey bars. Two or three large masses with clear size
   differences, or many medium ones where nothing leads?
3. **Cover the logo.** Could this belong to a competitor or another industry? Does the
   direction reach pricing, FAQ and footer, or does it stop after the first screen (#138)?
4. **Edges.** Count the distinct left edges of text blocks down the page. Two or three, reused
   on purpose, is composed. Six means things were placed one at a time.
5. **Space.** Related things close, unrelated far. Gaps between sections clearly larger than
   inside them. Any accidental hole, especially where decoration was removed (#136)?
6. **Type.** More than one typeface or more than three sizes? Hierarchy from color, or from
   bold? Orphan words? Lines over 75 characters?
7. **Color.** Name the proportions: what holds most of the surface, what supports, where the
   accent is. An accent in ten places means nothing (#106).
8. **Sameness.** One word per section's layout (split, list, grid, statement, full-bleed). The
   same word twice in a row, or three times on the page, is the template showing (#32, #100).
9. **Substance.** Does every section deliver its information completely? Would the visitor
   leave knowing what they came for?
10. **Phone.** Its own composition, or the desktop squeezed? Anything running off the edge?
11. **States.** Open every menu, empty state and error. Do they exist and look designed (#139)?

### 3. Finding discipline

- **Caps.** A quick review reports at most 5 findings, high and medium only. A full review
  reports at most 15.
- **Point at it.** If you cannot name the element that shows the problem, leave it out.

## 2. Quieter, distill, polish

Not every request is "fix the slop". Often the user names a feeling: too loud, too busy, almost
there. These are three different jobs, and doing the wrong one makes things worse. Pick the
job from the user's words, then run the passes with that job's bias.

| User says | Job |
| --- | --- |
| "Too loud", "too much", "calm it down", "overwhelming" | Quieter |
| "Cluttered", "too complex", "simplify", "what can we cut" | Distill |
| "Almost there", "final pass", "polish", "before we ship" | Polish |

Ideas adapted from Paul Bakaus's impeccable (Apache 2.0), rewritten.

### Quieter

Reduce intensity without losing the point of view. Quiet without intent collapses into the
generic: grey text on white, one sans at one weight, a grid of identical cards (#136).

- **Find the sources of noise:** saturation, extreme contrast in too many places, too many heavy
  elements competing, too much motion, too many decorative elements, everything large.
- **Color:** lower saturation, fewer hues, neutrals carry more of the surface, the accent on
  very few things. On a colored surface, secondary text is a darker shade of that color,
  never grey (#149).
- **Weight:** step weights down to medium (500), shrink what does not lead, let space and color
  carry the hierarchy.
- **Lines and depth:** thinner, lighter or fewer borders; flatter cards.
- **Motion:** remove loops and entrances; keep feedback.
- **Keep:** the one moment from the direction. It stays bold; everything around it gets quieter.

### Distill

Remove what does not earn its place. Simplicity removes obstacles, not features.

- **Name the one job** of the screen. Everything else is secondary or hidden.
- **Information:** cut repeated information, merge similar actions, move rare options behind
  progressive disclosure, one primary action.
- **Visual:** one or two brand colors plus neutrals (semantic colors stay, each with a non-color
  cue), one family, three sizes (20, 16, 14), two weights (500, 600), no decoration that carries
  nothing.
- **Structure:** flatten containers, remove cards used only as layout, never cards in cards (#5).
- **Layout:** one alignment, one spacing scale, a simple vertical flow where a complex grid adds
  nothing.

### Polish

Refinement, never a redesign in disguise. Keep the existing visual world, content and
behavior. If the concept itself is wrong, say so and propose a redesign instead of smuggling
one in.

**Classify each drift before fixing it:**

- **Missing token:** the system needs a reusable value that does not exist yet.
- **One-off:** a shared component or pattern exists and should replace a local copy.
- **Conceptual mismatch:** the flow or hierarchy differs from comparable parts of the product.
- **Local defect:** simply incomplete or inconsistent.

Fix the cause at the narrowest correct level.

**Fix in this order:**

1. Broken or blocked tasks, data loss, misleading state, inaccessible paths.
2. Missing states: loading, empty, error, success, disabled, permission (#139).
3. Flow, hierarchy, responsive and design-system drift.
4. Visual and motion inconsistencies.
5. Code and asset cleanup.

Do not perfect one corner while the rest sits below the same bar. Check every supported width,
both themes, real content lengths and keyboard use.

**Craft details** that separate built from assembled (nested radius, optical alignment, icon
stroke, browser surfaces, image outlines, hit areas) are listed with values in `tokens.md`.

## 3. Break it

Before the client sees it, run the worst realistic content through every screen that shows
data. Generated designs are built on best-case data: names that fit, every field filled, neat
numbers, smooth curves (#130).

1. **Read the limits first.** The schema, API types or backend validation give the real maximum
   lengths, the optional fields and the ranges. Where no limit exists, that is a finding.
2. **Feed realistic extremes, not random noise:**
   - the longest plausible name and email, and a one-word name
   - every optional field empty at once: no avatar, no company, no description
   - counts of 0, 1 and very large; money with many digits, and negatives
   - long translated labels; user text with line breaks and emoji
   - missing images, slow loads, failed loads
3. **Look for:** overflow, truncation with no way to read the full value (#158), layout that
   jumps (#157), broken plurals (#156), a separator left hanging when a field is empty, and
   states that never appear.
4. **Report before fixing.** List what broke with a proposed fix. Some fixes are design
   decisions (truncate or wrap?), so agree those with the user first.

## 4. Fresh-eyes test

The builder reads its own intentions into its work. Before delivering anything a user will
see, have someone who did not build it look at it.

**With sub-agents** (Claude Code, Codex, Antigravity and others): start one with no access to
your reasoning. Give it the brief, the output files and the screenshots or a way to run them,
and this task:

```
You are a first-time user of this [page / screen / deck]. Here is the brief it was built for.
Use it as that user would, at desktop and phone width. Report, each pointing at an element:
1. Anything you could not understand, find or do on the first screen.
2. Broken or missing states: empty, loading, error, disabled, long content.
3. Layout problems: overflow, clipping, overlap, unreadable text, horizontal scroll on phone.
4. Contrast, focus and keyboard problems.
5. Numbers that do not add up, or claims the brief does not support.
6. Anything that looks templated or AI-generated, by pattern number from patterns.md if given.
7. Text meant for the builder left on the page: placeholders, TODOs, review notes.
List at most 10 findings, worst first. Do not fix anything.
```

**Then:** confirm each finding against the output, fix what holds, re-capture, and deliver.
Note in the report what the test found and what you fixed. One round is the default; run a
second only if the first found a high-severity issue.

**Without sub-agents:** re-read the brief, then go through the same seven points against the
screenshots as if someone else had built it.

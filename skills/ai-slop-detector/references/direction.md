# Direction

The tells fill a gap where a decision should have been. The direction is that decision,
written down before any pixel or sentence. It takes five minutes and decides whether the
work is any good.

## 1. Read what exists first

Before inventing a direction, look for one: a `DESIGN.md`, `PRODUCT.md` or brand guide in the
repo, design tokens, a theme file, the live site.

When the user approves a direction, offer to save it as `DESIGN.md` at the project root
(product, character, world, moment, signature, tokens, principle) so every later session
builds from the same decisions instead of drifting back to defaults.

## 2. Inventory the subject

List eight to twelve things that belong to this product and to no competitor. Look for:

- **Its name** and what the name means.
- **Its output:** what it produces. Invoices, routes, bookings, diffs, loaves, reports.
- **Its objects:** the physical things it deals with. Cards, parcels, keys, receipts, valves.
- **Its place:** a city, a street, a type of room, a landscape, a time of day.
- **Its numbers:** price, capacity, minutes, the year, a limit it lives with.
- **Its constraint:** only by appointment, one batch a month, closed in winter, on-call at night.
- **Its printed things:** a ticket, a label, a manual, a timetable, a statement.
- **Its users' rituals:** month-end close, the 9 a.m. standup, the deploy, the night shift.

The idea and the visual come from this list, not from the category.

## 3. The five lines

**Product.** What it does and for whom, in one plain sentence.

**Character.** Two or three concrete words, such as `calm, exact, a little warm` or
`loud, fast, local`. Banned: clean, modern, sleek, minimal, premium, seamless, elegant, <!-- scan:ignore -->
innovative. They describe every template.

**World.** The place or material the product belongs to. A ferry-booking app sits near
harbour timetables, rope and sea fog. A pottery studio's site sits near clay, kilns and
glaze tests. A hospital rota tool sits near wall charts, shift handovers and night lighting.
The world tints the neutrals, picks the accent, suggests the typeface (its signage, print,
period or material) and supplies the visual. Check its colors against what they mean in the
product: in money and health tools, red reads as owed or error and green as paid or healthy,
so a red ground on a finance page says "overdue" before it says "brand".

**Moment.** The one place the piece is at full volume. It may use type (a display face, a
size or weight beyond the scale), color, scale, layout, material or motion, chosen from
what the product is: a chart where each color means a series, the product's own output at
poster size, one photograph of its place, a full field of the brand color. How quiet the
rest stays follows the Character, not a rule. On product screens the Moment works inside the
house rules (color, a chart, motion); on expressive work it may break them.

**Signature.** One small detail only this product would have, used consistently. The
departure board's split-flap digits on a ferry app's times. A glaze-test tile as the bullet
on a pottery site. A shift's colour band on a rota tool. One detail, not five.

These examples come from unrelated fields on purpose. Derive yours from the inventory.

## 4. The idea sentence (pages and posters)

> On this page, **[something from the inventory]** becomes **[the device that carries the page]**.

Examples of the shape: the product's own output becomes the hero visual; the street name
becomes the type treatment; the printed receipt becomes the pricing section.

"Clean and modern" is not an idea.

## 5. Two tests before building

**Generic test.** Ask what a similar prompt for a similar product would produce. Write that
version in one line: palette, type, hero, sections. Every part of your plan that matches it
is a default. Change it, and note what you changed and why.

**Competitor test.** Put the nearest competitor's name into your headline and idea sentence.
If both still work, they belong to the category, not to this product. Go back to the inventory.

## 6. Plan the tokens

Before code, write a compact plan:

- **Color:** four to six named values. Ground, surface, ink, secondary ink, accent, one
  semantic pair if needed.
- **Type:** the typeface and where in the inventory it comes from; the sizes the profile
  allows (`tokens.md`). A typeface that appears in your generic-test line is a default;
  pick again.
- **Layout:** one sentence and a rough ASCII wireframe for the first screen. Say where the
  text aligns.
- **Principle:** one line on what makes this piece belong to this product.

## 7. Existing brands

If the product has a real logo, color or typeface, keep it and build the direction around
it. A real brand color becomes the accent and leaves the surfaces. A violet-to-blue
gradient, a sparkle or a glow is not a brand just because it sits in the logo, unless the
user says it is.

## 8. Writing

Long-form writing (posts, articles, cover letters, docs) has its own direction in the
slop-free-writing skill: reader, job, proof, voice. Page and interface copy follow the copy
pass in SKILL.md.

## 9. Show it, then wait

In Fix mode, show the direction and the audit and wait for the user's answer: changing the
direction later means redoing every pass. In Build mode, keep the direction internal and
build; put the five lines in the report. Ask a question first only when the brief gives
nothing to inventory, and then one round at most.

# Tokens

Starting values for each pass. If the project already has a good system, keep its values
and only fix how they are used. These are starting points, not a house style: the
direction moves them.

Adapted from unslop by Damir Sokolovsky (https://github.com/heydamir/unslop), CC BY 4.0.
Changes: reorganized, merged with motion values from Emil Kowalski's animation standards,
added app-screen KPI values, and replaced the type scale with the house type rules. This file remains under CC BY 4.0.

## Spacing

Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. **Every padding, margin and gap comes
from this list.** No in-between values: an 18px padding between 16 and 20, or a 28px gap, gets
swapped for the nearest step. In Tailwind the named steps map to it (`p-4` is 16px); `0.5`,
`1.5`, `2.5`, `3.5`, `7` and `9` fall off it. Borders and outlines are widths, not spacing.
An existing project's own scale wins.

| Use | Value |
| --- | --- |
| Inside a control | 4-12 |
| Between related items (rows in a list, a label and its input) | 4-8 |
| Between groups (a label and its list, two cards) | 12-24 |
| Between sections in an app | 32-64 |
| Between sections on a landing page | 80-128 desktop, 48-64 mobile |
| Row heights | 32 compact, 36 default, 40-44 touch |
| Card padding | 20-24; compact panels and sidebars 16 |
| Page edge | 24-32 desktop, 16-20 mobile |

Rules: same thing, same size. Related things sit close and unrelated things sit apart, so the
grouping is visible without lines or boxes. A label drifting away from its input, or a button a
few pixels too tall, each looks fine alone; a screen full of them feels cheap.

## App layout

- Sidebar 240-280 wide; content fluid, capped around 1440-1600; page padding 24-32.
- Top bar or page header 56-64 tall.
- Navigation rows 32-36 tall with 4 between them. A section label sits 24 below the
  previous group and 8 above its own items.
- Main chart: at least two thirds of the content width, 280-360 tall.

## Neutral ramps

Product screens: keep surfaces nearly grey. People look at them for hours; the content
carries the color. These ramps are the fallback for product screens with no brand system.
Expressive work derives ground and accent from a color sampled from the World inventory (a
material, a printed thing, a place at a time of day); an accent-led or full color-field ground
is fine when the Character is loud.

### Dark

| Role | Neutral | Warm | Cool |
| --- | --- | --- | --- |
| Deepest (sidebar) | #0f0f10 | #12110f | #07080d |
| Page | #141415 | #161513 | #0b0d14 |
| Card | #19191b | #1c1a18 | #11141c |
| Raised (active row, input) | #232325 | #262421 | #1a1e28 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #ededed | #efe9de | #eef0f5 |
| Secondary text | #a1a1a6 | #aaa398 | #a3a9b8 |
| Muted text and icons | #85858b | #8a847a | #7a8296 |

### Light

| Role | Neutral | Warm | Cool |
| --- | --- | --- | --- |
| Page | #fafafa | #f7f4ee | #f5f7fa |
| Card | #ffffff | #fdfbf7 | #ffffff |
| Raised | #f4f4f5 | #efe9df | #eceff4 |
| Hairline | primary text at 8% | primary text at 8% | primary text at 8% |
| Primary text | #171717 | #1f1b16 | #111827 |
| Secondary text | #525252 | #5e554a | #4b5565 |
| Muted text and icons | #737373 | #7b7266 | #6b7487 |

The warm light ramp sits close to #101. Use it only when the world is truly warm (paper,
wood, food, craft), and pair it with an accent from that world, never terracotta by default.

Muted text is for meta and captions; keep it near 4.5:1 on its surface. Body text uses
primary or secondary.

Semantic, toned to sit inside a ramp: positive #4cc38a dark, #16a34a light; negative
#e5484d dark, #dc2626 light.

## Accent

- Keep a real brand color.
- Without one, take it from the world: warm worlds suit ember, coral or ochre; cool worlds
  cobalt, teal or sky; natural worlds moss or sage. Avoid violet and indigo unless the brand
  really is that color, and avoid terracotta on cream (#101).
- Text on the accent reaches 4.5:1. Darken the accent or use dark text if it does not.
- The accent covers a few percent of the screen: the primary action, the selection, one key figure.

## Type

Inside an existing system, use its type scale and audit consistency within it.

**Choosing the typeface.** Take it from the World inventory: the lettering on its signage,
print, period or material. Name what it comes from. A typeface that appears in your
generic-test line (the one most generated sites would pick) is a default; pick again. A
monospace is for code only.

**Product profile: one typeface, three sizes.**

| Size | Line height | Use |
| --- | --- | --- |
| 20px | 28px | Page and panel titles, KPI figures |
| 16px | 24px | Headings, body, table text |
| 14px | 20px | Small text: labels, meta, captions, chart ticks, pills, dense tables |

Medium (500) is the default weight and semibold (600) the maximum. Hierarchy comes from
position and space first, then color (one step on the neutral ramp, keeping text at 4.5:1 or
more), then size; weight last. A short question above a chat box is a 16px heading, not an h1.

**Expressive profile: the direction sets type.** Start from the same three sizes and the same
one typeface, then let the Moment go further: a display size for the hero (56-72 desktop,
36-44 mobile, line height 1.0-1.08, tracking -0.02 to -0.03em), a display face that comes from
the World, or a weight up to 700 at display size. Decide each once per piece and state why. Section headings may follow the direction too
(a larger size, the display face) when the Character calls for it; body and small text stay
on the three sizes.
Decks use the slide sizes in `components.md` §5.

**Measured norms for expressive pages.** Medians (with the 75th percentile) from taste-skill's
study of company and studio sites (Leonxlnx, MIT), px at 1440 wide. Use them to check that a
direction's sizes and density sit in a sensible range, not as targets to copy.

| Kind of site | h1 | h2 | Words in the hero | Words per screen | Space between sections |
| --- | --- | --- | --- | --- | --- |
| Software | 64 (84) | 48 (60) | 28 (40) | 68 | 138 (186) |
| Tech and hardware | 80 (114) | 48 (73) | 14 (22) | 38 | 140 (231) |
| Physical product | 72 (120) | 54 (100) | 17 (32) | 33 | 102 (180) |
| Service | 76 (139) | 64 (151) | 16 (41) | 37 | 156 (236) |
| Place (venue, hotel, restaurant) | 88 (130) | 71 (120) | 11 (25) | 32 | 115 (180) |
| Studio and agency | 94 (165) | 72 (122) | 16 (31) | 29 | 171 (272) |
| Editorial | 108 (124) | 63 (110) | 12 (20) | 24 | 131 (222) |

Read it two ways: a software hero at 120px with 80 words is far outside the norm; so is a studio
page at 64px with no room between sections. Products and app screens keep the three sizes.

- Letter spacing 0 at 14-20px; tighten only display sizes.
- Text measure 45-75 characters. Cap with `max-width: 65ch`.
- Tabular figures wherever numbers sit in columns or update.

## Radius

| Element | Radius |
| --- | --- |
| Keycap, tag, small button | 4-6 |
| Row, input, button | 8-10 |
| Card | 12-16 |
| Panel, window | 14-20 |

Nested radius: inner = outer minus the padding between them, never below 4. A 16px card
with 8px padding holds 8px items. Alternatively choose square corners, or fully round
buttons, once for the whole product.

## Icons

**One pack and one weight across the whole product.** In an existing project, keep its pack,
even if it is Lucide. On new work, pick one on purpose (Phosphor, Hugeicons, Tabler); Lucide is
the default of most generated apps, so choose it only deliberately. Never hand-draw icons to
sit beside a pack. With no pack available (offline, a single-file deliverable), draw the few
icons you need as inline SVG on one 24px grid with one stroke width, or use none.

- 16px beside 14px text, 20px beside 16px; stroke 1.5, colored by the secondary or muted text
  role, 8px gap to the label.
- An arrow next to text is never larger than the text.
- In an icon-only button, the icon is large enough to see at a glance and the hit area is at
  least 40px (44px on touch).

## Depth

- Dark: surface steps plus a hairline. An active row may carry
  `inset 0 1px 0 rgba(255,255,255,0.12)`.
- Light: `0 1px 2px rgba(0,0,0,0.05)` for small things, `0 8px 24px rgba(0,0,0,0.06)` for
  things that truly float (menus, dialogs). Nothing at rest gets a shadow by default.

## Buttons

- Hero 44-48 tall, navigation 32-36, side padding 16-20.
- Primary on dark: an off-white from the ramp with dark text, or the accent.
- Primary on light: primary text color as fill with white text, or the accent.
- Secondary: raised surface with a hairline.

## Motion values

| Use | Duration |
| --- | --- |
| Press, hover, toggle | 100-180ms |
| Tooltip, small popover | 125-200ms |
| Dropdown, select, menu | 150-250ms |
| Modal, drawer, sheet | 200-300ms (a full-height drawer up to 400ms) |
| Stagger between items | 40-60ms, six items at most |

Curves: enter and exit `cubic-bezier(0.22, 1, 0.36, 1)`; on-screen movement
`cubic-bezier(0.77, 0, 0.175, 1)`; drawers `cubic-bezier(0.32, 0.72, 0, 1)`. Never
`ease-in` for interface motion. Rise distance 6-12px. Press scale 0.96-0.98.

## Craft values (added in v3)

| Detail | Value |
| --- | --- |
| Image outline | 1px, `rgba(0,0,0,0.1)` on light, `rgba(255,255,255,0.1)` on dark |
| Hit area | 44 x 44 touch, 40 x 40 dense desktop; extend small controls with a pseudo-element |
| Icon stroke | 1.5px beside medium text, 2px beside semibold |
| Borders | Semi-transparent text color (8-12%), so they work on any surface |
| Shadows | One light source for the whole product, layered, tinted neutral, never pure black, sized by elevation |
| z-index | A fixed scale (base, dropdown, sticky, overlay, modal, toast); no arbitrary values |
| Viewport height | `100dvh`, not `100vh` |

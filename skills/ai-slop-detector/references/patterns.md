# Patterns

<!-- scan:ignore-file: this file quotes tells as examples -->

The default choices that make visual work read as generated, grouped by what you are looking
at. Numbers come from earlier versions and never change, so old audits still resolve. One
row can cover several numbers when they describe the same habit. Writing patterns (#51-89,
#169-190) live in the slop-free-writing skill. #191-202 were added in v4.
#155 was retired in v4 and is not reused.

**Severity.** **H**: a problem on its own (false, broken, or the strongest single tell), always
fix. **M**: a clear tell; two or three together read as generated. **L**: matters in clusters.

Tells are dated: each wave of fixes becomes the next default (cream and terracotta was the fix
for purple). The instead column describes a decision to make, not a replacement look.

## 1. Color and surface

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 1, 9, 10, 101, 102 | Default palettes: cream with black and amber; purple-to-blue gradient; dark with neon purple; cream with terracotta and a serif; near-black with one acid accent | M | Ground and accent from the product's world or real brand, neutrals tinted toward it |
| 12, 20, 49, 152 | Background decoration that means nothing: glowing blobs, faded grids and dots, floating 3D shapes, shader, mesh-gradient or grain washes | M | Fine when it carries the product's world (3D blocks for infrastructure, a network mesh for nodes) and stays one consistent family. Otherwise plain ground, a real product view, or one image from the world |
| 11, 121 | Glass and blur as card or nav style | M | Opaque surfaces one tone step apart; blur only for overlays above scrolling content |
| 105 | Colored glows, glowing text and colored shadows | M | Surface steps on dark; small neutral shadows on light |
| 106 | The accent on everything, so nothing leads | M | Accent on the primary action, the selection and one key figure |
| 104 | Many near-identical tints for text | L | Three text roles from one ramp |
| 149 | Grey text on a colored surface | L | A darker shade of the surface color |
| 151 | Light or dark picked by category ("dev tools are dark") | L | Pick from who uses it, where, under what light |

## 2. Type

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 2, 21 | One headline word in italic serif or gradient text | M | One face, one color; the words carry the emphasis |
| 3, 110 | Tiny tracked caps label above every heading; monospace as a "technical" voice for labels | M | Fold it into the heading or delete it; mono only for code |
| 113 | Headline longer than two lines at any width | M | About five words; the rest goes in the subhead |
| 145 | A system face (Arial Black, Impact, the platform sans) as the display voice | M | The product's one chosen typeface. When nothing can be loaded (offline, email), a system stack ordered on purpose is fine |
| 107, 108 | Weight above semibold (bold, extrabold, black); negative tracking on small text | L | Medium (500) default, semibold (600) maximum; tighten only the display size |
| 109 | Mixed number formats, proportional digits in tables | L | One format, tabular figures |
| 111, 112 | "A · B · C" meta strings; an arrow on every link; "WORD — fragment" labels | L | Plain text; an arrow only where it signals leaving |

## 3. Layout and structure

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 136 | Avoidance aesthetic: tells removed, nothing put in their place | H | Scale, full content, real pictures, a field of color, one live thing |
| 8 | Centered hero as a reflex: badge, headline, subhead, two buttons, a row of check badges, picture below, chosen because it is the default | L | Keep it when it suits the product or the user prefers it; it is a tell only with the rest of the template around it. Otherwise an asymmetric split, a scene, or text over a large product view |
| 143 | Hero-metric template: giant number, small label, supporting stats | M | Lead with what it does; a number leads only if it is the real proof |
| 4, 16, 33, 34, 35 | Everything in threes: steps, features, benefits, testimonials, tiers | M | The count the content really has |
| 36 | Middle tier labelled "Most Popular" | M | Only with usage data behind it |
| 137, 138 | Stock section order (hero, logos, features, testimonial, pricing, CTA); a distinctive hero followed by stock blocks | M | The order of the argument, carried through pricing, FAQ and footer |
| 32, 48, 100 | The same layout repeated: alternating text and image, identical gaps, decks with one slide template | M | A layout per section or slide job; gaps that reflect weight |
| 47 | Huge empty whitespace to look premium | M | A larger main element or the full content; one deliberate rest |
| 50 | SaaS design language on something that is not SaaS | M | Visual language from what the thing is |
| 103 | Broadsheet cosplay: hairlines on every section, zero radius, dense columns | M | Structure from space and tone; rules only where they separate data |
| 114 | 01 / 02 / 03 on content that is not a sequence | M | Order by position; a real list only for real steps |
| 13 | Bento grid for ordinary information | L | A list, a table, or one large item with a few small ones |
| 37, 38 | FAQ with no real questions; four-column footer on a small site | L | Real questions only; a footer sized to the real links |

## 4. Cards, depth and corners

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 5, 15, 29 | Cards inside cards; a 1px border plus soft shadow on every card; an icon tile on top of every card | M | One container level; one depth treatment; icons only where they aid scanning |
| 141 | A colored stripe down one side of a rounded card | M | A full border, a tint, or a leading icon or label |
| 142 | Hard offset block shadow outside a truly neobrutalist world | M | One depth system with offset and blur |
| 14, 147 | The same large radius everywhere; corners that do not nest | L | Outer radius = inner radius + padding, or square, decided once |

## 5. Icons, marks and decoration

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 118, 146 | Emoji or Unicode glyphs as icons, bullets or status | H | One drawn icon set with consistent stroke |
| 22, 23, 24, 25, 168 | Sparkle, wand, brain, rocket, glowing orb or robot standing for AI or growth | M | Name what the feature does and show its output |
| 7, 27 | A terminal window or a decorative command bar on a product unrelated to code | M | The product's real output; make the command bar work or remove it |
| 26, 122 | A "Live" or "AI powered" dot, or a pulsing dot, with nothing live behind it | M | Show status only when something is live |
| 28, 119 | Pills and badges everywhere; "PRO", "New ✨", "Beta 🚀" | M | Badges only for real states; counts as quiet text |
| 120 | Logo as a gradient tile with a sparkle, a glossy orb or a gradient wordmark | M | The name in the main face and one flat mark |
| 123, 153 | Effect components as decoration (meteors, particles, rainbow borders, glitch text, magnetic buttons, cursor followers, spotlights); sketch-style SVG and grain | M | Remove, unless the product earns it (components.md, watchlist) |
| 6, 148 | Icons on every item; mixed icon sets or hand-drawn icons beside a pack; stroke heavier or lighter than the text; an arrow bigger than its text | L | One pack and one weight across the product, sized to the text, fill only for the active state |
| 154 | A circle or polygon mask approximating a person or product | L | A real cut-out, or no mask |

## 6. Motion

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 132 | `animate-pulse`, `animate-ping` or breathing glows on things that are not live | M | Static; skeletons pulse only while loading |
| 30, 135 | The same fade-and-rise on every section; animation on actions used many times a day | L | One entrance at most; none on frequent actions |
| 31, 133 | Cards and buttons that grow or lift on hover | L | A color or surface step; a small scale-down on press |
| 131 | `transition-all`; animating width, height, top or left | L | Name the properties; animate transform and opacity |
| 134 | Bounce on plain UI; `ease-in` on interface motion | L | One strong ease-out curve |

## 7. Proof and data

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 17, 41, 42, 44, 46 | Invented proof: famous-logo strips, round stats ("10,000+ teams"), "Sarah, Product Manager", charts of nothing, features that do not exist | H | Real, sourced and permitted, or a visible placeholder, or nothing |
| 18, 19, 45 | A fake dashboard or product UI in a browser frame, tilted in 3D | H | The real interface, or a coded preview of the one screen the headline promises, flat |
| 130 | Mock data that looks fake ("$123,456", "John Doe", lorem ipsum) or best-case (names that fit, every field filled, smooth curves) | M | Real data, or plausible data that adds up, labelled as sample where a reader could take it as real; then break it with the worst case (review.md) |
| 39, 40 | "Get started" and "Start building today" everywhere | M | Name what happens: "Create a workspace" |
| 197 | Builder notes left on the delivered page: "[TBD]", "To confirm", "[Presenter name]", TODOs | M | Reshape the part so it works on the facts you have; list what is missing in the report to the user |
| 43, 198 | Stock or generated photos of people (smiling at laptops, testimonials) that the user did not supply | M | Use the user's own photos when given. Otherwise show the product: an interactive demo, a real-looking artifact (a terminal, a dashboard, an invoice, a status page) with plausible data |
| 199 | Numbers that disagree across the page: a hero uptime figure above the SLA in the footer, a customer count that changes between sections | H | One source per number, used everywhere; every figure traces to the SLA, the status page or the brief |
| 200 | The same CTA banner repeated down the page (photo, headline, two buttons) | M | One closing call to action; other sections end on their own content |
| 201 | SEO-keyword headings: "Reliable Blockchain Infrastructure Platform", "Enterprise Infrastructure Solutions", the category phrase in every heading | M | Headings that say something only this product can; keywords belong in metadata and body copy |
| 202 | Generic card copy where specific proof exists: "Manage your infrastructure" instead of a line naming what is run, how much of it and who operates it | M | One concrete line per card: a number, a scope, a guarantee |

## 8. App screens and states

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 139 | Missing empty, error, loading, focus and disabled states | M | Every list, form and control designed in every state |
| 157 | Layout jumps as data loads or streams in | M | Reserve space; skeletons shaped like the content |
| 115, 140 | Stat cards stuffed with sparklines and icon circles; a KPI row on top of every page | M | Label, figure, change with its comparison; only the figures this view answers |
| 116, 117 | Equal cards each holding the same chart; rainbow bars in one series | M | One main chart and smaller items of a different kind; neutral bars with one accent |
| 144 | A modal for a task that needs no interruption | L | Inline, popover, side sheet or page |
| 150 | Browser defaults untouched: selection, caret, scrollbars, focus ring, underline offset | L | Theme each from the palette |
| 156 | "1 members", "0 result(s)" | L | Real plurals and a real empty state |
| 158 | Truncation with no way to read the full value | L | Tooltip, expand or detail view |

## 9. Interface copy

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 124 | Greeting headline: "Welcome back, Sam! 👋" | M | Name the page, the period or the account |
| 129 | Performative section labels: "Field notes", "Quietly trusted by" | M | Plain names for what the section holds |
| 125, 126, 127, 128 | Exclamation marks; "+12%" with no comparison; "Search anything..."; "Submit" and "Continue" | L | Plain statements; "+12% vs last month"; "Search"; the verb that happens |

## 10. AI interfaces

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 161 | AI edits written straight into text, code or data with no diff, preview or undo | H | A reviewable diff with accept and reject, then undo |
| 162 | No sources when sources were used; citations that lead nowhere | H | Inline numbered sources that open the real page |
| 163 | Invented confidence percentages | H | A word tied to evidence: "High: matched 12 of 12 records" |
| 159, 160 | A bare "Thinking..." spinner; typing dots that never resolve | M | The current step, elapsed time and a stop control; a failed state with retry |
| 165, 166 | Tool permission with only allow or deny; agent work with no visible plan | M | Allow once, always or deny with the exact command; a task list with status |
| 167 | Auto-scroll that drags the reader to the live edge | M | Follow until the reader scrolls up; offer "jump to latest" |
| 164 | "Tell me more" and "Explain further" chips | L | Two or three follow-ups specific to the answer |

## 11. Generated images

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 98, 99 | Fingers, straps or jewellery melting at contact points; background objects that repeat or merge | H | Regenerate or crop |
| 90, 93 | Plastic, poreless skin; everyone attractive in the same way | M | Texture, asymmetry, real variation |
| 97 | Reflections that do not match the scene | M | Physically consistent reflections |
| 91, 95 | Golden-hour light on everything; orange-and-teal grading | L | Light and color true to the setting |
| 92, 94, 96 | Perfect symmetry; cinematic blur on mundane scenes; gloss on matte materials | L | Natural composition, depth and finish |

Also: text, fake buttons or logos baked into a generated image, and a hard image edge on a page of
a different color.

## 12. House rules (v4, product profile)

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 191 | Sentences in KPI tiles; text explaining what a number or chart already shows | M | One number, one short label; details on hover, focus and tap, or a caption in static output |
| 192 | Product screens: more than one typeface or three sizes; a serif creeping in; an h1 for a short line. Expressive work: sizes and faces with no reason in the direction | M | Product: one typeface, 20, 16 and 14px. Expressive: what the direction decided, once |
| 195 | Abrupt state changes: panels pop in, rows vanish, values jump with no transition | M | A short, smooth transition for anything that appears, moves or changes |
| 193 | Hierarchy built only from bold and size | L | A step up or down the neutral ramp first |
| 194 | Spacing values off the scale (18px between 16 and 20, a 28px gap) | L | The nearest step on the scale |
| 196 | Poetic or vague names in code and tokens ("quiet", "whisper", "ink-soft") | L | Names that state the role: `button-hover`, `text-secondary` |

## False positives

Do not flag a pattern the brief asked for or the user prefers (a centered hero, 3D renders that fit the product, the user's own photos). One instance of an L pattern is not a finding; look
for clusters.

## When sources disagree

| Topic | Rule |
| --- | --- |
| An existing design system | It wins over the house rules; flag only values outside it |
| Monospace, numbering, hairlines | Only for code, real sequences, and tables or forms |
| Glass and blur | Only for an overlay above scrolling content |
| Inter, Lucide, shadcn | Fine when chosen on purpose, or already in the project |
| Three of something | Fine when the content has three |
| Case and quotes | Sentence case; typographic quotes in UI, straight in code |
| Motion | Exits ease out like entrances but shorter; press scale 0.96 to 0.98 |
| Delete filler vs fill the space | Delete filler first; fill what is left thin with real content, never decoration |


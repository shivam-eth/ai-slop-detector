# Screens and components

How real app screens, AI interfaces and components are built, and what to put in place of the
slop versions. Load the part you need.

1. App screens: shell, routing, KPIs, charts, tables, states, forms
2. AI interfaces: thinking, answers, agents, approvals, composer
3. Components: replacements, functional patterns, domain blocks, logos
4. Effects watchlist
5. Decks
6. Wireframes

## 1. App screens

A page is read and scrolled. An app screen is worked in: dashboards, admin and analytics
views, settings, billing, inboxes, queues, wallets, editors. People look at it for hours, so
the chrome stays quiet and the data carries the color.

Quiet borders, small labels and repeated panels are normal here. Gradients, glows, icons in
tinted squares, rainbow charts and invented vanity numbers are not.

### 1. Before building

- **Inventory the data and the jobs.** What does the user come to this screen to find out or
  to do? List the real entities, fields and actions.
- **Name the screen's one question.** "How much did we bill this month and who is late?"
  The largest figure on the screen answers it, and one plain sentence above the data says the
  answer in words, computed from the data: "You're owed £26,330; £18,330 is overdue, oldest
  from Pellet & Co, 32 days." People should not have to read a chart to learn why they came.
- **Carry the history the next action needs.** Before a reminder, show the last one sent;
  before a refund, the payment it reverses.
- **Use real-looking data.** Names, amounts and dates that are plausible and add up. A total
  equals the sum of its rows.
- **Read the limits before designing.** The schema, API types or backend validation give the
  real lengths, optional fields and ranges. Design for those, not for the demo.

### 2. Shell

- Persistent left sidebar, 240-280 wide: account or workspace switcher at the top, grouped
  links with icons in one column, a clear active state (surface step plus hairline, not a
  glow), collapse support, settings and help anchored at the bottom.
- The page title names the context: the page name or the period ("October 2026"), never a
  greeting (#124).
- Tabs, filters and the date range sit together under the title, in one row.
- Never shrink an app into a narrow centered column. It fills the viewport, capped around
  1440-1600.

### 3. Where things open

| Need | Component |
| --- | --- |
| Simple, non-blocking context (display options, profile menu) | Popover, anchored to its trigger |
| Short blocking task on the same page (create, edit, confirm) | Modal. Advanced settings collapsed by default |
| Feedback on an async or destructive action | Toast, with undo where possible |
| Permanent or deep detail (a record, an invoice) | New page with breadcrumbs or a clear back button |
| Parallel work without losing the list | Side sheet |

### 4. KPIs

- Only show the figures this view answers (#140). Often each figure belongs at the head of
  the panel that explains it, not in a separate row.
- When there is a row: three or four per row, matching the grid. One shared container split by
  hairlines often reads better than one card per figure.
- **KPI tiles hold one number and one short label.** No sentences, no icon circle, no
  sparkline, no tinted tile (#115, #191). If a chart already shows the trend, do not explain it
  in text. Object cards (a vendor, an invoice), insight cards and pricing tiers may carry more.
- **Details on hover,** and on focus and tap so keyboard and touch users reach them: the change
  with its comparison, the breakdown, the definition. In static output (a deck, a PDF, a
  screenshot) nothing hovers, so the key detail becomes a caption under the panel.
- The answer figure leads by position and color: first in reading order, 20px, primary text.
  Sibling figures use 16px or secondary text.
- Figures use `tabular-nums` and one format across the screen.

#### Deltas

- State the comparison in words: "vs last month", "in the last 30 days".
- **Color means good or bad, not up or down.** Latency, errors, cost and churn are better
  when they fall. A bad change gets the negative color; a good one gets positive or grey.
- Zero or undefined change is grey. When the previous value was zero, write "+4 (new)", not
  "+100%". With nothing to compare, show a grey dash.

### 5. Charts

| Question | Chart |
| --- | --- |
| How did it change over time? | Line (area only for one series) |
| Which is bigger? | Bars, sorted, horizontal when labels are long |
| What share of the whole? | One stacked bar, or a ranked list with thin bars. Pie only with five or fewer slices and one dominant |
| Are we on track for one goal? | Progress bar |
| Fewer than four data points | A figure, or bars side by side. Two points never get a line, which implies a trend |
| More than 15 categories | A table with inline bars |

- One main chart, clearly the biggest thing on the screen. Anything else showing data is
  smaller and different in kind, such as a ranked list or a short table (#116).
- One accent per chart, on what matters (this month, the tracked line). Everything else in
  neutral steps. Several hues only when series must be told apart, and one still leads (#117).
- Muted grid, small readable tick labels, first and last labels kept at every width.
- Hover shows exact values; neighbouring marks dim.
- Same bar width across related charts.

### 6. Tables and lists

- Rows 36-44 tall, one height for all rows. Headers aligned with their values.
- Numbers right-aligned in tabular figures. Text left-aligned.
- Separate rows with a hairline or a background step, not both.
- Plain values: "Unknown", real names, not internal codes.
- Inline bars live in the column they measure. Empty columns are hidden.
- Multi-select checkboxes. Selecting rows reveals a bulk-action bar with the count and the
  actions; it stays out of the way until then.
- Row actions appear on hover and focus, and always on touch.

#### Status pills

- One status mark per row. A tag and a badge saying the same thing is a duplicate.
- Pale tint with dark text of the same hue, 24 tall, 14px text.
- A saturated fill only for the one rare state that needs action. When many rows carry it,
  switch to a small dot with an ink label.
- Pills never shrink: `flex: none; white-space: nowrap`.

### 7. States

Design every list, table, chart and form in each state (#139):

- **Empty:** an icon or small illustration, one sentence on why it is empty, one action that
  fills it. No fake data.
- **Loading:** skeletons shaped like the real content. Spinners only inside buttons.
- **Error:** visibly an error, says what happened and how to fix it. Its copy does not repeat
  the button label. Errors do not apologize.
- **Partial:** some data missing. Show what exists and mark the gap.

### 8. Forms and settings

- Labels above fields, always visible. Placeholders show an example, not the label.
- Limits that remain (password rules, file size) sit next to the field, tied with
  `aria-describedby`.
- Inline validation after the field is left, not on every keystroke.
- Group settings by what the user wants to change, not by how the system stores it.
- Destructive settings live at the bottom, separated, with confirmation or undo.

### 9. Small screens

- Complex charts become lists or simpler charts. No text below 14px.
- Tabs become a select. Wide tables scroll with an edge fade, or drop low-value columns.
- The sidebar becomes a drawer behind one menu button.
- Filters wrap cleanly; grids stay even.

### 10. Dark mode

Review it on its own, not as an inversion. Check muted text contrast, chart lines and fills,
and that each ramp step stays distinct. Depth comes from surface steps, not shadows.
Set `color-scheme: dark`.

## 2. AI interfaces

Chat panels, copilots, agents and AI features have their own slop: a sparkle button, a
"Thinking..." spinner, a gradient chat bubble, an answer with no sources. Products built on AI
need these surfaces more than anyone, and they are where users decide whether to trust the
output.

The patterns below describe what the better AI-native component libraries do. They draw on
Beautiful UI (https://www.beautifului.dev) and beUI's agent components (https://beui.dev),
both MIT. No code is copied; build them in the project's own system.

### The rule underneath all of them

**Show the work, keep the human in control, never shift the layout.** Every component below
is a version of one of those three.

### Waiting and thinking

| Slop | Better |
| --- | --- |
| "Thinking..." with a spinner (#159) | Status text that names the current step, an elapsed timer, and a stop control |
| Typing dots that never resolve (#160) | A shimmer on the status line only while work runs; a clear failed state with retry |
| Cycling fake phrases ("Pondering...", "Brewing...") as decoration | Real step names from the agent: "Reading 3 files", "Searching docs" |

- **Expandable trace:** collapsed by default to one line ("Searched 4 sources, read 2 files,
  12s"), expandable into steps, reasoning, searches and code. Never dump the full trace by default.
- **Loading surface:** reserve the final size. A generated image moves from queued, through
  progressive refinement, to done in the same box.

### Answers

- **Streaming text** keeps a stable surface: no reflow of what is already on screen, the
  cursor stays at the live edge, completion actions (copy, retry, feedback) appear only when
  the answer is done.
- **Inline sources:** numbered markers in the text, a collapsible list of sources with title
  and domain. Sources open the real page. No sources shown when none were used (#162).
- **Follow-ups** are specific to the answer ("Compare gelato and soft serve margins"), never
  "Tell me more" (#164). Two or three at most.
- **Context cards** for retrieved knowledge: the chunk, its source file and type, and its size.

### Agents doing work

- **Visible plan:** a task list with a completion count ("3 of 7"), each row marked running,
  failed or done, with compact metadata (files, counts, duration). Failed rows say why and
  offer retry (#166).
- **Tool calls** as compact chips or rows ("Edited churn.ts", "Ran 4 tool calls"), expandable
  to the command and output, collapsing when complete.
- **Agent screen or activity log** for computer-use agents: what it is looking at, what it did,
  with a pause and take-over control.

### Human in the loop

- **Approval card:** the question, the options, a free-text answer, and a step count for
  multi-question flows ("1 of 3"). Skip and continue are both available.
- **Tool permission:** what the tool will do, on what, with scope choices: allow once, always
  allow for this resource, deny (#165). Show the exact command or request for risky actions.
- **Recommendation card:** the suggested action in plain words, the reasoning in one line,
  alternatives listed with their status ("needs review"), and accept or dismiss. Confidence
  as a word tied to evidence ("High: matched 12 of 12 records"), never an invented
  percentage (#163).
- **Proposed edits as a diff:** AI changes to text, code or table rows appear as a reviewable
  diff with accept and reject per change, before anything is written (#161). After applying,
  undo is one action away.
- **Selection actions:** highlight text and hand it to the model with named actions (explain,
  improve, shorten, change tone), not a single "Ask AI".

### Composer

- Auto-growing input, `@` to add sources or files, `/` for commands, a model picker when the
  user has a real choice, attachments, dictation if supported.
- Send becomes stop while generating. Enter sends, Shift+Enter adds a line, and the hint says so.
- The placeholder names a real example of what to ask.

### Conversation view

- **Reader-aware scrolling:** follow new output at the live edge, release when the reader
  scrolls up, offer "jump to latest" (#167).
- Messages grouped by sender, timestamps quiet, user and model messages told apart by
  alignment and surface, not gradients or robot avatars (#168).
- Tabs or threads for parallel conversations, with titles derived from the content.

### Data the AI touches

- **Records tables** with real relationship and recency fields ("4 days ago", "No contact"),
  tags with overflow counts ("+3"), and a footer row of aggregates (count, average).
- **Filter chips** with counts that update ("To do 2").
- **Insight cards** that state a specific finding with the number and its change, a chart
  scrubbed to the period, and one next action phrased as a question the agent can act on.

## 3. Components

### Slop component, replacement

| Slop component | Pattern | Replace with |
| --- | --- | --- |
| Three icon-topped feature cards | #16, #29 | A composition by importance: one large feature with its real UI, smaller ones as a list |
| Centered hero chosen by reflex | #8 | Keep it if it suits the product or the user prefers it; give it a real product view instead of badges. Otherwise an asymmetric split or a scene |
| Stock people in banners | #198 | The user's own photos, or an interactive or real-looking artifact: a live demo, a terminal, a status page |
| The same CTA banner every few sections | #200 | One closing call to action |
| Logo strip of famous brands | #17 | Real customers with permission, or one specific, sourced proof point, or nothing |
| Testimonial carousel | #34, #42 | One real quote, large, with name, role and company; or no section |
| Four KPI cards with icons and sparklines | #115, #140 | Figures at the head of the panels they explain, or one hairline-split strip |
| Pricing with "Most Popular" | #35, #36 | Tiers from the real model, what each next tier adds, real discounts, a custom tier for high limits |
| FAQ accordion of invented questions | #37 | Real questions, full answers, searchable when there are many |
| Gradient avatar initials circle | #9 | Account switcher: name, workspace, popover menu |
| Glowing "AI" badge | #22, #119 | The feature's name, and a view of its output |
| Floating blurred pill nav | #121 | Plain bar: name, three to five links, one action |
| Floating blobs and orbs behind sections | #12, #49 | Nothing, or one real visual where it helps |
| Fake dashboard in a tilted browser frame | #18, #19 | A coded preview of the one screen the headline promises, flat, cropped close |
| Decorative command bar | #27 | A working command palette for power users, or nothing |

### Ordinary forms and what to do instead

A study of 312 company, studio and editorial sites (taste-skill by Leonxlnx, MIT) counted how
often each form appears. A form that most sites share is not wrong; it is a default. Use it
when it is the best fit, not because every page has one. The share is the part of the
studied sites that showed it.

| Form | Share | Instead |
| --- | --- | --- |
| Footer of three to five link columns | 68% | A footer sized to the real links (`site-footer`), or a closing line that holds the name large |
| Rows of news or blog cards | 51% | A ruled list with the date on the left and titles on the right; one featured piece set apart |
| Carousel with arrows | 45% | Everything visible at once at its own ratio, or a strip that moves with the scroll |
| Logo row of customers or press | 42% | One sourced proof point, or a quote with its figure (`testimonial`), or nothing |
| Newsletter band above the footer | 35% | A closing form tied to the page's action, or nothing |
| Testimonial slider | 28% | One named quote, large (`testimonial`) |
| Three cards in a row | 26% | Each feature showing its own UI (`feature-tabs`), or a 2x2 led by the most important |
| Row of icon features | 17% | A feature card that does the feature: its real UI in place of the icon |
| Three or four big figures in a row | 14% | One figure tied to one screen or claim; numbers from the brief only |
| "Learn more" on every card | 13% | The whole card is the link; the title says where it goes |
| FAQ accordion | 13% | Keep it, with real questions and a person to ask beside them (`faq`) |
| Zigzag of text and picture rows | 11% | Steps beside one held picture that changes as the steps scroll |
| Centered closing CTA band | 11% | One closing action, left-aligned with the page (`closing-action`) |
| Eyebrow, mono tag and numbered label over headings | 9% | A two-tone heading, or one typeface at one weight (#3, #110, #114) |
| The same fade-up on every block | 8% | One entrance on the main content; motion where something changes |
| Every section opens with the same centered heading and paragraph | 7% | Vary the opening by what the section holds: a list, a figure, a picture |

### Cards: two levels, never three

From the same study. A card holds a picture, and the picture holds the product:

- **Card > panel > fragment.** The panel reads as a picture (a soft field, a photo the user
  supplied, a real material), with no border, grid or dots of its own, so the product UI sits on a
  picture, not in a frame in a frame. Never a card holding a patterned panel holding a white UI
  card, and never a card inside a card for text.
- **The fragment is the product's own subject at true size,** cut by the panel's edge: an invoice
  for an invoicing app, a diff for a code-review tool, a calendar for a booking app. Never a
  generic dashboard or chat standing in for it. Show the product whole once, big; cards show parts.
- **Real UI, legible:** live HTML, text 12px or more as drawn, 4.5:1 on its panel, real data.
- **Open repeats sit on the page.** A border or fill marks an item people act on (a plan, a
  product, a document), not every item in a list.
- **One thing moves per card group.** A linked card may lift 2-4px with its picture easing in;
  nothing else in the group moves at the same time.
- **Everything lines up:** panel edge with text edge, titles level across a row, one panel ratio
  per row, radii nested (inner = outer minus the gap).

### Interaction details that make a product feel made

Seventeen small behaviours, each invisible when present and felt when missing. Check a
production build against the list; most cost a few lines.

| Detail | What to do | Where it lives |
| --- | --- | --- |
| Button press | Scale to 0.96-0.98 while pressed, back on release | tokens.md (press) |
| Status in the button | The button itself shows saving, saved, failed, at a fixed width | `stateful-button` |
| Undo | Do reversible actions at once and offer Undo; no "Are you sure?" | `undo-toast` |
| Patient errors | Validate when the person leaves the field, not while they type | `field` |
| Magnetic snap | Dragged items snap to the nearest slot or guide when close | Build per case |
| Start fast, end slow | Ease-out for things entering or responding; never linear | motion.md |
| Forward and back | Moving forward slides content left, going back slides it right | #220 |
| Find the cursor | On canvases and big screens, a quick shake briefly enlarges the cursor (the OS feature; do not fight it) | Leave system behaviour alone |
| Magic corners | Controls at a screen edge or corner extend their hit area to the edge, so a fast throw lands | Edge-pinned toolbars, menus |
| Blurry to sharp | Images reserve their box and fade from a tiny blurred preview to sharp; nothing jumps | #157 |
| Optical alignment | Nudge shapes until they look centred: a play triangle sits right of the circle's centre | #219 |
| Balanced headline | `text-wrap: balance` on headings, `pretty` on paragraphs; no one-word last line | #218 |
| Soft shadows | Separate cards with a soft shadow or a surface step, not a hard dark border | #5 |
| Fade at the edge | A scroll area that continues fades its last item, so people know there is more | #217 |
| Group with spacing | Less space inside a group than between groups; label close to its own field | #5 |
| Split long numbers | Card numbers in fours, phone numbers and IBANs in their usual groups, as typed and shown | #215 |
| Accept any format | Inputs take any reasonable format (spaces, dashes, brackets, +country) and clean it up; never reject | #216 |

### Functional patterns worth reaching for

These earn their place because they change what the user can do or understand. Most have a
ready implementation in `components/` (see `components/INDEX.md`).

- **Bulk-action bar:** appears when rows are selected, shows the count and the actions,
  disappears when the selection clears.
- **Undo toast:** for destructive or reversible actions, a toast with an undo button and a
  visible countdown that pauses on hover. Better than a confirmation modal for most deletes.
- **Optimistic UI:** toggles, deletes and quick edits show the result immediately and roll
  back with a message if the server fails.
- **Stateful buttons:** idle, loading, success and error in the same footprint, without the
  layout jumping.
- **Copy feedback:** the copy button changes to a check and "Copied" for about two seconds.
- **Origin-aware popovers:** menus and popovers grow from their trigger and flip when there
  is no room. Modals stay centered.
- **Command palette:** for products used many times a day. Opens without animation.
- **Inline validation:** errors next to the field, focus moves to the first error on submit.
- **Skeletons:** shaped like the real content, only while loading.
- **Empty state with one action:** says why it is empty and how to fill it.
- **Side sheet:** for detail views that should not lose the list behind them.
- **Drag to confirm:** only for high-stakes, irreversible actions, with a keyboard alternative.
- **Live data with a pause:** a live chart or feed has a pause control and a clear "live" state
  that is actually live.
- **Inputs with a stable error row:** space for the error message is reserved, so the form does
  not jump. A field is flagged only after the user leaves it and clears the moment it is fixed.
- **Password fields:** reveal toggle and a strength meter weighted by length, not by symbol rules.
- **OTP input:** one slot per digit, paste fills all slots, SMS autofill on mobile.
- **Toast stack:** newest on top, stacked when idle, spread on hover or focus, swipe to dismiss,
  status that morphs in place (sending, sent, failed).
- **Exiting overlays:** a dialog or menu animating out is made `inert` so it stops catching
  clicks meant for the page underneath.
- **Sortable lists:** drag handle, keyboard reordering, position announced to screen readers,
  undo after a drop.
- **Virtualized tables:** thousands of rows stay smooth; sticky header, sortable columns, column
  resize, minimal motion.

### Domain blocks worth getting right

Patterns from fintech and Web3 products, where generic components fail most visibly.

- **Wallet or balance card:** account switcher, balance with a privacy toggle that masks digits,
  change with its period, copy-address with "Copied" feedback, primary actions named for what
  they do (Send, Receive, Swap).
- **Swap or transfer:** source and destination selectors (chain and token), the quote with rate,
  fees, slippage and estimated time, a flip control, and a review step before signing.
- **Order book and price charts:** bids and asks in tabular figures, spread shown, depth bars in
  the same column they measure, last price line, crosshair readout. Red and green carry a
  second cue (sign, arrow, position) for color-blind users.
- **Prediction or market cards:** outcome, probability as a number, volume and close date; buy
  and sell modes in a ticket with the cost and the payout before confirming.
- **Availability and scheduling:** per-day toggles, time ranges that add and remove, copy hours
  to other days, time zone always visible.
- **File upload:** a queue with per-file progress, retry and removal; accepted types and size
  limit stated before the user picks a file.

### Logos and marks

- The product name set in the main typeface, plus a simple mark in one solid color.
- A slop logo (gradient tile, sparkle, glossy orb, emoji) gets redrawn flat: the wordmark
  alone, or a simple glyph from the product's idea.
- Never rename the product, even when the name contains "AI".

## 4. Effects watchlist

Component libraries ship these, and models add them because they look impressive in a demo.
On most products they are #123. Each is acceptable only when the condition on the right is
true, and even then once per page.

| Effect | Acceptable when |
| --- | --- |
| Meteor showers, starfields, warp speed | The product is about space, astronomy or night sky |
| Sparkle particles | Celebrating a rare, real milestone the user achieved |
| Confetti or party poppers | A rare first-time success (first payment received, first deploy) |
| Rainbow or travelling neon borders | Almost never. A brand whose identity is literally that |
| Glitch text | The product is about glitches, security incidents or retro computing |
| Matrix-style glyph rain | Never as decoration. Glyph art made from the product's own material can work as the one moment |
| Magnetic buttons, cursor followers | A creative portfolio where the cursor is part of the work |
| Hover spotlight on cards | Never on a grid of cards. Possibly on one featured object |
| Morphing blobs and orbs | Never as decoration (#12, #49) |
| 3D tilt on hover | A single physical product shot, not cards |
| Liquid or gooey menus and toggles | A playful brand that commits to it everywhere, not one widget |
| Text scramble or typewriter reveals | One headline, once, with reduced-motion fallback |
| Particle dissolve on delete | Never on a frequent action |
| Metallic, chrome or shimmering buttons | A brand whose material is metal or jewellery |
| Shader, mesh-gradient or grain backgrounds | The product is about graphics, shaders or generative art (#152) |
| Gooey or liquid popovers | A playful brand committed to it everywhere |
| Chromatic sweep, scramble or shimmer text on headlines | Once, on one headline, with a reduced-motion fallback |
| Cursor spotlight or glitch 404 pages | The brand's voice is genuinely that playful |
| Iris or bloom menus | A creative tool where the menu is part of the play |
| Cylinder or 3D carousels | Browsing physical objects (books, records) where depth means something |

Rule of thumb: if the effect would look the same on a competitor's site, it is decoration.

AI-flavoured effects belong here too: a breathing voice orb on a product with no voice, sparkle particles on every AI action, a rainbow border on the composer, a glowing "AI" badge. A voice orb is fine on a voice product; it still pauses off screen and respects reduced motion.

## 5. Decks

A deck is read from across a room and decided on. Its slop: topic-label titles, the same
eyebrow-plus-cards layout on every slide (#100), dead space, and a final ask with nothing to
decide on.

- **A company template wins.** Use its master layouts, fonts and sizes; apply this section only
  to what you put on the slides.
- **Each title states the takeaway,** not the topic: "Bookings doubled after we dropped the
  deposit", not "Bookings".
- **One message per slide.** The title is that message; everything else on the slide proves it.
- **Charts carry their so-what:** an annotation on the bar or point that matters, the change
  computed from the given numbers.
- **The Moment on a deck** is one slide at full volume, usually the opening statement or the
  decision. Two at most.
- **Type for the room.** Three sizes scaled to a 1280 x 720 slide, such as 44, 28 and 20px
  (titles, body, captions). Nothing below 18px. Details are visible; nothing hides behind hover.
- **Fill the frame on purpose.** One large thing per slide (a number, a chart, a statement);
  no slide where the content sits in one corner of an empty frame.
- **A layout per slide job:** statement, data, comparison, timeline, decision. Neighbouring
  slides do not share a layout.
- **The decision slide argues the case.** It names what is asked, links it to the facts on the
  earlier slides (the growth, the plan, the risk), and names what it costs and what happens
  without it. When the brief does not give the cost, state the gap in the report; do not
  invent it. A bare ask with no reasons is the most common way a deck fails.
- **A problem shown needs a response.** If a slide shows a risk (churn rising, a missed
  target), a later slide says what will be done about it, or names it as open.
- **Every slide earns its place.** No slide that repeats an earlier one; merge or cut it.
- **On a phone,** slides reflow into a vertical scroll of readable sections, not a tiny 16:9
  stage in the middle of the screen.
- **Missing facts reshape the slide,** they do not become placeholder boxes on it. A deck must
  be presentable as delivered.
- Speaker notes and slide copy follow slop-free-writing, if installed.

## 6. Wireframes

Low fidelity on purpose: greyscale, one typeface, boxes for images, real labels and real
data, every state listed beside the screen rather than designed. No direction lines beyond
Product, no tokens, no motion. The tells that still matter: invented data (#130), stock
section order (#137), everything in threes (#4).

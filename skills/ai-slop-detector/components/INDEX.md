# Component index

Built from the headers in `html/` by `scripts/build-components.mjs`. Do not edit by hand.

Find the component by its name or an alias, check the "Never for" column, then open its
file. The header of each file holds what it is for, the content it needs, when never to use
it, its states and its accessibility notes. The React file is `react/<Name>.tsx`; the HTML
file is `html/<name>.html` and needs `tokens.css` (or the project's tokens) loaded. Use
the React file in a React project and the HTML file anywhere else. Open `gallery.html` in a
browser to see every component working.

## Inputs and feedback

| Name | Also called | Use for | Never for |
| --- | --- | --- | --- |
| `bulk-action-bar` | multi-select, batch actions, selection toolbar, bulk edit | Lists and tables where people act on many rows at once: assign, export, archive, change status. | Lists where one row at a time is the only real use, or more than four actions (group the rest in a menu). |
| `copy-field` | copy to clipboard, api key field, install command, copy snippet | A value people paste elsewhere: an install command, an API key, an invite link, a wallet address. | Long code blocks (use the project's code block with its own copy action) or values nobody pastes. |
| `empty-state` | zero state, no results, blank slate, first run | A list, table or panel with nothing in it yet, or a search or filter that matched nothing. | Errors (say what failed and how to retry) or loading (use a skeleton). |
| `field` | text input, form field, validated input, email field | Any form input. Validates when the person leaves the field, then re-checks as they fix it, so nobody is scolded mid-typing. | Search boxes (no validation) or a placeholder standing in for the label. |
| `otp-input` | 2fa code, mfa, one-time code, verification code, 2fa code, pin input, otp | Sign-in and verification codes sent by email, SMS or an authenticator app. | Passwords, or codes longer than 8 characters (use one plain field). |
| `skeleton` | shimmer, placeholder loader, loading placeholder, shimmer, content loader, loading state | A list, table, card or panel whose layout is known while its data loads, so the real content lands in the same place with no jump. | Loads under 300ms (show nothing), actions in progress (use the stateful button), or unknown layouts (use a short status line). |
| `stateful-button` | loading button, spinner button, save button, submit button, loading button, async button | Any action that waits on the network: save, send, pay, publish. The button shows pending, done and failed in place, at a fixed width. | Instant local actions (toggling a view), or navigation. Never fake a delay to show the states. |
| `undo-toast` | undo, snackbar, toast with undo, archived toast | Confirming a reversible action (archive, move, delete to trash) and offering Undo, instead of an "Are you sure?" dialog. | Irreversible actions (use a confirm step), errors that need action (show them inline), or marketing messages. |

## Data

| Name | Also called | Use for | Never for |
| --- | --- | --- | --- |
| `annotated-chart` | comparison chart, revenue chart, line chart, trend chart, time series, chart with annotation | One measure over time where the story is a change: the main chart of a panel, labelled at its end and marked where something happened. | Two points (show the two numbers and the change), more than four series, or a sparkline inside every KPI tile. |
| `data-table` | table, grid, list view, records table, sortable table | Records people scan, compare, sort and act on: invoices, orders, users, deployments. | Fewer than four rows of two fields (use a list), or a layout grid of cards. |
| `kpi-strip` | sparkline card, metrics row, kpi tile, stat card, metric card, kpi card, number tile, stats row | The few figures a screen exists to report, at the head of the panel they explain. One number and one short label per tile; the change, period and definition sit in a detail on hover, focus or tap. | Decoration on a landing page, figures nobody acts on, or a sparkline and sentence crammed into each tile. In static output (decks, PDFs) put the detail in a caption under the strip. |
| `status-pill` | status badge, status, state tag | The state of a row or object (paid, overdue, failed, running), read at a glance in tables and headers. | Decoration ("New", "AI", "Beta" sprinkled everywhere), counts, or anything clickable (use a button or filter chip). |
| `uptime-strip` | uptime, status page, 90-day history, status bars, availability history, incident history, sla bar | Daily availability over a period on a status page or service screen, with the summary figure computed from the same bars so the numbers agree. | A marketing claim with no monitoring behind it, or a decoration on a landing page. |

## AI interfaces

| Name | Also called | Use for | Never for |
| --- | --- | --- | --- |
| `agent-steps` | spinner, thinking spinner, loading indicator for ai, thinking indicator, agent progress, tool calls, task progress, reasoning steps, run log | An agent or long AI task at work: each step it takes, what it touched, how long it took, with a way to stop it. Replaces a bare "Thinking...". | A one-second reply (show nothing, then the answer), or invented steps that do not match what the system does. |
| `approval-card` | confirm payment, charge confirmation, confirm before sending, human in the loop, permission request, confirm action, agent approval, tool permission | An agent about to do something with consequences (send, pay, delete, publish, spend) asks first, showing exactly what will happen, to whom, and whether it can be undone. | Read-only steps (do them), or a vague "Allow the assistant to continue?" with no detail. |
| `cited-answer` | ai answer, answer with sources, citations, rag answer, grounded response | An AI answer that draws on documents, pages or records. Each claim carries a numbered source the person can check without leaving the answer. | Answers with no retrieval behind them (do not invent sources), or a source list tacked on with no link to the claims. |
| `composer` | chat box, prompt box, chat input, message input, ask bar | The input of a chat or agent: grows with the text, takes attachments, sends on Enter, and turns into Stop while a reply streams. | A search field (use search), or a hero decoration on a landing page that does nothing. |
| `diff-review` | code diff, suggested edit, ai edit review, track changes, accept reject | An AI or teammate proposes changes to code, a document or settings, and the person accepts or rejects each change before it lands. | Applying edits silently and showing a summary afterwards, or a "Changes made!" message with no diff. |

## Page sections

| Name | Also called | Use for | Never for |
| --- | --- | --- | --- |
| `closing-action` | cta, call to action, final cta, cta banner, sign up section | The one closing call to action at the end of a page: the outcome in one line, the action, and the fact that removes the last doubt. | Repeating the same banner every few sections, fake urgency ("Only 3 spots left"), or a giant gradient band. |
| `faq` | questions, frequently asked questions, accordion, help section | The real questions buyers ask before they commit (what is free, what it costs, who holds the money, what happens to my data), answered in full, with a person to ask beside them. | Invented questions that restate features ("Is it easy to use?"), or answers that say "Contact us" without answering. |
| `feature-tabs` | features section, how it works, product tour, feature switcher | Showing three to five features on a landing page where each one has real UI to show. The list names the feature; the panel shows it working. Replaces three icon cards in a row. | Features with nothing to show (write them as a plain list), or auto-rotating tabs that move while someone reads. |
| `pricing` | pricing table, plans, tiers, price cards, billing toggle | The real pricing model on a page: as many tiers as the model has, what each next tier adds, a billing toggle whose saving is computed from the prices, and a route for buyers above the top tier. | Forcing three tiers, a popularity badge with no usage data behind it, crossed-out prices that never existed, or "Contact us" as the only price. |
| `product-hero` | hero, hero section, above the fold, landing hero, header section | The first screen of a landing page: what the product does, for whom, one action, and the product itself in view. Centered or split, as the direction or the user prefers. | A badge pile, a tilted fake dashboard, stock people the user did not supply, or two equal buttons competing. |
| `site-footer` | footer columns, footer, page footer, bottom nav | The end of a site, sized to the links that really exist: the name, a handful of links, legal, and a way to reach a person. | Four columns of invented links, a newsletter field nobody asked for, or social icons for accounts that do not exist. |
| `symbiote-toggle` (opt-in only) | crazy theme toggle, creative dark mode switch, animated theme switch, venom toggle, out of the box dark mode | ONLY when the user asks for a playful, wild or out-of-the-box dark and light switch on a casual site (portfolio, personal site, playful brand). Black tendrils spread from the button across the page as it turns dark, and pull back to light. Never offer it by default. | Any default theme toggle, product apps, dashboards, admin tools, docs, finance, health or government sites, or any request that did not ask for something wild. Use a plain sun and moon toggle there. |
| `testimonial` | testimonials carousel, customer quote, review, case study quote | One real customer quote, large, with the person's name, role and company, and the result they got tied to the product. | Invented quotes, a carousel of six anonymous five-star cards, or a generated face. |

## Not in the library, and why

Requests for these are common. They are left out on purpose: each is an ordinary default
(see "Ordinary forms" in `references/components.md`). Offer the alternative first; build
the requested form only if the user still wants it, with real content.

| Request | Instead |
| --- | --- |
| Logo row of customers or press | One named quote with its result (`testimonial`), or one sourced proof point. Real, approved logos only if the user insists |
| Carousel or slider of testimonials or cards | `testimonial` for one quote; for cards, show them all at once |
| Stat card with a sparkline and a sentence | `kpi-strip` (one number, one label, detail on hover) and one `annotated-chart` for the trend |
| Two-point comparison chart | Two numbers and the change: `kpi-strip` with the change in the detail |
| Three icon cards in a row | `feature-tabs`, each feature showing its own UI |
| Centered CTA band repeated down the page | One `closing-action` |
| Newsletter band above the footer | Nothing, unless the brief asks; then one plain field in `site-footer` |
| A "Most popular" badge | Only with real usage data, in `pricing` |
| Bare "Thinking..." spinner | `agent-steps`, or nothing for a reply under a second |

Not yet in the library: app shell and sidebar navigation, dialog and confirm, select and
combobox, command palette, filter bar with date range, message thread. Build these from the
rules in `references/components.md`.

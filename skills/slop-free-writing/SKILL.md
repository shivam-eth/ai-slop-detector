---
name: slop-free-writing
description: >-
  Write and edit prose documents meant for an audience so they do not read as
  AI-generated, and keep the author's voice. Use it whenever you write or edit
  a post, article, newsletter, LinkedIn or X post, cover letter, email, README,
  PRD, one-pager, status update, user story, proposal, spec, release note or
  the copy on slides, and when someone asks whether a draft sounds like AI,
  to make it sound more human, or to flag AI patterns. It writes from real
  facts only, edits with the minimum change that keeps the writer's voice, and
  reports patterns by number with the quoted line. Not for chat answers,
  summaries or explanations. For websites, UI and other visual work, use
  ai-slop-detector if installed.
license: MIT
metadata:
  version: 4.0.0
  author: DefiTanjiro
---

# Slop-free writing

Generated prose has tells: "It's not just X, it's Y", "Here's the thing", a colon reveal, <!-- scan:ignore -->
three neat bullets, a paragraph that could sit in anyone's post. Each is small. Together they
tell the reader nobody decided what to say. The fix is never a list of banned words alone: it
is a real point, real facts, and the writer's own voice.

## Modes

| Mode | When | What you deliver |
| --- | --- | --- |
| Write | Drafting something new | The text, written from the facts you were given |
| Edit | The user pastes their own draft (the default for a pasted draft) | The edited draft and a short "What changed" |
| Detect | "Does this sound like AI?", "just flag it" | Each pattern with its number, the quoted line and a short fix. No rewrite, no score, no guess about who wrote it |

When this runs as one step inside a larger task (a PR description, a commit message, a release
note), output only the final text.

## Write

1. **Direction, in four lines.** *Reader:* who reads it and what they already know. *Job:* the
   one thing they should know, decide or do after. *Proof:* the real facts, numbers and examples
   you have; nothing outside this list is stated as fact. *Voice:* two or three words for the
   register, matched to the author and the channel.
2. **Argument.** One claim per paragraph or section, each with its proof. Cut anything with no
   claim. Open with the point. Connecting the facts you were given into a case is reasoning,
   not invention: do it. Answer the reader's obvious questions wherever the facts allow.
3. **Draft**, following the format rules in `references/formats.md`.
4. **Check** against `references/patterns.md` and run the scanner (below).

## Edit

Before touching it, find the core point (if you cannot, ask what the reader should think, feel
or do) and note what makes it sound like this writer: vocabulary, cadence, bluntness, humor,
uncertainty, asides. With an earlier sample of their writing, match its sentence lengths and
openings.

- **Minimum effective edit.** Fix tells, errors, repetition and tangles. Leave strong human
  sentences alone; do not tidy every paragraph into the same shape.
- **Portability test.** A sentence that could move unchanged into someone else's post is filler.
  Cut it or tie it to this subject.
- **Show, don't label.** Remove lines that tell the reader something is important or surprising.
- **Protect the specific.** "Cut review time from 30 minutes to 8" never becomes "improved
  productivity".
- **Verbs do the work.** "Made a decision" becomes "decided"; "serves as" becomes "is". <!-- scan:ignore -->
- **Keep the edge.** Opinions, blunt words, real uncertainty and asides stay when they are the
  writer's.
- **Register decides personality.** Posts and essays can carry stance. Technical, legal and
  reference text stays plain; that is the human voice there.

Then ask two questions of the edit: what still reads as generated, and does it state any fact
that was not in the source? Fix both before delivering.

## Rules

- **Never add facts.** No new numbers, names, dates, quotes, sources or claims. A vague claim
  becomes specific only with a specific the user gave you. Do compute what the given facts
  imply (a growth rate, a total). In a working draft (PRD, spec, plan), a missing fact becomes
  `[TBD: what is needed]`; keep writing and list every TBD at the end. In a piece about to be
  sent or published, write the plain version that stands without it and tell the user what is
  missing.
- **No invented experience.** First person only when it is true.
- **Em dashes:** none in short copy, one or two in long prose when they beat a comma.
- **Quotes:** typographic in published prose, straight in code and plain-text files.
- **Clusters, not single hits.** One "however", one dash, one short sentence for emphasis is not
  a tell. Preserve what marks a real writer: hard-to-invent detail, mixed feelings, dated
  references, self-corrections, uneven rhythm.

## Core tells

The full list, with fixes, is in `references/patterns.md`.

- Inversions and negative listing: "It's not just X, it's Y", "Not a tool. A philosophy." (#51-55, #176) <!-- scan:ignore -->
- Setups: colon reveals, "What most people miss", rhetorical questions answered at once (#62, #172, #173) <!-- scan:ignore -->
- Openers and signposts: "In today's landscape", "Here's the thing", "Let's dive in" (#63-70, #183) <!-- scan:ignore -->
- Hype and model words: seamless, unlock, elevate, delve, pivotal, leverage (#71, #72) <!-- scan:ignore -->
- Puffery and commentary: "marks a pivotal moment", "this matters more than it sounds" (#174, #175) <!-- scan:ignore -->
- Grammar habits: "serves as" for "is", false agency, -ing tails, synonym cycling (#77, #169, #170, #186) <!-- scan:ignore -->
- Unsourced authority: "studies show", "experts say", precise stats with no source (#78-80) <!-- scan:ignore -->
- Rhythm: triplets, stacked fragments, every paragraph the same length (#56-58, #89)
- Endings: mini-conclusions, a recap of the intro, an aphorism, "the future looks bright" (#82-84, #177, #190) <!-- scan:ignore -->
- Chatbot leftovers: "Great question!", "I hope this helps", "Let's think step by step" (#178, #180, #181) <!-- scan:ignore -->

## Scanner

Run `node scripts/scan.mjs <file or folder>` from this skill's folder. It flags phrase tells
with their numbers, dense formal transitions, and the shape of generated prose: metronomic
sentence rhythm and paragraphs that all come out the same size. It reads .md, .mdx and .txt;
extract a .docx with `pandoc -t markdown`, a .pptx with python-pptx, and the visible text of
an HTML page first. Hits are
candidates; read each in context. Exit code 1 means a medium or high hit, not a crash.

## Report

Detect:

```
| # | Pattern | Line | Fix |
| --- | --- | --- | --- |
| 172 | Colon reveal | "The best part: it learns." | "It learns from each run." |
```

Edit: the full edited draft, then "What changed" in three to six short lines.

## Files

| File | Read it when |
| --- | --- |
| `references/patterns.md` | Every check. Tells grouped by kind, with severity and fix |
| `references/formats.md` | Writing a specific format: posts, cover letters, emails, README, PRD, one-pager, status update, user story, slide copy |
| `scripts/scan.mjs` | Scanning Markdown or text files |

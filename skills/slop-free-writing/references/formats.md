# Formats

<!-- scan:ignore-file: this file quotes tells as examples -->

Rules for the formats people ask for most. The general rules in SKILL.md apply to all of them;
these add what each format gets wrong most often.

## 1. Any long-form piece

Applies to posts, articles, newsletters, cover letters and READMEs.

1. **Open with the point.** No scene-setting (#69, #70), no "Here's the thing" (#63).
2. **One claim per paragraph,** with its evidence. Cut paragraphs that repeat (#76).
3. **State things directly.** No "not X, but Y" inversions (#51-#55).
4. **Plain words** (#71, #72). "Use", not "leverage". "Help", not "empower".
5. **Vary rhythm** (#57-#59). A short sentence after two long ones. Paragraphs of different
   lengths.
6. **No triplets by reflex** (#56). Two items or four are fine when that is what exists.
7. **Punctuation:** periods and commas. Em dashes rarely (#73). Few colons as headings (#74).
8. **Bold sparingly** (#75): only what a scanning reader must not miss.
9. **End on a next step or a decision,** not a summary of the opening (#83) or an
   inspirational line (#84).

## 2. LinkedIn and X posts

- First line says what happened or what you made, plainly. No contrarian bait (#88), no
  "I used to think" (#87) unless true.
- Short paragraphs are fine; one-line dramatic fragments in a row are not (#89).
- Credit people and sources by name.
- Two or three relevant hashtags at most.
- On X, one idea per post. A thread only when each post stands on its own.

## 3. Cover letters

- Specific to the company and role: name something real about them.
- Who you are, why you fit this role, what you did that others cannot claim, each with a
  concrete result the candidate actually achieved.
- No "I am excited to apply", no "passionate", no "dynamic team".
- Compact bullets beat paragraphs when the reader is screening many applications.

## 4. Emails

- The ask or the news in the first line. Context after.
- One email, one request. A second request gets its own email or a numbered line.
- Subject lines say what the email is: "Invoice LL-0142 due 5 Nov", not "Quick question".
- No "I hope this email finds you well", no "Please do not hesitate to reach out".

## 5. READMEs

- First line: what it is and who it is for. Then how to install, then how to use, with a real
  example.
- Show commands and output, not adjectives about the project.
- No badges wall, no emoji headings, no "Features" list of things every project claims.
- Describe the project as it is now; history goes in the changelog (#188).

## 6. Product documents

PRDs, proposals, specs, release notes and status updates have their own slop.

| Tell | Instead |
| --- | --- |
| "Seamless experience", "robust platform", "scalable solution" | The mechanism: "loads in under 1s on 4G", "handles 2,000 req/s per node" (real numbers only) |
| Goals with no metric: "improve engagement" | A metric, a baseline and a target: "weekly active editors from 340 to 500 by Q2" |
| Every section has exactly three bullets | As many as the content has |
| Invented market sizes, adoption figures, competitor data | Sourced figures with the source named, or a stated assumption marked as such |
| "Users want X" with no evidence | Who said it, how many, where: "6 of 9 interviewed admins" |
| Risks section of generic risks ("timeline", "scope creep") | The specific risks of this project, each with an owner and a mitigation |
| Feature lists with no user or job | User story or job: who, what they do, what changes for them |
| Release notes that celebrate: "We're thrilled to unveil..." | What changed, who it affects, what to do: "Exports now include tax IDs. Re-run last month's export if you filed with it" |
| Executive summary that repeats the document | The decision needed, the recommendation, the cost of not deciding |
| Uniform tables of "Pros / Cons" balanced 3 and 3 (#81) | The real trade-off, lopsided if it is |

## 6b. Skeletons for product documents

Generic documents start with a generic outline. Use the one that fits, and cut any section
that has nothing real in it.

**PRD.** Problem, with the evidence that it exists. Who has it. Goals, each with a metric,
baseline and target. Non-goals. Requirements, each with acceptance criteria. Risks, each with
an owner and a mitigation. Open questions. Decision log.

**One-pager.** The decision needed. The recommendation. What it costs. What happens if we
wait. The evidence, in three to five lines.

**Status update.** What changed since last time. What is at risk, and what would fix it. What
you need from the reader, with a date.

**User story or ticket.** As [a specific user], I want [the action], so that [the outcome].
Acceptance criteria as checkable statements. Out of scope. Links to the design and data.

**Slide copy.** Each title states the takeaway ("Bookings doubled after we dropped the
deposit"), not the topic ("Bookings"). One message per slide. The last slide names the decision, its cost and
the cost of not deciding. Speaker notes say what the slide cannot.

## 7. Shape of prose

Beyond single phrases, generated text has a shape. The scanner measures two of these.

- **Burstiness:** human sentence length varies a lot; generated text is metronomic. Mix a
  four-word sentence with a thirty-word one.
- **Paragraph uniformity:** generated paragraphs come out the same size (#57). Let length follow
  the point.
- **Repetition:** the same three-word phrases recur. Rephrase or cut the repeats.

## 8. Micro-typography

- `…` not `...`; curly quotes in prose, straight quotes in code.
- Non-breaking spaces in `10 MB`, `⌘ K` and brand names that must not wrap.
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs.
- Tabular figures wherever numbers are compared.

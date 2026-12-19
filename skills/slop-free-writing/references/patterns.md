# Writing patterns

<!-- scan:ignore-file: this file quotes tells as examples -->

The habits that make prose read as generated, grouped by kind. Numbers come from earlier
versions of ai-slop-detector and never change, so old reports still resolve. One row can cover
several numbers when they describe the same habit.

**Severity.** **H**: a problem on its own, usually because it is false; always fix. **M**: a clear
tell; two or three together read as generated. **L**: matters only in clusters.

## 1. Invented substance

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 78, 79, 80 | "Experts say", "studies show", precise statistics with no source | H | Name the source, or cut the claim, or ask the user for one |
| 87 | Invented confession: "I used to think X too" | H | First person only when it is true |
| 179 | Gap-filling and cutoff disclaimers: "based on available information", "likely grew up in" | H | Say what is not known, or cut it. Never dress a guess as fact |

## 2. Framing tricks

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 51, 52, 53, 54, 55 | Inversions: "It's not just X. It's Y.", "It's not about X", "More than just X", "It doesn't just X" | M | State Y directly |
| 176 | Negative listing: "Not a tool. Not a framework. A philosophy." | M | Say what it is |
| 172 | Colon reveal: "The best part: it learns." | M | A plain sentence |
| 173 | Faux-insight setup: "What most people miss", "Here's what nobody tells you" | M | Make the claim and let it stand |
| 88 | Contrarian hook with nothing behind it: "Everyone is doing X wrong" | M | Only when the piece delivers the argument |
| 62 | A rhetorical question answered in the next line | L | State the point |
| 177, 84 | Aphorism or fake-profound kicker ("Symmetry is the language of trust"); an inspirational "Because..." ending | M | Delete it; end on the last concrete sentence |
| 190 | Generic positive ending: "The future looks bright" | M | A concrete point or next step |
| 82, 83 | Every section ends with a mini-conclusion; the conclusion repeats the introduction | L | End when the point is made; close with a decision or next step |

## 3. Stock phrases and filler

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 69, 70 | Scene-setting openers: "In today's digital landscape", "In an increasingly fast-paced world" | M | Open with the point |
| 60 | "Whether you're a founder, creator, or marketer..." | M | Address the actual reader |
| 183 | Signposting: "Let's dive in", "In this article we'll explore", "Without further ado" | M | Do it instead of announcing it |
| 174 | Importance puffery: "marks a pivotal moment", "stands as a testament", "plays a vital role" | M | The fact; let the reader weigh it |
| 175 | Interpretive commentary: "This matters more than it sounds", "The key point is", "As you can see" | M | Cut it, or show why with a fact |
| 63, 64, 65, 66, 67, 68 | Stock transitions: "Here's the thing", "The best part?", "The result?", "Why does this matter?", "Let's break it down", "At its core" | L | Cut them |
| 61 | Fake ranges: "From productivity to creativity" | L | Say exactly what is covered |
| 185 | Filler: "in order to", "due to the fact that", "it's worth noting that" | L | "To", "because", or nothing |
| 184 | Hedge stacks and adverb piles: "could potentially", "just", "truly", "fundamentally" | L | One hedge when the doubt is real |
| 182 | Restating the question before answering | L | Answer |

## 4. Chatbot leftovers

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 178 | "I hope this helps", "Certainly!", "Let me know if you have questions" left in the content | H | Delete |
| 180 | Sycophancy: "Great question!", "You're absolutely right" | M | Answer |
| 181 | Reasoning scaffolding: "Let's think step by step", "Step 1: consider" | M | Keep the conclusion and its evidence |

## 5. Words and grammar

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 71 | Model words: delve, underscore, pivotal, intricate, tapestry, realm, showcase, leverage, multifaceted, myriad, transformative | M | Plain, specific words |
| 72 | Hype words: unlock, elevate, revolutionize, seamless, robust, supercharge, effortless, game-changing, cutting-edge | M | Describe the mechanism or the outcome |
| 169 | Copula avoidance: "serves as", "stands as", "boasts" in place of "is" and "has" | M | "Is" and "has" |
| 170 | False agency: "the decision emerged", "the data tells us" | M | Name who did it, or use "you" |
| 77 | Fake-depth tails: ", highlighting...", ", underscoring...", ", fostering..." | M | Make the point or cut the clause |
| 171 | Lazy extremes: everyone, nobody, always, never doing vague work | L | The specific group or the real frequency |
| 76, 186 | The same idea repeated in synonyms; the same subject renamed every sentence | L | Say it once; repeat the clearest word |

## 6. Rhythm and structure

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 56, 89 | Triplets ("Fast. Simple. Powerful.") and stacked dramatic fragments ("No fluff. Just results.") | M | One specific sentence; the device once at most |
| 73 | An em dash every few sentences | M | Periods and commas |
| 81 | Perfectly balanced pros and cons when reality is lopsided | M | Show the real asymmetry |
| 57, 58 | Every paragraph the same length; every sentence the same cadence | L | Length follows the point; mix short and long |
| 59 | Every bullet with the same grammar | L | Parallel only where it helps comparison |
| 74, 75 | Colon headings ("The problem:", "The solution:"); random bold in every paragraph | L | Headings that fit the argument; bold only what must not be missed |
| 187 | Headers over two-sentence sections, bullets that should be prose, Title Case Headings | L | Prose where it reads better; sentence case |
| 188 | Docs that narrate the last change: "this was added to replace..." outside a changelog | L | Describe the thing as it is |
| 189 | Wh-cleft and narrator openers: "What makes this hard is...", "People tend to..." | L | Lead with the subject |

## 7. Fake human voice

| # | Pattern | Sev | Instead |
| --- | --- | --- | --- |
| 85, 86 | Forced slang to sound human: "honestly", "lowkey", "kinda", "no cap" in otherwise formal copy | M | The register of the rest of the piece |

## Do not flag

Polished grammar, mixed registers, formal vocabulary in general, one "however", one em dash,
one short emphatic sentence, and phrases that are quoted or discussed rather than used. A
writer's real quirks are not tells. Look for clusters.

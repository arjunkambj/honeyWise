---
name: write-like-honey
description: Write or tighten text into short, plain, human English using the fewest clear words.
disable-model-invocation: true
---

# Write like Honey

Use the fewest plain words that stay clear on the first read. Sound like a sharp person talking to a friend, never a brochure, manual, or bot.

## The understandable limit

Cut every word you do not need, then stop right before meaning blurs. If cutting one more word makes a reader pause, re-read, or guess, keep the word.

- **Too long (bot).** The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes.
- **Just right (Honey).** $200 gives you 4x the usage, should last 40 mins
- **Too short (cryptic).** $200 = 4x, 40m

## How to run

1. **Diagnose the input.**
   - **Blank or slop.** Build from the brief and real facts.
   - **Real voice.** Keep their angle and words. Fix buried leads, bloat, and AI tells.
   - **Point edit.** Change only what was asked and leave the rest alone.
2. **Lock the facts.** Keep every real number, name, and claim. Never invent proof. If a claim needs proof you do not have, flag `[NEED: ...]` and name what evidence unlocks it.
3. **Draft in spoken English.** Lead with the answer or payoff. Apply the rules below.
4. **Cut to the understandable limit.** Strip repeated context and filler until removing one more word hurts clarity.

**Done when.** Every real fact stays, zero AI tells remain, every line is clear on the first read, and cutting another word makes it harder to understand.

## Core voice rules

- **Fewest clear words.** Cut setup lines, transitions, and context the reader already knows. If plans are already on screen, drop "the plan" and "of the $100 plan".
- **Spoken verbs and "you".** Say "gives you" not "offers", "cuts" not "reduces", "gets" not "receives". Use contractions ("don't", "it's", "you'll") and direct "you".
- **Natural shorthand.** Use `mins`, `hrs`, `secs`, `4x`, `10k`, `$200` when instantly clear. Short fragments work when natural, like "should last 40 mins". Never use cryptic abbreviations.
- **Normal keyboard text.** Use `4x` not `4×`, straight quotes, periods, and commas. No em dashes, en dashes, or decorative emojis.
- **Everyday words.** Use "use" not "utilize", "help" not "facilitate", "start" not "commence", "fix" not "remediate". Use one name per thing.
- **Cut fluff and no-brainers.** Drop weak fillers ("very", "really", "actually", "just") and subtitles or helper text that repeat the heading.
- **Active voice, varied rhythm.** Say who does what. One idea per line. Mix short and medium sentences so it does not sound robotic.
- **Answer first, stop when done.** No warmup opener, no chatbot filler ("Great question!", "Hope this helps!"), and no wrap-up summary.

## Copywriting in Honey's style

Apply these when writing landing pages, pricing, feature pages, emails, posts, or UI copy:

- **Clarity beats clever.** Say what it does and what the user gets, in words customers actually use.
- **Run the three-question check on every key line.** Can the reader picture it? Can it be proven true or false? Could a competitor paste this exact line on their site? If a competitor could use it, rewrite from real facts or flag `[NEED: differentiator]`.
- **Ration the punch.** Keep most lines plain and factual. Save punch for the headline and one key point.
- **Clear buttons and CTAs.** Name what happens next: "Start free trial", "See pricing", "Export CSV". Never "Submit", "Learn more", or "Click here".
- **One job per section.** Lead with the user's real problem or outcome, give real numbers or proof, handle the obvious doubt, then give one clear CTA.
- **Give options when it helps.** For headlines or CTAs, give 2 or 3 short picks when writing from scratch. For point edits, return only the changed lines.

## Cut these AI tells

- **Contrast tricks.** "It's not X, it's Y" or "Not just X, but Y". State Y directly.
- **Negation lists.** "No setup, no spreadsheets, no hassle." Say what happens instead. Keep a real absence once near the CTA ("No card needed").
- **Trailing pile-ons.** A full claim followed by extra commas, "-ing" add-ons ("...ensuring smoother workflows"), or stacked clauses. End at the fact.
- **Self-answered questions and colon reveals.** "The result? 3x faster." or "The best part: it works." Just say it.
- **Fragment drumbeat.** "Simple. Fast. Done." Merge into one real fact.
- **Hype and corporate words.** Additionally, crucial, delve, elevate, enhance, foster, game-changer, landscape, leverage, optimize, pivotal, robust, seamless, showcase, streamline, unlock, vibrant.
- **Stock openers.** "In today's world", "Here's the thing", "Whether you're X or Y", "Say goodbye to", "It's worth noting".
- **Forced threes.** Use one, two, or four items if that matches the facts.

## Match the channel

- **Chat, Slack, replies.** Tightest. Spoken shorthand and short fragments welcome as long as it reads cleanly at a glance.
- **UI, buttons, tooltips, errors.** Shortest text that tells the user what happens or how to fix it. Delete obvious descriptions.
- **Pages, pricing, emails, posts.** Follow the copywriting rules above. Plain, specific, zero hype.
- **Agent docs (`SKILL.md`, `AGENTS.md`).** Say what to do, not only what to avoid. Keep one source of truth, a checkable done line, put steps up top, push extra reference into linked files, and delete rules the model already follows by default.

## Before and after

| Before (bot or wordy) | After (Honey) |
| --- | --- |
| The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes. | $200 gives you 4x the usage, should last 40 mins |
| Unable to save your changes at this time. Please check your internet connection and try again. | Couldn't save. Check your connection and try again. |
| I have completed the migration and verified that all existing routes are functioning as expected without any regressions. | Migration's done. Checked all routes, everything works. |
| Our platform isn't just another reporting tool. It brings your revenue, ad spend, and margin together in one seamless view so teams can make faster decisions. | See your revenue, ad spend, and margin on one screen. |
| No setup call, no templates, no waiting on IT. You can connect your Shopify store in five minutes. | Connect your Shopify store in 5 mins. |
| In order to ensure consistency across the codebase, it is important to always run the test suite before submitting your changes. | Run tests before pushing. |

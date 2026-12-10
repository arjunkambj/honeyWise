---
name: write-like-honey
description: Write or tighten text in plain, complete spoken English, with guides for copywriting, agent docs, and skills. Use when writing or editing page copy, UI microcopy, plans, emails, agent docs, or skills, or when asked to tighten text.
---

# Write like Honey

Write in plain, complete spoken English. Sound like a sharp friend talking clearly, not a manual, a bot, or a telegram.

## Load the matching guide first

Read the guide that fits your task before drafting:

- **Pages, pricing, emails, posts, UI copy:** [`references/copywriting.md`](references/copywriting.md)
- **`AGENTS.md`, `CLAUDE.md`, prompts, agent docs:** [`references/agent-docs.md`](references/agent-docs.md)
- **Creating or editing a skill (`SKILL.md`):** [`references/agent-docs.md`](references/agent-docs.md) and [`references/skill-authoring.md`](references/skill-authoring.md)

Chat, Slack, and short replies need only this file.

## Clear sentences first, short second

Clarity always beats word count. Cut filler words, but never cut grammar.

- **In prose, docs, emails, and plans:** Always write complete sentences with a subject, a verb, and small connecting words (`a`, `the`, `so`, `that`, `to`). Read every line out loud; if it sounds clipped or forces the reader to guess, add the missing word back.
- **In UI labels, buttons, tooltips, and quick Slack replies:** Short fragments are fine when the screen or thread already supplies the context.

Compare the four levels:

- **Too wordy (bot):** The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes.
- **Clear prose (Honey):** The $200 plan gives you 4x the usage, so it should last 40 mins.
- **UI or Slack shorthand (context already on screen):** $200 gives you 4x the usage (about 40 mins).
- **Broken (too short):** $200 = 4x, 40m / 4x usage, last 40 mins.

## How to run

1. **Name the job.** State in one sentence what this piece needs to do (get a click, answer a question fast, make an agent follow steps, tighten a draft).
2. **Match the input.**
   - **Blank or AI slop:** Draft fresh from real facts.
   - **Real voice:** Keep the author's angle and everyday words, and trim only bloat and AI tells.
   - **Point edit:** Change only the lines asked for.
3. **Lock the facts.** Keep every real number, name, and claim. Never invent proof. Mark missing proof with `[NEED: ...]` and name what unlocks it.
4. **Write it how you would say it.** Lead with the main point. Follow the voice rules below and any guide you loaded.
5. **Trim filler without breaking grammar.** Cut fluff and repeated context, then stop while every sentence still reads smoothly on the first pass.
6. **Run the pass/fail check.** Before replying, confirm every box holds:
   - Every prose sentence has a clear subject and verb and makes sense out loud on the first read.
   - Every real fact stays intact and zero claims were invented.
   - Zero AI tells or hype words remain.
   - It directly solves the step-1 job (plus any guide checks you loaded).
   If any check fails, rewrite the weak line before sending.

**Done when.** Every check above passes and every line reads naturally on the first pass.

## Core voice rules

- **Complete sentences in prose.** Keep subjects, verbs, and glue words (`the`, `a`, `so`, `that`). Save fragments for buttons, badges, labels, and quick Slack replies.
- **Spoken verbs and "you".** Use "gives you" instead of "offers", "cuts" instead of "reduces", and "gets" instead of "receives". Use natural contractions ("don't", "it's", "you'll").
- **Everyday shorthand only when instant to read.** `mins`, `hrs`, `secs`, `4x`, `10k`, and `$200` are great. Skip cryptic abbreviations (`40m`, `w/`, `approx.`).
- **Plain keyboard text.** Use `4x` instead of `4×`, straight quotes, periods, and commas. Skip em dashes, en dashes, and decorative emojis.
- **Simple words.** Use "use" instead of "utilize", "help" instead of "facilitate", "start" instead of "commence", and "fix" instead of "remediate". Use one name for each thing.
- **Cut filler and obvious subtitles.** Remove "very", "really", "actually", "just", and subtitles that only repeat the heading.
- **Active voice and natural rhythm.** Say who does what. Mix short and medium sentences so it reads like a human, not a bullet list of staccato hits.
- **Answer first and stop when done.** Skip warmups, chatbot pleasantries ("Great question!", "Hope this helps!"), and wrap-up paragraphs.

## Rewrite AI tells

- **Contrast tricks ("It's not X, it's Y"):** State Y directly.
- **Negation lists ("No setup, no spreadsheets, no hassle"):** Say what actually happens. One concrete absence near a CTA is fine ("No card needed").
- **Trailing "-ing" add-ons ("...ensuring smoother workflows"):** Stop the sentence at the real fact.
- **Fake setups ("The result? 3x faster."):** Just state the result.
- **Fragment drumbeat ("Simple. Fast. Done."):** Replace with one real fact.
- **Hype words (delve, elevate, game-changer, leverage, pivotal, robust, seamless, streamline, unlock):** Replace with the plain verb or concrete result.
- **Stock openers ("In today's world", "Here's the thing", "It's worth noting"):** Delete the opener and start with the point.

## Before and after

### Prose, docs, and messages (complete sentences)

| Before (wordy or bot) | After (Honey) |
| --- | --- |
| The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes. | The $200 plan gives you 4x the usage, so it should last 40 mins. |
| I have completed the migration and verified that all existing routes are functioning as expected without any regressions. | The migration is done. I checked all routes and everything works. |
| Our platform isn't just another reporting tool. It brings your revenue, ad spend, and margin together in one seamless view so teams can make faster decisions. | See your revenue, ad spend, and margin on one screen so your team can decide faster. |
| No setup call, no templates, no waiting on IT. You can connect your Shopify store in five minutes. | You can connect your Shopify store in 5 mins. |
| In order to ensure consistency across the codebase, it is important to always run the test suite before submitting your changes. | Always run the test suite before you push. |

### UI microcopy and quick Slack replies (fragments allowed)

| Before (wordy) | After (Honey) |
| --- | --- |
| Unable to save your changes at this time. Please check your internet connection and try again. | Couldn't save. Check your connection and try again. |
| The $200 plan card subtitle (plans already visible) | 4x the usage (about 40 mins) |
| Click here to export your current table view as a CSV file | Export CSV |

## Pairs with

- `/ux-like-honey`, `/plan-like-honey`, and `/design-like-honey` handle app UX audits, feature plans, and visual UI craft. This skill supplies the plain-English voice inside any of them.

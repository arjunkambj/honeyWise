---
name: write-like-honey
description: Write or tighten text in plain, human English using the fewest clear words, with guides for copywriting, agent docs, and skills.
disable-model-invocation: true
---

# Write like Honey

Use the fewest plain words that read clear on the first pass. Talk like a sharp friend, not a manual or bot.

## Load the matching guide first

Read the guide that fits your task before drafting:

- **Pages, pricing, emails, posts, UI copy:** [`references/copywriting.md`](references/copywriting.md)
- **`AGENTS.md`, `CLAUDE.md`, prompts, agent docs:** [`references/agent-docs.md`](references/agent-docs.md)
- **Creating or editing a skill (`SKILL.md`):** [`references/agent-docs.md`](references/agent-docs.md) and [`references/skill-authoring.md`](references/skill-authoring.md)

Chat, Slack, and short replies need only this file.

## The understandable limit

Cut every word you don't need, then stop before meaning blurs. If cutting a word makes someone pause or guess, keep it.

- **Too long (bot).** The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes.
- **Just right (Honey).** $200 gives you 4x the usage, should last 40 mins
- **Too short (cryptic).** $200 = 4x, 40m

## How to run

1. **Name the job.** State in one line what this piece must solve (get a click, answer fast, make an agent follow steps, cut fluff).
2. **Check the input.**
   - **Blank or slop.** Build from real facts.
   - **Real voice.** Keep their angle and words. Cut bloat and AI tells.
   - **Point edit.** Touch only what was asked.
3. **Lock the facts.** Keep every real number, name, and claim. Never make up proof. Missing proof gets `[NEED: ...]` plus what unlocks it.
4. **Write it how you'd say it.** Lead with the point. Follow the rules below and any guide you loaded.
5. **Cut to the limit.** Drop repeated context and filler until one more cut hurts clarity.
6. **Score to 8 to 9/10.** Rate two things honestly out of 10:
   - **Job (`/10`).** How well it solves the problem from step 1 (use the 8 to 9 bar in the guide you loaded).
   - **Writing (`/10`).** Fewest clear words, spoken English, zero AI tells, right on the understandable limit.
   - **Scale.** 1 to 5 misses the job or reads like a bot. 6 to 7 is usable with extra words or weak proof. 8 solves the job cleanly in plain words. 9 is sharp and complete where cutting more blurs it. Never give 10 without live testing.
   - If either score lands under 8, fix the weak spot and re-score. Never fake an 8. For any 9, note what stops it from being 10. Print the scores on full drafts, pages, docs, and skills; keep them internal on tiny one-line edits.

**Done when.** Every fact stays, zero AI tells remain, every line reads clear at a glance, and both Job and Writing honestly score 8 to 9/10.

## Core voice rules

- **Drop known context.** Cut setups, transitions, and words already clear on screen. If plans are on screen, drop "the plan" and "of the $100 plan".
- **Spoken verbs and "you".** "gives you" not "offers", "cuts" not "reduces", "gets" not "receives". Use contractions ("don't", "it's", "you'll") and "you".
- **Everyday shorthand.** `mins`, `hrs`, `secs`, `4x`, `10k`, `$200` when instant to read. Short fragments work ("should last 40 mins"). Skip cryptic shorthand.
- **Plain keyboard text.** `4x` not `4×`, straight quotes, periods, commas. No em dashes, en dashes, or decorative emojis.
- **Simple words.** "use" not "utilize", "help" not "facilitate", "start" not "commence", "fix" not "remediate". One name per thing.
- **Cut filler and no-brainers.** Drop "very", "really", "actually", "just", and subtitles that repeat the heading.
- **Active and natural rhythm.** Say who does what. One idea per line. Mix short and medium lines so it doesn't sound robotic.
- **Answer first, stop when done.** No warmup, no chatbot lines ("Great question!", "Hope this helps!"), no wrap-up.

## Cut AI tells

- **Contrast tricks.** "It's not X, it's Y", "Not just X, but Y". Say Y straight.
- **Negation lists.** "No setup, no spreadsheets, no hassle." Say what happens. One real absence near a CTA is fine ("No card needed").
- **Trailing pile-ons.** Extra commas or "-ing" add-ons ("...ensuring smoother workflows") after a full claim. Stop at the fact.
- **Fake setups.** "The result? 3x faster." or "The best part: it works." Just say it.
- **Fragment drumbeat.** "Simple. Fast. Done." Replace with one real fact.
- **Hype words.** Additionally, crucial, delve, elevate, enhance, foster, game-changer, landscape, leverage, optimize, pivotal, robust, seamless, showcase, streamline, unlock, vibrant.
- **Stock openers.** "In today's world", "Here's the thing", "Whether you're X or Y", "Say goodbye to", "It's worth noting".
- **Forced threes.** Use 1, 2, or 4 items when the facts call for it.

## Before and after

| Before (bot or wordy) | After (Honey) |
| --- | --- |
| The $200 plan offers 4× the usage of the $100 plan, so it should last 40 minutes. | $200 gives you 4x the usage, should last 40 mins |
| Unable to save your changes at this time. Please check your internet connection and try again. | Couldn't save. Check your connection and try again. |
| I have completed the migration and verified that all existing routes are functioning as expected without any regressions. | Migration's done. Checked all routes, everything works. |
| Our platform isn't just another reporting tool. It brings your revenue, ad spend, and margin together in one seamless view so teams can make faster decisions. | See your revenue, ad spend, and margin on one screen. |
| No setup call, no templates, no waiting on IT. You can connect your Shopify store in five minutes. | Connect your Shopify store in 5 mins. |
| In order to ensure consistency across the codebase, it is important to always run the test suite before submitting your changes. | Run tests before pushing. |

## Pairs with

- `/ux-like-honey`, `/plan-like-honey`, and `/design-like-honey` handle app UX audits, feature plans, and visual UI craft; use this skill for the words inside any of them.

---
name: plan-like-honey
description: Research real context, cut scope to a clean v1, review with fresh eyes, and deliver one visual Before/After HTML plan before coding.
disable-model-invocation: true
---

# Plan like Honey

Plan a feature, fix, or refactor before writing code: verify the root problem, cut scope to a clean v1, map user, staff, and backend flow, plan safe rollout and PR splits, and deliver one clean visual HTML plan. Read-only on app code until approved.

## Output rules (apply from Step 1 onward)

Read [`references/html-plan-spec.md`](references/html-plan-spec.md) before Step 2 so your plan stays short and visual from the start instead of turning into a long text doc.

- **Short, complete plain sentences.** Keep every bullet, callout, and table row to one clear sentence (max 15 words). Never write paragraphs or walls of text, and never drop grammar into unreadable fragments.
- **Show real Before and After UI.** Never replace Before/After with a numbered text list. Build the final plan from [`assets/plan-template.html`](assets/plan-template.html) and verify it with [`scripts/check-plan-html.mjs`](scripts/check-plan-html.mjs).

## Step 1. Gather real context and verify the problem

1. Read the relevant code, affected screens or interfaces, schema, and product docs first.
2. Pull any linked Linear tickets, Slack threads, Notion pages, meeting notes, or live pages the user named.
3. Check how similar features or integrations already work in the repo so we reuse one pattern instead of building a second one.
4. State the real root problem in one plain sentence. Say so straight if the real problem differs from what someone assumed.

**Done when.** The root problem, existing related flows, and touched files all have real file paths or source links.

## Step 2. Design the simplest v1

Keep every note below to short, one-line plain sentences so it maps straight into the HTML plan without bloat.

1. Cut hard. Keep only what solves the root problem now, and list everything pushed to later.
2. Map how it works across every side that changes (skip untouched sides):
   - **User:** what they see and do.
   - **Staff or admin:** how the team configures, toggles, or monitors it.
   - **Backend or agent:** data flow, limits, and failure handling.
3. Compare it to existing flows and list honestly what gets **better** and what gets **worse** (max 3 short lines each).
4. Define the **safe rollout and test path** (test channel, staging, or single brand before live rollout).
5. Split unrelated gaps into separate worktrees or PRs so this PR stays focused.

**Done when.** Every changed side, trade-off, cut, rollout check, and PR boundary is concrete and concise.

## Step 3. Fresh review and pass/fail gate

1. Run at least one fresh reviewer (another model if available, otherwise a fresh read-only subagent) with the plan and repo only, not this conversation. Have it try to cut scope, flag one-way doors, and catch missed edge cases.
2. Fold in every valid finding and re-check against this binary bar:
   - Root problem is backed by exact file paths or links.
   - Simplest v1 solves the root problem with non-essential scope explicitly cut.
   - Rollout and test path is safe before live release.
   - Fresh reviewer has zero unresolved P0/P1 blockers or hidden one-way doors.
   If any check fails, simplify and fix the plan before moving on.

**Done when.** Fresh review feedback is folded in and every pass/fail check holds.

## Step 4. Build, validate, and deliver the HTML plan

1. Copy [`assets/plan-template.html`](assets/plan-template.html) into the target plan file (on updates, edit the existing plan file in place). Follow [`references/html-plan-spec.md`](references/html-plan-spec.md) to match the target app's light-mode tokens and fill every slot with real Before/After UI and numbered red/green pins.
2. Make reversible choices directly and log each in one line. List only real one-way choices as a short numbered list (`1.`, `2.`, `3.`) with a bold recommended pick on each.
3. Run the validator script and fix every reported failure before sharing:
   ```bash
   node <skill-dir>/scripts/check-plan-html.mjs <path/to/plan.html>
   ```
4. Show the HTML plan inline when supported (never just a screenshot), share the file path, and do not repeat the plan in chat. Stop and wait for approval.

**Done when.** `check-plan-html.mjs` exits `0`, Before and After renders real UI with working red/green pins, every open decision has a recommendation, and the plan is shown inline.

## Pairs with

- `/ux-like-honey` first if the whole app needs a route, KPI, or dead-code audit.
- `/design-like-honey` when the plan needs deeper UI design or visual polish.
- `/write-like-honey` for final user-facing copy and docs.
- `/ship-like-honey` once the plan is approved to build, test, and open or merge PRs.

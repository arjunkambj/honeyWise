---
name: plan-like-honey
description: Research real context, cut scope to a clean v1, review with fresh eyes to 8 to 9/10, and show one visual HTML plan before coding.
disable-model-invocation: true
---

# Plan like Honey

Plan a feature, fix, or refactor before writing code: verify the root problem, cut scope to a clean v1, map user/staff/backend flow, plan safe rollout and PR splits. Read-only on app code until approved.

## Step 1. Gather real context and verify the problem

1. Read the relevant code, affected screens or interfaces, schema, and product docs first.
2. Pull any linked Linear tickets, Slack threads, Notion pages, meeting notes, or live pages the user named.
3. Check how similar features or integrations already work in the repo so we reuse one pattern instead of building a second one.
4. State the real root problem in one line. Say so straight if the real problem isn't what someone assumed.

**Done when.** The root problem, existing related flows, and touched files all have real file paths or source links.

## Step 2. Design the simplest v1

1. Cut hard. Keep only what solves the root problem now; list everything pushed to later.
2. Map how it works across every side that matters:
   - **User:** what they see and do.
   - **Staff or admin:** how the team configures, toggles, or monitors it.
   - **Backend or agent:** data flow, limits, and failure handling.
3. Compare it to existing flows and state honestly what gets **better** and what gets **worse**.
4. Define the **safe rollout and test path** (test channel, staging, or single brand before live rollout).
5. Split unrelated gaps into separate worktrees or PRs so this PR stays focused.

**Done when.** Every side (user, staff, backend), trade-off, cut, rollout check, and PR boundary is concrete.

## Step 3. Fresh review and 8 to 9/10 score

1. Run at least one fresh reviewer (another model if available, otherwise a fresh read-only subagent) with the plan and repo only, not this conversation. Have it try to cut scope, flag one-way doors, and catch missed edge cases.
2. Score the plan honestly out of 10 on how well it solves the root problem:
   - **1 to 5.** Solves the wrong thing, adds slop, or misses real constraints.
   - **6 to 7.** Works, still has extra stages, fuzzy rollout, or hidden complexity.
   - **8.** Simple, clear v1 that solves the root problem with safe rollout and no bloat.
   - **9.** Sharp and minimal where cutting more breaks it.
   - **10.** Never give 10 without shipping and seeing live results.
3. If the plan scores under 8, rethink and simplify until it honestly reaches **8 to 9**. Never fake an 8. For any 9, say what stops it from being 10.

**Done when.** Fresh review feedback is folded in and the solution honestly scores 8 to 9/10.

## Step 4. Build the visual HTML plan and deliver

Read [`references/html-plan-spec.md`](references/html-plan-spec.md) first for the layout, UI mockup, and text-limit rules.

1. Build one self-contained light-mode HTML plan with real Before/After UI and problem callouts, not a wall of text. On updates, edit the same file in place.
2. Make reversible choices directly and log each in one line. List only real one-way choices as a short numbered list (`1.`, `2.`, `3.`) with a recommended pick on each.
3. Show the HTML plan inline when supported (never just a screenshot), share the file path, and don't repeat the plan in chat. Stop and wait for approval.

**Done when.** Before and After renders real UI with problem callouts, zero prose paragraphs appear anywhere, every tab and toggle works with zero script errors, and every open decision has a recommendation.

## Pairs with

- `/ux-like-honey` first if the whole app needs a route, KPI, or dead-code audit.
- `/design-like-honey` when the plan needs styled UI design or visual polish.
- `/write-like-honey` to write or tighten final user-facing copy and docs.
- `/ship-like-honey` once the plan is approved to build, test, and open or merge PRs.

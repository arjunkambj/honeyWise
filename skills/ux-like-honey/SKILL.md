---
name: ux-like-honey
description: Ruthless full-app UX, information architecture, KPI, legacy, copy, and global state teardown with an interactive before versus after HTML mockup.
disable-model-invocation: true
---

# Honey UX teardown

Run a full-app UX and information architecture overhaul in two stages. Audit and build the mockup first, then execute in parallel after user approval.

Act as the orchestrator. Fan out independent read and edit lanes across parallel subagents so large apps finish fast.

## Step 1. Inventory and parallel audit

Read [`references/audit-rubric.md`](references/audit-rubric.md) before dispatching subagents.

1. Inventory every route, shell component, navigation menu, shared control, design token file, and product doc in the target app.
2. Partition the app into independent route and cross-cutting domains. Launch up to 12 parallel read-only subagents. Give each subagent its route group and the matching sections of `references/audit-rubric.md`.
3. Assign dedicated cross-cutting lanes for these three areas:
   - App shell, navigation hierarchy, and global state across routes.
   - Legacy, dead, and superseded code checked against git history, backend routes, shared packages, and feature flags.
   - Copy, descriptions, tooltips, and control consistency across all screens.
4. Wait for every subagent to report back.

**Done when.** Every route file, navigation item, KPI tile, shared control, and legacy candidate in the app is accounted for with file paths and evidence.

## Step 2. Skeptic review and synthesis

Run one fresh review subagent against the combined audit findings to challenge every recommendation and catch what the first pass missed. Ask it to question whether each page should exist at all, whether any element belongs on its screen, and whether any score is inflated.

Synthesize the audit into six concrete sections:

1. Information architecture cuts, merges, and moves, organized around real user jobs rather than shipping history.
2. Route-level papercut fixes for every screen.
3. KPI hierarchy per page with one verdict on every metric, chosen from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`.
4. Strict UX scorecard out of 10 for every page showing both the current score and the projected score after fixes, plus one overall app score.
5. Legacy cut list split into definitely dead code, superseded legacy code, and items needing a production usage check.
6. Four-bucket copy and tooltip plan plus one shared control and global state contract.

**Done when.** Every page has a strict score out of 10, every KPI has a verdict, every cut names its file paths, and zero items remain vague.

## Step 3. Interactive before versus after HTML mockup

Read [`references/mockup-spec.md`](references/mockup-spec.md) before writing the HTML file.

Build a standalone interactive HTML mockup styled with the real app's light-mode design tokens. Render it inline for the user and return the standalone file path.

**Done when.** The mockup renders cleanly with working before versus after toggles, clickable element-audit callout pins, live shared controls, and dedicated views for the scorecard, KPI verdicts, copy and tooltips, global state, and legacy cuts.

## Step 4. Approval gate

Stop and present the audit summary and rendered mockup. Wait for the user to approve the plan or request changes before editing any application code.

**Done when.** The user explicitly approves execution and any scope changes are folded into the plan.

## Step 5. Parallel execution and localhost check

1. Create an isolated git worktree on a new branch from the base branch. Keep all edits out of the shared checkout and commit only on the new branch.
2. Split approved work into non-overlapping implementation lanes across up to 15 parallel subagents or worktrees.
3. Merge every completed lane locally into one single branch.
4. Run the project's typecheck and build checks on the merged branch.
5. Start the app on localhost and verify the updated routes load cleanly. Wait for the user to inspect localhost and ask before opening a pull request.
6. If any cut or migration breaks a flow or misses an item, dispatch a focused subagent to trace the root cause and report back.

**Done when.** All approved lanes are merged into one local branch, typechecks pass, and the app loads cleanly on localhost for user review.

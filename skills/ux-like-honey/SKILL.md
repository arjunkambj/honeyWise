---
name: ux-like-honey
description: Full-app UX, information architecture, KPI, legacy, copy, and global state audit with an interactive before versus after HTML mockup.
disable-model-invocation: true
---

# UX like Honey

Audit an entire app and deliver an interactive before versus after HTML mockup. Read the codebase only; edit no application code.

Act as the orchestrator and fan out parallel read-only subagents so large apps finish fast.

## Step 1. Parallel audit

Read [`references/audit-rubric.md`](references/audit-rubric.md) before dispatching subagents.

1. Inventory every route, shell component, navigation menu, shared control, design token file, and product doc in the target app.
2. Partition the app into route groups and cross-cutting domains. Launch up to 12 parallel read-only subagents with their assigned scope and the matching sections of `references/audit-rubric.md`.
3. Include cross-cutting lanes for navigation and global state, legacy and unused code, and copy, tooltips, and control consistency.

**Done when.** Every route file, navigation item, KPI tile, shared control, and legacy candidate is accounted for with exact file paths.

## Step 2. Skeptic review and synthesis

Run one fresh review subagent against the combined findings to challenge every recommendation, question whether each page and element should exist at all, and catch inflated scores.

Synthesize the audit into six sections:

1. Navigation and information architecture cuts, merges, and moves based on real user jobs.
2. Route-level papercut fixes for every screen.
3. KPI hierarchy per page with one verdict per metric from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`.
4. Strict `/10` UX scorecard for every page (current and projected) plus one overall app score.
5. Legacy cut list split into definitely dead code, superseded legacy code, and items needing a production usage check.
6. Four-bucket copy and tooltip plan plus one shared control and global state contract.

**Done when.** Every page has a strict `/10` score, every KPI has a verdict, and every cut names its file paths.

## Step 3. Interactive HTML mockup

Read [`references/mockup-spec.md`](references/mockup-spec.md) before writing the HTML file.

Build one self-contained HTML mockup styled with the real app's light-mode design tokens. Render it inline for the user and return the file path.

**Done when.** The mockup renders with working before versus after toggles, clickable element-audit pins, live shared controls, and tabs for the scorecard, KPIs, copy and state, and legacy cuts.

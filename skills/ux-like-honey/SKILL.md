---
name: ux-like-honey
description: Ruthless full-app UX audit and interactive before versus after HTML mockup targeting 8 to 9 out of 10 on every page.
disable-model-invocation: true
---

# UX like Honey

Audit an app end to end and deliver an interactive before versus after HTML mockup. This skill is read-only and leaves application code untouched.

Act as the orchestrator. Fan out parallel read-only subagents so large apps finish fast.

## Step 1. Scope and parallel audit

Read [`references/audit-rubric.md`](references/audit-rubric.md) before dispatching subagents.

1. Confirm the target app. If the repo holds multiple apps and the user did not name one, ask which app to audit before launching subagents.
2. Inspect any screenshots or UX examples the user attached and treat them as target patterns.
3. Inventory every route, shell component, navigation menu, shared control, design token file, and product doc in the target app.
4. Partition the app into independent route groups plus cross-cutting lanes for shell and global state, legacy code, and copy and tooltips. Right-size the fan-out to the app, up to 12 parallel read-only subagents. Give each subagent its scope, the matching rubric sections, and the return format in `references/audit-rubric.md`.

**Done when.** Every route file, navigation item, KPI, shared control, and legacy candidate is logged with exact file paths.

## Step 2. Skeptic review and rethink loop

1. Launch one fresh skeptic subagent on the combined findings. Ask it to try to delete each page, question every remaining element, and strip grade inflation from every Before and After score using the scale in `references/audit-rubric.md`.
2. Check every proposed page score. Target **8 to 9 out of 10** on every kept page and on the overall After score.
3. If any proposed page still scores below 8, rethink it before moving on. Cut harder, merge it into a neighbor, or remove extra steps until the redesign honestly earns 8 to 9. Never inflate a weak fix to hit 8, and never award 10 without live user testing.

**Done when.** Every kept page has an honest Before score, a rethink-verified After score of 8 to 9, explicit verdicts on every KPI, and file paths for every cut.

## Step 3. Interactive HTML mockup

Read [`references/mockup-spec.md`](references/mockup-spec.md) before writing the HTML file.

1. Build one self-contained HTML mockup using the app's real light-mode design tokens and any UX patterns the user supplied.
2. Run the self-check in `references/mockup-spec.md` to confirm zero script errors, zero broken toggles or pins, and zero external dependencies.

**Done when.** The HTML file passes the self-check and covers the shell, key screens, scorecard, KPI audit, copy and global state, and legacy cuts.

## Step 4. Deliver

Render the HTML mockup inline when the environment supports HTML preview, and include the standalone file path. Present a tight summary covering the overall Before to After score, top navigation and legacy cuts, key KPI verdicts, and the shared control and global state contract. Stop here and wait for the user's feedback.

**Done when.** The user has both the rendered mockup and the concise summary, with zero edits made to app source files.

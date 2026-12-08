---
name: ux-like-honey
description: Full-app UX audit and before versus after HTML mockup targeting 8 to 9 out of 10 on every page.
disable-model-invocation: true
---

# UX like Honey

Audit an app and build an interactive before versus after HTML mockup. Read code only. Do not edit app code.

## Step 1. Scope and parallel audit

Read [`references/audit-rubric.md`](references/audit-rubric.md) first.

1. If the repo has more than one app and the user did not name one, ask which app to audit.
2. Check any screenshots or examples the user shared and use them as the target look.
3. List all routes, nav items, shared controls, keyboard shortcuts, CSS or design tokens, and product docs.
4. Split the app by route groups plus four cross-cutting lanes: nav and shared state, keyboard shortcuts, old unused code, and copy and tooltips. Run up to 12 parallel read-only subagents using the rubric and output format in `references/audit-rubric.md`.

**Done when.** Every route, nav item, KPI, shared control, keyboard shortcut, and unused feature has a file path.

## Step 2. Skeptic check and rethink

1. Run one fresh review subagent on all findings. Have it try to cut each page, question every block on it, and strip fake high scores.
2. Target **8 to 9 out of 10** for every kept page and the overall After score.
3. If any proposed page scores under 8, rethink it. Cut more, merge pages, or drop steps until it reaches 8 to 9. Never fake a score to hit 8, and never give 10.

**Done when.** Every kept page has an honest Before score, a rethought After score of 8 to 9, a call on every KPI and shortcut, and file paths for every cut and route rename.

## Step 3. HTML mockup

Read [`references/mockup-spec.md`](references/mockup-spec.md) first.

1. Build one HTML file using the app's light-mode styles and any examples the user shared.
2. Run the check list in `references/mockup-spec.md` before finishing.

**Done when.** Every toggle, pin, filter, tab, shortcut, and shared control works with zero script errors.

## Step 4. Deliver

Show the HTML mockup inline when supported and share the file path. Give a short summary: overall Before to After score, top page cuts and renames, KPI calls, keyboard shortcuts, old code to cut, and shared state rules. Stop and wait for the user.

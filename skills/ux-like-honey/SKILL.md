---
name: ux-like-honey
description: Full-app UX audit and interactive Before/After HTML mockup covering routes, page cuts, KPIs, shared state, shortcuts, and dead code.
disable-model-invocation: true
---

# UX like Honey

Audit an app's UX structure (routes, page cuts, KPIs, shared state, shortcuts, and dead code) and build one interactive Before/After HTML audit mockup. Read code only; never edit app code.

## Step 1. Scope and parallel audit

Read [`references/audit-rubric.md`](references/audit-rubric.md) first.

1. If the repo has more than one app and the user did not name one, ask which app to audit.
2. Check any screenshots or examples the user shared and use them as the target look.
3. List all routes, nav items, shared controls, keyboard shortcuts, CSS or design tokens, and product docs.
4. Split the app by route groups plus four cross-cutting lanes (nav and shared state, keyboard shortcuts, old unused code, and copy and tooltips). Spawn one read-only subagent per independent lane (typically 3 to 6, scaling higher only for large multi-app repos) using the rubric and output format in `references/audit-rubric.md`.

**Done when.** Every route, nav item, KPI, shared control, keyboard shortcut, and unused feature has an exact file path.

## Step 2. Skeptic check and rethink

1. Run one fresh review subagent on all findings. Have it try to cut each page, question every block on it, and flag weak justifications or dead ends.
2. Check every kept page against this pass/fail bar:
   - Single clear user job with no redundant page doing the same thing.
   - Every block, filter, and KPI leads to a real decision or action.
   - Zero dead ends, duplicated controls, or obvious no-brainer copy.
   - Route path, sidebar label, and page title share one plain name (with redirects listed for renames).
   If any proposed page fails a check, cut deeper or merge it until it passes.

**Done when.** Every kept page passes the bar, every cut and rename has exact file paths, and every KPI and shortcut has a clear verdict.

## Step 3. Build and validate the HTML mockup

Read [`references/mockup-spec.md`](references/mockup-spec.md) first.

1. Build one self-contained light-mode HTML file using the app's real design tokens (and clean restrained defaults: `Inter`, neutral shades, hairline borders, zero shadows, `py < px`).
2. Run the validator script and fix every reported issue before finishing:
   ```bash
   node <skill-dir>/scripts/check-mockup-html.mjs <path/to/mockup.html>
   ```

**Done when.** `check-mockup-html.mjs` exits `0` and every toggle, pin, filter, tab, shortcut, and shared control works with zero script errors.

## Step 4. Deliver

Show the HTML mockup inline when supported and share the file path. Give a short, plain-English summary covering top page cuts and renames, KPI calls, keyboard shortcuts, old code to cut, and shared state rules. Stop and wait for the user.

**Done when.** The mockup is shared with the summary and zero app files were edited.

## Pairs with

- `/plan-like-honey` to turn approved cuts into a rollout and PR plan.
- `/design-like-honey` to restyle colors, layout craft, or build the UI.
- `/write-like-honey` to rewrite flagged copy, labels, and tooltips.

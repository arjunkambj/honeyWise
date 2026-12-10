---
name: design-like-honey
description: Design or polish UI screens, dashboards, landing pages, reports, and light-mode HTML previews with job-first layout and restrained craft. Use when designing, restyling, or reviewing UI, or when building an HTML preview.
---

# Design like Honey

Design every screen to solve its real job first, backed by solid design engineering craft and clean, restrained defaults. Follow the project's existing design system instead of forcing one fixed look. Lead with **one** strong direction (skip 3-option spreads unless asked).

## Step 1. Load the checklist, name the job, and lock project context

Read [`references/visual-checklist.md`](references/visual-checklist.md) **before** building any preview or editing UI code.

1. State a **one-line design read** naming the screen type, who uses it, and the one job it must solve:
   - **Dashboard or app UI:** Clean look and fast UX (easy to scan, minimal controls, clear actions).
   - **Landing or marketing page:** Sharp look that **converts** (clear value above the fold, real product visuals, proof, obvious CTA).
   - **Report or doc UI:** **Easy to understand** at a glance for a non-tech reader (clear hierarchy, readable numbers and charts, zero noise).
   - **Form, settings, or onboarding:** Low friction, clear progress, instant feedback, easy to finish.
2. Read the repo's real CSS, Tailwind config, and design tokens first. Reuse the same system across the web app, admin panels, reports, and previews.
3. For redesigns, keep useful working controls (filters, column toggles, resize handles, views) and cut redundant ones (tabs duplicating the sidebar, filters on tiny lists).

**Done when.** `references/visual-checklist.md` is loaded and the screen's job, real project tokens, and kept vs cut controls have exact file paths.

## Step 2. Build one preview (when changing look or layout)

Skip this step if the user asked for small direct UI fixes with no layout change.

1. Build **one** self-contained light-mode HTML preview (inline CSS and JS, zero external links) using the project's real tokens and every rule in `references/visual-checklist.md`.
2. Add a **Before vs After** toggle when changing existing UI. Show 3 options only if asked.
3. Show the preview inline when supported and wait for approval before editing app code.

**Done when.** The preview follows `references/visual-checklist.md` and renders cleanly with zero script errors.

## Step 3. Design and build with craft

1. Follow the repo's existing design system when it has one; use the clean light-mode defaults in `references/visual-checklist.md` when starting fresh or polishing.
2. Build or update the UI to solve the step-1 job with minimal controls, tight spacing (`py < px` everywhere, tight heading gaps), and design engineering craft details.

**Done when.** The UI solves the step-1 job cleanly, matches project patterns, and passes every check in `references/visual-checklist.md`.

## Step 4. Full-route visual QA

1. Inspect every affected route and screen against this pass/fail checklist:
   - Solves the step-1 job on first scan without dropping working controls.
   - Zero layout breaks, overflow, clipped text, or uneven KPI baselines.
   - `py < px` holds on every button, tab, badge, input, and nav row.
   - Zero unrequested drop shadows, redundant boxes, or `rounded-full` oval tabs/buttons.
   - Interactive details hold (button press scale, instant nav hover, tabular numbers, clean image outlines).
2. If any check fails, run a fresh reviewer (or second model if available) to catch missed flaws, fix every issue, and re-verify until every check passes.
3. Show Before vs After when updating existing UI.

**Done when.** Every affected route passes all visual QA checks with zero layout breaks.

## Pairs with

- `/ux-like-honey` to audit routes, page cuts, KPIs, shortcuts, and dead code.
- `/plan-like-honey` to scope backend changes, rollout, and PR splits first.
- `/write-like-honey` to write or tighten headlines, buttons, and UI text.

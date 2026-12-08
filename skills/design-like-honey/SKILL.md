---
name: design-like-honey
description: Job-first UI design and design engineering polish targeting 8 to 9/10 across dashboards, landing pages, reports, and flows.
disable-model-invocation: true
---

# Design like Honey

Design every screen to solve its real job first, backed by solid design engineering craft and clean, restrained defaults. Follow the project's existing design system instead of forcing one fixed look. Lead with **one** strong direction (no 3 options unless asked) and hit an honest **8 to 9/10**.

## Step 1. Name the job and lock project context

1. State a **one-line design read**: screen type, who uses it, and the one job it must solve:
   - **Dashboard or app UI:** clean look and fast UX (easy to scan, minimal controls, clear actions).
   - **Landing or marketing page:** sharp look that **converts** (clear value right away, real product visuals, proof, obvious CTA).
   - **Report or doc UI:** **easy to understand** at a glance for a non-tech reader (clear hierarchy, readable numbers/charts, zero noise).
   - **Form, settings, or onboarding:** low friction, clear progress, instant feedback, easy to finish.
2. Read the repo's real CSS, Tailwind config, and design tokens first. Reuse the same system across web app, admin/staff panels, reports, and previews.
3. For redesigns, keep useful working controls (filters, column toggles, resize handles, views) and cut redundant ones (tabs duplicating the sidebar, filters on tiny lists).

**Done when.** The screen's job, real project tokens, and kept vs cut controls have exact file paths.

## Step 2. Build one preview (when changing look or layout)

Skip this step if the user asked for small direct UI fixes with no layout change.

1. Build **one** self-contained light-mode HTML preview (inline CSS/JS, zero external links) using the project's real tokens.
2. Add a **Before vs After** toggle when changing existing UI. Show 3 options only if asked.
3. Show the preview inline when supported and wait for approval before editing app code.

**Done when.** The preview renders cleanly with zero script errors.

## Step 3. Design and build with craft

Read [`references/visual-checklist.md`](references/visual-checklist.md) first and apply it in full.

1. Follow the repo's existing design system when it has one; use the clean light-mode defaults in `references/visual-checklist.md` when starting fresh or polishing.
2. Build or update the UI to solve the step-1 job with minimal controls, tight spacing (`py < px` everywhere, `0.5`/`1.5` heading gaps), and design engineering craft details.

**Done when.** The UI solves the step-1 job cleanly, matches project patterns, and passes every check in `references/visual-checklist.md`.

## Step 4. Full-route visual QA and 8 to 9/10 score

1. Inspect every affected route and screen for layout breaks, overflow, clipped text, `py >= px`, unwanted shadows or borders, uneven baselines, redundant controls, or missing features.
2. Score honestly out of 10 on **Job fit** (does it convert / scan / clarify?) and **Visual craft**:
   - **1 to 5.** Fails its job, broken layout, noisy, AI slop, or drops working features.
   - **6 to 7.** Usable, still cluttered, loose spacing, extra controls, or generic feel.
   - **8.** Solves its job cleanly, matches the design system, minimal controls, zero broken spots.
   - **9.** Sharp craft details where every pixel earns its spot.
   - **10.** Never give 10 without live user testing.
3. If under 8, run a fresh reviewer (or second model if available) to critique it, fix every flaw, and re-check until it hits **8 to 9**. Never fake an 8. For any 9, say what stops it from being 10.
4. Show Before vs After and the final `/10` score.

**Done when.** Every affected route passes visual QA with zero layout breaks and an honest 8 to 9/10 score.

## Pairs with

- `/ux-like-honey` to audit routes, page cuts, KPIs, shortcuts, and dead code.
- `/plan-like-honey` to scope backend changes, rollout, and PR splits first.
- `/write-like-honey` to write or tighten headlines, buttons, and UI text.

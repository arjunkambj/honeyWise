# HTML plan spec

Build one light-mode HTML file with inline CSS and JavaScript. No external scripts, styles, or fonts, and no local server. Show, don't write essays.

## Look, feel, and text limit

- Match the real app's light-mode colors, font, borders, and spacing when touching an existing app.
- Flat, scannable layout. Avoid nested cards inside cards.
- **No walls of text.** Zero paragraphs anywhere. Cap every bullet, callout, and table row to one short line (~12 words) in plain spoken English.
- Cut quotes, backstory, and repeated context. State each fact once.
- Keep the landing screen scannable in 30 seconds (~200 words max outside the UI mockup).

## Layout (compact header + 4 tabs)

Put details into top-level tabs so the plan stays one clean screen instead of a long scrolling doc.

- **Header bar.** One-line title and goal, one-line root problem, honest score badge (`8/10` or `9/10`, only note what stops 10 on a `9`), and open-decisions count badge.
- **Tab 1: Before & After (default view).**
  - **Render real UI, never a numbered text list.** Mock the actual surface people touch (app screen, staff page, chat thread, Slack message, form, or modal) with a **Before / After** toggle (or side-by-side view).
  - **Call out problems right on the UI.** On **Before**, place numbered red problem pins (`1`, `2`, `3`) directly on each broken element with a short inline tag naming the problem (e.g. `Refuses "$15" or "?"`). On **After**, place matching green fix pins on the same spots. Add a **Problems** toggle (on by default); clicking a pin shows its one-line note.
  - **Pure backend fallback (only when zero humans see any screen, chat, CLI, or alert).** Draw a visual node-and-arrow flow diagram with red problem badges on broken nodes in Before and green fix badges in After. Still never a text list.
  - **Trade-off strip.** Compact `Better` vs `Worse` side by side underneath (max 3 one-liners each).
- **Tab 2: How it works.** Compact blocks or table for the sides that change (**User**, **Staff**, **Backend**). Skip untouched sides. One short line per point, plus how it compares to existing flows when relevant.
- **Tab 3: Rollout & PRs.** One compact card per PR (PR number, target repo/env tag, one-line change, short verify list, and file paths tucked inside `<details>`). Add a compact **Skipped for v1** list (item + short reason, one line each).
- **Tab 4: Decisions.** Numbered list (`1.`, `2.`, `3.`) of one-way choices only, each with a bold recommended pick and one-line trade-off. List reversible choices already made in one short bullet list.

## Check before sharing

- Zero external links or script errors.
- Before and After renders real UI (or a visual node diagram for pure backend) with problem callouts pinned to the broken spots.
- Zero paragraphs anywhere; every bullet, pin, and row is one short line.
- Every tab, Before/After toggle, Problems toggle, and `<details>` works at desktop width with no clipped or overlapping text.
- Updated in place on revisions (no duplicate plan files).

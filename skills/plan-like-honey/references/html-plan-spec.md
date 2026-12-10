# HTML plan spec

Start from [`assets/plan-template.html`](../assets/plan-template.html). Do not hand-code the HTML shell, tabs, pin toggles, or CSS layout from scratch.

## How to build the file

1. **Copy `assets/plan-template.html`** to the target HTML path (or update the existing plan file in place on revisions).
2. **Match app tokens when touching an existing app.** Override the CSS variables in `:root` (`--bg`, `--surface`, `--border`, `--ink`, `--accent`) with the app's real light-mode values. When starting fresh, keep the template's built-in defaults (`Inter`, neutral zinc shades, hairline borders, zero shadows, `py < px`).
3. **Replace every placeholder token and slot** (`__PLAN_TITLE__`, `__ROOT_PROBLEM__`, and all `<!-- SLOT:... -->` sections). Leave zero external links, fonts, or scripts.
4. **Run the validator before sharing:**
   ```bash
   node <skill-dir>/scripts/check-plan-html.mjs <path/to/plan.html>
   ```
   Fix every reported error until it exits `0`.

## Writing rules inside the plan

- **Complete, short plain sentences.** Keep every bullet, callout, pin note, and table row to one clear sentence (max 15 words). Never write multi-sentence paragraphs, and never drop subjects or verbs into unreadable fragments.
- **State each fact once.** Cut backstory, quotes, and repeated context.
- **Scannable landing screen.** Keep Tab 1 text outside the UI mockups under 200 words total.

## Filling each tab

- **Header bar:** One-line title, one-line root problem, scope tag (e.g., `v1 scope`), and open-decisions count badge.
- **Tab 1: Before & After (default view):**
  - **Render real UI inside `#before-ui` and `#after-ui`, never a text list.** Mock the actual screen, modal, form, Slack message, CLI block, or chat thread people touch.
  - **Pin problems directly on the UI.** On Before, place numbered red problem pins (`class="pin pin-problem"` with `data-pin="1"` and `data-note="..."`) right on each broken element, plus a short inline `.pin-tag` (e.g., `Rejects "$15"`). On After, place matching numbered green fix pins (`class="pin pin-fix"`) on the same spots.
  - **Pure backend changes (only when zero humans see any screen, chat, CLI, or alert):** Draw a clean visual node-and-arrow diagram using HTML boxes or inline `<svg>` inside `#before-ui` and `#after-ui`, with red `.pin-problem` badges on broken nodes and green `.pin-fix` badges on fixed nodes. Still never a bullet list.
  - **Trade-off strip:** Fill `Better` and `Worse` underneath with at most 3 short one-liners each.
- **Tab 2: How it works:** Fill only the sides that change (**User**, **Staff**, **Backend**). Delete untouched side cards. One short sentence per bullet.
- **Tab 3: Rollout & PRs:** One compact PR card per PR (PR number, target repo/env badge, one-line summary, short verify checklist, and touched file paths inside `<details>`). Fill **Skipped for v1** with item + short reason (one line each).
- **Tab 4: Decisions:** Numbered list (`1.`, `2.`, `3.`) of one-way choices only, each with a bold **Recommended** pick and one-line trade-off. List reversible choices already made in the compact list below.

# HTML plan spec

Build one HTML file with inline CSS and JavaScript. No external scripts, styles, or fonts, and no local server. Write every line in plain, spoken English using the fewest clear words.

## Look and feel

- Light mode, matching the real app's colors, font, borders, and spacing when planning changes to an existing app.
- Flat, scannable layout. Avoid nested cards inside cards.

## Required sections

1. **Header.** Goal in one line, root problem, honest solution score (`8/10` or `9/10`, plus what stops a 9 from being 10), and what this plan skips for v1.
2. **Before and after flow.** Side-by-side or toggle view of how the flow works now versus after (behavior and states, not visual theme styling).
3. **How it works.** Clear tabs or blocks for **User**, **Staff or admin**, and **Backend or agent**, plus how it compares to existing flows and what gets better or worse.
4. **Rollout and PR split.** Safe test path first (test channel or staging), verify steps, exact files to touch, and any gaps split into separate PRs or worktrees.
5. **Decisions.** Numbered list (`1.`, `2.`, `3.`) of one-way choices only, each with a recommended option. Note reversible choices already made in one short list.

## Check before sharing

- Zero external links or script errors.
- Every toggle and tab works at desktop width with no clipped or overlapping text.
- A non-tech teammate with zero prior context can read the whole plan in under 2 mins.
- Updated in place on revisions (no duplicate plan files).

# honeyWise

Agent skills by Honey, packaged as [Agent Skills](https://agentskills.io). Every skill follows the `*-like-honey` name pattern, like `ux-like-honey`, `ui-like-honey`, `report-like-honey`, and `write-like-honey`.

All skills here are manual-only (`disable-model-invocation: true`). Agents never run them on their own; you call them by name when you want them.

## Skills

### `ux-like-honey`

Read-only full-app UX audit and interactive before versus after HTML mockup. It reads your codebase, runs up to 12 parallel review subagents, and leaves your app code untouched.

- **Routes and nav.** Maps every page, tab, modal, and settings screen against real user jobs. Calls out duplicates, dead ends, and small things that make no sense.
- **Page and block tests.** Questions whether every page should exist at all, and whether each card, filter, or button earns its space.
- **Strict `/10` score targeting 8 to 9.** Scores every page Before and After on a fixed scale. If a proposed page scores under 8, it rethinks and cuts harder instead of faking the score.
- **KPI check.** Marks every metric `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD` and sets the KPI order per page.
- **Old and unused code.** Splits suspect code into dead, replaced, and needs live data check, with exact file paths.
- **Copy, tooltips, and global state.** Cuts obvious text, moves long rules into info tooltips, standardizes shared controls like date pickers, and writes one rule for what stays versus resets across pages.
- **Interactive HTML mockup.** Builds one offline HTML file matching your app's light-mode styles, with Before versus After toggles, clickable pins, and tabs for scores, KPIs, copy, state, and old code.

## Install

Install with [skills.sh](https://skills.sh):

```bash
npx skills add arjunkambj/honeyWise
```

To install globally and link to Claude Code and Antigravity:

```bash
npx skills add arjunkambj/honeyWise -g -a claude-code -a antigravity
```

## Use

Type `/ux-like-honey` in your coding agent and name the app or repo you want to audit. Attach screenshots or UX examples if you have a target look in mind.

# Audit rubric

Give each Step 1 subagent its matching sections and the output format below. Cite exact file paths for every item.

## 1. Routes and nav

List every sidebar link, nav item, tab, modal, and settings page.

- Walk real user jobs from start to end. Note duplicates, dead ends, and extra clicks.
- Cut, merge, or move any page that only exists because a feature shipped alone.
- Rethink sidebar labels, sidebar groups, page titles, breadcrumbs, command menu names, and router paths. Give each page one short, plain name across the router and the UI.
- List the router file to update and any old URLs that need redirects for every renamed, merged, or cut route.
- List small things that make no sense: wrong labels, pages missing from search, bad tab order, extra wrappers.

## 2. Page test, block test, and `/10` score

Question every page and every block on it.

- **Page test.** Should this page exist, or merge into another page?
- **Block test.** Does this card, filter, or button earn its space?

Score every page and the whole app out of 10 for Before and After:

- **1 to 3.** Broken, confusing, or should be cut.
- **4 to 5.** Works, buried in clutter, dead ends, or mixed patterns.
- **6 to 7.** Usable, still has extra clicks, weak layout, or small bugs.
- **8.** Clear job, clean layout, no dead ends, shared controls, clean copy.
- **9.** Simple flow where every item earns its spot and cutting more breaks it.
- **10.** Never give 10 without live user testing.

Every kept page in After must target **8 to 9**. If a proposed page lands under 8, rethink and cut deeper. For every 9, say what stops it from being 10.

## 3. KPI check

List every KPI tile, big number, chart, and table total.

- Ask if the user cares about this number on this page and if it leads to an action.
- Flag vanity numbers, duplicates across pages, confusing math, and mismatched date ranges.
- Mark each metric `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`, and set the final KPI order per page.

## 4. Old and unused code

Check routes and components against docs, backend, shared packages, flags, and git history. Group into three lists:

1. **Dead.** Unreachable routes, unused components, or always-off flags safe to delete.
2. **Replaced.** Old versions replaced by a newer flow, like old reports replaced by a wiki.
3. **Check live data.** Live pages that look unused in code and need a database check first.

Estimate lines of code to remove where you can.

## 5. Copy and tooltips

Rethink every page description, subtitle, helper text, and tooltip. Never add or keep no-brainer explanations. Sort items into four lists:

1. **Delete.** Obvious descriptions, subtitles, and no-brainer text that repeats the title or states the obvious.
2. **Rewrite or move to info tooltip.** Keep a description only when it adds real meaning, or move long rules and math into an info icon tooltip.
3. **Add tooltip.** Short codes, jargon, or icon-only buttons with no hover text.
4. **Pull out or fix.** Key facts hidden in hover text, plus broken or clipped tooltips.

## 6. Shared controls and global state

Find controls and state that drift across pages.

- Use one shared component for repeated controls like filters, pickers, tables, and modals.
- If the app has date pickers, replace tabbed or one-off pickers with one shared dropdown picker: quick presets, calendar, start and end dates, timezone, and Apply.
- Write one state rule: what stays when changing pages, like date range, workspace, or brand, and what resets, like table search, page number, or local filters.
- Flag pages that break these rules.

## 7. Keyboard shortcuts

Hunt for every keyboard listener, hotkey config, and command menu in the codebase.

- Flag broken shortcuts, duplicate keys, conflicts with browser or OS defaults, and shortcuts that fire while typing in an input.
- Add shortcuts that make sense for repeated actions like search, navigation, modals, filters, save, undo, and list rows. Skip rare actions.
- Use standard keys users know. Show each shortcut in a tooltip, command menu, or `?` help modal.
- Mark each shortcut `KEEP`, `FIX`, `CUT`, or `ADD`, with its scope and exact file paths for existing shortcuts.

## Subagent output format

Return these six short sections with exact file paths:

1. **Files covered.** Audited routes and source files.
2. **Before score.** Score out of 10 and main flaws.
3. **Page and block calls.** `KEEP`, `CUT`, `MERGE`, or `MOVE`, plus After score out of 10. For any rename, list Before and After route path, sidebar label, page title, router file, and redirect.
4. **Small bugs.** Things that make no sense.
5. **KPI calls.** Every metric verdict on the page.
6. **Copy, controls, state, shortcuts, and old code.** All hits in those five areas.

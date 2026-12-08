# HTML mockup spec

Build one HTML file with inline CSS and JavaScript. No external links and no local server.

## Look and feel

Read the app's real CSS and design tokens first. Match its light-mode colors, borders, font, spacing, and icons so it looks like the real app. Match any screenshots the user shared.

## Required parts

1. **Before versus after toggle.** Flip every screen preview between current and proposed layouts.
2. **Highlights toggle.** Show numbered clickable pins on every changed, cut, or merged part. Clicking a pin shows what changed and why.
3. **Screen previews.** Show the main shell and key pages in Before and After, with working nav, shortcuts, and shared controls like the dropdown date picker when the app uses dates.
4. **Scorecard tab.** Every page with Before `/10`, After `/10` targeting 8 to 9, change, and main reason, plus overall score. Mark cut or merged pages clearly. For renamed pages, show Before and After route path, sidebar label, page title, and needed redirects.
5. **KPI tab.** Filterable list of every KPI with page, name, call from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`, and one-line reason.
6. **Copy and state tab.** The four copy and tooltip lists next to the stays versus resets global state table.
7. **Old code tab.** The three unused-code lists with file paths and lines to cut.
8. **Shortcuts tab.** Every existing and proposed shortcut with keys, action, scope, call from `KEEP`, `FIX`, `CUT`, or `ADD`, where to show the hint, and file path for existing shortcuts.

## Check before sharing

- Zero external scripts, styles, or fonts.
- Every tab, toggle, pin, filter, shortcut, and control works with zero script errors.
- Every kept page scores 8 to 9 honestly, with zero 10s.
- Clean layout at desktop width with no overlapping pins or cut-off menus.

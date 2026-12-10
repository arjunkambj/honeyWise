# HTML mockup spec

Build one self-contained light-mode HTML file with inline CSS and JavaScript. Leave zero external links, fonts, or scripts, and require no local server.

## Look and feel

- Read the app's real CSS and design tokens first. Match its light-mode colors, borders, font, spacing, and icons so it looks like the real app. Match any screenshots the user shared.
- Keep surfaces flat and clean (`Inter` fallback stack, neutral ink capped at 800, zero drop shadows, `6px` to `8px` corners, `py < px` on buttons/tabs/rows, `tabular-nums` on numbers).
- Keep all labels, pin notes, and table reasons to one short, complete plain sentence (no walls of text).

## Required parts

1. **Before vs After toggle:** Flip every screen preview between current and proposed layouts.
2. **Highlights toggle:** Show numbered clickable pins on every changed, cut, or merged part. Clicking a pin shows what changed and why.
3. **Screen previews:** Show the main shell and key pages in Before and After, with working nav, shortcuts, and shared controls like the dropdown date picker when the app uses dates.
4. **Scorecard tab:** Every page with Before status, After status, action (`KEEP`, `CUT`, `MERGE`, `RENAME`), and one-line reason. For renamed pages, show Before and After route path, sidebar label, page title, and needed redirects.
5. **KPI tab:** Filterable list of every KPI with page, name, call (`KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`), and one-line reason.
6. **Copy and state tab:** The four copy and tooltip lists next to the stays-vs-resets global state table.
7. **Old code tab:** The three unused-code lists with file paths and estimated lines to cut.
8. **Shortcuts tab:** Every existing and proposed shortcut with keys, action, scope, call (`KEEP`, `FIX`, `CUT`, or `ADD`), where to show the hint, and file path for existing shortcuts.

## Check before sharing

Run the validator script and fix every failure:

```bash
node <skill-dir>/scripts/check-mockup-html.mjs <path/to/mockup.html>
```

Also verify visually at desktop width that every tab, toggle, pin, filter, shortcut, and control works with no overlapping pins or clipped menus.

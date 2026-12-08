# Interactive HTML mockup specification

Build one self-contained HTML file with no external runtime dependencies and no local server required.

## Visual fidelity

- Read the app's real stylesheet and design tokens first. Match its colors, typography, spacing, borders, and radius in light mode so the mockup looks like the actual product.
- Use the app's existing light-mode colors, neutral borders, and real icon set.

## Required controls and views

1. **Before versus after toggle.** Switch every screen preview between the current app layout and the proposed layout in place.
2. **Element audit highlights toggle.** Overlay numbered clickable callout pins on each changed, cut, merged, or questioned element. Clicking a pin explains what changed and why.
3. **Interactive screen previews.** Render the primary app shell and key routes in both before and after states, including a working preview of the shared `DateRangePicker` dropdown and navigation changes.
4. **UX scorecard tab.** Table of every page with its current score out of 10, proposed score out of 10, delta, and top reason, plus the overall app score.
5. **KPI audit tab.** Filterable table of every audited KPI with page, metric name, verdict from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`, and one-line reason.
6. **Copy, tooltips, and global state tab.** The four copy and tooltip buckets alongside the route-persistence and route-reset global state table.
7. **Legacy cut list tab.** The three-tier legacy breakdown for definitely dead code, superseded legacy code, and items needing production usage verification, with file paths and removable scope.

## Presentation

Render the mockup inline using the environment's HTML preview tool when available, and return the absolute path to the standalone HTML file.

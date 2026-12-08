# Interactive HTML mockup specification

Build one self-contained HTML file with inline CSS and JavaScript, zero external runtime dependencies, and no local server required.

## Visual fidelity

Read the app's real stylesheet and design tokens first. Match its light-mode background, card colors, borders, typography, spacing, radius, and icon style so the mockup looks like the actual product. Match any reference screenshots the user supplied.

## Required controls and views

1. **Before versus after toggle.** Switch every screen preview between the current app layout and the proposed layout in place.
2. **Element audit highlights toggle.** Overlay numbered clickable callout pins on each changed, cut, merged, or questioned element. Clicking a pin opens a concise note explaining what changed and why.
3. **Interactive screen previews.** Render the app shell and key routes in both Before and After states, with working previews of the proposed navigation and standardized shared controls, such as the dropdown `DateRangePicker` when the app uses dates.
4. **UX scorecard tab.** Table of every page showing Before `/10`, After `/10` targeting 8 to 9, delta, and the top reason for the jump, plus the overall Before and After app score. Highlight any page cut or merged away.
5. **KPI audit tab.** Filterable table of every audited KPI with page, metric name, verdict from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`, and a one-line reason.
6. **Copy, tooltips, and global state tab.** The four copy and tooltip buckets beside the global state table showing what persists versus resets across routes.
7. **Legacy cut list tab.** The three-tier legacy table with file paths and estimated removable lines of code.

## Self-check before delivery

Verify the generated HTML before presenting it:

- Zero external script, stylesheet, or font URLs required to render cleanly.
- Every tab, Before versus after toggle, callout pin, KPI filter, and interactive shared control works with zero JavaScript console errors.
- Every kept page in the scorecard reaches 8 to 9 out of 10 honestly, with zero 10 out of 10 scores.
- Layout stays clean at desktop width with zero overlapping pins or clipped popovers.

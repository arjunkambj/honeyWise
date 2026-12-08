# Audit rubric

Pass the relevant sections of this rubric to each parallel research subagent in Step 1. Every finding must cite exact file paths and concrete UI elements.

## 1. Routes and information architecture

Map every top-level navigation item, sidebar link, tab, sub-tab, modal, and settings page.

- Walk real user jobs end to end across screens. Log duplicate places where the same object appears, dead ends between connected workflows, and unnecessary clicks.
- Cut, merge, or move any screen that exists only because a feature shipped in isolation.
- Find every small papercut that makes no sense, including mismatched labels, orphan pages missing from search or command palettes, broken tab orders, and redundant wrappers.

## 2. Element interrogation and UX scorecard

Question every page and every major UI block on that page.

- **Page test.** Ask whether this page should exist at all, or whether it should merge into another screen.
- **Element test.** Ask whether this control, card, filter, or section earns its space here.
- **Scoring.** Rate every page out of 10 for its current state and its projected state after fixes. Grade strictly with zero inflation, and compute one overall app score out of 10.

## 3. KPI audit

List every KPI tile, hero number, sparkline, chart, and table summary across the app.

- Test each metric against the target user. Ask whether this person cares about this number on this screen and whether it drives a concrete action.
- Flag vanity numbers, duplicate metrics shown in multiple places, confusing ratios, and mismatched time windows.
- Assign one verdict to every metric, chosen from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`.
- Define the final KPI hierarchy for each page.

## 4. Legacy and unused features

Check frontend routes and components against product docs, backend endpoints, shared packages, feature flags, and git history.

Classify every suspect feature into one of three buckets:

1. **Definitely dead.** Unreachable routes, zero-reference components, or static always-off flags safe to delete now.
2. **Superseded legacy.** Older generations replaced by a newer workflow, such as old report pages replaced by a wiki.
3. **Verify production usage.** Live routes or widgets that look unused in code but need a database or analytics check before removal.

Estimate removable lines of code where possible.

## 5. Copy and tooltip audit

Sort every helper text block, subtitle, description, and tooltip into four buckets:

1. **Delete.** Obvious descriptions and tautologies that repeat the heading or control label.
2. **Demote to info tooltip.** Verbose rules, formulas, or edge-case explanations that clutter the layout and belong inside an info icon tooltip.
3. **Add missing tooltip.** Cryptic abbreviations, technical terms, and icon-only controls that lack hover explanation.
4. **Promote or fix.** Critical facts wrongly buried inside hover tooltips, plus broken, clipped, or click-blocking tooltip components.

## 6. Shared controls and global state

Audit recurring controls and cross-route state for drift.

- Standardize inconsistent controls onto one shared component. Replace tabbed date pickers and ad-hoc range inputs with one shared dropdown `DateRangePicker` that includes quick presets, a calendar, start and end inputs, a timezone selector, and an Apply button.
- Define one explicit global state contract. List which state persists when switching routes, such as selected date range, active workspace, or brand. List which state resets on route change, such as table search, pagination, or local filters.
- Flag any route that silently resets global state or ignores the shared control.

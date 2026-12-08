# Audit rubric

Pass the matching sections of this rubric and the return format below to every parallel subagent in Step 1. Every finding must cite exact file paths and concrete UI elements.

## 1. Routes and information architecture

Map every top-level nav item, sidebar link, tab, sub-tab, modal, and settings page.

- Walk real user jobs end to end across screens. Log duplicate places where one object appears, dead ends between connected steps, and extra clicks.
- Cut, merge, or move any screen that exists only because a feature shipped in isolation.
- Log every small papercut that makes no sense, including mismatched labels, orphan pages missing from search or command palettes, broken tab orders, and redundant wrappers.

## 2. Element test and `/10` scoring scale

Challenge every page and every major UI block on it.

- **Page test.** Ask whether this page should exist at all, or whether it should merge into another screen.
- **Element test.** Ask whether this control, card, filter, or section earns its space here.

Rate every page and the overall app out of 10 in both Before and After states using this fixed scale:

- **1 to 3.** Broken, confusing, or should not exist.
- **4 to 5.** Works on paper, buried in clutter, dead ends, or conflicting patterns.
- **6 to 7.** Usable, still carries extra clicks, weak hierarchy, or obvious papercuts.
- **8.** Clear primary job, sharp hierarchy, zero dead ends, consistent controls, clean copy.
- **9.** Effortless flow where every remaining element earns its place and removing anything else breaks the job.
- **10.** Reserved for live user-validated designs. Never award 10 in a static audit.

**Target bar.** Every kept page in the After design must target **8 to 9 out of 10**. If a proposed redesign still lands below 8, rethink it by cutting deeper or merging screens rather than accepting a mild patch. For every 9, state the remaining constraint that keeps it below 10.

## 3. KPI audit

List every KPI tile, hero number, sparkline, chart, and table summary across the app.

- Test each metric against the actual user. Ask whether this person cares about it on this screen and whether it drives an action.
- Flag vanity numbers, duplicate metrics repeated across screens, confusing ratios, and mismatched time windows.
- Assign one verdict per metric from `KEEP`, `CUT`, `MERGE`, `REPLACE`, or `ADD`, and define the clean KPI hierarchy for each page.

## 4. Legacy and unused features

Check frontend routes and components against product docs, backend endpoints, shared packages, feature flags, and git history. Sort every suspect item into three buckets:

1. **Definitely dead.** Unreachable routes, zero-reference components, or static always-off flags safe to delete now.
2. **Superseded legacy.** Older generations replaced by a newer workflow, such as old report pages replaced by a wiki.
3. **Verify production usage.** Live routes or widgets that look unused in code but need a database or analytics check before removal.

Estimate removable lines of code where possible.

## 5. Copy and tooltip audit

Sort every subtitle, helper block, description, and tooltip into four buckets:

1. **Delete.** Obvious descriptions and tautologies that repeat the heading or label.
2. **Demote to info tooltip.** Long rules, formulas, or edge-case explanations that clutter the layout and belong inside an info icon tooltip.
3. **Add missing tooltip.** Cryptic abbreviations, jargon, and icon-only controls that lack hover explanation.
4. **Promote or fix.** Important facts wrongly buried inside hover tooltips, plus broken, clipped, or click-blocking tooltip components.

## 6. Shared controls and global state

Audit recurring controls and cross-route state for drift.

- Standardize inconsistent controls onto one shared component across all routes, covering filters, selectors, tables, and modals.
- Where the app uses date pickers, replace tabbed date pickers and ad-hoc range inputs with one shared dropdown `DateRangePicker` that includes quick presets, a calendar, start and end inputs, a timezone selector, and an Apply button.
- Write one explicit global state contract. Name what persists across route changes, such as active date range, workspace, or brand. Name what resets on route change, such as table search, pagination, or local filters.
- Flag every route that silently resets global state or bypasses a shared control.

## Subagent return format

Require every Step 1 subagent to return concise structured sections using exact file paths:

1. **Routes and files covered.** List every audited route and source file path.
2. **Before score.** Rate `/10` and name the top failure reasons.
3. **Page and element verdicts.** Mark each item `KEEP`, `CUT`, `MERGE`, or `MOVE`, with a proposed After `/10` score.
4. **Papercuts.** List small things that make no sense.
5. **KPI verdicts.** List every metric verdict where the route shows metrics.
6. **Copy, controls, state, and legacy.** List hits across those four cross-cutting areas.

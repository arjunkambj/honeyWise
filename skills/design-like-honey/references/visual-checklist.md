# Design and craft checklist

General UI guidance and design engineering basics. Always follow the project's existing design system first; use these defaults when polishing or starting fresh.

## Job-first checks

- **Dashboard or app UI:** Put key numbers and primary actions where the eye lands first. Keep only the controls the screen needs (no tabs duplicating the sidebar, no filters on tiny lists). Show actions clearly instead of hiding behind hover; make switches act immediately without confirm pop-ups.
- **Landing or marketing page:** Make the headline, real product visual, and primary CTA clear above the fold. Back claims with real proof instead of generic 3-equal-card rows or placeholder boxes.
- **Report or doc UI:** Make takeaways scannable in seconds for non-tech readers. Pair numbers with clean visuals, hide empty or 0% charts, and keep width consistent across pages.
- **Forms and onboarding:** Group related fields cleanly, keep focused inputs calm, and show clear inline errors and progress.

## Visual defaults (when not set by the repo)

- **Shades, not one fixed palette.** Any clean neutral palette (`stone`, `zinc`, `neutral`, `slate`). Cap main text at `800` (skip harsh `#000`), primary buttons around `700` with crisp white text, secondary text at `600`/`500`. Use muted semantic colors (green, amber, rose) that fit the palette.
- **No shadows unless asked.** Remove unneeded drop shadows proactively.
- **No borders unless asked.** Follow the repo's border style if it has one; otherwise separate sections with subtle surface fills, whitespace, or thin hairlines instead of boxes inside boxes.
- **No `rounded-full` capsules.** Use consistent `rounded-md` (`6px` to `8px`) corners on buttons, tabs, badges, and nav rows. Keep `rounded-full` for actual circles (dots, switches, round avatars).
- **Fonts and weights.** Default UI font is **Inter** (`-webkit-font-smoothing: antialiased`). Stick to `400` and `500` weights in app UI; never bold or semibold active nav items.

## Spacing and alignment

- **`py` always less than `px`.** Applies to buttons, tabs, badges, nav rows, inputs, sidebars, and panels (like `py-1.5 px-3`). Size rows with padding, never a fixed tall `height` that bloats vertical padding.
- **Tight heading gaps.** Keep heading-to-subheading gaps tight (`gap-0.5` or `gap-1.5`, not loose `gap-1` or `gap-2`), with a bigger, consistent gap before content or the next section.
- **Aligned KPIs.** Keep KPI labels and values at the same size and baseline across columns. Show deltas as clean colored text rather than puffy pill blobs.
- **Edge and overflow check.** Check long titles, narrow viewports, tables, tooltips, and dropdowns so nothing wraps awkwardly, clips, or overlaps.

## Design engineering craft

- **Button press.** `transition-transform duration-100 ease-out active:scale-[0.97]` (`transform` only, never `all`; skip on disabled buttons; respect `prefers-reduced-motion`).
- **Hover restraint.** Instant hover (no transition) on frequent nav rows, lists, and menus. First tooltip waits `400ms` to `700ms`; neighbor tooltips open at once.
- **Interruptibility.** Use CSS transitions (or springs for gestures) on drawers, menus, and sheets instead of keyframes. Never block clicks mid-motion (`isAnimating` / `pointer-events: none`).
- **Nested border radius.** Set `inner radius = outer radius - inset` (padding plus border width) so nested corners share one curve.
- **Optical alignment.** Shave a few px off icon-side button padding and nudge asymmetrical icons (`1px`) so they look centered to the eye.
- **Tabular numbers.** Set `font-variant-numeric: tabular-nums` and right-align numeric columns on KPIs, prices, dates, and tables.
- **Image and avatar outlines.** Use `outline-1 -outline-offset-1 outline-black/10` instead of a border so pale images and avatars hold a clean edge without shifting layout.
- **Scroll fades.** Fade only the edge with more content (`mask-image`) and hide noisy scrollbars on horizontal scrolling rows.
- **HTML background.** Paint `html` with `--background` so overscroll bounce never flashes white.

## Anti-slop bans

- `rounded-full` oval tabs, buttons, or puffy delta pills
- Redundant controls (duplicate tabs, filters on tiny lists, underline tabs, segmented bars)
- Generic 3-equal-card grids, alternating boilerplate rows, or rainbow stacked progress bars
- Meta labels ("SECTION 01"), emoji bullets, random accent-colored headline words, all-caps label spam, or identical fade-up scroll animations on every block
- Fake placeholder cards or empty 0% charts
- Dropping useful working controls during a redesign

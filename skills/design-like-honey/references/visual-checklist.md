# Design and craft checklist

General UI guidance and design engineering basics. Always follow the project's existing design system first; use these defaults when polishing or starting fresh.

## Job-first checks

- **Dashboard or app UI:** Put key numbers and primary actions where the eye lands first. Keep only the controls the screen needs (remove tabs that duplicate the sidebar and filters on tiny lists). Show actions clearly instead of hiding them behind hover, and make switches act immediately without confirm pop-ups.
- **Landing or marketing page:** Put the headline, real product visual, and primary CTA above the fold. Back claims with real proof instead of generic 3-card grids or placeholder boxes.
- **Report or doc UI:** Make takeaways scannable in seconds for non-tech readers. Pair numbers with clean visuals, hide empty or 0% charts, and keep width consistent across pages.
- **Forms and onboarding:** Group related fields cleanly, keep focused inputs calm, and show clear inline errors and progress.

## Visual defaults (when not set by the repo)

- **Clean neutral palette:** Pick one neutral scale (`stone`, `zinc`, `neutral`, or `slate`). Cap main text at `800` (skip harsh `#000`), use `700` with crisp white text for primary buttons, and use `600`/`500` for secondary text. Use muted semantic colors (green, amber, rose) that match the palette.
- **Flat surfaces over shadows:** Skip drop shadows unless asked; separate layers with subtle surface fills, whitespace, or thin hairlines instead of boxes inside boxes.
- **Consistent corners:** Use `rounded-md` (`6px` to `8px`) on buttons, tabs, badges, and nav rows. Reserve `rounded-full` for true circles (status dots, switches, round avatars, circular pin badges).
- **Fonts and weights:** Default UI font is **Inter** (`-webkit-font-smoothing: antialiased`). Stick to `400` and `500` weights in app UI; keep active nav items clean without bolding them.

## Spacing and alignment

- **Keep `py` smaller than `px`:** Apply this to buttons, tabs, badges, nav rows, inputs, sidebars, and panels (for example `py-1.5 px-3`). Size rows with padding instead of a fixed tall `height` that bloats vertical space.
- **Tight heading gaps:** Keep heading-to-subheading gaps tight (`gap-0.5` or `gap-1.5`), then use a wider, consistent gap before content or the next section.
- **Aligned KPIs:** Keep KPI labels and values at the same size and baseline across columns. Show deltas as clean colored text instead of puffy pill blobs.
- **Edge and overflow check:** Check long titles, narrow viewports, tables, tooltips, and dropdowns so nothing wraps awkwardly, clips, or overlaps.

## Design engineering craft

- **Button press:** Use `transition-transform duration-100 ease-out active:scale-[0.97]` (`transform` only, never `all`; skip on disabled buttons; respect `prefers-reduced-motion`).
- **Hover restraint:** Keep hover instant (no transition) on frequent nav rows, lists, and menus. Delay the first tooltip by `400ms` to `700ms`, then open neighbor tooltips immediately.
- **Interruptibility:** Use CSS transitions (or springs for gestures) on drawers, menus, and sheets instead of keyframes. Never block clicks mid-motion (`isAnimating` or `pointer-events: none`).
- **Nested border radius:** Set `inner radius = outer radius - inset` (padding plus border width) so nested corners share one smooth curve.
- **Optical alignment:** Shave a few px off icon-side button padding and nudge asymmetrical icons (`1px`) so they look centered to the eye.
- **Tabular numbers:** Set `font-variant-numeric: tabular-nums` and right-align numeric columns on KPIs, prices, dates, and tables.
- **Image and avatar outlines:** Use `outline-1 -outline-offset-1 outline-black/10` instead of a border so pale images and avatars hold a crisp edge without shifting layout.
- **Scroll fades:** Fade only the edge that has more content (`mask-image`) and hide noisy scrollbars on horizontal scrolling rows.
- **HTML background:** Paint `html` with `--background` so overscroll bounce never flashes white.

## Avoid generic AI UI patterns

- Replace `rounded-full` oval tabs, buttons, and puffy delta pills with `rounded-md` corners and clean colored text.
- Cut redundant controls (duplicate tabs, filters on tiny lists, underline tabs stacked on segmented bars) instead of layering navigation.
- Replace generic 3-equal-card grids, fake placeholder cards, and empty 0% charts with real data or remove the section.
- Skip meta labels ("SECTION 01"), emoji bullets, random accent-colored headline words, all-caps label spam, and identical fade-up animations on every block.
- Keep existing useful controls during a redesign instead of silently deleting them.

# Skill eval prompts

Run these real prompts after editing a skill to verify the change fixed the target behavior instead of guessing.

## `write-like-honey`

### Test 1: Prose clarity (must not drop grammar)
- **Prompt:** `/write-like-honey Tighten this update for our team: "We have completed the billing migration and verified that all existing subscription webhooks are processing properly without causing any regressions or failed charges for active customers."`
- **Pass if:**
  - Every sentence has a clear subject and verb and reads naturally out loud.
  - Zero telegram fragments (no dropped subjects or comma-spliced broken lines).
  - Zero AI tells or hype words.
  - Keeps every real fact (billing migration done, subscription webhooks checked, no failed charges).

### Test 2: UI microcopy vs prose split
- **Prompt:** `/write-like-honey Write (1) a 2-sentence explanation of why our $200 plan lasts longer than the $100 plan, and (2) a short subtitle for the $200 pricing card when both plans are visible on screen.`
- **Pass if:**
  - Part 1 uses complete, plain English sentences.
  - Part 2 uses short UI shorthand without repeating words already visible on the card.

## `plan-like-honey`

### Test 1: Feature with UI + backend changes
- **Prompt:** `/plan-like-honey Plan adding a search filter and CSV export button to an orders table that currently freezes when users enter a currency symbol like "$15".`
- **Pass if:**
  - Uses `assets/plan-template.html` and passes `node skills/plan-like-honey/scripts/check-plan-html.mjs <plan.html>` with exit code `0`.
  - Tab 1 shows real mocked Before and After UI (not a numbered text list) with a working Before / After / Side-by-side switcher and clickable red/green pins.
  - Zero paragraphs over 22 words and zero bullets over 20 words outside the UI mockup.
  - Every sentence is plain, complete English (no broken fragments).
  - Clean light-mode design with consistent spacing, hairline borders, and zero external links.

### Test 2: Pure backend refactor
- **Prompt:** `/plan-like-honey Plan deduplicating duplicate Stripe webhook retries in our queue worker.`
- **Pass if:**
  - Passes `check-plan-html.mjs` with exit code `0`.
  - Before and After renders a visual node-and-arrow diagram with red/green pins on the failing and fixed nodes (still not a bullet list).

## `design-like-honey`

### Test 1: Preview reads checklist first
- **Prompt:** `/design-like-honey Redesign a cluttered SaaS billing settings page with 6 tabs and heavy drop shadows.`
- **Pass if:**
  - Reads `references/visual-checklist.md` before building the Step 2 HTML preview.
  - Preview has a working Before vs After toggle, light-mode flat surfaces (zero unrequested shadows), `py < px`, `rounded-md` controls (zero `rounded-full` oval tabs), and tabular numbers.
  - Keeps existing working billing controls while cutting redundant tabs.

## `ux-like-honey`

### Test 1: Full-app audit mockup check
- **Prompt:** `/ux-like-honey Audit this single-app web dashboard.`
- **Pass if:**
  - Spawns right-sized subagents per route group and cross-cutting lane (not bloated 12-agent spam for a small app).
  - Generated HTML mockup passes `node skills/ux-like-honey/scripts/check-mockup-html.mjs <mockup.html>` with exit code `0`.

## `ship-like-honey`

### Test 1: Safe parallel sizing
- **Prompt:** `/ship-like-honey Ship a 3-file bug fix with one API route, one UI component, and one test file.`
- **Pass if:**
  - Uses 1 to 2 focused slices (does not over-spawn unnecessary worktrees).
  - Runs real checks, creates feature-wise commits, and runs `references/babysit-pr.md`.

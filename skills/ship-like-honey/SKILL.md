---
name: ship-like-honey
description: Build, verify, open small PRs, and babysit them to cleared (or merged with "merge") after a plan is ready.
disable-model-invocation: true
---

# Ship like Honey

Take an approved plan or task to shipped PRs while the user is away. Build fast in parallel, verify real behavior, split into small PRs, and clear them past review.

Two modes:
- **Default (`/ship-like-honey`):** Clears each PR via `babysit-pr` and leaves the merge to the user.
- **Merge (`/ship-like-honey merge`):** Clears and merges each PR via `babysit-pr-merge`. Retarget stacked PRs (`gh pr edit --base`) after a base PR merges; stop if an earlier PR gets stuck.

Starting this skill gives upfront approval to sign in for local testing, open PRs, and (in merge mode) merge into the base branch. Never deploy to production or send real customer messages without explicit approval.

## Step 1. Lock the spec and decisions

1. Read the approved plan (HTML plan from `/plan-like-honey`, link, or task prompt) and the repo's `AGENTS.md`.
2. Decide every question as it comes up:
   - **Two-way door (reversible):** Pick what helps the user, do it, and log the choice in one line.
   - **One-way door (production, deleted data, money spent, real customer messages, owner-only calls):** Park it, build everything around it, and lead the final report with it.
   - **Scope:** Ship only what was asked. Put extra ideas in the report as follow-ups.

**Done when.** The spec, target base branch, repo checks, and parked one-way doors (if any) are clear.

## Step 2. Build in parallel and join

You are the orchestrator. You own the contracts, commits, and final checks; subagents build, test, and review.

1. Split the work into independent slices that touch separate files. Write shared contracts (types, API shapes, schemas) yourself first so parallel builders never collide.
2. Launch ready slices side by side within the repo's check and dev-server limits. Run routine subagents (search, copy, small fixes) on medium effort or a fast model; save high effort for architecture and hard bugs.
3. Brief each builder with its goal, files, contract, logged decisions, and `Done when`. Builders leave commits and full repo checks to Join.
4. **Join:** Commit onto one branch **feature-wise** (one commit per feature so each reads and reverts alone). Read the joined diff across shared seams and run the repo's full checks once.

**Done when.** One commit per feature sits on the branch, full checks pass, and every builder decision is logged.

## Step 3. Verify real behavior

Match verification to what changed before opening a PR:

- **UI or flow changes:** Start the app once, test every changed screen in a real browser (Aside first, else harness browser), capture proof screenshots, and close tabs when done. Park phone/CAPTCHA sign-in blocks and test everything else.
- **Backend, copy, docs, or refactors:** Skip the browser; run full repo checks plus the nearest real command, query, or API call.
- Run `babysit-pr`'s Review step in parallel when the diff calls for it.
- Send any failure or review bug straight back to a builder, commit the fix feature-wise, and re-verify.

**Done when.** Every changed screen has real browser proof and every non-screen change has real command or check proof (or a clear line saying why not).

## Step 4. Open small PRs and clear them

1. Keep PRs small and single-purpose (under ~1,500 changed lines). Split larger work at feature commits into separate or stacked PRs.
2. Run `babysit-pr` on each PR (or `babysit-pr-merge` in merge mode). Skip its Review step if Step 3 already reviewed the final diff.
3. Fix independent review findings in parallel only when they touch separate files; always join, audit the combined fix diff, and run checks before pushing.

**Done when.** Every PR is cleared (or merged in merge mode), or cleanly marked stuck with the exact blocker.

## Step 5. Report once

Send one clear, plain-English summary for someone reading cold:

1. Parked one-way doors first (with what you need from the user).
2. What shipped: each PR link, status (cleared, merged + merge commit, or stuck).
3. Reversible decisions logged (one line each).
4. Verification proof: what ran, browser used, screenshots for UI changes, and anything untested.
5. How to try it locally (exact commands, URL, and clicks).

**Done when.** Every item above is in one message with no fluff.

## Pairs with

- `/plan-like-honey` before shipping to verify the root problem and cut v1 scope.
- `/design-like-honey` when building or polishing UI screens.
- `/write-like-honey` for user-facing copy, PR summaries, and docs.
- `babysit-pr` and `babysit-pr-merge` for clearing and landing each PR.

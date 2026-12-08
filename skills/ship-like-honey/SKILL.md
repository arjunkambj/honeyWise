---
name: ship-like-honey
description: Fast parallel build, real verification, small PRs, and PR babysitting to cleared (or merged with "merge") after a plan is ready.
disable-model-invocation: true
---

# Ship like Honey

Take an approved plan or task to shipped PRs while the user is away. Go as wide and fast as safely possible (parallel worktrees and up to 20 agents), verify real behavior, split into small PRs, and babysit every PR until cleared. Works on any repo and any model.

## Modes

- **Default (`/ship-like-honey`):** Build, verify, open PRs, and babysit until cleared via [`references/babysit-pr.md`](references/babysit-pr.md). Merge stays with the user.
- **Merge (`/ship-like-honey merge`):** Same flow, then merge each cleared PR at its exact head SHA. Retarget stacked PRs (`gh pr edit --base`) as each base lands; stop if an earlier PR gets stuck.
- **PR only (`/ship-like-honey pr` or `/ship-like-honey pr merge`):** Skip to [`references/babysit-pr.md`](references/babysit-pr.md) for the current branch or PR.

Starting this skill gives upfront approval to sign in for local testing, open PRs, and (in merge mode) merge into the target base branch. Never deploy to production, delete live data, spend money, or message real customers without explicit approval.

## Step 1. Sync base, lock spec, and triage doors

1. Read the approved plan (from `/plan-like-honey`, link, or prompt) and the repo's `AGENTS.md` or `CLAUDE.md` for base branch, checks, and conventions.
2. Fetch and start from the latest base branch so you never build on stale code.
3. Decide every question as it comes up:
   - **Two-way door (reversible):** Pick what helps the user, do it, and log the choice in one line.
   - **One-way door (production, deleted data, money spent, real customer messages, owner-only calls):** Park it, build everything around it, and lead the final report with it.
   - **Scope:** Ship only what was asked. Put extra ideas in the report as follow-ups.

**Done when.** Latest base is synced, target branch and repo checks are known, and any one-way doors are parked.

## Step 2. Build fast in parallel (up to 20 agents)

You are the orchestrator. You hold the plan, shared contracts, commits, and final checks; subagents build, test, and review.

1. Split work into independent slices that own separate files. Write shared contracts (types, API shapes, schemas) yourself first so parallel builders never collide.
2. Go wide: launch independent slices side by side (**up to 20 parallel agents**, using isolated worktrees when parallel edits, builds, or independent PRs would collide), respecting the repo's dev-server and check-lock limits.
3. Right-size effort for speed: use fast/medium effort for routine searches, copy, small fixes, and PR checks; save high effort for architecture, contracts, and hard bugs.
4. Keep waves moving: brief each builder with its goal, files, contract, logged decisions, and `Done when`. Start waiting slices the second their inputs land. Builders leave commits and repo-wide checks to Join.
5. **Join:** Commit **feature-wise** (one commit per feature so each reads and reverts alone). Read the joined diff across every shared seam and run the repo's full checks once.

**Done when.** Feature-wise commits sit on the branch(es), shared seams are checked, full repo checks pass, and every decision is logged.

## Step 3. Verify real behavior

Match verification to what changed before opening a PR:

- **UI or flow changes:** Start the app once, test every changed screen in a real browser (user's preferred browser tool first, else harness browser), capture proof screenshots, and close tabs when done. Park phone/CAPTCHA sign-in blocks and test the rest.
- **Backend, copy, docs, or refactors:** Skip the browser; run full repo checks plus the nearest real command, query, or API check.
- Run a **fresh-eyes review** (another model if available, else a fresh read-only subagent with diff and repo rules only) on large or cross-cutting diffs in parallel with testing.
- Send failures straight back to a builder, commit fixes feature-wise, and re-verify.

**Done when.** Every changed screen has browser proof and every non-screen change has real command or check proof (or a clear line saying why not).

## Step 4. Split small PRs and babysit to cleared (or merged)

Read [`references/babysit-pr.md`](references/babysit-pr.md) first.

1. Keep PRs small and single-purpose (aim under ~1,500 changed lines). Split larger work at feature commits into separate or stacked PRs.
2. Run [`references/babysit-pr.md`](references/babysit-pr.md) on every PR (with its Merge step in `merge` mode). Skip its pre-PR review if Step 3 already reviewed the final diff.
3. In `merge` mode, pull latest base and clean up merged local branches and worktrees you created once landed.

**Done when.** Every PR is cleared (or merged in merge mode), or explicitly handed over as stuck with the exact blocker.

## Step 5. Report once

Send one plain-English summary for someone reading cold:

1. Parked one-way doors or blockers first (with what unblocks each).
2. What shipped: each PR link, status (cleared, merged + merge commit, or stuck).
3. Reversible decisions logged (one line each).
4. Verification proof: checks run, browser used, screenshots for UI changes, and anything left untested.
5. How to try it locally (commands, URL, and clicks).

**Done when.** Every item above is in one concise message.

## Pairs with

- `/plan-like-honey` before shipping to verify the root problem and cut v1 scope.
- `/design-like-honey` when building or polishing UI screens.
- `/write-like-honey` for user-facing copy, PR summaries, and docs.

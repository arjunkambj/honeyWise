---
name: babysit-pr
description: Babysit a pull request until checks pass and the review bot clears the current head, then leave it open to merge. Use when asked to babysit a PR or clear review without merging, or when another skill hands off a PR.
---

# Babysit PR

Take one branch to a **cleared** PR and leave it open. Cleared means all three hold on the PR's **current head**:

- The review bot approves that commit (its top verdict, or a non-blocking verdict like `Ship with fixes` with zero P0/P1 blockers left). A bot with no verdict clears once every blocker is fixed or answered. Skip if the repo has no review bot.
- Every CI check on that commit is green.
- Every human comment is fixed or answered.

The repo's `AGENTS.md` sets the base branch (`staging` where one exists), checks, PR format, and review bot. Keep commits **feature-wise** (one commit per feature, and each fix in its own named commit).

## Step 1. Pre-PR review

Check the diff against the repo's review lessons file (if `AGENTS.md` names one) and input edge cases (empty, negative, huge, locales, odd characters).

- **Repo has a review bot:** Skip a pre-PR fresh-eyes subagent on small, focused diffs and let the bot review the PR. Run a fresh-eyes subagent (diff, repo rules, and lessons only, none of your chat) on large or cross-cutting diffs.
- **Repo has no review bot:** Always run fresh-eyes on the full diff against base and check recent merged PR findings in the same area.

Fix every real finding, or note why it stands.

**Done when.** Lessons are checked, required fresh-eyes findings are resolved, and repo checks pass.

## Step 2. Open the PR

Skip if the PR is already open. Commit uncommitted work feature-wise, push the branch, and open the PR into base.

**Done when.** The PR is open and its head matches the branch's newest commit.

## Step 3. Find the review bot

Find the review bot in this order:

1. Check `AGENTS.md` for the bot name, trigger, and clearing verdict.
2. Otherwise check the last 5 merged PRs (`gh pr list --state merged --limit 5`, then `gh pr view <number> --comments`) to see if it auto-reviews pushes or needs `@<bot> review`, what clears it, and how it marks the reviewed commit.
3. No bot on recent PRs means **no review bot**. Clear on checks and human comments alone (Step 1's fresh-eyes stands in).

**Done when.** You know the bot, trigger, and clearing verdict, or confirmed there's none.

## Step 4. Clear the PR

Loop until **cleared** or **stuck**:

1. **Wait for review.** Ping the bot once if no review is running and it doesn't auto-review pushes. Wait with the harness's PR watch (or check every couple mins). With no bot, wait for checks.
2. **Triage before editing.**
   - **Blockers:** P0/P1, security or data bugs, red checks, human asks. Fix by **kind, not line**: grep the whole diff for the same bug and fix every spot.
   - **Non-blocking:** P2/P3 when zero blockers remain. Round 1: take only obvious, zero-risk P2s. Later rounds: touch code **only** for blockers or regressions; answer minor notes briefly instead of churning working code.
   - **Wrong findings:** Reply on the thread with proof from code (for Lynx, `@lynx ignore <reason>` dismisses and teaches it). Keep replies tight: one per thread or one grouped comment naming each finding and commit.
3. **Audit every fix before pushing (mandatory).**
   - Read the full fix `git diff`. Trace callers, types, null/error paths, and review watch-outs.
   - Add or update a regression test covering the fix and surrounding path.
   - Run full repo checks and re-test the changed behavior.
   - If the fix touches shared logic or several files, run a local fresh-eyes subagent on the fix diff before pushing.
4. **Push once per round.** Once checks are green, fix audit passed, and every blocker is fixed or answered, push feature-wise in one push. Ping the bot once if needed.

Stay through every wait until cleared or stuck.

### Bot rules and stuck caps

- Only the bot's account counts for a verdict, and only for the commit it names (or posted after). Approval carries over a clean merge of base with green checks when `AGENTS.md` allows it.
- Re-ask once on a failed bot run ("could not finish"). Read plain comments, inline comments, and reviews so no human ask is missed.
- **Stop as stuck** if any of these happen:
  - Only human-only items remain (setting, key, or owner yes). Name who's needed, re-ask the bot once if needed, then stop.
  - **Round cap:** blockers remain after 3 fix rounds.
  - **Churn:** the same finding returns after 2 fixes, or a fix causes new blocking regressions that survive 1 repair pass.
  - The bot fails repeatedly or stays silent past its wait window, or a check hangs.
  Post the blocker in one PR comment and hand over.

**Done when.** The current head meets the cleared definition or is handed over as stuck.

## Step 5. Hand over

Return cleared or stuck to the calling skill (or report directly): PR link, bot verdict and commit read, what you fixed, what you answered, and anything stuck.

**Done when.** Every item above is reported.

# Babysit PR (and merge)

Take one branch to a **cleared** PR, then leave it open (or merge in `merge` mode). Works on any repo, any review bot, and any model.

**Cleared** means all three hold on the PR's **current head**:
- The review bot approves that commit (its top verdict, or a non-blocking verdict with zero P0/P1 blockers left). A bot with no verdict clears once every blocker is fixed or answered. Skip if the repo has no review bot.
- Every CI check on that commit is green.
- Every human comment is fixed or answered.

Check `AGENTS.md` or `CLAUDE.md` (or the repo's default branch) for base branch, checks, merge method, PR format, and review bot. Keep commits **feature-wise** (one per feature, each fix in its own named commit).

## 1. Pre-PR review

Check the diff against the repo's review lessons file (if one exists) and parsed-input edge cases (empty, negative, huge, locales, odd characters).

- **Repo has a review bot:** Skip pre-PR fresh-eyes on small, focused diffs and let the bot review the PR. Run a fresh-eyes reviewer (another model if available, else a fresh read-only subagent with diff and repo rules only) on large or cross-cutting diffs.
- **Repo has no review bot:** Always run fresh-eyes on the full diff against base and check recent merged PRs in the same area.

Fix every real finding, or note why it stands.

**Done when.** Lessons are checked, required fresh-eyes findings are resolved, and repo checks pass.

## 2. Open the PR

Skip if the PR is already open. Commit uncommitted work feature-wise, push the branch, and open the PR into base.

**Done when.** The PR is open and its head matches the branch's newest commit.

## 3. Find the review bot

Find the review bot in this order:

1. Check `AGENTS.md` or `CLAUDE.md` for bot name, trigger, ignore command (if any), and clearing verdict.
2. Otherwise inspect the last 5 merged PRs (`gh pr list --state merged --limit 5`, then `gh pr view <number> --comments`) to see whether a bot auto-reviews pushes or needs a ping, what clears it, and how it names the reviewed commit.
3. No bot reviewed them: the repo has **no review bot**. Clear on CI checks and human comments alone (Section 1's fresh-eyes stands in).

**Done when.** You know the bot, trigger, and clearing verdict, or confirmed there's none.

## 4. Clear the PR

Loop until **cleared** or **stuck**:

1. **Wait for review.** Ping the bot once if no review is running and it doesn't auto-review pushes. Wait with the harness's PR watch (no sleep loops or polling). With no bot, wait for CI checks.
2. **Triage before editing.**
   - **Blockers:** P0/P1, security or data bugs, red checks, human asks. Fix by **kind, not line**: search the whole diff and touched area for the same mistake and fix every instance.
   - **Flaky CI:** If a check fails for an unrelated flake, re-run once before editing working code.
   - **Non-blocking:** P2/P3 when zero blockers remain. Round 1: take only obvious, zero-risk P2s. Later rounds: edit code **only** for blockers or regressions; answer minor notes briefly instead of churning working code.
   - **Wrong findings:** Reply directly on the thread with proof from code (use the bot's documented dismiss/ignore command if the repo uses one). Keep replies short: one per thread or one grouped comment naming each finding and commit.
3. **Mandatory ripple check and pre-push audit.** Fixes must never break another part of the app:
   - **Ripple check across the whole repo:** Before pushing, trace every downstream effect of your fix outside the changed lines: shared types, API contracts, callers, DB queries/migrations, UI consumers, tests, docs, and stacked PRs. Update every affected consumer in the same round.
   - Read the full fix `git diff`. Check null/error paths, edge cases, and review watch-outs.
   - Add or update a regression test proving both the fix and the surrounding flow.
   - Run the repo's full checks and re-test changed behavior.
   - When a fix touches shared logic or multiple files, run a local fresh-eyes reviewer (another model if available, else a fresh subagent) on the fix diff **before** pushing.
   - Fix independent review items in parallel only when they touch separate files; always join and audit the combined diff before pushing.
4. **Push once per round.** Once checks are green, the ripple check passed, and every blocker is fixed or answered, push feature-wise in one push. Ping the bot once if needed.

Stay through every wait until cleared or stuck.

### Bot rules and stuck caps

- Only the bot's account carries a verdict, and only for the commit it names (or posted after). Clean conflict-free base merges keep approval once checks turn green when the repo allows it.
- Re-ask once on a failed bot run. Read plain comments, inline review comments, and reviews so no human ask is missed.
- **Stop as stuck** if any of these holds:
  - Only human-only items remain (setting, secret, or owner yes). Name who's needed, re-ask once if needed, then stop.
  - **Round cap:** blockers remain after 3 fix rounds.
  - **Fix churn:** the same finding returns after 2 fixes, or a fix introduces new blocking regressions that survive 1 repair pass.
  - The bot fails repeatedly or stays silent past its wait window, or a check hangs.
  Post the exact blocker in one PR comment and hand over.

**Done when.** The current head is cleared or explicitly handed over as stuck.

## 5. Merge (only in `merge` mode)

Leave a stuck PR open and hand over cleanly. For a cleared PR, verify no new human comment or open thread arrived after clear, then merge that exact commit:

```bash
gh pr merge <number> --merge --match-head-commit <full SHA of cleared head>
```

- `--merge` preserves feature-wise commits on base (use another method only if `AGENTS.md` names one).
- If `--match-head-commit` fails, the head moved after clear: return to Section 4.
- If behind base with a conflict: merge base into the branch, resolve cleanly, run the ripple check and full checks, push, and return to Section 4.

**Done when.** GitHub shows the PR merged.

## 6. Hand over

Report: PR link, status (cleared, merged + merge commit SHA, or stuck), bot verdict and commit read, what you fixed (including ripple fixes), what you answered, and exact blockers if stuck.

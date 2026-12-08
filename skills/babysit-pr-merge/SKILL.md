---
name: babysit-pr-merge
description: Babysit a pull request until checks pass and review clears it, then merge that exact commit. Use when asked to babysit and merge a PR, or when another skill hands off a branch to land.
---

# Babysit PR and merge

Run `babysit-pr` through Step 4 (Clear the PR). Merge a cleared PR instead of stopping at hand-over; leave a stuck PR open and deliver the hand-over cleanly.

## Merge

Confirm no new human comment or unresolved review thread landed since clear, then merge that exact commit:

```bash
gh pr merge <number> --merge --match-head-commit <full SHA of cleared head>
```

- `--merge` keeps feature-wise commits intact on base. Use another merge method only if `AGENTS.md` names one.
- `--match-head-commit` fails if the head moved after clear; return to `babysit-pr` Step 4 if it refuses.
- Behind base with a conflict: merge base into the branch, resolve it, audit the merge diff, run checks, push, and return to `babysit-pr` Step 4. A clean conflict-free update keeps the clear once checks turn green when `AGENTS.md` allows it.

**Done when.** GitHub shows the PR merged. Report the `babysit-pr` hand-over items plus the merge commit SHA.

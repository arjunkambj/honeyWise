# Writing for agents

Use this with `SKILL.md` when writing `AGENTS.md`, `CLAUDE.md`, prompts, or agent instructions.

## Structure

- **Write pointers that fire.** Every doc link or `AGENTS.md` rule has two jobs: say what the doc holds and the exact case that triggers reading it. Put mandatory reference reads *before* the step that needs them, never after.
- **Steps up top, details pushed down.** Put ordered steps first, short rules needed on every run second, and branch-only details in linked files third. Keep the top clean so the agent does not lose the steps in a wall of text.
- **Keep one topic together.** Put a rule, its caveats, and its example under one heading. Never scatter one idea across three sections.
- **End each step with a checkable `Done when`.** Make done obvious and verifiable ("Every route has a file path", not "Understanding reached"). If visible later steps tempt the agent to rush the current one, split the sequence across a fresh subagent or hand-off.

## Wording

- **Write direct, complete instructions.** Keep grammar intact so step order and conditions never blur. Avoid choppy telegram fragments that make the model mirror broken prose in its output.
- **State what to do directly and explain why.** Lead with the positive rule ("Write one-line comments so the diff stays easy to scan") instead of stacking long lists of bans. When you need a hard ban, pair it with what to do instead.
- **Use templates and scripts for strict formats.** If output must match a layout, word cap, or syntax rule, provide a starter file in `assets/` and a check script in `scripts/` instead of hoping the model counts words or hand-codes CSS accurately.
- **Prefer pass/fail checks over `/10` self-scores.** Models calibrate poorly on 1-to-10 self-ratings. Use concrete binary checks (and a fresh reviewer when judgment matters).

## Pruning

- **One source of truth.** Put each rule in one place so changes happen once and nothing drifts.
- **Do not cache the repo.** Skip copying scripts, config values, or folder trees the agent can read in one command. Write only what the repo hides: unwritten rules, why a choice was made, and real gotchas.
- **Delete no-ops.** Cut any line the model already obeys by default. Test by running, not guessing.
- **Cut stale lines.** Drop rules that no longer match the repo or workflow before they pile up.

## Pass/fail check

- Every pointer has a crisp trigger, exact file path, and sits *before* the step that uses it.
- Ordered steps sit at the top; branch-only details live in linked files.
- Every step ends with a checkable `Done when`.
- Strict output formats use `assets/` templates and `scripts/` checks where needed.
- Zero duplicate rules, zero repo-cache bloat, and zero unverified no-ops.

# Writing for agents

Use this with `SKILL.md` when writing `AGENTS.md`, `CLAUDE.md`, prompts, or agent instructions.

## Structure

- **Write pointers that fire.** Every doc link or `AGENTS.md` rule has two jobs: say what the doc holds and the exact case that triggers reading it. Front-load the key word. Keep one trigger per real branch and cut synonyms.
- **Steps up top, details pushed down.** Put ordered steps first, short rules needed on every run second, and branch-only details in linked files third. Keep the top clean so the agent doesn't lose the steps in a wall of text.
- **Keep one topic together.** Put a rule, its caveats, and its example under one heading. Never scatter one idea across three sections.
- **End each step with a checkable `Done when`.** Make done obvious and exhaustive ("Every route has a file path", not "Understanding reached"). If visible later steps tempt the agent to rush the current one, split the sequence across a fresh subagent or hand-off.

## Wording

- **Use short leading words.** Collapse a repeated phrase into one strong, familiar word (like "tight" or "red") and reuse that exact word across prompts and docs.
- **State what to do directly.** Lead with the positive rule ("Write one-line comments") instead of only saying what to avoid. When you need a hard ban, pair it with what to do instead.

## Pruning

- **One source of truth.** Put each rule in one place so changes happen once and nothing drifts.
- **Don't cache the repo.** Skip copying scripts, config values, or folder trees the agent can read in one command. Write only what the repo hides: unwritten rules, why a choice was made, and real gotchas.
- **Delete no-ops.** Cut any line the model already obeys by default. Test by running, not guessing. If a sentence adds nothing, delete the whole sentence.
- **Cut stale lines.** Drop rules that no longer match the repo or workflow before they pile up.

## 8 to 9/10 job bar

- Every pointer has a crisp trigger and exact file path.
- Ordered steps sit at the top; branch-only details live in linked files.
- Every step ends with a checkable `Done when`.
- Zero duplicate rules, zero repo-cache bloat, zero no-ops.

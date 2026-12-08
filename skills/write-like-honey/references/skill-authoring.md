# Creating skills (Anthropic best practices)

Use this with `SKILL.md` and `references/agent-docs.md` when building or updating a skill.

## Folder layout

```text
my-skill/
├── SKILL.md       # Frontmatter + main steps (under 500 lines)
├── references/    # Extra docs loaded on demand
├── scripts/       # Repeatable code or checks
└── assets/        # Templates or static files
```

Always use `/` forward slashes in paths, even on Windows.

## Frontmatter

```yaml
---
name: my-skill
description: What it does and when to use it.
---
```

- **One clear job, no overlap.** Give each skill a distinct scope that doesn't collide with another skill's rules or triggers.
- **Name and folder.** Lowercase letters, numbers, and hyphens only, max 64 chars, matches the folder name. Never use `claude` or `anthropic`.
- **`description`:** third-person only (never "I can" or "You can"). For auto-triggered skills, name **what** it does plus **when** to use it with clear trigger phrases, because models tend to under-trigger vague descriptions. Keep it short since it loads on every turn.

## Pick who triggers it

- **Model-invoked (default).** Omit `disable-model-invocation`. Use when the agent or another skill should reach it on its own. Works with `/skill-name` too.
- **Manual-only (`disable-model-invocation: true`).** Zero always-on context cost; fires only when you type `/skill-name`. **Always set this** on skills with real side effects (deploys, DB writes, emails, Slack posts, spending money). Pair with `allowed-tools` when locking down tools. Strip triggers from `description` and make it a one-line human summary.
- **Background-only (`user-invocable: false`).** Hides from the `/` menu; agent loads it when relevant.
- **Router skill.** If manual skills pile up past what you can remember, add one manual skill that lists them and when to use each.

## Three-level loading

1. **Frontmatter (`name` + `description`):** always in context (~100 tokens).
2. **`SKILL.md` body:** loads only when triggered. Keep under 500 lines, shorter if possible.
3. **`references/`, `scripts/`, `assets/`:** load only when read or run.

**Keep references one level deep.** Link every reference file straight from `SKILL.md`. Never chain `SKILL.md` into `a.md` into `b.md`, or the agent skips the nested file.

## Match freedom to risk

- **High freedom (short prose).** Use for open judgment work like reviews, writing, or research.
- **Low freedom (exact commands, checklists, scripts).** Use for fragile or risky work like migrations, deploys, or deletes.
- **Scripts over prose.** Put repeatable checks, parsing, or transforms in `scripts/` instead of making the model rewrite logic each run.
- **Build from real runs.** Ground rules in real workflows, real errors, and past gotchas you had to fix. Skip generic advice like "handle errors properly".

## Test before shipping

- **Trigger test.** Run real prompts that should fire the skill and near-miss prompts that should stay quiet. Fix missed triggers or clashes with other skills.
- **Run test.** Run real tasks end to end and check that the agent follows every step and hits `Done when`.
- **Model test.** Test on the models you actually use. Fast models often need clearer steps; stronger models do better with less hand-holding.

## 8 to 9/10 job bar

- Valid frontmatter, clean `name`, third-person triggers, and right invocation and safety mode (`disable-model-invocation: true` on side effects).
- `SKILL.md` stays well under 500 lines; all `references/` link one level deep with `/` paths.
- Freedom matches risk (short prose for judgment, scripts or exact commands for fragile steps).
- Real trigger, run, and model checks pass with no generic filler.

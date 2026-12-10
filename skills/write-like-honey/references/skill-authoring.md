# Creating skills (Anthropic best practices)

Use this with `SKILL.md` and `references/agent-docs.md` when building or updating a skill.

## Folder layout

```text
my-skill/
├── SKILL.md       # Frontmatter + main steps (under 500 lines)
├── references/    # Extra docs loaded on demand
├── scripts/       # Repeatable code or validators
└── assets/        # Starter templates or static files
```

Always use `/` forward slashes in paths, even on Windows.

## Frontmatter

```yaml
---
name: my-skill
description: What it does and when to use it.
---
```

- **One clear job, no overlap.** Give each skill a distinct scope that does not collide with another skill's rules or triggers.
- **Name and folder.** Lowercase letters, numbers, and hyphens only, max 64 chars, matches the folder name. Never use `claude` or `anthropic`.
- **`description`:** Write in the third person (never "I can" or "You can"). For auto-triggered skills, name **what** it does plus **when** to use it with clear trigger phrases, because models tend to under-trigger passive summaries.

## Pick who triggers it

- **Model-invoked (default).** Omit `disable-model-invocation`. Use for helper skills (writing, design, conventions) that should load on their own or work alongside other skills. Still works with `/skill-name`.
- **Manual-only (`disable-model-invocation: true`).** Zero always-on context cost; fires only when you type `/skill-name`. **Always set this** on skills with real side effects (deploys, DB writes, PR merges, emails, Slack posts, spending money) and on heavy workflows you only want when explicitly asked. Do not lock general writing or design helpers behind it if you want them to compose with other skills.
- **Background-only (`user-invocable: false`).** Hides from the `/` menu; the agent loads it when relevant.

## Three-level loading

1. **Frontmatter (`name` + `description`):** Always in context (~100 tokens).
2. **`SKILL.md` body:** Loads only when triggered. Keep under 500 lines.
3. **`references/`, `scripts/`, `assets/`:** Load only when read or run.

- **Keep references one level deep.** Link every reference file straight from `SKILL.md`. Never chain `SKILL.md` into `a.md` into `b.md`, or the agent skips the nested file.
- **Read references before drafting.** Place mandatory `Read references/...` commands right before the step that needs them (or at the top of the workflow). Never tell the agent to read a checklist *after* it already built the preview or draft.

## Templates, scripts, and freedom

- **High freedom (short prose):** Use for open judgment work like research, architecture, or copy angles.
- **Low freedom (templates, checklists, scripts):** Use for strict layouts, word limits, migrations, deploys, or deletes.
- **Templates in `assets/`:** Never ask a model to hand-code complex HTML/CSS shells from scratch every run when consistent design matters. Ship a clean template in `assets/` and have the agent fill in the slots.
- **Validators in `scripts/`:** Put mechanical checks (word caps, required HTML elements, syntax checks, parsing) in `scripts/` instead of trusting the model to audit itself.
- **Build from real runs.** Ground rules in real workflows, real failures, and past gotchas. Skip generic advice like "handle errors properly".

## Test before shipping

- **Saved eval prompts:** Keep 2 or 3 real prompts with pass/fail checks (e.g., in `evals/test-prompts.md`) so edits can be verified instead of guessed.
- **Trigger test:** Run prompts that should fire auto-invoked skills and near-miss prompts that should stay quiet.
- **Run test:** Run real tasks end to end and verify every step, template, and check script works.
- **Model test:** Test on the models you actually use.

## Pass/fail check

- Valid frontmatter, clean `name`, third-person triggers, and the right invocation mode (`disable-model-invocation: true` on side-effect or heavy manual workflows, omitted on composable helpers).
- `SKILL.md` stays well under 500 lines; all `references/` link one level deep with `/` paths and are read *before* the step that needs them.
- Strict formats ship an `assets/` template and/or `scripts/` check.
- Real trigger, run, and model checks pass with no generic filler.

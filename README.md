# honeyWise

Honey's agent skills. Five separate jobs, zero overlap, repo- and model-agnostic, built to work together.

## Skills

| Skill | Trigger | Owns | Hands off to |
| --- | --- | --- | --- |
| [`write-like-honey`](skills/write-like-honey/SKILL.md) | Auto + `/write-like-honey` | **Words.** Plain, complete spoken English, copywriting, agent docs, and creating skills. | Feeds clean words into every skill |
| [`design-like-honey`](skills/design-like-honey/SKILL.md) | Auto + `/design-like-honey` | **Visual design and UI craft.** Job-first UI design, restrained light-mode defaults, Craft details, visual QA. | `/ux-like-honey` for app audit, `/plan-like-honey` for backend plan |
| [`ux-like-honey`](skills/ux-like-honey/SKILL.md) | Manual (`/ux-like-honey`) | **UX structure (read-only).** Routes, page cuts, KPIs, shared state, shortcuts, dead code, validated audit HTML mockup. | `/plan-like-honey` to plan, `/design-like-honey` to style |
| [`plan-like-honey`](skills/plan-like-honey/SKILL.md) | Manual (`/plan-like-honey`) | **Build plan (read-only).** Real context check, root problem, simplest v1, rollout, PR split, templated + validated Before/After HTML plan. | `/ship-like-honey` to build |
| [`ship-like-honey`](skills/ship-like-honey/SKILL.md) | Manual (`/ship-like-honey`) | **Build and ship.** Parallel worktrees, real checks, small feature-wise PRs, built-in PR babysitting (plus `merge` and `pr` modes). | Runs after `/plan-like-honey` |

Helper skills (`write-like-honey`, `design-like-honey`) can trigger on their own so they compose with planning and UX work. Heavy workflows and side-effect skills (`ux-like-honey`, `plan-like-honey`, `ship-like-honey`) stay manual-only (`disable-model-invocation: true`).

## Install

```bash
npx skills add arjunkambj/honeyWise -g -a claude-code -a antigravity
```

## Use

- `/ux-like-honey` + app or repo name
- `/plan-like-honey` + feature, fix, or ticket to plan
- `/design-like-honey` + page, component, or flow to design or polish
- `/write-like-honey` + text to write or tighten
- `/ship-like-honey` (or `merge` / `pr` / `pr merge`) + approved plan, task, or PR

## Test prompts

See [`evals/test-prompts.md`](evals/test-prompts.md) for saved test prompts and pass/fail checks to verify skill changes.

# honeyWise

Honey's agent skills. Separate jobs, zero overlap, built to work together.

## Skills

| Skill | Owns | Hands off to |
| --- | --- | --- |
| [`ux-like-honey`](skills/ux-like-honey/SKILL.md) | **UX structure (read-only).** Routes, page cuts, KPIs, shared state, shortcuts, dead code, audit HTML mockup. | `/plan-like-honey` to plan, `/design-like-honey` to style, `/write-like-honey` for copy |
| [`plan-like-honey`](skills/plan-like-honey/SKILL.md) | **Build plan (read-only).** Real context check, root problem, simplest v1, user/staff/backend flow, rollout, PR split, HTML plan. | `/ship-like-honey` to build, `/design-like-honey` for UI craft, `/write-like-honey` for copy |
| [`design-like-honey`](skills/design-like-honey/SKILL.md) | **Visual design and UI craft.** Job-first UI design (dashboards, landing pages, reports, flows), clean defaults, Craft details, visual QA. | `/ux-like-honey` for app audit, `/plan-like-honey` for backend plan, `/write-like-honey` for copy |
| [`write-like-honey`](skills/write-like-honey/SKILL.md) | **Words.** Plain spoken English up to the understandable limit, copywriting, agent docs, and creating skills. | Feeds clean words into every skill above |
| [`ship-like-honey`](skills/ship-like-honey/SKILL.md) | **Build and ship.** Parallel build, real browser/command checks, small feature-wise PRs, AFK report (adds merge with `merge`). | `babysit-pr` or `babysit-pr-merge` per PR |
| [`babysit-pr`](skills/babysit-pr/SKILL.md) | **Clear a PR.** Pre-PR review, open PR, triage review bot + CI + human comments, mandatory pre-push fix audit, leave open. | Human merge, or called by `ship-like-honey` |
| [`babysit-pr-merge`](skills/babysit-pr-merge/SKILL.md) | **Clear and merge a PR.** Runs `babysit-pr` then merges the exact cleared head SHA. | Called by `ship-like-honey merge` |

Every skill targets an honest **8 to 9/10** (never fake an 8, never give 10 without live proof).

## Install

```bash
npx skills add arjunkambj/honeyWise -g -a claude-code -a antigravity
```

## Use

- `/ux-like-honey` + app or repo name
- `/plan-like-honey` + feature, fix, or ticket to plan
- `/design-like-honey` + page, component, or flow to design or polish
- `/write-like-honey` + text to write or tighten
- `/ship-like-honey` (or `/ship-like-honey merge`) + approved plan or task
- `/babysit-pr` or `/babysit-pr-merge` + PR or current branch

# honeyWise

Honey's agent skills. Four separate jobs, zero overlap, built to work together.

## Skills

| Skill | Owns | Hands off to |
| --- | --- | --- |
| [`ux-like-honey`](skills/ux-like-honey/SKILL.md) | **UX structure (read-only).** Routes, page cuts, KPIs, shared state, shortcuts, dead code, audit HTML mockup. | `/plan-like-honey` to build, `/design-like-honey` to style, `/write-like-honey` for copy |
| [`plan-like-honey`](skills/plan-like-honey/SKILL.md) | **Build plan (read-only).** Real context check, root problem, simplest v1, user/staff/backend flow, rollout, PR split, HTML plan. | `/design-like-honey` for UI styling, `/write-like-honey` for final copy |
| [`design-like-honey`](skills/design-like-honey/SKILL.md) | **Visual design and UI craft.** Job-first UI design (dashboards, landing pages, reports, flows), clean defaults, design engineering craft, visual QA. | `/ux-like-honey` for app audit, `/plan-like-honey` for backend plan, `/write-like-honey` for copy |
| [`write-like-honey`](skills/write-like-honey/SKILL.md) | **Words.** Plain spoken English up to the understandable limit, copywriting, agent docs, and creating skills. | Feeds clean words into all three above |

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

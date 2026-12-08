# honeyWise

Agent skills by Honey. Skills use the `*-like-honey` name pattern, like `ux-like-honey`, `ui-like-honey`, `report-like-honey`, and `write-like-honey`.

## Skills

| Skill | Trigger | What it does |
| --- | --- | --- |
| `ux-like-honey` | Manual (`/ux-like-honey`) | Read-only UX audit and before versus after HTML mockup targeting 8 to 9 out of 10 on every page. |

## Install

```bash
npx skills add arjunkambj/honeyWise
```

Or copy it locally:

```bash
cp -r skills/ux-like-honey ~/.agents/skills/ux-like-honey
```

## Use

Run `/ux-like-honey` and name the app or repo to audit. Agents do not run it on their own (`disable-model-invocation: true`).

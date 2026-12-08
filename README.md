# honeyWise

Agent skills by Honey. Every skill follows the `*-like-honey` naming pattern, such as `ux-like-honey`, `ui-like-honey`, `report-like-honey`, and `write-like-honey`.

## Skills

| Skill | Trigger | Summary |
| --- | --- | --- |
| `ux-like-honey` | Manual (`/ux-like-honey`) | Full-app UX, information architecture, KPI, legacy, copy, and global state teardown with an interactive before versus after HTML mockup. |

## Install

Install with the Agent Skills CLI:

```bash
npx skills add arjunkambj/honeyWise
```

Or copy a skill folder into your local skills directory:

```bash
cp -r skills/ux-like-honey ~/.agents/skills/ux-like-honey
```

## Usage

`ux-like-honey` sets `disable-model-invocation: true`, so agents do not trigger it automatically. Invoke it directly with `/ux-like-honey` and point it at the app or repository you want to overhaul.

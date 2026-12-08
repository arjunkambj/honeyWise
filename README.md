# honeyWise

Agent skills by Honey.

## Skills

| Skill | Trigger | Summary |
| --- | --- | --- |
| `honey-ux` | Manual (`/honey-ux`) | Full-app UX, information architecture, KPI, legacy, copy, and global state teardown with an interactive before versus after HTML mockup. |

## Install

Install with the Agent Skills CLI:

```bash
npx skills add arjunkambj/honeyWise
```

Or copy a skill folder into your local skills directory:

```bash
cp -r skills/honey-ux ~/.agents/skills/honey-ux
```

## Usage

`honey-ux` sets `disable-model-invocation: true`, so agents do not trigger it automatically. Invoke it directly with `/honey-ux` and point it at the app or repository you want to overhaul.

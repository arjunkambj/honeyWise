# AGENTS.md

When creating or editing a skill in this repo, read and follow:

- [`skills/write-like-honey/SKILL.md`](skills/write-like-honey/SKILL.md)
- [`skills/write-like-honey/references/agent-docs.md`](skills/write-like-honey/references/agent-docs.md)
- [`skills/write-like-honey/references/skill-authoring.md`](skills/write-like-honey/references/skill-authoring.md)

After every `git push`, update the installed skills on this machine:

```bash
npx skills update -g --source arjunkambj/honeyWise --discover -y
```

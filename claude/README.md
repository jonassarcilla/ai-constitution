# Claude adapter

Thin wiring for Claude Code. Standards live in `../core/` — do not fork them here.

Claude does **not** execute Cursor `globs:`. Use:

1. Root [`CLAUDE.md`](./CLAUDE.md) routing table (from [`applies-when.mdc`](../core/00-global/applies-when.mdc))
2. Optional nested files from [`nested/`](./nested/) → host `packages/CLAUDE.md`, `apps/CLAUDE.md`
3. Host CI for hard rail guards (`AW-004`)

## Install into a host

```bash
cp docs/defaults/claude/CLAUDE.md ./CLAUDE.md
# optional directory scope (Cursor-glob analogue):
cp docs/defaults/claude/nested/packages.CLAUDE.md ./packages/CLAUDE.md
cp docs/defaults/claude/nested/apps.CLAUDE.md ./apps/CLAUDE.md
# optional: keep AGENTS.md as the shared playbook
```

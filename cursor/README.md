# Cursor adapter

Thin wiring for [Cursor](https://cursor.com). **Do not duplicate** standards here — pin files under `../core/`.

## Install into a host

```bash
# from host repo root (submodule at docs/defaults)
mkdir -p .cursor/rules
cp docs/defaults/cursor/rules/*.mdc .cursor/rules/
# edit docs/overrides/00-global/workspace-context.mdc (alwaysApply)
```

Path pointers in `rules/` assume the pack is mounted at `docs/defaults` and standards live at `docs/defaults/core/…`.

## Host playbook

Prefer root `AGENTS.md` (or `AGENT.md`) that pins `@docs/defaults/core/02-standards/…` and `@docs/overrides/…`.

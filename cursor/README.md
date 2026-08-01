# Cursor adapter

Thin wiring for [Cursor](https://cursor.com). **Do not duplicate** standards here — pin files under `../core/`.

## WHEN → HOW

Canonical path/filetype scoping: [`../core/00-global/applies-when.mdc`](../core/00-global/applies-when.mdc).

Cursor’s native HOW is frontmatter **`globs`** / **`alwaysApply`** on rule files (or pointers under `.cursor/rules/`). Keep those globs aligned with `AW-003` rows when editing standards (`AW-005`).

## Install into a host

```bash
# from host repo root (submodule at docs/defaults)
mkdir -p .cursor/rules
cp docs/defaults/cursor/rules/*.mdc .cursor/rules/
# edit docs/overrides/00-global/workspace-context.mdc (alwaysApply)
```

Path pointers in `rules/` assume the pack is mounted at `docs/defaults` and standards live at `docs/defaults/core/…`.

## Host playbook

Prefer root `AGENTS.md` (or `AGENT.md`) that pins `@docs/defaults/core/02-standards/…`, `@docs/defaults/core/00-global/applies-when.mdc`, and `@docs/overrides/…`.

# AGENTS.md

Instructions for AI coding agents in this repository.

## Constitution

| Path | Role |
|------|------|
| `docs/defaults/core/` | Shared engineering standards (submodule: ai-constitution) |
| `docs/overrides/` | Product-specific rules (this host) |

**Precedence:** user override > this file > `docs/overrides/` > `docs/defaults/core/`.

## Default stack

Unless the user specifies otherwise, treat work as TypeScript/TSX. Pin:

- `docs/defaults/core/02-standards/typescript.mdc`
- `docs/defaults/core/02-standards/biome.mdc`
- Add security/compliance chapters from `docs/defaults/core/02-standards/security/` and `compliance/` when relevant

## Product map

See `docs/overrides/00-global/workspace-context.mdc` (edit for this monorepo).

## Verification

Run the host’s usual `tsc` / lint / test scripts before claiming done. Do not commit unless asked.

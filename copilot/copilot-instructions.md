# Copilot instructions

This repository uses the **ai-constitution** pack at `docs/defaults/`.

- Standards (WHAT): `docs/defaults/core/02-standards/`
- Scoping (WHEN): `docs/defaults/core/00-global/applies-when.mdc`
- Product overrides: `docs/overrides/` (override wins)
- Index: `docs/defaults/core/00-global/defaults-index.mdc`

Follow TypeScript, security, and review conventions from those paths. On visual UI (`*.tsx` / CSS), pin `docs/defaults/core/02-standards/ui-ux/README.mdc` and cite `UIUX-C{n}.{m}`. Prefer smallest correct diffs. Do not invent parallel coding standards.

## Path routing

Copilot does not read Cursor `globs:`. Use path-specific files under `.github/instructions/` (copied from `docs/defaults/copilot/instructions/`). Until those exist, apply:

| Paths | Read |
|-------|------|
| `**/*.{ts,tsx}` | `typescript.mdc` + `biome.mdc` |
| React UI | + `reactjs.mdc` + `a11y.mdc` + `ui-ux/README.mdc` |
| Security / auth / deploy | `applies-when.mdc` rows `AW-SEC-*` |

Vague or oversized context → `docs/defaults/core/00-global/token-budget.mdc`.

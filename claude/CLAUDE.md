# Claude Code — host adapter

Follow the shared playbook in **`AGENTS.md`** (or `AGENT.md` if that is what this repo uses).

## Shared constitution

- Standards (WHAT): `docs/defaults/core/02-standards/`
- Scoping (WHEN): `docs/defaults/core/00-global/applies-when.mdc` (`APPLY-WHEN-001`)
- Registry: `docs/defaults/core/00-global/defaults-index.mdc`
- Product overrides: `docs/overrides/` (wins over defaults)

**Precedence:** user chat > `AGENTS.md` / this file > `docs/overrides/` > `docs/defaults/core/`.

Claude Code does **not** honor Cursor `globs:`. Use this routing table and optional nested `CLAUDE.md` files (see `docs/defaults/claude/nested/`).

## Path / filetype routing (from APPLY-WHEN)

Before editing, match the change path to a row and **read** the pinned files (minimal set):

| When you edit / task | Read |
|----------------------|------|
| Vague or huge `@docs` pins | `docs/defaults/core/00-global/token-budget.mdc` |
| `*.{ts,tsx}` under `packages/`, `apps/`, `scripts/` | `typescript.mdc` + `biome.mdc` (+ mapping if linting) |
| `*.{tsx,jsx}` / React UI | `reactjs.mdc` + `a11y.mdc` + `ui-ux/README.mdc` (+ `ui-ux/C0N-*.mdc` when visual) |
| `*.stories.*` / `.storybook/` | `storybook.mdc` |
| Next App Router / `apps/**/next.config.*` | `nextjs.mdc` (+ `typescript.mdc` / `reactjs.mdc` / `a11y.mdc` as needed) |
| `*.{test,spec}.*` / e2e | `testing/testing.mdc` |
| Security (web) | `security/deployment-surface.mdc` + one ASVS/WSTG chapter |
| `package.json` / lockfile | `security/dependency-governance.mdc` |
| ISO 42001 / agent prompts / AIMS | `compliance/iso/42001-aims.mdc` (`AW-COMPLIANCE-AIMS`) |
| EAA / EN 301 549 / a11y `@compliance` | Host `compliance/accessibility-regulatory-register.md` if present; `compliance/euaa/README.mdc` (`AW-COMPLIANCE-EU`) |
| Product package rules | matching `docs/overrides/03-packages/*` |

Full table: [`applies-when.mdc`](../core/00-global/applies-when.mdc) (`AW-003`).

Do not maintain a second copy of standards in `.claude/`; skills/hooks may reference `docs/defaults/core/…` only.

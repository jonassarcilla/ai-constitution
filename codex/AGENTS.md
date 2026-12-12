# AGENTS.md

Instructions for AI coding agents in this repository.

## Constitution

| Path | Role |
|------|------|
| `docs/defaults/core/` | Shared engineering standards (WHAT) |
| `docs/defaults/core/00-global/applies-when.mdc` | Path / filetype scoping (WHEN) |
| `docs/overrides/` | Product-specific rules (this host) |

**Precedence:** user override > this file > `docs/overrides/` > `docs/defaults/core/`.

Adapters (Cursor globs, Claude nested files, Copilot `applyTo`) are HOW — see `applies-when.mdc` `AW-002`.

## Path / filetype routing

Match the files you touch to a row, then read the minimal pins (do not load the whole tree):

| When | Pin |
|------|-----|
| Vague prompt / over-pinning | `docs/defaults/core/00-global/token-budget.mdc` |
| `*.{ts,tsx}` | `typescript.mdc` + `biome.mdc` |
| React / `*.tsx` UI | + `reactjs.mdc` + `a11y.mdc` + `ui-ux/README.mdc` (+ chapter when visual) |
| Next App Router / `apps/**/next.config.*` | `nextjs.mdc` (+ TS / React / a11y as needed) |
| Tests | `testing/testing.mdc` |
| PR review | `code-review.mdc` |
| Security (web) | `security/deployment-surface.mdc` + one ASVS/WSTG chapter |
| Dependencies | `security/dependency-governance.mdc` |
| ISO 42001 / agent prompts / AIMS | `compliance/iso/42001-aims.mdc` (`AW-COMPLIANCE-AIMS`) |
| EAA / EN 301 549 / a11y `@compliance` | Host `compliance/accessibility-regulatory-register.md` if present; `compliance/euaa/README.mdc` (`AW-COMPLIANCE-EU`) |

Full registry: [`docs/defaults/core/00-global/applies-when.mdc`](../core/00-global/applies-when.mdc).

## Default stack

Unless the user specifies otherwise, treat work as TypeScript/TSX and apply `AW-TS`.

## Product map

See `docs/overrides/00-global/workspace-context.mdc` (edit for this monorepo).

## Verification (hard rail guards)

Run the host’s usual `tsc` / lint / test scripts before claiming done. Do not commit unless asked. CI/linters enforce what prompts only guide.

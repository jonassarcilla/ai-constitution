# Changelog

## [0.3.0] - 2026-08-30

### Added
- `core/02-standards/ui-ux/` — Practical UI 2nd ed. as citable `UIUX-C{n}.{m}` requirements (C01–C08)
- Cursor pointer `cursor/rules/ui-ux.mdc`; `AW-UIUX` in `applies-when.mdc`

## [0.2.4] - 2026-08-26

### Added
- `core/02-standards/compliance/iso/42001-aims.mdc` — ISO/IEC 42001 AIMS agent/codebase controls (`COMPLIANCE-ISO-42001-001`, `ISO-42001-A.*`, `ISO-42001-L1`)
- `AW-COMPLIANCE-AIMS` row in `applies-when.mdc`; Cursor `iso-42001.mdc` pointer
- External compliance audit: ISO 27001 + SOC 2 + ISO 42001; internal: WCAG / ISO/IEC 40500

## [0.2.3] - 2026-08-03

### Added
- `core/02-standards/nextjs.mdc` — Next.js App Router standards (`NEXT-001`–`NEXT-013`, `NEXT-RTR-001`): RSC, data fetching, perf, errors, lint, localhost security headers, `.next` / `.next-dev` distDir, enhanced strict TS + `@total-typescript/ts-reset`, DeepSource `JS-*` alignment
- `AW-NEXT` row in `applies-when.mdc`; Cursor / Claude / Copilot / Codex adapter pins for Next hosts

## [0.2.2] - 2026-08-01

### Added
- `core/00-global/applies-when.mdc` — universal WHAT/WHEN/HOW path scoping (`APPLY-WHEN-001`, AW-001–AW-005)
- Claude nested `CLAUDE.md` templates under `claude/nested/`
- Copilot path-specific `copilot/instructions/*.instructions.md` (`applyTo`)
- Adapter routing tables (Claude / Copilot / Codex) derived from applies-when
- Cursor pointer `cursor/rules/applies-when.mdc`

## [0.2.1] - 2026-08-01

### Added
- `core/00-global/token-budget.mdc` — prompt hygiene and token budget (TB-001–TB-005)

## [0.2.0] - 2026-08-01

### Changed
- **Breaking:** shared standards moved under `core/` (`docs/defaults/core/…` when mounted).
- Split tool wiring into `cursor/`, `claude/`, `copilot/`, and `codex/` adapters.

### Added
- Cursor rule pointer templates under `cursor/rules/`
- Claude, Copilot, and Codex/AGENTS.md host templates

## [0.1.0] - 2026-08-01

### Added
- Initial release of shared engineering standards pack
- Defaults index, rule blueprint, OWASP ASVS/WSTG sync scripts
- Minimal host overrides example

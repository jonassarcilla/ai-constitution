# Changelog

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

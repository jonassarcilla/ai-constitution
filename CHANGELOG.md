# Changelog

## [0.4.1] - 2026-12-12

### Added
- `sync:masvs-mdc` / `sync:mastg-mdc` — full **MASVS v2** eight groups + **MASTG** `MASTG-TEST-*` chapters (official index numbering: M02 crypto, M04 network, M05 platform, M06 code, M07 resilience)
- [`core/scripts/OWASP-PIN-UPGRADE.md`](core/scripts/OWASP-PIN-UPGRADE.md) — ASVS/WSTG **edition** bump runbook (not this patch)

### Changed
- Regenerated **WSTG v4.2** chapters from the current checklist (`WSTG-INJT`, `WSTG-WASM`); `W07-input-validation.mdc` is an alias to `W07-injection.mdc`
- Regenerated **ASVS v5.0.0** chapters at the current pin (no ID prefix change)
- MASVS/MASTG leftover filenames (`M04-platform-interaction.mdc`, `T04-platform-testing.mdc`, …) are **alias stubs**
- `compliance/README.mdc` SOA/taxonomy wording is host-neutral (host SOA + audit-taxonomy, ScreamForm as example)

### Notes
- `[0.2.4]` “internal: WCAG / ISO/IEC 40500” is **superseded** by the **0.4.0** stack (`WCAG-2.2-*` · EN 301 549 v4.1.1 · EUAA; ISO/IEC 40500 dropped).

## [0.4.0] - 2026-12-12

### Breaking
- Internal a11y `@compliance` IDs are **`WCAG-2.2-*`** (was `WCAG-2.1-*`). Same success-criterion numbers unless noted.
- **ISO/IEC 40500:2012** removed from default frameworks and `ISO-IEC-40500-*` prefix. Hosts should drop duplicate ISO tests and cite `WCAG-2.2-*`. (ISO/IEC 40500:2025 equals WCAG 2.2; EN 301 549 is the EU path.)
- WCAG 2.2 **4.1.1 Parsing** is obsolete — do not add tests for it.

### Added
- Default accessibility stack: **WCAG 2.2 AA** · **EN 301 549 v4.1.1** · **EU Accessibility Act** (Directive (EU) 2019/882)
- `core/02-standards/compliance/euaa/` — index + `amendment-alignment.mdc` (detect/triage/align when directive, OJEU, EN, or WCAG changes)
- `core/02-standards/compliance/en301549/` — v4.1.1 pin; WAD vs EAA; `web-content.mdc` clauses 9–11
- `AW-COMPLIANCE-EU` in `applies-when.mdc`
- WCAG 2.2-only operable rows: `2.4.11`, `2.4.13`, `2.5.7` (backlog-friendly); `2.5.8` already present

### Changed
- `a11y.mdc` A11Y-009 / `reactjs/a11y-governance.mdc`: Biome + axe remain implementation gates; `@compliance` titles are evidence (`WCAG-2.2-*` / optional `EN301549-*`)
- UIUX C1.6 floor → WCAG 2.2 AA
- Hosts: bump submodule; rename test titles; update `audit-taxonomy.ts`; add `compliance/accessibility-regulatory-register.md`

### Regulatory alignment
- Engineering pin: EN 301 549 **v4.1.1** + WCAG 2.2. OJEU citation under 2019/882 tracked on the **host register** (not assumed).

## [0.3.0] - 2026-08-30

### Added
- `core/02-standards/ui-ux/` — Practical UI 2nd ed. as citable `UIUX-C{n}.{m}` requirements (C01–C08)
- Cursor pointer `cursor/rules/ui-ux.mdc`; `AW-UIUX` in `applies-when.mdc`

## [0.2.4] - 2026-08-26

### Added
- `core/02-standards/compliance/iso/42001-aims.mdc` — ISO/IEC 42001 AIMS agent/codebase controls (`COMPLIANCE-ISO-42001-001`, `ISO-42001-A.*`, `ISO-42001-L1`)
- `AW-COMPLIANCE-AIMS` row in `applies-when.mdc`; Cursor `iso-42001.mdc` pointer
- External compliance audit: ISO 27001 + SOC 2 + ISO 42001; internal: WCAG / ISO/IEC 40500 *(superseded by **0.4.0**: WCAG 2.2 · EN 301 549 v4.1.1 · EUAA; ISO/IEC 40500 removed)*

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

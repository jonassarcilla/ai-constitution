# Contributing to ai-constitution

## Where content goes

| Change | Put it in |
|--------|-----------|
| Engineering standards (TS, OWASP, React, …) | `core/` |
| Cursor path pointers / install notes | `cursor/` |
| Claude Code template | `claude/` |
| Copilot instructions snippet | `copilot/` |
| AGENTS.md template | `codex/` |
| Product / monorepo-specific rules | **Never here** — host `docs/overrides/` |

## Rules

1. One source of truth under `core/` — no per-tool copies of ASVS/Clean Code/etc.
2. Adapters stay thin (templates and pointers only).
3. Neutral rule IDs in `core/` (`TS-001`, `ASVS-ROOT`, …).
4. Bump the **single** package version and `CHANGELOG.md` for releases.

## OWASP chapter refresh vs pin upgrade

| Kind | Command | Semver |
|------|---------|--------|
| **Refresh** at current pin | `npm run sync:asvs-mdc` / `sync:wstg-mdc` / `sync:masvs-mdc` / `sync:mastg-mdc` | patch (e.g. `0.4.1`) |
| **Upgrade** edition / ID prefix | Follow [`core/scripts/OWASP-PIN-UPGRADE.md`](core/scripts/OWASP-PIN-UPGRADE.md) | **minor** (breaking for hosts) |

Do not commit `core/scripts/.cache/`.

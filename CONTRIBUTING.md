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

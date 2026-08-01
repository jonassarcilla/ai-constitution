# ai-constitution

Shared engineering standards for AI coding agents (Cursor, Claude Code, Copilot, Codex, …).

Hosts mount this repo as a **git submodule** at `docs/defaults`. Product rules stay in the host under `docs/overrides/`.

## Layout

```text
core/                 # shared standards (one source of truth)
  00-global/
    applies-when.mdc  # WHEN: path/filetype → which standards (universal)
  01-architecture/
  02-standards/       # WHAT: TS, React, OWASP, WCAG, Clean Code, …
  templates/
  troubleshooting/
  scripts/            # OWASP sync
cursor/               # HOW: Cursor (.cursor/rules pointers + globs)
claude/               # HOW: Claude Code (CLAUDE.md + nested templates)
copilot/              # HOW: Copilot (instructions + applyTo path files)
codex/                # HOW: AGENTS.md / Codex
examples/
  overrides-minimal/
```

**Do not duplicate standards under tool folders.** Adapters only translate [`applies-when.mdc`](./core/00-global/applies-when.mdc) into each tool’s native attach mechanism (Cursor `globs`, Claude nested `CLAUDE.md`, Copilot `applyTo`, Codex path tables).

### Universal scoping (WHAT / WHEN / HOW)

| Layer | Where | Role |
|-------|-------|------|
| WHAT | `core/02-standards/` | Requirement bodies |
| WHEN | `core/00-global/applies-when.mdc` | Which paths/extensions load WHAT |
| HOW | `cursor/` `claude/` `copilot/` `codex/` | Tool-native injection |

Hard enforcement for every tool remains host **CI / linters** (`applies-when` `AW-004`).

## Precedence (in a host)

`docs/overrides/` > `docs/defaults/core/` > none.

## Install

```bash
git submodule add git@github.com:jonassarcilla/ai-constitution.git docs/defaults
git submodule update --init --recursive
mkdir -p docs/overrides
cp -R docs/defaults/examples/overrides-minimal/* docs/overrides/
```

### Pick tools (optional adapters)

| Tool | Install |
|------|---------|
| Cursor | `cp docs/defaults/cursor/rules/*.mdc .cursor/rules/` |
| Claude | `cp docs/defaults/claude/CLAUDE.md ./CLAUDE.md` and optionally copy `claude/nested/*.CLAUDE.md` → `packages/CLAUDE.md`, `apps/CLAUDE.md` |
| Copilot | `cp docs/defaults/copilot/copilot-instructions.md .github/copilot-instructions.md` and `mkdir -p .github/instructions && cp docs/defaults/copilot/instructions/*.md .github/instructions/` |
| Codex / AGENTS.md | `cp docs/defaults/codex/AGENTS.md ./AGENTS.md` |

Cursor-only hosts skip Claude/Copilot/Codex copies. Multi-tool hosts install several adapters; all read the same `core/` and the same **WHEN** registry.

## Versioning

One semver for the whole pack. Tag releases (e.g. `v0.2.2`); hosts pin the submodule SHA/tag.

## Sync OWASP chapters

```bash
npm run sync:asvs-mdc   # or: node core/scripts/sync-asvs-mdc.mjs
npm run sync:wstg-mdc
```

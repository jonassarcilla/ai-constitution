# ai-constitution

Shared engineering standards for AI coding agents (Cursor, Claude Code, Copilot, Codex, …).

Hosts mount this repo as a **git submodule** at `docs/defaults`. Product rules stay in the host under `docs/overrides/`.

## Layout

```text
core/                 # shared standards (one source of truth)
  00-global/
  01-architecture/
  02-standards/       # TS, React, OWASP, WCAG, Clean Code, …
  templates/
  troubleshooting/
  scripts/            # OWASP sync
cursor/               # Cursor adapter (.cursor/rules pointers)
claude/               # Claude Code adapter (CLAUDE.md template)
copilot/              # GitHub Copilot adapter
codex/                # AGENTS.md / Codex adapter
examples/
  overrides-minimal/
```

**Do not duplicate standards under tool folders.** Adapters only wire each tool into `core/`.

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
| Claude | `cp docs/defaults/claude/CLAUDE.md ./CLAUDE.md` |
| Copilot | `cp docs/defaults/copilot/copilot-instructions.md .github/copilot-instructions.md` |
| Codex / AGENTS.md | `cp docs/defaults/codex/AGENTS.md ./AGENTS.md` |

Cursor-only hosts skip Claude/Copilot/Codex copies. Cursor + Claude hosts install both adapters; both read the same `core/`.

## Versioning

One semver for the whole pack. Tag releases (e.g. `v0.2.0`); hosts pin the submodule SHA/tag.

## Sync OWASP chapters

```bash
npm run sync:asvs-mdc   # or: node core/scripts/sync-asvs-mdc.mjs
npm run sync:wstg-mdc
```

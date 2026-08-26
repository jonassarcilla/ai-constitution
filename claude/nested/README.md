# Nested CLAUDE.md templates

Claude Code can load directory-scoped `CLAUDE.md` files. Copy these into the host tree to approximate Cursor `globs`.

| Template | Copy to (host) | Covers |
|----------|----------------|--------|
| [`packages.CLAUDE.md`](./packages.CLAUDE.md) | `packages/CLAUDE.md` | library / package TS work |
| [`apps.CLAUDE.md`](./apps.CLAUDE.md) | `apps/CLAUDE.md` | app / Next App Router / twelve-factor / deploy surface |

Edit paths if your monorepo layout differs. Always keep pins aimed at `docs/defaults/core/…` and `docs/overrides/…`.

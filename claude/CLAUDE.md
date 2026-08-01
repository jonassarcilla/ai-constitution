# Claude Code — host adapter

Follow the shared playbook in **`AGENTS.md`** (or `AGENT.md` if that is what this repo uses).

## Shared constitution

- Standards: `docs/defaults/core/02-standards/`
- Registry: `docs/defaults/core/00-global/defaults-index.mdc`
- Product overrides: `docs/overrides/` (wins over defaults)

**Precedence:** user chat > `AGENTS.md` / this file > `docs/overrides/` > `docs/defaults/core/`.

When implementing or reviewing, pin the relevant chapter (for example `docs/defaults/core/02-standards/typescript.mdc`, OWASP ASVS chapters under `security/owasp-asvs/`).

Do not maintain a second copy of standards in `.claude/`; add Claude-only skills/hooks there only when needed, and have them reference `docs/defaults/core/…`.

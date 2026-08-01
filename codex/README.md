# Codex / AGENTS.md adapter

Tool-agnostic playbook template. Many agents (Codex, and increasingly others) read root `AGENTS.md`.

[`AGENTS.md`](./AGENTS.md) includes a path → pin table derived from [`../core/00-global/applies-when.mdc`](../core/00-global/applies-when.mdc). There is no shared glob engine — the table is soft routing; CI is hard enforcement.

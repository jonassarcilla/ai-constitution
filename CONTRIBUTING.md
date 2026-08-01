# Contributing to cursor-docs-defaults

## What belongs here

- Industry and engineering standards that apply across TypeScript/React projects
- OWASP / WCAG / Clean Code shards and sync scripts
- Portable troubleshooting notes
- Generic templates (`rule-blueprint.mdc`)

## What does not belong here

- Product architecture, package boundary rules, or monorepo maps
- Always-apply workspace context for a specific host
- Host `AGENT.md` playbooks
- Storybook / marketing / product UI docs

Put those under the **host** `docs/overrides/` tree.

## Adding a rule

1. Copy [`templates/rule-blueprint.mdc`](./templates/rule-blueprint.mdc).
2. Use a **neutral** YAML `id` (no product prefix). Prefer domain prefixes (`TS-`, `SECURITY-`, …).
3. Set realistic `globs` (`packages/**`, `apps/**`, `src/**`) — avoid host package names.
4. Register the rule in [`00-global/defaults-index.mdc`](./00-global/defaults-index.mdc).
5. Keep wording project-agnostic (“this repository”, “the host project”).

## Regenerating OWASP content

```bash
node scripts/sync-asvs-mdc.mjs
node scripts/sync-wstg-mdc.mjs
```

Review the diff; do not hand-edit generated chapter bodies except metadata that the sync script owns.

## Release

Hosts consume this pack as a git submodule. Bump by committing here and updating the submodule gitlink in each host.

# Minimal host overrides

Copy these files into your host repo at `docs/overrides/`, then edit for your product.

```bash
cp -R docs/defaults/examples/overrides-minimal/* docs/overrides/
```

Required edits:

1. `00-global/workspace-context.mdc` — monorepo map, package names, always-apply bridge to your `AGENT.md`
2. `00-global/cursor-rules-index.mdc` — merge defaults IDs with your override IDs
3. Add package rules under `03-packages/` as needed

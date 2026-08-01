# ai-constitution

Reusable Cursor agent-rules pack (`.mdc` / `.md`) for TypeScript / React engineering standards: Clean Code, OWASP ASVS/WSTG, WCAG, Biome, and related shards.

Intended to be mounted by host repositories at **`docs/defaults`** via **git submodule**. Hosts keep product-specific rules under **`docs/overrides/`**.

## Precedence

**`docs/overrides/` > `docs/defaults/` > none.**

Same concern in both trees → override wins. Empty `overrides/` is valid (pure defaults).

## Layout

```text
00-global/          # meta-rules, defaults-index
01-architecture/    # portable patterns (twelve-factor)
02-standards/       # TS, React, security, compliance, clean-code, …
templates/          # rule-blueprint
troubleshooting/    # portable ops notes
scripts/            # sync-asvs-mdc, sync-wstg-mdc
examples/
  overrides-minimal/  # starter host override pack
```

## Install in a host repo

```bash
git submodule add git@github.com:jonassarcilla/ai-constitution.git docs/defaults
git submodule update --init --recursive
mkdir -p docs/overrides/00-global
cp -R docs/defaults/examples/overrides-minimal/* docs/overrides/
```

Wire Cursor path pointers under `.cursor/rules/` to `docs/defaults/...` and `docs/overrides/...`. Only the host `workspace-context.mdc` should use `alwaysApply: true`.

Keep root **`AGENT.md`** host-owned.

## Pin and update

- **Pin a SHA** (recommended for apps): commit the submodule gitlink; CI runs `git submodule update --init --recursive`.
- **Follow a branch:** `git submodule update --remote docs/defaults` then commit the new gitlink.

## ID scheme

Neutral prefixes in this pack: `TS-`, `BIOME-`, `REACT-`, `CC-`, `CR-`, `ASVS-`, `WSTG-`, `TEST-`, …  
Host product rules should use a project prefix (e.g. `SF-*`) under `docs/overrides/`.

Registry: [`00-global/defaults-index.mdc`](./00-global/defaults-index.mdc).

## Sync OWASP chapters

From a host that mounts this pack at `docs/defaults`:

```bash
node docs/defaults/scripts/sync-asvs-mdc.mjs
node docs/defaults/scripts/sync-wstg-mdc.mjs
```

Or add host `package.json` scripts that call those paths.

## Authoring

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [`templates/rule-blueprint.mdc`](./templates/rule-blueprint.mdc).

## Versioning

One semver for the whole pack. Hosts pin the submodule SHA or tag (e.g. `v0.1.0`).

```bash
git tag -a v0.1.0 -m "Initial release"
git push origin main --tags
```


# OWASP pin upgrade runbook

Use this when **changing the pinned edition** of ASVS or WSTG (new `v*.*.*` / `WSTG-v*` ID prefix). That is a constitution **minor** (breaking for hosts).

A **refresh** at the current pin (`npm run sync:asvs-mdc` / `sync:wstg-mdc` without editing version constants) is **not** a pin upgrade — see CHANGELOG maintenance notes.

## Current pins

| Framework | Constant | File | Host test prefix |
|-----------|----------|------|------------------|
| ASVS | `ASVS_VERSION = '5.0.0'` | `core/scripts/sync-asvs-mdc.mjs` | `OWASP-ASVS-v5.0.0-V*` / `v5.0.0-V*` |
| WSTG | `WSTG_VERSION = '4.2'`, `WSTG_ID_PREFIX = 'v42'` | `core/scripts/sync-wstg-mdc.mjs` | `WSTG-v42-*` |
| MASVS | v2 YAML | `core/scripts/sync-masvs-mdc.mjs` | `MASVS-*` |
| MASTG | GitHub `tests/` | `core/scripts/sync-mastg-mdc.mjs` | `MASTG-TEST-*` |

Do **not** bump MASVS/MASTG in the same PR as an ASVS/WSTG pin change unless CHANGELOG has separate breaking sections.

## ASVS upgrade

1. Pick a published GitHub tag (e.g. `v5.1.0`) and a matching flat JSON URL.
2. Set `ASVS_VERSION` and `ASVS_JSON_URL` in `sync-asvs-mdc.mjs`.
3. Delete `core/scripts/.cache/asvs-*.json` so the new JSON is fetched.
4. Run `npm run sync:asvs-mdc`.
5. Confirm `owasp-asvs.mdc` and `security/owasp-asvs/README.mdc` cite the new version.
6. Update example cites in `core/00-global/defaults-index.mdc`.

## WSTG upgrade

1. Confirm checklist schema and category IDs (e.g. `WSTG-INPV` vs `WSTG-INJT`).
2. Set `WSTG_VERSION` and `WSTG_ID_PREFIX` in `sync-wstg-mdc.mjs`.
3. Delete `core/scripts/.cache/wstg-*.json`.
4. Extend `CHAPTER_META` for any new category IDs.
5. Run `npm run sync:wstg-mdc`.

## Constitution release

- `CHANGELOG.md`: **Breaking** section listing old vs new ID prefixes.
- Bump `package.json` **minor** (e.g. `0.4.1` → `0.5.0`).
- Tag `v0.5.0`.

## Hosts (ScreamForm)

1. Bump `docs/defaults` submodule to the new tag.
2. Rename Vitest titles `OWASP-ASVS-v5.0.0-V*` → the new prefix.
3. Update `packages/react/vscode/src/docs/audit-taxonomy.ts` (`testNamePrefix`, summaries).
4. Extend `.github/workflows/vscode-test-catalog.yml` grep so the **old** prefix fails CI.
5. `bun run test:audit-all` and `bun run test:catalog` in `packages/react/vscode`.

### Verification

```bash
rg 'v5\.0\.0-V|WSTG-v42-' docs/defaults packages/
rg 'OWASP-ASVS-v5\.0\.0-V' packages/react/vscode/src
```

Expect **zero** hits at the retired prefix after a successful upgrade.

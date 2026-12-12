#!/usr/bin/env node
/**
 * Sync core/02-standards/security/owasp-masvs/*.mdc from OWASP MASVS v2 YAML.
 * Source: https://github.com/OWASP/masvs/blob/master/OWASP_MASVS.yaml
 *
 * Official control IDs (`MASVS-STORAGE-1`, …) stay canonical. Host/library
 * product-boundary notes are appended after each official control.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CORE_ROOT = path.resolve(__dirname, '..');
const CACHE_ROOT = path.join(CORE_ROOT, 'scripts');
const OUT_DIR = path.join(CORE_ROOT, '02-standards/security/owasp-masvs');
const MASVS_YAML_URL =
	'https://raw.githubusercontent.com/OWASP/masvs/master/OWASP_MASVS.yaml';

/** @type {Record<string, { num: string; slug: string; yamlId: string; priority: string; scope: 'library' | 'host' | 'shared'; globs: string[]; description: string; productNotes: Record<string, string> }>} */
const GROUP_META = {
	'MASVS-STORAGE': {
		num: '01',
		slug: 'storage',
		yamlId: 'MASVS-M01-001',
		priority: 'P1',
		scope: 'library',
		globs: ['packages/react/native/**'],
		description:
			'Trigger when React Native library persists or caches form data (dormant until packages/react/native exists)',
		productNotes: {
			'MASVS-STORAGE-1':
				'Library must **not** store credentials, tokens, or API keys in AsyncStorage, MMKV, or unencrypted local storage. Sensitive persistence is a **host app** responsibility (Keychain / Keystore).',
			'MASVS-STORAGE-2':
				'Do **not** persist submitted or draft form values to device storage from `@screamform/react-native` widgets. State stays in memory or host-controlled secure storage.',
		},
	},
	'MASVS-CRYPTO': {
		num: '02',
		slug: 'crypto',
		yamlId: 'MASVS-M02-001',
		priority: 'P2',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description:
			'Trigger when mobile host app implements cryptography or key management (dormant until apps/mobile exists)',
		productNotes: {
			'MASVS-CRYPTO-1':
				'Form library must not roll custom crypto. Host apps follow platform Keychain/Keystore and ASVS V11.',
			'MASVS-CRYPTO-2':
				'Key lifecycle is **host-app / SOA** — not implemented inside UI widgets.',
		},
	},
	'MASVS-AUTH': {
		num: '03',
		slug: 'auth',
		yamlId: 'MASVS-M03-001',
		priority: 'P2',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description:
			'Trigger when mobile host app implements authentication (dormant until apps/mobile exists)',
		productNotes: {
			'MASVS-AUTH-1':
				'Host apps implement authentication, session lifecycle, and token storage. Pair with MASTG auth tests.',
			'MASVS-AUTH-2':
				'The form library provides **widgets only** — it must not implement login servers, token refresh, or credential vaults.',
		},
	},
	'MASVS-NETWORK': {
		num: '04',
		slug: 'network',
		yamlId: 'MASVS-M04-001',
		priority: 'P2',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description:
			'Trigger when mobile host app configures network/TLS (dormant until apps/mobile exists)',
		productNotes: {
			'MASVS-NETWORK-1':
				'Host apps submitting form data must use HTTPS with modern TLS. No cleartext exceptions for authenticated endpoints.',
			'MASVS-NETWORK-2':
				'Certificate or public-key pinning is a host-app decision documented in SOA — not implemented inside the form library.',
		},
	},
	'MASVS-PLATFORM': {
		num: '05',
		slug: 'platform-interaction',
		yamlId: 'MASVS-M05-001',
		priority: 'P1',
		scope: 'library',
		globs: ['packages/react/native/**'],
		description:
			'Trigger when React Native inputs handle sensitive data, clipboard, or autofill (dormant until packages/react/native exists)',
		productNotes: {
			'MASVS-PLATFORM-1':
				'Password and sensitive fields must use `secureTextEntry` / equivalent platform masking.',
			'MASVS-PLATFORM-2':
				'WebViews in host shells: MASVS for **integration**; ASVS/WSTG for web widgets inside WebView.',
			'MASVS-PLATFORM-3':
				'Restrict clipboard / autofill hints on sensitive fields; do not leak field values via screenshots in debug tooling.',
		},
	},
	'MASVS-CODE': {
		num: '06',
		slug: 'code-quality',
		yamlId: 'MASVS-M06-001',
		priority: 'P1',
		scope: 'library',
		globs: ['packages/react/native/**'],
		description:
			'Trigger when React Native library code quality affects security (dormant until packages/react/native exists)',
		productNotes: {
			'MASVS-CODE-3':
				'Scan dependencies in the RN package like any host (`dependency-governance.mdc`).',
			'MASVS-CODE-4':
				'No `eval` / `new Function`. Import `@screamform/core` for validation. No WebView unless explicitly documented.',
		},
	},
	'MASVS-RESILIENCE': {
		num: '07',
		slug: 'resilience',
		yamlId: 'MASVS-M07-001',
		priority: 'P2',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description:
			'Trigger when mobile host app resilience controls apply (dormant until apps/mobile exists)',
		productNotes: {
			'MASVS-RESILIENCE-1':
				'Root/jailbreak policy is **host app only**. Not required in the form library.',
		},
	},
	'MASVS-PRIVACY': {
		num: '08',
		slug: 'privacy',
		yamlId: 'MASVS-M08-001',
		priority: 'P1',
		scope: 'shared',
		globs: ['packages/react/native/**', 'packages/telemetry-ts/**'],
		description:
			'Trigger when React Native or telemetry paths could leak PII (dormant until packages/react/native exists)',
		productNotes: {
			'MASVS-PRIVACY-1':
				'No field values in logs or analytics from library widgets.',
			'MASVS-PRIVACY-2':
				'Scrub PII from telemetry spans (`@screamform/telemetry-ts`).',
		},
	},
};

function yamlQuote(s) {
	return JSON.stringify(s);
}

function firstLine(text) {
	return String(text || '')
		.replace(/\s+/g, ' ')
		.trim()
		.slice(0, 120);
}

function parseMasvsYaml(raw) {
	const groups = [];
	let current = null;
	let control = null;
	let field = null;
	let buf = [];

	const flushField = () => {
		if (!field) return;
		const value = buf.join('\n').replace(/^['"]|['"]$/g, '').trim();
		if (control) {
			control[field] = value;
		} else if (current) {
			current[field] = value;
		}
		field = null;
		buf = [];
	};

	for (const line of raw.split(/\r?\n/)) {
		const groupStart = line.match(/^- id: (MASVS-[A-Z]+)\s*$/);
		if (groupStart) {
			flushField();
			if (current) groups.push(current);
			current = { id: groupStart[1], controls: [] };
			control = null;
			continue;
		}
		const controlStart = line.match(/^\s+- id: (MASVS-[A-Z]+-\d+)\s*$/);
		if (controlStart && current) {
			flushField();
			control = { id: controlStart[1] };
			current.controls.push(control);
			continue;
		}
		const kv = line.match(/^\s+(index|title|statement|description):[ \t]*(.*)$/);
		if (kv && (current || control)) {
			flushField();
			const key = kv[1];
			const rest = kv[2];
			if (rest === "'" || rest === '"' || rest === '') {
				field = key;
				buf = [];
			} else {
				const target = control || current;
				target[key] = rest.replace(/^['"]|['"]$/g, '');
			}
			continue;
		}
		if (field) {
			if (line.trim() === "'") {
				flushField();
			} else {
				buf.push(line.replace(/^\s{4}/, ''));
			}
		}
	}
	flushField();
	if (current) groups.push(current);
	return groups;
}

function buildChapter(group, meta) {
	const canonical = `docs/defaults/core/02-standards/security/owasp-masvs/M${meta.num}-${meta.slug}.mdc`;
	const indexRows = group.controls
		.map((c) => `| [${c.id}](#${c.id.toLowerCase()}) | ${firstLine(c.statement)} |`)
		.join('\n');

	const blocks = group.controls
		.map((c) => {
			const product = meta.productNotes[c.id];
			const productBlock = product
				? `\n**Product boundary:** ${product}\n`
				: '';
			return `#### ${c.id}

**MASVS:** ${group.id} · **Default scope:** ${meta.scope}

**Verify that:** ${c.statement}

${firstLine(c.description)}
${productBlock}
**@security tests:** cite \`${c.id}:\` when the RN or mobile host package exists.

---`;
		})
		.join('\n\n');

	return `---
id: ${meta.yamlId}
priority: ${meta.priority}
reference: "OWASP MASVS v2 | ${group.id}"
description: ${yamlQuote(meta.description)}
globs: ${JSON.stringify(meta.globs)}
alwaysApply: false
---

# ${meta.yamlId}: ${group.title || group.id}

**Canonical path:** \`${canonical}\`. **Index:** [README.mdc](./README.mdc).

**Official group:** [${group.id}](https://mas.owasp.org/MASVS/${group.id}/). **Scope:** \`${meta.scope}\` (library = \`packages/react/native/**\`; host = \`apps/mobile/**\`; shared = both / telemetry).

**Never pin on web-only packages** — see [deployment-surface.mdc](../deployment-surface.mdc).

---

## Requirement index

| ID | Summary |
|----|---------|
${indexRows}

---

## 2. Core constraints

${blocks}

## 3. Related

- [MASVS index](./README.mdc) · [MASTG](../owasp-mastg/README.mdc)
- [Deployment surface](../deployment-surface.mdc)
`;
}

function buildReadme(chapters) {
	const rows = chapters
		.map(
			({ group, meta, fileName, count }) =>
				`| \`${meta.yamlId}\` | ${group.id} ${group.title} | ${meta.scope} | ${count} | [\`${fileName}\`](./${fileName}) |`,
		)
		.join('\n');

	return `---
id: MASVS-INDEX
priority: P2
reference: "OWASP MASVS v2"
description: "Trigger when citing OWASP MASVS mobile verification (dormant until packages/react/native exists)"
globs: ["packages/react/native/**", "apps/mobile/**"]
alwaysApply: false
---

# MASVS-INDEX: OWASP Mobile Application Security Verification Standard

**Source:** [OWASP MASVS v2](https://mas.owasp.org/MASVS/). **Regenerate:** \`node scripts/sync-masvs-mdc.mjs\` (or \`bun run sync:masvs-mdc\`).

**Status:** Rules are **indexed and citable**. Globs stay dormant until \`packages/react/native/\` or \`apps/mobile/\` contain files.

**Never pin on web-only packages** — mobile browser uses [ASVS](./owasp-asvs/README.mdc) + [WSTG](./owasp-wstg/README.mdc). See [deployment-surface.mdc](../deployment-surface.mdc).

## Chapter index

| ID | Group | Scope | Controls | File |
|----|-------|-------|----------|------|
${rows}

## Activation

1. **Library PRs** (\`packages/react/native/**\`): pin **library/shared** chapters (STORAGE, PLATFORM, CODE, PRIVACY) + ASVS V2 via \`@screamform/core\`.
2. **Host app PRs** (\`apps/mobile/**\`): pin **full index** + [MASTG](../owasp-mastg/README.mdc). Certification evidence lives in host \`compliance/SOA.md\`, not in the UI kit.

## Composer usage

\`\`\`text
React Native password field — @docs/defaults/core/02-standards/security/owasp-masvs/M05-platform-interaction.mdc (MASVS-PLATFORM-1).
\`\`\`
`;
}

function buildRouterStub(chapters) {
	const rows = chapters
		.map(
			({ meta, fileName }) =>
				`| \`${meta.yamlId}\` | [\`${fileName}\`](./security/owasp-masvs/${fileName}) |`,
		)
		.join('\n');

	return `---
id: MASVS-ROOT
priority: P2
reference: "OWASP MASVS v2"
description: "Pointer to OWASP MASVS mobile verification rules (dormant until packages/react/native exists)"
globs: ["packages/react/native/**", "apps/mobile/**"]
alwaysApply: false
---

# OWASP MASVS v2 (index)

This file is a **router stub**. MASVS content lives under [\`security/owasp-masvs/\`](./security/owasp-masvs/README.mdc).

**Start here:** [\`security/owasp-masvs/README.mdc\`](./security/owasp-masvs/README.mdc) (\`MASVS-INDEX\`).

**Status:** Full MASVS v2 **index** (all eight groups). Product enforcement stays **library subset vs host SOA**.

**Never pin on web-only packages** — see [\`deployment-surface.mdc\`](./security/deployment-surface.mdc).

**Regenerate:** \`node scripts/sync-masvs-mdc.mjs\` (or \`bun run sync:masvs-mdc\`).

## Chapters

| ID | File |
|----|------|
${rows}
`;
}

async function loadYaml() {
	const cachePath = path.join(CACHE_ROOT, '.cache/OWASP_MASVS.yaml');
	if (!fs.existsSync(path.dirname(cachePath))) {
		fs.mkdirSync(path.dirname(cachePath), { recursive: true });
	}
	if (!fs.existsSync(cachePath)) {
		console.log(`Fetching ${MASVS_YAML_URL} …`);
		const res = await fetch(MASVS_YAML_URL);
		if (!res.ok) {
			throw new Error(`Failed to fetch MASVS YAML: ${res.status}`);
		}
		fs.writeFileSync(cachePath, await res.text(), 'utf8');
	}
	return fs.readFileSync(cachePath, 'utf8');
}

async function main() {
	const groups = parseMasvsYaml(await loadYaml());
	fs.mkdirSync(OUT_DIR, { recursive: true });

	const chapters = [];
	for (const group of groups) {
		const meta = GROUP_META[group.id];
		if (!meta) {
			console.warn(`No GROUP_META for ${group.id} — skipping`);
			continue;
		}
		const fileName = `M${meta.num}-${meta.slug}.mdc`;
		fs.writeFileSync(path.join(OUT_DIR, fileName), buildChapter(group, meta), 'utf8');
		chapters.push({ group, meta, fileName, count: group.controls.length });
		console.log(`Wrote ${fileName} (${group.controls.length} controls)`);
	}

	chapters.sort((a, b) => a.meta.num.localeCompare(b.meta.num));
	fs.writeFileSync(path.join(OUT_DIR, 'README.mdc'), buildReadme(chapters), 'utf8');
	fs.writeFileSync(
		path.join(CORE_ROOT, '02-standards/owasp-masvs.mdc'),
		buildRouterStub(chapters),
		'utf8',
	);
	console.log('Wrote owasp-masvs/README.mdc and router stub');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});

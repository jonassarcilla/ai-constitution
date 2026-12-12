#!/usr/bin/env node
/**
 * Sync core/02-standards/security/owasp-mastg/*.mdc from OWASP MASTG test folders.
 * Source: https://github.com/OWASP/mastg/tree/master/tests (android + ios)
 *
 * Test IDs stay `MASTG-TEST-*`. Grouped by MASVS v2 control group.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CORE_ROOT = path.resolve(__dirname, '..');
const CACHE_ROOT = path.join(CORE_ROOT, 'scripts');
const OUT_DIR = path.join(CORE_ROOT, '02-standards/security/owasp-mastg');
const GITHUB_API = 'https://api.github.com/repos/OWASP/mastg/contents';

/** @type {Record<string, { num: string; slug: string; yamlId: string; masvsFile: string; scope: string; globs: string[]; description: string }>} */
const GROUP_META = {
	'MASVS-STORAGE': {
		num: '01',
		slug: 'storage-testing',
		yamlId: 'MASTG-T01-001',
		masvsFile: 'M01-storage.mdc',
		scope: 'library',
		globs: ['packages/react/native/**', 'apps/mobile/**'],
		description:
			'Trigger when testing React Native storage security (dormant until packages/react/native exists)',
	},
	'MASVS-CRYPTO': {
		num: '02',
		slug: 'crypto-testing',
		yamlId: 'MASTG-T02-001',
		masvsFile: 'M02-crypto.mdc',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description: 'Trigger when testing mobile host cryptography (dormant until apps/mobile exists)',
	},
	'MASVS-AUTH': {
		num: '03',
		slug: 'auth-testing',
		yamlId: 'MASTG-T03-001',
		masvsFile: 'M03-auth.mdc',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description: 'Trigger when testing mobile host authentication (dormant until apps/mobile exists)',
	},
	'MASVS-NETWORK': {
		num: '04',
		slug: 'network-testing',
		yamlId: 'MASTG-T04-001',
		masvsFile: 'M04-network.mdc',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description: 'Trigger when testing mobile TLS / pinning (dormant until apps/mobile exists)',
	},
	'MASVS-PLATFORM': {
		num: '05',
		slug: 'platform-testing',
		yamlId: 'MASTG-T05-001',
		masvsFile: 'M05-platform-interaction.mdc',
		scope: 'library',
		globs: ['packages/react/native/**', 'apps/mobile/**'],
		description:
			'Trigger when testing platform IPC, WebView, and UI leakage (dormant until RN/mobile exists)',
	},
	'MASVS-CODE': {
		num: '06',
		slug: 'code-quality-testing',
		yamlId: 'MASTG-T06-001',
		masvsFile: 'M06-code-quality.mdc',
		scope: 'library',
		globs: ['packages/react/native/**', 'apps/mobile/**'],
		description: 'Trigger when testing mobile code quality and input handling',
	},
	'MASVS-RESILIENCE': {
		num: '07',
		slug: 'resilience-testing',
		yamlId: 'MASTG-T07-001',
		masvsFile: 'M07-resilience.mdc',
		scope: 'host',
		globs: ['apps/mobile/**'],
		description: 'Trigger when testing anti-tamper / reverse-engineering controls (host app)',
	},
	'MASVS-PRIVACY': {
		num: '08',
		slug: 'privacy-testing',
		yamlId: 'MASTG-T08-001',
		masvsFile: 'M08-privacy.mdc',
		scope: 'shared',
		globs: ['packages/react/native/**', 'apps/mobile/**'],
		description: 'Trigger when testing mobile privacy / data minimization',
	},
};

function yamlQuote(s) {
	return JSON.stringify(s);
}

async function githubList(relPath) {
	const cachePath = path.join(
		CACHE_ROOT,
		'.cache/mastg',
		`${relPath.replaceAll('/', '_')}.json`,
	);
	if (!fs.existsSync(path.dirname(cachePath))) {
		fs.mkdirSync(path.dirname(cachePath), { recursive: true });
	}
	if (fs.existsSync(cachePath)) {
		return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
	}
	const url = `${GITHUB_API}/${relPath}?ref=master`;
	console.log(`Fetching ${url} …`);
	const res = await fetch(url, {
		headers: { 'User-Agent': 'ai-constitution-sync-mastg', Accept: 'application/vnd.github+json' },
	});
	if (!res.ok) {
		throw new Error(`GitHub API ${res.status} for ${relPath}`);
	}
	const json = await res.json();
	fs.writeFileSync(cachePath, JSON.stringify(json, null, 2), 'utf8');
	return json;
}

function parseTestId(name) {
	const match = /^(MASTG-TEST(?:-BETA)?-\d+)/.exec(name);
	return match ? match[1] : null;
}

async function collectTests(platform) {
	const groups = await githubList(`tests/${platform}`);
	/** @type {Record<string, { id: string; platform: string; path: string }[]>} */
	const byGroup = {};
	for (const entry of groups) {
		if (entry.type !== 'dir' || !entry.name.startsWith('MASVS-')) continue;
		const groupId = entry.name;
		const files = await githubList(entry.path);
		for (const file of files) {
			if (file.type !== 'file' || !file.name.endsWith('.md')) continue;
			const id = parseTestId(file.name);
			if (!id) continue;
			(byGroup[groupId] ??= []).push({
				id,
				platform,
				path: file.path,
				html: file.html_url,
			});
		}
	}
	return byGroup;
}

function buildChapter(groupId, tests, meta) {
	const canonical = `docs/defaults/core/02-standards/security/owasp-mastg/T${meta.num}-${meta.slug}.mdc`;
	const unique = [...new Map(tests.map((t) => [t.id, t])).values()].sort((a, b) =>
		a.id.localeCompare(b.id, undefined, { numeric: true }),
	);
	const indexRows = unique
		.map(
			(t) =>
				`| [${t.id}](#${t.id.toLowerCase()}) | ${t.platform} | [upstream](https://github.com/OWASP/mastg/blob/master/${t.path}) |`,
		)
		.join('\n');

	const blocks = unique
		.map((t) => {
			return `#### ${t.id}

**MASTG:** ${groupId} · **Platform:** ${t.platform} · **Default scope:** ${meta.scope}

Map this procedure to [${meta.masvsFile}](../owasp-masvs/${meta.masvsFile}) when writing \`@security\` tests for native surfaces.

**Upstream:** [${t.path}](https://github.com/OWASP/mastg/blob/master/${t.path})

---`;
		})
		.join('\n\n');

	return `---
id: ${meta.yamlId}
priority: P2
reference: "OWASP MASTG | ${groupId}"
description: ${yamlQuote(meta.description)}
globs: ${JSON.stringify(meta.globs)}
alwaysApply: false
---

# ${meta.yamlId}: ${groupId} testing

**Canonical path:** \`${canonical}\`. **MASVS:** [${meta.masvsFile}](../owasp-masvs/${meta.masvsFile}). **Index:** [README.mdc](./README.mdc).

**Status:** Indexed from [OWASP MASTG tests](https://mas.owasp.org/MASTG/tests/). Globs stay dormant until \`packages/react/native/\` or \`apps/mobile/\` exist.

---

## Test index

| ID | Platform | Upstream |
|----|----------|----------|
${indexRows}

---

## 2. Test scenarios

${blocks}

## 3. Related

- [MASTG index](./README.mdc) · [MASVS ${groupId}](../owasp-masvs/${meta.masvsFile})
`;
}

function buildReadme(chapters) {
	const rows = chapters
		.map(
			({ groupId, meta, fileName, count }) =>
				`| \`${meta.yamlId}\` | ${groupId} | ${meta.scope} | ${count} | [\`${fileName}\`](./${fileName}) |`,
		)
		.join('\n');

	return `---
id: MASTG-INDEX
priority: P2
reference: "OWASP MASTG"
description: "Trigger when citing OWASP MASTG mobile test procedures (dormant until packages/react/native exists)"
globs: ["packages/react/native/**", "apps/mobile/**"]
alwaysApply: false
---

# MASTG-INDEX: OWASP Mobile Application Security Testing Guide

**Source:** [OWASP MASTG](https://mas.owasp.org/MASTG/). **Regenerate:** \`node scripts/sync-mastg-mdc.mjs\` (or \`bun run sync:mastg-mdc\`).

**Pairs with:** [MASVS](../owasp-masvs/README.mdc) (what to verify) · [MASTG tests](https://mas.owasp.org/MASTG/tests/)

**Test IDs:** \`MASTG-TEST-*\` (and \`MASTG-TEST-BETA-*\` when present).

## Chapter index

| ID | MASVS group | Scope | Tests | File |
|----|-------------|-------|-------|------|
${rows}

## Composer usage

\`\`\`text
When RN package exists — map storage test to @docs/defaults/core/02-standards/security/owasp-mastg/T01-storage-testing.mdc (MASTG-TEST-0001).
\`\`\`
`;
}

function buildRouterStub(chapters) {
	const rows = chapters
		.map(
			({ meta, fileName }) =>
				`| \`${meta.yamlId}\` | [\`${fileName}\`](./security/owasp-mastg/${fileName}) |`,
		)
		.join('\n');

	return `---
id: MASTG-ROOT
priority: P2
reference: "OWASP MASTG"
description: "Pointer to OWASP MASTG mobile test procedures (dormant until packages/react/native or apps/mobile exists)"
globs: ["packages/react/native/**", "apps/mobile/**"]
alwaysApply: false
---

# OWASP MASTG (index)

This file is a **router stub**. MASTG content lives under [\`security/owasp-mastg/\`](./security/owasp-mastg/README.mdc).

**Start here:** [\`security/owasp-mastg/README.mdc\`](./security/owasp-mastg/README.mdc) (\`MASTG-INDEX\`).

**Test IDs:** \`MASTG-TEST-*\`.

**Pair with:** [MASVS](./security/owasp-masvs/README.mdc) (verification) · [deployment-surface.mdc](./security/deployment-surface.mdc)

**Regenerate:** \`node scripts/sync-mastg-mdc.mjs\` (or \`bun run sync:mastg-mdc\`).

## Chapters

| ID | File |
|----|------|
${rows}
`;
}

async function main() {
	const android = await collectTests('android');
	const ios = await collectTests('ios');
	const groupIds = new Set([...Object.keys(android), ...Object.keys(ios)]);

	fs.mkdirSync(OUT_DIR, { recursive: true });
	const chapters = [];

	for (const groupId of [...groupIds].sort()) {
		const meta = GROUP_META[groupId];
		if (!meta) {
			console.warn(`No GROUP_META for ${groupId} — skipping`);
			continue;
		}
		const tests = [...(android[groupId] ?? []), ...(ios[groupId] ?? [])];
		const fileName = `T${meta.num}-${meta.slug}.mdc`;
		fs.writeFileSync(path.join(OUT_DIR, fileName), buildChapter(groupId, tests, meta), 'utf8');
		chapters.push({ groupId, meta, fileName, count: tests.length });
		console.log(`Wrote ${fileName} (${tests.length} tests)`);
	}

	chapters.sort((a, b) => a.meta.num.localeCompare(b.meta.num));
	fs.writeFileSync(path.join(OUT_DIR, 'README.mdc'), buildReadme(chapters), 'utf8');
	fs.writeFileSync(
		path.join(CORE_ROOT, '02-standards/owasp-mastg.mdc'),
		buildRouterStub(chapters),
		'utf8',
	);
	console.log('Wrote owasp-mastg/README.mdc and router stub');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});

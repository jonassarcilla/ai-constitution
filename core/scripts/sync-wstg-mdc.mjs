#!/usr/bin/env node
/**
 * Sync docs/defaults/core/02-standards/security/owasp-wstg/*.mdc from OWASP WSTG checklist.
 * Source: https://github.com/OWASP/wstg (checklists/checklist.json)
 * IDs use WSTG-v42-{CATEGORY}-{NN} per OWASP versioned referencing guidance.
 * Note: checklist.json is maintained on master; the v4.2 git tag predates the JSON
 * checklist — test IDs align with WSTG v4.2 categories (INFO–CLNT) plus APIT when present.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CORE_ROOT = path.resolve(__dirname, '..');
const CACHE_ROOT = path.join(CORE_ROOT, 'scripts');
// Host root when pack is mounted at docs/defaults
const ROOT = path.resolve(__dirname, '../../../..');
const OUT_DIR = path.join(CORE_ROOT, '02-standards/security/owasp-wstg');
const WSTG_VERSION = '4.2';
const WSTG_ID_PREFIX = 'v42';
const CHECKLIST_URL =
	'https://raw.githubusercontent.com/OWASP/wstg/master/checklists/checklist.json';

/** @type {Record<string, { num: string; slug: string; yamlId: string; priority: string; globs: string[]; description: string; screamformScope: string; asvsChapters: string }>} */
const CHAPTER_META = {
	'WSTG-INFO': {
		num: '01',
		slug: 'information-gathering',
		yamlId: 'WSTG-W01-INFO-001',
		priority: 'P3',
		globs: ['apps/**/src/**'],
		description:
			'Trigger when mapping recon / information-gathering tests for deployed host apps',
		screamformScope: 'host-app',
		asvsChapters: 'V15 (architecture)',
	},
	'WSTG-CONF': {
		num: '02',
		slug: 'configuration-and-deployment',
		yamlId: 'WSTG-W02-CONF-001',
		priority: 'P3',
		globs: ['apps/**/src/**', '**/*.json', '**/*.yaml', '**/*.yml'],
		description:
			'Trigger when testing deployment config, headers, and platform hardening',
		screamformScope: 'host-app',
		asvsChapters: 'V13 (configuration)',
	},
	'WSTG-IDNT': {
		num: '03',
		slug: 'identity-management',
		yamlId: 'WSTG-W03-IDNT-001',
		priority: 'P2',
		globs: ['apps/**/src/**'],
		description: 'Trigger when testing registration, provisioning, and account lifecycle',
		screamformScope: 'host-app',
		asvsChapters: 'V6 (authentication)',
	},
	'WSTG-ATHN': {
		num: '04',
		slug: 'authentication-testing',
		yamlId: 'WSTG-W04-ATHN-001',
		priority: 'P2',
		globs: ['apps/**/src/**', 'packages/**/src/**/auth/**'],
		description: 'Trigger when testing login, credentials, MFA, and auth bypass',
		screamformScope: 'host-app',
		asvsChapters: 'V6 (authentication)',
	},
	'WSTG-ATHZ': {
		num: '05',
		slug: 'authorization-testing',
		yamlId: 'WSTG-W05-ATHZ-001',
		priority: 'P2',
		globs: ['apps/**/src/**'],
		description: 'Trigger when testing access control, IDOR, and privilege escalation',
		screamformScope: 'host-app',
		asvsChapters: 'V8 (authorization)',
	},
	'WSTG-SESS': {
		num: '06',
		slug: 'session-management-testing',
		yamlId: 'WSTG-W06-SESS-001',
		priority: 'P2',
		globs: ['apps/**/src/**'],
		description: 'Trigger when testing sessions, cookies, logout, and session fixation',
		screamformScope: 'host-app',
		asvsChapters: 'V7 (session management)',
	},
	'WSTG-INPV': {
		num: '07',
		slug: 'input-validation',
		yamlId: 'WSTG-W07-INPV-001',
		priority: 'P1',
		globs: [
			'packages/core/src/**',
			'packages/react/*/src/**',
			'apps/**/src/**',
		],
		description:
			'Trigger when testing injection, fuzzing, and input validation (forms, schemas)',
		screamformScope: 'library',
		asvsChapters: 'V2 (validation and business logic)',
	},
	'WSTG-INJT': {
		num: '07',
		slug: 'injection',
		yamlId: 'WSTG-W07-INJT-001',
		priority: 'P1',
		globs: [
			'packages/core/src/**',
			'packages/react/*/src/**',
			'apps/**/src/**',
		],
		description:
			'Trigger when testing injection (XSS, SQLi, command, SSTI, SSRF) and related input attacks',
		screamformScope: 'library',
		asvsChapters: 'V1 (encoding), V2 (validation)',
	},
	'WSTG-WASM': {
		num: '13',
		slug: 'webassembly-testing',
		yamlId: 'WSTG-W13-WASM-001',
		priority: 'P3',
		globs: ['apps/**/src/**', 'packages/**/**/*.wasm'],
		description: 'Trigger when testing WebAssembly modules in host apps',
		screamformScope: 'host-app',
		asvsChapters: 'V15 (architecture)',
	},
	'WSTG-ERRH': {
		num: '08',
		slug: 'error-handling',
		yamlId: 'WSTG-W08-ERRH-001',
		priority: 'P2',
		globs: ['packages/core/src/**', 'packages/react/*/src/**', 'apps/**/src/**'],
		description: 'Trigger when testing error messages, stack traces, and safe failures',
		screamformScope: 'library',
		asvsChapters: 'V16 (logging and error handling)',
	},
	'WSTG-CRYP': {
		num: '09',
		slug: 'weak-cryptography',
		yamlId: 'WSTG-W09-CRYP-001',
		priority: 'P2',
		globs: ['packages/**/src/**', 'apps/**/src/**'],
		description: 'Trigger when testing weak crypto, TLS, and sensitive data transport',
		screamformScope: 'host-app',
		asvsChapters: 'V11 (cryptography), V12 (communication)',
	},
	'WSTG-BUSL': {
		num: '10',
		slug: 'business-logic',
		yamlId: 'WSTG-W10-BUSL-001',
		priority: 'P2',
		globs: ['packages/core/src/**', 'apps/**/src/**'],
		description: 'Trigger when testing business-logic flaws and workflow abuse',
		screamformScope: 'library',
		asvsChapters: 'V2 (validation and business logic)',
	},
	'WSTG-CLNT': {
		num: '11',
		slug: 'client-side-testing',
		yamlId: 'WSTG-W11-CLNT-001',
		priority: 'P1',
		globs: ['packages/react/*/src/**', 'apps/**/src/**'],
		description:
			'Trigger when testing DOM XSS, client-side storage, CORS, and browser security',
		screamformScope: 'library',
		asvsChapters: 'V1 (encoding), V3 (web frontend)',
	},
	'WSTG-APIT': {
		num: '12',
		slug: 'api-testing',
		yamlId: 'WSTG-W12-APIT-001',
		priority: 'P2',
		globs: ['apps/**/src/**', 'packages/**/src/**/api/**'],
		description: 'Trigger when testing REST/GraphQL API security',
		screamformScope: 'host-app',
		asvsChapters: 'V4 (API and web service)',
	},
};

function citeId(testId) {
	// WSTG-INJT-01 -> WSTG-v42-INJT-01
	const match = /^WSTG-([A-Z0-9]+)-(\d+)$/.exec(testId);
	if (!match) {
		return testId;
	}
	return `WSTG-${WSTG_ID_PREFIX}-${match[1]}-${match[2]}`;
}

function anchorId(cited) {
	return cited.toLowerCase();
}

function truncate(text, max = 80) {
	const clean = text.replace(/\s+/g, ' ').trim();
	if (!clean) {
		return '—';
	}
	return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`;
}

function yamlQuote(value) {
	return JSON.stringify(value);
}

function formatObjectives(objectives) {
	if (!objectives || objectives.length === 0) {
		return 'See upstream reference.';
	}
	const items = objectives.filter((o) => o && o.trim());
	if (items.length === 0) {
		return 'See upstream reference.';
	}
	if (items.length === 1) {
		return items[0];
	}
	return items.map((o) => `- ${o}`).join('\n');
}

function buildChapterMdc(categoryName, categoryId, tests, meta) {
	const fileName = `W${meta.num}-${meta.slug}.mdc`;
	const canonical = `docs/defaults/core/02-standards/security/owasp-wstg/${fileName}`;

	const indexRows = tests
		.map((t) => {
			const id = citeId(t.id);
			return `| [${id}](#${anchorId(id)}) | ${meta.screamformScope} | ${truncate(t.name)} |`;
		})
		.join('\n');

	const testBlocks = tests
		.map((t) => {
			const id = citeId(t.id);
			const ref = t.reference || t.Reference || '';
			const objectives = formatObjectives(t.objectives || t.Objectives);
			return `#### ${id}

**WSTG:** \`${t.id}\` · **Default scope:** ${meta.screamformScope} · **ASVS:** ${meta.asvsChapters}

**Test:** ${t.name}

**Objectives:**

${objectives}

**Reference:** ${ref}

---`;
		})
		.join('\n\n');

	return `---
id: ${meta.yamlId}
priority: ${meta.priority}
reference: "OWASP WSTG v${WSTG_VERSION} | ${categoryId} ${categoryName}"
description: ${yamlQuote(meta.description)}
globs: ${JSON.stringify(meta.globs)}
alwaysApply: false
---

# ${meta.yamlId}: ${categoryName}

**Canonical path:** \`${canonical}\`. **Index:** [README.mdc](./README.mdc). Test IDs use \`WSTG-v42-{CATEGORY}-{NN}\` per [OWASP WSTG referencing guidance](https://owasp.org/www-project-web-security-testing-guide/).

---

## 1. Context and scope

Applies to **WSTG ${categoryId}** (${categoryName}) when mapping pen-test or automated security checks to the upstream standard.

**Default priority:** ${meta.priority}. **Default scope:** \`${meta.screamformScope}\` — pin [deployment-surface.mdc](../deployment-surface.mdc) when unsure (mobile browser uses WSTG, not MASVS).

**ASVS cross-ref:** ${meta.asvsChapters}.

## Requirement index

Cite in prompts: \`@${canonical}\` + \`${citeId(tests[0]?.id || 'WSTG-INFO-01')}\`, or the file-level YAML \`id\`.

| ID | Default scope | Summary |
|----|------------------|---------|
${indexRows}

---
## 2. Test scenarios

${testBlocks}

## 3. Related

- [WSTG index](./README.mdc)
- [Deployment surface](../deployment-surface.mdc)
- [OWASP Web Security Testing Guide v${WSTG_VERSION}](https://owasp.org/www-project-web-security-testing-guide/)
`;
}

function buildReadme(chapters) {
	const rows = chapters
		.map(({ categoryId, categoryName, meta, fileName, count }) => {
			return `| ${meta.yamlId} | ${categoryId} ${categoryName} | ${count} | [\`${fileName}\`](./${fileName}) |`;
		})
		.join('\n');

	return `---
id: WSTG-INDEX
priority: P1
reference: "OWASP WSTG v${WSTG_VERSION}"
description: "Trigger when citing OWASP WSTG v4.2 web security test scenarios by category"
globs: ["packages/**", "apps/**"]
alwaysApply: false
---

# WSTG-INDEX: OWASP Web Security Testing Guide

**Source:** [OWASP WSTG](https://owasp.org/www-project-web-security-testing-guide/) v${WSTG_VERSION}. **Regenerate:** \`node scripts/sync-wstg-mdc.mjs\` (or \`bun run sync:wstg-mdc\`).

**Test IDs:** \`WSTG-v42-{CATEGORY}-{NN}\` (e.g. \`WSTG-v42-INJT-01\`) — see [referencing guidance](https://owasp.org/www-project-web-security-testing-guide/).

**Layering:** WSTG describes *how to test*; pair with [ASVS](./owasp-asvs/README.mdc) for *what must be verified*. Mobile browser = WSTG + ASVS, not MASVS — see [deployment-surface.mdc](../deployment-surface.mdc).

## Chapter index (WSTG v${WSTG_VERSION})

| ID | Category | Tests | File |
|----|----------|-------|------|
${rows}

## Composer usage

\`\`\`text
Map form injection test to @docs/defaults/core/02-standards/security/owasp-wstg/W07-injection.mdc (WSTG-v42-INJT-01).
Map DOM XSS test to @docs/defaults/core/02-standards/security/owasp-wstg/W11-client-side-testing.mdc (WSTG-v42-CLNT-01).
\`\`\`
`;
}

function buildRouterStub(chapters) {
	const rows = chapters
		.map(({ meta, fileName }) => {
			return `| \`${meta.yamlId}\` | [\`${fileName}\`](./security/owasp-wstg/${fileName}) |`;
		})
		.join('\n');

	return `---
id: WSTG-ROOT
priority: P1
reference: "OWASP WSTG v${WSTG_VERSION}"
description: "Pointer to OWASP WSTG v4.2 category rules; use security/owasp-wstg/README.mdc or W01–W12 files"
globs: ["packages/**", "apps/**"]
alwaysApply: false
---

# OWASP WSTG v${WSTG_VERSION} (index)

This file is a **router stub**. WSTG content lives under [\`security/owasp-wstg/\`](./security/owasp-wstg/README.mdc).

**Start here:** [\`security/owasp-wstg/README.mdc\`](./security/owasp-wstg/README.mdc) (\`WSTG-INDEX\`).

**Test IDs:** \`WSTG-v42-{CATEGORY}-{NN}\` (e.g. \`WSTG-v42-INJT-01\`).

**Regenerate chapters:** \`node scripts/sync-wstg-mdc.mjs\` (or \`bun run sync:wstg-mdc\`).

## Categories (WSTG v${WSTG_VERSION})

| ID | File |
|----|------|
${rows}
`;
}

async function loadChecklist() {
	const cachePath = path.join(CACHE_ROOT, '.cache/wstg-v42-checklist.json');
	if (!fs.existsSync(path.dirname(cachePath))) {
		fs.mkdirSync(path.dirname(cachePath), { recursive: true });
	}
	if (!fs.existsSync(cachePath)) {
		console.log(`Fetching ${CHECKLIST_URL} …`);
		const res = await fetch(CHECKLIST_URL);
		if (!res.ok) {
			throw new Error(`Failed to fetch WSTG checklist: ${res.status}`);
		}
		fs.writeFileSync(cachePath, await res.text(), 'utf8');
	}
	return JSON.parse(fs.readFileSync(cachePath, 'utf8'));
}

async function main() {
	const checklist = await loadChecklist();
	fs.mkdirSync(OUT_DIR, { recursive: true });

	/** @type {{ categoryId: string; categoryName: string; meta: typeof CHAPTER_META[string]; fileName: string; count: number }[]} */
	const chapters = [];

	for (const [categoryName, category] of Object.entries(checklist.categories)) {
		const categoryId = category.id;
		const meta = CHAPTER_META[categoryId];
		if (!meta) {
			console.warn(`No CHAPTER_META for ${categoryId} (${categoryName}) — skipping`);
			continue;
		}

		const tests = [...category.tests].sort((a, b) =>
			a.id.localeCompare(b.id, undefined, { numeric: true }),
		);

		const fileName = `W${meta.num}-${meta.slug}.mdc`;
		const content = buildChapterMdc(categoryName, categoryId, tests, meta);
		fs.writeFileSync(path.join(OUT_DIR, fileName), content, 'utf8');
		chapters.push({
			categoryId,
			categoryName,
			meta,
			fileName,
			count: tests.length,
		});
		console.log(`Wrote ${fileName} (${tests.length} tests)`);
	}

	chapters.sort((a, b) => a.meta.num.localeCompare(b.meta.num));

	fs.writeFileSync(
		path.join(OUT_DIR, 'README.mdc'),
		buildReadme(chapters),
		'utf8',
	);
	console.log('Wrote owasp-wstg/README.mdc');

	const routerPath = path.join(CORE_ROOT, '02-standards/owasp-wstg.mdc');
	fs.writeFileSync(routerPath, buildRouterStub(chapters), 'utf8');
	console.log('Wrote owasp-wstg.mdc router stub');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});

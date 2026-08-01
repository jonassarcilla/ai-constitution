#!/usr/bin/env node
/**
 * Sync docs/defaults/02-standards/security/owasp-asvs/*.mdc from OWASP ASVS v5.0.0.
 * Source: https://github.com/OWASP/ASVS/tree/v5.0.0
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULTS_ROOT = path.resolve(__dirname, '..');
const CACHE_ROOT = path.join(DEFAULTS_ROOT, 'scripts');
// Host root when mounted at docs/defaults (optional; unused for OUT_DIR)
const ROOT = path.resolve(__dirname, '../../..');
const OUT_DIR = path.join(DEFAULTS_ROOT, '02-standards/security/owasp-asvs');
const ASVS_VERSION = '5.0.0';
const ASVS_JSON_URL = `https://raw.githubusercontent.com/OWASP/ASVS/v5.0.0/5.0/docs_en/OWASP_Application_Security_Verification_Standard_${ASVS_VERSION}_en.flat.json`;

/** @type {Record<string, { num: string; slug: string; yamlId: string; priority: string; globs: string[]; description: string }>} */
const CHAPTER_META = {
	V1: {
		num: '01',
		slug: 'encoding-and-sanitization',
		yamlId: 'ASVS-V01-ENC-001',
		priority: 'P1',
		globs: [
			'packages/core/src/**',
			'packages/react/*/src/**',
			'apps/**/src/**',
		],
		description:
			'Trigger when encoding, sanitizing, or rendering untrusted input (XSS, injection, HTML)',
	},
	V2: {
		num: '02',
		slug: 'validation-and-business-logic',
		yamlId: 'ASVS-V02-VAL-001',
		priority: 'P1',
		globs: ['packages/core/src/**', 'apps/**/src/**'],
		description:
			'Trigger when validating input, enforcing business rules, or anti-automation',
	},
	V3: {
		num: '03',
		slug: 'web-frontend-security',
		yamlId: 'ASVS-V03-WEB-001',
		priority: 'P1',
		globs: ['packages/react/*/src/**', 'apps/**/src/**'],
		description:
			'Trigger when hardening browser UI, CSP, cookies, or client-side security',
	},
	V4: {
		num: '04',
		slug: 'api-and-web-service',
		yamlId: 'ASVS-V04-API-001',
		priority: 'P1',
		globs: ['apps/**/src/**', 'packages/**/src/**/api/**'],
		description:
			'Trigger when designing or reviewing HTTP APIs and web services',
	},
	V5: {
		num: '05',
		slug: 'file-handling',
		yamlId: 'ASVS-V05-FILE-001',
		priority: 'P1',
		globs: ['apps/**/src/**', 'packages/**/src/**'],
		description:
			'Trigger when handling uploads, downloads, paths, or untrusted file URLs',
	},
	V6: {
		num: '06',
		slug: 'authentication',
		yamlId: 'ASVS-V06-AUTH-001',
		priority: 'P1',
		globs: ['apps/**/src/**', 'packages/**/src/**/auth/**'],
		description:
			'Trigger when implementing login, credentials, MFA, or authentication flows',
	},
	V7: {
		num: '07',
		slug: 'session-management',
		yamlId: 'ASVS-V07-SESS-001',
		priority: 'P1',
		globs: ['apps/**/src/**'],
		description: 'Trigger when managing sessions, cookies, or logout flows',
	},
	V8: {
		num: '08',
		slug: 'authorization',
		yamlId: 'ASVS-V08-AUTHZ-001',
		priority: 'P1',
		globs: ['apps/**/src/**', 'packages/**/src/**'],
		description:
			'Trigger when enforcing access control or object-level authorization',
	},
	V9: {
		num: '09',
		slug: 'self-contained-tokens',
		yamlId: 'ASVS-V09-TOKEN-001',
		priority: 'P2',
		globs: ['apps/**/src/**'],
		description:
			'Trigger when issuing or validating JWTs and self-contained tokens',
	},
	V10: {
		num: '10',
		slug: 'oauth-and-oidc',
		yamlId: 'ASVS-V10-OAUTH-001',
		priority: 'P2',
		globs: ['apps/**/src/**'],
		description: 'Trigger when integrating OAuth 2.0 or OpenID Connect',
	},
	V11: {
		num: '11',
		slug: 'cryptography',
		yamlId: 'ASVS-V11-CRYPTO-001',
		priority: 'P1',
		globs: ['packages/**/src/**', 'apps/**/src/**'],
		description: 'Trigger when using encryption, hashing, or key management',
	},
	V12: {
		num: '12',
		slug: 'secure-communication',
		yamlId: 'ASVS-V12-COMM-001',
		priority: 'P1',
		globs: ['apps/**/src/**'],
		description: 'Trigger when configuring TLS, HSTS, or transport security',
	},
	V13: {
		num: '13',
		slug: 'configuration',
		yamlId: 'ASVS-V13-CFG-001',
		priority: 'P1',
		globs: ['**/*.json', '**/*.yaml', '**/*.yml', 'apps/**', 'packages/**'],
		description:
			'Trigger when hardening deployment config, secrets, or defaults',
	},
	V14: {
		num: '14',
		slug: 'data-protection',
		yamlId: 'ASVS-V14-DATA-001',
		priority: 'P1',
		globs: ['packages/**/src/**', 'apps/**/src/**'],
		description:
			'Trigger when handling PII, retention, or data-subject controls',
	},
	V15: {
		num: '15',
		slug: 'secure-coding-and-architecture',
		yamlId: 'ASVS-V15-ARCH-001',
		priority: 'P1',
		globs: ['packages/**/package.json', 'docs/**', 'apps/**'],
		description:
			'Trigger when reviewing architecture, dependencies, attack surface, or secure SDLC',
	},
	V16: {
		num: '16',
		slug: 'security-logging-and-error-handling',
		yamlId: 'ASVS-V16-LOG-001',
		priority: 'P1',
		globs: ['packages/**/src/**', 'apps/**/src/**'],
		description:
			'Trigger when logging security events or handling errors safely',
	},
	V17: {
		num: '17',
		slug: 'webrtc',
		yamlId: 'ASVS-V17-WEBRTC-001',
		priority: 'P3',
		globs: ['apps/**/src/**'],
		description: 'Trigger when implementing WebRTC or real-time media features',
	},
};

function anchorId(reqId) {
	return reqId.toLowerCase().replace(/\./g, '-');
}

function citeId(reqId) {
	return `v${ASVS_VERSION}-${reqId}`;
}

function truncate(text, max = 80) {
	const clean = text.replace(/\s+/g, ' ').trim();
	return clean.length <= max ? clean : `${clean.slice(0, max - 1)}…`;
}

function yamlQuote(value) {
	return JSON.stringify(value);
}

function buildChapterMdc(chapterId, chapterName, requirements, meta) {
	const fileName = `V${meta.num}-${meta.slug}.mdc`;
	const canonical = `docs/defaults/02-standards/security/owasp-asvs/${fileName}`;

	const indexRows = requirements
		.map((r) => {
			const id = citeId(r.req_id);
			return `| [${id}](#${anchorId(r.req_id)}) | L${r.L} | ${truncate(r.req_description)} |`;
		})
		.join('\n');

	const requirementBlocks = requirements
		.map((r) => {
			const id = citeId(r.req_id);
			return `#### ${id}

**ASVS:** \`${r.req_id}\` (level **L${r.L}**) · **Section:** ${r.section_name}

**Verify that:** ${r.req_description}

---`;
		})
		.join('\n\n');

	return `---
id: ${meta.yamlId}
priority: ${meta.priority}
reference: "OWASP ASVS v${ASVS_VERSION} | ${chapterId} ${chapterName}"
description: ${yamlQuote(meta.description)}
globs: ${JSON.stringify(meta.globs)}
alwaysApply: false
---

# ${meta.yamlId}: ${chapterName}

**Canonical path:** \`${canonical}\`. **Index:** [README.mdc](./README.mdc). Requirement IDs use \`v${ASVS_VERSION}-{chapter}.{section}.{requirement}\` per [OWASP ASVS v${ASVS_VERSION}](https://github.com/OWASP/ASVS/tree/v${ASVS_VERSION}).

---

## 1. Context and scope

Applies to **ASVS ${chapterId}** (${chapterName}) when mapping automated checks or audits to the upstream standard.

## Requirement index

Cite in prompts: \`@${canonical}\` + \`v${ASVS_VERSION}-V1.1.1\` (version-prefixed ID), or the file-level YAML \`id\`.

| ID | Level | Summary |
|----|-------|---------|
${indexRows}

---
## 2. Core constraints

${requirementBlocks}

## 3. Related

- [ASVS index](./README.mdc)
- [OWASP ASVS v${ASVS_VERSION}](https://github.com/OWASP/ASVS/tree/v${ASVS_VERSION})
`;
}

function buildReadme(chapters) {
	const rows = chapters
		.map(({ chapterId, chapterName, meta, fileName, count }) => {
			return `| ${meta.yamlId} | ${chapterId} ${chapterName} | ${count} | [\`${fileName}\`](./${fileName}) |`;
		})
		.join('\n');

	return `---
id: ASVS-INDEX
priority: P1
reference: "OWASP ASVS v${ASVS_VERSION}"
description: "Trigger when citing OWASP ASVS v5 requirements by chapter (V1–V17)"
globs: ["packages/**", "apps/**"]
alwaysApply: false
---

# ASVS-INDEX: OWASP Application Security Verification Standard

**Source:** [OWASP ASVS v${ASVS_VERSION}](https://github.com/OWASP/ASVS/tree/v${ASVS_VERSION}) (May 2025). **Regenerate:** \`node scripts/sync-asvs-mdc.mjs\`.

**Requirement IDs:** \`v${ASVS_VERSION}-V{chapter}.{section}.{requirement}\` (e.g. \`v${ASVS_VERSION}-V1.2.5\`) — see [referencing guidance](https://github.com/OWASP/ASVS/tree/v${ASVS_VERSION}#how-to-reference-asvs-requirements).

## Chapter index (ASVS v${ASVS_VERSION})

| ID | Chapter | Requirements | File |
|----|---------|--------------|------|
${rows}

## Composer usage

\`\`\`text
Map XSS test to @docs/defaults/02-standards/security/owasp-asvs/V01-encoding-and-sanitization.mdc (v${ASVS_VERSION}-V1.2.1).
\`\`\`
`;
}

async function loadRequirements() {
	const cachePath = path.join(CACHE_ROOT, '.cache/asvs-v5-flat.json');
	if (!fs.existsSync(path.dirname(cachePath))) {
		fs.mkdirSync(path.dirname(cachePath), { recursive: true });
	}
	if (!fs.existsSync(cachePath)) {
		console.log(`Fetching ${ASVS_JSON_URL} …`);
		const res = await fetch(ASVS_JSON_URL);
		if (!res.ok) {
			throw new Error(`Failed to fetch ASVS JSON: ${res.status}`);
		}
		fs.writeFileSync(cachePath, await res.text(), 'utf8');
	}
	const raw = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
	return raw.requirements;
}

async function main() {
	const requirements = await loadRequirements();
	fs.mkdirSync(OUT_DIR, { recursive: true });

	/** @type {{ chapterId: string; chapterName: string; meta: typeof CHAPTER_META[string]; fileName: string; count: number }[]} */
	const chapters = [];

	for (const [chapterId, meta] of Object.entries(CHAPTER_META)) {
		const chapterReqs = requirements
			.filter((r) => r.chapter_id === chapterId)
			.sort((a, b) =>
				a.req_id.localeCompare(b.req_id, undefined, { numeric: true }),
			);

		if (chapterReqs.length === 0) {
			console.warn(`No requirements for ${chapterId}`);
			continue;
		}

		const chapterName = chapterReqs[0].chapter_name;
		const fileName = `V${meta.num}-${meta.slug}.mdc`;
		const content = buildChapterMdc(chapterId, chapterName, chapterReqs, meta);
		fs.writeFileSync(path.join(OUT_DIR, fileName), content, 'utf8');
		chapters.push({
			chapterId,
			chapterName,
			meta,
			fileName,
			count: chapterReqs.length,
		});
		console.log(`Wrote ${fileName} (${chapterReqs.length} requirements)`);
	}

	fs.writeFileSync(
		path.join(OUT_DIR, 'README.mdc'),
		buildReadme(chapters),
		'utf8',
	);
	console.log('Wrote owasp-asvs/README.mdc');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});

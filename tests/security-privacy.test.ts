/**
 * Security and privacy — the site is a static catalogue with no data intake.
 *
 * These checks are deliberately static (source + manifest level): they catch a
 * third-party script, an embed, an analytics package or a cookie API creeping
 * back in. Runtime behaviour (network requests, cookies in the browser) is
 * measured separately by `scripts/qa/browser-audit.mjs`.
 */

import {describe, expect, it} from 'vitest';
import {exists, readJson, readTree, type Catalogue} from './helpers/fs';

type SourceFile = {path: string; relative: string; text: string};

const SOURCE_FILES: SourceFile[] = readTree('src', ['.ts', '.tsx', '.css']);

/** Lines of `text` matching `pattern`, as `relative:line: content` strings. */
function matchingLines(files: SourceFile[], pattern: RegExp): string[] {
	const matches: string[] = [];
	for (const file of files) {
		file.text.split('\n').forEach((line, index) => {
			pattern.lastIndex = 0;
			if (pattern.test(line)) {
				matches.push(`${file.relative}:${index + 1}: ${line.trim().slice(0, 160)}`);
			}
		});
	}
	return matches;
}

describe('no third-party runtime dependencies', () => {
	it('loads no iframes, embeds or map widgets', () => {
		expect(
			matchingLines(SOURCE_FILES, /<iframe|<object|<embed|srcdoc\s*=|maps\/embed/),
		).toEqual([]);
	});

	it('contains no analytics or tag-manager tokens', () => {
		const tokens = [
			/google-analytics/i,
			/googletagmanager/i,
			/\bgtag\s*\(/i,
			/facebook\.net/i,
			/\bfbq\s*\(/i,
			/hotjar/i,
			/clarity\.ms/i,
			/yandex[_-]?metrika/i,
			/mc\.yandex/i,
			/\bplausible\b/i,
			/mixpanel/i,
			/segment\.io/i,
			/vercel\/analytics/i,
			/vercel\/speed-insights/i,
			/doubleclick/i,
		];
		for (const token of tokens) {
			expect(matchingLines(SOURCE_FILES, token), token.source).toEqual([]);
		}
	});

	it('keeps only the declared dependencies — no analytics or UI kits', () => {
		const pkg = readJson<{
			dependencies?: Record<string, string>;
			devDependencies?: Record<string, string>;
		}>('package.json');
		expect(Object.keys(pkg.dependencies ?? {}).sort()).toEqual([
			'next',
			'next-intl',
			'react',
			'react-dom',
		]);
		const dev = Object.keys(pkg.devDependencies ?? {});
		expect(dev).toContain('vitest');
		expect(dev).toContain('typescript');
		expect(dev).not.toContain('playwright');
	});
});

describe('privacy: no cookies, storage or data collection', () => {
	it('uses no cookie, localStorage, sessionStorage or IndexedDB APIs', () => {
		expect(
			matchingLines(
				SOURCE_FILES,
				/document\.cookie|localStorage|sessionStorage|indexedDB|from ['"]next\/headers['"]|cookies\s*\(/,
			),
		).toEqual([]);
	});

	it('has no API routes, server actions, database or form endpoint', () => {
		expect(exists('src/app/api')).toBe(false);
		expect(matchingLines(SOURCE_FILES, /from ['"]next\/server['"]/)).toEqual([]);
		expect(
			matchingLines(
				SOURCE_FILES,
				/prisma|supabase|firebase|mongoose|sequelize|server action/i,
			),
		).toEqual([]);
		// No POST forms: enquiries leave the site through tel:/mailto: links only.
		expect(matchingLines(SOURCE_FILES, /<form\b/i)).toEqual([]);
	});

	it('references external hosts only through the published contact links', () => {
		const allowedHosts = new Set([
			'www.google.com',
			'yandex.by',
			'www.openstreetmap.org',
			'digital-belarus.vercel.app',
			'kuzminklk.vercel.app',
			'tavkor-plus.vercel.app',
			'schema.org',
		]);
		const offenders: string[] = [];
		for (const file of SOURCE_FILES) {
			for (const match of file.text.matchAll(/https?:\/\/([^/\s'"`)}\\]+)/g)) {
				const host = match[1];
				if (!host) continue;
				// `https://${vercelHost}` composes the canonical origin at runtime.
				if (host.includes('${')) continue;
				if (!allowedHosts.has(host)) offenders.push(`${file.relative}: ${match[0]}`);
			}
		}
		expect(offenders).toEqual([]);
	});

	it('opens external links in a new tab only with rel="noreferrer"', () => {
		const filesWithTarget = new Set(
			matchingLines(SOURCE_FILES, /target=["']_blank["']/).map((line) => line.split(':')[0]),
		);
		expect(filesWithTarget.size).toBe(3);
		for (const file of SOURCE_FILES.filter((source) => filesWithTarget.has(source.relative))) {
			expect(file.text, file.relative).toContain('rel="noreferrer"');
		}
		expect(matchingLines(SOURCE_FILES, /target=["']_blank["']/).length).toBe(
			matchingLines(SOURCE_FILES, /rel=["']noreferrer["']/).length - 1, // minus the ArrowLink doc comment
		);
	});

	it('renders JSON-LD through dangerouslySetInnerHTML in the layout only', () => {
		const matches = matchingLines(SOURCE_FILES, /dangerouslySetInnerHTML/);
		expect(matches).toHaveLength(1);
		expect(matches[0]).toContain('src/app/[locale]/layout.tsx');
		// The only injected payload is the serialized, `<`-escaped JSON-LD graph.
		const layout = SOURCE_FILES.find((file) => file.relative.endsWith('layout.tsx'));
		expect(layout?.text).toContain('JSON.stringify(jsonLd).replace(/</g');
	});
});

describe('secrets and configuration', () => {
	it('commits no secret-looking tokens in source', () => {
		const patterns = [
			/sk-[A-Za-z0-9_-]{20,}/,
			/ghp_[A-Za-z0-9]{20,}/,
			/github_pat_/,
			/xox[bp]-/,
			/AKIA[0-9A-Z]{16}/,
			/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/,
			/vercel_[A-Za-z0-9]{20,}/i,
		];
		for (const pattern of patterns) {
			expect(matchingLines(SOURCE_FILES, pattern), pattern.source).toEqual([]);
		}
	});

	it('reads only the public, non-secret environment variables', () => {
		const allowed = new Set([
			'NEXT_PUBLIC_SITE_URL',
			'VERCEL_PROJECT_PRODUCTION_URL',
			'VERCEL_URL',
			'NODE_ENV',
		]);
		const offenders: string[] = [];
		for (const file of SOURCE_FILES) {
			for (const match of file.text.matchAll(/process\.env\.([A-Z0-9_]+)/g)) {
				const name = match[1];
				if (name && !allowed.has(name)) offenders.push(`${file.relative}: ${name}`);
			}
		}
		expect(offenders).toEqual([]);
	});
});

describe('contact channels', () => {
	it('keeps the catalogues free of endpoints and external URLs', () => {
		// Contact channels are rendered from `src/lib/site.ts` (tel:/mailto:) and
		// map links are the only external hrefs; the catalogues carry labels only.
		const catalogue = readJson<Catalogue>('messages/ru.json');
		const serialized = JSON.stringify(catalogue);
		expect(serialized).not.toContain('/api/');
		expect(serialized).not.toContain('https://');
		expect(serialized).not.toContain('http://');
	});
});

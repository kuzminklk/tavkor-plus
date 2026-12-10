/**
 * i18n integrity — the three catalogues stay in lock-step.
 *
 * `scripts/check-i18n.mjs` enforces the same rules as part of `pnpm check`;
 * this suite repeats them in-process so a divergence is reported as a focused
 * test failure. It additionally proves that the catalogues are *translations*
 * rather than copied Russian, while company facts stay identical everywhere.
 */

import {describe, expect, it} from 'vitest';
import {catalogues, parityProblems, placeholders, stringCount, stringLeaves} from './helpers/i18n';
import {LOCALES, lookupString, readCatalogue} from './helpers/fs';

describe('message catalogue parity', () => {
	it('has identical structure, array lengths, literals and non-empty strings', () => {
		const problems = parityProblems();
		expect(problems.map((problem) => problem.message)).toEqual([]);
	});

	it('keeps the same ICU placeholders in every locale', () => {
		const ru = stringLeaves(readCatalogue('ru'));
		for (const locale of ['be', 'en'] as const) {
			const other = stringLeaves(readCatalogue(locale));
			const mismatches: string[] = [];
			for (const [path, text] of Object.entries(ru)) {
				if (typeof other[path] !== 'string') continue;
				if (placeholders(text) !== placeholders(other[path])) {
					mismatches.push(
						`${path}: [${placeholders(text)}] !== [${placeholders(other[path])}]`,
					);
				}
			}
			expect(mismatches, locale).toEqual([]);
		}
	});

	it('keeps the plural and interpolation messages usable', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const count = lookupString(catalogue, 'projects.filters.count');
			expect(count, locale).toMatch(/\{count,\s*plural,/);
			expect(lookupString(catalogue, 'projects.filters.label').length).toBeGreaterThan(2);
			expect(lookupString(catalogue, 'home.contact.title').length).toBeGreaterThan(2);
			expect(lookupString(catalogue, 'common.footer.copyright')).toContain('{year}');
			expect(lookupString(catalogue, 'common.labels.photoAlt')).toContain('{title}');
		}
	});

	it('contains the expected top-level namespaces in every locale', () => {
		const expected = [
			'meta',
			'a11y',
			'common',
			'home',
			'about',
			'projects',
			'services',
			'documents',
			'careers',
			'contacts',
			'privacy',
			'notFound',
		];
		for (const locale of LOCALES) {
			expect(Object.keys(readCatalogue(locale)).sort(), locale).toEqual(expected.sort());
		}
	});
});

describe('translation sanity', () => {
	it('translates the prose instead of copying the Russian source', () => {
		const ru = stringLeaves(readCatalogue('ru'));
		const total = Object.keys(ru).length;
		for (const locale of ['be', 'en'] as const) {
			const other = stringLeaves(readCatalogue(locale));
			const identical = Object.keys(ru).filter((path) => ru[path] === other[path]).length;
			// Proper names, catalogue numbers, years and ISO labels are identical on
			// purpose; the measured share is 4–7 %, so anything above 20 % means
			// untranslated copy slipped in.
			expect(
				identical / total,
				`${locale} identical strings: ${identical}/${total}`,
			).toBeLessThan(0.2);
		}
	});

	it('keeps brand wordmarks and legal proper names identical by design', () => {
		expect(lookupString(readCatalogue('ru'), 'common.brand.latin')).toBe('TAVKOR PLUS');
		expect(lookupString(readCatalogue('be'), 'common.brand.latin')).toBe('TAVKOR PLUS');
		expect(lookupString(readCatalogue('en'), 'common.brand.latin')).toBe('TAVKOR PLUS');

		// Customer legal names are published facts and are never translated.
		for (const path of [
			'projects.customers.belorusneft-minskobl',
			'projects.customers.grodnonefteprodukt',
			'projects.customers.bellakt',
		]) {
			const reference = lookupString(readCatalogue('ru'), path);
			expect(lookupString(readCatalogue('be'), path), `${path} be`).toBe(reference);
			expect(lookupString(readCatalogue('en'), path), `${path} en`).toBe(reference);
		}
	});

	it('exposes localized 404 copy for every locale', () => {
		const titles = new Set<string>();
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const title = lookupString(catalogue, 'notFound.title');
			expect(title.length, locale).toBeGreaterThan(3);
			for (const key of ['kicker', 'text', 'cta', 'catalog']) {
				expect(
					lookupString(catalogue, `notFound.${key}`).length,
					`${locale}.${key}`,
				).toBeGreaterThan(1);
			}
			titles.add(title);
		}
		// The three 404 pages are genuinely localized, not one shared string.
		expect(titles.size).toBeGreaterThanOrEqual(2);
	});

	it('has a substantial catalogue in each locale', () => {
		for (const locale of LOCALES) {
			expect(stringCount(locale), locale).toBeGreaterThan(400);
		}
	});

	it('returns a stable locale key set from the helper', () => {
		const all = catalogues();
		for (const locale of LOCALES) expect(all[locale], locale).toBeTruthy();
	});
});

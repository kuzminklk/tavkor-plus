/**
 * Route structure — the URL surface is the contract in `docs/specs`.
 *
 * 8 static routes + 22 project details + 6 service details, each in three
 * locales. Unknown paths fall through to the localized 404. The sitemap and
 * navigation are derived from the same tables, so a new page cannot appear
 * without its route entry (and vice versa).
 */

import {describe, expect, it} from 'vitest';
import {readdirSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {projects, projectSlugs} from '@/content/projects';
import {services, serviceSlugs} from '@/content/services';
import {routing} from '@/i18n/routing';
import {allRoutes, projectRoutes, serviceRoutes, staticRoutes} from '@/lib/routes';
import {footerNav, mainNav, site} from '@/lib/site';
import {LOCALES, ROOT, exists, readCatalogue, readText} from './helpers/fs';
import {STATIC_PAGES} from './helpers/routes';

const APP_DIR = join(ROOT, 'src/app/[locale]');

describe('static route table', () => {
	it('defines the eight expected static routes with unique paths', () => {
		expect(staticRoutes).toEqual([
			'',
			'/projects',
			'/services',
			'/about',
			'/documents',
			'/careers',
			'/contacts',
			'/privacy',
		]);
		expect(new Set(staticRoutes).size).toBe(8);
	});

	it('uses canonical path syntax (leading slash, no trailing slash, no params)', () => {
		for (const path of allRoutes) {
			if (path === '') continue;
			expect(path, path).toMatch(/^\/[a-z0-9][a-z0-9/-]*$/);
			expect(path.endsWith('/'), path).toBe(false);
			expect(path, path).not.toContain('//');
		}
	});

	it('has one page.tsx per static route and a route entry per page', () => {
		for (const page of STATIC_PAGES) {
			expect(exists(page.pageFile), page.pageFile).toBe(true);
		}
		expect(STATIC_PAGES.map((page) => page.path)).toEqual([...staticRoutes]);
	});

	it('covers every page directory under [locale]', () => {
		const directories = readdirSync(APP_DIR, {withFileTypes: true})
			.filter((entry) => entry.isDirectory())
			.map((entry) => entry.name)
			.sort();
		const expected = STATIC_PAGES.map((page) => page.path.split('/').filter(Boolean).join('/'))
			.filter((path) => path.length > 0)
			.concat('[...rest]')
			.sort();
		expect(directories).toEqual(expected);

		for (const directory of directories) {
			if (directory.startsWith('[') && directory !== '[...rest]') continue;
			const page = join(APP_DIR, directory, 'page.tsx');
			expect(statSync(page).isFile(), `${directory} page.tsx`).toBe(true);
		}
		expect(statSync(join(APP_DIR, 'page.tsx')).isFile(), 'home page.tsx').toBe(true);
	});
});

describe('dynamic route families', () => {
	it('generates all 22 project pages from the content table', () => {
		expect(projectSlugs).toHaveLength(22);
		expect(projectRoutes).toHaveLength(22);
		expect(new Set(projectRoutes).size).toBe(22);
		expect(projectRoutes).toEqual(projectSlugs.map((slug) => `/projects/${slug}`));

		const file = 'src/app/[locale]/projects/[slug]/page.tsx';
		expect(exists(file)).toBe(true);
		const text = readText(file);
		expect(text).toContain('generateStaticParams');
		expect(text).toContain('routing.locales.flatMap');
		expect(text).toContain('projectSlugs.map');
		expect(text).toContain('getProject(slug)');
		expect(text).toContain('notFound()');
	});

	it('generates all 6 service pages from the content table', () => {
		expect(serviceSlugs).toHaveLength(6);
		expect(serviceRoutes).toHaveLength(6);
		expect(new Set(serviceRoutes).size).toBe(6);
		expect(serviceRoutes).toEqual(serviceSlugs.map((slug) => `/services/${slug}`));

		const file = 'src/app/[locale]/services/[slug]/page.tsx';
		expect(exists(file)).toBe(true);
		const text = readText(file);
		expect(text).toContain('generateStaticParams');
		expect(text).toContain('routing.locales.flatMap');
		expect(text).toContain('serviceSlugs.map');
		expect(text).toContain('getService(slug)');
		expect(text).toContain('notFound()');
	});

	it('has a localized catalogue entry for every dynamic slug', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			for (const slug of projectSlugs) {
				expect(
					typeof (catalogue.projects as {items?: Record<string, unknown>})?.items?.[slug],
					`${locale} project ${slug}`,
				).toBe('object');
			}
			for (const slug of serviceSlugs) {
				expect(
					typeof (catalogue.services as {items?: Record<string, unknown>})?.items?.[slug],
					`${locale} service ${slug}`,
				).toBe('object');
			}
		}
	});

	it('derives allRoutes as the union of the three families', () => {
		expect(allRoutes).toHaveLength(36);
		expect(new Set(allRoutes).size).toBe(36);
		expect(allRoutes).toEqual([...staticRoutes, ...projectRoutes, ...serviceRoutes]);
		expect(projects.length + services.length + staticRoutes.length).toBe(allRoutes.length);
	});
});

describe('localized 404', () => {
	it('routes unknown paths through the catch-all to the localized not-found page', () => {
		const catchAll = 'src/app/[locale]/[...rest]/page.tsx';
		expect(exists(catchAll)).toBe(true);
		expect(readText(catchAll)).toContain('notFound()');

		const notFound = 'src/app/[locale]/not-found.tsx';
		expect(exists(notFound)).toBe(true);
		const text = readText(notFound);
		expect(text).toContain('getTranslations');
		expect(text).toContain('notFound');
	});
});

describe('locale routing configuration', () => {
	it('always prefixes locales, defaults to ru and stores no cookie', () => {
		expect(routing.locales).toEqual(['ru', 'be', 'en']);
		expect(routing.defaultLocale).toBe('ru');
		expect(routing.localePrefix).toBe('always');
		expect(routing.localeCookie).toBe(false);
		expect(routing.alternateLinks).toBe(true);
	});

	it('ships middleware under the Next 16 proxy entry', () => {
		expect(exists('src/proxy.ts')).toBe(true);
		const text = readText('src/proxy.ts');
		expect(text).toContain('createMiddleware(routing)');
		expect(text).toContain('matcher');
	});
});

describe('navigation integrity', () => {
	it('links main navigation only to known static routes', () => {
		expect(mainNav.length).toBeGreaterThanOrEqual(5);
		for (const item of mainNav) {
			expect(staticRoutes as readonly string[], item.href).toContain(item.href);
		}
	});

	it('links footer navigation to known static routes, including privacy', () => {
		for (const item of footerNav) {
			expect(staticRoutes as readonly string[], item.href).toContain(item.href);
		}
		expect(footerNav.map((item) => item.href)).toContain('/privacy');
	});

	it('uses internal navigation that preserves the locale prefix', () => {
		const navigation = readText('src/i18n/navigation.ts');
		expect(navigation).toContain('createNavigation(routing)');
	});
});

describe('site identity', () => {
	it('publishes the legal identity and canonical production host', () => {
		expect(site.legalNameRu).toBe('ООО «Тавкор Плюс»');
		expect(site.unp).toMatch(/^\d{9}$/);
		expect(site.registered).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
		expect(site.foundedYear).toBe(2010);
		expect(site.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
		expect(site.offices).toHaveLength(2);
		expect(site.url).toMatch(/^https:\/\/[a-z0-9.-]+$/);
		expect(site.url).not.toContain('localhost');
	});

	it('keeps the language-independent files free of hardcoded JSX copy hazards', () => {
		// The mechanism: messages own the copy, content owns the facts. This
		// smoke test guards the split for the most sensitive facts.
		const contentSources = [
			readText('src/lib/site.ts'),
			readText('src/content/company.ts'),
			readText('src/content/projects.ts'),
			readText('src/content/services.ts'),
		].join('\n');
		expect(contentSources).not.toMatch(/TODO|FIXME|lorem ipsum/i);
		expect(contentSources).toContain('590774183');
	});
});

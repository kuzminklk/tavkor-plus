/**
 * Metadata and SEO — every route, in every locale, advertises the right page.
 *
 * Pure-function coverage of `pageMetadata()`, `sitemap()`, `robots()` and
 * `manifest()`, plus filesystem checks for the Open Graph cards and icons.
 * The rendered tags are re-checked in the browser audit.
 */

import {describe, expect, it} from 'vitest';
import manifest from '@/app/manifest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import {projects} from '@/content/projects';
import {services} from '@/content/services';
import {allRoutes, changeFrequency, projectRoutes, serviceRoutes, staticRoutes} from '@/lib/routes';
import {absoluteUrl, languageAlternates, pageMetadata} from '@/lib/seo';
import {site} from '@/lib/site';
import {LOCALES, exists, lookupString, readCatalogue, readText} from './helpers/fs';
import {inspectPublicImage} from './helpers/images';
import {PRODUCTION_ORIGIN, STATIC_PAGES} from './helpers/routes';

type MetadataShape = {
	title?: string;
	description?: string;
	alternates?: {canonical?: unknown; languages?: Record<string, string>};
	openGraph?: {
		type?: string;
		url?: string;
		siteName?: string;
		locale?: string;
		title?: string;
		description?: string;
		images?: {url?: string; width?: number; height?: number; alt?: string}[];
	};
	twitter?: {card?: string; title?: string; description?: string; images?: string[]};
};

type SitemapEntry = {
	url: string;
	lastModified?: Date;
	changeFrequency?: string;
	priority?: number;
	alternates?: {languages?: Record<string, string>};
};

/** The origin canonical URLs must use in this environment. */
function expectedOrigin(): string {
	const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
	return (
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : PRODUCTION_ORIGIN)
	);
}

/** All 36 language-independent routes and where their copy comes from. */
type RouteCopy = {
	path: string;
	title: string;
	description: string;
	kind: 'static' | 'project' | 'service';
};

function routeCopies(locale: (typeof LOCALES)[number]): RouteCopy[] {
	const catalogue = readCatalogue(locale);
	const copies: RouteCopy[] = STATIC_PAGES.map((page) => ({
		path: page.path,
		title: lookupString(catalogue, `${page.namespace}.title`),
		description: lookupString(catalogue, `${page.namespace}.description`),
		kind: 'static',
	}));
	for (const project of projects) {
		copies.push({
			path: `/projects/${project.slug}`,
			title: lookupString(catalogue, `projects.items.${project.slug}.title`),
			description: lookupString(catalogue, `projects.items.${project.slug}.summary`),
			kind: 'project',
		});
	}
	for (const service of services) {
		copies.push({
			path: `/services/${service.slug}`,
			title: lookupString(catalogue, `services.items.${service.slug}.title`),
			description: lookupString(catalogue, `services.items.${service.slug}.summary`),
			kind: 'service',
		});
	}
	return copies;
}

describe('absolute URLs', () => {
	it('builds canonical and hreflang URLs on the production origin', () => {
		const origin = expectedOrigin();
		expect(site.url).toBe(origin);
		expect(absoluteUrl('ru')).toBe(`${origin}/ru`);
		expect(absoluteUrl('be', '/projects')).toBe(`${origin}/be/projects`);
		expect(languageAlternates('/about')).toEqual({
			ru: `${origin}/ru/about`,
			be: `${origin}/be/about`,
			en: `${origin}/en/about`,
		});
	});

	it('exposes 8 static, 22 project and 6 service routes — 108 localized URLs', () => {
		expect(staticRoutes).toHaveLength(8);
		expect(projectRoutes).toHaveLength(22);
		expect(serviceRoutes).toHaveLength(6);
		expect(allRoutes).toHaveLength(36);
		expect(allRoutes.length * LOCALES.length).toBe(108);
	});
});

describe('pageMetadata()', () => {
	it('sets canonical, three hreflang alternates and the locale OG card for every route', () => {
		const origin = expectedOrigin();
		for (const locale of LOCALES) {
			for (const copy of routeCopies(locale)) {
				const metadata = pageMetadata({
					locale,
					path: copy.path,
					title: copy.title,
					description: copy.description,
				}) as unknown as MetadataShape;

				const canonical = `${origin}/${locale}${copy.path}`;
				expect(metadata.alternates?.canonical, `${locale}${copy.path} canonical`).toBe(
					canonical,
				);
				expect(metadata.alternates?.languages, `${locale}${copy.path} languages`).toEqual({
					ru: `${origin}/ru${copy.path}`,
					be: `${origin}/be${copy.path}`,
					en: `${origin}/en${copy.path}`,
				});
				expect(metadata.title).toBe(copy.title);
				expect(metadata.description).toBe(copy.description);
				expect(metadata.openGraph?.url).toBe(canonical);
				expect(metadata.openGraph?.type).toBe('website');
				expect(metadata.openGraph?.siteName).toBe(site.brandEn);
				expect(metadata.openGraph?.locale).toBe(locale);
				expect(metadata.openGraph?.images?.[0]).toMatchObject({
					url: `${origin}/og/${locale}.png`,
					width: 1200,
					height: 630,
				});
				expect(metadata.twitter?.card).toBe('summary_large_image');
				expect(metadata.twitter?.images?.[0]).toBe(`${origin}/og/${locale}.png`);
			}
		}
	});

	it('honours a custom Open Graph image and its alt text', () => {
		const metadata = pageMetadata({
			locale: 'be',
			path: '/projects',
			title: 'Праекты',
			description: 'Апісанне',
			image: '/og/be.png',
			imageAlt: 'Альтэт',
		}) as unknown as MetadataShape;
		expect(metadata.openGraph?.images?.[0]).toMatchObject({
			url: `${expectedOrigin()}/og/be.png`,
			alt: 'Альтэт',
		});
	});

	it('gives every localized page a unique title and description', () => {
		for (const locale of LOCALES) {
			const copies = routeCopies(locale);
			expect(copies, locale).toHaveLength(36);
			const siteName = lookupString(readCatalogue(locale), 'meta.siteName');
			const rendered = copies.map((copy) =>
				copy.kind === 'static' && copy.path === ''
					? copy.title
					: `${copy.title} — ${siteName}`,
			);
			expect(new Set(rendered).size, `${locale}: duplicate titles`).toBe(36);
			expect(
				new Set(copies.map((copy) => copy.description)).size,
				`${locale}: duplicate descriptions`,
			).toBe(36);
		}
	});

	it('keeps titles and descriptions localized rather than copied', () => {
		const ru = routeCopies('ru');
		const en = routeCopies('en');
		const identicalTitles = ru.filter((copy, index) => copy.title === en[index]?.title).length;
		expect(identicalTitles, 'identical ru/en titles').toBeLessThan(4);
	});
});

describe('sitemap()', () => {
	const entries = sitemap() as unknown as SitemapEntry[];
	const origin = expectedOrigin();

	it('lists exactly the 108 localized content URLs (36 routes × 3 locales)', () => {
		// The production build prerenders 111 routes: these 108 pages plus
		// `/sitemap.xml`, `/robots.txt` and `/manifest.webmanifest`, which are
		// infrastructure endpoints and correctly not in the sitemap.
		expect(entries).toHaveLength(108);
		expect(new Set(entries.map((entry) => entry.url)).size).toBe(108);

		const expectedUrls = LOCALES.flatMap((locale) =>
			allRoutes.map((path) => `${origin}/${locale}${path}`),
		);
		expect(entries.map((entry) => entry.url).sort()).toEqual(expectedUrls.sort());
	});

	it('includes three language alternates per URL', () => {
		for (const entry of entries) {
			const languages = entry.alternates?.languages;
			expect(Object.keys(languages ?? {}).sort(), entry.url).toEqual(['be', 'en', 'ru']);
			for (const locale of LOCALES) {
				expect(languages?.[locale], `${entry.url} ${locale}`).toBeDefined();
			}
		}
	});

	it('sets change frequency and priority per route family', () => {
		const byUrl = new Map(entries.map((entry) => [entry.url, entry]));
		expect(byUrl.get(`${origin}/ru`)?.priority).toBe(1);
		expect(byUrl.get(`${origin}/ru`)?.changeFrequency).toBe('monthly');
		expect(byUrl.get(`${origin}/ru/projects`)?.priority).toBe(0.8);
		expect(byUrl.get(`${origin}/ru/projects`)?.changeFrequency).toBe('monthly');
		expect(byUrl.get(`${origin}/ru/about`)?.priority).toBe(0.8);
		expect(byUrl.get(`${origin}/ru/about`)?.changeFrequency).toBe('yearly');
		expect(byUrl.get(`${origin}/ru/projects/azs-77-senitsy`)?.priority).toBe(0.6);
		expect(byUrl.get(`${origin}/ru/projects/azs-77-senitsy`)?.changeFrequency).toBe('yearly');
		expect(byUrl.get(`${origin}/ru/services/azs`)?.priority).toBe(0.6);

		for (const path of allRoutes) {
			expect(changeFrequency(path), path).toMatch(/^(monthly|yearly)$/);
		}
	});

	it('stamps every entry with a valid modification date', () => {
		for (const entry of entries) {
			expect(entry.lastModified, entry.url).toBeInstanceOf(Date);
			expect(Number.isNaN((entry.lastModified as Date).getTime()), entry.url).toBe(false);
		}
	});
});

describe('robots()', () => {
	const result = robots() as unknown as {
		rules: {userAgent?: string | string[]; allow?: string | string[]};
		sitemap?: string | string[];
		host?: string;
	};

	it('allows crawling and references the sitemap on the production host', () => {
		expect(result.rules.userAgent).toBe('*');
		expect(result.rules.allow).toBe('/');
		expect(result.sitemap).toBe(`${expectedOrigin()}/sitemap.xml`);
		expect(result.host).toBe(site.url);
	});
});

describe('web manifest and icons', () => {
	const value = manifest() as unknown as {
		name?: string;
		short_name?: string;
		start_url?: string;
		display?: string;
		lang?: string;
		theme_color?: string;
		background_color?: string;
		icons?: {src?: string; sizes?: string; type?: string}[];
	};

	it('declares the brand, start URL, colours and three icons', () => {
		expect(value.name).toContain('Тавкор Плюс');
		expect(value.short_name).toBe('Тавкор Плюс');
		expect(value.start_url).toBe('/ru');
		expect(value.display).toBe('standalone');
		expect(value.lang).toBe('ru');
		expect(value.theme_color).toBe(site.themeColor);
		expect(value.background_color).toBe(site.themeColor);
		expect(value.icons).toHaveLength(3);
		expect(value.icons?.map((icon) => icon.src)).toEqual([
			'/icon.png',
			'/apple-icon.png',
			'/favicon.svg',
		]);
	});

	it('points at committed, correctly sized icon files', () => {
		expect(exists('public/favicon.svg')).toBe(true);
		expect(exists('public/icon.png')).toBe(true);
		expect(exists('public/apple-icon.png')).toBe(true);

		const icon = inspectPublicImage('/icon.png');
		expect(icon?.size).toEqual({width: 512, height: 512});
		const apple = inspectPublicImage('/apple-icon.png');
		expect(apple?.size).toEqual({width: 180, height: 180});
	});

	it('ships a 1200×630 Open Graph card for every locale', () => {
		for (const locale of LOCALES) {
			const card = inspectPublicImage(`/og/${locale}.png`);
			expect(card, `${locale}.png`).not.toBeNull();
			expect(card?.size, `${locale}.png size`).toEqual({width: 1200, height: 630});
			expect(card?.bytes ?? 0, `${locale}.png bytes`).toBeGreaterThan(10_000);
		}
	});
});

describe('page metadata exports', () => {
	it('every page module exports generateMetadata and builds it through pageMetadata()', () => {
		const routeFiles = [
			...STATIC_PAGES.map((page) => page.pageFile),
			'src/app/[locale]/projects/[slug]/page.tsx',
			'src/app/[locale]/services/[slug]/page.tsx',
		];
		for (const file of routeFiles) {
			const text = readText(file);
			expect(text, `${file} generateMetadata`).toContain(
				'export async function generateMetadata',
			);
			expect(text, `${file} pageMetadata`).toContain('pageMetadata(');
		}
	});

	it('the locale layout sets metadataBase, the title template and the JSON-LD graph', () => {
		const layout = readText('src/app/[locale]/layout.tsx');
		expect(layout).toContain('metadataBase: new URL(site.url)');
		expect(layout).toContain("template: `%s — ${t('siteName')}`");
		expect(layout).toContain("'@type': 'GeneralContractor'");
		expect(layout).toContain('taxID: site.unp');
		expect(layout).toContain('foundingDate: String(site.foundedYear)');
		expect(layout).toContain('application/ld+json');
		// Locale-specific Open Graph block plus the layout title template.
		expect(layout).toContain('`${site.url}/og/${locale}.png`');
	});
});

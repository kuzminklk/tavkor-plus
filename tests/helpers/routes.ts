/**
 * Route expectations shared by the metadata, structural and security tests.
 *
 * The static route table mirrors `src/lib/routes.ts`; the namespace column is
 * where each page keeps its localized `title` and `description`. The browser
 * audit re-derives the same matrix over HTTP so the two layers cross-check.
 */

import {LOCALES} from './fs';
import type {Locale} from './fs';

export type StaticPage = {
	/** Language-independent path; `''` is the home page. */
	path: string;
	/** Short route name used in QA reports and screenshot names. */
	name: string;
	/** Catalogue namespace holding `title` and `description`. */
	namespace: string;
	/** Path of the server page component, relative to the repository root. */
	pageFile: string;
	/** The home page title is absolute (no layout template suffix). */
	absoluteTitle?: boolean;
};

export const STATIC_PAGES: readonly StaticPage[] = [
	{
		path: '',
		name: 'home',
		namespace: 'home.meta',
		pageFile: 'src/app/[locale]/page.tsx',
		absoluteTitle: true,
	},
	{
		path: '/projects',
		name: 'projects',
		namespace: 'projects.meta',
		pageFile: 'src/app/[locale]/projects/page.tsx',
	},
	{
		path: '/services',
		name: 'services',
		namespace: 'services.meta',
		pageFile: 'src/app/[locale]/services/page.tsx',
	},
	{
		path: '/about',
		name: 'about',
		namespace: 'about.meta',
		pageFile: 'src/app/[locale]/about/page.tsx',
	},
	{
		path: '/documents',
		name: 'documents',
		namespace: 'documents.meta',
		pageFile: 'src/app/[locale]/documents/page.tsx',
	},
	{
		path: '/careers',
		name: 'careers',
		namespace: 'careers.meta',
		pageFile: 'src/app/[locale]/careers/page.tsx',
	},
	{
		path: '/contacts',
		name: 'contacts',
		namespace: 'contacts.meta',
		pageFile: 'src/app/[locale]/contacts/page.tsx',
	},
	{
		path: '/privacy',
		name: 'privacy',
		namespace: 'privacy.meta',
		pageFile: 'src/app/[locale]/privacy/page.tsx',
	},
];

/** Production origin that canonical, hreflang and OG metadata must use. */
export const PRODUCTION_ORIGIN = 'https://tavkor-plus.vercel.app';

/** Locales that the metadata tests iterate over. */
export const TEST_LOCALES = LOCALES;

export type {Locale};

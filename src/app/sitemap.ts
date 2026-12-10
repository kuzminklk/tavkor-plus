import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {site} from '@/lib/site';
import {allRoutes, changeFrequency} from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date();

	return locales.flatMap((locale) =>
		allRoutes.map((path) => ({
			url: `${site.url}/${locale}${path}`,
			lastModified: now,
			changeFrequency: changeFrequency(path),
			priority:
				path === ''
					? 1
					: path.startsWith('/projects/') || path.startsWith('/services/')
						? 0.6
						: 0.8,
			alternates: {
				languages: Object.fromEntries(
					locales.map((item) => [item, `${site.url}/${item}${path}`]),
				),
			},
		})),
	);
}

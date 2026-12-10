import {projects} from '@/content/projects';
import {services} from '@/content/services';

/** Static page routes, language-independent. `''` is the home page. */
export const staticRoutes = [
	'',
	'/projects',
	'/services',
	'/about',
	'/documents',
	'/careers',
	'/contacts',
	'/privacy',
] as const;

export const projectRoutes = projects.map((project) => `/projects/${project.slug}`);

export const serviceRoutes = services.map((service) => `/services/${service.slug}`);

export const allRoutes: readonly string[] = [...staticRoutes, ...projectRoutes, ...serviceRoutes];

/** Sitemap change frequency per route family. */
export function changeFrequency(path: string): 'monthly' | 'yearly' {
	if (path === '') return 'monthly';
	if (path === '/projects' || path === '/services') return 'monthly';
	return 'yearly';
}

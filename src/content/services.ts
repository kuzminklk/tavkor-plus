/**
 * Language-independent service facts. Titles, taglines, summaries, scope lists
 * and descriptions are localized in `messages/*.json` under `services.items.*`.
 */

export type ServiceSlug = 'azs' | 'genpodryad' | 'industrial' | 'civil' | 'engineering' | 'energy';

export type Service = {
	slug: ServiceSlug;
	no: string;
	/** Example projects shown on the service page (`projects.slug`). */
	relatedProjects: readonly string[];
};

export const services: readonly Service[] = [
	{
		slug: 'azs',
		no: '01',
		relatedProjects: ['azs-32-slonim', 'azs-77-senitsy', 'azs-82-shomyslitsy'],
	},
	{
		slug: 'genpodryad',
		no: '02',
		relatedProjects: [
			'grain-complex-penchitsy',
			'service-building-mogilev',
			'dormitory-pleshchenitsy',
		],
	},
	{
		slug: 'industrial',
		no: '03',
		relatedProjects: ['grain-complex-penchitsy', 'bellakt-milk-tanks', 'press-foundation'],
	},
	{
		slug: 'civil',
		no: '04',
		relatedProjects: ['dormitory-pleshchenitsy', 'admin-building-volkovysk'],
	},
	{
		slug: 'engineering',
		no: '05',
		relatedProjects: ['service-building-mogilev', 'azs-8-zhodino', 'grain-complex-penchitsy'],
	},
	{
		slug: 'energy',
		no: '06',
		relatedProjects: ['ev-grodno-folyush', 'ev-volkovysk-pankova'],
	},
] as const;

export const serviceSlugs = services.map((service) => service.slug);

export function getService(slug: string): Service | undefined {
	return services.find((service) => service.slug === slug);
}

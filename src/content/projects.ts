/**
 * Language-independent project facts. Titles, customer names, cities, summaries
 * and descriptions are localized in `messages/*.json` under `projects.items.*`.
 *
 * `no` is the catalogue number shown on project plates (`01`–`22`); projects are
 * listed newest first. `media` keys point into `src/content/media.ts`.
 */

export type ProjectCategory = 'azs' | 'industrial' | 'civil' | 'energy';

export type Project = {
	slug: string;
	no: string;
	year: number;
	category: ProjectCategory;
	/** Key under `projects.customers.*` in the catalogues. */
	customer: string;
	/** Key under `projects.cities.*` in the catalogues. */
	city: string;
	/** Shown on the home page catalogue and the projects hub highlight row. */
	featured: boolean;
};

export const projects: readonly Project[] = [
	{
		slug: 'azs-77-senitsy',
		no: '01',
		year: 2026,
		category: 'azs',
		customer: 'belorusneft-minskobl',
		city: 'minsk-region',
		featured: true,
	},
	{
		slug: 'azs-82-shomyslitsy',
		no: '02',
		year: 2026,
		category: 'azs',
		customer: 'belorusneft-minskobl',
		city: 'minsk-region',
		featured: false,
	},
	{
		slug: 'service-building-mogilev',
		no: '03',
		year: 2026,
		category: 'azs',
		customer: 'belorusneft-mogilev',
		city: 'mogilev',
		featured: true,
	},
	{
		slug: 'grain-complex-penchitsy',
		no: '04',
		year: 2026,
		category: 'industrial',
		customer: 'grodnonefteprodukt',
		city: 'dyatlovo-region',
		featured: true,
	},
	{
		slug: 'azs-32-slonim',
		no: '05',
		year: 2025,
		category: 'azs',
		customer: 'grodnonefteprodukt',
		city: 'slonim',
		featured: true,
	},
	{
		slug: 'mazs-5-lida',
		no: '06',
		year: 2025,
		category: 'azs',
		customer: 'lida-nefteprodukt',
		city: 'lida',
		featured: false,
	},
	{
		slug: 'press-foundation',
		no: '07',
		year: 2025,
		category: 'industrial',
		customer: 'grodno-vtorchermet',
		city: 'volkovysk',
		featured: false,
	},
	{
		slug: 'azs-79-vishnevka',
		no: '08',
		year: 2024,
		category: 'azs',
		customer: 'belorusneft-minskobl',
		city: 'minsk-region',
		featured: false,
	},
	{
		slug: 'azs-8-zhodino',
		no: '09',
		year: 2024,
		category: 'azs',
		customer: 'belorusneft-minskobl',
		city: 'zhodino',
		featured: true,
	},
	{
		slug: 'dormitory-pleshchenitsy',
		no: '10',
		year: 2024,
		category: 'civil',
		customer: 'belorusneft-minskobl',
		city: 'pleshchenitsy',
		featured: true,
	},
	{
		slug: 'ev-grodno-folyush',
		no: '11',
		year: 2024,
		category: 'energy',
		customer: 'belorusneft-po',
		city: 'grodno',
		featured: true,
	},
	{
		slug: 'ev-volkovysk-pankova',
		no: '12',
		year: 2024,
		category: 'energy',
		customer: 'belorusneft-po',
		city: 'volkovysk',
		featured: false,
	},
	{
		slug: 'azs-11-brest',
		no: '13',
		year: 2023,
		category: 'azs',
		customer: 'brestnefteprodukt',
		city: 'brest',
		featured: false,
	},
	{
		slug: 'azs-3-minsk',
		no: '14',
		year: 2023,
		category: 'azs',
		customer: 'minskavtozapravka',
		city: 'minsk',
		featured: false,
	},
	{
		slug: 'bellakt-milk-tanks',
		no: '15',
		year: 2022,
		category: 'industrial',
		customer: 'bellakt',
		city: 'volkovysk',
		featured: false,
	},
	{
		slug: 'azs-14-bolshaya-kaplica',
		no: '16',
		year: 2022,
		category: 'azs',
		customer: 'grodnonefteprodukt',
		city: 'grodno-region',
		featured: false,
	},
	{
		slug: 'azs-62-borovlyany',
		no: '17',
		year: 2021,
		category: 'azs',
		customer: 'belorusneft-minskobl',
		city: 'borovlyany',
		featured: false,
	},
	{
		slug: 'azs-chizhovka',
		no: '18',
		year: 2021,
		category: 'azs',
		customer: 'minskavtozapravka',
		city: 'minsk',
		featured: false,
	},
	{
		slug: 'azs-7-skidel',
		no: '19',
		year: 2020,
		category: 'azs',
		customer: 'grodnonefteprodukt',
		city: 'skidel',
		featured: false,
	},
	{
		slug: 'azs-27-ivacevichi',
		no: '20',
		year: 2019,
		category: 'azs',
		customer: 'brestnefteprodukt',
		city: 'ivacevichi-region',
		featured: false,
	},
	{
		slug: 'azs-31-zelva',
		no: '21',
		year: 2018,
		category: 'azs',
		customer: 'grodnonefteprodukt',
		city: 'zelva',
		featured: false,
	},
	{
		slug: 'admin-building-volkovysk',
		no: '22',
		year: 2017,
		category: 'civil',
		customer: 'private-client',
		city: 'volkovysk',
		featured: false,
	},
] as const;

export const projectSlugs = projects.map((project) => project.slug);

export const featuredProjects = projects.filter((project) => project.featured);

export const projectCategories = ['azs', 'industrial', 'civil', 'energy'] as const;

export function getProject(slug: string): Project | undefined {
	return projects.find((project) => project.slug === slug);
}

export function projectsByCategory(category: ProjectCategory): readonly Project[] {
	return projects.filter((project) => project.category === category);
}

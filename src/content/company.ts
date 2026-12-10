/**
 * Language-independent company facts: people and their public channels,
 * vacancies with published salary floors, timeline anchors, document groups,
 * clients and quality numbers. All labels and prose are localized in
 * `messages/*.json`.
 *
 * Source: `docs/content/source-data.md` (tavkor.by, BSCA accreditation registry,
 * state employment service listing). Never invent a fact here.
 */

export type Person = {
	/** Key under `contacts.people.*` in the catalogues. */
	key: string;
	/** Key under `contacts.roles.*` in the catalogues. */
	role: string;
	/** Russian name as published by the company (official form). */
	name: string;
	/** Belarusian transliteration for the `be` locale. */
	nameBe?: string;
	/** Latin transliteration for the `en` locale (surname first). */
	nameEn?: string;
	phoneDisplay: string;
	phoneHref: string;
};

export const people: readonly Person[] = [
	{
		key: 'director',
		role: 'director',
		name: 'Прокопович Валерий Викентьевич',
		nameBe: 'Пракаповіч Валерый Вікенцьевіч',
		nameEn: 'Prokopovich Valery Vikentievich',
		phoneDisplay: '+375 15 129 25 63',
		phoneHref: 'tel:+375151292563',
	},
	{
		key: 'deputy',
		role: 'deputy',
		name: 'Федутик Татьяна Здиславовна',
		nameBe: 'Федуцік Таццяна Здзіславаўна',
		nameEn: 'Fedutik Tatyana Zdislavovna',
		phoneDisplay: '+375 29 605 18 03',
		phoneHref: 'tel:+375296051803',
	},
	{
		key: 'chief-engineer',
		role: 'chiefEngineer',
		name: 'Бородецкий Олег Сергеевич',
		nameBe: 'Барадзецкі Алег Сяргеевіч',
		nameEn: 'Borodetsky Oleg Sergeevich',
		phoneDisplay: '+375 29 696 53 51',
		phoneHref: 'tel:+375296965351',
	},
	{
		key: 'accounting',
		role: 'accounting',
		name: '',
		phoneDisplay: '+375 44 570 18 87',
		phoneHref: 'tel:+375445701887',
	},
	{
		key: 'hr',
		role: 'hr',
		name: 'Иодковская Марина Францевна',
		nameBe: 'Іодкаўская Марына Францаўна',
		nameEn: 'Iodkovskaya Marina Frantsevna',
		phoneDisplay: '+375 44 587 58 53',
		phoneHref: 'tel:+375445875853',
	},
	{
		key: 'pto',
		role: 'pto',
		name: 'Островская Екатерина Анатольевна',
		nameBe: 'Астроўская Кацярына Анатольеўна',
		nameEn: 'Ostrovskaya Ekaterina Anatolyevna',
		phoneDisplay: '+375 44 577 13 68',
		phoneHref: 'tel:+375445771368',
	},
] as const;

export type Vacancy = {
	/** Key under `careers.openings.*` in the catalogues. */
	key: string;
	/** Monthly salary floor in BYN as published by the company. */
	salaryFrom: number;
};

export const vacancies: readonly Vacancy[] = [
	{key: 'plumber', salaryFrom: 3000},
	{key: 'electrician', salaryFrom: 3000},
	{key: 'rebar', salaryFrom: 2000},
	{key: 'tiler', salaryFrom: 2500},
	{key: 'roofer', salaryFrom: 2500},
	{key: 'pipelayer', salaryFrom: 3000},
	{key: 'ventilation', salaryFrom: 3000},
	{key: 'handyman', salaryFrom: 1500},
	{key: 'crane-operator', salaryFrom: 3500},
	{key: 'driver-d', salaryFrom: 2000},
	{key: 'road-worker', salaryFrom: 2000},
] as const;

export type TimelineEntry = {
	year: string;
	/** Key under `about.timeline.items.*` in the catalogues. */
	key: string;
};

export const timeline: readonly TimelineEntry[] = [
	{year: '2010', key: 'founded'},
	{year: '2017', key: 'civil'},
	{year: '2018—2023', key: 'azsSeries'},
	{year: '2024', key: 'energy'},
	{year: '2025', key: 'lab'},
	{year: '2026', key: 'agro'},
] as const;

export type DocumentGroup = {
	/** Key under `documents.groups.*` in the catalogues. */
	key: string;
	items: readonly string[];
};

/** Document groups and the keys of their localized entries. */
export const documentGroups: readonly DocumentGroup[] = [
	{
		key: 'attestats',
		items: ['works', 'gencontractor'],
	},
	{
		key: 'competence',
		items: ['competence'],
	},
	{
		key: 'iso',
		items: ['iso9001', 'iso45001'],
	},
	{
		key: 'conformity',
		items: [
			'windows',
			'landscaping',
			'networks',
			'waterproofing',
			'insulation',
			'foundations',
			'welding',
		],
	},
	{
		key: 'lab',
		items: ['accreditation', 'scope'],
	},
] as const;

/** Client organisations, as listed on the source site (proper names). */
export const clients: readonly string[] = [
	'belorusneft-po',
	'belorusneft-minskobl',
	'belorusneft-mogilev',
	'grodnonefteprodukt',
	'brestnefteprodukt',
	'lida-nefteprodukt',
	'minskavtozapravka',
	'bellakt',
	'grodno-vtorchermet',
] as const;

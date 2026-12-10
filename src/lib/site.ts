/**
 * Site-wide constants that are language-independent: legal identity, contact
 * channels, offices, coordinates, maps, studio credit and the canonical URL.
 *
 * User-facing labels live in `messages/*.json`; facts live here. Keep the two in
 * sync with `docs/content/source-data.md`.
 */

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export type OfficeKey = 'volkovysk' | 'minsk';

export type Office = {
	key: OfficeKey;
	/** Postal code as published by the company. */
	postalCode: string;
	/** Street address, Russian (official address form). */
	streetRu: string;
	/** Business-centre note for the Minsk office. */
	venueRu?: string;
	/** Telephone as displayed in the interface. */
	phoneDisplay: string;
	phoneHref: string;
	geo: {lat: number; lon: number};
	maps: {google: string; yandex: string; osm: string};
};

function mapsLinks({lat, lon}: {lat: number; lon: number}) {
	return {
		google: `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`,
		yandex: `https://yandex.by/maps/?pt=${lon},${lat}&z=17&l=map`,
		osm: `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=18/${lat}/${lon}`,
	};
}

const volkovyskGeo = {lat: 53.1233, lon: 24.4077};
const minskGeo = {lat: 53.91294, lon: 27.5134};

export const site = {
	name: 'Tavkor Plus',
	brandRu: 'Тавкор Плюс',
	brandBe: 'Таўкар Плюс',
	brandEn: 'Tavkor Plus',
	legalNameRu: 'ООО «Тавкор Плюс»',
	legalNameEn: 'Tavkor Plus LLC',
	/** Browser theme colour for meta tags and the web manifest (matches --bg). */
	themeColor: '#141210',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ??
		(vercelHost ? `https://${vercelHost}` : 'https://tavkor-plus.vercel.app'),
	/** UNP (taxpayer number) from the national register. */
	unp: '590774183',
	registered: '23.02.2010',
	foundedYear: 2010,
	cityRu: 'Волковыск',
	cityBe: 'Ваўкавыск',
	cityEn: 'Volkovysk',
	regionRu: 'Гродненская область',
	regionBe: 'Гродзенская вобласць',
	regionEn: 'Grodno region',
	country: 'BY',
	email: 'tavkor@mail.ru',
	emailHref: 'mailto:tavkor@mail.ru',
	offices: [
		{
			key: 'volkovysk',
			postalCode: '230415',
			streetRu: 'ул. Октябрьская, 151А',
			phoneDisplay: '+375 15 129 25 63',
			phoneHref: 'tel:+375151292563',
			geo: volkovyskGeo,
			maps: mapsLinks(volkovyskGeo),
		},
		{
			key: 'minsk',
			postalCode: '220073',
			streetRu: 'ул. Бирюзова, 10А, пом. 27Н, офис 503',
			venueRu: 'Бизнес-центр «Green Plaza»',
			phoneDisplay: '+375 17 232 25 34',
			phoneHref: 'tel:+375172322534',
			geo: minskGeo,
			maps: mapsLinks(minskGeo),
		},
	] satisfies Office[],
	/** Main switchboard / director's reception. */
	phoneDisplay: '+375 15 129 25 63',
	phoneHref: 'tel:+375151292563',
	lab: {
		phoneDisplay: '+375 44 534 45 58',
		phoneHref: 'tel:+375445344558',
		standard: 'ГОСТ ISO/IEC 17025-2019',
		accreditation: 'BY/112 2.5555',
	},
	studio: {
		name: 'Digital Belarus',
		url: 'https://digital-belarus.vercel.app',
		author: 'Daniel Kuzmin',
		authorUrl: 'https://kuzminklk.vercel.app/about',
	},
} as const;

/** Main navigation: page routes, in order. Keys map to `common.nav.*`. */
export const mainNav = [
	{key: 'projects', href: '/projects'},
	{key: 'services', href: '/services'},
	{key: 'about', href: '/about'},
	{key: 'careers', href: '/careers'},
	{key: 'contacts', href: '/contacts'},
] as const;

/** Footer navigation for company pages. Keys map to `common.nav.*`. */
export const footerNav = [
	{key: 'about', href: '/about'},
	{key: 'documents', href: '/documents'},
	{key: 'careers', href: '/careers'},
	{key: 'contacts', href: '/contacts'},
	{key: 'privacy', href: '/privacy'},
] as const;

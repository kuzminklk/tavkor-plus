/**
 * Content integrity — the company's facts and the media manifest.
 *
 * These tests treat `src/content/*` and `src/lib/site.ts` as the source of
 * truth for language-independent facts and prove that the three catalogues,
 * the media manifest and the committed files all agree with them. Facts are
 * sacred: a test failure here means copy, assets or routes have drifted from
 * the published company data in `docs/content/source-data.md`.
 */

import {describe, expect, it} from 'vitest';
import {clients, documentGroups, people, timeline, vacancies} from '@/content/company';
import {editorialImages, projectGalleries, type MediaImage} from '@/content/media';
import {projectCategories, projectSlugs, projects, type ProjectCategory} from '@/content/projects';
import {serviceSlugs, services} from '@/content/services';
import {site} from '@/lib/site';
import {LOCALES, lookup, lookupArray, lookupString, readCatalogue} from './helpers/fs';
import {inspectPublicImage, smallVariant} from './helpers/images';

const VALID_CATEGORIES = new Set<ProjectCategory>(projectCategories);
const ALL_IMAGE_REFERENCES: MediaImage[] = [
	...Object.entries(projectGalleries).flatMap(([slug, images]) =>
		images.map((image) => ({...image, alt: `project ${slug}`})),
	),
	...Object.entries(editorialImages).map(([key, image]) => ({...image, alt: `editorial ${key}`})),
];

describe('projects content', () => {
	it('has exactly 22 unique projects, numbered 01–22 in catalogue order', () => {
		expect(projects).toHaveLength(22);
		expect(projectSlugs).toEqual(projects.map((project) => project.slug));
		expect(new Set(projectSlugs).size).toBe(projectSlugs.length);

		projects.forEach((project, index) => {
			expect(project.no, `${project.slug} catalogue number`).toBe(
				String(index + 1).padStart(2, '0'),
			);
		});

		const numbers = projects.map((project) => project.no);
		expect(numbers).toEqual(
			Array.from({length: 22}, (_, index) => String(index + 1).padStart(2, '0')),
		);
	});

	it('uses URL-safe, unique slugs', () => {
		for (const slug of projectSlugs) {
			expect(slug, slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
		}
	});

	it('assigns every project a published year and a valid category', () => {
		for (const project of projects) {
			expect(Number.isInteger(project.year), project.slug).toBe(true);
			expect(project.year, project.slug).toBeGreaterThanOrEqual(site.foundedYear);
			expect(project.year, project.slug).toBeLessThanOrEqual(new Date().getFullYear());
			expect(VALID_CATEGORIES.has(project.category), `${project.slug} category`).toBe(true);
		}

		// Every category actually occurs, so the filter bar never offers a dead chip.
		const used = new Set(projects.map((project) => project.category));
		expect([...used].sort()).toEqual([...projectCategories].sort());
	});

	it('has a meaningful featured selection for the home catalogue', () => {
		const featured = projects.filter((project) => project.featured);
		expect(featured.length).toBeGreaterThanOrEqual(4);
		expect(featured.length).toBeLessThan(projects.length);
	});

	it('resolves every customer and city key in all three catalogues', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			for (const project of projects) {
				const customer = lookupString(catalogue, `projects.customers.${project.customer}`);
				const city = lookupString(catalogue, `projects.cities.${project.city}`);
				expect(customer.length, `${locale}: ${project.customer}`).toBeGreaterThan(0);
				expect(city.length, `${locale}: ${project.city}`).toBeGreaterThan(0);
			}
		}
	});

	it('has a localized catalogue entry for every project in every locale', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const items = lookup(catalogue, 'projects.items');
			expect(items && typeof items === 'object' && !Array.isArray(items), locale).toBe(true);
			const keys = Object.keys(items as Record<string, unknown>).sort();
			expect(keys, `${locale}: projects.items keys`).toEqual([...projectSlugs].sort());

			for (const slug of projectSlugs) {
				const title = lookupString(catalogue, `projects.items.${slug}.title`);
				const summary = lookupString(catalogue, `projects.items.${slug}.summary`);
				const description = lookupArray(catalogue, `projects.items.${slug}.description`);
				const scope = lookupArray(catalogue, `projects.items.${slug}.scope`);
				expect(title.length, `${locale}: ${slug} title`).toBeGreaterThan(5);
				expect(summary.length, `${locale}: ${slug} summary`).toBeGreaterThan(10);
				expect(
					description.length,
					`${locale}: ${slug} description paragraphs`,
				).toBeGreaterThanOrEqual(2);
				expect(scope.length, `${locale}: ${slug} scope entries`).toBeGreaterThanOrEqual(3);
				for (const paragraph of description) {
					expect(typeof paragraph, `${locale}: ${slug} paragraph`).toBe('string');
				}
				for (const entry of scope) {
					expect(typeof entry, `${locale}: ${slug} scope entry`).toBe('string');
					expect((entry as string).trim().length).toBeGreaterThan(2);
				}
			}
		}
	});
});

describe('media manifest', () => {
	it('covers every project with a cover and at least three gallery plates', () => {
		const galleryKeys = Object.keys(projectGalleries).sort();
		expect(galleryKeys).toEqual([...projectSlugs].sort());

		for (const slug of projectSlugs) {
			const gallery = projectGalleries[slug];
			expect(gallery, slug).toBeDefined();
			expect(gallery.length, `${slug} gallery length`).toBeGreaterThanOrEqual(4);
			expect(gallery[0]?.src, `${slug} cover`).toBe(`/images/projects/${slug}/cover.webp`);
			for (const image of gallery) {
				expect(image.src.startsWith(`/images/projects/${slug}/`), image.src).toBe(true);
			}
		}
	});

	it('has at least the nine editorial plates used by the sections', () => {
		expect(Object.keys(editorialImages).length).toBeGreaterThanOrEqual(9);
		for (const [key, image] of Object.entries(editorialImages)) {
			expect(image.src, key).toBe(`/images/editorial/${key}.webp`);
		}
	});

	it('references committed WebP files whose headers match the manifest dimensions', () => {
		const failures: string[] = [];
		for (const image of ALL_IMAGE_REFERENCES) {
			const inspected = inspectPublicImage(image.src);
			if (!inspected) {
				failures.push(`${image.src}: file missing under public/`);
				continue;
			}
			if (!inspected.size) {
				failures.push(`${image.src}: not a readable WebP`);
				continue;
			}
			const {width, height} = inspected.size;
			if (width !== image.width || height !== image.height) {
				failures.push(
					`${image.src}: manifest says ${image.width}×${image.height}, file is ${width}×${height}`,
				);
			}
			if (inspected.bytes < 4_000)
				failures.push(`${image.src}: suspiciously small (${inspected.bytes} B)`);
		}
		expect(failures).toEqual([]);
	});

	it('has a committed -900.webp responsive sibling for every plate', () => {
		const failures: string[] = [];
		for (const image of ALL_IMAGE_REFERENCES) {
			const sibling = smallVariant(image.src);
			if (!sibling.endsWith('-900.webp')) {
				failures.push(`${image.src}: cannot derive a -900 sibling`);
				continue;
			}
			const inspected = inspectPublicImage(sibling);
			if (!inspected) {
				failures.push(`${sibling}: missing`);
				continue;
			}
			if (!inspected.size) {
				failures.push(`${sibling}: not a readable WebP`);
				continue;
			}
			const {width, height} = inspected.size;
			// The media script caps the sibling at 900 px and may shrink it further
			// to stay inside its 120 KiB transfer budget — the aspect ratio must not
			// change, and the file must remain smaller than the large plate.
			if (width > 900) failures.push(`${sibling}: ${width} px wide (max 900)`);
			const largeRatio = image.width / image.height;
			const smallRatio = width / height;
			if (Math.abs(largeRatio - smallRatio) > 0.01) {
				failures.push(
					`${sibling}: aspect ratio ${smallRatio.toFixed(3)} !== large ${largeRatio.toFixed(3)}`,
				);
			}
			if (inspected.bytes > 120 * 1024) {
				failures.push(`${sibling}: ${inspected.bytes} B exceeds the 120 KiB budget`);
			}
		}
		expect(failures).toEqual([]);
	});
});

describe('services content', () => {
	it('has six unique services numbered 01–06', () => {
		expect(services).toHaveLength(6);
		expect(new Set(serviceSlugs).size).toBe(6);
		services.forEach((service, index) => {
			expect(service.no, service.slug).toBe(String(index + 1).padStart(2, '0'));
		});
	});

	it('links each service to real, published projects', () => {
		for (const service of services) {
			expect(
				service.relatedProjects.length,
				`${service.slug} relatedProjects`,
			).toBeGreaterThanOrEqual(2);
			expect(new Set(service.relatedProjects).size, `${service.slug} duplicates`).toBe(
				service.relatedProjects.length,
			);
			for (const slug of service.relatedProjects) {
				expect(projectSlugs, `${service.slug} → ${slug}`).toContain(slug);
			}
		}
	});

	it('has a localized entry for every service in every locale', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const items = lookup(catalogue, 'services.items');
			expect(items && typeof items === 'object', locale).toBe(true);
			expect(Object.keys(items as Record<string, unknown>).sort(), locale).toEqual(
				[...serviceSlugs].sort(),
			);
			for (const slug of serviceSlugs) {
				expect(
					lookupString(catalogue, `services.items.${slug}.title`).length,
				).toBeGreaterThan(5);
				expect(
					lookupString(catalogue, `services.items.${slug}.summary`).length,
				).toBeGreaterThan(10);
				expect(
					lookupString(catalogue, `services.items.${slug}.tagline`).length,
				).toBeGreaterThan(3);
				expect(
					lookupArray(catalogue, `services.items.${slug}.description`).length,
				).toBeGreaterThanOrEqual(2);
				expect(
					lookupArray(catalogue, `services.items.${slug}.scope`).length,
				).toBeGreaterThanOrEqual(3);
			}
		}
	});
});

describe('careers content', () => {
	it('publishes the 11 open roles with a positive salary floor', () => {
		expect(vacancies).toHaveLength(11);
		expect(new Set(vacancies.map((vacancy) => vacancy.key)).size).toBe(11);
		for (const vacancy of vacancies) {
			expect(Number.isInteger(vacancy.salaryFrom), vacancy.key).toBe(true);
			expect(vacancy.salaryFrom, vacancy.key).toBeGreaterThan(0);
			expect(vacancy.salaryFrom % 100, `${vacancy.key} salary step`).toBe(0);
		}
	});

	it('resolves every vacancy key in all three catalogues', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const items = lookup(catalogue, 'careers.openings.items');
			expect(items && typeof items === 'object', `${locale}: openings`).toBe(true);
			const keys = Object.keys(items as Record<string, unknown>);
			expect(keys.sort(), `${locale}: opening keys`).toEqual(
				vacancies.map((vacancy) => vacancy.key).sort(),
			);
			for (const vacancy of vacancies) {
				const title = lookupString(catalogue, `careers.openings.items.${vacancy.key}`);
				expect(title.length, `${locale}: ${vacancy.key}`).toBeGreaterThan(3);
			}
		}
	});

	it('keeps the salary interpolation token in the localized template', () => {
		for (const locale of LOCALES) {
			const template = lookupString(readCatalogue(locale), 'careers.openings.salaryFrom');
			expect(template, locale).toContain('{amount}');
			expect(template, locale).toContain('BYN');
		}
	});
});

describe('documents content', () => {
	it('has document groups that resolve to localized group and item keys', () => {
		expect(documentGroups.length).toBe(5);
		expect(new Set(documentGroups.map((group) => group.key)).size).toBe(documentGroups.length);
		for (const group of documentGroups) {
			expect(group.items.length, group.key).toBeGreaterThan(0);
			expect(new Set(group.items).size, `${group.key} duplicate items`).toBe(
				group.items.length,
			);
		}

		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			const groups = lookup(catalogue, 'documents.groups');
			expect(groups && typeof groups === 'object', `${locale}: groups`).toBe(true);
			expect(Object.keys(groups as Record<string, unknown>).sort(), locale).toEqual(
				documentGroups.map((group) => group.key).sort(),
			);
			for (const group of documentGroups) {
				expect(
					lookupString(catalogue, `documents.groups.${group.key}.title`).length,
				).toBeGreaterThan(2);
				for (const item of group.items) {
					expect(
						lookupString(catalogue, `documents.groups.${group.key}.items.${item}.title`)
							.length,
						`${locale}: ${group.key}.${item}`,
					).toBeGreaterThan(2);
					expect(
						lookupString(catalogue, `documents.groups.${group.key}.items.${item}.note`)
							.length,
						`${locale}: ${group.key}.${item} note`,
					).toBeGreaterThan(2);
				}
			}
		}
	});
});

describe('people and company facts', () => {
	const isPhoneHref = (href: string) => /^tel:\+375\d{9}$/.test(href);
	const digits = (value: string) => value.replace(/\D/g, '');

	it('uses valid tel: links that match the displayed number', () => {
		for (const office of site.offices) {
			expect(isPhoneHref(office.phoneHref), office.phoneHref).toBe(true);
			expect(digits(office.phoneDisplay)).toBe(digits(office.phoneHref));
		}
		expect(isPhoneHref(site.phoneHref), site.phoneHref).toBe(true);
		expect(digits(site.phoneDisplay)).toBe(digits(site.phoneHref));
		expect(isPhoneHref(site.lab.phoneHref), site.lab.phoneHref).toBe(true);
		expect(digits(site.lab.phoneDisplay)).toBe(digits(site.lab.phoneHref));

		for (const person of people) {
			expect(isPhoneHref(person.phoneHref), `${person.key}: ${person.phoneHref}`).toBe(true);
			expect(digits(person.phoneDisplay), person.key).toBe(digits(person.phoneHref));
		}
	});

	it('resolves every role key in all three catalogues', () => {
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			expect(people.length).toBe(6);
			for (const person of people) {
				const role = lookupString(catalogue, `contacts.people.roles.${person.role}`);
				expect(role.length, `${locale}: ${person.key} role`).toBeGreaterThan(3);
			}
		}
	});

	it('has a name for each locale and keeps the published Russian name intact', () => {
		for (const person of people) {
			expect(typeof person.name, person.key).toBe('string');
			// The accounts desk is published without a personal name.
			if (person.key !== 'accounting') {
				expect(person.name.length, `${person.key} ru name`).toBeGreaterThan(5);
				expect(person.nameBe?.length, `${person.key} be name`).toBeGreaterThan(5);
				expect(person.nameEn?.length, `${person.key} en name`).toBeGreaterThan(5);
			}
		}
	});

	it('has valid map links for both offices', () => {
		const allowedHosts = new Set(['www.google.com', 'yandex.by', 'www.openstreetmap.org']);
		for (const office of site.offices) {
			for (const [kind, url] of Object.entries(office.maps)) {
				const parsed = new URL(url);
				expect(parsed.protocol, `${office.key}:${kind}`).toBe('https:');
				expect(allowedHosts.has(parsed.hostname), `${office.key}:${kind} host`).toBe(true);
			}
			expect(office.geo.lat).toBeGreaterThan(50);
			expect(office.geo.lon).toBeGreaterThan(20);
		}
	});

	it('resolves timeline entries and lists all nine clients', () => {
		expect(timeline.length).toBe(6);
		expect(clients.length).toBe(9);
		expect(new Set(clients).size).toBe(clients.length);

		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			// The chronology prose is a catalogue array; its years must match the
			// language-independent anchors in `src/content/company.ts`.
			const items = lookup(catalogue, 'about.timeline.items');
			expect(Array.isArray(items), `${locale}: timeline items`).toBe(true);
			const entries = items as {year: string; title: string; text: string}[];
			expect(entries, locale).toHaveLength(timeline.length);
			expect(
				entries.map((entry) => entry.year),
				`${locale}: timeline years`,
			).toEqual(timeline.map((entry) => entry.year));
			for (const entry of entries) {
				expect(entry.title.length, `${locale}: ${entry.year} title`).toBeGreaterThan(2);
				expect(entry.text.length, `${locale}: ${entry.year} text`).toBeGreaterThan(10);
			}

			// Every client name is read from `projects.customers` by AboutClients.
			for (const client of clients) {
				expect(
					lookupString(catalogue, `projects.customers.${client}`).length,
					`${locale}: client ${client}`,
				).toBeGreaterThan(0);
			}
		}
	});

	it('keeps every project customer key covered by the client list or private client', () => {
		const clientKeys = new Set(clients);
		for (const project of projects) {
			expect(
				clientKeys.has(project.customer) || project.customer === 'private-client',
				`${project.slug} customer "${project.customer}" is not in clients`,
			).toBe(true);
		}
	});
});

describe('catalogue facts are localized consistently', () => {
	it('keeps published customer legal names identical across locales', () => {
		const ru = lookup(readCatalogue('ru'), 'projects.customers') as Record<string, string>;
		for (const locale of ['be', 'en'] as const) {
			const other = lookup(readCatalogue(locale), 'projects.customers') as Record<
				string,
				string
			>;
			for (const [key, name] of Object.entries(ru)) {
				// `private-client` is a descriptive label, not a legal name, so it is
				// translated; every registered organisation stays as published.
				if (key === 'private-client') continue;
				expect(other[key], `${locale}: ${key}`).toBe(name);
			}
		}
	});

	it('keeps the UNP, phones and registration date out of diverging translations', () => {
		// Facts live in src/lib/site.ts; the catalogues may only label them.
		for (const locale of LOCALES) {
			const catalogue = readCatalogue(locale);
			expect(lookupString(catalogue, 'common.footer.unip')).toContain(site.unp);
			expect(lookupString(catalogue, 'contacts.requisites.unip')).toContain(site.unp);
			expect(lookupString(catalogue, 'contacts.requisites.registered')).toContain(
				site.registered,
			);
			expect(lookupString(catalogue, 'contacts.requisites.email')).toContain(site.email);
		}
	});
});

/**
 * Local media manifest. Photography is the company's own documentary material
 * from its public tavkor.by project pages, re-encoded to WebP and graded offline
 * by `scripts/fetch-images.py`; the selection is recorded in
 * `docs/content/image-selection.json` and the provenance in
 * `docs/design/image-credits.md`.
 *
 * Every `src` has a `-900.webp` sibling (same path, `.webp` → `-900.webp`) for
 * `Plate`-style responsive `srcSet`. `width`/`height` are the intrinsic
 * dimensions of the large plate, so components can reserve space and avoid
 * layout shift.
 *
 * This file is generated from the build; edit the selection manifest instead.
 */

export type MediaImage = {
	/** Path under `public/`. */
	src: string;
	width: number;
	height: number;
	/** Unused: pages compose localized alt text from project titles. */
	alt?: string;
};

/** Per-project galleries: cover first, then documentary plates. */
export const projectGalleries: Record<string, readonly MediaImage[]> = {
	'azs-77-senitsy': [
		{src: '/images/projects/azs-77-senitsy/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-77-senitsy/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-77-senitsy/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-77-senitsy/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-77-senitsy/04.webp', width: 1200, height: 1600},
	],
	'azs-82-shomyslitsy': [
		{src: '/images/projects/azs-82-shomyslitsy/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-82-shomyslitsy/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-82-shomyslitsy/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-82-shomyslitsy/03.webp', width: 1600, height: 900},
	],
	'service-building-mogilev': [
		{src: '/images/projects/service-building-mogilev/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/service-building-mogilev/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/service-building-mogilev/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/service-building-mogilev/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/service-building-mogilev/04.webp', width: 1600, height: 1200},
	],
	'grain-complex-penchitsy': [
		{src: '/images/projects/grain-complex-penchitsy/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/grain-complex-penchitsy/01.webp', width: 2000, height: 1125},
		{src: '/images/projects/grain-complex-penchitsy/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/grain-complex-penchitsy/03.webp', width: 1800, height: 1012},
		{src: '/images/projects/grain-complex-penchitsy/04.webp', width: 1600, height: 1200},
	],
	'azs-32-slonim': [
		{src: '/images/projects/azs-32-slonim/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-32-slonim/01.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-32-slonim/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-32-slonim/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-32-slonim/04.webp', width: 1600, height: 1200},
	],
	'mazs-5-lida': [
		{src: '/images/projects/mazs-5-lida/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/mazs-5-lida/01.webp', width: 1600, height: 900},
		{src: '/images/projects/mazs-5-lida/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/mazs-5-lida/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/mazs-5-lida/04.webp', width: 1200, height: 1600},
	],
	'press-foundation': [
		{src: '/images/projects/press-foundation/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/press-foundation/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/press-foundation/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/press-foundation/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/press-foundation/04.webp', width: 1600, height: 1200},
	],
	'azs-79-vishnevka': [
		{src: '/images/projects/azs-79-vishnevka/cover.webp', width: 2000, height: 900},
		{src: '/images/projects/azs-79-vishnevka/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-79-vishnevka/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-79-vishnevka/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-79-vishnevka/04.webp', width: 1200, height: 1600},
	],
	'azs-8-zhodino': [
		{src: '/images/projects/azs-8-zhodino/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-8-zhodino/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-8-zhodino/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-8-zhodino/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-8-zhodino/04.webp', width: 1600, height: 1200},
	],
	'dormitory-pleshchenitsy': [
		{src: '/images/projects/dormitory-pleshchenitsy/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/dormitory-pleshchenitsy/01.webp', width: 1200, height: 1600},
		{src: '/images/projects/dormitory-pleshchenitsy/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/dormitory-pleshchenitsy/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/dormitory-pleshchenitsy/04.webp', width: 1600, height: 1200},
	],
	'ev-grodno-folyush': [
		{src: '/images/projects/ev-grodno-folyush/cover.webp', width: 1200, height: 800},
		{src: '/images/projects/ev-grodno-folyush/01.webp', width: 1200, height: 1600},
		{src: '/images/projects/ev-grodno-folyush/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/ev-grodno-folyush/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/ev-grodno-folyush/04.webp', width: 1200, height: 1600},
	],
	'ev-volkovysk-pankova': [
		{src: '/images/projects/ev-volkovysk-pankova/cover.webp', width: 960, height: 1344},
		{src: '/images/projects/ev-volkovysk-pankova/01.webp', width: 1800, height: 785},
		{src: '/images/projects/ev-volkovysk-pankova/02.webp', width: 1800, height: 785},
		{src: '/images/projects/ev-volkovysk-pankova/03.webp', width: 1200, height: 1600},
	],
	'azs-11-brest': [
		{src: '/images/projects/azs-11-brest/cover.webp', width: 2000, height: 900},
		{src: '/images/projects/azs-11-brest/01.webp', width: 2000, height: 900},
		{src: '/images/projects/azs-11-brest/02.webp', width: 2000, height: 900},
		{src: '/images/projects/azs-11-brest/03.webp', width: 2000, height: 900},
	],
	'azs-3-minsk': [
		{src: '/images/projects/azs-3-minsk/cover.webp', width: 900, height: 495},
		{src: '/images/projects/azs-3-minsk/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-3-minsk/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-3-minsk/03.webp', width: 1600, height: 1200},
	],
	'bellakt-milk-tanks': [
		{src: '/images/projects/bellakt-milk-tanks/cover.webp', width: 1280, height: 720},
		{src: '/images/projects/bellakt-milk-tanks/01.webp', width: 1280, height: 720},
		{src: '/images/projects/bellakt-milk-tanks/02.webp', width: 960, height: 1280},
		{src: '/images/projects/bellakt-milk-tanks/03.webp', width: 1280, height: 720},
		{src: '/images/projects/bellakt-milk-tanks/04.webp', width: 720, height: 1280},
	],
	'azs-14-bolshaya-kaplica': [
		{src: '/images/projects/azs-14-bolshaya-kaplica/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-14-bolshaya-kaplica/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-14-bolshaya-kaplica/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-14-bolshaya-kaplica/03.webp', width: 1600, height: 1200},
	],
	'azs-62-borovlyany': [
		{src: '/images/projects/azs-62-borovlyany/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-62-borovlyany/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-62-borovlyany/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-62-borovlyany/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-62-borovlyany/04.webp', width: 1200, height: 1600},
	],
	'azs-chizhovka': [
		{src: '/images/projects/azs-chizhovka/cover.webp', width: 1600, height: 1056},
		{src: '/images/projects/azs-chizhovka/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-chizhovka/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-chizhovka/03.webp', width: 1200, height: 1600},
	],
	'azs-7-skidel': [
		{src: '/images/projects/azs-7-skidel/cover.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-7-skidel/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-7-skidel/02.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-7-skidel/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-7-skidel/04.webp', width: 1200, height: 1600},
	],
	'azs-27-ivacevichi': [
		{src: '/images/projects/azs-27-ivacevichi/cover.webp', width: 1504, height: 783},
		{src: '/images/projects/azs-27-ivacevichi/01.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-27-ivacevichi/02.webp', width: 1197, height: 1600},
		{src: '/images/projects/azs-27-ivacevichi/03.webp', width: 1600, height: 1200},
		{src: '/images/projects/azs-27-ivacevichi/04.webp', width: 1600, height: 1200},
	],
	'azs-31-zelva': [
		{src: '/images/projects/azs-31-zelva/cover.webp', width: 1280, height: 720},
		{src: '/images/projects/azs-31-zelva/01.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-31-zelva/02.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-31-zelva/03.webp', width: 1200, height: 1600},
		{src: '/images/projects/azs-31-zelva/04.webp', width: 1200, height: 1600},
	],
	'admin-building-volkovysk': [
		{src: '/images/projects/admin-building-volkovysk/cover.webp', width: 1280, height: 960},
		{src: '/images/projects/admin-building-volkovysk/01.webp', width: 1280, height: 960},
		{src: '/images/projects/admin-building-volkovysk/02.webp', width: 1280, height: 960},
		{src: '/images/projects/admin-building-volkovysk/03.webp', width: 1280, height: 960},
		{src: '/images/projects/admin-building-volkovysk/04.webp', width: 1280, height: 960},
	],
};

/** Hero and editorial plates used by sections (not tied to one project page). */
export const editorialImages: Record<string, MediaImage> = {
	hero: {src: '/images/editorial/hero.webp', width: 2000, height: 900},
	'hero-b': {src: '/images/editorial/hero-b.webp', width: 2000, height: 900},
	'hero-c': {src: '/images/editorial/hero-c.webp', width: 1600, height: 1056},
	'about-base': {src: '/images/editorial/about-base.webp', width: 1600, height: 1200},
	'about-fleet': {src: '/images/editorial/about-fleet.webp', width: 1600, height: 1200},
	quality: {src: '/images/editorial/quality.webp', width: 1600, height: 1200},
	careers: {src: '/images/editorial/careers.webp', width: 900, height: 1600},
	geography: {src: '/images/editorial/geography.webp', width: 1600, height: 1200},
	contacts: {src: '/images/editorial/contacts.webp', width: 1600, height: 1200},
};

export function projectCover(slug: string): MediaImage | undefined {
	return projectGalleries[slug]?.[0];
}

export function projectGallery(slug: string): readonly MediaImage[] {
	return projectGalleries[slug] ?? [];
}

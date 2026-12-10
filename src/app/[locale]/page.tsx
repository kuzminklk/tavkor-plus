import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import Hero from '@/components/sections/home/Hero';
import Intro from '@/components/sections/home/Intro';
import FeaturedProjects from '@/components/sections/home/FeaturedProjects';
import ServicesIndex from '@/components/sections/home/ServicesIndex';
import Process from '@/components/sections/home/Process';
import Quality from '@/components/sections/home/Quality';
import Geography from '@/components/sections/home/Geography';
import CareersTeaser from '@/components/sections/home/CareersTeaser';
import ContactBand from '@/components/sections/home/ContactBand';

type HomePageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: HomePageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const [t, meta] = await Promise.all([
		getTranslations({locale, namespace: 'home'}),
		getTranslations({locale, namespace: 'meta'}),
	]);

	const title = t('meta.title');

	return {
		...pageMetadata({
			locale,
			path: '',
			title,
			description: t('meta.description'),
			imageAlt: meta('ogAlt'),
		}),
		// The home title already carries the brand, so the layout's title
		// template must not append the site name a second time.
		title: {absolute: title},
	};
}

/**
 * Home — the catalogue's own cover: hero plate, company statement with the
 * four-fact register, the selected objects, the six services as a contents
 * page, the process in the single dark room, the quality register, the
 * geography plate and city roll, the team figures and the closing contact band.
 */
export default async function HomePage({params}: HomePageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	return (
		<>
			<Hero locale={locale} />
			<Intro locale={locale} />
			<FeaturedProjects locale={locale} />
			<ServicesIndex locale={locale} />
			<Process locale={locale} />
			<Quality locale={locale} />
			<Geography locale={locale} />
			<CareersTeaser locale={locale} />
			<ContactBand locale={locale} />
		</>
	);
}

import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import ServicesIndex from '@/components/sections/services/ServicesIndex';

type ServicesPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: ServicesPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'services'});
	const meta = await getTranslations({locale, namespace: 'meta'});

	return pageMetadata({
		locale,
		path: '/services',
		title: t('meta.title'),
		description: t('meta.description'),
		imageAlt: meta('ogAlt'),
	});
}

/**
 * Services hub — the six directions as an editorial index. The shared PageHero
 * states the full-cycle offer; `ServicesIndex` renders the numbered register
 * rows with one representative built object each.
 */
export default async function ServicesPage({params}: ServicesPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'services'});

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				index="01—06"
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={t('hero.aside')}
			/>
			<ServicesIndex />
		</>
	);
}

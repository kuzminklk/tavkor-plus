import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import {getService, serviceSlugs, services} from '@/content/services';
import PageHero from '@/components/ui/PageHero';
import ArrowLink from '@/components/ui/ArrowLink';
import ServiceStatement from '@/components/sections/services/ServiceStatement';
import ServiceScope from '@/components/sections/services/ServiceScope';
import ServiceObjects from '@/components/sections/services/ServiceObjects';
import ServiceNext from '@/components/sections/services/ServiceNext';
import ServicesCta from '@/components/sections/services/ServicesCta';

type ServicePageProps = {
	params: Promise<{locale: string; slug: string}>;
};

type ServiceCopy = {
	title: string;
	summary: string;
};

export function generateStaticParams() {
	return routing.locales.flatMap((locale) => serviceSlugs.map((slug) => ({locale, slug})));
}

export async function generateMetadata({params}: ServicePageProps): Promise<Metadata> {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) return {};

	const service = getService(slug);
	if (!service) return {};

	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'services'});
	const meta = await getTranslations({locale, namespace: 'meta'});

	return pageMetadata({
		locale,
		path: `/services/${service.slug}`,
		title: t(`items.${service.slug}.title`),
		description: t(`items.${service.slug}.summary`),
		imageAlt: meta('ogAlt'),
	});
}

/**
 * One direction of the six. Statically generated from `serviceSlugs`; an
 * unknown slug reaches the localized 404. The shared PageHero opens the page,
 * then the statement (tagline + description + representative object), the scope
 * register, the related built objects, the next direction and the contact band.
 */
export default async function ServicePage({params}: ServicePageProps) {
	const {locale: requested, slug} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();

	const locale = requested as Locale;
	setRequestLocale(locale);

	const service = getService(slug);
	if (!service) notFound();

	const position = services.findIndex((entry) => entry.slug === service.slug);
	const next = services[(position + 1) % services.length] ?? services[0];
	if (!next) notFound();

	const t = await getTranslations({locale, namespace: 'services'});
	const copy = t.raw(`items.${service.slug}`) as ServiceCopy;

	return (
		<>
			<PageHero
				kicker={t('detail.kicker')}
				index={service.no}
				title={copy.title}
				lead={copy.summary}
			>
				<ArrowLink href="/services">{t('detail.backToServices')}</ArrowLink>
			</PageHero>
			<ServiceStatement service={service} />
			<ServiceScope service={service} />
			<ServiceObjects service={service} />
			<ServiceNext next={next} />
			<ServicesCta />
		</>
	);
}

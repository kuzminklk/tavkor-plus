import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import CareersStats from '@/components/sections/careers/CareersStats';
import CareersPrinciples from '@/components/sections/careers/CareersPrinciples';
import CareersBenefits from '@/components/sections/careers/CareersBenefits';
import CareersOpenings from '@/components/sections/careers/CareersOpenings';
import CareersApply from '@/components/sections/careers/CareersApply';

type CareersPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: CareersPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'careers.meta'});

	return pageMetadata({
		locale,
		path: '/careers',
		title: t('title'),
		description: t('description'),
	});
}

/**
 * Careers — the team numbers in the dark room, principles and benefits as
 * typographic registers, the eleven open roles with published salary floors,
 * and the HR apply block. Every application route is `tel:` or `mailto:`.
 */
export default async function CareersPage({params}: CareersPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'careers'});

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={<span className="label">{t('hero.aside')}</span>}
			/>
			<CareersStats locale={locale} />
			<CareersPrinciples locale={locale} />
			<CareersBenefits locale={locale} />
			<CareersOpenings locale={locale} />
			<CareersApply locale={locale} />
		</>
	);
}

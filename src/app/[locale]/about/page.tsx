import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import AboutStory from '@/components/sections/about/AboutStory';
import AboutTimeline from '@/components/sections/about/AboutTimeline';
import AboutBase from '@/components/sections/about/AboutBase';
import AboutQuality from '@/components/sections/about/AboutQuality';
import AboutClients from '@/components/sections/about/AboutClients';
import CompanyCta from '@/components/sections/about/CompanyCta';

type AboutPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: AboutPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'about.meta'});

	return pageMetadata({
		locale,
		path: '/about',
		title: t('title'),
		description: t('description'),
	});
}

/**
 * About — the company as an institution: story and company-fact register,
 * chronology, the production-base dark room, the quality system, the clients
 * register and one closing CTA.
 */
export default async function AboutPage({params}: AboutPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'about'});

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={<span className="label">{t('hero.aside')}</span>}
			/>
			<AboutStory locale={locale} />
			<AboutTimeline locale={locale} />
			<AboutBase locale={locale} />
			<AboutQuality locale={locale} />
			<AboutClients locale={locale} />
			<CompanyCta
				kicker={t('cta.kicker')}
				title={t('cta.title')}
				text={t('cta.text')}
				action={t('cta.action')}
				href="/contacts"
			/>
		</>
	);
}

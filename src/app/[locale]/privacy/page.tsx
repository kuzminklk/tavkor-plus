import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import styles from './page.module.css';

type PrivacyPageProps = {
	params: Promise<{locale: string}>;
};

type PrivacySection = {
	title: string;
	paragraphs: string[];
};

export async function generateMetadata({params}: PrivacyPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'privacy.meta'});

	return pageMetadata({
		locale,
		path: '/privacy',
		title: t('title'),
		description: t('description'),
	});
}

/**
 * Privacy — a static legal page: four articles of plain semantic prose and the
 * update date. The site stores no data, sets no cookies and runs no analytics,
 * so the policy only has to describe links and direct contact channels.
 */
export default async function PrivacyPage({params}: PrivacyPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'privacy'});
	const sections = t.raw('sections') as PrivacySection[];

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={<span className="label">{t('updated')}</span>}
			/>
			<section className="section section--tight">
				<div className="container">
					<article className={`prose ${styles.layout}`}>
						{sections.map((section) => (
							<section key={section.title} className={styles.section}>
								<h2 className={styles.title}>{section.title}</h2>
								{section.paragraphs.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</section>
						))}
					</article>
				</div>
			</section>
		</>
	);
}

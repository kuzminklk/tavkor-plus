import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './AboutStory.module.css';

export type AboutStoryProps = {
	locale: Locale;
};

/**
 * Company story — the editorial lead paragraph, the prose and, on the right, a
 * register of the company's language-independent facts (UNP, registration,
 * location, direct channels) that turns the story into a company passport.
 */
export default async function AboutStory({locale}: AboutStoryProps) {
	const t = await getTranslations({locale, namespace: 'about'});
	const common = await getTranslations({locale, namespace: 'common'});

	const paragraphs = t.raw('story.paragraphs') as string[];
	const [lead, ...rest] = paragraphs;

	const city = locale === 'be' ? site.cityBe : locale === 'en' ? site.cityEn : site.cityRu;
	const region =
		locale === 'be' ? site.regionBe : locale === 'en' ? site.regionEn : site.regionRu;

	const facts = [
		{label: common('labels.unp'), value: site.unp, href: undefined},
		{label: common('labels.registered'), value: site.registered, href: undefined},
		{label: common('labels.location'), value: `${city} · ${region}`, href: undefined},
		{label: common('labels.phone'), value: site.phoneDisplay, href: site.phoneHref},
		{label: common('labels.email'), value: site.email, href: site.emailHref},
	];

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading kicker={t('story.kicker')} title={t('story.title')} />
				<div className={styles.layout}>
					<div className={styles.story}>
						<p className={`lead ${styles.lead}`}>{lead}</p>
						<div className={`prose ${styles.prose}`}>
							{rest.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</div>

					<dl className={styles.register}>
						{facts.map((fact) => (
							<div key={fact.label} className={styles.row}>
								<dt className="label">{fact.label}</dt>
								<dd className={styles.value}>
									{fact.href ? (
										<a className={styles.valueLink} href={fact.href}>
											{fact.value}
										</a>
									) : (
										fact.value
									)}
								</dd>
							</div>
						))}
					</dl>
				</div>
			</div>
		</section>
	);
}

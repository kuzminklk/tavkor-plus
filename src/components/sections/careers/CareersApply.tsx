import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {people} from '@/content/company';
import {site} from '@/lib/site';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './CareersApply.module.css';

export type CareersApplyProps = {
	locale: Locale;
};

/** Public name of a person in the current locale, falling back to the official form. */
function personName(
	person: {name: string; nameBe?: string; nameEn?: string},
	locale: Locale,
): string {
	if (locale === 'be' && person.nameBe) return person.nameBe;
	if (locale === 'en' && person.nameEn) return person.nameEn;
	return person.name;
}

/**
 * Apply — the careers page's closing register: the HR department's published
 * person, phone and mailbox. The site never collects CVs; applications leave
 * through `tel:` and `mailto:` only.
 */
export default async function CareersApply({locale}: CareersApplyProps) {
	const t = await getTranslations({locale, namespace: 'careers.apply'});
	const hr = people.find((person) => person.key === 'hr');
	if (!hr) return null;

	const name = personName(hr, locale);

	return (
		<section id="apply" className={`section section--tight ${styles.root}`}>
			<div className="container">
				<SectionHeading kicker={t('kicker')} title={t('title')} lead={t('text')} />
				<div className={styles.layout}>
					<div className={styles.hr}>
						<p className="label">{t('hrLabel')}</p>
						{name ? <p className={styles.hrName}>{name}</p> : null}
						<a className={styles.phone} href={hr.phoneHref}>
							{hr.phoneDisplay}
						</a>
						<p className={styles.hrNote}>{t('hrNote')}</p>
					</div>
					<div className={styles.actions}>
						<a className="btn btn--primary" href={hr.phoneHref}>
							{t('call')}
						</a>
						<a className="btn btn--outline" href={site.emailHref}>
							{t('email')}
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}

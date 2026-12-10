import {getFormatter, getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {vacancies} from '@/content/company';
import {site} from '@/lib/site';
import ArrowLink from '@/components/ui/ArrowLink';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './CareersOpenings.module.css';

export type CareersOpeningsProps = {
	locale: Locale;
};

type Opening = {
	key: string;
	title: string;
	salary: string;
	applyHref: string;
};

/**
 * Open vacancies — a typographic list, not a job-board card grid. Each row is
 * one role with its published salary floor (localised with next-intl's own
 * number formatter, so `3000` becomes «3 000» in Russian and «3,000» in
 * English) and an application link to the company's own mailbox.
 */
export default async function CareersOpenings({locale}: CareersOpeningsProps) {
	const t = await getTranslations({locale, namespace: 'careers.openings'});
	const format = await getFormatter({locale});

	const openings: Opening[] = vacancies.map((vacancy) => {
		const title = t(`items.${vacancy.key}`);
		return {
			key: vacancy.key,
			title,
			salary: t('salaryFrom', {amount: format.number(vacancy.salaryFrom)}),
			applyHref: `${site.emailHref}?subject=${encodeURIComponent(title)}`,
		};
	});

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading
					title={t('title')}
					aside={<p className={styles.note}>{t('note')}</p>}
				/>
				<Reveal>
					<ol className={styles.list}>
						{openings.map((opening, index) => (
							<li key={opening.key} className={styles.row}>
								<span className={`index ${styles.rowIndex}`}>
									{(index + 1).toString().padStart(2, '0')}
								</span>
								<span className={styles.title}>{opening.title}</span>
								<div className={styles.meta}>
									<span className={styles.salary}>{opening.salary}</span>
									<ArrowLink
										className={styles.apply}
										href={opening.applyHref}
										external
									>
										{t('apply')}
									</ArrowLink>
								</div>
							</li>
						))}
					</ol>
				</Reveal>
			</div>
		</section>
	);
}

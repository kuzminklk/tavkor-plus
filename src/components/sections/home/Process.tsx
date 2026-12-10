import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './Process.module.css';

export type ProcessProps = {
	locale: Locale;
};

type ProcessStep = {
	title: string;
	text: string;
};

/**
 * «Процесс» — the page's single dark exhibition room. Five stages of a project
 * as a numbered sequence: catalogue number, display-serif stage title and the
 * prose, separated by hairlines, with the surface tokens remapped by
 * `.dark-room` so every primitive stays the same as on paper.
 */
export default async function Process({locale}: ProcessProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});

	const steps = t.raw('process.steps') as ProcessStep[];

	return (
		<section className={`section dark-room ${styles.process}`} id="process">
			<div className="container">
				<SectionHeading
					kicker={t('process.kicker')}
					title={t('process.title')}
					lead={t('process.lead')}
				/>

				<ol className={styles.steps}>
					{steps.map((step, index) => (
						<li key={step.title} className={styles.step}>
							<span className={`index ${styles.number}`}>
								{String(index + 1).padStart(2, '0')}
							</span>
							<h3 className={styles.title}>{step.title}</h3>
							<p className={styles.text}>{step.text}</p>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

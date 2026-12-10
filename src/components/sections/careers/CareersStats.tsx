import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import Stat from '@/components/ui/Stat';
import styles from './CareersStats.module.css';

export type CareersStatsProps = {
	locale: Locale;
};

type CareersStat = {
	value: string;
	label: string;
};

/**
 * The careers numbers — tenure, retention and the average salary — as the
 * page's one dark "exhibition room". Values and labels come from the catalogue;
 * the band itself carries no heading, like a plate of statistics in an annual
 * report.
 */
export default async function CareersStats({locale}: CareersStatsProps) {
	const t = await getTranslations({locale, namespace: 'careers'});
	const stats = t.raw('stats') as CareersStat[];

	return (
		<section className="dark-room section section--tight">
			<div className="container">
				<div className={styles.grid}>
					{stats.map((stat, index) => (
						<Reveal key={stat.label} delay={index * 80} className={styles.cell}>
							<Stat
								index={(index + 1).toString().padStart(2, '0')}
								value={stat.value}
								label={stat.label}
							/>
						</Reveal>
					))}
				</div>
			</div>
		</section>
	);
}

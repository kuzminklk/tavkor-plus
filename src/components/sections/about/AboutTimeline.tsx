import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './AboutTimeline.module.css';

export type AboutTimelineProps = {
	locale: Locale;
};

type TimelineItem = {
	year: string;
	title: string;
	text: string;
};

/**
 * Company chronology as a year register: years in the display serif on the left
 * rail, one entry per hairline row, catalogue indices in the accent marker
 * colour. Facts (the years) and prose (the entries) come from the catalogue.
 */
export default async function AboutTimeline({locale}: AboutTimelineProps) {
	const t = await getTranslations({locale, namespace: 'about'});
	const items = t.raw('timeline.items') as TimelineItem[];

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading kicker={t('timeline.kicker')} title={t('timeline.title')} />
				<Reveal>
					<ol className={styles.list}>
						{items.map((item, index) => (
							<li key={item.year} className={styles.row}>
								<div className={styles.rail}>
									<span className="index">
										{(index + 1).toString().padStart(2, '0')}
									</span>
									<span className={styles.year}>{item.year}</span>
								</div>
								<div className={styles.body}>
									<h3 className={styles.title}>{item.title}</h3>
									<p className={styles.text}>{item.text}</p>
								</div>
							</li>
						))}
					</ol>
				</Reveal>
			</div>
		</section>
	);
}

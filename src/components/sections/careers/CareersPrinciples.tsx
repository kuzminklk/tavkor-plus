import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './CareersPrinciples.module.css';

export type CareersPrinciplesProps = {
	locale: Locale;
};

type Principle = {
	title: string;
	text: string;
};

/**
 * Team principles — three entries as a typographic register: accent index,
 * display-serif heading in its own column, prose in the next one.
 */
export default async function CareersPrinciples({locale}: CareersPrinciplesProps) {
	const t = await getTranslations({locale, namespace: 'careers'});
	const items = t.raw('principles.items') as Principle[];

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading kicker={t('principles.kicker')} title={t('principles.title')} />
				<Reveal>
					<ol className={styles.list}>
						{items.map((item, index) => (
							<li key={item.title} className={styles.row}>
								<span className="index">
									{(index + 1).toString().padStart(2, '0')}
								</span>
								<h3 className={styles.title}>{item.title}</h3>
								<p className={styles.text}>{item.text}</p>
							</li>
						))}
					</ol>
				</Reveal>
			</div>
		</section>
	);
}

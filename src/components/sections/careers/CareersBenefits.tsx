import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './CareersBenefits.module.css';

export type CareersBenefitsProps = {
	locale: Locale;
};

/**
 * Benefits — four short promises as a typographic list: accent index plus a
 * display-serif line, two columns on wide screens, no icons, no cards.
 */
export default async function CareersBenefits({locale}: CareersBenefitsProps) {
	const t = await getTranslations({locale, namespace: 'careers'});
	const items = t.raw('benefits.items') as string[];

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading kicker={t('benefits.kicker')} title={t('benefits.title')} />
				<Reveal>
					<ul className={styles.list}>
						{items.map((item, index) => (
							<li key={item} className={styles.item}>
								<span className="index">
									{(index + 1).toString().padStart(2, '0')}
								</span>
								<span className={styles.text}>{item}</span>
							</li>
						))}
					</ul>
				</Reveal>
			</div>
		</section>
	);
}

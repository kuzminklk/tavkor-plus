import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import SectionHeading from '@/components/ui/SectionHeading';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './Quality.module.css';

export type QualityProps = {
	locale: Locale;
};

type QualityItem = {
	title: string;
	text: string;
};

/**
 * «Компетенции, которые можно проверить» — the quality and documents register.
 * Four entries staggered across the paper, each with its accent catalogue
 * number, a display-serif claim and the working-document line. Purely
 * typographic: the page needs a quiet spread between the dark room and the
 * geography plate.
 */
export default async function Quality({locale}: QualityProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});

	const items = t.raw('quality.items') as QualityItem[];

	return (
		<section className="section" id="quality">
			<div className="container">
				<SectionHeading
					kicker={t('quality.kicker')}
					title={t('quality.title')}
					lead={t('quality.lead')}
					aside={<ArrowLink href="/documents">{t('quality.cta')}</ArrowLink>}
				/>

				<ol className={styles.register}>
					{items.map((item, index) => {
						const placement = styles[`item${index + 1}`];

						return (
							<li
								key={item.title}
								className={[styles.item, placement].filter(Boolean).join(' ')}
							>
								<span className="index">{String(index + 1).padStart(2, '0')}</span>
								<h3 className={styles.title}>{item.title}</h3>
								<p className={styles.text}>{item.text}</p>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
}

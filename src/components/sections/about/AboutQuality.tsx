import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import ArrowLink from '@/components/ui/ArrowLink';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './AboutQuality.module.css';

export type AboutQualityProps = {
	locale: Locale;
};

type QualityItem = {
	title: string;
	text: string;
};

/**
 * Quality system — prose and a four-row certificate register, closing with the
 * link to the document register. "Documents instead of promises": the same
 * hairline rows as the documents page.
 */
export default async function AboutQuality({locale}: AboutQualityProps) {
	const t = await getTranslations({locale, namespace: 'about'});
	const paragraphs = t.raw('quality.paragraphs') as string[];
	const items = t.raw('quality.items') as QualityItem[];

	return (
		<section className="section section--tight">
			<div className="container">
				<SectionHeading kicker={t('quality.kicker')} title={t('quality.title')} />
				<div className={styles.layout}>
					<div className={`prose ${styles.prose}`}>
						{paragraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
					<Reveal className={styles.itemsWrap}>
						<ul className={styles.items}>
							{items.map((item, index) => (
								<li key={item.title} className={styles.item}>
									<span className="index">
										{(index + 1).toString().padStart(2, '0')}
									</span>
									<div className={styles.itemBody}>
										<h3 className={styles.itemTitle}>{item.title}</h3>
										<p className={styles.itemText}>{item.text}</p>
									</div>
								</li>
							))}
						</ul>
						<div className={styles.footer}>
							<ArrowLink href="/documents">{t('quality.cta')}</ArrowLink>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

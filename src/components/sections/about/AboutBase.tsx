import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './AboutBase.module.css';

export type AboutBaseProps = {
	locale: Locale;
};

type BaseItem = {
	title: string;
	text: string;
};

/**
 * Production base — the page's one dark "exhibition room". Prose on the left,
 * the four capabilities (fleet, PVC production, laboratory, welding) as a
 * numbered typographic register on the right.
 */
export default async function AboutBase({locale}: AboutBaseProps) {
	const t = await getTranslations({locale, namespace: 'about'});
	const paragraphs = t.raw('base.paragraphs') as string[];
	const items = t.raw('base.items') as BaseItem[];

	return (
		<section className="dark-room section">
			<div className="container">
				<SectionHeading kicker={t('base.kicker')} title={t('base.title')} />
				<div className={styles.layout}>
					<div className={`prose ${styles.prose}`}>
						{paragraphs.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>
					<Reveal className={styles.itemsWrap}>
						<ol className={styles.items}>
							{items.map((item, index) => (
								<li key={item.title} className={styles.item}>
									<span className="index">
										{(index + 1).toString().padStart(2, '0')}
									</span>
									<h3 className={styles.itemTitle}>{item.title}</h3>
									<p className={styles.itemText}>{item.text}</p>
								</li>
							))}
						</ol>
					</Reveal>
				</div>
			</div>
		</section>
	);
}

import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import SectionHeading from '@/components/ui/SectionHeading';
import Stat from '@/components/ui/Stat';
import styles from './Intro.module.css';

export type IntroProps = {
	locale: Locale;
};

type IntroStat = {
	value: string;
	label: string;
	note?: string;
};

/**
 * Company statement — the oversized claim that closes the hero, then the
 * editorial prose column on the left and a two-by-two register of the company's
 * four catalogue facts on the right. No photography: the page breathes here.
 */
export default async function Intro({locale}: IntroProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});

	const paragraphs = t.raw('intro.paragraphs') as string[];
	const stats = t.raw('intro.stats') as IntroStat[];
	const [lead, ...rest] = paragraphs;

	return (
		<section className="section" id="intro">
			<div className="container">
				<SectionHeading kicker={t('intro.kicker')} title={t('intro.title')} size="large" />

				<div className={styles.layout}>
					<div className={styles.story}>
						<p className={`lead ${styles.lead}`}>{lead}</p>
						<div className={`prose ${styles.prose}`}>
							{rest.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</div>

					<div className={styles.stats}>
						{stats.map((stat, index) => (
							<Stat
								key={stat.label}
								index={String(index + 1).padStart(2, '0')}
								value={stat.value}
								label={stat.label}
								note={stat.note}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

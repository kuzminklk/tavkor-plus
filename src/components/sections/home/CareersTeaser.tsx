import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {editorialImages} from '@/content/media';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import Plate from '@/components/ui/Plate';
import Stat from '@/components/ui/Stat';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './CareersTeaser.module.css';

export type CareersTeaserProps = {
	locale: Locale;
};

type CareersStat = {
	value: string;
	label: string;
};

/**
 * «Команда» — the human beat of the catalogue. A tall documentary plate of the
 * crew on a foundation pour stands beside the three published team figures;
 * the photograph is decorative editorial material, the facts live in the
 * catalogue stats.
 */
export default async function CareersTeaser({locale}: CareersTeaserProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});

	const stats = t.raw('careers.stats') as CareersStat[];

	return (
		<section className="section" id="careers">
			<div className="container">
				<SectionHeading
					kicker={t('careers.kicker')}
					title={t('careers.title')}
					lead={t('careers.lead')}
					aside={<ArrowLink href="/careers">{t('careers.cta')}</ArrowLink>}
				/>

				<div className={styles.layout}>
					<Reveal className={styles.plateCol}>
						<Plate
							image={editorialImages.careers}
							alt=""
							ratio="4 / 5"
							position="center 42%"
							sizes="(min-width: 64em) 30vw, 100vw"
						/>
					</Reveal>

					<ol className={styles.stats}>
						{stats.map((stat, index) => (
							<li key={stat.label} className={styles.stat}>
								<Stat
									index={String(index + 1).padStart(2, '0')}
									value={stat.value}
									label={stat.label}
								/>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
}

import {getTranslations, setRequestLocale} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {editorialImages} from '@/content/media';
import SectionHeading from '@/components/ui/SectionHeading';
import Plate from '@/components/ui/Plate';
import ArrowLink from '@/components/ui/ArrowLink';
import styles from './Geography.module.css';

export type GeographyProps = {
	locale: Locale;
};

/**
 * «География» — the wide caption of the page: the heading, a full-bleed
 * documentary plate cropped to a cinema strip, then the ten cities as a
 * catalogue roll with mono indices. The photograph carries no type, so it is a
 * decorative plate (`alt=""`); the reading happens on paper.
 */
export default async function Geography({locale}: GeographyProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});
	const common = await getTranslations({locale, namespace: 'common'});

	const cities = t.raw('geography.cities') as string[];

	return (
		<section className={`section ${styles.section}`} id="geography">
			<div className="container">
				<SectionHeading
					kicker={t('geography.kicker')}
					title={t('geography.title')}
					lead={t('geography.lead')}
				/>
			</div>

			<Plate
				className={`bleed ${styles.band}`}
				image={editorialImages.geography}
				alt=""
				framed={false}
				crosshairs={false}
				ratio="21 / 9"
				position="center 48%"
				sizes="100vw"
			/>

			<div className="container">
				<ul className={styles.cities}>
					{cities.map((city, index) => (
						<li key={city} className={styles.city}>
							<span className={styles.cityIndex} aria-hidden="true">
								{String(index + 1).padStart(2, '0')}
							</span>
							<span className={styles.cityName}>{city}</span>
						</li>
					))}
				</ul>

				<div className={styles.foot}>
					<p className={styles.note}>{t('geography.note')}</p>
					<ArrowLink href="/projects">{common('actions.allProjects')}</ArrowLink>
				</div>
			</div>
		</section>
	);
}

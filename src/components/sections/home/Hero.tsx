import {getTranslations, setRequestLocale} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import type {Locale} from '@/i18n/routing';
import {editorialImages} from '@/content/media';
import Mark from '@/components/brand/Mark';
import Wordmark from '@/components/brand/Wordmark';
import {smallVariantSrc} from '@/components/ui/Plate';
import styles from './Hero.module.css';

export type HeroProps = {
	locale: Locale;
};

type HeroMetaItem = {
	value: string;
	label: string;
};

const ArrowDownIcon = () => (
	<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
		<path
			d="M12 4v16M5 13l7 7 7-7"
			stroke="currentColor"
			strokeWidth="1.25"
			vectorEffect="non-scaling-stroke"
		/>
	</svg>
);

/**
 * Home hero — the museum plate of the catalogue. A full-bleed documentary
 * photograph of a reconstructed filling station carries the monumental
 * «ТАВКОР / Плюс» wordmark under one flat ink scrim, bracketed by an exhibition
 * label above (eyebrow and the three catalogue facts) and the caption band
 * below (claim, lead and the two calls to action).
 *
 * The photograph is a backdrop, so it is decorative (`alt=""`); the page's `h1`
 * is the wordmark plus a visually hidden brand-and-claim line, which gives the
 * document a meaningful accessible name.
 */
export default async function Hero({locale}: HeroProps) {
	setRequestLocale(locale);
	const t = await getTranslations({locale, namespace: 'home'});
	const common = await getTranslations({locale, namespace: 'common'});

	const media = editorialImages.hero;
	const small = smallVariantSrc(media.src);
	const meta = t.raw('hero.meta') as HeroMetaItem[];
	const brand = common('brand.full');

	return (
		<section className={styles.hero} aria-labelledby="home-title">
			<div className={`container ${styles.label}`}>
				<div className={styles.labelBrand}>
					<Mark className={styles.labelMark} size={20} />
					<p className="kicker">{t('hero.eyebrow')}</p>
				</div>
				<dl className={styles.meta}>
					{meta.map((item) => (
						<div key={item.label} className={styles.metaItem}>
							<dt className={styles.metaLabel}>{item.label}</dt>
							<dd className={styles.metaValue}>{item.value}</dd>
						</div>
					))}
				</dl>
			</div>

			<div className={`media-backdrop on-dark ${styles.plate}`}>
				{/* Photography is pre-optimized local WebP; next/image would re-encode it. */}
				{/* eslint-disable-next-line @next/next/no-img-element */}
				<img
					className="media-backdrop__img"
					src={media.src}
					srcSet={`${media.src} ${media.width}w, ${small} 900w`}
					sizes="100vw"
					width={media.width}
					height={media.height}
					alt=""
					loading="eager"
					decoding="sync"
					fetchPriority="high"
				/>
				<span className="media-backdrop__scrim" aria-hidden="true" />

				<div className={`container media-backdrop__content ${styles.plateInner}`}>
					<div className={styles.plateFoot}>
						<h1 className={styles.h1} id="home-title">
							<Wordmark
								as="span"
								size="hero"
								main={t('hero.wordmark')}
								suffix={t('hero.suffix')}
								decorative
							/>
							<span className="sr-only">
								{brand}. {t('hero.tagline')}
							</span>
						</h1>

						<div className={styles.plateAside}>
							<a className={`btn btn--circle ${styles.seal}`} href="#featured">
								{common('labels.catalogue')}
							</a>
							<a className={styles.scrollCue} href="#intro">
								<span>{t('hero.scroll')}</span>
								<ArrowDownIcon />
							</a>
						</div>
					</div>
				</div>
			</div>

			<div className={`container ${styles.caption}`}>
				<p className={styles.tagline}>{t('hero.tagline')}</p>
				<div className={styles.captionBody}>
					<p className={`lead ${styles.lead}`}>{t('hero.lead')}</p>
					<div className={styles.actions}>
						<Link className="btn btn--primary" href="/projects">
							{t('hero.primaryCta')}
						</Link>
						<Link className="btn btn--outline" href="/contacts">
							{t('hero.secondaryCta')}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}

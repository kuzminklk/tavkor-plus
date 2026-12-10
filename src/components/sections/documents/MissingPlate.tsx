import {Link} from '@/i18n/navigation';
import ArrowLink from '@/components/ui/ArrowLink';
import Crosshair from '@/components/brand/Crosshair';
import styles from './MissingPlate.module.css';

export type MissingPlateProps = {
	/** Mono eyebrow, e.g. "404". */
	kicker: string;
	/** The page's single h1. */
	title: string;
	/** One sentence explaining the missing route. */
	text: string;
	/** Label of the primary action back to the home page. */
	homeLabel: string;
	/** Label of the quiet link to the catalogue. */
	catalogLabel: string;
};

/**
 * The localized 404 page, composed as a missing entry in the catalogue: the
 * explanation on the left, an empty framed plate carrying the catalogue number
 * `404` on the right. The empty plate is decorative (`aria-hidden`); the only
 * real content is the heading, the sentence and the two links.
 */
export default function MissingPlate({
	kicker,
	title,
	text,
	homeLabel,
	catalogLabel,
}: MissingPlateProps) {
	return (
		<section className={`section ${styles.root}`}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.content}>
					<p className="kicker">{kicker}</p>
					<h1 className={styles.title}>{title}</h1>
					<p className={`lead ${styles.text}`}>{text}</p>
					<div className={styles.actions}>
						<Link className="btn btn--primary" href="/">
							{homeLabel}
						</Link>
						<ArrowLink href="/projects">{catalogLabel}</ArrowLink>
					</div>
				</div>

				<div className={styles.plate} aria-hidden="true">
					<div className={styles.frame}>
						<span className={styles.marks}>
							<Crosshair className={styles.markStartStart} size={14} />
							<Crosshair className={styles.markStartEnd} size={14} />
							<Crosshair className={styles.markEndStart} size={14} />
							<Crosshair className={styles.markEndEnd} size={14} />
						</span>
						<span className={styles.number}>{kicker}</span>
					</div>
					<div className={styles.caption}>
						<span className="index">{kicker}</span>
						<span className={styles.captionRule} />
					</div>
				</div>
			</div>
		</section>
	);
}

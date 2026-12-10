import {Link} from '@/i18n/navigation';
import styles from './CompanyCta.module.css';

export type CompanyCtaProps = {
	/** Optional eyebrow above the heading. */
	kicker?: string;
	/** Display heading of the closing band. */
	title: string;
	/** One short sentence under the heading. */
	text: string;
	/** Label of the band's single primary action. */
	action: string;
	/** Inner route the action leads to. */
	href: string;
};

/**
 * Closing band of the company pages: a statement, one sentence and exactly one
 * primary action. Shared by `/about` and `/documents` so the catalogue's last
 * band keeps the same rhythm on every route.
 */
export default function CompanyCta({kicker, title, text, action, href}: CompanyCtaProps) {
	return (
		<section className={`section section--tight ${styles.root}`}>
			<div className="container">
				<div className={styles.inner}>
					<div className={styles.head}>
						{kicker ? <p className="kicker">{kicker}</p> : null}
						<h2 className={styles.title}>{title}</h2>
					</div>
					<div className={styles.body}>
						<p className={styles.text}>{text}</p>
						<Link className="btn btn--primary" href={href}>
							{action}
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}

import type {ReactNode} from 'react';
import Crosshair from '@/components/brand/Crosshair';
import Mark from '@/components/brand/Mark';
import styles from './PageHero.module.css';

export type PageHeroProps = {
	/** Mono eyebrow above the title, e.g. "Каталог построенного". */
	kicker?: ReactNode;
	/** Catalogue index beside the kicker, e.g. "01–22". */
	index?: string;
	/** The page's single h1. */
	title: ReactNode;
	/** Lead paragraph; runs beside the title on wide screens. */
	lead?: ReactNode;
	/** Right-hand column under the lead: facts, a CTA, a small index. */
	aside?: ReactNode;
	/** Full-width row under the title block (facts table, filters, meta). */
	children?: ReactNode;
	className?: string;
};

/**
 * Shared editorial page opener for inner routes (projects, services, about,
 * documents, careers, contacts, privacy …). One `h1`, a kicker/index eyebrow,
 * a lead column and a registration rule that closes the band.
 */
export default function PageHero({
	kicker,
	index,
	title,
	lead,
	aside,
	children,
	className,
}: PageHeroProps) {
	return (
		<header className={[styles.root, className].filter(Boolean).join(' ')}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.marks} aria-hidden="true">
					<Crosshair className={styles.markStart} size={16} />
					<Crosshair className={styles.markEnd} size={16} />
				</div>
				{kicker || index ? (
					<div className={styles.eyebrow}>
						<Mark className={styles.mark} size={16} />
						{index ? <span className="index">{index}</span> : null}
						{kicker ? <span className="kicker">{kicker}</span> : null}
					</div>
				) : null}
				<div className={styles.body}>
					<h1 className={styles.title}>{title}</h1>
					{lead || aside ? (
						<div className={styles.side}>
							{lead ? <p className={`lead ${styles.lead}`}>{lead}</p> : null}
							{aside ? <div className={styles.aside}>{aside}</div> : null}
						</div>
					) : null}
				</div>
				{children ? <div className={styles.footer}>{children}</div> : null}
				<div className={styles.rule} aria-hidden="true">
					<span className={styles.ruleMark} />
				</div>
			</div>
		</header>
	);
}

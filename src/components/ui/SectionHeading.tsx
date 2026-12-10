import type {ReactNode} from 'react';
import styles from './SectionHeading.module.css';

export type SectionHeadingProps = {
	/** Mono eyebrow above the title. */
	kicker?: ReactNode;
	/** Catalogue index shown before the kicker, e.g. "02". */
	index?: string;
	/** Section title; `as` picks the semantic level (default h2). */
	title: ReactNode;
	/** Optional lead paragraph under the title. */
	lead?: ReactNode;
	/** Optional right-hand column: facts, links, a short note. */
	aside?: ReactNode;
	as?: 'h1' | 'h2' | 'h3';
	/** `large` uses the full display clamp for statement sections. */
	size?: 'default' | 'large';
	align?: 'start' | 'center';
	/** Anchor target id. */
	id?: string;
	className?: string;
};

/**
 * Every section starts here: kicker/index, display title, optional lead and a
 * right-hand aside. The layout is the catalogue's asymmetric two-column grid —
 * an 8-column title block with a 3-column aside hanging off column 10.
 */
export default function SectionHeading({
	kicker,
	index,
	title,
	lead,
	aside,
	as: Tag = 'h2',
	size = 'default',
	align = 'start',
	id,
	className,
}: SectionHeadingProps) {
	return (
		<div
			className={[
				styles.root,
				styles[size],
				!aside && styles.solo,
				align === 'center' && styles.center,
				className,
			]
				.filter(Boolean)
				.join(' ')}
		>
			<div className={styles.main}>
				{kicker || index ? (
					<div className={styles.eyebrow}>
						{index ? <span className="index">{index}</span> : null}
						{kicker ? <span className="kicker">{kicker}</span> : null}
					</div>
				) : null}
				<Tag className={styles.title} id={id}>
					{title}
				</Tag>
				{lead ? <p className={`lead ${styles.lead}`}>{lead}</p> : null}
			</div>
			{aside ? <div className={styles.aside}>{aside}</div> : null}
		</div>
	);
}

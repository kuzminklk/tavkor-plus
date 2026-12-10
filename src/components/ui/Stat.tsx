import type {ReactNode} from 'react';
import styles from './Stat.module.css';

export type StatProps = {
	/** The number itself, e.g. "50+", "8 лет", "97%". */
	value: ReactNode;
	/** Mono caption under the value. */
	label: ReactNode;
	/** Optional sentence explaining the figure. */
	note?: ReactNode;
	/** Optional catalogue-style index in the top rule, e.g. "01". */
	index?: string;
	className?: string;
};

/**
 * Editorial statistic: a big Didone figure on a hairline rule with a mono
 * label. Used by about/careers/quality blocks; sits in `.grid` rows.
 */
export default function Stat({value, label, note, index, className}: StatProps) {
	return (
		<div className={[styles.root, className].filter(Boolean).join(' ')}>
			<div className={styles.top}>
				{index ? <span className="index">{index}</span> : null}
				<span className={styles.label}>{label}</span>
			</div>
			<p className={styles.value}>{value}</p>
			{note ? <p className={styles.note}>{note}</p> : null}
		</div>
	);
}

import styles from './Wordmark.module.css';

export type WordmarkSize = 'sm' | 'md' | 'lg' | 'hero';

export type WordmarkProps = {
	/**
	 * Primary line of the lockup. Defaults to the registered wordmark «ТАВКОР»;
	 * brand marks are not translated user-facing copy.
	 */
	main?: React.ReactNode;
	/** Secondary line, set under the primary line in tracked mono caps. */
	suffix?: React.ReactNode;
	/** Optional micro-caption (mono caps) under the lockup. */
	caption?: React.ReactNode;
	/** Lockup step: header, footer, or the monumental hero treatment. */
	size?: WordmarkSize;
	/** Render inline (`span`) when the lockup sits inside a heading or link. */
	as?: 'div' | 'span';
	/** Hide the lockup from assistive technology when an ancestor link has a name. */
	decorative?: boolean;
	className?: string;
};

/**
 * The «ТАВКОР ПЛЮС» lockup — monumental Didone type, never a raster logo.
 * `size="hero"` uses the full `--text-wordmark` clamp for the home hero;
 * `sm` is the quiet header lockup. Colours are inherited so it works on paper
 * and on the dark exhibition room alike.
 */
export default function Wordmark({
	main = 'ТАВКОР',
	suffix = 'ПЛЮС',
	caption,
	size = 'md',
	as: Tag = 'div',
	decorative = false,
	className,
}: WordmarkProps) {
	return (
		<Tag
			className={[styles.root, styles[size], className].filter(Boolean).join(' ')}
			aria-hidden={decorative || undefined}
		>
			<span className={styles.main}>{main}</span>
			<span className={styles.suffix}>{suffix}</span>
			{caption ? <span className={styles.caption}>{caption}</span> : null}
		</Tag>
	);
}

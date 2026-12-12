import Mark from './Mark';
import Wordmark, {type WordmarkSize} from './Wordmark';
import styles from './Logo.module.css';

export type LogoSize = 'sm' | 'md' | 'lg';

export type LogoProps = {
	/** Lockup step: header, mobile drawer or footer. */
	size?: LogoSize;
	className?: string;
	/** Accessible name for the mark; omit when the wrapping link is labelled. */
	title?: string;
};

/**
 * Brand lockup — the stylized skyline mark beside the «ТАВКОР / ПЛЮС» wordmark
 * (the coda is set in the company's red). One component so the header, drawer
 * and colophon can never drift apart.
 */
export default function Logo({size = 'sm', className, title}: LogoProps) {
	const markSize = size === 'sm' ? 26 : size === 'md' ? 34 : 42;
	const wordmarkSize: WordmarkSize = size === 'sm' ? 'sm' : size === 'md' ? 'md' : 'lg';

	return (
		<span className={[styles.root, styles[size], className].filter(Boolean).join(' ')}>
			<Mark className={styles.mark} size={markSize} title={title} />
			<Wordmark size={wordmarkSize} decorative />
		</span>
	);
}

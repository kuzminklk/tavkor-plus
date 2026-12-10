'use client';

type BackToTopProps = {
	/** Localised visible label, e.g. "Наверх". */
	label: string;
	className?: string;
};

/**
 * Footer "back to top" action. Uses a real button (it is an in-page action,
 * not a link to another route) and respects reduced motion.
 */
export default function BackToTop({label, className}: BackToTopProps) {
	const handleClick = () => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		window.scrollTo({top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth'});
	};

	return (
		<button
			type="button"
			className={['btn btn--text', className].filter(Boolean).join(' ')}
			onClick={handleClick}
		>
			<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
				<path
					d="M12 20V4M5 11l7-7 7 7"
					stroke="currentColor"
					strokeWidth="1.25"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
			<span>{label}</span>
		</button>
	);
}

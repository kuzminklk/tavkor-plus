'use client';

import {useEffect, useRef, type CSSProperties, type ReactNode} from 'react';
import styles from './Reveal.module.css';

export type RevealProps = {
	children: ReactNode;
	/** Stagger delay in ms (lists of plates, indices). */
	delay?: number;
	/** How much of the element must be visible before it reveals. */
	threshold?: number;
	className?: string;
	style?: CSSProperties;
};

/**
 * Reduced-motion-aware scroll reveal: opacity + 16 px translate, ease-out.
 *
 * Content is visible on the server and without JavaScript — the wrapper only
 * "arms" itself after hydration, and only if the element is still below the
 * fold. The animation then runs once and the observer disconnects. With
 * `prefers-reduced-motion: reduce` nothing is armed at all.
 */
export default function Reveal({
	children,
	delay = 0,
	threshold = 0.15,
	className,
	style,
}: RevealProps) {
	const ref = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;

		// Do not hide content that is already in the first viewport.
		if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
			node.dataset.revealed = 'true';
			return;
		}

		node.dataset.armed = 'true';
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						node.dataset.revealed = 'true';
						observer.disconnect();
						return;
					}
				}
			},
			{threshold, rootMargin: '0px 0px -5% 0px'},
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [threshold]);

	const revealStyle = delay
		? ({...style, '--reveal-delay': `${delay}ms`} as CSSProperties)
		: style;

	return (
		<div
			ref={ref}
			className={[styles.reveal, className].filter(Boolean).join(' ')}
			style={revealStyle}
		>
			{children}
		</div>
	);
}

'use client';

import {useId, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {projectCategories, type ProjectCategory} from '@/content/projects';
import styles from './ProjectsCatalogue.module.css';

type FilterValue = 'all' | ProjectCategory;

export type ProjectsCatalogueCounts = Record<FilterValue, number>;

export type ProjectsCatalogueProps = {
	/** Number of published objects per category, computed on the server. */
	counts: ProjectsCatalogueCounts;
	/**
	 * All catalogue rows, rendered on the server. The catalogue is a document
	 * first: every one of the 22 objects is in the initial HTML, and the filter
	 * only enhances it through CSS (`data-filter` on the list).
	 */
	children: ReactNode;
};

const NAVIGATION_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End']);

/**
 * Catalogue filter bar + register list.
 *
 * Progressive enhancement: the full server-rendered catalogue is always
 * present; selecting a category sets `data-filter` on the list, and CSS hides
 * the non-matching rows. The chip row is a labelled group of toggle buttons
 * (`aria-pressed`), operable with Tab, arrow keys, Home and End; the filtered
 * total is announced through a polite live region using the ICU plural from
 * `projects.filters.count`.
 */
export default function ProjectsCatalogue({counts, children}: ProjectsCatalogueProps) {
	const t = useTranslations('projects');
	const common = useTranslations('common');
	const [active, setActive] = useState<FilterValue>('all');
	const legendId = useId();
	const listId = useId();
	const groupRef = useRef<HTMLDivElement>(null);

	const options: {value: FilterValue; label: string}[] = [
		{value: 'all', label: common('actions.all')},
		...projectCategories.map((category) => ({
			value: category,
			label: t(`categories.${category}.title`),
		})),
	];

	const count = counts[active];

	const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
		if (!NAVIGATION_KEYS.has(event.key)) return;

		const buttons = Array.from(
			groupRef.current?.querySelectorAll<HTMLButtonElement>('button[data-filter-chip]') ?? [],
		);
		if (buttons.length === 0) return;

		const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
		if (current === -1) return;

		event.preventDefault();

		if (event.key === 'Home') {
			buttons[0]?.focus();
			return;
		}
		if (event.key === 'End') {
			buttons[buttons.length - 1]?.focus();
			return;
		}

		const direction = event.key === 'ArrowRight' ? 1 : -1;
		buttons[(current + direction + buttons.length) % buttons.length]?.focus();
	};

	return (
		<section className={`section ${styles.section}`}>
			<div className={`container ${styles.inner}`}>
				<div className={styles.bar}>
					<span className={`label ${styles.legend}`} id={legendId}>
						{t('filters.label')}
					</span>

					<div
						className={styles.filters}
						role="group"
						aria-labelledby={legendId}
						ref={groupRef}
						onKeyDown={handleKeyDown}
					>
						{options.map((option) => (
							<button
								key={option.value}
								type="button"
								className="filter-chip"
								data-filter-chip
								aria-pressed={active === option.value}
								aria-controls={listId}
								onClick={() => setActive(option.value)}
							>
								{option.label}
							</button>
						))}
					</div>

					<p className={`label ${styles.count}`} role="status">
						{t('filters.count', {count})}
					</p>
				</div>

				<ol className={styles.list} id={listId} data-filter={active}>
					{children}
				</ol>

				{count === 0 ? <p className={styles.empty}>{t('filters.empty')}</p> : null}
			</div>
		</section>
	);
}

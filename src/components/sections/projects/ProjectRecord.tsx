import {getTranslations} from 'next-intl/server';
import type {Project} from '@/content/projects';
import styles from './ProjectRecord.module.css';

export type ProjectRecordProps = {
	project: Project;
};

type ProjectCopy = {
	title: string;
	description: string[];
	scope: string[];
};

/**
 * The object's record sheet: the fact table (number, customer, year, location,
 * category) as a description list in the left margin, and the editorial prose
 * plus the scope-of-works register on the right. On wide screens the fact sheet
 * sticks while the reader goes through the prose, like a catalogue margin note.
 */
export default async function ProjectRecord({project}: ProjectRecordProps) {
	const t = await getTranslations('projects');
	const common = await getTranslations('common');

	const copy = t.raw(`items.${project.slug}`) as ProjectCopy;

	const facts: {term: string; value: string; mono?: boolean}[] = [
		{term: common('labels.objectNo'), value: project.no, mono: true},
		{term: common('labels.customer'), value: t(`customers.${project.customer}`)},
		{term: common('labels.year'), value: String(project.year), mono: true},
		{term: common('labels.location'), value: t(`cities.${project.city}`)},
		{term: common('labels.category'), value: t(`categories.${project.category}.title`)},
	];

	return (
		<section className={`section ${styles.root}`}>
			<div className={`container ${styles.grid}`}>
				<aside className={styles.facts}>
					<h2 className={styles.heading}>{t('detail.factsTitle')}</h2>
					<dl className={styles.factList}>
						{facts.map((fact) => (
							<div key={fact.term} className={styles.fact}>
								<dt className={styles.term}>{fact.term}</dt>
								<dd className={fact.mono ? `mono ${styles.value}` : styles.value}>
									{fact.value}
								</dd>
							</div>
						))}
					</dl>
				</aside>

				<div className={styles.main}>
					<div className={`prose ${styles.prose}`}>
						{copy.description.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
					</div>

					<div className={styles.scope}>
						<h2 className={styles.heading}>{t('detail.scopeTitle')}</h2>
						<ol className={styles.scopeList}>
							{copy.scope.map((item, position) => (
								<li key={item} className={styles.scopeItem}>
									<span className="index">
										{String(position + 1).padStart(2, '0')}
									</span>
									<span className={styles.scopeText}>{item}</span>
								</li>
							))}
						</ol>
					</div>
				</div>
			</div>
		</section>
	);
}

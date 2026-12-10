import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {documentGroups} from '@/content/company';
import Reveal from '@/components/ui/Reveal';
import styles from './DocumentsRegister.module.css';

export type DocumentsRegisterProps = {
	locale: Locale;
};

type RegisterRow = {
	key: string;
	index: string;
	title: string;
	note: string;
};

type RegisterGroup = {
	key: string;
	title: string;
	rows: RegisterRow[];
};

/**
 * The document register: every group from `documentGroups` as a chapter mark on
 * the left and its documents as numbered hairline rows on the right. Numbers are
 * continuous across the register (`01`–`14`), so the page reads as one ledger;
 * no scans, no certificate images.
 */
export default async function DocumentsRegister({locale}: DocumentsRegisterProps) {
	const t = await getTranslations({locale, namespace: 'documents'});

	const groups: RegisterGroup[] = documentGroups.map((group, groupIndex) => {
		// Continuous numbering across the register: count the rows of the
		// preceding groups without mutating anything outside this render.
		const offset = documentGroups
			.slice(0, groupIndex)
			.reduce((total, previous) => total + previous.items.length, 0);

		return {
			key: group.key,
			title: t(`groups.${group.key}.title`),
			rows: group.items.map((item, itemIndex) => {
				const rowNumber = offset + itemIndex + 1;
				return {
					key: `${group.key}-${item}`,
					index: rowNumber.toString().padStart(2, '0'),
					title: t(`groups.${group.key}.items.${item}.title`),
					note: t(`groups.${group.key}.items.${item}.note`),
				};
			}),
		};
	});

	return (
		<section className="section">
			<div className="container">
				<p className={`lead ${styles.intro}`}>{t('intro')}</p>
				<div className={styles.register}>
					{groups.map((group, groupIndex) => (
						<Reveal key={group.key} delay={groupIndex * 60}>
							<section
								className={styles.group}
								aria-labelledby={`documents-group-${group.key}`}
							>
								<div className={styles.groupHead}>
									<h2
										className={styles.groupTitle}
										id={`documents-group-${group.key}`}
									>
										{group.title}
									</h2>
								</div>
								<ol className={styles.rows}>
									{group.rows.map((row) => (
										<li key={row.key} className={styles.row}>
											<span className={`index ${styles.rowIndex}`}>
												{row.index}
											</span>
											<div className={styles.rowBody}>
												<h3 className={styles.rowTitle}>{row.title}</h3>
												<p className={styles.rowNote}>{row.note}</p>
											</div>
										</li>
									))}
								</ol>
							</section>
						</Reveal>
					))}
				</div>
				<div className={styles.foot}>
					<p className={styles.note}>{t('note')}</p>
				</div>
			</div>
		</section>
	);
}

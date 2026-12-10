import {getTranslations} from 'next-intl/server';
import type {Service} from '@/content/services';
import styles from './ServiceScope.module.css';

export type ServiceScopeProps = {
	service: Service;
};

type ServiceCopy = {
	scope: string[];
};

/**
 * «Что входит» — the direction's scope of works as an editorial register:
 * hairline-separated rows with a mono catalogue number and a display-serif
 * line, so the offer reads like a contents page rather than a bulleted list.
 */
export default async function ServiceScope({service}: ServiceScopeProps) {
	const t = await getTranslations('services');
	const copy = t.raw(`items.${service.slug}`) as ServiceCopy;

	return (
		<section className={`section section--tight ${styles.root}`}>
			<div className={`container ${styles.grid}`}>
				<div className={styles.head}>
					<h2 className={styles.title}>{t('detail.scopeTitle')}</h2>
				</div>

				<ol className={styles.list}>
					{copy.scope.map((item, position) => (
						<li key={item} className={styles.item}>
							<span className="index">{String(position + 1).padStart(2, '0')}</span>
							<span className={styles.text}>{item}</span>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}

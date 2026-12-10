import {getTranslations} from 'next-intl/server';
import MissingPlate from '@/components/sections/documents/MissingPlate';

/**
 * Localized 404 — rendered by the `[locale]` segment for unknown paths under a
 * locale (see `[...rest]`). Composed as a missing plate in the catalogue: one
 * heading, one explanation, exits to the home page and the catalogue.
 */
export default async function NotFound() {
	const t = await getTranslations('notFound');

	return (
		<MissingPlate
			kicker={t('kicker')}
			title={t('title')}
			text={t('text')}
			homeLabel={t('cta')}
			catalogLabel={t('catalog')}
		/>
	);
}

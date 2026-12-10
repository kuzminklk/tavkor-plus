import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {pageMetadata} from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import DocumentsRegister from '@/components/sections/documents/DocumentsRegister';
import CompanyCta from '@/components/sections/about/CompanyCta';

type DocumentsPageProps = {
	params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: DocumentsPageProps): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'documents.meta'});

	return pageMetadata({
		locale,
		path: '/documents',
		title: t('title'),
		description: t('description'),
	});
}

/**
 * Documents — the permit and certification register: attestations, management
 * systems, conformity certificates and the accredited laboratory, followed by
 * the note that copies are issued by the office and a CTA to contacts.
 */
export default async function DocumentsPage({params}: DocumentsPageProps) {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) notFound();
	const locale = requested as Locale;
	setRequestLocale(locale);

	const t = await getTranslations({locale, namespace: 'documents'});

	return (
		<>
			<PageHero
				kicker={t('hero.kicker')}
				title={t('hero.title')}
				lead={t('hero.lead')}
				aside={<span className="label">{t('hero.aside')}</span>}
			/>
			<DocumentsRegister locale={locale} />
			<CompanyCta
				title={t('cta.title')}
				text={t('cta.text')}
				action={t('cta.action')}
				href="/contacts"
			/>
		</>
	);
}

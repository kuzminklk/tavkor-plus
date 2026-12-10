import type {Metadata, Viewport} from 'next';
import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type Locale} from '@/i18n/routing';
import {site} from '@/lib/site';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import '../globals.css';

type LocaleLayoutProps = {
	children: React.ReactNode;
	params: Promise<{locale: string}>;
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({locale}));
}

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	themeColor: site.themeColor,
	colorScheme: 'light',
};

const FONT_PRELOADS = [
	'/fonts/playfair-display-cyrillic-400.woff2',
	'/fonts/playfair-display-latin-400.woff2',
	'/fonts/golos-text-cyrillic.woff2',
	'/fonts/golos-text-latin.woff2',
];

export async function generateMetadata({
	params,
}: Omit<LocaleLayoutProps, 'children'>): Promise<Metadata> {
	const {locale: requested} = await params;
	if (!hasLocale(routing.locales, requested)) return {};
	const locale = requested as Locale;
	const t = await getTranslations({locale, namespace: 'meta'});

	return {
		metadataBase: new URL(site.url),
		title: {
			default: t('title'),
			template: `%s — ${t('siteName')}`,
		},
		description: t('description'),
		keywords: t('keywords'),
		applicationName: t('siteName'),
		authors: [{name: site.studio.author, url: site.studio.authorUrl}],
		creator: site.studio.name,
		publisher: t('siteName'),
		formatDetection: {telephone: false, address: false, email: false},
		icons: {
			icon: [
				{url: '/favicon.svg', type: 'image/svg+xml'},
				{url: '/icon.png', sizes: '512x512', type: 'image/png'},
			],
			apple: [{url: '/apple-icon.png', sizes: '180x180', type: 'image/png'}],
		},
		openGraph: {
			type: 'website',
			url: `${site.url}/${locale}`,
			siteName: t('siteName'),
			locale,
			title: t('title'),
			description: t('description'),
			images: [
				{
					url: `${site.url}/og/${locale}.png`,
					width: 1200,
					height: 630,
					alt: t('ogAlt'),
				},
			],
		},
	};
}

export default async function LocaleLayout({children, params}: LocaleLayoutProps) {
	const {locale} = await params;
	if (!hasLocale(routing.locales, locale)) {
		notFound();
	}

	setRequestLocale(locale);
	const t = await getTranslations('a11y');
	const meta = await getTranslations({locale, namespace: 'meta'});
	const [volkovysk, minsk] = site.offices;

	// Company facts only — no customer or personal data beyond public office contacts.
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'GeneralContractor',
		name: site.legalNameRu,
		alternateName: site.brandEn,
		description: meta('description'),
		url: `${site.url}/${locale}`,
		telephone: site.phoneHref.replace(/^tel:/, ''),
		email: site.email,
		image: `${site.url}/og/${locale}.png`,
		foundingDate: String(site.foundedYear),
		taxID: site.unp,
		address: {
			'@type': 'PostalAddress',
			streetAddress: volkovysk.streetRu,
			addressLocality: site.cityRu,
			addressRegion: site.regionRu,
			postalCode: volkovysk.postalCode,
			addressCountry: 'BY',
		},
		geo: {
			'@type': 'GeoCoordinates',
			latitude: volkovysk.geo.lat,
			longitude: volkovysk.geo.lon,
		},
		location: [volkovysk, minsk].map((office) => ({
			'@type': 'Place',
			name: office.key === 'minsk' ? 'Minsk office' : 'Volkovysk office',
			telephone: office.phoneDisplay,
			address: {
				'@type': 'PostalAddress',
				streetAddress: office.streetRu,
				postalCode: office.postalCode,
				addressCountry: 'BY',
			},
			geo: {
				'@type': 'GeoCoordinates',
				latitude: office.geo.lat,
				longitude: office.geo.lon,
			},
		})),
	};

	return (
		<html lang={locale}>
			<head>
				{FONT_PRELOADS.map((href) => (
					<link
						key={href}
						rel="preload"
						href={href}
						as="font"
						type="font/woff2"
						crossOrigin="anonymous"
					/>
				))}
			</head>
			<body>
				<NextIntlClientProvider>
					<a className="skip-link" href="#main">
						{t('skipToContent')}
					</a>
					<Header />
					<main id="main">{children}</main>
					<Footer />
					<script
						type="application/ld+json"
						dangerouslySetInnerHTML={{
							__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
						}}
					/>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}

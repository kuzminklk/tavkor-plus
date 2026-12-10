import type {MetadataRoute} from 'next';
import {site} from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Тавкор Плюс — строительная компания, Волковыск',
		short_name: 'Тавкор Плюс',
		description:
			'Генеральный подрядчик полного цикла: автозаправочные станции, промышленные и гражданские объекты, инженерные системы и электрозарядная инфраструктура.',
		start_url: '/ru',
		display: 'standalone',
		background_color: site.themeColor,
		theme_color: site.themeColor,
		lang: 'ru',
		icons: [
			{src: '/icon.png', sizes: '512x512', type: 'image/png'},
			{src: '/apple-icon.png', sizes: '180x180', type: 'image/png'},
			{src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml'},
		],
	};
}

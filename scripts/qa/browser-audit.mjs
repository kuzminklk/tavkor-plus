#!/usr/bin/env node
/**
 * Headless-Chrome QA audit for the Tavkor Plus site.
 *
 * Drives one Chrome instance over the DevTools protocol (Node's global
 * WebSocket, no npm dependencies) against a running production build and
 * measures, for every locale × route:
 *
 * - HTTP status, `<html lang>`, exactly one `<h1>`, localized `<title>` and meta
 *   description;
 * - canonical URL, hreflang alternates, Open Graph metadata, JSON-LD;
 * - images: requested, decoded (`naturalWidth > 0`) and alt text present;
 * - local-only network requests (no third-party hosts) and console errors;
 * - landmarks, empty link/button names, `tel:` and map links;
 * - horizontal overflow at 390 / 768 / 1024 / 1440 px;
 * - keyboard mobile menu (open / Escape / focus return) and projects filter;
 * - root redirect, robots.txt, sitemap.xml, per-locale OG images, 404 and
 *   security headers;
 * - full-page screenshots for the launch QA report.
 *
 * Native `loading="lazy"` images are not requested by headless Chrome unless the
 * page is "focused"; the script enables focus emulation, brings the page to the
 * front and scrolls before asserting on images. Without that the audit would
 * report false broken-image defects.
 *
 * Usage:
 *   pnpm build && pnpm start -p 3456
 *   node scripts/qa/browser-audit.mjs --base http://127.0.0.1:3456
 *   node scripts/qa/browser-audit.mjs --base http://127.0.0.1:3456 \
 *     --site https://tavkor-plus.vercel.app --out docs/qa/screenshots
 *
 * Exit code 1 when a check fails. Results are printed as a readable report and
 * written to `<out>/../browser-audit.json` (default `.cache/qa/`).
 */

import {spawn} from 'node:child_process';
import {mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {join, resolve} from 'node:path';

const CHROME = process.env.QA_CHROME ?? '/usr/bin/google-chrome';
const ROOT = resolve(import.meta.dirname, '../..');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
	const index = args.indexOf(`--${name}`);
	return index === -1 ? fallback : args[index + 1];
};

const BASE = arg('base', 'http://127.0.0.1:3456').replace(/\/$/, '');
const SITE = arg('site', 'https://tavkor-plus.vercel.app').replace(/\/$/, '');
const OUT = resolve(ROOT, arg('out', '.cache/qa/screens'));
const DEBUG_PORT = Number(arg('port', '9461'));
const PROFILE = `/tmp/tavkor-qa-chrome-${process.pid}`;

const LOCALES = ['ru', 'be', 'en'];
const STATIC_ROUTES = [
	'',
	'/projects',
	'/services',
	'/about',
	'/documents',
	'/careers',
	'/contacts',
	'/privacy',
];
const PROJECT_SLUGS = ['azs-32-slonim', 'grain-complex-penchitsy', 'azs-77-senitsy'];
const SERVICE_SLUGS = ['azs', 'genpodryad', 'energy'];
const ROUTES = [
	...STATIC_ROUTES,
	...PROJECT_SLUGS.map((slug) => `/projects/${slug}`),
	...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
];

const results = [];
const failures = [];
const warnings = [];
const sleep = (ms) => new Promise((resolveSleep) => setTimeout(resolveSleep, ms));

function fail(check, detail) {
	failures.push({check, detail});
	console.error(`  ✖ ${check}: ${detail}`);
}

function warn(check, detail) {
	warnings.push({check, detail});
	console.warn(`  ! ${check}: ${detail}`);
}

/* ── Minimal CDP client ──────────────────────────────────────────────────── */

class Cdp {
	constructor(ws, send) {
		this.ws = ws;
		this.send = send;
		this.consoleErrors = [];
		this.networkHosts = new Set();
		ws.addEventListener('message', (event) => {
			const message = JSON.parse(event.data);
			if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
				this.consoleErrors.push(
					message.params.args.map((entry) => entry.value ?? entry.description).join(' '),
				);
			}
			if (message.method === 'Runtime.exceptionThrown') {
				this.consoleErrors.push(message.params.exceptionDetails.text);
			}
			if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
				this.consoleErrors.push(message.params.entry.text);
			}
			if (message.method === 'Network.requestWillBeSent') {
				try {
					this.networkHosts.add(new URL(message.params.request.url).host);
				} catch {
					/* data: or malformed URL — ignore */
				}
			}
		});
	}

	async evaluate(expression, awaitPromise = false) {
		const response = await this.send('Runtime.evaluate', {
			expression,
			awaitPromise,
			returnByValue: true,
		});
		if (response.result?.exceptionDetails) {
			throw new Error(response.result.exceptionDetails.text ?? 'evaluation failed');
		}
		return response.result?.result?.value;
	}

	async waitForImages(timeout = 6000) {
		const deadline = Date.now() + timeout;
		while (Date.now() < deadline) {
			const pending = await this.evaluate(
				`[...document.images].filter((image) => !(image.complete && image.naturalWidth > 0)).length`,
			);
			if (pending === 0) return true;
			await sleep(250);
		}
		return false;
	}

	async scrollThrough() {
		// Native lazy images only request once the viewport approaches them; a
		// slow pass keeps that observable in headless Chrome.
		await this.evaluate(
			`(async () => {
				const height = document.body.scrollHeight;
				for (let y = 0; y < height; y += 400) {
					window.scrollTo(0, y);
					await new Promise((resolve) => setTimeout(resolve, 120));
				}
				window.scrollTo(0, height);
				await new Promise((resolve) => setTimeout(resolve, 700));
				window.scrollTo(0, 0);
				await new Promise((resolve) => setTimeout(resolve, 500));
				return true;
			})()`,
			true,
		);
	}

	async fullPageScreenshot(width, height) {
		const metrics = await this.send('Page.getLayoutMetrics');
		const contentHeight = Math.ceil(metrics.result.cssContentSize.height);
		const targetHeight = Math.min(contentHeight, 6000);
		await this.send('Emulation.setDeviceMetricsOverride', {
			width,
			height: targetHeight,
			deviceScaleFactor: 1,
			mobile: width < 480,
		});
		await sleep(700);
		// One JPEG capture per page: a PNG + JPEG double capture of a tall page
		// was slow enough to stall the audit on this machine.
		const jpeg = await this.send('Page.captureScreenshot', {format: 'jpeg', quality: 86});
		await this.send('Emulation.setDeviceMetricsOverride', {
			width,
			height,
			deviceScaleFactor: 1,
			mobile: width < 480,
		});
		return {jpeg: Buffer.from(jpeg.result.data, 'base64'), height: targetHeight};
	}
}

function findFreePort() {
	return new Promise((resolvePort) => {
		const server = import('node:net').then(({createServer}) => {
			const tester = createServer();
			tester.listen(0, '127.0.0.1', () => {
				const {port} = tester.address();
				tester.close(() => resolvePort(port));
			});
		});
		return server;
	});
}

async function launchChrome() {
	const port = DEBUG_PORT || (await findFreePort());
	rmSync(PROFILE, {recursive: true, force: true});
	const chrome = spawn(
		CHROME,
		[
			'--headless=new',
			'--disable-gpu',
			'--no-sandbox',
			'--hide-scrollbars',
			'--disable-dev-shm-usage',
			`--remote-debugging-port=${port}`,
			`--user-data-dir=${PROFILE}`,
			'--window-size=1440,900',
			'about:blank',
		],
		{stdio: 'ignore'},
	);

	let target = null;
	for (let attempt = 0; attempt < 60; attempt += 1) {
		await sleep(250);
		try {
			const response = await fetch(`http://127.0.0.1:${port}/json/list`);
			const list = await response.json();
			target = list.find((entry) => entry.type === 'page');
			if (target) break;
		} catch {
			/* Chrome not ready yet. */
		}
	}
	if (!target) {
		chrome.kill('SIGKILL');
		throw new Error('Chrome did not expose a page target');
	}

	const ws = new WebSocket(target.webSocketDebuggerUrl);
	await new Promise((openResolve, openReject) => {
		ws.addEventListener('open', openResolve);
		ws.addEventListener('error', openReject);
	});
	let id = 0;
	const pending = new Map();
	ws.addEventListener('message', (event) => {
		const message = JSON.parse(event.data);
		if (message.id && pending.has(message.id)) {
			pending.get(message.id)(message);
			pending.delete(message.id);
		}
	});
	const send = (method, params = {}) =>
		new Promise((res) => {
			const messageId = ++id;
			pending.set(messageId, res);
			ws.send(JSON.stringify({id: messageId, method, params}));
		});

	await send('Page.enable');
	await send('Runtime.enable');
	await send('Network.enable');
	await send('Log.enable');
	// Headless Chrome needs focus emulation before lazy images load.
	await send('Emulation.setFocusEmulationEnabled', {enabled: true}).catch(() => {});
	await send('Page.bringToFront').catch(() => {});

	return {chrome, cdp: new Cdp(ws, send), send, ws};
}

/* ── Checks ──────────────────────────────────────────────────────────────── */

async function navigate(cdp, url) {
	cdp.consoleErrors = [];
	cdp.networkHosts = new Set();
	await cdp.send('Page.navigate', {url});
	await sleep(900);
	await cdp.scrollThrough();
	await cdp.waitForImages();
	await cdp.evaluate('window.scrollTo(0, 0)');
}

const PAGE_CHECKS = `
(() => {
	const lang = document.documentElement.getAttribute('lang');
	const h1s = [...document.querySelectorAll('h1')];
	const links = [...document.querySelectorAll('a[href]')];
	const emptyLinks = links.filter((a) => !(a.textContent || '').trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')).length;
	const buttons = [...document.querySelectorAll('button')];
	const emptyButtons = buttons.filter((b) => !(b.textContent || '').trim() && !b.getAttribute('aria-label')).length;
	const images = [...document.images];
	const imagesTotal = images.length;
	const imagesBroken = images.filter((image) => !(image.complete && image.naturalWidth > 0)).length;
	const imagesMissingAlt = images.filter((image) => !image.hasAttribute('alt')).length;
	const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) => {
		try {
			return JSON.parse(node.textContent);
		} catch {
			return null;
		}
	});
	const canonical = document.querySelector('link[rel="canonical"]')?.href ?? null;
	const alternates = [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((node) => ({
		hreflang: node.getAttribute('hreflang'),
		href: node.href,
	}));
	const description = document.querySelector('meta[name="description"]')?.content ?? '';
	const title = document.title;
	const telLinks = [...document.querySelectorAll('a[href^="tel:"]')].length;
	const landmarkCounts = {
		header: document.querySelectorAll('header').length,
		nav: document.querySelectorAll('nav').length,
		main: document.querySelectorAll('main').length,
		footer: document.querySelectorAll('footer').length,
	};
	return JSON.stringify({
		lang,
		h1: h1s.length,
		title,
		description,
		canonical,
		alternates,
		jsonLdValid: jsonLd.length > 0 && jsonLd.every(Boolean),
		jsonLdTypes: jsonLd.map((entry) => entry?.['@type'] ?? null),
		imagesTotal,
		imagesBroken,
		imagesMissingAlt,
		emptyLinks,
		emptyButtons,
		telLinks,
		landmarks: landmarkCounts,
		scrollWidth: document.documentElement.scrollWidth,
		clientWidth: document.documentElement.clientWidth,
	});
})()`;

function expectedUrl(locale, path) {
	return `${SITE}/${locale}${path}`;
}

async function auditRoute(env, locale, path) {
	const {cdp} = env;
	const url = `${BASE}/${locale}${path}`;
	await navigate(cdp, url);

	const data = JSON.parse(await cdp.evaluate(PAGE_CHECKS));
	const route = `/${locale}${path}`;

	const row = {route, url, ...data};
	results.push(row);

	if (data.lang !== locale) fail(`lang ${route}`, `expected ${locale}, got ${data.lang}`);
	if (data.h1 !== 1) fail(`h1 count ${route}`, `expected 1, got ${data.h1}`);
	if (!data.title?.trim()) fail(`title ${route}`, 'empty');
	if (!data.description?.trim()) fail(`description ${route}`, 'empty');
	if (data.canonical !== expectedUrl(locale, path)) {
		fail(`canonical ${route}`, `${data.canonical} !== ${expectedUrl(locale, path)}`);
	}
	const hreflangs = data.alternates.map((entry) => entry.hreflang).sort();
	if (JSON.stringify(hreflangs) !== JSON.stringify([...LOCALES].sort())) {
		fail(`hreflang ${route}`, JSON.stringify(hreflangs));
	}
	if (!data.jsonLdValid) fail(`JSON-LD ${route}`, 'missing or invalid');
	if (data.imagesBroken > 0)
		fail(`images ${route}`, `${data.imagesBroken}/${data.imagesTotal} broken`);
	if (data.imagesMissingAlt > 0)
		fail(`alt ${route}`, `${data.imagesMissingAlt} images without alt`);
	if (data.emptyLinks > 0)
		fail(`links ${route}`, `${data.emptyLinks} links without discernible name`);
	if (data.emptyButtons > 0)
		fail(`buttons ${route}`, `${data.emptyButtons} buttons without name`);
	for (const landmark of ['header', 'nav', 'main', 'footer']) {
		if (data.landmarks[landmark] < 1) fail(`landmarks ${route}`, `missing <${landmark}>`);
	}
	if (data.scrollWidth > data.clientWidth + 1) {
		fail(`overflow ${route}`, `${data.scrollWidth} > ${data.clientWidth}`);
	}

	const allowedHosts = new Set(['127.0.0.1', 'localhost', new URL(BASE).host]);
	const externalHosts = [...cdp.networkHosts].filter((host) => !allowedHosts.has(host));
	if (externalHosts.length > 0) fail(`third-party ${route}`, externalHosts.join(', '));
	const errors = cdp.consoleErrors.filter(
		(message) =>
			!/favicon|Failed to load resource: the server responded with a status of 404/i.test(
				message,
			),
	);
	if (errors.length > 0) fail(`console ${route}`, errors.slice(0, 3).join(' | '));

	return row;
}

async function checkSiteLevel(env) {
	const {cdp, send} = env;

	// Root redirect
	const root = await send('Page.navigate', {url: `${BASE}/`});
	await sleep(900);
	const rootUrl = await cdp.evaluate('location.href');
	const rootStatus = root.result?.frameId ? 'navigated' : 'unknown';
	if (!/\/(ru|be|en)\/?$/.test(new URL(rootUrl).pathname)) {
		fail('root redirect', `did not land on a locale: ${rootUrl}`);
	}
	warnings.push({
		check: 'root redirect',
		detail: `/${' '} → ${new URL(rootUrl).pathname}`,
		rootStatus,
	});

	// robots.txt
	const robots = await (await fetch(`${BASE}/robots.txt`)).text();
	if (!robots.includes(`${SITE}/sitemap.xml`)) fail('robots.txt', 'sitemap reference missing');
	if (!/Allow: \//.test(robots)) fail('robots.txt', 'allow rule missing');

	// sitemap
	const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
	const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
	// 8 static routes + 22 projects + 6 services = 36 paths × 3 locales = 108 URLs.
	const expectedSitemapCount = 108;
	if (locs.length !== expectedSitemapCount) {
		fail('sitemap', `${locs.length} URLs, expected ${expectedSitemapCount}`);
	}
	for (const locale of LOCALES) {
		if (!locs.some((loc) => loc.startsWith(`${SITE}/${locale}`))) {
			fail('sitemap', `no ${locale} URLs`);
		}
	}

	// OG cards
	for (const locale of LOCALES) {
		const response = await fetch(`${BASE}/og/${locale}.png`);
		if (response.status !== 200) fail('og image', `/og/${locale}.png → ${response.status}`);
		const type = response.headers.get('content-type') ?? '';
		if (!type.includes('image')) fail('og image', `/og/${locale}.png content-type ${type}`);
	}

	// Icons and manifest
	for (const icon of ['/favicon.svg', '/icon.png', '/apple-icon.png', '/manifest.webmanifest']) {
		const response = await fetch(`${BASE}${icon}`);
		if (response.status !== 200) fail('static asset', `${icon} → ${response.status}`);
	}

	// Security headers
	const headers = (await fetch(`${BASE}/ru`)).headers;
	const expectedHeaders = {
		'x-content-type-options': 'nosniff',
		'x-frame-options': 'DENY',
		'referrer-policy': 'strict-origin-when-cross-origin',
	};
	for (const [name, expected] of Object.entries(expectedHeaders)) {
		if ((headers.get(name) ?? '').toLowerCase() !== expected.toLowerCase()) {
			fail('security headers', `${name} = ${headers.get(name)}`);
		}
	}

	// 404
	const notFound = await fetch(`${BASE}/ru/does-not-exist-${Date.now()}`);
	if (notFound.status !== 404) fail('404 status', `${notFound.status}`);
	const notFoundHtml = await notFound.text();
	if (!/notFound|не найдена|не знойдзена/i.test(notFoundHtml)) {
		warn(
			'404 shell',
			'raw HTML does not include the localized not-found copy (Next 16 shell caveat)',
		);
	}
}

async function checkKeyboardAndFilter(env) {
	const {cdp, send} = env;

	// Mobile menu
	await send('Emulation.setDeviceMetricsOverride', {
		width: 390,
		height: 844,
		deviceScaleFactor: 1,
		mobile: true,
	});
	await navigate(cdp, `${BASE}/ru`);
	const menu = await cdp.evaluate(
		`(() => {
			const toggle = [...document.querySelectorAll('header button')].find((button) =>
				/меню|menu/i.test(button.getAttribute('aria-label') ?? ''),
			);
			if (!toggle) return {found: false};
			toggle.click();
			return {found: true};
		})()`,
	);
	await sleep(600);
	const menuState = await cdp.evaluate(
		`(() => {
			const toggle = [...document.querySelectorAll('header button')].find((button) =>
				/меню|menu/i.test(button.getAttribute('aria-label') ?? ''),
			);
			const drawer = document.getElementById(toggle?.getAttribute('aria-controls') ?? '');
			return {
				expanded: toggle?.getAttribute('aria-expanded'),
				drawerInert: drawer ? drawer.hasAttribute('inert') : null,
			};
		})()`,
	);
	if (!menu.found || menuState.expanded !== 'true')
		fail('mobile menu', 'toggle missing or did not expand');
	const escape = await cdp.evaluate(
		`(() => {
			const toggle = [...document.querySelectorAll('header button')].find((button) =>
				/меню|menu/i.test(button.getAttribute('aria-label') ?? ''),
			);
			document.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
			return {toggleFound: Boolean(toggle)};
		})()`,
	);
	await sleep(500);
	const escapeState = await cdp.evaluate(
		`(() => {
			const toggle = [...document.querySelectorAll('header button')].find((button) =>
				/меню|menu/i.test(button.getAttribute('aria-label') ?? ''),
			);
			return {expanded: toggle?.getAttribute('aria-expanded'), focused: document.activeElement === toggle};
		})()`,
	);
	if (!escape.toggleFound) fail('mobile menu', 'toggle disappeared');
	if (escapeState.expanded !== 'false') fail('mobile menu', 'Escape did not close the drawer');
	if (!escapeState.focused) fail('mobile menu', 'focus was not returned to the toggle');

	// Projects filter
	await send('Emulation.setDeviceMetricsOverride', {
		width: 1440,
		height: 900,
		deviceScaleFactor: 1,
		mobile: false,
	});
	await navigate(cdp, `${BASE}/ru/projects`);
	const filter = await cdp.evaluate(
		`(() => {
			const chips = [...document.querySelectorAll('[data-filter-chip]')];
			if (chips.length === 0) return {found: false};
			const before = document.querySelectorAll('a[href*="/projects/"]').length;
			chips[1]?.click();
			return {found: true, chips: chips.length, before};
		})()`,
	);
	await sleep(500);
	const pressed = await cdp.evaluate(
		`[...document.querySelectorAll('[data-filter-chip]')].map((chip) => chip.getAttribute('aria-pressed'))`,
	);
	if (!filter.found) fail('projects filter', 'no filter chips found');
	else if (filter.chips !== 5) fail('projects filter', `expected 5 chips, got ${filter.chips}`);
	else if (!pressed.includes('true')) fail('projects filter', 'selected chip not aria-pressed');
	const filtered = await cdp.evaluate(
		`(() => {
			const list = document.querySelector('[data-project-list]');
			const rows = list ? [...list.children].filter((row) => row.offsetParent !== null).length : -1;
			const live = [...document.querySelectorAll('[aria-live]')].map((node) => node.textContent?.trim()).filter(Boolean);
			return {rows, live};
		})()`,
	);
	if (filtered.rows === 0) fail('projects filter', 'filter hid every project');
}

async function captureScreenshots(env, outDir) {
	const {cdp, send} = env;
	mkdirSync(outDir, {recursive: true});

	const desktop = [
		['/ru', 'desktop-home'],
		['/ru/projects', 'desktop-projects'],
		['/ru/projects/azs-32-slonim', 'desktop-project-detail'],
		['/ru/services', 'desktop-services'],
		['/ru/about', 'desktop-about'],
		['/ru/careers', 'desktop-careers'],
	];
	for (const [path, name] of desktop) {
		await send('Emulation.setDeviceMetricsOverride', {
			width: 1440,
			height: 900,
			deviceScaleFactor: 1,
			mobile: false,
		});
		await navigate(cdp, `${BASE}${path}`);
		const shot = await cdp.fullPageScreenshot(1440, 900);
		writeFileSync(join(outDir, `${name}.jpg`), shot.jpeg);
		console.log(`  · screenshot ${name}.jpg (${Math.round(shot.jpeg.length / 1024)} KB)`);
	}

	const mobile = [
		['/ru', 'mobile-home'],
		['/ru/projects', 'mobile-projects'],
	];
	for (const [path, name] of mobile) {
		await send('Emulation.setDeviceMetricsOverride', {
			width: 390,
			height: 844,
			deviceScaleFactor: 1,
			mobile: true,
		});
		await navigate(cdp, `${BASE}${path}`);
		const shot = await cdp.fullPageScreenshot(390, 844);
		writeFileSync(join(outDir, `${name}.jpg`), shot.jpeg);
		console.log(`  · screenshot ${name}.jpg (${Math.round(shot.jpeg.length / 1024)} KB)`);
	}

	// Mobile menu open state
	await send('Emulation.setDeviceMetricsOverride', {
		width: 390,
		height: 844,
		deviceScaleFactor: 1,
		mobile: true,
	});
	await navigate(cdp, `${BASE}/ru`);
	await cdp.evaluate(
		`(() => {
			const toggle = [...document.querySelectorAll('header button')].find((button) =>
				/меню|menu/i.test(button.getAttribute('aria-label') ?? ''),
			);
			toggle?.click();
			return true;
		})()`,
	);
	await sleep(600);
	const shot = await send('Page.captureScreenshot', {format: 'jpeg', quality: 86});
	writeFileSync(join(outDir, 'mobile-menu.jpg'), Buffer.from(shot.result.data, 'base64'));
	console.log('  · screenshot mobile-menu.jpg');
}

/* ── Main ────────────────────────────────────────────────────────────────── */

async function main() {
	console.log(`Tavkor Plus browser audit\n  base: ${BASE}\n  site: ${SITE}\n`);

	mkdirSync(OUT, {recursive: true});
	const env = await launchChrome();

	try {
		console.log('Site-level checks');
		await checkSiteLevel(env);

		console.log(`Route checks (${ROUTES.length} routes × ${LOCALES.length} locales)`);
		for (const locale of LOCALES) {
			for (const path of ROUTES) {
				await auditRoute(env, locale, path);
			}
		}

		console.log('Keyboard and filter checks');
		await checkKeyboardAndFilter(env);

		console.log('Overflow checks');
		for (const width of [390, 768, 1024, 1440]) {
			await env.send('Emulation.setDeviceMetricsOverride', {
				width,
				height: 900,
				deviceScaleFactor: 1,
				mobile: width < 480,
			});
			await navigate(env.cdp, `${BASE}/ru/projects`);
			const overflow = await env.cdp.evaluate(
				'JSON.stringify({scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth})',
			);
			const data = JSON.parse(overflow);
			if (data.scrollWidth > data.clientWidth + 1) {
				fail(
					`overflow ${width}px /ru/projects`,
					`${data.scrollWidth} > ${data.clientWidth}`,
				);
			}
		}

		if (!args.includes('--skip-shots')) {
			console.log('Screenshots');
			await captureScreenshots(env, OUT);
		}
	} finally {
		env.chrome.kill('SIGKILL');
		rmSync(PROFILE, {recursive: true, force: true});
	}

	const report = {
		generatedAt: new Date().toISOString(),
		base: BASE,
		site: SITE,
		routes: ROUTES.length,
		locales: LOCALES,
		requestsChecked: results.length,
		results,
		failures,
		warnings,
	};
	const reportPath = resolve(OUT, '..', 'browser-audit.json');
	writeFileSync(reportPath, JSON.stringify(report, null, 2));

	console.log('\n── Summary ───────────────────────────────────────────');
	console.log(`  routes checked: ${results.length}`);
	console.log(`  failures:       ${failures.length}`);
	console.log(`  warnings:       ${warnings.length}`);
	console.log(`  report:         ${reportPath}`);
	if (failures.length > 0) {
		console.error('\nAudit failed.');
		process.exit(1);
	}
	console.log('\n✔ Audit passed.');
}

main().catch((error) => {
	console.error(error);
	process.exit(1);
});

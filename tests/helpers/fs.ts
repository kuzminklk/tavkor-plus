/**
 * Filesystem and catalogue helpers shared by the Vitest suite.
 *
 * Tests run with `pnpm test` from the repository root, so `process.cwd()` is
 * the project root. Everything here reads the real repository files; nothing
 * is mocked, so a failure means the checked-in site actually diverges from the
 * expectations in `docs/specs`.
 */

import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative} from 'node:path';

export const ROOT = process.cwd();
export const LOCALES = ['ru', 'be', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export type Catalogue = Record<string, unknown>;

const catalogues = new Map<Locale, Catalogue>();

/** Reads `messages/<locale>.json` once and caches the parsed object. */
export function readCatalogue(locale: Locale): Catalogue {
	const cached = catalogues.get(locale);
	if (cached) return cached;
	const path = join(ROOT, 'messages', `${locale}.json`);
	if (!existsSync(path)) throw new Error(`Missing catalogue: messages/${locale}.json`);
	const parsed: unknown = JSON.parse(readFileSync(path, 'utf8'));
	if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
		throw new Error(`messages/${locale}.json must contain a JSON object`);
	}
	catalogues.set(locale, parsed as Catalogue);
	return parsed as Catalogue;
}

/** Reads and parses a JSON file relative to the repository root. */
export function readJson<T = unknown>(relativePath: string): T {
	const path = join(ROOT, relativePath);
	if (!existsSync(path)) throw new Error(`Missing file: ${relativePath}`);
	return JSON.parse(readFileSync(path, 'utf8')) as T;
}

/** Resolves a dot path such as `projects.items.azs.cover` or `items[0].title`. */
export function lookup(source: unknown, path: string): unknown {
	const segments = path
		.replace(/\[(\d+)\]/g, '.$1')
		.split('.')
		.filter((segment) => segment.length > 0);
	let current: unknown = source;
	for (const segment of segments) {
		if (current === null || typeof current !== 'object') return undefined;
		current = (current as Record<string, unknown>)[segment];
	}
	return current;
}

/** Like `lookup`, but throws a descriptive error when the value is absent. */
export function lookupString(source: unknown, path: string): string {
	const value = lookup(source, path);
	if (typeof value !== 'string') {
		throw new Error(`Expected a string at "${path}", found ${describeValue(value)}`);
	}
	return value;
}

/** Like `lookup`, but throws unless the value is a non-empty array. */
export function lookupArray(source: unknown, path: string): unknown[] {
	const value = lookup(source, path);
	if (!Array.isArray(value) || value.length === 0) {
		throw new Error(`Expected a non-empty array at "${path}", found ${describeValue(value)}`);
	}
	return value;
}

/** Describes a JSON value for readable assertion messages. */
export function describeValue(value: unknown): string {
	if (value === undefined) return 'undefined';
	if (value === null) return 'null';
	if (Array.isArray(value)) return `array(${value.length})`;
	return `${typeof value} ${JSON.stringify(value)?.slice(0, 60) ?? ''}`;
}

/**
 * Recursively lists files under `directory` (absolute paths), newest first is
 * not needed here; results are sorted for deterministic failure messages.
 */
export function walkFiles(
	directory: string,
	options: {extensions?: readonly string[]} = {},
): string[] {
	const found: string[] = [];
	const visit = (current: string) => {
		for (const entry of readdirSync(current, {withFileTypes: true})) {
			const path = join(current, entry.name);
			if (entry.isDirectory()) {
				visit(path);
				continue;
			}
			if (!entry.isFile()) continue;
			if (options.extensions && !options.extensions.some((ext) => entry.name.endsWith(ext))) {
				continue;
			}
			found.push(path);
		}
	};
	if (!existsSync(directory)) throw new Error(`Missing directory: ${directory}`);
	visit(directory);
	return found.sort();
}

/** Reads every file under `directory` into `{path, relative, text}` records. */
export function readTree(
	directory: string,
	extensions: readonly string[],
): {path: string; relative: string; text: string}[] {
	return walkFiles(directory, {extensions}).map((path) => ({
		path,
		relative: relative(ROOT, path),
		text: readFileSync(path, 'utf8'),
	}));
}

/** Reads a repository-relative text file (e.g. a page component's source). */
export function readText(relativePath: string): string {
	return readFileSync(join(ROOT, relativePath), 'utf8');
}

/** Byte size of a file relative to the repository root. */
export function fileSize(relativePath: string): number {
	return statSync(join(ROOT, relativePath)).size;
}

/** `true` when the repository-relative path exists and is a regular file. */
export function exists(relativePath: string): boolean {
	const path = join(ROOT, relativePath);
	return existsSync(path) && statSync(path).isFile();
}

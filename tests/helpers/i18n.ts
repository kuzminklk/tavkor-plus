/**
 * In-process port of the guarantees enforced by `scripts/check-i18n.mjs`.
 *
 * The script already runs as part of `pnpm check`; keeping a Vitest copy means
 * the suite can state the same rules granularly (shape, array lengths, literal
 * values, non-empty strings, ICU placeholder parity) and the regression is
 * visible as a named test rather than an opaque exit code.
 */

import {LOCALES, readCatalogue, type Catalogue, type Locale} from './fs';

export type I18nProblem = {message: string};

const REFERENCE: Locale = 'ru';
const ICU = /\{([a-zA-Z][\w]*)/g;

/** Collects `path → array length / object marker / primitive type`. */
export function shapeMap(value: unknown, path = '', out: Record<string, string> = {}) {
	if (Array.isArray(value)) {
		out[path] = `array:${value.length}`;
		value.forEach((entry, index) => shapeMap(entry, `${path}[${index}]`, out));
		return out;
	}
	if (value && typeof value === 'object') {
		out[path] = 'object';
		for (const [key, entry] of Object.entries(value)) {
			shapeMap(entry, path ? `${path}.${key}` : key, out);
		}
		return out;
	}
	out[path] = typeof value;
	return out;
}

/** Collects every string leaf keyed by its dot path. */
export function stringLeaves(value: unknown, path = '', out: Record<string, string> = {}) {
	if (typeof value === 'string') {
		out[path] = value;
		return out;
	}
	if (Array.isArray(value)) {
		value.forEach((entry, index) => stringLeaves(entry, `${path}[${index}]`, out));
		return out;
	}
	if (value && typeof value === 'object') {
		for (const [key, entry] of Object.entries(value)) {
			stringLeaves(entry, path ? `${path}.${key}` : key, out);
		}
	}
	return out;
}

/** Collects every non-object leaf (numbers, booleans, null). */
export function literalLeaves(value: unknown, path = '', out: Record<string, unknown> = {}) {
	if (Array.isArray(value)) {
		value.forEach((entry, index) => literalLeaves(entry, `${path}[${index}]`, out));
		return out;
	}
	if (value && typeof value === 'object') {
		for (const [key, entry] of Object.entries(value)) {
			literalLeaves(entry, path ? `${path}.${key}` : key, out);
		}
		return out;
	}
	out[path] = value;
	return out;
}

/** Sorted, comma-joined ICU placeholder names of a message string. */
export function placeholders(text: string): string {
	return [...text.matchAll(ICU)]
		.map((match) => match[1])
		.sort()
		.join(',');
}

/** The three catalogues, keyed by locale. */
export function catalogues(): Record<Locale, Catalogue> {
	return Object.fromEntries(LOCALES.map((locale) => [locale, readCatalogue(locale)])) as Record<
		Locale,
		Catalogue
	>;
}

/** Every divergence found between the three catalogues. */
export function parityProblems(): I18nProblem[] {
	const problems: I18nProblem[] = [];
	const reference = readCatalogue(REFERENCE);
	const referenceShape = shapeMap(reference);
	const referenceStrings = stringLeaves(reference);
	const referenceLiterals = literalLeaves(reference);

	for (const locale of LOCALES) {
		if (locale === REFERENCE) continue;
		const catalogue = readCatalogue(locale);
		const shape = shapeMap(catalogue);
		const strings = stringLeaves(catalogue);
		const literals = literalLeaves(catalogue);

		for (const [path, kind] of Object.entries(referenceShape)) {
			if (!(path in shape)) {
				problems.push({message: `${locale}: missing structure at ${path}`});
			} else if (shape[path] !== kind) {
				problems.push({
					message: `${locale}: shape mismatch at ${path} (${kind} !== ${shape[path]})`,
				});
			}
		}
		for (const path of Object.keys(shape)) {
			if (!(path in referenceShape)) {
				problems.push({message: `${locale}: extra structure at ${path}`});
			}
		}

		for (const [path, value] of Object.entries(referenceLiterals)) {
			if (typeof value !== 'number' && typeof value !== 'boolean') continue;
			if (literals[path] !== value) {
				problems.push({
					message: `${locale}: literal mismatch at ${path} (${String(value)} !== ${String(literals[path])})`,
				});
			}
		}

		for (const [path, text] of Object.entries(referenceStrings)) {
			const translated = strings[path];
			if (typeof translated !== 'string') continue;
			if (placeholders(text) !== placeholders(translated)) {
				problems.push({
					message: `${locale}: ICU placeholder mismatch at ${path} (${placeholders(text) || 'none'} !== ${placeholders(translated) || 'none'})`,
				});
			}
		}

		for (const [path, text] of Object.entries(strings)) {
			if (text.trim() === '') {
				problems.push({message: `${locale}: empty string at ${path}`});
			}
			if (/TODO|FIXME|lorem ipsum/i.test(text)) {
				problems.push({message: `${locale}: leftover placeholder copy at ${path}`});
			}
		}
	}

	for (const [path, text] of Object.entries(referenceStrings)) {
		if (text.trim() === '') problems.push({message: `${REFERENCE}: empty string at ${path}`});
		if (/TODO|FIXME|lorem ipsum/i.test(text)) {
			problems.push({message: `${REFERENCE}: leftover placeholder copy at ${path}`});
		}
	}

	return problems;
}

/** Convenience: number of translated strings in a catalogue. */
export function stringCount(locale: Locale): number {
	return Object.keys(stringLeaves(readCatalogue(locale))).length;
}

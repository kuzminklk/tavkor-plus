/**
 * Dependency-free image header readers.
 *
 * The audit that produced `src/content/media.ts` recorded intrinsic width and
 * height for every plate; these helpers re-read the actual WebP/PNG headers so
 * the tests can prove the manifest and the committed files agree. No image
 * library is used and no new dependency is installed.
 */

import {existsSync, readFileSync, statSync} from 'node:fs';
import {join} from 'node:path';
import {ROOT} from './fs';

export type ImageSize = {width: number; height: number};

/** Reads the canvas size from a WebP header (VP8, VP8L or VP8X). */
export function readWebpSize(buffer: Buffer): ImageSize | null {
	if (buffer.length < 30) return null;
	if (buffer.toString('ascii', 0, 4) !== 'RIFF') return null;
	if (buffer.toString('ascii', 8, 12) !== 'WEBP') return null;
	const chunk = buffer.toString('ascii', 12, 16);
	if (chunk === 'VP8X') {
		return {width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3)};
	}
	if (chunk === 'VP8 ') {
		// Lossy: 3-byte frame tag, then the 9d 01 2a keyframe start code.
		if (buffer[23] !== 0x9d || buffer[24] !== 0x01 || buffer[25] !== 0x2a) return null;
		return {
			width: buffer.readUInt16LE(26) & 0x3fff,
			height: buffer.readUInt16LE(28) & 0x3fff,
		};
	}
	if (chunk === 'VP8L') {
		// Lossless: signature 0x2f, then packed 14-bit width-1 / height-1.
		if (buffer[20] !== 0x2f) return null;
		const bits = buffer.readUInt32LE(21);
		return {width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1};
	}
	return null;
}

/** Reads the IHDR size from a PNG header. */
export function readPngSize(buffer: Buffer): ImageSize | null {
	if (buffer.length < 24) return null;
	const signature = buffer.subarray(0, 8);
	const expected = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	if (!signature.equals(expected)) return null;
	if (buffer.toString('ascii', 12, 16) !== 'IHDR') return null;
	return {width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20)};
}

export type PublicImage = {
	/** Path under public, e.g. `/images/projects/azs-77-senitsy/cover.webp`. */
	publicPath: string;
	/** Absolute filesystem path. */
	path: string;
	size: ImageSize | null;
	bytes: number;
};

/** Inspects an image referenced by a public URL path. */
export function inspectPublicImage(publicPath: string): PublicImage | null {
	if (!publicPath.startsWith('/')) throw new Error(`Expected a public path, got "${publicPath}"`);
	const path = join(ROOT, 'public', publicPath);
	if (!existsSync(path)) return null;
	const buffer = readFileSync(path);
	const size = publicPath.endsWith('.png')
		? readPngSize(buffer)
		: publicPath.endsWith('.webp')
			? readWebpSize(buffer)
			: null;
	return {publicPath, path, size, bytes: statSync(path).size};
}

/** `foo.webp` → `foo-900.webp`, the responsive sibling built by the media script. */
export function smallVariant(publicPath: string): string {
	return publicPath.replace(/\.webp$/, '-900.webp');
}

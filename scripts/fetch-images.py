#!/usr/bin/env python3
"""Build the locally committed WebP photography from the selection manifest.

`docs/content/image-selection.json` is the single source of truth: for every
plate it records the public source URL on tavkor.by, the project/gallery order,
the output path and any deliberate crop. This script:

1. downloads each selected source photograph into `.cache/source-images/`
   (git-ignored; skipped when already cached);
2. applies the offline «warm documentary» grade from `docs/design/brief.md`
   (warm highlights, −14.5 % saturation, +6 % contrast, ink-black shadows at
   #141210) — the grade is baked into the file, never a CSS filter;
3. exports two WebP files per plate, both metadata-stripped:
   * large — max width 2000 px, quality 80, budget < 350 KiB;
   * small — max width 900 px, quality 78, budget < 120 KiB, `-900.webp` sibling.
   Both variants always exist so `Plate` can build its srcSet predictably;
4. regenerates `src/content/media.ts` with the real intrinsic dimensions of the
   large plates, so components can reserve space without layout shift.

Usage:
    python3 scripts/fetch-images.py            # build missing plates, write media.ts
    python3 scripts/fetch-images.py --force    # re-encode every plate
    python3 scripts/fetch-images.py --check    # verify outputs only, no network

Never commit `.cache/` or the downloaded originals — only the generated WebP
plates under `public/images/` are committed.
"""

from __future__ import annotations

import io
import json
import os
import re
import sys
import time
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, "docs/content/image-selection.json")
CACHE = os.path.join(ROOT, ".cache/source-images")
IMAGES = os.path.join(ROOT, "public", "images")
MEDIA_TS = os.path.join(ROOT, "src/content/media.ts")

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 TavkorPlusSite/1.0"
)
REQUEST_DELAY = 0.15  # be polite to the company's shared hosting

# ── photo grade ──────────────────────────────────────────────────────────────
# Values from docs/design/brief.md §2 "Photo grade".
WARM = (1.03, 1.01, 0.985)  # highlights warm: +3 % red, +1 % green, −1.5 % blue
SATURATION = 0.855  # −14.5 % saturation (brief: −12…−18 %)
CONTRAST = 1.06  # slight contrast lift
BLACK_POINT = (20, 18, 16)  # --fg #141210, ink-black instead of #000

LARGE = {"max_width": 2000, "quality": 80, "budget_kb": 350}
SMALL = {"max_width": 900, "quality": 78, "budget_kb": 120}
TOTAL_BUDGET_MB = 30


def clamp_byte(value: float) -> int:
    return 0 if value < 0 else (255 if value > 255 else int(round(value)))


def apply_grade(image: Image.Image) -> Image.Image:
    """Warm, slightly desaturated documentary grade, baked into the pixels."""
    # 1. warm highlights per channel
    warm = Image.merge(
        "RGB",
        [channel.point([clamp_byte(i * factor) for i in range(256)]) for channel, factor in zip(image.split(), WARM)],
    )
    # 2. desaturate toward luminance
    grey = warm.convert("L").convert("RGB")
    desaturated = Image.blend(grey, warm, SATURATION)
    # 3. contrast lift around mid-grey + 4. black point at #141210 (not pure #000)
    tables = []
    for channel, floor in zip(desaturated.split(), BLACK_POINT):
        lut = []
        for value in range(256):
            lifted = (value / 255.0 - 0.5) * CONTRAST + 0.5
            lifted = min(1.0, max(0.0, lifted))
            lut.append(clamp_byte(floor + lifted * (255 - floor)))
        tables.append(lut)
    return Image.merge("RGB", [channel.point(lut) for channel, lut in zip(desaturated.split(), tables)])


def crop_box(image: Image.Image, crop: dict | None) -> Image.Image:
    """Apply the optional fractional crop recorded in the manifest."""
    if not crop:
        return image
    left = round(image.width * crop.get("left", 0))
    top = round(image.height * crop.get("top", 0))
    right = image.width - round(image.width * crop.get("right", 0))
    bottom = image.height - round(image.height * crop.get("bottom", 0))
    return image.crop((left, top, right, bottom))


def resize_to_width(image: Image.Image, max_width: int) -> Image.Image:
    if image.width <= max_width:
        return image
    height = round(image.height * max_width / image.width)
    return image.resize((max_width, height), Image.LANCZOS)


def encode_with_budget(image: Image.Image, path: str, spec: dict) -> tuple[int, int, int]:
    """Encode WebP within a byte budget; returns (width, height, quality used)."""
    limit = spec["budget_kb"] * 1024
    candidate = image
    quality = spec["quality"]
    for shrink in range(6):
        for quality in range(spec["quality"], 59, -4):
            buffer = io.BytesIO()
            candidate.save(buffer, "WEBP", quality=quality, method=6)
            if buffer.tell() <= limit:
                os.makedirs(os.path.dirname(path), exist_ok=True)
                with open(path, "wb") as handle:
                    handle.write(buffer.getvalue())
                return candidate.width, candidate.height, quality
        candidate = candidate.resize(
            (round(candidate.width * 0.85), round(candidate.height * 0.85)), Image.LANCZOS
        )
    raise RuntimeError(f"could not reach {spec['budget_kb']} KiB for {path}")


# ── source download ──────────────────────────────────────────────────────────
def safe_name(value: str) -> str:
    return re.sub(r"[^\w.\-]+", "_", value)[:120]


def cache_path(source_key: str, index: int, url: str) -> str:
    return os.path.join(CACHE, safe_name(source_key), f"{index:03d}__{safe_name(os.path.basename(url))}")


def download(url: str, destination: str) -> str:
    if os.path.exists(destination) and os.path.getsize(destination) > 2048:
        return destination
    os.makedirs(os.path.dirname(destination), exist_ok=True)
    for attempt in range(4):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=60) as response:
                data = response.read()
            if len(data) < 2048:
                raise ValueError(f"body too small ({len(data)} bytes)")
            tmp = destination + ".part"
            with open(tmp, "wb") as handle:
                handle.write(data)
            os.replace(tmp, destination)
            time.sleep(REQUEST_DELAY)
            return destination
        except Exception as exc:  # noqa: BLE001
            if attempt == 3:
                raise RuntimeError(f"could not download {url}: {exc}") from exc
            time.sleep(1.5 * (attempt + 1))
    raise AssertionError("unreachable")


# ── plates ───────────────────────────────────────────────────────────────────
def collect_plates(manifest: dict) -> list[dict]:
    plates = []
    for slug, project in manifest["projects"].items():
        plates.append(
            {
                "kind": "project",
                "slug": slug,
                "role": "cover",
                "entry": project["cover"],
                "source_key": project["sourceKey"],
            }
        )
        for offset, entry in enumerate(project["gallery"], 1):
            plates.append(
                {
                    "kind": "project",
                    "slug": slug,
                    "role": f"{offset:02d}",
                    "entry": entry,
                    "source_key": project["sourceKey"],
                }
            )
    for entry in manifest["editorial"]:
        plates.append(
            {
                "kind": "editorial",
                "slug": entry["project"],
                "role": entry["output"].rsplit("/", 1)[-1].removesuffix(".webp"),
                "entry": entry,
                "source_key": entry["sourceKey"],
            }
        )
    return plates


def build_plate(plate: dict, force: bool) -> dict:
    entry = plate["entry"]
    large_path = os.path.join(IMAGES, entry["output"])
    small_path = large_path.removesuffix(".webp") + "-900.webp"
    if not force and os.path.exists(large_path) and os.path.exists(small_path):
        with Image.open(large_path) as existing:
            return {"large": large_path, "small": small_path, "width": existing.width, "height": existing.height, "skipped": True}

    source_index = entry["sourceIndex"]
    source_key = plate["source_key"] or entry["sourceKey"]
    cached = download(entry["source"], cache_path(source_key, source_index, entry["source"]))
    with Image.open(cached) as opened:
        if opened.format not in ("JPEG", "PNG", "WEBP"):
            raise RuntimeError(f"unsupported source format {opened.format} for {entry['source']}")
        original = opened.convert("RGB")

    graded = apply_grade(crop_box(original, entry.get("crop")))
    large = resize_to_width(graded, LARGE["max_width"])
    large_width, large_height, large_quality = encode_with_budget(large, large_path, LARGE)

    small = resize_to_width(graded, SMALL["max_width"])
    encode_with_budget(small, small_path, SMALL)

    return {
        "large": large_path,
        "small": small_path,
        "width": large_width,
        "height": large_height,
        "quality": large_quality,
        "skipped": False,
    }


# ── media.ts ─────────────────────────────────────────────────────────────────
HEADER = """/**
 * Local media manifest. Photography is the company's own documentary material
 * from its public tavkor.by project pages, re-encoded to WebP and graded offline
 * by `scripts/fetch-images.py`; the selection is recorded in
 * `docs/content/image-selection.json` and the provenance in
 * `docs/design/image-credits.md`.
 *
 * Every `src` has a `-900.webp` sibling (same path, `.webp` → `-900.webp`) for
 * `Plate`-style responsive `srcSet`. `width`/`height` are the intrinsic
 * dimensions of the large plate, so components can reserve space and avoid
 * layout shift.
 *
 * This file is generated from the build; edit the selection manifest instead.
 */

export type MediaImage = {
\t/** Path under `public/`. */
\tsrc: string;
\twidth: number;
\theight: number;
\t/** Unused: pages compose localized alt text from project titles. */
\talt?: string;
};
"""


def ts_string(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


def media_image_literal(src: str, width: int, height: int, indent: str = "\t\t") -> str:
    return f"{indent}{{src: {ts_string(src)}, width: {width}, height: {height}}},"


def write_media_ts(manifest: dict, dimensions: dict[str, dict]) -> str:
    lines = [HEADER, ""]
    lines.append("/** Per-project galleries: cover first, then documentary plates. */")
    lines.append("export const projectGalleries: Record<string, readonly MediaImage[]> = {")
    for slug, project in manifest["projects"].items():
        lines.append(f"\t{ts_string(slug)}: [")
        for role in ["cover"] + [f"{n:02d}" for n in range(1, len(project["gallery"]) + 1)]:
            output = project["cover"]["output"] if role == "cover" else project["gallery"][int(role) - 1]["output"]
            meta = dimensions[output]
            lines.append(media_image_literal("/images/" + output, meta["width"], meta["height"]))
        lines.append("\t],")
    lines.append("};")
    lines.append("")
    lines.append("/** Hero and editorial plates used by sections (not tied to one project page). */")
    lines.append("export const editorialImages: Record<string, MediaImage> = {")
    for entry in manifest["editorial"]:
        key = entry["output"].rsplit("/", 1)[-1].removesuffix(".webp")
        meta = dimensions[entry["output"]]
        lines.append(
            f"\t{ts_string(key)}: {{src: {ts_string('/images/' + entry['output'])}, width: {meta['width']}, height: {meta['height']}}},"
        )
    lines.append("};")
    lines.append("")
    lines.append("export function projectCover(slug: string): MediaImage | undefined {")
    lines.append("\treturn projectGalleries[slug]?.[0];")
    lines.append("}")
    lines.append("")
    lines.append("export function projectGallery(slug: string): readonly MediaImage[] {")
    lines.append("\treturn projectGalleries[slug] ?? [];")
    lines.append("}")
    lines.append("")
    content = "\n".join(lines)
    if not os.path.exists(MEDIA_TS) or open(MEDIA_TS, encoding="utf-8").read() != content:
        with open(MEDIA_TS, "w", encoding="utf-8") as handle:
            handle.write(content)
        return "written"
    return "unchanged"


# ── verification ─────────────────────────────────────────────────────────────
def check(manifest: dict, dimensions: dict[str, dict]) -> int:
    problems: list[str] = []
    total = 0
    for output, meta in dimensions.items():
        large = os.path.join(IMAGES, output)
        small = large.removesuffix(".webp") + "-900.webp"
        for path, spec in ((large, LARGE), (small, SMALL)):
            if not os.path.exists(path):
                problems.append(f"missing {path}")
                continue
            size = os.path.getsize(path)
            total += size
            stream = io.BytesIO(open(path, "rb").read())
            stream.seek(0)
            with Image.open(stream) as image:
                if image.format != "WEBP":
                    problems.append(f"{path}: not WebP")
                if image.width > spec["max_width"]:
                    problems.append(f"{path}: width {image.width} > {spec['max_width']}")
                if image.info.get("exif") or image.info.get("icc_profile"):
                    problems.append(f"{path}: metadata not stripped")
            if size > spec["budget_kb"] * 1024:
                problems.append(f"{path}: {size / 1024:.0f} KiB > {spec['budget_kb']} KiB budget")
        if meta["width"] > 900:
            with Image.open(small) as small_image:
                expected = round(meta["width"] * small_image.height / meta["height"])
                if abs(small_image.width - expected) > 2:
                    problems.append(f"{small}: unexpected width {small_image.width} (large {meta['width']}x{meta['height']})")
    plate_count = sum(1 + len(p["gallery"]) for p in manifest["projects"].values()) + len(manifest["editorial"])
    files = len(dimensions) * 2
    print(f"{files} files for {plate_count} plates, {total / 1e6:.2f} MB on disk (budget {TOTAL_BUDGET_MB} MB)")
    if total > TOTAL_BUDGET_MB * 1024 * 1024:
        problems.append(f"public/images exceeds {TOTAL_BUDGET_MB} MB")
    if problems:
        print(f"\n{len(problems)} PROBLEM(S):")
        for problem in problems:
            print(" -", problem)
        return 1
    print("all plates verified: dimensions, budgets, -900 siblings, metadata stripped")
    return 0


def main() -> int:
    args = set(sys.argv[1:])
    force = "--force" in args
    check_only = "--check" in args
    manifest = json.load(open(MANIFEST, encoding="utf-8"))
    plates = collect_plates(manifest)

    if check_only:
        dimensions: dict[str, dict] = {}
        for plate in plates:
            output = plate["entry"]["output"]
            large = os.path.join(IMAGES, output)
            small = large.removesuffix(".webp") + "-900.webp"
            if not os.path.exists(large):
                print(f"missing {large}")
                return 1
            with Image.open(large) as image:
                dimensions[output] = {"width": image.width, "height": image.height}
        status = write_media_ts(manifest, dimensions)
        print(f"media.ts {status}")
        return check(manifest, dimensions)

    dimensions = {}
    built = skipped = 0
    for number, plate in enumerate(plates, 1):
        result = build_plate(plate, force)
        output = plate["entry"]["output"]
        dimensions[output] = {"width": result["width"], "height": result["height"]}
        if result["skipped"]:
            skipped += 1
        else:
            built += 1
            print(
                f"[{number:3d}/{len(plates)}] {output:52s} {result['width']}x{result['height']} q{result['quality']}"
            )
    status = write_media_ts(manifest, dimensions)
    print(f"\n{len(plates)} plates: {built} encoded, {skipped} already up to date; media.ts {status}")
    return check(manifest, dimensions)


if __name__ == "__main__":
    raise SystemExit(main())

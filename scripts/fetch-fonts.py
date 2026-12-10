#!/usr/bin/env python3
"""Vendor the self-hosted webfonts from Google Fonts.

The site never loads fonts from a CDN at runtime: this script downloads the
WOFF2 files once and writes them into `public/fonts/`. Re-running it is safe and
idempotent; only bytes that changed are rewritten.

Families and subsets (see docs/design/brief.md and docs/design/typography.md):

* Playfair Display  — display / wordmark / headings (weights 400, 500, 700 and
  italic 400), Cyrillic and Latin subsets.
* Golos Text        — body and interface, variable weight 400–900, Cyrillic and
  Latin subsets.
* JetBrains Mono    — labels, captions, catalogue numbers, variable weight
  400–700, Cyrillic and Latin subsets.

Google Fonts serves these families as variable fonts; the Playfair Display
normal files for weights 400/500/700 are the same variable file repeated under
the three requested weight file names (the @font-face weight descriptor in
`src/styles/fonts.css` selects the instance). Identical bytes are therefore
deduplicated in git.

Usage:
    python3 scripts/fetch-fonts.py            # download + verify
    python3 scripts/fetch-fonts.py --check    # verify files already on disk only

Verification checks the WOFF2 magic bytes and, when `fonttools` with `brotli` is
available, decodes each font and asserts that the requested subset really
contains the Cyrillic and Latin characters the site needs (including Belarusian
Ў/ў and І/і). Exits non-zero on any failed check.
"""

from __future__ import annotations

import hashlib
import io
import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS_DIR = os.path.join(ROOT, "public", "fonts")

UA = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)
CSS_URL = "https://fonts.googleapis.com/css2"

SUBSETS = ("cyrillic", "latin")

# Each family: CSS family name, query suffix and output file pattern.
FAMILIES = [
    {
        "key": "playfair-display",
        "css": "family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400",
        "styles": [
            ("normal", "400", "400"),
            ("normal", "500", "500"),
            ("normal", "700", "700"),
            ("italic", "400", "italic-400"),
        ],
        "variable": False,
    },
    {
        "key": "golos-text",
        "css": "family=Golos+Text:wght@400..900",
        "styles": [("normal", "400 900", "")],
        "variable": True,
    },
    {
        "key": "jetbrains-mono",
        "css": "family=JetBrains+Mono:wght@400..700",
        "styles": [("normal", "400 700", "")],
        "variable": True,
    },
]

# The OFL text and copyright notice of each family, vendored next to the fonts.
LICENCES = [
    ("Playfair Display", "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/OFL.txt"),
    ("Golos Text", "https://raw.githubusercontent.com/google/fonts/main/ofl/golostext/OFL.txt"),
    ("JetBrains Mono", "https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt"),
]
LICENCE_PATH = os.path.join(FONTS_DIR, "OFL.txt")
LICENCE_CACHE = os.path.join(ROOT, ".cache", "font-licences")
LICENCE_HEADER = """Font licences — Tavkor Plus self-hosted webfonts
=================================================

The WOFF2 files in this directory are Cyrillic and Latin subsets of three
Google Fonts families, fetched by `scripts/fetch-fonts.py`. Playfair Display,
Golos Text and JetBrains Mono are all licensed under the SIL Open Font License,
Version 1.1. The copyright notices below and the licence text that follows are
vendored with the fonts as the OFL requires.

Vendored files:
  playfair-display-{cyrillic,latin}-{400,500,700,italic-400}.woff2
  golos-text-{cyrillic,latin}.woff2
  jetbrains-mono-{cyrillic,latin}.woff2

"""

# Characters that must be present in the corresponding subset file.
# Google Fonts splits a family across unicode-range subsets: «» — · live in the
# Latin subset (U+00AB, U+00BB, U+2014, U+00B7), № lives in the Cyrillic subset
# (U+2116). A browser falls back between the sibling subset files, so the pair
# together must cover everything the site sets.
REQUIRED = {
    "cyrillic": "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯабвгдеёжзийклмнопрстуфхцчшщъыьэюяІіЎў№",
    "latin": "AaBbCcZz0123456789«»—·",
}


def fetch(url: str, binary: bool = False) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as response:
        data = response.read()
    return data if binary else data  # bytes either way


def parse_font_faces(css: str) -> list[dict[str, str]]:
    """Return the @font-face blocks of a Google Fonts CSS response."""
    blocks = re.findall(r"@font-face\s*\{(.*?)\}", css, flags=re.S)
    faces = []
    for block in blocks:
        face = {
            "style": (re.search(r"font-style:\s*([^;]+);", block) or [None, "normal"])[1].strip(),
            "weight": (re.search(r"font-weight:\s*([^;]+);", block) or [None, "400"])[1].strip(),
            "url": (re.search(r"url\((https://[^)]+\.woff2)\)", block) or [None, ""])[1],
            "unicode_range": (
                re.search(r"unicode-range:\s*([^;]+);", block) or [None, ""]
            )[1].strip(),
        }
        faces.append(face)
    return faces


def subset_of(unicode_range: str) -> str | None:
    """Classify a Google Fonts unicode-range line into our two subsets."""
    if "U+0400-045F" in unicode_range or "U+0301, U+0400" in unicode_range:
        return "cyrillic"
    if "U+0000-00FF" in unicode_range:
        return "latin"
    return None


def style_and_weight(faces: list[dict[str, str]]) -> dict[tuple[str, str], dict[str, str]]:
    out: dict[tuple[str, str], dict[str, str]] = {}
    for face in faces:
        subset = subset_of(face["unicode_range"])
        if subset is None:
            continue
        out.setdefault((face["style"], face["weight"]), {})[subset] = face["url"]
    return out


def verify(path: str, subset: str) -> tuple[bool, str]:
    """Validate WOFF2 magic and (when available) the decoded cmap coverage."""
    if not os.path.exists(path):
        return False, "missing"
    data = open(path, "rb").read()
    if not data.startswith(b"wOF2"):
        return False, "not a WOFF2 file (bad magic)"
    if len(data) < 4096:
        return False, f"suspiciously small ({len(data)} bytes)"

    try:
        from fontTools.ttLib import TTFont  # type: ignore
    except Exception:  # noqa: BLE001 - optional deep check
        return True, f"ok ({len(data)} bytes, magic only; fonttools not installed)"

    try:
        font = TTFont(io.BytesIO(data))
        cmap = font.getBestCmap()
        cmap = cmap or {}
        missing = [ch for ch in REQUIRED[subset] if ord(ch) not in cmap]
    except Exception as exc:  # noqa: BLE001
        return False, f"fonttools could not decode: {exc}"
    if missing:
        return False, "missing glyphs: " + "".join(missing)
    return True, f"ok ({len(data)} bytes, {len(REQUIRED[subset])} required glyphs present)"


def output_name(family: dict, style: str, weight: str, suffix: str, subset: str) -> str:
    key = family["key"]
    if family["variable"]:
        return f"{key}-{subset}.woff2"
    return f"{key}-{subset}-{suffix}.woff2"


def vendor_licences(write: bool) -> None:
    """Write public/fonts/OFL.txt: three copyright notices + one OFL 1.1 text."""
    os.makedirs(LICENCE_CACHE, exist_ok=True)
    notices: list[str] = []
    licence_tail = ""
    marker = "This Font Software is licensed under the SIL Open Font License"
    for family, url in LICENCES:
        cached = os.path.join(LICENCE_CACHE, family.replace(" ", "-").lower() + ".txt")
        if not os.path.exists(cached) and not write:
            continue
        if not os.path.exists(cached):
            request = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(request, timeout=60) as response:
                data = response.read().decode("utf-8")
            with open(cached, "w", encoding="utf-8") as handle:
                handle.write(data)
        text = open(cached, encoding="utf-8").read()
        if marker not in text:
            raise SystemExit(f"unexpected OFL text for {family}")
        preamble, tail = text.split(marker, 1)
        notices.append(f"--- {family} " + "-" * (74 - len(family)) + "\n\n" + preamble.strip())
        if not licence_tail:
            licence_tail = marker + tail
    if not notices:
        return
    content = (
        LICENCE_HEADER
        + "\n\n".join(notices)
        + "\n\n"
        + "=" * 80
        + "\n"
        + licence_tail.strip()
        + "\n"
    )
    if not os.path.exists(LICENCE_PATH) or open(LICENCE_PATH, encoding="utf-8").read() != content:
        with open(LICENCE_PATH, "w", encoding="utf-8") as handle:
            handle.write(content)


def main() -> int:
    check_only = "--check" in sys.argv
    os.makedirs(FONTS_DIR, exist_ok=True)
    failures: list[str] = []
    written = 0
    total = 0

    for family in FAMILIES:
        css_url = f"{CSS_URL}?{family['css']}&display=swap"
        if check_only:
            faces: list[dict[str, str]] = []
        else:
            css = fetch(css_url).decode("utf-8")
            faces = parse_font_faces(css)
            if not faces:
                failures.append(f"{family['key']}: no @font-face blocks in Google CSS")
                continue
        by_style = style_and_weight(faces) if faces else {}

        for style, weight, suffix in family["styles"]:
            if family["variable"]:
                face_by_subset = by_style.get((style, weight), {})
                if not face_by_subset:
                    # Variable families advertise the range; find any normal block.
                    for (block_style, block_weight), mapping in by_style.items():
                        if block_style == style:
                            face_by_subset = mapping
                            break
            else:
                face_by_subset = by_style.get((style, weight), {})

            for subset in SUBSETS:
                name = output_name(family, style, weight, suffix, subset)
                path = os.path.join(FONTS_DIR, name)
                if not check_only:
                    url = face_by_subset.get(subset)
                    if not url:
                        failures.append(f"{name}: no {subset} file in Google CSS")
                        continue
                    data = fetch(url, binary=True)
                    if not os.path.exists(path) or open(path, "rb").read() != data:
                        with open(path, "wb") as handle:
                            handle.write(data)
                        written += 1
                    total += len(data)
                ok, note = verify(path, subset)
                digest = hashlib.sha256(open(path, "rb").read()).hexdigest()[:12] if os.path.exists(path) else "-"
                print(f"{'OK  ' if ok else 'FAIL'} {name:48s} {note:58s} sha256:{digest}")
                if not ok:
                    failures.append(f"{name}: {note}")

    vendor_licences(write=not check_only)
    if os.path.exists(LICENCE_PATH):
        print(f"OK   OFL.txt{' ' * 46} {os.path.getsize(LICENCE_PATH)} bytes, SIL OFL 1.1 notices + text")
    else:
        failures.append("public/fonts/OFL.txt: missing")

    if failures:
        print("\nFAILURES:")
        for failure in failures:
            print(" -", failure)
        return 1
    verb = "verified" if check_only else f"verified ({written} file(s) written)"
    print(f"\nAll font files {verb}; {total / 1024:.1f} KiB downloaded on this run.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

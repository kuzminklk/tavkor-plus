#!/usr/bin/env python3
"""Generate the raster brand assets: favicon, app icons and per-locale OG cards.

Everything here is generated, never fetched at runtime and never hand-edited:
`public/favicon.svg`, `public/icon.png` (512×512), `public/apple-icon.png`
(180×180) and `public/og/{ru,be,en}.png` (1200×630).

The mark is a stylized version of the company's original skyline monogram:
three black slabs with bevelled rooftops, two red slots and a hairline ground.
Favicons and app icons are the paper monogram stamped on the brand black.
The OG cards are a paper-and-ink composition: the «ТАВКОР» wordmark set in
Playfair Display with the «ПЛЮС» coda and the brand rule in the company's red,
a framed plate of the company's own documentary photography (one strong project,
captioned with its catalogue number), a locale-specific company line and a mono
footer with the legal name, UNP and founding year.

Fonts are the same SIL OFL families the site self-hosts (Playfair Display, Golos
Text, JetBrains Mono). The script downloads their variable TTFs into the
git-ignored `.cache/fonts/` directory when missing; the rendered PNGs/SVG are
committed.

Usage:
    python3 scripts/generate-brand-assets.py
"""

from __future__ import annotations

import os
import urllib.request

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
OG_DIR = os.path.join(PUBLIC, "og")
FONT_CACHE = os.path.join(ROOT, ".cache/fonts")
PLATE_SOURCE = os.path.join(PUBLIC, "images/editorial/hero.webp")

# Brand palette — mirrors src/styles/tokens.css. Raster assets may not read CSS
# variables, so the values are repeated here once, on purpose.
PAPER = (239, 235, 225)  # #EFEBE1
PAPER_TYPE = (241, 237, 228)  # #F1EDE4 — type/paper on the black stamp
PAPER_LIFT = (246, 242, 233)  # #F6F2E9
INK = (20, 18, 16)  # #141210
INK_SOFT = (87, 82, 74)  # #57524A
INK_DIM = (138, 131, 120)  # #8A8378
BLACK = (11, 10, 9)  # #0B0A09 — the brand black
RED = (227, 6, 19)  # #E30613 — the company's red
RED_LIFT = (255, 75, 69)  # #FF4B45 — red for dark surfaces

USER_AGENT = "TavkorPlusSite/1.0 (static brand asset generation)"

FONTS = {
    "playfair": (
        "https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf",
        "PlayfairDisplay[wght].ttf",
    ),
    "golos": (
        "https://raw.githubusercontent.com/google/fonts/main/ofl/golostext/GolosText%5Bwght%5D.ttf",
        "GolosText[wght].ttf",
    ),
    "mono": (
        "https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf",
        "JetBrainsMono[wght].ttf",
    ),
}

LOCALE_LINES = {
    "ru": "Генеральный подрядчик · Волковыск — Минск",
    "be": "Генеральны падрадчык · Ваўкавыск — Мінск",
    "en": "General contractor · Volkovysk — Minsk",
}

# The hero plate: AZS № 11 in Brest, catalogue number 13, reconstructed in 2023.
PLATE_CAPTION = "13 / AZS-11 / 2023"


def ensure_fonts() -> dict[str, str]:
    os.makedirs(FONT_CACHE, exist_ok=True)
    paths: dict[str, str] = {}
    for key, (url, filename) in FONTS.items():
        path = os.path.join(FONT_CACHE, filename)
        if not os.path.exists(path) or os.path.getsize(path) < 4096:
            print(f"downloading {filename} …")
            request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(request, timeout=60) as response:
                data = response.read()
            with open(path, "wb") as handle:
                handle.write(data)
        paths[key] = path
    return paths


def font(paths: dict[str, str], family: str, size: int, weight: int | None = None) -> ImageFont.FreeTypeFont:
    loaded = ImageFont.truetype(paths[family], size)
    if weight is not None:
        loaded.set_variation_by_axes([weight])
    return loaded


def text_width(draw: ImageDraw.ImageDraw, text: str, use_font: ImageFont.FreeTypeFont, tracking: float = 0.0) -> float:
    if tracking:
        widths = [draw.textlength(char, font=use_font) for char in text]
        return sum(widths) + tracking * (len(text) - 1)
    return draw.textlength(text, font=use_font)


def draw_tracked(
    draw: ImageDraw.ImageDraw,
    x: float,
    baseline: float,
    text: str,
    use_font: ImageFont.FreeTypeFont,
    fill: tuple[int, int, int],
    tracking: float = 0.0,
) -> float:
    """Draw text with letter tracking, positioned by baseline; returns end x."""
    cursor = x
    for char in text:
        draw.text((cursor, baseline), char, font=use_font, fill=fill, anchor="ls")
        cursor += draw.textlength(char, font=use_font) + tracking
    return cursor - tracking if text else x


def fit_font(
    paths: dict[str, str],
    family: str,
    weight: int | None,
    text: str,
    max_width: float,
    start: int,
    tracking: float = 0.0,
) -> ImageFont.FreeTypeFont:
    """Largest font size whose rendered width fits `max_width`."""
    measure = ImageDraw.Draw(Image.new("RGB", (8, 8)))
    size = start
    while size > 8:
        candidate = font(paths, family, size, weight)
        if text_width(measure, text, candidate, tracking) <= max_width:
            return candidate
        size -= 2
    return font(paths, family, 9, weight)


# ── favicon / icons ──────────────────────────────────────────────────────────
FAVICON_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Тавкор Плюс">
	<rect width="64" height="64" fill="#0B0A09"/>
	<g fill="#F1EDE4">
		<path d="M10 36h8v20h-8z"/>
		<path d="M22 56V22l10-10v44z"/>
		<path d="M36 56V30l10-8v34z"/>
	</g>
	<g fill="#E30613">
		<rect x="18.5" y="46" width="2.5" height="10"/>
		<rect x="32.5" y="40" width="2.5" height="16"/>
	</g>
	<path d="M6 58h52" stroke="#F1EDE4" stroke-width="2"/>
</svg>
"""


def render_icon(size: int, paths: dict[str, str]) -> Image.Image:
    """The paper monogram stamped on the brand black."""
    supersample = 4
    canvas = Image.new("RGB", (size * supersample, size * supersample), BLACK)
    draw = ImageDraw.Draw(canvas)
    mark_size = size * supersample * 0.76
    offset = (size * supersample - mark_size) / 2
    draw_mark_scaled(draw, offset, mark_size, PAPER_TYPE, RED)
    return canvas.resize((size, size), Image.LANCZOS)


def draw_mark_scaled(
    draw: ImageDraw.ImageDraw,
    offset: float,
    mark_size: float,
    slab: tuple[int, int, int],
    slot: tuple[int, int, int],
) -> None:
    """Draw the skyline mark into a box at `offset` with side `mark_size`."""
    unit = mark_size / 32.0

    def xy(x: float, y: float) -> tuple[float, float]:
        return (offset + x * unit, offset + y * unit)

    def slab_rect(x0: float, y0: float, x1: float, y1: float) -> None:
        draw.rectangle([xy(x0, y0), xy(x1, y1)], fill=slab)

    slab_rect(5, 18, 9, 28)  # short
    draw.polygon([xy(11, 28), xy(11, 11), xy(16, 6), xy(16, 28)], fill=slab)  # tall, bevelled
    draw.polygon([xy(18, 28), xy(18, 15), xy(23, 11), xy(23, 28)], fill=slab)  # medium, bevelled
    # Red slots (drawn last so they read as cuts between the slabs).
    draw.rectangle([xy(9.25, 23), xy(10.5, 28)], fill=slot)
    draw.rectangle([xy(16.25, 20), xy(17.5, 28)], fill=slot)
    ground = max(1, round(unit))
    draw.line([xy(3, 29), xy(29, 29)], fill=slab, width=ground)


# ── Open Graph cards ─────────────────────────────────────────────────────────
def treated_plate(width: int, height: int) -> Image.Image:
    """Load the hero plate and crop it to the frame's aspect ratio."""
    if not os.path.exists(PLATE_SOURCE):
        raise SystemExit(
            f"missing {PLATE_SOURCE}: run `python3 scripts/fetch-images.py` before generating OG cards"
        )
    with Image.open(PLATE_SOURCE) as opened:
        plate = opened.convert("RGB")
    target_ratio = width / height
    if plate.width / plate.height > target_ratio:
        new_width = round(plate.height * target_ratio)
        left = (plate.width - new_width) // 2
        plate = plate.crop((left, 0, left + new_width, plate.height))
    elif plate.width / plate.height < target_ratio:
        new_height = round(plate.width / target_ratio)
        top = (plate.height - new_height) // 2
        plate = plate.crop((0, top, plate.width, top + new_height))
    return plate.resize((width, height), Image.LANCZOS)


def crosshair(draw: ImageDraw.ImageDraw, x: float, y: float, arm: int = 7, colour: tuple[int, int, int] = INK_DIM) -> None:
    draw.line([(x - arm, y), (x + arm, y)], fill=colour, width=1)
    draw.line([(x, y - arm), (x, y + arm)], fill=colour, width=1)


def render_og(locale: str, paths: dict[str, str]) -> Image.Image:
    canvas = Image.new("RGB", (1200, 630), PAPER)
    draw = ImageDraw.Draw(canvas)
    margin = 72

    # ── right column: framed project plate with registration marks + caption ──
    plate_x, plate_y, plate_w, plate_h = 690, 128, 438, 328
    mat = 14
    frame = [plate_x, plate_y, plate_x + plate_w, plate_y + plate_h]
    draw.rectangle(frame, fill=PAPER_LIFT, outline=INK, width=1)
    photo = treated_plate(plate_w - mat * 2, plate_h - mat * 2)
    canvas.paste(photo, (plate_x + mat, plate_y + mat))
    draw.rectangle(
        [plate_x + mat, plate_y + mat, plate_x + mat + photo.width - 1, plate_y + mat + photo.height - 1],
        outline=INK,
        width=1,
    )
    for cx, cy in ((frame[0], frame[1]), (frame[2], frame[1]), (frame[0], frame[3]), (frame[2], frame[3])):
        crosshair(draw, cx, cy, arm=7)

    caption_font = font(paths, "mono", 15)
    caption_baseline = plate_y + plate_h + 30
    draw_tracked(draw, plate_x + 1, caption_baseline, PLATE_CAPTION, caption_font, INK_SOFT, tracking=1.6)
    label_font = font(paths, "mono", 12)
    draw_tracked(draw, plate_x + 1, caption_baseline + 22, "TAVKOR PLUS / FIELD PLATE", label_font, INK_DIM, tracking=1.6)

    # vertical hairline between the type column and the plate column
    draw.line([(660, margin - 8), (660, 630 - margin + 8)], fill=(205, 199, 188), width=1)

    # ── left column: kicker, wordmark, locale line ───────────────────────────
    draw.rectangle([margin, margin + 3, margin + 10, margin + 13], fill=RED)
    kicker = font(paths, "mono", 15)
    draw_tracked(draw, margin + 22, margin + 14, "THE BUILT CATALOGUE", kicker, INK_SOFT, tracking=2.6)

    wordmark = fit_font(paths, "playfair", 700, "ТАВКОР", 566, start=196)
    draw.text((margin - 4, 320), "ТАВКОР", font=wordmark, fill=INK, anchor="ls")

    plus = font(paths, "playfair", 52, 500)
    draw_tracked(draw, margin - 2, 392, "ПЛЮС", plus, RED, tracking=14)

    # Brand rule: a black hairline opened by the company's red.
    rule_y = 438
    draw.line([(margin, rule_y), (1200 - margin, rule_y)], fill=INK, width=1)
    draw.rectangle([margin, rule_y - 1, margin + 40, rule_y + 2], fill=RED)

    locale_font = fit_font(paths, "golos", 450, LOCALE_LINES[locale], 570, start=30)
    draw.text((margin - 1, 530), LOCALE_LINES[locale], font=locale_font, fill=INK_SOFT, anchor="ls")

    # ── footer: rule, legal line, founding year ──────────────────────────────
    footer_rule_y = 574
    draw.line([(margin, footer_rule_y), (1200 - margin, footer_rule_y)], fill=(205, 199, 188), width=1)
    footer = font(paths, "mono", 13)
    draw_tracked(draw, margin, 602, "ООО «ТАВКОР ПЛЮС» · UNP 590774183", footer, INK_SOFT, tracking=1.2)
    right_label = "EST. 2010"
    right_width = text_width(draw, right_label, footer, tracking=1.2)
    draw_tracked(draw, 1200 - margin - right_width, 602, right_label, footer, INK_SOFT, tracking=1.2)

    # the red spice again: a small marker in the plate caption row
    draw.rectangle([plate_x + plate_w - 8, caption_baseline + 6, plate_x + plate_w, caption_baseline + 18], fill=RED)

    return canvas


def main() -> int:
    paths = ensure_fonts()
    os.makedirs(OG_DIR, exist_ok=True)

    favicon_path = os.path.join(PUBLIC, "favicon.svg")
    with open(favicon_path, "w", encoding="utf-8") as handle:
        handle.write(FAVICON_SVG)

    icon = render_icon(512, paths)
    icon.save(os.path.join(PUBLIC, "icon.png"), optimize=True)
    apple = render_icon(180, paths)
    apple.save(os.path.join(PUBLIC, "apple-icon.png"), optimize=True)

    for locale in ("ru", "be", "en"):
        card = render_og(locale, paths)
        card.save(os.path.join(OG_DIR, f"{locale}.png"), optimize=True)

    for path in [
        favicon_path,
        os.path.join(PUBLIC, "icon.png"),
        os.path.join(PUBLIC, "apple-icon.png"),
        *[os.path.join(OG_DIR, f"{locale}.png") for locale in ("ru", "be", "en")],
    ]:
        print(f"{os.path.relpath(path, ROOT):32s} {os.path.getsize(path) / 1024:7.1f} KiB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

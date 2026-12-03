#!/usr/bin/env python3
"""Ikoner för Bildrutan: en bildruta med tredjedelslinjer och en punkt på höger tredjedel.
Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BG = (31, 94, 107)
PAPER = (251, 247, 239)
LINJE = (156, 195, 203)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    m = S * (0.26 if maskable else 0.19)  # säker zon
    x0, y0, x1, y1 = m, m * 1.18, S - m, S - m * 1.18
    d.rounded_rectangle([x0, y0, x1, y1], radius=S * 0.05, fill=PAPER)
    w = max(2, int(S * 0.014))
    for t in (1 / 3, 2 / 3):
        d.line([x0 + (x1 - x0) * t, y0, x0 + (x1 - x0) * t, y1], fill=LINJE, width=w)
        d.line([x0, y0 + (y1 - y0) * t, x1, y0 + (y1 - y0) * t], fill=LINJE, width=w)
    # motivet: en kotte-silhuett på höger tredjedelslinje, i bildens nedre del
    cx = x0 + (x1 - x0) * (2 / 3)
    cy = y0 + (y1 - y0) * 0.72
    r = S * 0.075
    d.ellipse([cx - r, cy - r * 2.4, cx + r, cy - r * 0.4], fill=BG)
    d.ellipse([cx - r * 0.95, cy - r * 1.1, cx + r * 0.95, cy + r * 0.9], fill=BG)
    im = im.resize((size, size), Image.LANCZOS)
    return im


def main():
    for n in (192, 512):
        draw(n).save(os.path.join(PUB, f"icon-{n}.png"))
    draw(512, True).save(os.path.join(PUB, "icon-maskable-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    print("ikoner klara")


if __name__ == "__main__":
    main()

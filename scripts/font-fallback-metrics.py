"""Compute metric overrides so a local fallback font occupies the same space as
IBM Plex Sans while the web font loads (prevents layout shift).

Usage: python3 -I scripts/font-fallback-metrics.py <plex.woff2> <fallback.ttf> [...]
Prints size-adjust / ascent-override / descent-override / line-gap-override.
"""
import sys
from fontTools.ttLib import TTFont

# Weighted sample: frequency-ordered English letters plus digits and space,
# close to what fontaine/capsize use for average width.
SAMPLE = "etaoinshrdlcumwfgypbvkjxqz" * 3 + "ETAOINSHRDLCUMWFGYPBVKJXQZ" + "0123456789" + " " * 12


def avg_width(font):
    cmap = font.getBestCmap()
    hmtx = font["hmtx"]
    upm = font["head"].unitsPerEm
    widths = [hmtx[cmap[ord(ch)]][0] for ch in SAMPLE if ord(ch) in cmap]
    return sum(widths) / len(widths) / upm


def main():
    web = TTFont(sys.argv[1])
    upm = web["head"].unitsPerEm
    hhea = web["hhea"]
    web_w = avg_width(web)
    for path in sys.argv[2:]:
        fb = TTFont(path)
        size_adjust = web_w / avg_width(fb)
        print(path)
        print(f"  size-adjust: {size_adjust * 100:.2f}%;")
        print(f"  ascent-override: {hhea.ascent / upm / size_adjust * 100:.2f}%;")
        print(f"  descent-override: {abs(hhea.descent) / upm / size_adjust * 100:.2f}%;")
        print(f"  line-gap-override: {hhea.lineGap / upm / size_adjust * 100:.2f}%;")


if __name__ == "__main__":
    main()

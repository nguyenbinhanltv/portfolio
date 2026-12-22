"""Cuts the font down to what the pages use: 90 KB become 28 KB.

    uv run --with fonttools --with brotli scripts/cut-font.py

Run it again after an update of @fontsource-variable/archivo, or when src/styles/site.css asks for a
weight or width outside of AXES. Characters outside of KEPT still come from the full files.
"""

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SOURCE = "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2"
CUT = "src/fonts/archivo.woff2"
# Least, normal and most.
AXES = {"wght": (300, 400, 500), "wdth": (100, 100, 125)}
# The same list stands behind unicode-range in src/styles/site.css.
KEPT = [*range(0x20, 0x7F), 0xA0, 0xA9, 0xB7, 0xD7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026]
FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum"]

font = instancer.instantiateVariableFont(TTFont(SOURCE), AXES)
options = subset.Options(flavor="woff2", layout_features=FEATURES, name_IDs=["*"])
cutter = subset.Subsetter(options)
cutter.populate(unicodes=KEPT)
cutter.subset(font)
subset.save_font(font, CUT, options)

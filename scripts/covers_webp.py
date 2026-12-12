#!/usr/bin/env python3
"""Turn the PNG stills from build_covers.js into small WebP covers.

    python3 scripts/covers_webp.py [pngDir]

Writes konten/cover/<CODE>.webp (320x320, about 10 KB each).
"""
import pathlib
import re
import sys

from PIL import Image

SIZE = 320
src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/covers-png")
dst = pathlib.Path(__file__).resolve().parent.parent / "konten" / "cover"
dst.mkdir(parents=True, exist_ok=True)
n = 0
for png in sorted(src.glob("*.png")):
    if not re.fullmatch(r"[A-Z0-9]+-\d{4}", png.stem):
        continue
    im = Image.open(png).convert("RGB")
    w, h = im.size
    s = min(w, h)
    # Crop a little around the model so it fills the small tile.
    m = int(s * 0.08)
    im = im.crop(((w - s) // 2 + m, (h - s) // 2 + m, (w + s) // 2 - m, (h + s) // 2 - m))
    im = im.resize((SIZE, SIZE), Image.LANCZOS)
    im.save(dst / f"{png.stem}.webp", "WEBP", quality=78, method=6)
    n += 1
print(f"Wrote {n} covers to {dst}")

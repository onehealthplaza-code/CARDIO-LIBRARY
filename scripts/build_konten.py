"""Build konten.json (the list of finished content pages) and sitemap.xml from konten/*.html.

Each page must be named after its catalogue code, e.g. konten/HT-0003.html,
and that code must exist in data.json.  Run:  python scripts/build_konten.py .
With --check it only verifies that konten.json is up to date.
"""
import html, json, pathlib, re, sys

CODE = re.compile(r'^[A-Z0-9]+-\d{4}$')


def text(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def build(root):
    root = pathlib.Path(root)
    codes = {row[0] for row in json.loads((root / 'data.json').read_text('utf-8'))['items']}
    out, bad = [], []
    for p in sorted((root / 'konten').glob('*.html')):
        code = p.stem.upper()
        if not CODE.match(code) or code not in codes:
            bad.append(f'{p.name}: name must be a catalogue code that exists in data.json')
            continue
        src = p.read_text('utf-8')
        h1 = re.search(r'<h1[^>]*>(.*?)</h1>', src, re.S)
        if not h1:
            bad.append(f'{p.name}: no <h1> title')
            continue
        en = re.search(r'</h1>\s*<p class="en">(.*?)</p>', src, re.S)
        lede = re.search(r'<p class="lede">(.*?)</p>', src, re.S)
        page = {'code': code, 'file': f'konten/{p.name}', 'title': text(h1.group(1)),
                'en': text(en.group(1)) if en else '', 'desc': text(lede.group(1)) if lede else ''}
        if (p.parent / 'cover' / f'{code}.webp').is_file():  # made by scripts/build_covers.js
            page['cover'] = f'konten/cover/{code}.webp'
        out.append(page)
    if bad:
        sys.exit('\n'.join(bad))
    return json.dumps(out, ensure_ascii=False, indent=1) + '\n'


BASE = 'https://onehealthplaza-code.github.io/CARDIO-LIBRARY/'


def sitemap(pages, day):
    alt = ''.join(f'<xhtml:link rel="alternate" hreflang="{h}" href="{BASE}{f}"/>'
                  for h, f in (('id', ''), ('en', 'en.html'), ('x-default', '')))
    rows = [f'  <url><loc>{BASE}{f}</loc><lastmod>{day}</lastmod>\n    {alt}</url>' for f in ('', 'en.html')]
    rows += [f'  <url><loc>{BASE}{p["file"]}</loc><lastmod>{day}</lastmod></url>' for p in pages]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(rows) + '\n</urlset>\n')


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--check']
    root = pathlib.Path(args[0] if args else '.')
    new = build(root)
    target = root / 'konten.json'
    if '--check' in sys.argv:
        if not target.exists() or target.read_text('utf-8') != new:
            sys.exit('konten.json is out of date. Run: python scripts/build_konten.py .')
        print(f'konten.json OK ({len(json.loads(new))} pages)')
    else:
        import datetime
        target.write_text(new, 'utf-8')
        (root / 'sitemap.xml').write_text(sitemap(json.loads(new), datetime.date.today().isoformat()), 'utf-8')
        print(f'Wrote konten.json ({len(json.loads(new))} pages)')

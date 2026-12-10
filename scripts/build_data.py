"""Build or check the site's data.json.

  python scripts/build_data.py catalog/katalog.pdf data.json   # PDF -> data.json
  python scripts/build_data.py --check data.json               # validate only

The PDF must be the "Revised Curriculum Catalogue" layout: tables with the
columns No. | Catalogue code | Title | Format | Original audience | Curriculum level.
"""
import json, re, sys

LEVELS = ['L1 Public / Patient', 'L2 Foundational / Learner', 'L3 General Clinical / Team',
          'L4 Specialty / Advanced', 'L5 Research / Leadership',
          'Cross-level / International', 'Review audience assignment']
# category codes known to the site (app.js PARTS); a new code needs an app.js update
CATS = {'AN','EM','HS','FI','PF','IM','GE','PS','FR','CAD','HF','CM','VHD','AR','VA','HT','CHD',
        'DX','IC','EP','CS','PH','EM2','SP','RH','RS'}
CODE = re.compile(r'^[A-Z]+2?-\d{4}$')


def fail(msg):
    print('ERROR:', msg, file=sys.stderr)
    sys.exit(1)


def parse(pdf_path):
    import pdfplumber
    rows = []
    with pdfplumber.open(pdf_path) as pdf:
        for page in pdf.pages:
            for table in page.extract_tables():
                for r in table:
                    if not r or len(r) < 6 or not CODE.match((r[1] or '').strip()):
                        continue
                    c = [(x or '').replace('\n', ' ').strip() for x in r[:6]]
                    c[0] = c[0].replace(' ', '')
                    rows.append(c)
    if not rows:
        fail('no catalogue rows found in the PDF')
    nums = [int(r[0]) for r in rows if r[0].isdigit()]
    if len(nums) != len(rows) or nums != list(range(1, len(rows) + 1)):
        fail('catalogue numbers are missing or out of order')
    formats = sorted({r[3] for r in rows})
    audiences = sorted({r[4] for r in rows})
    unknown = sorted({r[5] for r in rows} - set(LEVELS))
    if unknown:
        fail(f'unknown curriculum level(s): {unknown}')
    items = [[r[1], r[2], formats.index(r[3]), audiences.index(r[4]), LEVELS.index(r[5])] for r in rows]
    return {'formats': formats, 'audiences': audiences, 'levels': LEVELS, 'items': items}


def check(d):
    items = d.get('items') or fail('no items')
    codes = [i[0] for i in items]
    if len(set(codes)) != len(codes):
        fail('duplicate catalogue codes')
    for code, title, f, a, l in items:
        if not CODE.match(code) or code.split('-')[0] not in CATS:
            fail(f'bad or unknown category code: {code}')
        if not (0 <= f < len(d['formats'])) or not (0 <= a < len(d['audiences'])) or not (0 <= l < len(d['levels'])):
            fail(f'bad record: {code}')
        if not title:
            print(f'WARNING: {code} has no title in the source catalogue', file=sys.stderr)
    print(f'OK: {len(items)} titles, {len(set(c.split("-")[0] for c in codes))} categories, '
          f'{len(d["formats"])} formats, {len(d["audiences"])} audiences')


def write(d, path):
    with open(path, 'w', encoding='utf-8') as f:
        f.write('{"formats":' + json.dumps(d['formats']) + ',\n"audiences":' + json.dumps(d['audiences'])
                + ',\n"levels":' + json.dumps(d['levels']) + ',\n"items":[\n'
                + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in d['items']) + '\n]}\n')


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--check':
        check(json.load(open(sys.argv[2], encoding='utf-8')))
    elif len(sys.argv) == 3:
        data = parse(sys.argv[1])
        check(data)
        write(data, sys.argv[2])
    else:
        fail(__doc__)

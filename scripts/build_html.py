"""Generate index.html (Indonesian) and en.html (English) from one template.

  python scripts/build_html.py .

Edit the texts in the ID / EN dictionaries below, run this, commit the two HTML files.
"""
import json, sys
out = sys.argv[1] if len(sys.argv) > 1 else '.'
BASE = 'https://onehealthplaza-code.github.io/CARDIO-LIBRARY/'
TPL='''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ANDYTA Cardiovascular Digital Library</title>
<meta name="claude:search" content="A colourful searchable catalogue of 10,000 cardiovascular education titles arranged as a six-part curriculum, with an AI chat assistant that searches, counts and filters the catalogue and builds learning pathways. Visitors search, filter by part, category, level, format and audience, open title cards, save titles and export CSV. Styled like pale-blue ECG paper with a multicoloured heartbeat trace, navy bands, red accents and one colour per curriculum part.">
<meta name="description" content="{desc}">
<link rel="canonical" href="{self_url}">
<link rel="alternate" hreflang="id" href="{base}">
<link rel="alternate" hreflang="en" href="{base}en.html">
<link rel="alternate" hreflang="x-default" href="{base}">
<meta name="theme-color" content="#0b2a55">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="manifest" href="{manifest}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ANDYTA Cardiovascular Digital Library">
<meta property="og:title" content="{og_title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{self_url}">
<meta property="og:image" content="{base}og-image.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="{og_locale}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{jsonld}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=Public+Sans:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@500;600&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=Public+Sans:ital,wght@0,400;0,600;0,700;1,400&family=IBM+Plex+Mono:wght@500;600&display=swap" media="print" onload="this.media='all'">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="top"><div class="wrap">
  <a class="brand" href="#top"><svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#ff6079"/><stop offset=".5" stop-color="#f36cb0"/><stop offset="1" stop-color="#b48dff"/></linearGradient></defs><path d="M1 13h7l3-9 4 16 3-11 2 4h9" fill="none" stroke="url(#lg)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg><span><b>ANDYTA</b> Cardiovascular Digital Library</span></a>
  <nav class="nav" aria-label="{navl}"><a href="#materi">{n0}</a><a href="#catalog">{n1}</a><a href="#curriculum">{n2}</a><a href="#levels-info">{n3}</a><a href="#governance">{n4}</a></nav>
  <a class="lang" href="{ofile}" lang="{olang}" hreflang="{olang}" title="{oname}"><span class="long">{oname}</span><span class="short">{oshort}</span></a>
</div></header>

<main id="top">
<section class="hero band"><div class="wrap">
  <div class="htop">
  <div class="htext">
  <p class="kick"><span>ANDYTA</span> Cardiovascular Digital Library</p>
  <h1>{h1}</h1>
  <p class="lede">{lede}</p>
  <form class="search" id="heroSearch" role="search">
    <input id="q0" type="search" placeholder="{ph}" aria-label="{phl}">
    <button class="btn pri" type="submit">{sbtn}</button>
    <button class="btn ai" type="button" id="aiHero">✦ {aibtn}</button>
  </form>
  </div>
  <div class="heart3d" aria-hidden="true"><canvas id="heart"></canvas><span class="bpm"><i></i>72 bpm</span></div>
  </div>
  <div class="strip" id="strip" role="img" aria-label="{stripl}"><svg id="ecg"></svg></div>
  <div class="facts">{facts}</div>
</div></section>

<section class="band mat" id="materi"><div class="wrap">
  <h2>{mat_h}</h2>
  <p class="lede" style="margin-top:12px">{mat_p}</p>
  <div class="mgrid" id="mgrid"></div>
</div></section>

<section class="band" id="catalog"><div class="wrap">
  <h2>{cat_h}</h2>
  <p class="mute" style="margin:8px 0 24px">{cat_p}</p>
  <div class="cat">
    <aside class="rail" id="rail" aria-label="{fl}">
      <div class="railhd"><h3>{fl}</h3><button type="button" id="reset">{reset}</button></div>
      <label>{kw}<input id="q" type="search" placeholder="{kwph}"></label>
      <label>{lp}<select id="fPart"></select></label>
      <label>{lc}<select id="fCat"></select></label>
      <label>{ll}<select id="fLvl"></select></label>
      <label>Format<select id="fFmt"></select></label>
      <label>{la}<select id="fAud"></select></label>
      <label>{ls}<select id="fSort"><option value="no">{s1}</option><option value="az">{s2}</option><option value="za">{s3}</option></select></label>
      <label class="chk"><input type="checkbox" id="fMat"> <span>{onlym} (<span id="nMat">0</span>)</span></label>
      <label class="chk"><input type="checkbox" id="fSaved"> <span>{only} (<span id="nSaved">0</span>)</span></label>
    </aside>
    <div>
      <div class="bar">
        <strong id="count" aria-live="polite">{loading}</strong>
        <span class="acts"><button class="btn" type="button" id="exportCsv" title="{csvl}" disabled>⤓ {csv}</button><button class="btn filt" type="button" id="toggleRail" aria-controls="rail" aria-expanded="false">{fl}</button></span>
      </div>
      <div class="chips" id="chips"></div>
      <div id="results"><p class="load" id="loadMsg">{loading2}</p><noscript><p class="empty">{nojs}</p></noscript></div>
      <div class="pager" id="pager"></div>
    </div>
  </div>
</div></section>

<section class="band curr" id="curriculum"><div class="wrap">
  <h2>{cur_h}</h2>
  <p class="lede" style="margin-top:12px">{cur_p}</p>
  <div class="parts" id="parts"></div>
</div></section>

<section class="band" id="levels-info"><div class="wrap">
  <h2>{lv_h}</h2>
  <p class="lede" style="margin-top:12px">{lv_p}</p>
  <div class="levels" id="levels"></div>
</div></section>

<section class="band govband" id="governance"><div class="wrap">
  <h2>{gov_h}</h2>
  <div class="gov">
    <ol>{gov}</ol>
    <div class="note">
      <h3 style="margin-bottom:12px">{note_h}</h3>
      {note}
    </div>
  </div>
</div></section>
</main>

<footer class="band" style="padding-block:28px"><div class="wrap">
  <span><b>ANDYTA Cardiovascular Digital Library</b> · {f1}</span>
  <span>{f2}</span>
</div></footer>

<dialog id="dlg" aria-labelledby="dTitle"></dialog>
<script src="app.js"></script>
</body>
</html>
'''
def facts(items):
    cols=['--p1','--p2','--p3','--p4','--p6']
    return ''.join(f'<span style="--fc:var({c})"><b>{n}</b>{t}</span>' for c,(n,t) in zip(cols,items))
ID=dict(lang='id',og_title='ANDYTA Cardiovascular Digital Library — Katalog Kurikulum 10.000 Judul',og_locale='id_ID',manifest='manifest.webmanifest',nojs='Katalog membutuhkan JavaScript. Aktifkan JavaScript di peramban Anda.',olang='en',ofile='en.html',oname='English',oshort='EN',navl='Utama',n0='Materi',onlym='Hanya yang sudah ada materinya',mat_h='Materi siap baca',mat_p='Judul katalog yang sudah memiliki materi edukasi lengkap: model 3D interaktif, gambar, kuis singkat dan rujukan ilmiah, dalam Bahasa Indonesia dan Inggris. Klik untuk membaca. Materi ini untuk edukasi dan tidak menggantikan konsultasi dengan dokter.',n1='Katalog',n2='Kurikulum',n3='Level',n4='Tata kelola',
desc='Katalog kurikulum 10.000 judul edukasi kardiovaskular dengan asisten AI: 6 bagian, 26 kategori, level pembelajaran L1–L5.',
h1='10.000 judul edukasi <em>kardiovaskular</em>,<br>tersusun sebagai satu kurikulum',
lede='Dari anatomi jantung untuk masyarakat umum hingga riset dan kebijakan kesehatan. Cari berdasarkan judul atau kode, saring menurut bagian kurikulum, kategori, level, format dan sasaran pembaca — atau tanyakan langsung ke Asisten AI.',
ph='Cari judul atau kode, mis. “heart failure” atau AN-0004',phl='Cari katalog',sbtn='Cari',aibtn='Tanya AI',stripl='Enam bagian kurikulum; tinggi tiap denyut menunjukkan jumlah judul',
facts=facts([('10.000','judul'),('6','bagian kurikulum'),('26','kategori'),('523','kelompok topik'),('26','format')]),
cat_h='Katalog',cat_p='Klik sebuah judul untuk melihat kartunya. Tanda ☆ menyimpan judul ke daftar Anda di peramban ini; ⤓ Ekspor CSV mengunduh semua hasil yang tersaring.',
fl='Filter',reset='Atur ulang',kw='Kata kunci',kwph='Judul atau kode',lp='Bagian kurikulum',lc='Kategori',ll='Level pembelajaran',la='Sasaran asli',ls='Urutkan',s1='Nomor katalog',s2='Judul A–Z',s3='Judul Z–A',only='Hanya daftar saya',
loading='Memuat katalog…',loading2='Memuat 10.000 judul…',csv='Ekspor CSV',csvl='Ekspor hasil pencarian sebagai CSV',
cur_h='Kurikulum: enam bagian, dari ilmu dasar ke sistem kesehatan',cur_p='Urutan belajar yang disarankan: ilmu dasar → pencegahan → penyakit kardiovaskular → diagnostik dan terapi → populasi khusus, rehabilitasi dan perawatan lanjutan → riset, pendidikan dan sistem kesehatan. Setiap bagian punya warnanya sendiri di seluruh situs. Klik kategori untuk membuka judul-judulnya.',
lv_h='Level pembelajaran',lv_p='Level adalah pemetaan sementara dari label sasaran pembaca di katalog sumber, bukan level akreditasi formal.',
gov_h='Tata kelola dan aturan publikasi',
gov=''.join(f'<li><span><b>{a}.</b> {b}</span></li>' for a,b in [('Ruang lingkup dan capaian belajar','Tetapkan sasaran pembaca, prasyarat, tujuan pembelajaran dan batasan untuk setiap sumber.'),('Pengembangan ilmiah','Gunakan literatur primer terkini, tinjauan sistematis dan panduan perhimpunan profesi yang relevan. Bedakan pengetahuan mapan dari bukti yang baru muncul.'),('Telaah klinis','Kirim konten ke penelaah yang kompeten di subspesialisasi kardiovaskular terkait. Materi tata laksana dan prosedur berisiko tinggi perlu perhatian khusus.'),('Telaah editorial','Seragamkan terminologi, keterbacaan, sitasi, atribusi visual, aksesibilitas dan mutu terjemahan.'),('Metadata publikasi','Pertahankan ID katalog; tambahkan penulis, penelaah, versi, tanggal terbit, tanggal telaah terakhir dan berikutnya, bahasa, status hak cipta dan catatan perubahan.'),('Pemeliharaan','Prioritaskan telaah cepat untuk pembaruan pedoman, informasi obat, teknologi alat, rekomendasi prosedur dan alur kegawatdaruratan.'),('Privasi pasien dan hak cipta','Gunakan hanya materi klinis yang sah dan tidak teridentifikasi, serta gambar, figur dan media berlisensi.')]),
note_h='Catatan editorial',note='<p>Edisi ini mempertahankan 10.000 rekaman judul sumber beserta kode katalog, format dan sasaran pembaca aslinya, lalu menambahkan bagian kurikulum, kategori, pengelompokan topik dan pemetaan level pembelajaran sementara.</p><p><b>Judul-judul ini adalah entri katalog, bukan publikasi yang sudah selesai atau disetujui secara klinis.</b> Setiap judul perlu dikembangkan isinya, diperiksa buktinya dan ditelaah secara klinis sebelum dirilis. Jawaban Asisten AI disusun dari data katalog ini dan bukan nasihat medis.</p><p class="mute">Sumber: 10000 Cardiovascular Education Titles Catalog, edisi Desember 2026. Revised Curriculum Catalogue versi 2.0, disusun 8 Desember 2026.</p>',
f1='Katalog Kurikulum Revisi v2.0',f2='10.000 judul · 26 kategori · Level L1–L5 bersifat sementara')
EN=dict(lang='en',og_title='ANDYTA Cardiovascular Digital Library — 10,000-Title Curriculum Catalogue',og_locale='en_US',manifest='manifest-en.webmanifest',nojs='The catalogue needs JavaScript. Please enable JavaScript in your browser.',olang='id',ofile='index.html',oname='Bahasa Indonesia',oshort='ID',navl='Main',n0='Read',onlym='Only titles with content',mat_h='Ready to read',mat_p='Catalogue titles that already have a full learning page: an interactive 3D model, figures, a short quiz and scientific references, in English and Bahasa Indonesia. They are for education and do not replace advice from a doctor.',n1='Catalogue',n2='Curriculum',n3='Levels',n4='Governance',
desc='Curriculum catalogue of 10,000 cardiovascular education titles with an AI assistant: 6 parts, 26 categories, learning levels L1–L5.',
h1='10,000 <em>cardiovascular</em> education titles,<br>arranged as one curriculum',
lede='From heart anatomy for the general public to research and health policy. Search by title or code, filter by curriculum part, category, level, format and audience — or ask the AI assistant directly.',
ph='Search a title or code, e.g. “heart failure” or AN-0004',phl='Search the catalogue',sbtn='Search',aibtn='Ask AI',stripl='Six curriculum parts; each beat’s height shows its number of titles',
facts=facts([('10,000','titles'),('6','curriculum parts'),('26','categories'),('523','topic groups'),('26','formats')]),
cat_h='Catalogue',cat_p='Click a title to open its card. The ☆ mark saves a title to your list in this browser; ⤓ Export CSV downloads every filtered result.',
fl='Filters',reset='Reset',kw='Keyword',kwph='Title or code',lp='Curriculum part',lc='Category',ll='Learning level',la='Original audience',ls='Sort by',s1='Catalogue number',s2='Title A–Z',s3='Title Z–A',only='Only my list',
loading='Loading catalogue…',loading2='Loading 10,000 titles…',csv='Export CSV',csvl='Export search results as CSV',
cur_h='Curriculum: six parts, from basic science to health systems',cur_p='Suggested learning sequence: basic sciences → prevention → cardiovascular diseases → diagnostics and therapeutics → special populations, rehabilitation and continuing care → research, education and health systems. Each part keeps its own colour across the site. Click a category to open its titles.',
lv_h='Learning levels',lv_p='Levels are a provisional mapping inferred from the source audience labels, not formal accreditation levels.',
gov_h='Curriculum governance and publication rules',
gov=''.join(f'<li><span><b>{a}.</b> {b}</span></li>' for a,b in [('Scope and learning outcomes','Define intended audience, prerequisites, learning objectives and boundaries for every resource.'),('Scientific development','Use current primary literature, systematic reviews and relevant professional society guidance. Distinguish established knowledge from emerging evidence.'),('Clinical review','Route content to a qualified reviewer in the relevant cardiovascular subspecialty. High-risk treatment and procedural material requires particular scrutiny.'),('Editorial review','Standardize terminology, readability, citations, visual attribution, accessibility and translation quality.'),('Publication metadata','Retain the stable catalogue ID; add author, reviewer, version, publication date, last-reviewed date, next-review date, language, rights status and change log.'),('Maintenance','Prioritize rapid review of guideline updates, drug information, device technology, procedural recommendations and emergency pathways.'),('Patient privacy and rights','Use only authorized, de-identified clinical material and properly licensed images, figures and media.')]),
note_h='Editorial note',note='<p>This edition preserves the 10,000 source title records and their original catalogue codes, formats and target audiences. It adds curriculum part, category, topic grouping and a provisional learning-level mapping.</p><p><b>The titles are catalogue entries, not completed or clinically approved publications.</b> Individual titles should be content-developed, evidence-checked and clinically reviewed before release. AI assistant answers are built from this catalogue data and are not medical advice.</p><p class="mute">Source: 10000 Cardiovascular Education Titles Catalog, December 2026 edition. Revised Curriculum Catalogue version 2.0, prepared 8 December 2026.</p>',
f1='Revised Curriculum Catalogue v2.0',f2='10,000 titles · 26 categories · Levels L1–L5 are provisional')
def jsonld(d, url):
    return json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "WebSite", "name": "ANDYTA Cardiovascular Digital Library", "url": url, "inLanguage": d['lang']},
        {"@type": "Dataset", "name": d['og_title'], "description": d['desc'], "url": url, "inLanguage": "en",
         "keywords": ["cardiology", "cardiovascular education", "curriculum", "medical education"],
         "distribution": [{"@type": "DataDownload", "encodingFormat": "application/json", "contentUrl": BASE + "data.json"}]}]},
        ensure_ascii=False).replace('<', '\\u003c')


for d, f in [(ID, 'index.html'), (EN, 'en.html')]:
    url = BASE + ('' if f == 'index.html' else f)
    d.update(base=BASE, self_url=url, jsonld=jsonld(d, url))
    with open(out + '/' + f, 'w', encoding='utf-8') as fh:
        fh.write(TPL.format(**d))

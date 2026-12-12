# CARDIO-LIBRARY

ANDYTA Digital Library — Cardiovascular Education Platform.
Katalog kurikulum 10.000 judul edukasi kardiovaskular: 6 bagian, 26 kategori, level L1–L5.

## Isi

| Berkas | Fungsi |
|---|---|
| `index.html` | Halaman Bahasa Indonesia |
| `en.html` | Halaman English |
| `style.css`, `app.js` | Tampilan dan logika (dipakai kedua bahasa) |
| `data.json` | 10.000 judul katalog |
| `scripts/build_data.py` | Membuat/memeriksa `data.json` dari PDF katalog |
| `scripts/build_html.py` | Template teks kedua bahasa → `index.html` & `en.html` |
| `404.html`, ikon, `og-image.png`, manifest, `robots.txt`, `sitemap.xml` | Halaman 404, ikon, pratinjau berbagi, SEO |
| `catalog/` | Tempat PDF katalog baru (opsional) |
| `.github/workflows/deploy.yml` | Deploy otomatis ke GitHub Pages |

## Publikasi otomatis

Setiap push ke `main` menjalankan workflow **Deploy website**: `data.json` diperiksa
(dan dibuat ulang dari PDF di `catalog/` bila ada), lalu situs diterbitkan ke GitHub Pages.

Pengaturan sekali saja: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Mengubah teks halaman

Teks kedua bahasa ada di `scripts/build_html.py`. Ubah di sana, lalu jalankan
`python scripts/build_html.py .` dan commit `index.html` & `en.html`
(workflow menolak deploy kalau keduanya tidak cocok dengan template).

## Tautan langsung

- Judul: `…/#judul-hf-0012` (Indonesia) atau `…/en.html#title-hf-0012` (English)
- Kategori: `…/#kategori-hf` atau `…/en.html#category-hf`

## Uji lokal

```
python3 -m http.server
```
lalu buka http://localhost:8000 (data dimuat lewat `fetch`, jadi jangan dobel-klik berkas).

## Asisten AI

Asisten AI memakai Claude dan aktif saat situs dibuka sebagai artifact di claude.ai.
Di GitHub Pages asisten berjalan dalam mode pencarian lokal (tanpa AI).

## Materi (halaman isi)

Halaman materi disimpan di folder `konten/`, satu berkas per judul, dengan nama kode katalognya, misalnya `konten/HT-0003.html`.
Untuk menambah materi: unggah berkas HTML-nya ke folder `konten/` di GitHub (Add file → Upload files). Saat deploy, `scripts/build_konten.py` membuat ulang `konten.json` dan `sitemap.xml`, sehingga judul itu otomatis mendapat lencana "📖 Materi", tombol "Baca materi", dan kartu di bagian "Materi siap baca".

Sampul kartu materi (`konten/cover/<KODE>.webp`) adalah cuplikan model 3D halaman itu sendiri. Untuk materi baru, jalankan di komputer: `python3 -m http.server 8765`, lalu `node scripts/build_covers.js` dan `python3 scripts/covers_webp.py`, lalu unggah berkas `.webp` yang baru ke `konten/cover/`. Materi tanpa sampul tetap tampil, dengan kotak berwarna berisi kode kategorinya.
Nama berkas harus kode yang ada di `data.json`, dan halamannya harus punya satu `<h1>` sebagai judul; kalau tidak, deploy berhenti dengan pesan galat.
Halaman yang memakai model 3D memuat Three.js r128 dari salinan lokal `vendor/three.r128.min.js` (lisensi MIT), bukan dari CDN, dengan `<script src="../vendor/three.r128.min.js">`.

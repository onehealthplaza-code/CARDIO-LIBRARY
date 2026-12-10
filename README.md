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
| `catalog/` | Tempat PDF katalog baru (opsional) |
| `.github/workflows/deploy.yml` | Deploy otomatis ke GitHub Pages |

## Publikasi otomatis

Setiap push ke `main` menjalankan workflow **Deploy website**: `data.json` diperiksa
(dan dibuat ulang dari PDF di `catalog/` bila ada), lalu situs diterbitkan ke GitHub Pages.

Pengaturan sekali saja: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Uji lokal

```
python3 -m http.server
```
lalu buka http://localhost:8000 (data dimuat lewat `fetch`, jadi jangan dobel-klik berkas).

## Asisten AI

Asisten AI memakai Claude dan aktif saat situs dibuka sebagai artifact di claude.ai.
Di GitHub Pages asisten berjalan dalam mode pencarian lokal (tanpa AI).

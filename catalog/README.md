# Katalog sumber (PDF)

Untuk memperbarui katalog, unggah **satu** PDF "Revised Curriculum Catalogue" ke folder ini
(hapus PDF lama). Saat di-push ke `main`, GitHub Actions membuat ulang `data.json` dari PDF,
memeriksa nomor, kode dan level, lalu menerbitkan website. Kalau pemeriksaan gagal, website
lama tetap tayang dan alasan gagalnya terlihat di tab **Actions**.

Kode kategori baru (di luar 26 kategori yang ada) perlu ditambahkan juga di `app.js` (daftar `PARTS`)
dan `scripts/build_data.py` (daftar `CATS`).

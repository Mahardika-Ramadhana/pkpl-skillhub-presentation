# Presentasi PKPL | Validation dan Usability Testing SkillHub

Deck presentasi final gabungan **Tugas 6 (Validation Testing)** dan **Tugas 7 (Usability Testing)** pada SkillHub (Case 05, Reference v1.0), mata kuliah Penjaminan Kualitas Perangkat Lunak, Ilmu Komputer UGM.

Anggota

- Mahardika Ramadhana, 24/538247/PA/22831
- Raditya Nathaniel Nugroho, 24/543188/PA/23069
- Pison Golda Mountera, 24/543770/PA/23107

## Alur cerita

> SkillHub lulus **92,6%** test case (25 dari 27), tetapi **4 dari 5** pengguna baru gagal menemukan sesi yang benar di T1. Lulus spesifikasi belum berarti mudah dipakai.

## Menjalankan

Deck adalah halaman web statis 1920 x 1080 yang di-scale ke layar. Hasil build (`assets/js/deck.js`) ikut di-commit, jadi tidak perlu `npm install` untuk presentasi.

```bash
npm run serve            # http://localhost:4321, disarankan
```

Membuka `index.html` langsung dengan klik dua kali juga bisa, tetapi lewat server lebih aman untuk font dan WebGL.

| Tombol | Fungsi |
|---|---|
| Kanan, Spasi, PageDown | slide berikutnya |
| Kiri, PageUp | slide sebelumnya |
| Home, End | slide pertama, terakhir |
| N | catatan pembicara dan timer |
| T | reset timer |
| P, atau tombol Presenter di kanan atas | jendela presenter berisi naskah besar, preview slide berikutnya dan sebelumnya, plus timer. Pembatas di tengah bisa ditarik, ditarik ke kanan atau tombol `S` membuat naskah satu layar penuh. Maju mundur di jendela mana pun ikut tersinkron |
| F | layar penuh |
| B | layar gelap |
| H | daftar tombol |

Clicker presentasi yang mengirim PageUp dan PageDown langsung bekerja. URL `#5` membuka slide 5.

## Ekspor PDF untuk pengumpulan

Ketentuan dosen meminta PDF bernama `Kelompok<nomor>-<website>.pdf`. PKPL tidak memberi nomor kelompok, jadi nomor diganti NIM ketiga anggota seperti nama dokumen tugas sebelumnya. Versi yang dikumpulkan ada di `dist/Kelompok_538247_543188_543770-SkillHub.pdf`.

```bash
pip install playwright pillow pypdf
python scripts/export_pdf.py --out dist/Kelompok_538247_543188_543770-SkillHub.pdf
python scripts/export_pdf.py --group 05      # dist/Kelompok05-skillhub.pdf, bila ada nomor resmi
```

Ekspor ini juga memperbarui `assets/thumbs`, preview yang tampil di jendela presenter. Setiap slide dirender pada keadaan akhir animasinya, termasuk adegan 3D, lalu digabung menjadi PDF 16:9. Tautan laporan di slide terakhir tetap bisa diklik di PDF. Tambahkan `--png dist/png` untuk menyimpan PNG per slide.

## Mengubah isi

| Bagian | Berkas |
|---|---|
| Teks slide dan catatan pembicara | `index.html`, satu `<section>` per slide, catatan di `<aside class="notes">` |
| Tampilan | `assets/css/deck.css` |
| Navigasi, garis penunjuk, presenter | `src/main.js` |
| Adegan 3D (Three.js) | `src/scenes.js` |

Setelah mengubah `src/` atau menambah ikon, jalankan `npm install` sekali lalu `npm run build` (atau `npm run dev` untuk build otomatis). Ikon memakai Lucide dan dipilih lewat atribut `data-icon`.

Garis penunjuk dibuat dari atribut `data-to="<id>"` pada label. Targetnya berupa lensa zoom pada screenshot, `<div class="lens" data-r="x y w h" data-z="zoom">` dengan koordinat dalam pecahan lebar dan tinggi gambar, atau pin di adegan 3D (`data-obj`, `data-r` radius). Garis berhenti di tepi lensa atau tepi objek, dan screenshot di luar lensa otomatis digelapkan dan di-blur.

Tinggi kanvas tetap 1080 px, sedangkan lebarnya mengikuti layar (1920 sampai 2560 px), jadi jendela yang lebih lebar dari 16:9 terisi penuh tanpa pita kosong. Ekspor PDF selalu memakai 1920 x 1080.

## Struktur

```text
index.html               14 slide
assets/css/deck.css      gaya
assets/js/deck.js        hasil build, jangan diedit langsung
assets/img/              screenshot bukti Tugas 6 dan QR laporan
assets/fonts/            Plus Jakarta Sans, JetBrains Mono, Instrument Serif
src/                     sumber JavaScript
scripts/build.mjs        build esbuild dan ikon
scripts/export_pdf.py    ekspor PDF
docs/                    naskah bicara, bank tanya jawab, checklist
```

## Pembagian waktu, 10 menit dan 5 menit tanya jawab

| Waktu | Slide | Bagian | Pembicara |
|---|---|---|---|
| 0.00 sampai 1.00 | 1, 2 | Konteks | Mahardika |
| 1.00 sampai 3.00 | 3, 4 | Validation testing | Mahardika |
| 3.00 sampai 5.00 | 5, 6 | Defect utama | Raditya |
| 5.00 sampai 6.20 | 7 | Usability testing | Pison |
| 6.20 sampai 8.25 | 8, 9, 10 | Hasil usability | Pison |
| 8.25 sampai 9.00 | 11 | Keterkaitan dua pengujian | Raditya |
| 9.00 sampai 9.55 | 12, 13, 14 | Rekomendasi, keterbatasan, penutup | Mahardika |

Naskah lengkap ada di [docs/script-presentasi.md](docs/script-presentasi.md).

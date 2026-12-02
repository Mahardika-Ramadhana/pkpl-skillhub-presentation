# Presentasi PKPL — Validation & Usability Testing (SkillHub)

Repositori persiapan presentasi gabungan **Tugas 6 (Validation Testing)** dan **Tugas 7 (Usability Testing)** pada aplikasi studi kasus **SkillHub (Case 05, Reference v1.0)** untuk mata kuliah Penjaminan Kualitas Perangkat Lunak (Ilmu Komputer UGM).

**Anggota Kelompok:**
- Mahardika Ramadhana (`24/538247/PA/22831`)
- Raditya Nathaniel Nugroho (`24/543188/PA/23069`)
- Pison Golda Mountera (`24/543770/PA/23107`)

---

## Alur Cerita Utama (Satu Kalimat)

> Secara fungsional SkillHub lulus **92,6%** (25 dari 27 test case), tetapi **4 dari 5 pengguna baru tetap gagal di T1 (20%)** saat mencari sesi terdekat — menunjukkan bahwa sistem yang lolos validasi aturan bisnis belum tentu bisa dipakai dengan benar oleh manusia.

---

## Struktur Repositori

```text
.
├── index.html                      # Deck presentasi 13 slide (HTML/CSS/JS tanpa dependency)
├── assets/
│   └── screenshots/                # Bukti screenshot asli dari laporan Tugas 6 (tanpa data pribadi)
│       ├── skillhub-schedule-up01.png
│       ├── bug02-false-success.png
│       ├── bug01-silent-truncate.png
│       └── u6-24h-rejection.png
├── docs/
│   ├── script-presentasi.md        # Panduan bicara 10 menit + pembagian waktu + skenario demo
│   ├── qa-bank.md                  # Bank jawaban tanya jawab 5 menit (Tugas 6 & Tugas 7)
│   └── review-checklist.md         # Checklist review untuk Raditya & Pison sebelum upload PDF
├── scripts/
│   └── export-pdf.zsh              # Ekspor otomatis index.html -> PDF 16:9 siap kumpul
├── dist/                           # Hasil ekspor PDF (Kelompok<nomor>-skillhub.pdf)
├── assignment-presentation-id.pdf  # Ketentuan presentasi dari dosen
└── Laporan Final - Tugas 7.md      # Sumber data Tugas 7
```

---

## Cara Membuka & Latihan

1. Buka `index.html` langsung di Chrome / Firefox / Brave (bisa klik dua kali atau jalankan):
   ```zsh
   xdg-open index.html
   ```
2. Navigasi di browser:
   - `→` / `↓` / `Spasi` : slide berikutnya
   - `←` / `↑` : slide sebelumnya
   - `N` : buka/tutup catatan pembicara (*presenter notes*) untuk latihan
   - `F11` : mode layar penuh saat presentasi

---

## Cara Ekspor ke PDF (Ketentuan Pengumpulan)

Ketentuan dosen mewajibkan upload PDF dengan format `Kelompok<nomor>-<website>.pdf` sebelum kelas dimulai.

1. Pastikan tautan Google Docs/Drive laporan Tugas 6 & Tugas 7 pada **Slide 13** di `index.html` sudah diisi.
2. Jalankan skrip ekspor (ganti `05` dengan nomor kelompok kita):
   ```zsh
   chmod +x scripts/export-pdf.zsh
   ./scripts/export-pdf.zsh 05
   ```
3. Hasil PDF tersimpan di `dist/Kelompok05-skillhub.pdf` dalam rasio persis 16:9 (`13.333in × 7.5in`).

---

## Pembagian Waktu (Target: 10 Menit + 5 Menit Q&A)

| Waktu | Slide | Bagian | Pembicara |
|-------|-------|--------|-----------|
| 0:00 – 1:00 | 01 – 02 | Pembuka, konteks SkillHub, peran tim | Mahardika |
| 1:00 – 3:00 | 03 – 04 | Desain & hasil Validation Testing (27 TC, 92,6%) | Mahardika |
| 3:00 – 5:00 | 05 – 06 | Defect utama (`BUG-02`, `BUG-01`, `U-6`) + bukti | Raditya |
| 5:00 – 6:30 | 07 | Rencana studi Usability Testing (`P1–P5`, `T1–T5`) | Pison |
| 6:30 – 8:30 | 08 – 09 | Metrik (Completion, SEQ, SUS 79,5) & `UP-01..03` | Pison |
| 8:30 – 9:15 | 10 | Keterkaitan Tugas 6 & Tugas 7 | Raditya |
| 9:15 – 10:00 | 11 – 13 | Prioritas perbaikan, keterbatasan, pelajaran SQA, penutup | Mahardika |

*Jika waktu masih longgar di menit ke-5 atau saat Q&A, skenario demo langsung (≤ 2 menit) tersedia di [docs/script-presentasi.md](docs/script-presentasi.md).*

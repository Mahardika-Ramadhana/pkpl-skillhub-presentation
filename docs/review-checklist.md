# Checklist Peer Review (Untuk Mahardika, Raditya, & Pison)

Gunakan checklist ini sebelum mengekspor PDF final dan mengunggahnya sebelum sesi kelas dimulai.

---

## 1. Item Wajib Diisi Sebelum Export PDF

- [ ] **Slide 13 (`index.html`)**: Ganti `[ISI TAUTAN GOOGLE DOCS / DRIVE TUGAS 6]` dengan link asli laporan Tugas 6 (pastikan izin akses *Anyone with the link can view* atau dapat diakses dosen).
- [ ] **Slide 13 (`index.html`)**: Ganti `[ISI TAUTAN GOOGLE DOCS / DRIVE TUGAS 7]` dengan link asli laporan Tugas 7.
- [ ] **Nomor Kelompok**: Cek nomor kelompok resmi kita, lalu jalankan `./scripts/export-pdf.zsh <nomor>` agar nama file sesuai ketentuan: `Kelompok<nomor>-skillhub.pdf`.
- [ ] **Pernyataan Kontribusi (Slide 13)**: Pastikan Raditya & Pison setuju dengan rincian peran masing-masing di tabel kontribusi.

---

## 2. Verifikasi Kesesuaian dengan Rubrik Dosen (`assignment-presentation-id.pdf`)

| Ketentuan Dosen | Status | Lokasi di Deck |
|----------------|--------|----------------|
| Durasi 10 menit + 5 menit Q&A | Siap | Pembagian waktu per slide di `docs/script-presentasi.md` |
| Semua anggota membawakan materi & siap jawab kedua tugas | Siap | Mahardika (01–04, 11–12), Raditya (05–06, 10), Pison (07–09) + `docs/qa-bank.md` |
| Jumlah slide 10–14 slide | Siap | **13 slide** |
| Tampilkan website (screenshot / live demo ≤ 2 mnt) | Siap | Screenshot asli `PG-23`, `RN-26`, `PG-6`, `RN-13` + skenario demo cadangan |
| Bagian 1: Konteks (website, alur, anggota & peran) | Siap | Slide 01 – 02 |
| Bagian 2: Validation testing (cakupan, teknik, pass/fail/blocked, bagian tidak diuji) | Siap | Slide 03 – 04 |
| Bagian 3: 2–3 defect utama (langkah, expected vs actual, severity, bukti, dampak) | Siap | Slide 05 (`BUG-02`) & Slide 06 (`BUG-01`, `U-6`) |
| Bagian 4: Usability testing (tujuan, profil anonim, task, lingkungan, jujur soal sampel kecil) | Siap | Slide 07 |
| Bagian 5: Hasil usability (grafik/tabel ringkas bukan spreadsheet mentah, metrik lengkap, problem + bukti + severity 0–4) | Siap | Slide 08 – 09 |
| Bagian 6: Sintesis (keterkaitan 2 pengujian, 3–5 rekomendasi prioritas, keterbatasan, 1–2 pelajaran SQA) | Siap | Slide 10 – 12 |
| Judul slide menyatakan temuan utama (*assertion-first*) | Siap | Seluruh slide 01–12 |
| Teks singkat & terbaca dari belakang ruangan (≥ 18 pt) | Siap | Diperiksa visual via PDF export 16:9 |
| ID defect & problem sama persis dengan laporan sebelumnya | Siap | `BUG-01`, `BUG-02`, `U-1..6`, `UP-01..08`, `TC-01..27`, `REQ-STD-01..10` |
| Tidak ada nama, wajah, suara responden; data pribadi disamarkan | Siap | Hanya kode `P1–P5`, seluruh screenshot bebas info pribadi |
| Slide PDF + Tautan Tugas 6 & 7 di slide terakhir + Pernyataan kontribusi | Tinggal isi link | Slide 13 |

---

## 3. Simulasi Singkat Sebelum Kelas (15 Menit)

1. Buka `index.html`, tekan `N` untuk melihat catatan latihan di layar.
2. Jalankan 1 kali *dry-run* penuh sambil menyalakan stopwatch (target selesai ≤ 9:45).
3. Saling lempar 3 pertanyaan acak dari `docs/qa-bank.md` lintas tugas (misal Pison ditanya soal `BUG-02`, Raditya ditanya soal paradoks SUS 79,5).
4. Buka satu tab browser ke `http://202.10.34.130/sqa/skillhub` sebagai cadangan kalau ingin menunjukkan halaman detail `QA-7K2-O` secara langsung.

# Panduan Bicara & Pengaturan Waktu (10 Menit)

Dokumen ini bukan teks hafalan kaku, melainkan **alur bicara natural** dan **poin wajib** per slide agar penyampaian terasa seperti diskusi teknis yang matang, bukan membaca layar.

Aturan main di panggung:
- Jangan baca isi tabel kata per kata. Tunjuk angka utamanya, lalu jelaskan *artinya*.
- Jaga transisi antar-pembicara tetap mulus (sebut nama teman berikutnya).
- Target selesai di **9:30 – 10:00** supaya tidak terpotong waktu.

---

## Bagian 1 — Konteks (0:00 – 1:00) · Mahardika

### Slide 01 — Cover (0:15)
**Poin yang diucapkan:**
> "Selamat pagi/siang semuanya. Kami dari kelompok SkillHub—Mahardika, Raditya, dan Pison. Satu angka yang ingin kami bawa di awal: secara validasi fungsional, SkillHub lulus 92,6% test case. Tapi begitu dicoba lima mahasiswa baru di usability testing, empat dari lima orang gagal di tugas pertama. Selama sepuluh menit ke depan, kami akan ceritakan kenapa itu bisa terjadi, mana defect yang paling kritis, dan apa yang harus diperbaiki duluan."

### Slide 02 — Konteks & Peran (0:45)
**Poin yang diucapkan:**
- SkillHub (`202.10.34.130/sqa/skillhub`, Reference v1.0) adalah aplikasi pendaftaran workshop kampus dengan aturan kursi terbatas, prasyarat foundation, dan batas perubahan 24 jam.
- Fokus kami penuh pada peran **Student** dalam tiga alur inti: cari & cek syarat workshop, daftar kursi, lalu kelola registrasi (ubah learning goal, pindah sesi, atau batal).
- Pembagian kerja jelas di kedua tugas (tunjuk tabel ringkas): di Tugas 6 tiap orang pegang ranah terpisah, di Tugas 7 kami bergantian jadi fasilitator dan note-taker.
- Tunjuk screenshot kanan: "Ini tampilan halaman detail workshop yang nanti jadi pusat temuan terbesar kami."

---

## Bagian 2 — Validation Testing (1:00 – 3:00) · Mahardika

### Slide 03 — Desain & Cakupan (1:00)
**Poin yang diucapkan:**
- Di Tugas 6, kami menurunkan 26 test case terencana plus 1 kasus eksplorasi (`TC-27`) dari 10 kebutuhan Student (`REQ-STD-01`–`10`) dan 9 aturan bisnis (`BR-01`–`09`).
- Kami pakai empat teknik black-box:
  - *Equivalence Partitioning* untuk pencarian, filter, status foundation, dan sesi aktif/inactive.
  - *Boundary Value Analysis* di angka batas: learning goal 9, 10, 500, 501 karakter termasuk trim spasi, batas 24 jam, dan jendela H+30 vs H+31.
  - *Decision Table* untuk kombinasi syarat registrasi.
  - *State Transition* untuk alur `Submitted → Cancelled → Daftar ulang` dan status terminal, plus uji akses RBAC.
- **Yang sengaja tidak diuji:** peran Staff (karena mengubah data server bersama kelas), detik tepat 24 jam, jendela 30 hari di registrasi baru, dan validasi server >500 karakter karena form browser sudah memotong input lebih dulu.

### Slide 04 — Ringkasan Hasil & RTM (1:00)
**Poin yang diucapkan:**
- Hasilnya: **25 Pass, 2 Fail, 0 Blocked** — tingkat lulus **92,6%**.
- Fondasi aturan bisnis inti sebenarnya kuat: kursi tidak pernah minus, duplikasi ditolak, batas 24 jam dan H+31 jalan, dan ketika akun `student4` mencoba buka URL registrasi `student1` (`TC-26`), server langsung blokir dengan `403 Unauthorized`.
- Dua kegagalan (`TC-20` dan `TC-27`) bukan merusak database, tapi memberi umpan balik keliru ke pengguna. Selain itu kami mencatat 6 pengamatan usabilitas awal (`U-1` sampai `U-6`).
- **Transisi:** "Detail defect utamanya akan dibedah oleh Raditya."

---

## Bagian 3 — Defect Utama (3:00 – 5:00) · Raditya

### Slide 05 — BUG-02 (1:00)
**Poin yang diucapkan:**
- Defect paling serius di Tugas 6 adalah **BUG-02** (Severity Tinggi), ditemukan lewat pengujian eksplorasi `TC-27`.
- Langkahnya sangat realistis: mahasiswa daftar sesi, membatalkan lewat *Cancel registration*, lalu menekan tombol **Back** di browser sampai form registrasi muncul lagi, lalu submit ulang.
- Lihat screenshot `RN-26` di kanan: muncul banner hijau *"Registration submitted. Your seat is reserved."* — tapi tepat di bawahnya status registrasi tetap merah **Cancelled** dan terminal. Riwayat tidak bertambah, dan bahkan setelah refresh tidak ada registrasi baru.
- Kami replikasi dua kali dengan registrasi baru (`SH-QZZDFQWTHKKH`) dan hasilnya selalu sama. Dampaknya fatal: mahasiswa mengira sudah dapat kursi, padahal tidak terdaftar sama sekali.

### Slide 06 — BUG-01 & U-6 (1:00)
**Poin yang diucapkan:**
- Di kiri, **BUG-01** (`TC-20`, Severity Rendah): saat kami menempelkan learning goal 501 karakter (berakhir `" az"`), browser memotong huruf `z` diam-diam jadi 500 karakter lalu langsung menyimpannya tanpa peringatan.
- Di kanan, **U-6** (`TC-15` dan `TC-17`): sesi yang sudah lewat tenggat 24 jam masih tampil dengan label `active` di dropdown dan tetap bisa dipilih, baru ditolak server setelah tombol submit diklik.
- **Transisi:** "Di Tugas 6, U-6 tampak seperti ketidakkonsistenan UI biasa. Tapi begitu kami uji ke pengguna baru di Tugas 7, dampaknya jauh lebih besar. Pison akan jelaskan."

---

## Bagian 4 — Usability Testing (5:00 – 6:30) · Pison

### Slide 07 — Rencana Studi (1:30)
**Poin yang diucapkan:**
- Di Tugas 7, kami menguji apakah pengguna baru benar-benar bisa mencapai tujuannya di SkillHub, mengacu ke ISO 9241-11 (effectiveness, efficiency, satisfaction, ditambah learnability dan error tolerance).
- Kami menguji **5 responden** (`P1`–`P5`, seluruh identitas dianonimkan): 4 mahasiswa Ilkom dan 1 mahasiswa Psikologi UNY, semuanya belum pernah membuka SkillHub. Status akun *foundation* kami variasikan untuk menguji skenario prasyarat.
- Metode *moderated think-aloud*, 4 tatap muka dan 1 remote, dengan 5 skenario tanpa menyebut nama menu: cari sesi terdekat & sisa kursi (`T1`), cek syarat *Design Thinking Studio* (`T2`), daftar (`T3`), ubah learning goal tanpa batal (`T4`), dan batalkan registrasi (`T5`).
- Satu catatan jujur secara metodologi: sampel 5 orang sudah cukup untuk menemukan masalah usabilitas utama, tapi **belum cukup untuk kesimpulan statistik**.

---

## Bagian 5 — Hasil Usability Testing (6:30 – 8:30) · Pison

### Slide 08 — Metrik Utama & Paradoks SUS (1:00)
**Poin yang diucapkan:**
- Lihat kontras grafiknya: alur transaksi inti (`T3`, `T4`, `T5`) lulus **100%** oleh kelima responden dengan waktu cepat (20–47 detik) dan SEQ mendekati 7.
- Masalahnya terkonsentrasi di dua task awal: **`T1` jatuh ke 20% (hanya 1 dari 5 sukses)** dengan 2,2 error per percobaan, dan **`T2` di 60%**. Percobaan `T1` yang gagal bahkan memakan waktu sampai 635 detik (~10 menit) hingga P1 menyerah.
- Yang paling menarik adalah **paradoks persepsi**: rata-rata **SUS = 79,5** (kategori *Good*, jauh di atas benchmark 68), dan SEQ T1 masih 5,6. Kenapa? Karena P5 memberi SEQ 7 dan P2 memberi 5 padahal keduanya gagal T1 — mereka **tidak sadar jawabannya salah**.

### Slide 09 — Tiga Usability Problem Utama (1:00)
**Poin yang diucapkan:**
- Tiga problem teratas menjelaskan mayoritas kegagalan:
  1. **`UP-01` (Severity 4 — Catastrophe, 5/5 responden):** Sesi yang sudah lewat dan *inactive* tetap tampil di urutan atas berlabel `Active`. P2 langsung memilih sesi 17 November yang sudah lewat; P1 & P4 memilih sesi *inactive* lalu ditolak server.
  2. **`UP-02` (Severity 3 — Major, 4/5 responden):** Format `"11 / 12 seats remaining"` dibaca terbalik sebagai 11 terisi, sisa 1 kursi oleh P4 dan P5. Seperti kata P4: *"Kalau remaining harusnya tulis aja remaining-nya berapa."*
  3. **`UP-03` (Severity 3 — Major, 4/5 responden):** Jargon teknis `"seeded foundation_completed attribute"` membuat P1, P4, dan P5 harus membaca berulang kali (123–208 detik) dan meminta bantuan.
- **Transisi:** "Bagaimana semua temuan ini terhubung dengan Tugas 6? Raditya akan menyambungkannya."

---

## Bagian 6 — Sintesis (8:30 – 10:00) · Raditya & Mahardika

### Slide 10 — Keterkaitan Dua Pengujian (0:45) · Raditya
**Poin yang diucapkan:**
- Kolom tengah adalah benang merah terpenting kami: **`U-6` di Tugas 6 menjadi `UP-01` (Catastrophe)** di Tugas 7, dan **`U-2` menjadi `UP-02` (Major)**. Jadi apa yang di black-box baru terlihat sebagai ketidakkonsistenan UI, di tangan manusia langsung menggagalkan 80% pengguna.
- Di sisi lain, kolom kiri (`BUG-02` tombol Back, `BUG-01` 501 karakter, RBAC 403) hanya terungkap oleh black-box karena pengguna biasa jarang mengetes *edge case* teknis.
- Sebaliknya, kolom kanan (jargon *foundation*, search `"qa testing"` yang menghasilkan 0 hasil, dan *false confidence* SUS 79,5) hanya bisa terungkap lewat observasi manusia.
- **Transisi:** "Rekomendasi prioritas dan penutup akan disampaikan Mahardika."

### Slide 11 — Lima Prioritas Perbaikan (0:45) · Mahardika
**Poin yang diucapkan:**
- Jika tim pengembang hanya punya satu iterasi perbaikan, urutannya jelas berdasarkan severity dan dampak:
  1. **`UP-01 / U-6` (Sev 4):** sembunyikan sesi lewat, pisahkan status *Dapat didaftar / Ditutup / Penuh*, urutkan yang aktif di atas.
  2. **`BUG-02` (Sev Tinggi):** cegah re-submit dari halaman cache Back; jangan pernah tampilkan pesan sukses palsu.
  3. **`UP-02 / U-2` (Sev 3):** ubah format kursi jadi kalimat jelas *"Tersisa 11 dari 12 kursi"* dan seragamkan di dropdown.
  4. **`UP-03` (Sev 3):** ganti jargon teknis prasyarat menjadi bagian *Requirements* berbahasa pengguna.
  5. **`UP-07 / U-4` (Sev 2):** tambah dialog konfirmasi sebelum pembatalan terminal + pesan spesifik.

### Slide 12 & 13 — Keterbatasan, Pelajaran SQA, & Penutup (0:30) · Mahardika
**Poin yang diucapkan:**
- Keterbatasan kami: 4 dari 5 responden berlatar Ilmu Komputer, saat Tugas 7 hanya ada 1 sesi aktif sehingga T4 menguji ubah goal bukan pindah sesi, dan belum ada uji ulang pasca-perbaikan serta peran Staff.
- Dua pelajaran utama SQA yang kami bawa pulang:
  1. **Lulus spesifikasi tidak sama dengan layak pakai** — verifikasi sistem harus berjalan bersama validasi pemahaman manusia.
  2. **Skor persepsi tinggi (SUS 79,5) bisa menipu** bila tidak dibaca bersama metrik keberhasilan tugas yang objektif.
- "Di slide terakhir tercantum tautan laporan Tugas 6 dan 7 serta pernyataan kontribusi kami bertiga. Terima kasih, kami siap untuk sesi tanya jawab."

---

## Opsi Demonstrasi Singkat (Maksimal 2 Menit — Cadangan / Saat Diminta)

Jika ingin menampilkan live demo singkat (atau jika dosen menanyakan bukti langsung saat Q&A):
1. Buka tab yang sudah login sebagai akun uji di `http://202.10.34.130/sqa/skillhub`.
2. **Demo UP-01 / U-6 (45 detik):** Buka detail `QA Test Open Workshop 7K2` → tunjukkan sesi lampau/inactive tetap tampil di baris atas berlabel `Active` + format `11 / 12 seats remaining` → klik `Reserve a seat` → tunjukkan dropdown masih menampilkan sesi tersebut, baru ditolak server saat submit.
3. **Fallback aman:** Jika Wi-Fi kelas bermasalah atau server kampus sedang lambat, **jangan panik** — screenshot asli `PG-23`, `RN-26`, `PG-6`, dan `RN-13` sudah tertanam tajam di Slide 02, 05, dan 06.

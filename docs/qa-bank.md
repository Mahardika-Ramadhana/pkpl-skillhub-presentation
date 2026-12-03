# Bank Tanya Jawab (Q&A 5 Menit)

Ketentuan dosen: **setiap anggota kelompok harus mampu menjawab pertanyaan tentang KEDUA tugas (Tugas 6 dan Tugas 7)**. Baca cepat poin-poin di bawah ini bersama-sama sebelum kelas dimulai.

---

## Pertanyaan Tentang Tugas 6 (Validation Testing)

### 1. Kenapa `TC-27` (`BUG-02`) masuk kasus eksplorasi, bukan rencana awal?
- Saat menjalankan `TC-16` (pembatalan registrasi), Raditya menyadari ketika menekan tombol **Back** browser, halaman masih menampilkan status `Submitted` dan sisa kursi lama (`U-5`).
- Dari situ muncul hipotesis risiko: *bagaimana jika pengguna menekan Back sampai form registrasi lama lalu mengirim ulang?*
- Saat diuji sebagai `TC-27`, ternyata muncul pesan sukses palsu padahal registrasi tetap `Cancelled`. Kami replikasi ulang dari awal (`SH-QZZDFQWTHKKH`) untuk memastikan bukan glitch sekali jalan.

### 2. Kenapa `BUG-01` (501 karakter terpotong jadi 500) diberi Severity Rendah, bukan Sedang/Tinggi?
- Karena aturan bisnis `BR-05` (maksimal 500 karakter tersimpan di sistem) **tidak dilanggar** dan tidak ada korupsi data.
- Masalahnya ada pada *silent truncation*: teks pengguna terpotong tanpa pemberitahuan saat paste. Dampak utamanya ke kejujuran umpan balik dan kenyamanan, jarang terjadi di pemakaian biasa, dan solusinya sederhana (penghitung karakter + peringatan).

### 3. Kenapa peran Staff tidak diuji? Bukankah itu celah cakupan yang besar?
- Server `202.10.34.130/sqa/skillhub` dipakai **bersama** oleh kelompok lain di kelas. Aksi Staff (menonaktifkan workshop, mengubah kapasitas, atau mengonfirmasi registrasi) dapat merusak prakondisi pengujian kelompok lain.
- Karena itu kami membatasi pengujian aktif hanya pada peran Student dan mengamati status `Confirmed` / `Completed` dari data seed (`TC-25`). Jika diberi lingkungan terisolasi, peran Staff adalah prioritas uji berikutnya.

### 4. Bagaimana kalian memastikan validasi *trim* pada `BR-05` benar-benar diuji?
- Di `TC-10`, kami mengirim string `   Belajar Q   ` (3 spasi di depan + 9 karakter + 3 spasi di belakang = 15 karakter mentah, 9 karakter setelah trim).
- Validasi HTML browser meloloskannya karena menghitung spasi, tetapi server menolak dengan pesan `"The learning goal field must be at least 10 characters."`, membuktikan validasi trim berjalan di sisi server.

---

## Pertanyaan Tentang Tugas 7 (Usability Testing)

### 5. Bagaimana mungkin skor SUS tinggi (`79,5`, di atas rata-rata 68) tapi T1 hanya `20%` sukses?
- Ada dua penyebab yang saling menguatkan:
  1. **Alur transaksi inti memang mudah:** T3, T4, dan T5 sukses 100% dalam 20 sampai 47 detik dengan SEQ 6,8 sampai 7,0. Kesan akhir responden sebelum mengisi SUS sangat positif (efek *recency*).
  2. **False confidence di T1:** P2 dan P5 gagal T1 *tanpa sadar mereka gagal* (P5 bahkan memberi SEQ 7). Karena UI menampilkan sesi lewat berlabel `Active` dan angka `11 / 12 seats remaining`, responden merasa sudah menemukan jawaban yang benar.
- Ini justru membuktikan kenapa SUS tidak boleh berdiri sendiri tanpa metrik efektivitas objektif.

### 6. Kenapa responden kalian 5 orang padahal ketentuan tugas menyebut 3 responden? Dan bagaimana dengan bias 4/5 dari Ilkom?
- Minimal tugas adalah 3 responden; kami menguji 5 responden (`P1 sampai P5`) agar pola masalah lebih terlihat jelas, dan ternyata `UP-01` muncul di 5/5 orang, `UP-02` dan `UP-03` di 4/5 orang.
- Kami mengakui secara terbuka di keterbatasan bahwa 4 dari 5 responden berasal dari Ilmu Komputer yang terbiasa dengan aplikasi web. Fakta bahwa mahasiswa Ilkom saja gagal 80% di T1 justru memperkuat bukti bahwa masalah kejelasan jadwal (`UP-01`) dan kursi (`UP-02`) memang parah, pengguna non-IT kemungkinan akan mengalami hambatan yang lebih besar lagi (terlihat pada P5 dari Psikologi yang sempat terhambat jargon `seeded foundation_completed attribute`).

### 7. Kenapa P5 diuji secara remote dengan Safari, sedangkan P1 sampai P4 tatap muka dengan Chrome? Apakah adil dibandingkan?
- Kami mencatat perbedaan perangkat dan mode sesi itu sebagai keterbatasan studi.
- Untuk menjaga konsistensi, seluruh skenario, script fasilitator, urutan SEQ/SUS, dan kondisi data sesi (`13 Desember 2026`, `11 / 12 seats remaining`) tetap identik untuk kelima responden. Menariknya, masalah yang dialami P5 (`UP-01`, `UP-02`, `UP-03`, `UP-07`) persis sama dengan responden tatap muka.

### 8. Kenapa T1 batas waktunya 4 menit, tapi P1 tetap dicatat 635,5 detik?
- Sesuai aturan yang kami tetapkan *sebelum* sesi pertama (Bagian 1.5 laporan): batas estimasi waktu dipakai sebagai aturan penilaian sukses/gagal, tetapi saat sesi berlangsung responden tetap dibiarkan melanjutkan agar kami bisa mengamati perilaku dan masalah usabilitas sampai tuntas.
- Karena itu P1 tetap dihitung **Gagal** pada T1 (melewati batas waktu & menyerah), sementara waktu aktual 635,5 detik dicatat sebagai bukti parahnya dampak `UP-01` dan `UP-06`.

---

## Pertanyaan Sintesis (Keterkaitan Tugas 6 & Tugas 7)

### 9. Kenapa `UP-01` diprioritaskan di atas `BUG-02`, padahal `BUG-02` adalah functional defect Severity Tinggi?
- Keduanya wajib diperbaiki sebelum rilis (*blocker*), jadi selisih prioritasnya sangat tipis.
- Kami menaruh `UP-01` di urutan #1 karena **dampaknya sistemik pada alur utama (5 dari 5 pengguna baru terdampak langsung saat pertama membuka jadwal, completion rate T1 jatuh ke 20%)**.
- Sementara `BUG-02` di urutan #2 karena memicu *false confirmation* yang sangat berbahaya, tetapi hanya terjadi pada jalur spesifik (daftar → batal → tombol Back → submit ulang). Dalam satu sprint, keduanya harus langsung diselesaikan bersamaan.

### 10. Jika disuruh memilih satu saja, lebih penting Validation Testing atau Usability Testing?
- Tidak bisa dipilih salah satu karena keduanya menangkap kelas kegagalan yang berbeda:
  - Tanpa **Validation Testing**, kita tidak akan pernah menangkap `BUG-02` (cache tombol Back), `BUG-01` (501 char), atau memastikan isolasi RBAC `403`.
  - Tanpa **Usability Testing**, kita akan meloloskan aplikasi yang lulus 92,6% test case tetapi gagal dipakai 80% pengguna baru di langkah paling awal (`UP-01`, `UP-02`, `UP-03`).
- Kualitas perangkat lunak baru utuh jika sistem **benar secara aturan** sekaligus **jelas bagi penggunanya**.

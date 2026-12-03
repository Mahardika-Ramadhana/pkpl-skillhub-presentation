# Naskah Bicara, 10 Menit

Bukan teks hafalan. Setiap slide punya poin wajib, sampaikan dengan kalimat sendiri. Catatan yang sama muncul di deck saat menekan `N`, lengkap dengan timer. Semua angka di sini sama dengan laporan final Tugas 6 dan Tugas 7.

Aturan panggung

1. Tunjuk area yang diperbesar di screenshot, lalu jelaskan artinya. Jangan membaca tabel.
2. Sebut nama pembicara berikutnya saat berpindah.
3. Target selesai 9.30 sampai 10.00.

## Bagian 1, Konteks

### Slide 1, Pembuka | Mahardika, 0.20

Judul di layar: *Lulus 92,6% test case, tetapi 4 dari 5 pengguna baru gagal di task pertama*

- Buka dengan temuan utama.
- Secara fungsional SkillHub lulus 25 dari 27 test case, tingkat lulus 92,6 persen.
- Tetapi pada usability testing hanya satu dari lima pengguna baru yang berhasil di task pertama, yaitu menemukan sesi terdekat yang masih bisa didaftar beserta sisa kursinya.
- Sepuluh menit ke depan kami ceritakan apa yang diuji, apa yang ditemukan, seberapa serius, dan apa yang perlu diperbaiki lebih dahulu.

### Slide 2, Konteks | Mahardika, 0.40

Judul di layar: *SkillHub adalah website pendaftaran workshop kampus dengan kursi terbatas*

- SkillHub adalah aplikasi pendaftaran workshop kampus dengan kursi terbatas, learning goal, konfirmasi kehadiran, dan prasyarat.
- Kedua tugas menilai peran Student pada tiga alur, mencari workshop, mendaftar kursi, lalu mengelola registrasi.
- Dua area yang diperbesar di screenshot adalah pencarian dan filter, serta label prasyarat dan sesi terdekat, yang nanti menjadi pusat temuan.
- Di bawah adalah pembagian peran kami di Tugas 6 dan Tugas 7.

## Bagian 2, Validation testing

### Slide 3, Desain validation testing | Mahardika, 1.00

Judul di layar: *27 test case black-box diturunkan dari 10 kebutuhan dan 9 aturan bisnis dengan empat teknik*

- Dari panduan mahasiswa SkillHub kami turunkan 10 kebutuhan Student dan 9 aturan bisnis, lalu 26 test case terencana ditambah satu kasus eksplorasi, TC-27, yang muncul dari TC-16.
- Empat teknik dipakai, partisi ekivalensi, analisis nilai batas, tabel keputusan, dan transisi status.
- Di kanan ada bagian yang tidak diuji beserta alasannya, misalnya peran Staff karena aksinya memengaruhi kelompok lain di server yang sama.

### Slide 4, Hasil validation testing | Mahardika, 1.00

Judul di layar: *25 dari 27 test case lulus, kedua cacat menyangkut umpan balik kepada pengguna, bukan kerusakan data*

- Hasilnya 25 Pass, 2 Fail, tanpa Blocked maupun Not Run, tingkat lulus 92,6 persen.
- Aturan inti berjalan sesuai panduan, termasuk pembatasan akses, URL registrasi akun lain dijawab 403.
- Dua kegagalan muncul di tepi alur dan menyangkut umpan balik kepada pengguna, bukan kerusakan data.
- Detailnya dibawakan Raditya.

## Bagian 3, Defect utama

### Slide 5, BUG-02 | Raditya, 1.00

Judul di layar: *BUG-02  Kirim ulang form lewat tombol Back menampilkan pesan sukses tanpa membuat registrasi*

- BUG-02 ditemukan lewat kasus eksplorasi TC-27, turunan TC-16.
- Setelah registrasi dibatalkan, tombol Back membuka lagi form registrasi, lalu form dikirim.
- Muncul pesan Registration submitted, Your seat is reserved, tetapi yang tampil registrasi SH-RPZPGT5IRSLU yang tetap Cancelled dan terminal, riwayat tidak bertambah, dan tidak ada registrasi baru, juga setelah refresh.
- Severity tinggi karena konfirmasi sukses palsu pada fungsi inti.
- Kami replikasi dari awal dengan registrasi SH-QZZDFQWTHKKH dan hasilnya sama.

### Slide 6, BUG-01 dan U-6 | Raditya, 1.00

Judul di layar: *BUG-01 memotong input tanpa pesan, U-6 menampilkan sesi yang sudah tutup sebagai active*

- Di kiri BUG-01.
- Teks 501 karakter yang ditempel ke form ubah goal terpotong menjadi 500, huruf z terbuang tanpa pemberitahuan, dan Save tetap berhasil.
- Severity rendah karena aturan 500 karakter tidak dilanggar, tetapi isi masukan berubah tanpa sepengetahuan pengguna.
- Di kanan U-6, pengamatan usabilitas dari TC-15 dan TC-17.
- Sesi yang tenggatnya lewat tetap berlabel active dan bisa dipilih, baru ditolak saat dikirim.
- Di Tugas 7 hal yang sama teramati lagi pada T1.
- Serahkan ke Pison.

## Bagian 4, Usability testing

### Slide 7, Studi usability | Pison, 1.20

Judul di layar: *Lima pengguna baru mengerjakan lima task inti secara moderated think aloud*

- Tugas 7 menguji apakah pengguna baru dapat mencapai tujuannya dengan mudah, mengacu ISO 9241-11.
- Lima responden belum pernah membuka SkillHub, dianonimkan sebagai P1 sampai P5.
- Empat mahasiswa Ilmu Komputer, satu mahasiswa Psikologi.
- Status foundation akun dicatat karena menentukan jawaban benar T2.
- Setiap sesi diawali consent, lalu lima task dengan SEQ setelah tiap task, SUS setelah task terakhir, dan wawancara singkat.
- Sampel lima orang cukup untuk menemukan problem, tetapi belum cukup untuk kesimpulan statistik.

## Bagian 5, Hasil usability testing

### Slide 8, Completion dan time on task | Pison, 0.45

Judul di layar: *Mendaftar sampai membatalkan sudah mudah, tetapi T1 hanya berhasil pada 1 dari 5 responden*

- T3, T4, dan T5 diselesaikan kelima responden dengan median 47,2, 36,0, dan 20,7 detik, SEQ 6,8 sampai 7,0.
- T1 hanya berhasil pada satu dari lima responden dengan 2,2 error per percobaan, T2 tiga dari lima.
- Error terbanyak adalah salah membaca informasi, delapan kejadian, disusul pesan validasi, tujuh, dan berpusat pada jadwal sesi.

### Slide 9, SEQ dan SUS | Pison, 0.35

Judul di layar: *SUS 79,5 di atas benchmark 68, tetapi SEQ T1 lebih tinggi daripada hasilnya*

- Rata-rata SUS kelima responden 79,5, sebaran 75,0 sampai 85,0, di atas benchmark 68 yang menurut materi adalah rata-rata, tetapi belum mencapai 80 yang tergolong excellent.
- Dengan lima responden, rata-rata ini hanya indikator kasar.
- Tetapi SEQ T1 lebih tinggi daripada hasilnya.
- P5 memberi 7 dan P2 memberi 5, padahal keduanya gagal tanpa menyadarinya.
- Karena itu rendahnya completion rate T1 lebih tepat dibaca sebagai masalah kejelasan informasi, UP-01 dan UP-02, daripada kesulitan yang dirasakan.

### Slide 10, Usability problem utama | Pison, 0.45

Judul di layar: *Tiga problem teratas ada pada kejelasan jadwal sesi, sisa kursi, dan prasyarat*

- Delapan problem ditemukan, tiga teratas ada di sini.
- UP-01 severity 4, kelima responden terdampak.
- Sesi yang sudah lewat dan inactive tetap tampil dan tampak dapat didaftar.
- P2 memilih 17 November yang sudah lewat, P1 dan P4 memilih 12 Desember yang inactive.
- UP-02 severity 3, empat responden.
- P4 dan P5 membaca 11 per 12 seats remaining sebagai satu kursi tersisa.
- UP-03 severity 3, empat responden.
- Kalimat seeded foundation_completed attribute sulit dipahami, P5 meminta bagian Requirements yang jelas.
- Screenshot diambil dari halaman yang sama saat Tugas 6.
- Serahkan ke Raditya.

## Bagian 6, Sintesis

### Slide 11, Keterkaitan kedua pengujian | Raditya, 0.35

Judul di layar: *Pengamatan usabilitas di Tugas 6 terbukti menghambat pengguna baru di Tugas 7*

- Bagian tengah adalah temuan yang muncul di kedua pengujian.
- U-6, label Active yang tidak konsisten dengan aturan server, menjadi UP-01 severity 4.
- U-2, format kursi yang tidak seragam, menjadi UP-02.
- Jadi pengamatan usabilitas di Tugas 6 terbukti menghambat pengguna baru di Tugas 7.
- Di kiri, BUG-02, BUG-01, dan uji akses 403 hanya tertangkap black-box karena ada di tepi alur yang tidak dilalui task usability.
- Di kanan, istilah prasyarat, pencarian qa testing, dan SEQ yang tinggi walau gagal tidak melanggar kebutuhan dan baru terlihat saat pengguna mencoba.
- Serahkan ke Mahardika.

### Slide 12, Rekomendasi prioritas | Mahardika, 0.30

Judul di layar: *Jadwal sesi dan konfirmasi palsu wajib diperbaiki sebelum rilis*

- Urutan perbaikan mengikuti severity dan dampaknya bagi pengguna.
- UP-01 severity 4 wajib diperbaiki sebelum rilis karena completion rate T1 turun ke 20 persen.
- BUG-02 berprioritas tinggi di Tugas 6, juga diperbaiki sebelum rilis.
- Berikutnya UP-02 dan UP-03 severity 3, lalu UP-04 severity 2.
- Grafik kanan menunjukkan severity terhadap jumlah responden terdampak, sumber urutan di laporan Tugas 7.

### Slide 13, Keterbatasan dan pelajaran | Mahardika, 0.20

Judul di layar: *Lulus spesifikasi belum berarti mudah dipakai*

- Keterbatasan kami, empat dari lima responden dari Ilmu Komputer, katalog hanya punya satu sesi yang bisa didaftar sehingga T4 mengubah goal, P5 diuji remote di perangkatnya sendiri, dan studi hanya satu putaran.
- Yang akan diuji berikutnya adalah celah cakupan di Tugas 6, yaitu peran Staff, momen tepat 24 jam, jendela 30 hari pada registrasi baru, filter Online dan Hybrid, serta uji ulang setelah perbaikan.
- Dua pelajaran, lulus spesifikasi belum berarti jelas bagi pengguna, dan skor kepuasan perlu dibaca bersama hasil task.

### Slide 14, Tautan dan kontribusi | Semua, 0.05

Judul di layar: *Laporan lengkap dan pernyataan kontribusi*

- Terima kasih.
- Slide terakhir memuat tautan laporan Tugas 6 dan Tugas 7 beserta QR, serta pernyataan kontribusi kami bertiga.
- Kami siap menjawab pertanyaan tentang kedua tugas.
## Demo cadangan, paling lama 2 menit

Hanya bila diminta saat tanya jawab. Screenshot di slide 2, 5, 6, dan 10 sudah menjadi materi demo.

1. Buka tab yang sudah login sebagai akun uji di `202.10.34.130/sqa/skillhub`.
2. Buka detail QA Test Open Workshop 7K2, tunjukkan sesi lewat atau inactive yang masih tampil (UP-01) dan format `11 / 12 seats remaining` (UP-02).
3. Bila jaringan kelas bermasalah, kembali ke slide 10.

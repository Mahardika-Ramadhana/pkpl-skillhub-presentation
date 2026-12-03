# Naskah Presentasi

Naskah yang sama tampil di jendela presenter (tombol Presenter atau `P`). Target total sekitar 10 menit.

## Slide 1, Pembuka

*Mahardika, target 0.20*

Selamat sore semuanya. Kami kelompok yang menguji website SkillHub. Saya Mahardika, bersama Raditya dan Pison. Hasil validation testing kami menunjukkan 25 dari 27 test case lulus, atau 92,6 persen. Tetapi saat lima pengguna baru mencobanya, empat orang gagal di task pertama. Dalam sepuluh menit ini kami akan menunjukkan apa yang kami uji, apa yang kami temukan, seberapa serius temuannya, dan apa yang perlu diperbaiki lebih dahulu.

## Slide 2, Konteks

*Mahardika, target 0.40*

SkillHub adalah website pendaftaran workshop kampus. Kursinya terbatas, setiap pendaftar menulis learning goal dan mengonfirmasi kehadiran, dan beberapa workshop punya prasyarat. Kami menguji peran Student pada tiga alur utama, yaitu mencari workshop, mendaftar kursi, lalu mengelola registrasi. Di layar terlihat halaman Explore workshops, lengkap dengan pencarian dan filter, label prasyarat, serta jadwal sesi terdekat. Bagian inilah yang nanti banyak muncul dalam temuan kami. Di Tugas 6 kami membagi ranah pengujian per orang, sedangkan di Tugas 7 kami bergantian menjadi fasilitator dan note-taker.

## Slide 3, Desain validation testing

*Mahardika, target 1.00*

Untuk validation testing, kami membaca panduan mahasiswa SkillHub dan menurunkan sepuluh kebutuhan untuk peran Student serta sembilan aturan bisnis. Dari situ kami menyusun 26 test case, ditambah satu kasus eksplorasi, yaitu TC-27. Kami memakai empat teknik black-box. Equivalence partitioning untuk input yang valid dan tidak valid. Boundary value analysis untuk nilai batas, misalnya learning goal 9, 10, 500, dan 501 karakter, serta batas 24 jam. Decision table untuk kombinasi syarat pendaftaran. Dan state transition untuk perubahan status, dari Submitted ke Cancelled lalu daftar ulang. Ada juga bagian yang tidak kami uji. Peran Staff tidak kami sentuh karena aksinya memengaruhi kelompok lain di server yang sama. Momen tepat 24 jam sebelum sesi tidak bisa kami tangkap persis. Jendela 30 hari untuk registrasi baru tidak teruji karena TC-16 dialihkan ke skenario pembatalan. Dan validasi server di atas 500 karakter tidak bisa diuji karena form sudah memotong input lebih dulu.

## Slide 4, Hasil validation testing

*Mahardika, target 1.00*

Dari 27 test case, 25 lulus dan 2 gagal, tanpa ada yang blocked maupun tidak dijalankan. Tingkat lulusnya 92,6 persen. Aturan inti SkillHub berjalan sesuai panduan, mulai dari kuota kursi, larangan daftar ganda, tenggat 24 jam, jendela 30 hari, prasyarat, status terminal, sampai pembatasan akses. Ketika kami membuka registrasi milik akun lain lewat URL, sistem menolaknya dengan kode 403. Dua kegagalan ada di TC-20 dan TC-27. Keduanya bukan kerusakan data, melainkan umpan balik yang keliru kepada pengguna. Detailnya akan dijelaskan oleh Raditya.

## Slide 5, BUG-02

*Raditya, target 1.00*

Terima kasih. Defect paling serius adalah BUG-02, dengan severity tinggi. Kami menemukannya lewat kasus eksplorasi TC-27. Langkahnya begini. Kami mendaftar, lalu membatalkan registrasi itu. Setelah itu kami menekan tombol Back di browser sampai form registrasi muncul lagi, lalu form itu kami kirim. Hasilnya, muncul pesan Registration submitted, your seat is reserved. Padahal registrasi yang tampil tetap berstatus Cancelled, riwayatnya tidak bertambah, dan tidak ada registrasi baru, bahkan setelah halaman dimuat ulang. Seharusnya sistem membuat registrasi baru, atau menolak dengan pesan yang jelas. Dampaknya, mahasiswa bisa mengira sudah memegang kursi padahal tidak terdaftar. Kami mengulang pengujian ini dari awal dengan registrasi baru, dan hasilnya tetap sama.

## Slide 6, BUG-01 dan U-6

*Raditya, target 1.00*

Di sebelah kiri ada BUG-01, dengan severity rendah. Saat kami menempelkan teks sepanjang 501 karakter ke form ubah learning goal, form hanya memuat 500 karakter. Huruf terakhir terbuang tanpa pemberitahuan, dan penyimpanan tetap berhasil. Seharusnya input itu ditolak dan goal lama tetap tersimpan. Batas 500 karakter memang terjaga, tetapi isi tulisan pengguna berubah tanpa mereka sadari. Di sebelah kanan ada U-6, pengamatan usabilitas dari TC-15 dan TC-17. Sesi yang sudah lewat tenggat tetap bertuliskan active dan masih bisa dipilih, lalu baru ditolak setelah form dikirim. Di Tugas 6 ini terlihat seperti masalah kecil. Tetapi di Tugas 7, masalah yang sama muncul lagi pada responden. Pison akan menjelaskan hasil usability testing kami.

## Slide 7, Studi usability

*Pison, target 1.20*

Terima kasih. Di Tugas 7, pertanyaannya berbeda. Kami ingin tahu apakah pengguna baru bisa mencapai tujuannya dengan mudah. Kami mengukur effectiveness, efficiency, dan satisfaction sesuai ISO 9241-11, ditambah learnability dan error tolerance. Respondennya lima orang yang belum pernah membuka SkillHub, kami sebut P1 sampai P5. Empat orang dari Ilmu Komputer dan satu dari Psikologi. Empat sesi berlangsung tatap muka pada 24 November, dan satu sesi dilakukan secara remote dengan berbagi layar pada 25 November. Setiap sesi dimulai dengan persetujuan responden. Responden lalu mengerjakan lima task sambil menyuarakan pikirannya, mengisi SEQ setelah setiap task, mengisi SUS di akhir, lalu diwawancarai singkat. Kelima task itu adalah mencari sesi terdekat beserta sisa kursinya, mengecek apakah boleh ikut Design Thinking Studio, mendaftar, mengubah learning goal, dan membatalkan pendaftaran. Lima responden memang sampel kecil. Jumlah ini cukup untuk menemukan masalah, tetapi belum cukup untuk menarik kesimpulan statistik.

## Slide 8, Completion dan time on task

*Pison, target 0.45*

Hasilnya cukup kontras. Task mendaftar, mengubah learning goal, dan membatalkan diselesaikan oleh kelima responden, dengan median waktu antara 20 dan 47 detik. Nilai SEQ-nya juga tinggi, antara 6,8 dan 7. Masalahnya ada di dua task awal. Task pertama hanya berhasil pada satu dari lima responden, dengan rata-rata 2,2 error setiap percobaan. Task kedua berhasil pada tiga dari lima responden. Dari 21 error yang kami catat, paling banyak berupa salah membaca informasi, disusul penolakan oleh pesan validasi.

## Slide 9, SEQ dan SUS

*Pison, target 0.35*

Rata-rata skor SUS dari kelima responden adalah 79,5, dengan rentang 75 sampai 85. Angka ini berada di atas rata-rata 68. Namun ada hal yang menarik. Rata-rata SEQ untuk task pertama 5,6 dari 7, padahal tingkat keberhasilannya hanya 20 persen. P5 memberi nilai 7 dan P2 memberi nilai 5, padahal keduanya gagal tanpa menyadarinya. Jadi kegagalan di task pertama lebih tepat dilihat sebagai masalah kejelasan informasi, bukan karena responden merasa kesulitan.

## Slide 10, Usability problem utama

*Pison, target 0.45*

Kami menemukan delapan usability problem, dan tiga yang paling berat ada di layar ini. UP-01 berseverity 4 dan dialami kelima responden. Sesi yang sudah lewat dan sesi yang tidak aktif tetap ditampilkan seolah masih bisa didaftar. P2 memilih sesi 17 November yang sudah lewat, sementara P1 dan P4 memilih sesi 12 Desember yang tidak aktif. UP-02 berseverity 3 dan dialami empat responden. Tulisan sebelas per dua belas seats remaining dibaca sebagai sisa satu kursi. UP-03 juga berseverity 3 dan dialami empat responden. Kalimat tentang prasyarat foundation memakai istilah teknis, sehingga responden harus membacanya berulang kali. Selanjutnya Raditya akan menghubungkan temuan dari kedua tugas.

## Slide 11, Keterkaitan kedua pengujian

*Raditya, target 0.35*

Ada temuan yang muncul di kedua pengujian. Masalah label active di Tugas 6, yaitu U-6, menjadi UP-01, problem paling berat di Tugas 7. Format kursi yang tidak seragam, yaitu U-2, menjadi UP-02. Jadi catatan yang di Tugas 6 tampak kecil ternyata benar-benar menghambat pengguna baru. Ada juga temuan yang hanya tertangkap oleh salah satu pengujian. BUG-02, BUG-01, dan uji akses 403 hanya terlihat lewat black-box, karena berada di tepi alur yang tidak dilalui task usability. Sebaliknya, istilah prasyarat, pencarian qa testing yang tidak menemukan hasil, dan nilai SEQ yang tinggi meski gagal, baru terlihat ketika pengguna mencoba sendiri. Artinya, kedua pengujian ini saling melengkapi. Mahardika akan menyampaikan rekomendasi kami.

## Slide 12, Rekomendasi prioritas

*Mahardika, target 0.30*

Berdasarkan severity dan dampaknya bagi pengguna, ini lima perbaikan yang kami sarankan. Pertama, sembunyikan sesi yang sudah lewat dan tampilkan sesi yang bisa didaftar paling atas. Kedua, tolak pengiriman form dari halaman yang dibuka lewat tombol Back, dan jangan tampilkan pesan sukses jika tidak ada registrasi baru. Ketiga, tuliskan sisa kursi dalam kalimat yang jelas dan seragam. Keempat, ganti istilah prasyarat dengan bahasa yang mudah dipahami. Kelima, jelaskan alasannya ketika sebuah workshop tidak punya sesi.

## Slide 13, Keterbatasan dan pelajaran

*Mahardika, target 0.20*

Pekerjaan kami punya beberapa keterbatasan. Empat dari lima responden berasal dari Ilmu Komputer. Hanya ada satu sesi yang bisa didaftar, sehingga task keempat mengubah learning goal, bukan pindah sesi. P5 diuji secara remote dengan perangkatnya sendiri, dan pengujian hanya dilakukan satu putaran. Jika ada waktu lebih, kami ingin menguji peran Staff, momen tepat 24 jam, jendela 30 hari untuk registrasi baru, filter Online dan Hybrid, serta menguji ulang setelah perbaikan. Ada dua pelajaran yang kami dapat. Pertama, sistem yang benar menurut aturan belum tentu jelas bagi penggunanya. Kedua, skor kepuasan perlu dibaca bersama hasil task.

## Slide 14, Tautan dan kontribusi

*Semua, target 0.05*

Tautan laporan Tugas 6 dan Tugas 7, serta pembagian kontribusi kami, ada di slide ini. Terima kasih, kami siap menjawab pertanyaan.

## Demo cadangan

Hanya bila diminta saat tanya jawab, paling lama 2 menit. Buka detail QA Test Open Workshop 7K2 di `202.10.34.130/sqa/skillhub`, tunjukkan sesi lewat atau inactive yang masih tampil (UP-01) dan format `11 / 12 seats remaining` (UP-02). Bila jaringan bermasalah, kembali ke slide 10.

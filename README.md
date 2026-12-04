
# EduAnalyze AI


<p align="center">
  <strong>Proyek Capstone Generative AI</strong>
</p>

---

## Identitas Pengembang

| Keterangan | Informasi |
|---|---|
| Nama | Muhammad Hafiz Saputra |
| NPM | 4524210115 |
| Program Studi | Teknik Informatika |
| Universitas | Universitas Pancasila |
| Nama Proyek | EduAnalyze AI |

---

## 1. Deskripsi Proyek

**EduAnalyze AI** merupakan prototipe aplikasi berbasis Generative AI yang dikembangkan untuk membantu proses analisis komentar atau umpan balik mahasiswa terhadap kegiatan pembelajaran.

Aplikasi ini memungkinkan pengguna memasukkan komentar evaluasi pembelajaran dalam bentuk teks. Selanjutnya, sistem akan memproses komentar tersebut untuk menghasilkan analisis sentimen, identifikasi permasalahan, ringkasan evaluasi, dan rekomendasi perbaikan.

Sistem menggunakan model **Qwen 2.5 (qwen2.5:1.5b)** yang dijalankan secara lokal melalui **Ollama**.

EduAnalyze AI dirancang sebagai alat bantu analisis agar pengajar dapat memahami umpan balik mahasiswa secara lebih terstruktur dan efisien.

## 2. Latar Belakang

Dalam proses pembelajaran, mahasiswa biasanya memberikan evaluasi atau umpan balik mengenai pengalaman mereka selama mengikuti perkuliahan.

Komentar tersebut dapat berisi pendapat mengenai penyampaian materi, tugas dan penilaian, interaksi antara dosen dan mahasiswa, serta fasilitas pembelajaran.

Namun, apabila jumlah komentar cukup banyak, proses membaca dan mengelompokkan komentar secara manual dapat membutuhkan waktu.

Oleh karena itu, EduAnalyze AI dikembangkan untuk membantu mengolah komentar mahasiswa secara otomatis menggunakan teknologi Generative AI.

## 3. Tujuan Pengembangan

Tujuan pengembangan aplikasi ini adalah:

1. Mengidentifikasi sentimen dari komentar evaluasi mahasiswa.
2. Mengelompokkan komentar berdasarkan kategori permasalahan.
3. Menghasilkan ringkasan dari komentar yang diberikan.
4. Memberikan rekomendasi perbaikan berdasarkan hasil analisis.
5. Mengembangkan aplikasi berbasis Generative AI yang dapat dijalankan secara lokal.

## 4. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Python | Bahasa pemrograman backend |
| Flask | Framework aplikasi web |
| Ollama | Menjalankan model AI secara lokal |
| Qwen 2.5 | Model Generative AI |
| HTML | Struktur halaman aplikasi |
| CSS | Desain dan tampilan antarmuka |
| JSON | Format keluaran hasil analisis |

## 5. Teknik Generative AI

Dalam pengembangan EduAnalyze AI, diterapkan tiga teknik utama Generative AI.

### 5.1 Persona Prompting

Model diberikan peran sebagai analis evaluasi pembelajaran.

Teknik ini bertujuan mengarahkan model agar fokus dalam menganalisis komentar mahasiswa sesuai dengan konteks aplikasi.

### 5.2 Few-shot Prompting

Model diberikan beberapa contoh komentar beserta hasil klasifikasi yang diharapkan.

Contoh tersebut digunakan sebagai acuan agar model memiliki gambaran mengenai cara mengidentifikasi sentimen dan kategori komentar baru.

### 5.3 Prompt Chaining

Teknik ini membagi proses analisis menjadi dua tahapan.

- **Tahap pertama:** Menganalisis sentimen, kategori permasalahan, dan ringkasan komentar.
- **Tahap kedua:** Menghasilkan rekomendasi perbaikan berdasarkan hasil analisis tahap pertama.

Dengan teknik ini, proses analisis dan pembuatan rekomendasi menjadi lebih terstruktur.

## 6. Fitur Utama Aplikasi

Fitur yang tersedia pada prototipe EduAnalyze AI meliputi:

- **Analisis Sentimen:** Mengidentifikasi komentar sebagai Positif, Netral, atau Negatif.
- **Identifikasi Permasalahan:** Mengelompokkan komentar berdasarkan kategori evaluasi.
- **Ringkasan Evaluasi:** Menghasilkan rangkuman dari komentar mahasiswa.
- **Rekomendasi Perbaikan:** Memberikan saran berdasarkan permasalahan yang ditemukan.

### Kategori Analisis

Kategori yang digunakan dalam sistem:

1. Penyampaian Materi
2. Tugas dan Penilaian
3. Interaksi
4. Fasilitas
5. Umum

## 7. Alur Kerja Sistem

Berikut alur kerja aplikasi EduAnalyze AI:

1. Pengguna membuka aplikasi melalui browser.
2. Pengguna memasukkan komentar evaluasi pembelajaran.
3. Backend Flask menerima dan memvalidasi input.
4. Backend mengirimkan permintaan ke Ollama.
5. Model Qwen 2.5 memproses komentar menggunakan prompt yang telah disiapkan.
6. Hasil analisis diteruskan ke tahap prompt chaining untuk menghasilkan rekomendasi.
7. Sistem menampilkan hasil analisis kepada pengguna.

## 8. Contoh Penggunaan

Contoh komentar yang dimasukkan ke dalam aplikasi:

> Materi pembelajaran cukup menarik dan mudah dipahami, tetapi tugas mingguan terlalu banyak dan waktu pengerjaannya kurang memadai.

Berdasarkan komentar tersebut, sistem akan melakukan analisis terhadap:

- Sentimen komentar.
- Kategori permasalahan.
- Ringkasan evaluasi.
- Rekomendasi perbaikan.

Hasil aktual diperoleh ketika komentar diproses langsung melalui aplikasi.

## 9. Evaluasi Sistem

Evaluasi dilakukan untuk mengetahui kualitas hasil analisis yang dihasilkan oleh model.

Rancangan pengujian meliputi:

| Aspek Pengujian | Metode Evaluasi |
|---|---|
| Akurasi Sentimen | Membandingkan hasil prediksi dengan label acuan |
| Akurasi Kategori | Membandingkan kategori prediksi dengan kategori acuan |
| Relevansi Rekomendasi | Menilai kesesuaian rekomendasi menggunakan skala penilaian |
| Waktu Pemrosesan | Mengukur waktu yang dibutuhkan untuk menghasilkan analisis |
| Konsistensi Output | Memeriksa kesesuaian format keluaran model |

**Catatan:** Hasil pengujian kuantitatif belum dicantumkan karena perlu diperoleh melalui pengujian aktual menggunakan dataset sintetis atau data anonim.

## 10. Keamanan, Privasi, dan Etika

Pengembangan aplikasi memperhatikan beberapa aspek berikut:

- Input pengguna dibatasi antara 10 hingga 2.000 karakter.
- Keluaran model diperiksa agar mengikuti format yang diharapkan.
- Pengujian menggunakan data sintetis atau data anonim.
- Komentar tidak disimpan ke database pada rancangan prototipe ini.
- Hasil analisis AI tetap perlu diperiksa oleh manusia.
- Sistem perlu diuji terhadap kemungkinan bias dalam mengklasifikasikan komentar.

Untuk penggunaan pada lingkungan produksi, masih diperlukan penguatan keamanan seperti autentikasi, HTTPS, pembatasan permintaan, dan pengujian keamanan lebih lanjut.

## 11. Biaya dan Keandalan

Aplikasi menggunakan Ollama untuk menjalankan model AI secara lokal.

Dengan pendekatan ini, sistem tidak memerlukan biaya API eksternal untuk setiap permintaan.

Namun, tetap terdapat biaya operasional berupa penggunaan perangkat keras, listrik, dan pemeliharaan perangkat.

Keandalan sistem juga bergantung pada ketersediaan layanan Ollama dan kemampuan perangkat yang digunakan.

## 12. Keterbatasan Sistem

Beberapa keterbatasan prototipe EduAnalyze AI adalah:

1. Model dapat mengalami kesulitan memahami kalimat sarkasme atau ambigu.
2. Komentar yang memiliki sentimen positif dan negatif sekaligus dapat menghasilkan klasifikasi yang kurang tepat.
3. Rekomendasi yang dihasilkan masih memerlukan pemeriksaan pengguna.
4. Waktu pemrosesan bergantung pada spesifikasi perangkat.
5. Pengujian kuantitatif masih perlu dilakukan untuk mengetahui performa sistem secara lebih terukur.

## 13. Pengembangan Selanjutnya

Beberapa pengembangan yang dapat dilakukan ke depannya:

- Menambah variasi dataset sintetis untuk pengujian.
- Melakukan pengukuran akurasi klasifikasi sentimen dan kategori.
- Meningkatkan kualitas rekomendasi yang dihasilkan.
- Melakukan pengujian bias dan konsistensi model.
- Menambahkan fitur keamanan untuk penggunaan yang lebih luas.
- Melakukan pengujian langsung dengan calon pengguna.

## 14. Kesimpulan

EduAnalyze AI merupakan prototipe aplikasi berbasis Generative AI yang dikembangkan untuk membantu menganalisis umpan balik mahasiswa terhadap proses pembelajaran.

Dengan menggunakan model Qwen 2.5 melalui Ollama serta menerapkan Persona Prompting, Few-shot Prompting, dan Prompt Chaining, aplikasi ini dirancang untuk mengidentifikasi sentimen, mengelompokkan permasalahan, membuat ringkasan, serta menghasilkan rekomendasi perbaikan.

Aplikasi ini diharapkan dapat membantu pengajar dalam memahami evaluasi pembelajaran secara lebih terstruktur dan efisien.

Meskipun demikian, hasil analisis AI tetap perlu diverifikasi oleh manusia sebelum digunakan sebagai dasar pengambilan keputusan.

---

**EduAnalyze AI – Generative AI Capstone Project**  
Dikembangkan oleh **Muhammad Hafiz Saputra**  
NPM: **4524210115**

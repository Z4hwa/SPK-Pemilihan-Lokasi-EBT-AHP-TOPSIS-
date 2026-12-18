# ☀️ SPK Lokasi PLTS (AHP dan TOPSIS)

- Kelompok 6
- kelas: D
- Nama Kelompok:
- Deswita Riani (2610312117)
- Muhammad Syahril Ramadhan (2610312109)
- Zahwa Naurah Naryomi (2610312110)

## 📌 Deskripsi Proyek

Aplikasi Pemilihan Lokasi Pembangkit Listrik Tenaga Surya (PLTS) merupakan aplikasi berbasis web yang dikembangkan untuk membantu proses pengambilan keputusan dalam menentukan lokasi pembangunan PLTS terbaik berdasarkan beberapa kriteria penilaian.

Aplikasi ini menggunakan kombinasi dua metode, yaitu **Analytic Hierarchy Process (AHP)** untuk menentukan bobot kepentingan setiap kriteria dan **Technique for Order Preference by Similarity to Ideal Solution (TOPSIS)** untuk melakukan perangkingan lokasi alternatif.

Dengan adanya aplikasi ini, proses pemilihan lokasi PLTS dapat dilakukan secara lebih terstruktur berdasarkan bobot kriteria dan nilai preferensi masing-masing lokasi.

## 🎯 Tujuan Aplikasi

1. Menentukan bobot kepentingan setiap kriteria menggunakan metode AHP.
2. Menguji konsistensi penilaian menggunakan Consistency Ratio (CR).
3. Melakukan perangkingan lokasi alternatif menggunakan metode TOPSIS.
4. Memberikan rekomendasi lokasi pembangunan PLTS berdasarkan nilai preferensi tertinggi.
5. Menyimpan hasil analisis agar dapat digunakan sebagai dokumentasi pengambilan keputusan.

## ⚙️ Metode yang Digunakan

### 1. Analytic Hierarchy Process (AHP)

Metode AHP digunakan untuk menentukan bobot prioritas dari setiap kriteria melalui perbandingan berpasangan.

Tahapan perhitungan:
- Membuat matriks perbandingan berpasangan.
- Menghitung jumlah setiap kolom.
- Melakukan normalisasi matriks.
- Menghitung bobot prioritas setiap kriteria.
- Menghitung Lambda Maksimum (λmax).
- Menghitung Consistency Index (CI).
- Menghitung Consistency Ratio (CR).

Matriks dinyatakan konsisten apabila CR ≤ 0,1.

### 2. Technique for Order Preference by Similarity to Ideal Solution (TOPSIS)

Metode TOPSIS digunakan untuk menentukan peringkat lokasi berdasarkan kedekatannya dengan solusi ideal positif dan jaraknya dari solusi ideal negatif.

Tahapan perhitungan:
- Menyusun matriks keputusan.
- Melakukan normalisasi matriks.
- Menghitung matriks keputusan terbobot.
- Menentukan solusi ideal positif dan negatif.
- Menghitung jarak setiap alternatif terhadap solusi ideal.
- Menghitung nilai preferensi (closeness coefficient).
- Menentukan peringkat lokasi berdasarkan nilai preferensi tertinggi.

## 📊 Kriteria Penilaian

Aplikasi menggunakan 6 kriteria untuk mengevaluasi setiap lokasi alternatif.

| Kode | Kriteria | Jenis |
|---|---|---|
| C1 | Radiasi Matahari (GHI) | Benefit |
| C2 | Jarak ke Jaringan PLN | Cost |
| C3 | Harga Lahan | Cost |
| C4 | Luas Lahan Tersedia | Benefit |
| C5 | Kebutuhan Listrik Setempat | Benefit |
| C6 | Risiko Bencana | Cost |

## 📍 Alternatif Lokasi

Terdapat 8 lokasi alternatif yang dibandingkan:

1. Kupang, Nusa Tenggara Timur
2. Lombok Tengah, Nusa Tenggara Barat
3. Donggala, Sulawesi Tengah
4. Grobogan, Jawa Tengah
5. Karangasem, Bali
6. Muara Enim, Sumatera Selatan
7. Kubu Raya, Kalimantan Barat
8. Aceh Besar, Aceh

## 🏆 Hasil Analisis

Berdasarkan contoh analisis dengan nama **"plts cirata"**, diperoleh hasil perangkingan sebagai berikut:

| Peringkat | Lokasi | Nilai Preferensi |
|---|---|---:|
| 1 | Kubu Raya | 0,7771 |
| 2 | Muara Enim | 0,7468 |
| 3 | Grobogan | 0,6110 |
| 4 | Kupang | 0,5367 |
| 5 | Aceh Besar | 0,3506 |
| 6 | Karangasem | 0,3147 |
| 7 | Lombok Tengah | 0,3084 |
| 8 | Donggala | 0,2304 |

**Hasil terbaik:** Kubu Raya, Kalimantan Barat dengan nilai preferensi 0,7771.

**Catatan:** Nilai Consistency Ratio (CR) pada analisis ini adalah 0,2746, sehingga matriks perbandingan AHP belum konsisten. Hasil perangkingan merupakan rekomendasi awal dan perlu ditinjau kembali.

## ✨ Fitur Aplikasi

- Perhitungan bobot kriteria menggunakan metode AHP.
- Perhitungan konsistensi matriks AHP.
- Perangkingan lokasi menggunakan metode TOPSIS.
- Menampilkan bobot dan persentase setiap kriteria.
- Menampilkan hasil perangkingan lokasi.
- Menampilkan nilai preferensi setiap alternatif.
- Menyimpan hasil analisis.
- Menampilkan ringkasan hasil analisis secara otomatis.

## 🛠️ Teknologi yang Digunakan

Bagian ini perlu disesuaikan dengan teknologi yang benar-benar digunakan dalam source code proyek.

- JavaScript
- Node.js (jika digunakan)
- Express.js (jika digunakan)
- EJS (jika digunakan)
- Sequelize ORM (jika digunakan)
- Database (sesuaikan dengan database proyek)

## 🚀 Cara Menjalankan Aplikasi

1. Clone repository:

   ```bash
   git clone https://github.com/USERNAME/NAMA-REPOSITORY.git
   ```

2. Masuk ke folder proyek:

   ```bash
   cd NAMA-REPOSITORY
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Jalankan aplikasi menggunakan perintah yang sesuai dengan konfigurasi proyek:

   ```bash
   npm start
   ```

5. Buka aplikasi melalui browser sesuai alamat server lokal yang ditampilkan.

## 👨‍🎓 Informasi Proyek

**Mata Kuliah:** Logika Pemrograman

**Program Studi:** S1 Teknik Industri

**Universitas:** Universitas Pembangunan Nasional "Veteran" Jakarta

**Tahun:** 2026

**Jenis Proyek:** Ujian Akhir Semester (UAS)

## 📝 Catatan

Aplikasi ini dikembangkan sebagai proyek akademik untuk menerapkan konsep algoritma, pengambilan keputusan multikriteria, metode AHP dan TOPSIS, serta pengembangan aplikasi berbasis web.

Hasil rekomendasi lokasi tidak menggantikan survei lapangan maupun studi kelayakan teknis dan ekonomi pembangunan PLTS.

# SPK Lokasi PLTS (AHP dan TOPSIS)

Aplikasi web sistem pendukung keputusan untuk memilih lokasi
Pembangkit Listrik Tenaga Surya (PLTS) memakai metode AHP dan TOPSIS.

Proyek Besar Logika Pemrograman, pengganti UAS.

- Kelompok 6
- Kelas : D
- Nama Anggota:
  Deswita Riani (2610312117)
  Muhammad Syahril Ramadhan (2610312109)
  Zahwa Naurah Naryomi (2610312110)

## Teknologi
Node.js, Express, EJS, Sequelize, SQLite

## Fitur
- Perbandingan berpasangan 6 kriteria (skala Saaty 1-9)
- Perhitungan bobot AHP dan pemeriksaan konsistensi (CR)
- Perankingan 8 lokasi dengan TOPSIS
- Ringkasan hasil otomatis
- Riwayat analisis dengan CRUD (tambah, lihat, ubah nama, hapus)

## Prasyarat
- Node.js versi [mis. 18 atau lebih baru]
- npm

## Instalasi
1. Clone repositori:
   ```
   git clone [link repo]
   cd spk-lokasi-plts
   ```
2. Pasang dependensi:
   ```
   npm install
   ```
3. Isi data awal lokasi (jika diperlukan):
   ```
   [perintah seed, mis. node seeders/seedLokasi.js]
   ```

## Cara Menjalankan
```
[mis. npm start atau node app.js]
```
Buka browser di  https://zvfs36d5-3000.asse.devtunnels.ms/

## Cara Menggunakan
1. Buka halaman Riwayat Analisis.
2. Pilih Analisis Baru, isi nama dan perbandingan kriteria.
3. Tekan Hitung untuk melihat bobot, CR, dan peringkat lokasi.

## Struktur Folder
- `models/`: model Sequelize (Analysis, Location, Result)
- `classes/`: class OOP (MetodeMCDM, AHP, TOPSIS)
- `controllers/`: logika permintaan dan akses database
- `routes/`: definisi URL
- `views/`: template EJS
- `public/`: file statis (CSS)
- `seeders/`: data awal lokasi

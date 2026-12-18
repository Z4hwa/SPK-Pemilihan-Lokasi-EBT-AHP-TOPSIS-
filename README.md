
- Kelompok 6
- kelas: D
- Nama Kelompok:
- Deswita Riani (2610312117)
- Muhammad Syahril Ramadhan (2610312109)
- Zahwa Naurah Naryomi (2610312110)
  
# SPK Pemilihan Lokasi EBT (AHP + TOPSIS)
Node.js, Express, EJS (layout.ejs), Sequelize (SQLite).
## Menjalankan
    npm install
    npm start        # http://localhost:3000 (seed otomatis 300+ lokasi saat database kosong)
## Struktur
classes/ (OOP: DecisionMethod > AHP, TOPSIS) · models/ (Sequelize) · services/ · routes/ · views/ · data/seed.js
## Catatan data
Nilai C1-C8 pada seed adalah estimasi. Ganti dengan data ESDM/GIS (Global Solar Atlas, DEMNAS, InaRISK, dll.) lewat menu Data lokasi atau ubah data/seed.js.
## Alur data riil
1. Unduh data Indonesia dari Global Integrated Power Tracker (GEM), saring PLTS/PLTB, simpan sebagai CSV sesuai template (menu Impor CSV).
2. Isi c1–c8 dari GIS (QGIS: Point Sampling/Zonal Statistics) sesuai dokumen kriteria.
3. Impor CSV, klik "Hapus data contoh", lalu jalankan analisis dengan cakupan "Hanya data riil".
## Fitur tambahan
Penjelasan hasil otomatis (aturan + opsional Claude API: `ANTHROPIC_API_KEY=... npm start`), analisis sensitivitas, tabel langkah TOPSIS, grafik Chart.js, peta Leaflet (butuh latitude/longitude), preset skenario bobot. Uji: `npm test`.


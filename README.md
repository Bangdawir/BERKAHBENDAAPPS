# Berkah Benda Business Management System

## Cara menjalankan
1. Ekstrak folder `berkah-benda-app`.
2. Buka `index.html` di browser untuk mencoba mode lokal.
3. Untuk PWA/service worker, jalankan melalui hosting HTTPS (GitHub Pages, Netlify, atau server lokal).
4. Logo Berkah Benda berada di `logo-berkah-benda.png`.

## Fitur yang sudah aktif pada mode lokal
- Dashboard ringkasan dan grafik omzet.
- Input/edit/hapus omzet harian.
- Klasifikasi omzet otomatis berdasarkan ambang yang diatur admin.
- Laporan barang kosong, request pelanggan, dan kendala.
- Tindak lanjut status dan catatan kepala toko.
- Data karyawan, SOP, pengumuman, evaluasi privat.
- AI assistant lokal berbasis aturan/ringkasan data (bukan model AI eksternal).
- Ekspor CSV, cetak, backup dan restore JSON.
- Penyimpanan browser menggunakan localStorage.

## Integrasi Google
Folder ini menyertakan `Code.gs` dan `INTEGRASI-GOOGLE.md` untuk menyiapkan Google Apps Script API. Setelah Apps Script dipasang dan URL Web App dimasukkan di Pengaturan, tombol Sinkronkan sekarang membaca data pusat; perubahan omzet/laporan dari aplikasi akan dikirim ke tab pusat Google Sheets. Ikuti petunjuk integrasi sebelum digunakan. Google Form masih perlu dipetakan ke tab pusat sesuai nama pertanyaan/kolom formulir.

### Alur integrasi produksi yang disarankan
1. Buat Google Form laporan operasional dan Google Form omzet harian.
2. Hubungkan kedua form ke satu Google Spreadsheet.
3. Buat Apps Script Web App sebagai API untuk membaca data form dan menerima perubahan tindak lanjut dari admin.
4. Tambahkan autentikasi admin dan validasi server-side sebelum membuka data evaluasi/teguran.
5. Hubungkan API tersebut ke fungsi fetch di `app.js`.

## Batasan
- Data lokal hanya tersedia di browser/perangkat yang digunakan.
- Belum ada multi-user login, push notification server, upload foto ke cloud, atau AI API eksternal.
- Kategori omzet menggunakan ambang statis yang bisa dikonfigurasi. Untuk penilaian yang lebih akurat, tetapkan standar setelah tersedia histori omzet yang cukup dan pertimbangkan perbandingan hari sejenis.
- Klasifikasi omzet bukan ukuran langsung jumlah pengunjung.

## Warna brand
Maroon `#A50000`, orange `#FF8A00`, cream `#FFF1E8`, putih `#FFFFFF`.

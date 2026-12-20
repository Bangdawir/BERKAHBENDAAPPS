# Mengaktifkan Google Sheets

## A. Siapkan spreadsheet pusat
1. Buat satu Google Spreadsheet baru, misalnya **Database Berkah Benda**.
2. Buka **Ekstensi > Apps Script**.
3. Hapus kode contoh lalu salin seluruh isi `Code.gs` dari folder aplikasi ke editor Apps Script.
4. Simpan, pilih fungsi `setupBerkahBenda`, lalu klik **Run/Jalankan** dan setujui izin Google.
5. Kembali ke spreadsheet. Dua tab `BB_Omzet` dan `BB_Laporan` akan dibuat otomatis.

## B. Hubungkan Google Form
Untuk setiap Google Form, buka tab **Respons > Tautkan ke Spreadsheet yang sudah ada**, lalu pilih **Database Berkah Benda**. Form boleh memiliki tab respons sendiri; tab respons asli jangan dihapus. Untuk memasukkan respons Form ke tabel operasional, salin/rapikan respons ke tab `BB_Omzet` atau `BB_Laporan` dengan kolom yang sesuai. Kolom wajib laporan: `id,type,name,date,title,quantity,detail,status,priority,adminNote,source,created,updated`. Kolom omzet: `id,date,amount,note,source,created`.

Jenis laporan gunakan `stock`, `request`, atau `issue`. Isi `id` harus unik. Untuk laporan baru, status awal `Baru`, sumber `Google Form`.

## C. Publikasikan API
1. Di Apps Script klik **Deploy > New deployment**.
2. Pilih jenis **Web app**.
3. Execute as: **Me**. Who has access: **Anyone** (siapa pun yang memiliki URL dapat mengakses API).
4. Deploy, izinkan akses, lalu salin URL yang berakhiran `/exec`.
5. Tempel URL itu ke menu aplikasi **Pengaturan > Apps Script Web App URL**. Simpan.

## D. Catatan penting
- URL Web App adalah kunci akses. Jangan membagikannya secara publik jika spreadsheet berisi informasi internal.
- Script ini menyediakan tab pusat untuk data aplikasi. Respons Google Form tetap tersimpan di tab respons asli; sinkronisasi/penyalinan respons ke tab pusat perlu dilakukan sesuai kolom di atas.
- Jangan gunakan data evaluasi karyawan yang sensitif sebelum autentikasi admin ditambahkan. Versi ini belum menerapkan login/otorisasi per pengguna.
- Setelah mengubah kode Apps Script, buat deployment versi baru (Deploy > Manage deployments > Edit > New version).

# PulsaKu: Sistem Informasi Penjualan Pulsa dan Paket Data
Tugas kuliah untuk mengelola paket, customer, mitra, dan transaksi.
Teknologi: HTML5, CSS3, JavaScript, PHP 8.2 (native, PDO), MySQL/MariaDB.

## Cara menjalankan (XAMPP)
1. Salin folder `penjualan-pulsa` ke `C:\xampp\htdocs\`.
2. Jalankan Apache dan MySQL.
3. Di phpMyAdmin buat database kosong `dbpenjualanpulsa`, lalu Import `database.sql`.
4. Buka http://localhost/penjualan-pulsa/

## Login
Username `admin`, password `admin123`, kode pemulihan (lupa password) `PULSA-2026`.

Customer dan mitra masuk dengan email dan password di database (customer boleh nomor HP). Mitra harus aktif dan terverifikasi.

## Fitur
Daftar akun customer/mitra (`daftar.php`), edit profil (`profil.php`), laporan dan cetak (`laporan.php`).
Customer: lihat pulsa/kuota, beli paket, minta isi pulsa, riwayat. Mitra: lihat saldo, ajukan saldo, konfirmasi penjualan pulsa. Berkas: `akun.php`, `includes/proses.php`.
Login, logout, lupa password, dashboard, CRUD paket/customer/mitra (hapus = nonaktif), pencarian,
detail saldo/pulsa/kuota, transaksi pulsa, paket, dan isi saldo dengan konfirmasi dan pembatalan.

## Struktur
- `config/` koneksi database dan akun admin (dibuat otomatis)
- `includes/fungsi.php` sesi, keamanan, navbar, footer
- `includes/tabel.php` daftar kolom data master
- `login.php`, `lupa_password.php`, `logout.php`
- `index.php` dashboard, `data.php` daftar, `form.php` tambah/edit, `detail.php`
- `transaksi.php` tiga jenis transaksi
- `assets/` CSS dan JavaScript

## GitHub
Ketua membuat repository kosong di github.com, lalu:
`git init && git add . && git commit -m "Versi awal" && git branch -M main && git remote add origin URL && git push -u origin main`

Anggota: `git clone URL`, `git checkout -b fitur-nama`, ubah kode, `git add .`,
`git commit -m "Perbaiki validasi"`, `git push -u origin fitur-nama`, lalu buat Pull Request dan Merge di GitHub.
Hindari konflik: jalankan `git pull origin main` sebelum bekerja dan jangan mengedit file yang sama bersamaan.

## Anggota dan tugas
| Nama | Tugas | Branch |
|---|---|---|
| ... | Login dan lupa password | fitur-login |
| ... | CRUD data master | fitur-master |
| ... | Transaksi | fitur-transaksi |
| ... | Desain dan dokumentasi | fitur-desain |

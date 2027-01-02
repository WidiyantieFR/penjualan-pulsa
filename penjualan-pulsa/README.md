# PulsaKu: Sistem Informasi Penjualan Pulsa dan Paket Data
Tugas kuliah untuk mengelola paket, customer, mitra, dan transaksi.
Teknologi: HTML5, CSS3, JavaScript, PHP 8.2 (native, PDO), MySQL/MariaDB.

## Cara menjalankan (XAMPP)
1. Salin folder `full`, ubah namanya menjadi `pulsaku`, lalu taruh di `C:\xampp\htdocs\`.
2. Jalankan Apache dan MySQL.
3. Di phpMyAdmin, Import `database.sql` (database `dbpenjualanpulsa` dibuat otomatis).
4. Buka http://localhost/pulsaku/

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
- `keamanan.php` ganti password dan kode pemulihan admin
- `index.php` dashboard, `data.php` daftar, `form.php` tambah/edit, `detail.php`
- `transaksi.php` tiga jenis transaksi
- `assets/` CSS dan JavaScript

Panduan GitHub dan hosting ada di folder `docs`.

## Anggota dan tugas
| Nama | Tugas | Branch |
|---|---|---|
| ... | Login dan lupa password | fitur-login |
| ... | CRUD data master | fitur-master |
| ... | Transaksi | fitur-transaksi |
| ... | Desain dan dokumentasi | fitur-desain |

## Isi repository
- `demo/` versi demo statis (GitHub Pages)
- `full/` versi lengkap PHP + MySQL

## Panduan
1. [Menjalankan di XAMPP](docs/1-xampp.md)
2. [Mengunggah ke GitHub](docs/2-github.md)
3. [Menerbitkan demo di GitHub Pages](docs/3-github-pages.md)
4. [Mengunggah ke hosting](docs/4-hosting.md)

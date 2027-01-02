# Mengunggah versi lengkap ke hosting (cPanel)

Pilih hosting dengan PHP 8.1+, MySQL/MariaDB, dan **mendukung trigger**.
1. cPanel > **MySQL Databases**: buat database, buat user dengan password kuat,
   lalu tambahkan user ke database dengan **All Privileges**.
2. cPanel > **phpMyAdmin**: pilih database itu, **Import** berkas `database_hosting.sql`.
3. cPanel > **File Manager**: unggah isi folder `full` ke `public_html/pulsaku`. Aktifkan "Show Hidden Files" agar `.htaccess` terlihat.
4. Di folder `config`, salin `database.local.example.php` menjadi `database.local.php`, lalu isi
   nama database, user, dan password (biasanya ada awalan nama akun cPanel).
5. Aktifkan HTTPS (SSL) dari cPanel.

## Segera setelah online
Password contoh diketahui siapa saja yang membaca repository.
Masuk sebagai `admin`, menu **Keamanan**, ganti password dan kode pemulihan.
Nonaktifkan atau ganti password akun contoh customer dan mitra.
Folder `config` harus bisa ditulis PHP, karena akun admin disimpan di `config/admin.php`.

## Cek keamanan
Buka `alamatanda.com/pulsaku/database.sql`. Hasilnya harus **403 Forbidden**.
Jika berkas malah terunduh, hapus semua berkas `.sql` dari server.

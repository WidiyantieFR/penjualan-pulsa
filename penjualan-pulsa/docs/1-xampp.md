# Menjalankan di XAMPP

Perlu XAMPP dengan PHP 8.1 atau lebih baru.

1. Salin folder `full` ke `C:\xampp\htdocs\`, lalu ubah namanya menjadi `pulsaku`.
2. Di XAMPP Control Panel, klik **Start** pada **Apache** dan **MySQL**.
3. Buka http://localhost/phpmyadmin, pilih **Import** (tanpa memilih database), impor `full/database.sql`.
4. Buka http://localhost/pulsaku/

## Akun contoh
| Peran | Username | Password |
|---|---|---|
| admin | `admin` | `admin123` |
| customer | `widi@gmail.com` | `widi123` |
| mitra | `fitri@gmail.com` | `fitri123` |

Kode pemulihan admin: `PULSA-2026` (hanya berlaku di komputer sendiri).

## Jika database sudah pernah diimpor
Agar data lama tetap ada, pilih database `dbpenjualanpulsa`, lalu impor `full/upgrade.sql` satu kali.
Kalau password admin sudah pernah diganti, salin juga `config/admin.php` dari folder lama.

## Jika MySQL Anda memakai password
Salin `config/database.local.example.php` menjadi `config/database.local.php`, lalu isi.

# Mengunggah ke GitHub

1. Pasang Git (https://git-scm.com).
2. Di github.com buat repository **kosong** (tanpa README).
3. Buka terminal di folder proyek ini (folder `pulsaku`, yang berisi `demo` dan `full`), lalu jalankan:

```
git init
git add .
git commit -m "Versi demo dan versi lengkap"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/pulsaku.git
git push -u origin main
```

Sebelum `git commit`, jalankan `git status`. Berkas `database.local.php` dan `admin.php`
**tidak boleh** ada di daftar (sudah diatur di `.gitignore`).

Gunakan Git atau GitHub Desktop, jangan seret-lepas di web, karena folder `.github`
dan berkas `.gitignore` bisa terlewat.

Akun contoh di berkas SQL bersifat umum diketahui. Jangan isi repository publik dengan data orang sungguhan.

<?php
require 'includes/fungsi.php';
wajibLogin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $a = require $fileAdmin;
    $baru = (string)($_POST['baru'] ?? '');
    $kode = (string)($_POST['kode'] ?? '');
    if (!password_verify((string)($_POST['lama'] ?? ''), $a['password'])) pesan('Password saat ini salah.', 'gagal');
    elseif ($baru === '' && $kode === '') pesan('Isi password baru atau kode pemulihan baru.', 'gagal');
    elseif ($baru !== '' && strlen($baru) < 6) pesan('Password baru minimal 6 karakter.', 'gagal');
    elseif ($kode !== '' && (strlen($kode) < 8 || $kode === 'PULSA-2026')) pesan('Kode pemulihan minimal 8 karakter dan tidak boleh kode bawaan.', 'gagal');
    else {
        if ($baru !== '') $a['password'] = password_hash($baru, PASSWORD_DEFAULT);
        if ($kode !== '') $a['pemulihan'] = password_hash($kode, PASSWORD_DEFAULT);
        simpanAdmin($a);
        pesan('Pengaturan keamanan disimpan.');
    }
    ke('keamanan.php');
}
atas('Keamanan admin'); ?>
<form method="post" class="kartu"><?= token() ?>
<label>Password saat ini <input type="password" name="lama" required></label>
<label>Password baru (kosongkan jika tetap) <input type="password" name="baru" minlength="6"></label>
<label>Kode pemulihan baru (kosongkan jika tetap) <input name="kode" minlength="8"></label>
<button>Simpan</button></form>
<?php bawah();

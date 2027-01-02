<?php
require 'includes/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $a = require $fileAdmin;
    $baru = $_POST['baru'] ?? '';
    $kode = (string)($_POST['kode'] ?? '');
    if (!diLokal() && password_verify('PULSA-2026', $a['pemulihan'])) pesan('Kode pemulihan bawaan tidak berlaku di hosting. Ganti dulu lewat menu Keamanan.', 'gagal');
    elseif (!password_verify($kode, $a['pemulihan'])) pesan('Kode pemulihan salah.', 'gagal');
    elseif (strlen($baru) < 6 || $baru !== ($_POST['ulang'] ?? '')) pesan('Password minimal 6 karakter dan kedua isian harus sama.', 'gagal');
    else {
        $a['password'] = password_hash($baru, PASSWORD_DEFAULT);
        simpanAdmin($a);
        pesan('Password diganti. Silakan masuk.');
        ke('login.php');
    }
}
atas('Lupa password'); ?>
<p>Customer dan mitra: hubungi admin untuk mengganti password. Formulir ini khusus admin.</p>
<form method="post" class="kartu"><?= token() ?>
<label>Kode pemulihan <input name="kode" required></label>
<label>Password baru <input type="password" name="baru" minlength="6" required></label>
<label>Ulangi password baru <input type="password" name="ulang" minlength="6" required></label>
<button>Ganti password</button> <a href="login.php">Kembali</a></form>
<?php bawah();

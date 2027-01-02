<?php
require 'includes/fungsi.php';
require 'includes/validasi.php';
if (!empty($_SESSION['peran'])) ke('index.php');
$peran = ($_GET['peran'] ?? '') === 'mitra' ? 'mitra' : 'customer';
$d = []; $salah = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $d = ambilIsian();
    $salah = cekAkun($peran, $d);
    $pass = (string)($_POST['password'] ?? '');
    if (strlen($pass) < 6 || $pass !== ($_POST['ulang'] ?? '')) $salah[] = 'Password minimal 6 karakter dan kedua isian harus sama.';
    if (!$salah) {
        $hash = password_hash($pass, PASSWORD_DEFAULT);
        try {
            if ($peran === 'customer') sql("INSERT INTO tblcustomer (namaCustomer,nomorHpCustomer,emailCustomer,passwordCustomer,statusAktif) VALUES (?,?,?,?,'1')", [$d['nama'], $d['hp'], $d['email'], $hash]);
            else sql("INSERT INTO tblmitra (namaMitra,emailMitra,passwordMitra,statusVerifikasi,statusAktif) VALUES (?,?,?,'0','1')", [$d['nama'], $d['email'], $hash]);
            pesan($peran === 'mitra' ? 'Pendaftaran berhasil. Tunggu verifikasi admin sebelum masuk.' : 'Pendaftaran berhasil. Silakan masuk.');
            ke('login.php');
        } catch (PDOException $ex) { $salah[] = 'Data gagal disimpan.'; }
    }
}
atas('Daftar ' . $peran);
foreach ($salah as $s) echo '<p class="pesan gagal">' . e($s) . '</p>'; ?>
<p>Daftar sebagai <a href="daftar.php?peran=customer">customer</a> atau <a href="daftar.php?peran=mitra">mitra</a>.</p>
<form method="post" class="kartu"><?= token() ?><?php isianAkun($peran, $d) ?>
<label>Password <input type="password" name="password" minlength="6" required></label>
<label>Ulangi password <input type="password" name="ulang" minlength="6" required></label>
<button>Daftar</button> <a href="login.php">Kembali</a></form>
<?php bawah();

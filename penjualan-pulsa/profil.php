<?php
require 'includes/fungsi.php';
require 'includes/validasi.php';
$peran = ($_SESSION['peran'] ?? '') === 'mitra' ? 'mitra' : 'customer';
wajibLogin($peran);
$P = ucfirst($peran);
$id = $_SESSION['id'];
$aku = sql("SELECT * FROM tbl$peran WHERE id$P=? AND statusAktif='1'", [$id])->fetch();
if (!$aku) ke('logout.php');
$d = ['nama' => $aku["nama$P"], 'email' => $aku["email$P"], 'hp' => $aku['nomorHpCustomer'] ?? ''];
$salah = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $d = ambilIsian();
    $salah = cekAkun($peran, $d, $id);
    if (!password_verify((string)($_POST['password'] ?? ''), $aku["password$P"])) $salah[] = 'Password salah.';
    if (!$salah) {
        if ($peran === 'customer') sql('UPDATE tblcustomer SET namaCustomer=?, emailCustomer=?, nomorHpCustomer=? WHERE idCustomer=?', [$d['nama'], $d['email'], $d['hp'], $id]);
        else sql('UPDATE tblmitra SET namaMitra=?, emailMitra=? WHERE idMitra=?', [$d['nama'], $d['email'], $id]);
        pesan('Profil diperbarui.');
        ke('profil.php');
    }
}
atas('Edit profil');
foreach ($salah as $s) echo '<p class="pesan gagal">' . e($s) . '</p>'; ?>
<form method="post" class="kartu"><?= token() ?><?php isianAkun($peran, $d) ?>
<label>Password saat ini (untuk konfirmasi) <input type="password" name="password" required></label>
<button>Simpan</button> <a href="akun.php">Kembali</a></form>
<?php bawah();

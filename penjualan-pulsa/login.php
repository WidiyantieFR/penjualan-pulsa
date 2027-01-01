<?php
require 'includes/fungsi.php';
// Password lama di database masih teks biasa: terima sekali, lalu amankan
function cocok(string $input, string $simpanan): bool {
    return password_get_info($simpanan)['algo'] ? password_verify($input, $simpanan) : hash_equals($simpanan, $input);
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $peran = $_POST['peran'] ?? '';
    $user = trim((string)($_POST['username'] ?? ''));
    $pass = (string)($_POST['password'] ?? '');
    $id = null;
    if ($peran === 'admin') {
        $a = require $fileAdmin;
        if ($user === $a['username'] && password_verify($pass, $a['password'])) $id = 0;
    } elseif ($peran === 'customer' || $peran === 'mitra') {
        $P = ucfirst($peran);
        $rows = $peran === 'customer'
            ? sql("SELECT * FROM tblcustomer WHERE (emailCustomer=? OR nomorHpCustomer=?) AND statusAktif='1'", [$user, $user])
            : sql("SELECT * FROM tblmitra WHERE emailMitra=? AND statusAktif='1' AND statusVerifikasi='1'", [$user]);
        foreach ($rows->fetchAll() as $r) {
            if (!cocok($pass, $r["password$P"])) continue;
            $id = (int)$r["id$P"];
            if (!password_get_info($r["password$P"])['algo'])
                sql("UPDATE tbl$peran SET password$P=? WHERE id$P=?", [password_hash($pass, PASSWORD_DEFAULT), $id]);
            break;
        }
    }
    if ($id !== null) {
        session_regenerate_id(true);
        $_SESSION['peran'] = $peran;
        $_SESSION['id'] = $id;
        ke($peran === 'admin' ? 'index.php' : 'akun.php');
    }
    pesan('Login gagal. Periksa peran, username, dan password. Akun harus aktif, dan mitra harus sudah diverifikasi.', 'gagal');
}
atas('Masuk'); ?>
<form method="post" class="kartu"><?= token() ?>
<label>Masuk sebagai <select name="peran"><option value="customer">Customer</option><option value="mitra">Mitra</option><option value="admin">Admin</option></select></label>
<label>Email (customer boleh nomor HP, admin: username) <input name="username" required></label>
<label>Password <input type="password" name="password" required></label>
<button>Masuk</button> <a href="lupa_password.php">Lupa password?</a> | <a href="daftar.php">Daftar akun</a></form>
<?php bawah();

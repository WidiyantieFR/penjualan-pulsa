<?php
require 'includes/fungsi.php';
$peran = ($_SESSION['peran'] ?? '') === 'mitra' ? 'mitra' : 'customer';
wajibLogin($peran);
require 'includes/proses.php';
$id = $_SESSION['id'];
$P = ucfirst($peran);
$aku = sql("SELECT * FROM tbl$peran WHERE id$P=? AND statusAktif='1'", [$id])->fetch();
if (!$aku || ($peran === 'mitra' && $aku['statusVerifikasi'] !== '1')) ke('logout.php');
$customer = sql("SELECT idCustomer, namaCustomer FROM tblcustomer WHERE statusAktif='1'")->fetchAll(PDO::FETCH_KEY_PAIR);
$mitra = sql("SELECT idMitra, namaMitra FROM tblmitra WHERE statusAktif='1' AND statusVerifikasi='1'")->fetchAll(PDO::FETCH_KEY_PAIR);
$paket = sql("SELECT idPaket, CONCAT(namaPaket,' - Rp ',hargaPaket) FROM tblpaket WHERE statusAktif='1'")->fetchAll(PDO::FETCH_KEY_PAIR);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $aksi = $_POST['aksi'] ?? '';
    $n = (int)($_POST['jumlah'] ?? 0);
    $nominal = $n >= 5000 && $n <= 10000000;
    $x = (int)($_POST['pilihan'] ?? 0);
    $ok = false;
    if ($aksi === 'paket' && $peran === 'customer' && isset($paket[$x]))
        $ok = sql("INSERT INTO tbltransaksipaket (idCustomer,idPaket,statusTransaksi,statusAktif) VALUES (?,?,'diproses','1')", [$id, $x]);
    elseif ($aksi === 'pulsa' && $peran === 'customer' && isset($mitra[$x]) && $nominal)
        $ok = sql("INSERT INTO tbltransaksipulsa (idCustomer,idMitra,jumlahPulsa,statusTransaksi,statusAktif) VALUES (?,?,?,'diproses','1')", [$id, $x, $n]);
    elseif ($aksi === 'saldo' && $peran === 'mitra' && $nominal)
        $ok = sql("INSERT INTO tbltransaksisaldo (idMitra,jumlahSaldo,statusTransaksi,statusAktif) VALUES (?,?,'diproses','1')", [$id, $n]);
    elseif ($aksi === 'konfirmasi' && $peran === 'mitra') {
        // Mitra hanya boleh memproses transaksi miliknya sendiri
        $trx = (int)($_POST['id'] ?? 0);
        if (sql('SELECT COUNT(*) FROM tbltransaksipulsa WHERE idTransaksiPulsa=? AND idMitra=?', [$trx, $id])->fetchColumn())
            konfirmasi('pulsa', 'tbltransaksipulsa', 'idTransaksiPulsa', $trx, $customer, $mitra);
        else pesan('Transaksi tidak ditemukan.', 'gagal');
        ke('akun.php');
    } elseif ($aksi === 'password') {
        $lama = (string)($_POST['lama'] ?? '');
        $baru = (string)($_POST['baru'] ?? '');
        if (password_verify($lama, $aku["password$P"]) && strlen($baru) >= 6)
            $ok = sql("UPDATE tbl$peran SET password$P=? WHERE id$P=?", [password_hash($baru, PASSWORD_DEFAULT), $id]);
    }
    $ok ? pesan($aksi === 'password' ? 'Password diganti.' : 'Permintaan dikirim, menunggu diproses.')
        : pesan('Gagal. Periksa isian (nominal Rp 5.000 sampai Rp 10.000.000, password minimal 6 karakter).', 'gagal');
    ke('akun.php');
}

function riwayat(string $judul, array $rows, bool $proses = false): void {
    echo "<h2>$judul</h2><div class=\"gulir\"><table><tr><th>Waktu</th><th>Rincian</th><th>Nominal</th><th>Status</th><th></th></tr>";
    foreach ($rows as $r) {
        echo '<tr><td>' . e($r['waktuTransaksi']) . '</td><td>' . e($r['rincian']) . '</td><td>' . rupiah($r['nominal']) . '</td><td>' . e($r['statusTransaksi']) . '</td><td>';
        if ($proses && $r['statusTransaksi'] === 'diproses')
            echo '<form method="post">' . token() . "<input type=\"hidden\" name=\"id\" value=\"{$r['id']}\"><button name=\"aksi\" value=\"konfirmasi\">Konfirmasi</button></form>";
        echo '</td></tr>';
    }
    if (!$rows) echo '<tr><td colspan="5">Belum ada transaksi.</td></tr>';
    echo '</table></div>';
}
function formulir(string $aksi, string $tombol, ?array $opsi, string $label, bool $nominal): void {
    echo '<form method="post" class="kartu">' . token();
    if ($opsi !== null) {
        echo "<label>$label <select name=\"pilihan\" required>";
        foreach ($opsi as $v => $teks) echo "<option value=\"$v\">" . e($teks) . '</option>';
        echo '</select></label>';
    }
    if ($nominal) echo '<label>Nominal (Rp) <input type="number" name="jumlah" min="5000" max="10000000" required></label>';
    echo "<button name=\"aksi\" value=\"$aksi\">$tombol</button></form>";
}

atas('Halo, ' . $aku["nama$P"]);
$pulsa = "SELECT x.idTransaksiPulsa id, x.waktuTransaksi, x.statusTransaksi, x.jumlahPulsa nominal,";
if ($peran === 'customer') {
    $s = sql('SELECT * FROM tblpulsakuotacustomer WHERE idCustomer=?', [$id])->fetch();
    echo '<div class="ringkas"><div><strong>' . rupiah($s['pulsaCustomer'] ?? 0) . '</strong>Pulsa</div><div><strong>' . (int)($s['kuotaCustomer'] ?? 0) . ' GB</strong>Kuota</div></div><h2>Beli paket data</h2>';
    formulir('paket', 'Beli paket', $paket, 'Paket', false);
    echo '<h2>Isi pulsa</h2>';
    formulir('pulsa', 'Minta isi pulsa', $mitra, 'Mitra', true);
    riwayat('Riwayat pulsa', sql("$pulsa CONCAT('via ', COALESCE(m.namaMitra,'-')) rincian FROM tbltransaksipulsa x LEFT JOIN tblmitra m ON m.idMitra=x.idMitra WHERE x.idCustomer=? AND x.statusAktif='1' ORDER BY id DESC", [$id])->fetchAll());
    riwayat('Riwayat paket', sql("SELECT x.waktuTransaksi, x.statusTransaksi, p.hargaPaket nominal, p.namaPaket rincian FROM tbltransaksipaket x JOIN tblpaket p ON p.idPaket=x.idPaket WHERE x.idCustomer=? AND x.statusAktif='1' ORDER BY x.idTransaksiPaket DESC", [$id])->fetchAll());
} else {
    echo '<div class="ringkas"><div><strong>' . rupiah(sql('SELECT saldoMitra FROM tblsaldomitra WHERE idMitra=?', [$id])->fetchColumn()) . '</strong>Saldo</div></div>';
    riwayat('Permintaan pulsa dari customer', sql("$pulsa CONCAT(c.namaCustomer,' ',c.nomorHpCustomer) rincian FROM tbltransaksipulsa x JOIN tblcustomer c ON c.idCustomer=x.idCustomer WHERE x.idMitra=? AND x.statusAktif='1' ORDER BY id DESC", [$id])->fetchAll(), true);
    echo '<h2>Ajukan isi saldo</h2>';
    formulir('saldo', 'Ajukan saldo', null, '', true);
    riwayat('Riwayat isi saldo', sql("SELECT waktuTransaksi, statusTransaksi, jumlahSaldo nominal, 'Isi saldo' rincian FROM tbltransaksisaldo WHERE idMitra=? AND statusAktif='1' ORDER BY idTransaksiSaldo DESC", [$id])->fetchAll());
}
echo '<h2>Ganti password</h2><form method="post" class="kartu">' . token()
    . '<label>Password lama <input type="password" name="lama" required></label><label>Password baru <input type="password" name="baru" minlength="6" required></label><button name="aksi" value="password">Ganti password</button></form>';
bawah();

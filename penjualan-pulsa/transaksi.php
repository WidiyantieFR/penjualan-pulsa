<?php
require 'includes/fungsi.php';
wajibLogin();
require 'includes/proses.php';
$t = $_GET['t'] ?? '';
$judul = ['pulsa' => 'Penjualan pulsa', 'paket' => 'Penjualan paket', 'saldo' => 'Isi saldo mitra'];
if (!is_string($t) || !isset($judul[$t])) ke('index.php');
$tb = "tbltransaksi$t";
$pk = 'idTransaksi' . ucfirst($t);

$customer = sql("SELECT idCustomer, CONCAT(namaCustomer,' (',nomorHpCustomer,')') FROM tblcustomer WHERE statusAktif='1'")->fetchAll(PDO::FETCH_KEY_PAIR);
$mitra = sql("SELECT idMitra, namaMitra FROM tblmitra WHERE statusAktif='1' AND statusVerifikasi='1'")->fetchAll(PDO::FETCH_KEY_PAIR);
$paket = sql("SELECT idPaket, CONCAT(namaPaket,' - Rp ',hargaPaket) FROM tblpaket WHERE statusAktif='1'")->fetchAll(PDO::FETCH_KEY_PAIR);
$isian = ['pulsa' => ['idCustomer' => ['Customer', $customer], 'idMitra' => ['Mitra', $mitra], 'jumlahPulsa' => ['Jumlah pulsa (Rp)', null]],
          'paket' => ['idCustomer' => ['Customer', $customer], 'idPaket' => ['Paket', $paket]],
          'saldo' => ['idMitra' => ['Mitra', $mitra], 'jumlahSaldo' => ['Jumlah saldo (Rp)', null]]][$t];

// Edit hanya untuk paket: UPDATE pada pulsa/saldo akan memicu trigger penambah nominal
$edit = $t === 'paket' && isset($_GET['id']) ? sql("SELECT * FROM $tb WHERE $pk=? AND statusTransaksi='diproses'", [(int)$_GET['id']])->fetch() : false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $aksi = $_POST['aksi'] ?? '';
    $id = (int)($_POST['id'] ?? 0);
    if ($aksi === 'konfirmasi') konfirmasi($t, $tb, $pk, $id, $customer, $mitra);
    elseif ($aksi === 'batal') {
        $ok = sql("DELETE FROM $tb WHERE $pk=? AND statusTransaksi='diproses'", [$id])->rowCount();
        pesan($ok ? 'Transaksi dibatalkan dan dihapus.' : 'Transaksi tidak bisa dibatalkan.', $ok ? 'sukses' : 'gagal');
    } else {
        $simpan = [];
        foreach ($isian as $k => [$label, $opsi]) {
            $v = filter_var($_POST[$k] ?? '', FILTER_VALIDATE_INT);
            if ($v === false || ($opsi === null ? ($v < 5000 || $v > 10000000) : !isset($opsi[$v]))) break;
            $simpan[$k] = $v;
        }
        if (count($simpan) !== count($isian)) pesan('Lengkapi pilihan. Nominal harus Rp 5.000 sampai Rp 10.000.000.', 'gagal');
        elseif ($edit) {
            sql("UPDATE $tb SET idCustomer=?, idPaket=? WHERE $pk=? AND statusTransaksi='diproses'", [...array_values($simpan), $edit[$pk]]);
            pesan('Transaksi diperbarui.');
        } else {
            $k = array_keys($simpan);
            sql("INSERT INTO $tb (" . implode(',', $k) . ",statusTransaksi,statusAktif) VALUES (" . str_repeat('?,', count($k)) . "'diproses','1')", array_values($simpan));
            pesan('Transaksi ditambahkan. Klik Konfirmasi untuk menyelesaikan.');
        }
    }
    ke("transaksi.php?t=$t");
}

$join = ($t !== 'saldo' ? ' LEFT JOIN tblcustomer c ON c.idCustomer=x.idCustomer' : '')
      . ($t !== 'paket' ? ' LEFT JOIN tblmitra m ON m.idMitra=x.idMitra' : ' LEFT JOIN tblpaket p ON p.idPaket=x.idPaket');
$rows = sql("SELECT x.*" . ($t !== 'saldo' ? ',c.namaCustomer' : '') . ($t !== 'paket' ? ',m.namaMitra' : ',p.namaPaket,p.hargaPaket')
      . " FROM $tb x $join WHERE x.statusAktif='1' ORDER BY x.$pk DESC")->fetchAll();

function pilih(string $nama, array $opsi, $aktif = null): string {
    $h = "<select name=\"$nama\" required><option value=\"\">Pilih</option>";
    foreach ($opsi as $v => $teks) $h .= "<option value=\"$v\"" . ($v == $aktif ? ' selected' : '') . '>' . e($teks) . '</option>';
    return "$h</select>";
}
atas($judul[$t]); ?>
<form method="post" class="kartu"><?= token() ?>
<?php foreach ($isian as $k => [$label, $opsi])
    echo "<label>$label " . ($opsi === null ? "<input type=\"number\" name=\"$k\" min=\"5000\" max=\"10000000\" required>" : pilih($k, $opsi, $edit[$k] ?? null)) . '</label>'; ?>
<button><?= $edit ? 'Simpan perubahan' : 'Tambah transaksi' ?></button></form>
<div class="gulir"><table><tr><th>Waktu</th><th>Nama</th><th>Rincian</th><th>Status</th><th>Aksi</th></tr>
<?php foreach ($rows as $r): ?><tr>
<td><?= e($r['waktuTransaksi']) ?></td>
<td><?= e($t === 'saldo' ? $r['namaMitra'] : $r['namaCustomer']) ?></td>
<td><?= $t === 'paket' ? e($r['namaPaket']) . ', ' . rupiah($r['hargaPaket']) : rupiah($r['jumlah' . ucfirst($t)]) . ($t === 'pulsa' ? ' via ' . e($r['namaMitra'] ?? 'belum ada mitra') : '') ?></td>
<td><span class="<?= e($r['statusTransaksi']) ?>"><?= e($r['statusTransaksi']) ?></span></td>
<td class="aksi"><?php if ($r['statusTransaksi'] === 'diproses'): ?>
<form method="post"><?= token() ?><input type="hidden" name="id" value="<?= $r[$pk] ?>">
<?php if ($t === 'pulsa' && !$r['idMitra']) echo pilih('idMitra', $mitra); ?> <button name="aksi" value="konfirmasi">Konfirmasi</button></form>
<?php if ($t === 'paket') echo "<a href=\"transaksi.php?t=paket&id={$r[$pk]}\">Edit</a>"; ?>
<form method="post" data-konfirmasi="Batalkan dan hapus transaksi ini?"><?= token() ?><input type="hidden" name="id" value="<?= $r[$pk] ?>"><button class="bahaya" name="aksi" value="batal">Batalkan</button></form>
<?php endif ?></td></tr><?php endforeach ?></table></div>
<?php bawah();

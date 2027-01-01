<?php
require 'includes/fungsi.php';
$peran = ($_SESSION['peran'] ?? '') === 'mitra' ? 'mitra' : 'admin';
wajibLogin($peran);
if ($peran === 'mitra' && !sql("SELECT COUNT(*) FROM tblmitra WHERE idMitra=? AND statusAktif='1' AND statusVerifikasi='1'", [$_SESSION['id']])->fetchColumn()) ke('logout.php');
$daftarJenis = ['pulsa' => 'Penjualan pulsa', 'paket' => 'Penjualan paket', 'saldo' => 'Isi saldo'];
if ($peran === 'mitra') unset($daftarJenis['paket']);
$jenis = (string)($_GET['jenis'] ?? '');
if (!isset($daftarJenis[$jenis])) $jenis = 'pulsa';
$tgl = fn($k, $awal) => preg_match('/^\d{4}-\d{2}-\d{2}$/', (string)($_GET[$k] ?? '')) ? $_GET[$k] : $awal;
$dari = $tgl('dari', '2020-01-01');
$sampai = $tgl('sampai', date('Y-m-d'));
$status = in_array($_GET['status'] ?? '', ['diproses', 'selesai'], true) ? $_GET['status'] : '';

[$pilih, $join] = [
  'pulsa' => ["c.namaCustomer nama, x.jumlahPulsa nominal", 'LEFT JOIN tblcustomer c ON c.idCustomer=x.idCustomer'],
  'paket' => ["CONCAT(c.namaCustomer,' - ',p.namaPaket) nama, p.hargaPaket nominal", 'LEFT JOIN tblcustomer c ON c.idCustomer=x.idCustomer LEFT JOIN tblpaket p ON p.idPaket=x.idPaket'],
  'saldo' => ["m.namaMitra nama, x.jumlahSaldo nominal", 'LEFT JOIN tblmitra m ON m.idMitra=x.idMitra'],
][$jenis];
$q = "SELECT x.waktuTransaksi, x.statusTransaksi, $pilih FROM tbltransaksi$jenis x $join WHERE x.statusAktif='1' AND DATE(x.waktuTransaksi) BETWEEN ? AND ?";
$p = [$dari, $sampai];
if ($status) { $q .= ' AND x.statusTransaksi=?'; $p[] = $status; }
if ($peran === 'mitra') { $q .= ' AND x.idMitra=?'; $p[] = $_SESSION['id']; }
$rows = sql("$q ORDER BY x.waktuTransaksi DESC", $p)->fetchAll();
$total = array_sum(array_column(array_filter($rows, fn($r) => $r['statusTransaksi'] === 'selesai'), 'nominal'));

atas('Laporan ' . strtolower($daftarJenis[$jenis])); ?>
<form class="kartu tanpa-cetak"><label>Jenis <select name="jenis">
<?php foreach ($daftarJenis as $k => $n) echo "<option value=\"$k\"" . ($k === $jenis ? ' selected' : '') . ">$n</option>"; ?></select></label>
<label>Dari <input type="date" name="dari" value="<?= e($dari) ?>"></label>
<label>Sampai <input type="date" name="sampai" value="<?= e($sampai) ?>"></label>
<label>Status <select name="status"><option value="">Semua</option>
<?php foreach (['diproses', 'selesai'] as $s) echo "<option" . ($s === $status ? ' selected' : '') . ">$s</option>"; ?></select></label>
<button>Tampilkan</button> <button type="button" onclick="window.print()">Cetak</button></form>
<p>Periode <?= e($dari) ?> sampai <?= e($sampai) ?>. <?= count($rows) ?> transaksi, total selesai <b><?= rupiah($total) ?></b>.</p>
<div class="gulir"><table><tr><th>Waktu</th><th>Nama</th><th>Nominal</th><th>Status</th></tr>
<?php foreach ($rows as $r) echo '<tr><td>' . e($r['waktuTransaksi']) . '</td><td>' . e($r['nama']) . '</td><td>' . rupiah($r['nominal']) . '</td><td>' . e($r['statusTransaksi']) . '</td></tr>'; ?></table></div>
<?php bawah();

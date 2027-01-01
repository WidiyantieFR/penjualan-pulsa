<?php
require 'includes/fungsi.php';
wajibLogin();
require 'includes/tabel.php';
['tabel' => $tb, 'id' => $pk, 'kolom' => $kolom] = $m;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    // Hapus = nonaktifkan, supaya riwayat transaksi tidak hilang
    sql("UPDATE $tb SET statusAktif='0' WHERE $pk=?", [(int)$_POST['id']]);
    pesan('Data dihapus (dinonaktifkan).');
    ke("data.php?t=$t");
}
$cari = trim((string)($_GET['cari'] ?? ''));
$nama = array_key_first($kolom);
$rows = sql("SELECT * FROM $tb WHERE $nama LIKE ? ORDER BY $pk DESC", ["%$cari%"])->fetchAll();
atas($m['judul']); ?>
<div class="alat"><a class="tombol" href="form.php?t=<?= $t ?>">Tambah</a>
<form><input type="hidden" name="t" value="<?= $t ?>"><input name="cari" value="<?= e($cari) ?>" placeholder="Cari nama"> <button>Cari</button></form></div>
<div class="gulir"><table><tr>
<?php foreach ($kolom as [$label, $j]) if ($j !== 'password' && $j !== 'textarea') echo "<th>$label</th>"; ?><th>Aksi</th></tr>
<?php foreach ($rows as $r): ?><tr>
<?php foreach ($kolom as $k => [$label, $j]) if ($j !== 'password' && $j !== 'textarea') echo '<td>' . tampil($j, $r[$k]) . '</td>'; ?>
<td class="aksi"><a href="detail.php?t=<?= $t ?>&id=<?= $r[$pk] ?>">Detail</a> <a href="form.php?t=<?= $t ?>&id=<?= $r[$pk] ?>">Edit</a>
<?php if ($r['statusAktif'] === '1'): ?><form method="post" data-konfirmasi="Hapus data ini?"><?= token() ?><input type="hidden" name="id" value="<?= $r[$pk] ?>"><button class="bahaya">Hapus</button></form><?php endif ?>
</td></tr><?php endforeach ?>
<?php if (!$rows) echo '<tr><td colspan="6">Data tidak ditemukan.</td></tr>'; ?></table></div>
<?php bawah();

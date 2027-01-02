<?php
require 'includes/fungsi.php';
wajibLogin();
require 'includes/tabel.php';
$id = (int)($_GET['id'] ?? 0);
$r = sql("SELECT * FROM {$m['tabel']} WHERE {$m['id']}=?", [$id])->fetch();
if (!$r) { pesan('Data tidak ditemukan.', 'gagal'); ke("data.php?t=$t"); }
atas('Detail ' . $m['judul']);
echo '<dl class="kartu">';
foreach ($m['kolom'] as $k => [$label, $j]) if ($j !== 'password') echo "<dt>$label</dt><dd>" . tampil($j, $r[$k]) . '</dd>';
if ($t === 'customer' && $s = sql('SELECT * FROM tblpulsakuotacustomer WHERE idCustomer=?', [$id])->fetch())
    echo '<dt>Pulsa</dt><dd>' . rupiah($s['pulsaCustomer']) . '</dd><dt>Kuota</dt><dd>' . e($s['kuotaCustomer']) . ' GB</dd>';
if ($t === 'mitra') echo '<dt>Saldo</dt><dd>' . rupiah(sql('SELECT saldoMitra FROM tblsaldomitra WHERE idMitra=?', [$id])->fetchColumn()) . '</dd>';
echo "</dl><a href=\"data.php?t=$t\">Kembali</a>";
bawah();

<?php
require 'includes/fungsi.php';
wajibLogin();
require 'includes/tabel.php';
['tabel' => $tb, 'id' => $pk, 'kolom' => $kolom] = $m;
$id = (int)($_GET['id'] ?? 0);
$data = $id ? sql("SELECT * FROM $tb WHERE $pk=?", [$id])->fetch() : [];
if ($data === false) { pesan('Data tidak ditemukan.', 'gagal'); ke("data.php?t=$t"); }
$salah = [];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    cekToken();
    $simpan = [];
    foreach ($kolom as $k => [$label, $j]) {
        $v = trim((string)($_POST[$k] ?? ''));
        if ($j === 'password') {
            if ($v === '' && $id) continue; // kosong saat edit = password tetap
            if (strlen($v) < 6) $salah[] = "$label minimal 6 karakter.";
            $simpan[$k] = password_hash($v, PASSWORD_DEFAULT);
            continue;
        }
        if ($v === '') $salah[] = "$label wajib diisi.";
        elseif ($j === 'email' && !filter_var($v, FILTER_VALIDATE_EMAIL)) $salah[] = 'Format email tidak valid.';
        elseif ($j === 'hp' && !preg_match('/^08\d{8,10}$/', $v)) $salah[] = 'Nomor HP harus diawali 08, 10 sampai 12 angka.';
        elseif ($j === 'number' && filter_var($v, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 2000000000]]) === false) $salah[] = "$label harus angka bulat lebih dari 0.";
        elseif (isset($PILIHAN[$j]) && !isset($PILIHAN[$j][$v])) $salah[] = "$label tidak valid.";
        elseif (mb_strlen($v) > 255) $salah[] = "$label maksimal 255 karakter.";
        $simpan[$k] = $v;
        $data[$k] = $v;
    }
    if (!$salah && $t === 'customer' && sql("SELECT COUNT(*) FROM $tb WHERE nomorHpCustomer=? AND $pk<>?", [$simpan['nomorHpCustomer'], $id])->fetchColumn())
        $salah[] = 'Nomor HP sudah dipakai.';
    if (!$salah && $t === 'customer' && sql("SELECT COUNT(*) FROM $tb WHERE emailCustomer=? AND $pk<>?", [$simpan['emailCustomer'], $id])->fetchColumn())
        $salah[] = 'Email sudah dipakai.';
    if (!$salah) {
        try {
            $k = array_keys($simpan);
            if ($id) sql("UPDATE $tb SET " . implode(',', array_map(fn($x) => "$x=?", $k)) . " WHERE $pk=?", [...array_values($simpan), $id]);
            else sql("INSERT INTO $tb (" . implode(',', $k) . ') VALUES (' . implode(',', array_fill(0, count($k), '?')) . ')', array_values($simpan));
            pesan('Data berhasil disimpan.');
            ke("data.php?t=$t");
        } catch (PDOException $ex) {
            $salah[] = $ex->getCode() === '23000' ? 'Email atau nomor HP sudah terdaftar.' : 'Data gagal disimpan.';
        }
    }
}
atas(($id ? 'Edit ' : 'Tambah ') . $m['judul']);
foreach ($salah as $s) echo '<p class="pesan gagal">' . e($s) . '</p>'; ?>
<form method="post" class="kartu"><?= token() ?>
<?php foreach ($kolom as $k => [$label, $j]):
    $v = $j === 'password' ? '' : e($data[$k] ?? '');
    echo "<label>$label ";
    if ($j === 'textarea') echo "<textarea name=\"$k\" maxlength=\"255\" required>$v</textarea>";
    elseif (isset($PILIHAN[$j])) {
        echo "<select name=\"$k\">";
        foreach ($PILIHAN[$j] as $val => $teks) echo "<option value=\"$val\"" . ((string)($data[$k] ?? ($j === 'aktif' ? '1' : '0')) === (string)$val ? ' selected' : '') . ">$teks</option>";
        echo '</select>';
    } else {
        $tipe = $j === 'hp' ? 'tel' : $j;
        $atr = $j === 'password' ? ($id ? 'minlength="6" placeholder="Kosongkan jika tidak diganti"' : 'minlength="6" required') : 'required';
        if ($j === 'hp') $atr .= ' pattern="08[0-9]{8,10}" maxlength="12"';
        if ($j === 'number') $atr .= ' min="1"';
        echo "<input type=\"$tipe\" name=\"$k\" value=\"$v\" $atr>";
    }
    echo '</label>';
endforeach ?>
<button>Simpan</button> <a href="data.php?t=<?= $t ?>">Kembali</a></form>
<?php bawah();

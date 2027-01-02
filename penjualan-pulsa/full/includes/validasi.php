<?php
// Validasi data akun, dipakai oleh daftar.php dan profil.php
function cekAkun(string $peran, array $d, int $id = 0): array {
    $P = ucfirst($peran);
    $salah = [];
    if ($d['nama'] === '' || mb_strlen($d['nama']) > 255) $salah[] = 'Nama wajib diisi (maksimal 255 karakter).';
    if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL) || mb_strlen($d['email']) > 255) $salah[] = 'Format email tidak valid.';
    elseif (sql("SELECT COUNT(*) FROM tbl$peran WHERE email$P=? AND id$P<>?", [$d['email'], $id])->fetchColumn()) $salah[] = 'Email sudah terdaftar.';
    if ($peran === 'customer') {
        if (!preg_match('/^08\d{8,10}$/', $d['hp'])) $salah[] = 'Nomor HP harus diawali 08, 10 sampai 12 angka.';
        elseif (sql('SELECT COUNT(*) FROM tblcustomer WHERE nomorHpCustomer=? AND idCustomer<>?', [$d['hp'], $id])->fetchColumn()) $salah[] = 'Nomor HP sudah terdaftar.';
    }
    return $salah;
}
function isianAkun(string $peran, array $d): void {
    echo '<label>Nama <input name="nama" value="' . e($d['nama'] ?? '') . '" required></label>'
       . '<label>Email <input type="email" name="email" value="' . e($d['email'] ?? '') . '" required></label>';
    if ($peran === 'customer') echo '<label>Nomor HP <input type="tel" name="hp" pattern="08[0-9]{8,10}" value="' . e($d['hp'] ?? '') . '" required></label>';
}
function ambilIsian(): array {
    return array_map(fn($k) => trim((string)($_POST[$k] ?? '')), ['nama' => 'nama', 'email' => 'email', 'hp' => 'hp']);
}

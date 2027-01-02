<?php
session_name('pulsaku');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
session_start();
require __DIR__ . '/../config/database.php';

// Akun admin disimpan di file (database tidak punya tabel admin)
$fileAdmin = __DIR__ . '/../config/admin.php';
if (!file_exists($fileAdmin)) {
    simpanAdmin(['username' => 'admin',
        'password' => password_hash('admin123', PASSWORD_DEFAULT),
        'pemulihan' => password_hash('PULSA-2026', PASSWORD_DEFAULT)]);
}
function simpanAdmin(array $a): void {
    $f = __DIR__ . '/../config/admin.php';
    file_put_contents($f, '<?php return ' . var_export($a, true) . ';');
    if (function_exists('opcache_invalidate')) opcache_invalidate($f, true);
}
// Kode pemulihan bawaan hanya berlaku di komputer sendiri (XAMPP)
function diLokal(): bool { return in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true); }
function e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }
function rupiah($n): string { return 'Rp ' . number_format((int)$n, 0, ',', '.'); }
function ke(string $url): never { header("Location: $url"); exit; }
function pesan(string $teks, string $jenis = 'sukses'): void { $_SESSION['pesan'] = [$teks, $jenis]; }
function sql(string $q, array $p = []): PDOStatement { global $db; $s = $db->prepare($q); $s->execute($p); return $s; }
function wajibLogin(string $peran = 'admin'): void {
    $p = $_SESSION['peran'] ?? '';
    if ($p === '') ke('login.php');
    if ($p !== $peran) ke($p === 'admin' ? 'index.php' : 'akun.php');
}
// Token CSRF: mencegah form dikirim dari situs lain
function token(): string {
    $_SESSION['token'] ??= bin2hex(random_bytes(16));
    return '<input type="hidden" name="token" value="' . $_SESSION['token'] . '">';
}
function cekToken(): void {
    if (!hash_equals($_SESSION['token'] ?? '', (string)($_POST['token'] ?? ''))) exit('Sesi formulir tidak valid. Muat ulang halaman.');
}
function atas(string $judul): void {
    echo '<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">';
    echo '<title>' . e($judul) . ' | PulsaKu</title><link rel="stylesheet" href="assets/css/style.css"></head><body>';
    if ($p = $_SESSION['peran'] ?? '') {
        $menu = $p === 'admin' ? ['index.php' => 'Dashboard', 'data.php?t=paket' => 'Paket', 'data.php?t=customer' => 'Customer',
            'data.php?t=mitra' => 'Mitra', 'transaksi.php?t=pulsa' => 'Jual pulsa', 'transaksi.php?t=paket' => 'Jual paket',
            'transaksi.php?t=saldo' => 'Isi saldo', 'laporan.php' => 'Laporan', 'keamanan.php' => 'Keamanan']
            : ['akun.php' => 'Akun saya', 'profil.php' => 'Profil'] + ($p === 'mitra' ? ['laporan.php' => 'Laporan'] : []);
        echo '<nav><b>PulsaKu</b>';
        foreach ($menu + ['logout.php' => 'Keluar'] as $u => $n) echo "<a href=\"$u\">$n</a>";
        echo '</nav>';
    }
    echo '<main><h1>' . e($judul) . '</h1>';
    if (isset($_SESSION['pesan'])) {
        [$t, $j] = $_SESSION['pesan']; unset($_SESSION['pesan']);
        echo '<p class="pesan ' . e($j) . '">' . e($t) . '</p>';
    }
}
function bawah(): void { echo '</main><footer>PulsaKu, sistem penjualan pulsa dan paket data</footer><script src="assets/js/script.js"></script></body></html>'; }

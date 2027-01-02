<?php
// Bawaan XAMPP. Untuk hosting: salin database.local.example.php menjadi database.local.php
// lalu isi data dari cPanel. Berkas database.local.php tidak ikut ke GitHub.
$cfg = ['host' => 'localhost', 'dbname' => 'dbpenjualanpulsa', 'user' => 'root', 'pass' => ''];
if (is_file(__DIR__ . '/database.local.php')) $cfg = array_merge($cfg, require __DIR__ . '/database.local.php');
try {
    $db = new PDO("mysql:host={$cfg['host']};dbname={$cfg['dbname']};charset=utf8mb4", $cfg['user'], $cfg['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    exit('Database tidak dapat dihubungi. Pastikan MySQL aktif, database sudah diimpor, dan pengaturan di folder config benar.');
}

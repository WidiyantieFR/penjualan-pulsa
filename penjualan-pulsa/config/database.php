<?php
// Sesuaikan jika user/password MySQL XAMPP Anda berbeda
try {
    $db = new PDO('mysql:host=localhost;dbname=dbpenjualanpulsa;charset=utf8mb4', 'root', '', [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    exit('Database tidak dapat dihubungi. Pastikan MySQL aktif dan database sudah diimport.');
}

<?php
// Pengaturan tiga data master. Kolom: [label, jenis]
$MASTER = [
  'paket' => ['judul' => 'Paket data', 'tabel' => 'tblpaket', 'id' => 'idPaket', 'kolom' => [
      'namaPaket' => ['Nama paket', 'text'], 'deskripsiPaket' => ['Deskripsi', 'textarea'],
      'kuota' => ['Kuota (GB)', 'number'], 'hargaPaket' => ['Harga (Rp)', 'number'], 'statusAktif' => ['Status', 'aktif']]],
  'customer' => ['judul' => 'Customer', 'tabel' => 'tblcustomer', 'id' => 'idCustomer', 'kolom' => [
      'namaCustomer' => ['Nama', 'text'], 'nomorHpCustomer' => ['Nomor HP', 'hp'], 'emailCustomer' => ['Email', 'email'],
      'passwordCustomer' => ['Password', 'password'], 'statusAktif' => ['Status', 'aktif']]],
  'mitra' => ['judul' => 'Mitra', 'tabel' => 'tblmitra', 'id' => 'idMitra', 'kolom' => [
      'namaMitra' => ['Nama mitra', 'text'], 'emailMitra' => ['Email', 'email'], 'passwordMitra' => ['Password', 'password'],
      'statusVerifikasi' => ['Verifikasi', 'verif'], 'statusAktif' => ['Status', 'aktif']]],
];
$PILIHAN = ['aktif' => ['1' => 'Aktif', '0' => 'Nonaktif'], 'verif' => ['0' => 'Belum diverifikasi', '1' => 'Terverifikasi']];
$t = $_GET['t'] ?? '';
if (!is_string($t) || !isset($MASTER[$t])) ke('index.php');
$m = $MASTER[$t];
function tampil(string $jenis, $v): string {
    global $PILIHAN;
    return e($PILIHAN[$jenis][$v] ?? $v);
}

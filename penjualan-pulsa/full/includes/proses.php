<?php
function konfirmasi(string $t, string $tb, string $pk, int $id, array $customer, array $mitra): void {
    global $db;
    $db->beginTransaction();
    try {
        $r = sql("SELECT * FROM $tb WHERE $pk=? AND statusTransaksi='diproses' AND statusAktif='1' FOR UPDATE", [$id])->fetch();
        if (!$r) throw new RuntimeException('Transaksi sudah diproses atau tidak ada.');
        if ($t !== 'saldo' && !isset($customer[$r['idCustomer']])) throw new RuntimeException('Customer tidak aktif.');
        $idMitra = (int)($r['idMitra'] ?? $_POST['idMitra'] ?? 0);
        if ($t !== 'paket' && !isset($mitra[$idMitra])) throw new RuntimeException('Pilih mitra yang aktif dan terverifikasi.');
        if ($t === 'pulsa') {
            $n = $r['jumlahPulsa'];
            if (!sql('UPDATE tblsaldomitra SET saldoMitra=saldoMitra-? WHERE idMitra=? AND saldoMitra>=?', [$n, $idMitra, $n])->rowCount())
                throw new RuntimeException('Saldo mitra tidak cukup.');
            // Trigger database otomatis menambah pulsa customer
            sql("UPDATE $tb SET statusTransaksi='selesai', idMitra=? WHERE $pk=?", [$idMitra, $id]);
        } else {
            if ($t === 'paket') {
                $p = sql('SELECT * FROM tblpaket WHERE idPaket=?', [$r['idPaket']])->fetch();
                if (!sql('UPDATE tblpulsakuotacustomer SET pulsaCustomer=pulsaCustomer-?, kuotaCustomer=kuotaCustomer+? WHERE idCustomer=? AND pulsaCustomer>=?',
                    [$p['hargaPaket'], $p['kuota'], $r['idCustomer'], $p['hargaPaket']])->rowCount())
                    throw new RuntimeException('Pulsa customer tidak cukup.');
            }
            // Untuk saldo, trigger database otomatis menambah saldo mitra
            sql("UPDATE $tb SET statusTransaksi='selesai' WHERE $pk=?", [$id]);
        }
        $db->commit();
        pesan('Transaksi selesai.');
    } catch (Exception $ex) {
        $db->rollBack();
        pesan($ex instanceof PDOException ? 'Transaksi gagal diproses.' : $ex->getMessage(), 'gagal');
    }
}

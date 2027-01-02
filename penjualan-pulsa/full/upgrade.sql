-- Hanya untuk database LAMA yang datanya ingin dipertahankan.
-- Pilih database Anda di phpMyAdmin, lalu jalankan berkas ini satu kali.
-- Tujuannya agar waktu transaksi tidak berubah saat dikonfirmasi.
ALTER TABLE tbltransaksipaket MODIFY waktuTransaksi timestamp NOT NULL DEFAULT current_timestamp();
ALTER TABLE tbltransaksipulsa MODIFY waktuTransaksi timestamp NOT NULL DEFAULT current_timestamp();
ALTER TABLE tbltransaksisaldo MODIFY waktuTransaksi timestamp NOT NULL DEFAULT current_timestamp();

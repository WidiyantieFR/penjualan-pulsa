// Data simulasi (dari database.sql, data uji sudah dibuang)
const DATA_AWAL = {
 "tblcustomer": [
  {
   "idCustomer": 1,
   "namaCustomer": "Widi",
   "nomorHpCustomer": "081111111111",
   "passwordCustomer": "widi123",
   "emailCustomer": "widi@gmail.com",
   "statusAktif": "1"
  },
  {
   "idCustomer": 2,
   "namaCustomer": "Hadi",
   "nomorHpCustomer": "082222222222",
   "passwordCustomer": "hadi123",
   "emailCustomer": "hadi@gmail.com",
   "statusAktif": "1"
  },
  {
   "idCustomer": 3,
   "namaCustomer": "Rina",
   "nomorHpCustomer": "083333333333",
   "passwordCustomer": "rina123",
   "emailCustomer": "rina@gmail.com",
   "statusAktif": "1"
  },
  {
   "idCustomer": 4,
   "namaCustomer": "Budi Sanjaya",
   "nomorHpCustomer": "084444444444",
   "passwordCustomer": "budi123",
   "emailCustomer": "budi@gmail.com",
   "statusAktif": "1"
  },
  {
   "idCustomer": 5,
   "namaCustomer": "Salsa",
   "nomorHpCustomer": "085555555555",
   "passwordCustomer": "salsa123",
   "emailCustomer": "salsa@gmail.com",
   "statusAktif": "1"
  }
 ],
 "tblmitra": [
  {
   "idMitra": 1,
   "namaMitra": "Fitri Cell",
   "emailMitra": "fitri@gmail.com",
   "passwordMitra": "fitri123",
   "statusVerifikasi": "1",
   "statusAktif": "1"
  },
  {
   "idMitra": 2,
   "namaMitra": "Rozaq Cell",
   "emailMitra": "rozaq@gmail.com",
   "passwordMitra": "rozaq123",
   "statusVerifikasi": "1",
   "statusAktif": "1"
  },
  {
   "idMitra": 3,
   "namaMitra": "Sinar Pulsa",
   "emailMitra": "sinar@gmail.com",
   "passwordMitra": "sinar123",
   "statusVerifikasi": "1",
   "statusAktif": "1"
  },
  {
   "idMitra": 4,
   "namaMitra": "Maju Jaya Cell",
   "emailMitra": "maju@gmail.com",
   "passwordMitra": "maju123",
   "statusVerifikasi": "1",
   "statusAktif": "1"
  },
  {
   "idMitra": 5,
   "namaMitra": "Berkah Cell",
   "emailMitra": "berkah@gmail.com",
   "passwordMitra": "berkah123",
   "statusVerifikasi": "1",
   "statusAktif": "1"
  },
  {
   "idMitra": 12,
   "namaMitra": "nana",
   "emailMitra": "nana@gmail.com",
   "passwordMitra": "nanana",
   "statusVerifikasi": "0",
   "statusAktif": "1"
  },
  {
   "idMitra": 13,
   "namaMitra": "Didi",
   "emailMitra": "didi@gmail.com",
   "passwordMitra": "dididdi",
   "statusVerifikasi": "0",
   "statusAktif": "1"
  },
  {
   "idMitra": 14,
   "namaMitra": "Mitra Sejati",
   "emailMitra": "sejati@gmail.com",
   "passwordMitra": "sejati123",
   "statusVerifikasi": "0",
   "statusAktif": "1"
  }
 ],
 "tblpaket": [
  {
   "idPaket": 1,
   "namaPaket": "Paket Harian 2GB",
   "deskripsiPaket": "Kuota harian",
   "kuota": 2,
   "hargaPaket": 10000,
   "statusAktif": "1"
  },
  {
   "idPaket": 2,
   "namaPaket": "Paket Mingguan 5 GB",
   "deskripsiPaket": "Kuota Mingguan",
   "kuota": 5,
   "hargaPaket": 30000,
   "statusAktif": "1"
  },
  {
   "idPaket": 3,
   "namaPaket": "Paket Bulanan 10GB",
   "deskripsiPaket": "Kuota bulanan",
   "kuota": 10,
   "hargaPaket": 50000,
   "statusAktif": "1"
  },
  {
   "idPaket": 4,
   "namaPaket": "Paket Harian 2GB",
   "deskripsiPaket": "Kuota harian",
   "kuota": 2,
   "hargaPaket": 10000,
   "statusAktif": "1"
  },
  {
   "idPaket": 5,
   "namaPaket": "Paket Bulanan 50GB",
   "deskripsiPaket": "Kuota bulanan",
   "kuota": 50,
   "hargaPaket": 150000,
   "statusAktif": "0"
  },
  {
   "idPaket": 6,
   "namaPaket": "Paket Hemat",
   "deskripsiPaket": "Paket Hemat",
   "kuota": 3,
   "hargaPaket": 15000,
   "statusAktif": "0"
  },
  {
   "idPaket": 7,
   "namaPaket": "paket mingguan",
   "deskripsiPaket": "paket mingguan hemat",
   "kuota": 6,
   "hargaPaket": 50000,
   "statusAktif": "1"
  }
 ],
 "tblpulsakuotacustomer": [
  {
   "idPulsaKuotaCustomer": 1,
   "idCustomer": 1,
   "pulsaCustomer": 200000,
   "kuotaCustomer": 97
  },
  {
   "idPulsaKuotaCustomer": 2,
   "idCustomer": 2,
   "pulsaCustomer": 75000,
   "kuotaCustomer": 10
  },
  {
   "idPulsaKuotaCustomer": 3,
   "idCustomer": 3,
   "pulsaCustomer": 300000,
   "kuotaCustomer": 15
  },
  {
   "idPulsaKuotaCustomer": 4,
   "idCustomer": 4,
   "pulsaCustomer": 75000,
   "kuotaCustomer": 14
  },
  {
   "idPulsaKuotaCustomer": 5,
   "idCustomer": 5,
   "pulsaCustomer": 160000,
   "kuotaCustomer": 20
  }
 ],
 "tblsaldomitra": [
  {
   "idSaldoMitra": 1,
   "idMitra": 1,
   "saldoMitra": 40000
  },
  {
   "idSaldoMitra": 2,
   "idMitra": 2,
   "saldoMitra": 500000
  },
  {
   "idSaldoMitra": 3,
   "idMitra": 3,
   "saldoMitra": 2250000
  },
  {
   "idSaldoMitra": 4,
   "idMitra": 4,
   "saldoMitra": 4300000
  },
  {
   "idSaldoMitra": 5,
   "idMitra": 5,
   "saldoMitra": 530000
  },
  {
   "idSaldoMitra": 11,
   "idMitra": 12,
   "saldoMitra": 0
  },
  {
   "idSaldoMitra": 12,
   "idMitra": 13,
   "saldoMitra": 0
  },
  {
   "idSaldoMitra": 13,
   "idMitra": 14,
   "saldoMitra": 0
  }
 ],
 "tbltransaksipaket": [
  {
   "idTransaksiPaket": 1,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-05-31 13:28:35",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 2,
   "idCustomer": 2,
   "idPaket": 2,
   "waktuTransaksi": "2026-05-31 13:28:35",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 3,
   "idCustomer": 3,
   "idPaket": 3,
   "waktuTransaksi": "2026-05-31 13:28:35",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 4,
   "idCustomer": 4,
   "idPaket": 4,
   "waktuTransaksi": "2026-05-31 13:28:35",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 5,
   "idCustomer": 5,
   "idPaket": 5,
   "waktuTransaksi": "2026-05-31 13:28:35",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 6,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-06-01 06:33:45",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 7,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-06-01 06:33:46",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 8,
   "idCustomer": 1,
   "idPaket": 3,
   "waktuTransaksi": "2026-06-01 06:43:34",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 9,
   "idCustomer": 1,
   "idPaket": 3,
   "waktuTransaksi": "2026-06-01 06:43:36",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 10,
   "idCustomer": 1,
   "idPaket": 3,
   "waktuTransaksi": "2026-06-01 06:43:41",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 11,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-06-01 06:44:29",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 12,
   "idCustomer": 1,
   "idPaket": 5,
   "waktuTransaksi": "2026-06-01 06:44:43",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 13,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-06-02 12:31:39",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 14,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-06-05 13:31:56",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 15,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-07-02 02:28:07",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 16,
   "idCustomer": 4,
   "idPaket": 4,
   "waktuTransaksi": "2026-07-02 03:32:50",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 17,
   "idCustomer": 4,
   "idPaket": 3,
   "waktuTransaksi": "2026-07-02 13:23:53",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 18,
   "idCustomer": 1,
   "idPaket": 1,
   "waktuTransaksi": "2026-12-22 09:19:15",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPaket": 19,
   "idCustomer": 1,
   "idPaket": 4,
   "waktuTransaksi": "2026-12-22 09:26:53",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  }
 ],
 "tbltransaksipulsa": [
  {
   "idTransaksiPulsa": 1,
   "idCustomer": 1,
   "jumlahPulsa": 25000,
   "idMitra": 1,
   "waktuTransaksi": "2026-05-31 13:24:49",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 2,
   "idCustomer": 2,
   "jumlahPulsa": 50000,
   "idMitra": 2,
   "waktuTransaksi": "2026-05-31 13:24:49",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 3,
   "idCustomer": 3,
   "jumlahPulsa": 100000,
   "idMitra": 1,
   "waktuTransaksi": "2026-07-12 12:14:05",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 4,
   "idCustomer": 4,
   "jumlahPulsa": 25000,
   "idMitra": null,
   "waktuTransaksi": "2026-05-31 13:24:49",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 5,
   "idCustomer": 5,
   "jumlahPulsa": 50000,
   "idMitra": 1,
   "waktuTransaksi": "2026-05-31 13:24:49",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 6,
   "idCustomer": 1,
   "jumlahPulsa": 25000,
   "idMitra": 1,
   "waktuTransaksi": "2026-05-31 13:30:17",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 7,
   "idCustomer": 2,
   "jumlahPulsa": 50000,
   "idMitra": 2,
   "waktuTransaksi": "2026-05-31 13:30:17",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 8,
   "idCustomer": 3,
   "jumlahPulsa": 100000,
   "idMitra": 1,
   "waktuTransaksi": "2026-07-12 12:13:58",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 9,
   "idCustomer": 4,
   "jumlahPulsa": 25000,
   "idMitra": null,
   "waktuTransaksi": "2026-05-31 13:30:17",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 10,
   "idCustomer": 5,
   "jumlahPulsa": 50000,
   "idMitra": 1,
   "waktuTransaksi": "2026-05-31 13:30:17",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 11,
   "idCustomer": 1,
   "jumlahPulsa": 10000,
   "idMitra": 4,
   "waktuTransaksi": "2026-06-01 06:30:23",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 12,
   "idCustomer": 1,
   "jumlahPulsa": 100000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-01 06:54:03",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 13,
   "idCustomer": 1,
   "jumlahPulsa": 50000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-01 07:15:32",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 14,
   "idCustomer": 1,
   "jumlahPulsa": 50000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-01 07:26:01",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 15,
   "idCustomer": 1,
   "jumlahPulsa": 25000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-01 07:15:26",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 16,
   "idCustomer": 1,
   "jumlahPulsa": 25000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-01 06:54:13",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 17,
   "idCustomer": 1,
   "jumlahPulsa": 100000,
   "idMitra": 1,
   "waktuTransaksi": "2026-07-12 12:13:51",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 18,
   "idCustomer": 1,
   "jumlahPulsa": 100000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-02 12:33:00",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 19,
   "idCustomer": 1,
   "jumlahPulsa": 10000,
   "idMitra": 1,
   "waktuTransaksi": "2026-06-05 13:35:31",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 20,
   "idCustomer": 5,
   "jumlahPulsa": 10000,
   "idMitra": 5,
   "waktuTransaksi": "2026-06-25 01:56:54",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 21,
   "idCustomer": 1,
   "jumlahPulsa": 25000,
   "idMitra": 1,
   "waktuTransaksi": "2026-07-12 12:13:46",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 22,
   "idCustomer": 4,
   "jumlahPulsa": 100000,
   "idMitra": 5,
   "waktuTransaksi": "2026-07-02 03:37:00",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 23,
   "idCustomer": 4,
   "jumlahPulsa": 10000,
   "idMitra": 5,
   "waktuTransaksi": "2026-07-02 13:26:15",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiPulsa": 24,
   "idCustomer": 1,
   "jumlahPulsa": 10000,
   "idMitra": 1,
   "waktuTransaksi": "2026-12-22 09:26:35",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  }
 ],
 "tbltransaksisaldo": [
  {
   "idTransaksiSaldo": 1,
   "idMitra": 1,
   "jumlahSaldo": 100000,
   "waktuTransaksi": "2026-05-31 13:33:32",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 2,
   "idMitra": 2,
   "jumlahSaldo": 250000,
   "waktuTransaksi": "2026-05-31 13:33:32",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 3,
   "idMitra": 3,
   "jumlahSaldo": 500000,
   "waktuTransaksi": "2026-06-01 07:12:30",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 4,
   "idMitra": 4,
   "jumlahSaldo": 750000,
   "waktuTransaksi": "2026-06-01 07:12:44",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 5,
   "idMitra": 5,
   "jumlahSaldo": 1000000,
   "waktuTransaksi": "2026-05-31 13:33:32",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 6,
   "idMitra": 1,
   "jumlahSaldo": 250000,
   "waktuTransaksi": "2026-06-01 07:12:25",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 8,
   "idMitra": 5,
   "jumlahSaldo": 250000,
   "waktuTransaksi": "2026-07-02 03:37:12",
   "statusTransaksi": "diproses",
   "statusAktif": "1"
  },
  {
   "idTransaksiSaldo": 9,
   "idMitra": 5,
   "jumlahSaldo": 250000,
   "waktuTransaksi": "2026-07-02 13:30:42",
   "statusTransaksi": "selesai",
   "statusAktif": "1"
  }
 ]
};

-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 22, 2026 at 10:31 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `dbpenjualanpulsa`
--

-- --------------------------------------------------------

--
-- Table structure for table `tblcustomer`
--

CREATE TABLE `tblcustomer` (
  `idCustomer` int(11) NOT NULL,
  `namaCustomer` varchar(255) NOT NULL,
  `nomorHpCustomer` char(12) NOT NULL,
  `passwordCustomer` varchar(255) NOT NULL,
  `emailCustomer` varchar(255) NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblcustomer`
--

INSERT INTO `tblcustomer` (`idCustomer`, `namaCustomer`, `nomorHpCustomer`, `passwordCustomer`, `emailCustomer`, `statusAktif`) VALUES
(1, 'Widi', '081111111111', 'widi123', 'widi@gmail.com', '1'),
(2, 'Hadi', '082222222222', 'hadi123', 'hadi@gmail.com', '1'),
(3, 'Rina', '083333333333', 'rina123', 'rina@gmail.com', '1'),
(4, 'Budi Sanjaya', '084444444444', 'budi123', 'budi@gmail.com', '1'),
(5, 'Salsa', '085555555555', 'salsa123', 'salsa@gmail.com', '1'),
(6, 'tes', 'tes', 'tes', '', '0'),
(7, 'tesa', '0811111111', 'tes', 'tesa@gmail.com', '0');

--
-- Triggers `tblcustomer`
--
DELIMITER $$
CREATE TRIGGER `insertPulsaKuotaCustomer` AFTER INSERT ON `tblcustomer` FOR EACH ROW BEGIN
	
	INSERT INTO dbpenjualanpulsa . tblpulsakuotacustomer VALUES (NULL, NEW.idCustomer, 0, 0);

    END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `tblmitra`
--

CREATE TABLE `tblmitra` (
  `idMitra` int(11) NOT NULL,
  `namaMitra` varchar(255) NOT NULL,
  `emailMitra` varchar(255) NOT NULL,
  `passwordMitra` varchar(255) NOT NULL,
  `statusVerifikasi` enum('0','1') NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblmitra`
--

INSERT INTO `tblmitra` (`idMitra`, `namaMitra`, `emailMitra`, `passwordMitra`, `statusVerifikasi`, `statusAktif`) VALUES
(1, 'Fitri Cell', 'fitri@gmail.com', 'fitri123', '1', '1'),
(2, 'Rozaq Cell', 'rozaq@gmail.com', 'rozaq123', '1', '1'),
(3, 'Sinar Pulsa', 'sinar@gmail.com', 'sinar123', '1', '1'),
(4, 'Maju Jaya Cell', 'maju@gmail.com', 'maju123', '1', '1'),
(5, 'Berkah Cell', 'berkah@gmail.com', 'berkah123', '1', '1'),
(9, 'tes3', 'tes3', 'tes3', '1', '0'),
(10, 'tes4', 'tes4', 'tes4', '1', '0'),
(11, 'tes', 'tes.com', 'tes', '1', '1'),
(12, 'nana', 'nana@gmail.com', 'nanana', '0', '1'),
(13, 'Didi', 'didi@gmail.com', 'dididdi', '0', '1'),
(14, 'Mitra Sejati', 'sejati@gmail.com', 'sejati123', '0', '1');

--
-- Triggers `tblmitra`
--
DELIMITER $$
CREATE TRIGGER `insertSaldoMitra` AFTER INSERT ON `tblmitra` FOR EACH ROW BEGIN
    
	INSERT INTO dbpenjualanpulsa.`tblsaldomitra` VALUES (NULL, NEW.idMitra, 0);

    END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `tblpaket`
--

CREATE TABLE `tblpaket` (
  `idPaket` int(11) NOT NULL,
  `namaPaket` varchar(255) NOT NULL,
  `deskripsiPaket` text NOT NULL,
  `kuota` int(11) NOT NULL,
  `hargaPaket` int(11) NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblpaket`
--

INSERT INTO `tblpaket` (`idPaket`, `namaPaket`, `deskripsiPaket`, `kuota`, `hargaPaket`, `statusAktif`) VALUES
(1, 'Paket Harian 2GB', 'Kuota harian', 2, 10000, '1'),
(2, 'Paket Mingguan 5 GB', 'Kuota Mingguan', 5, 30000, '1'),
(3, 'Paket Bulanan 10GB', 'Kuota bulanan', 10, 50000, '1'),
(4, 'Paket Harian 2GB', 'Kuota harian', 2, 10000, '1'),
(5, 'Paket Bulanan 50GB', 'Kuota bulanan', 50, 150000, '0'),
(6, 'Paket Hemat', 'Paket Hemat', 3, 15000, '0'),
(7, 'paket mingguan', 'paket mingguan hemat', 6, 50000, '1');

-- --------------------------------------------------------

--
-- Table structure for table `tblpulsakuotacustomer`
--

CREATE TABLE `tblpulsakuotacustomer` (
  `idPulsaKuotaCustomer` int(11) NOT NULL,
  `idCustomer` int(11) NOT NULL,
  `pulsaCustomer` int(11) NOT NULL,
  `kuotaCustomer` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblpulsakuotacustomer`
--

INSERT INTO `tblpulsakuotacustomer` (`idPulsaKuotaCustomer`, `idCustomer`, `pulsaCustomer`, `kuotaCustomer`) VALUES
(1, 1, 200000, 97),
(2, 2, 75000, 10),
(3, 3, 300000, 15),
(4, 4, 75000, 14),
(5, 5, 160000, 20),
(6, 6, 0, 0),
(7, 7, 0, 0);

-- --------------------------------------------------------

--
-- Table structure for table `tblsaldomitra`
--

CREATE TABLE `tblsaldomitra` (
  `idSaldoMitra` int(11) NOT NULL,
  `idMitra` int(11) NOT NULL,
  `saldoMitra` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tblsaldomitra`
--

INSERT INTO `tblsaldomitra` (`idSaldoMitra`, `idMitra`, `saldoMitra`) VALUES
(1, 1, 40000),
(2, 2, 500000),
(3, 3, 2250000),
(4, 4, 4300000),
(5, 5, 530000),
(8, 9, 515000),
(9, 10, 150000),
(10, 11, 150000),
(11, 12, 0),
(12, 13, 0),
(13, 14, 0);

-- --------------------------------------------------------

--
-- Table structure for table `tbltransaksipaket`
--

CREATE TABLE `tbltransaksipaket` (
  `idTransaksiPaket` int(11) NOT NULL,
  `idCustomer` int(11) NOT NULL,
  `idPaket` int(11) NOT NULL,
  `waktuTransaksi` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `statusTransaksi` enum('diproses','selesai') NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbltransaksipaket`
--

INSERT INTO `tbltransaksipaket` (`idTransaksiPaket`, `idCustomer`, `idPaket`, `waktuTransaksi`, `statusTransaksi`, `statusAktif`) VALUES
(1, 1, 1, '2026-05-31 13:28:35', 'selesai', '1'),
(2, 2, 2, '2026-05-31 13:28:35', 'selesai', '1'),
(3, 3, 3, '2026-05-31 13:28:35', 'diproses', '1'),
(4, 4, 4, '2026-05-31 13:28:35', 'diproses', '1'),
(5, 5, 5, '2026-05-31 13:28:35', 'selesai', '1'),
(6, 1, 1, '2026-06-01 06:33:45', 'selesai', '1'),
(7, 1, 1, '2026-06-01 06:33:46', 'selesai', '1'),
(8, 1, 3, '2026-06-01 06:43:34', 'selesai', '1'),
(9, 1, 3, '2026-06-01 06:43:36', 'selesai', '1'),
(10, 1, 3, '2026-06-01 06:43:41', 'selesai', '1'),
(11, 1, 1, '2026-06-01 06:44:29', 'selesai', '1'),
(12, 1, 5, '2026-06-01 06:44:43', 'selesai', '1'),
(13, 1, 1, '2026-06-02 12:31:39', 'selesai', '1'),
(14, 1, 1, '2026-06-05 13:31:56', 'selesai', '1'),
(15, 1, 1, '2026-07-02 02:28:07', 'selesai', '1'),
(16, 4, 4, '2026-07-02 03:32:50', 'selesai', '1'),
(17, 4, 3, '2026-07-02 13:23:53', 'selesai', '1'),
(18, 1, 1, '2026-12-22 09:19:15', 'diproses', '1'),
(19, 1, 4, '2026-12-22 09:26:53', 'diproses', '1');

-- --------------------------------------------------------

--
-- Table structure for table `tbltransaksipulsa`
--

CREATE TABLE `tbltransaksipulsa` (
  `idTransaksiPulsa` int(11) NOT NULL,
  `idCustomer` int(11) NOT NULL,
  `jumlahPulsa` int(11) NOT NULL,
  `idMitra` int(11) DEFAULT NULL,
  `waktuTransaksi` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `statusTransaksi` enum('diproses','selesai') NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbltransaksipulsa`
--

INSERT INTO `tbltransaksipulsa` (`idTransaksiPulsa`, `idCustomer`, `jumlahPulsa`, `idMitra`, `waktuTransaksi`, `statusTransaksi`, `statusAktif`) VALUES
(1, 1, 25000, 1, '2026-05-31 13:24:49', 'selesai', '1'),
(2, 2, 50000, 2, '2026-05-31 13:24:49', 'selesai', '1'),
(3, 3, 100000, 1, '2026-07-12 12:14:05', 'selesai', '1'),
(4, 4, 25000, NULL, '2026-05-31 13:24:49', 'diproses', '1'),
(5, 5, 50000, 1, '2026-05-31 13:24:49', 'selesai', '1'),
(6, 1, 25000, 1, '2026-05-31 13:30:17', 'selesai', '1'),
(7, 2, 50000, 2, '2026-05-31 13:30:17', 'selesai', '1'),
(8, 3, 100000, 1, '2026-07-12 12:13:58', 'selesai', '1'),
(9, 4, 25000, NULL, '2026-05-31 13:30:17', 'diproses', '1'),
(10, 5, 50000, 1, '2026-05-31 13:30:17', 'selesai', '1'),
(11, 1, 10000, 4, '2026-06-01 06:30:23', 'diproses', '1'),
(12, 1, 100000, 1, '2026-06-01 06:54:03', 'selesai', '1'),
(13, 1, 50000, 1, '2026-06-01 07:15:32', 'selesai', '1'),
(14, 1, 50000, 1, '2026-06-01 07:26:01', 'selesai', '1'),
(15, 1, 25000, 1, '2026-06-01 07:15:26', 'selesai', '1'),
(16, 1, 25000, 1, '2026-06-01 06:54:13', 'selesai', '1'),
(17, 1, 100000, 1, '2026-07-12 12:13:51', 'selesai', '1'),
(18, 1, 100000, 1, '2026-06-02 12:33:00', 'selesai', '1'),
(19, 1, 10000, 1, '2026-06-05 13:35:31', 'selesai', '1'),
(20, 5, 10000, 5, '2026-06-25 01:56:54', 'selesai', '1'),
(21, 1, 25000, 1, '2026-07-12 12:13:46', 'selesai', '1'),
(22, 4, 100000, 5, '2026-07-02 03:37:00', 'selesai', '1'),
(23, 4, 10000, 5, '2026-07-02 13:26:15', 'selesai', '1'),
(24, 1, 10000, 1, '2026-12-22 09:26:35', 'diproses', '1');

--
-- Triggers `tbltransaksipulsa`
--
DELIMITER $$
CREATE TRIGGER `updatePulsaCustomer` AFTER UPDATE ON `tbltransaksipulsa` FOR EACH ROW BEGIN

	update tblpulsakuotacustomer set pulsaCustomer = pulsaCustomer + OLD . jumlahPulsa 
	where idCustomer = old . idCustomer;
	
	
    END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `tbltransaksisaldo`
--

CREATE TABLE `tbltransaksisaldo` (
  `idTransaksiSaldo` int(11) NOT NULL,
  `idMitra` int(11) NOT NULL,
  `jumlahSaldo` int(11) NOT NULL,
  `waktuTransaksi` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `statusTransaksi` enum('diproses','selesai') NOT NULL,
  `statusAktif` enum('0','1') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `tbltransaksisaldo`
--

INSERT INTO `tbltransaksisaldo` (`idTransaksiSaldo`, `idMitra`, `jumlahSaldo`, `waktuTransaksi`, `statusTransaksi`, `statusAktif`) VALUES
(1, 1, 100000, '2026-05-31 13:33:32', 'selesai', '1'),
(2, 2, 250000, '2026-05-31 13:33:32', 'selesai', '1'),
(3, 3, 500000, '2026-06-01 07:12:30', 'selesai', '1'),
(4, 4, 750000, '2026-06-01 07:12:44', 'selesai', '1'),
(5, 5, 1000000, '2026-05-31 13:33:32', 'selesai', '1'),
(6, 1, 250000, '2026-06-01 07:12:25', 'selesai', '1'),
(7, 9, 250000, '2026-06-02 12:38:28', 'selesai', '1'),
(8, 5, 250000, '2026-07-02 03:37:12', 'diproses', '1'),
(9, 5, 250000, '2026-07-02 13:30:42', 'selesai', '1');

--
-- Triggers `tbltransaksisaldo`
--
DELIMITER $$
CREATE TRIGGER `updateSaldoMitra` AFTER UPDATE ON `tbltransaksisaldo` FOR EACH ROW BEGIN


	UPDATE tblsaldomitra SET saldoMitra = saldoMitra + OLD . jumlahSaldo WHERE idMitra = OLD . idMitra;


    END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwallmitra`
-- (See below for the actual view)
--
CREATE TABLE `vwallmitra` (
`idMitra` int(11)
,`namaMitra` varchar(255)
,`emailMitra` varchar(255)
,`passwordMitra` varchar(255)
,`statusVerifikasi` enum('0','1')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwallpaket`
-- (See below for the actual view)
--
CREATE TABLE `vwallpaket` (
`idPaket` int(11)
,`namaPaket` varchar(255)
,`deskripsiPaket` text
,`kuota` int(11)
,`hargaPaket` int(11)
,`statusAktif` enum('0','1')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwalltransaksipaket`
-- (See below for the actual view)
--
CREATE TABLE `vwalltransaksipaket` (
`idTransaksiPaket` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`idPaket` int(11)
,`namaPaket` varchar(255)
,`kuota` int(11)
,`hargaPaket` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwalltransaksipulsa`
-- (See below for the actual view)
--
CREATE TABLE `vwalltransaksipulsa` (
`idTransaksiPulsa` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`jumlahPulsa` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwalltransaksisaldo`
-- (See below for the actual view)
--
CREATE TABLE `vwalltransaksisaldo` (
`idTransaksiSaldo` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`jumlahSaldo` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwcustomer`
-- (See below for the actual view)
--
CREATE TABLE `vwcustomer` (
`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`passwordCustomer` varchar(255)
,`emailCustomer` varchar(255)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwdonetransaksipaket`
-- (See below for the actual view)
--
CREATE TABLE `vwdonetransaksipaket` (
`idTransaksiPaket` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`idPaket` int(11)
,`namaPaket` varchar(255)
,`kuota` int(11)
,`hargaPaket` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwdonetransaksipulsa`
-- (See below for the actual view)
--
CREATE TABLE `vwdonetransaksipulsa` (
`idTransaksiPulsa` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`jumlahPulsa` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwdonetransaksisaldo`
-- (See below for the actual view)
--
CREATE TABLE `vwdonetransaksisaldo` (
`idTransaksiSaldo` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`jumlahSaldo` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwmitranonverifikasi`
-- (See below for the actual view)
--
CREATE TABLE `vwmitranonverifikasi` (
`idMitra` int(11)
,`namaMitra` varchar(255)
,`emailMitra` varchar(255)
,`passwordMitra` varchar(255)
,`statusVerifikasi` enum('0','1')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwmitraterverifikasi`
-- (See below for the actual view)
--
CREATE TABLE `vwmitraterverifikasi` (
`idMitra` int(11)
,`namaMitra` varchar(255)
,`emailMitra` varchar(255)
,`passwordMitra` varchar(255)
,`statusVerifikasi` enum('0','1')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpaketaktif`
-- (See below for the actual view)
--
CREATE TABLE `vwpaketaktif` (
`idPaket` int(11)
,`namaPaket` varchar(255)
,`deskripsiPaket` text
,`kuota` int(11)
,`hargaPaket` int(11)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpaketnonaktif`
-- (See below for the actual view)
--
CREATE TABLE `vwpaketnonaktif` (
`idPaket` int(11)
,`namaPaket` varchar(255)
,`deskripsiPaket` text
,`kuota` int(11)
,`hargaPaket` int(11)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpendingtransaksipaket`
-- (See below for the actual view)
--
CREATE TABLE `vwpendingtransaksipaket` (
`idTransaksiPaket` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`idPaket` int(11)
,`namaPaket` varchar(255)
,`kuota` int(11)
,`hargaPaket` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpendingtransaksipulsa`
-- (See below for the actual view)
--
CREATE TABLE `vwpendingtransaksipulsa` (
`idTransaksiPulsa` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`jumlahPulsa` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpendingtransaksisaldo`
-- (See below for the actual view)
--
CREATE TABLE `vwpendingtransaksisaldo` (
`idTransaksiSaldo` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`jumlahSaldo` int(11)
,`waktuTransaksi` timestamp
,`statusTransaksi` enum('diproses','selesai')
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwpulsakuotacustomer`
-- (See below for the actual view)
--
CREATE TABLE `vwpulsakuotacustomer` (
`idPulsaKuotaCustomer` int(11)
,`idCustomer` int(11)
,`namaCustomer` varchar(255)
,`nomorHpCustomer` char(12)
,`pulsaCustomer` int(11)
,`kuotaCustomer` int(11)
);

-- --------------------------------------------------------

--
-- Stand-in structure for view `vwsaldomitra`
-- (See below for the actual view)
--
CREATE TABLE `vwsaldomitra` (
`idSaldoMitra` int(11)
,`idMitra` int(11)
,`namaMitra` varchar(255)
,`emailMitra` varchar(255)
,`saldoMitra` int(11)
);

-- --------------------------------------------------------

--
-- Structure for view `vwallmitra`
--
DROP TABLE IF EXISTS `vwallmitra`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwallmitra`  AS   (select `tblmitra`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tblmitra`.`emailMitra` AS `emailMitra`,`tblmitra`.`passwordMitra` AS `passwordMitra`,`tblmitra`.`statusVerifikasi` AS `statusVerifikasi` from `tblmitra` where `tblmitra`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwallpaket`
--
DROP TABLE IF EXISTS `vwallpaket`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwallpaket`  AS SELECT `tblpaket`.`idPaket` AS `idPaket`, `tblpaket`.`namaPaket` AS `namaPaket`, `tblpaket`.`deskripsiPaket` AS `deskripsiPaket`, `tblpaket`.`kuota` AS `kuota`, `tblpaket`.`hargaPaket` AS `hargaPaket`, `tblpaket`.`statusAktif` AS `statusAktif` FROM `tblpaket` ;

-- --------------------------------------------------------

--
-- Structure for view `vwalltransaksipaket`
--
DROP TABLE IF EXISTS `vwalltransaksipaket`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwalltransaksipaket`  AS   (select `tbltransaksipaket`.`idTransaksiPaket` AS `idTransaksiPaket`,`tbltransaksipaket`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipaket`.`idPaket` AS `idPaket`,`tblpaket`.`namaPaket` AS `namaPaket`,`tblpaket`.`kuota` AS `kuota`,`tblpaket`.`hargaPaket` AS `hargaPaket`,`tbltransaksipaket`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipaket`.`statusTransaksi` AS `statusTransaksi` from ((`tbltransaksipaket` join `tblcustomer` on(`tbltransaksipaket`.`idCustomer` = `tblcustomer`.`idCustomer`)) join `tblpaket` on(`tbltransaksipaket`.`idPaket` = `tblpaket`.`idPaket`)) where `tbltransaksipaket`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwalltransaksipulsa`
--
DROP TABLE IF EXISTS `vwalltransaksipulsa`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwalltransaksipulsa`  AS   (select `tbltransaksipulsa`.`idTransaksiPulsa` AS `idTransaksiPulsa`,`tbltransaksipulsa`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipulsa`.`jumlahPulsa` AS `jumlahPulsa`,`tbltransaksipulsa`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tbltransaksipulsa`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipulsa`.`statusTransaksi` AS `statusTransaksi` from ((`tbltransaksipulsa` join `tblmitra` on(`tbltransaksipulsa`.`idMitra` = `tblmitra`.`idMitra`)) join `tblcustomer` on(`tbltransaksipulsa`.`idCustomer` = `tblcustomer`.`idCustomer`)) where `tbltransaksipulsa`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwalltransaksisaldo`
--
DROP TABLE IF EXISTS `vwalltransaksisaldo`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwalltransaksisaldo`  AS   (select `tbltransaksisaldo`.`idTransaksiSaldo` AS `idTransaksiSaldo`,`tbltransaksisaldo`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tbltransaksisaldo`.`jumlahSaldo` AS `jumlahSaldo`,`tbltransaksisaldo`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksisaldo`.`statusTransaksi` AS `statusTransaksi` from (`tbltransaksisaldo` join `tblmitra` on(`tbltransaksisaldo`.`idMitra` = `tblmitra`.`idMitra`)) where `tbltransaksisaldo`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwcustomer`
--
DROP TABLE IF EXISTS `vwcustomer`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwcustomer`  AS   (select `tblcustomer`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tblcustomer`.`passwordCustomer` AS `passwordCustomer`,`tblcustomer`.`emailCustomer` AS `emailCustomer` from `tblcustomer` where `tblcustomer`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwdonetransaksipaket`
--
DROP TABLE IF EXISTS `vwdonetransaksipaket`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwdonetransaksipaket`  AS   (select `tbltransaksipaket`.`idTransaksiPaket` AS `idTransaksiPaket`,`tbltransaksipaket`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipaket`.`idPaket` AS `idPaket`,`tblpaket`.`namaPaket` AS `namaPaket`,`tblpaket`.`kuota` AS `kuota`,`tblpaket`.`hargaPaket` AS `hargaPaket`,`tbltransaksipaket`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipaket`.`statusTransaksi` AS `statusTransaksi` from ((`tbltransaksipaket` join `tblcustomer` on(`tbltransaksipaket`.`idCustomer` = `tblcustomer`.`idCustomer`)) join `tblpaket` on(`tbltransaksipaket`.`idPaket` = `tblpaket`.`idPaket`)) where `tbltransaksipaket`.`statusAktif` = '1' and `tbltransaksipaket`.`statusTransaksi` = 'selesai')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwdonetransaksipulsa`
--
DROP TABLE IF EXISTS `vwdonetransaksipulsa`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwdonetransaksipulsa`  AS   (select `tbltransaksipulsa`.`idTransaksiPulsa` AS `idTransaksiPulsa`,`tbltransaksipulsa`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipulsa`.`jumlahPulsa` AS `jumlahPulsa`,`tbltransaksipulsa`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tbltransaksipulsa`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipulsa`.`statusTransaksi` AS `statusTransaksi` from ((`tbltransaksipulsa` join `tblmitra` on(`tbltransaksipulsa`.`idMitra` = `tblmitra`.`idMitra`)) join `tblcustomer` on(`tbltransaksipulsa`.`idCustomer` = `tblcustomer`.`idCustomer`)) where `tbltransaksipulsa`.`statusAktif` = '1' and `tbltransaksipulsa`.`statusTransaksi` = 'selesai')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwdonetransaksisaldo`
--
DROP TABLE IF EXISTS `vwdonetransaksisaldo`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwdonetransaksisaldo`  AS   (select `tbltransaksisaldo`.`idTransaksiSaldo` AS `idTransaksiSaldo`,`tbltransaksisaldo`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tbltransaksisaldo`.`jumlahSaldo` AS `jumlahSaldo`,`tbltransaksisaldo`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksisaldo`.`statusTransaksi` AS `statusTransaksi` from (`tbltransaksisaldo` join `tblmitra` on(`tbltransaksisaldo`.`idMitra` = `tblmitra`.`idMitra`)) where `tbltransaksisaldo`.`statusAktif` = '1' and `tbltransaksisaldo`.`statusTransaksi` = 'selesai')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwmitranonverifikasi`
--
DROP TABLE IF EXISTS `vwmitranonverifikasi`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwmitranonverifikasi`  AS SELECT `tblmitra`.`idMitra` AS `idMitra`, `tblmitra`.`namaMitra` AS `namaMitra`, `tblmitra`.`emailMitra` AS `emailMitra`, `tblmitra`.`passwordMitra` AS `passwordMitra`, `tblmitra`.`statusVerifikasi` AS `statusVerifikasi` FROM `tblmitra` WHERE `tblmitra`.`statusAktif` = '1' AND `tblmitra`.`statusVerifikasi` = '0' ;

-- --------------------------------------------------------

--
-- Structure for view `vwmitraterverifikasi`
--
DROP TABLE IF EXISTS `vwmitraterverifikasi`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwmitraterverifikasi`  AS SELECT `tblmitra`.`idMitra` AS `idMitra`, `tblmitra`.`namaMitra` AS `namaMitra`, `tblmitra`.`emailMitra` AS `emailMitra`, `tblmitra`.`passwordMitra` AS `passwordMitra`, `tblmitra`.`statusVerifikasi` AS `statusVerifikasi` FROM `tblmitra` WHERE `tblmitra`.`statusAktif` = '1' AND `tblmitra`.`statusVerifikasi` = '1' ;

-- --------------------------------------------------------

--
-- Structure for view `vwpaketaktif`
--
DROP TABLE IF EXISTS `vwpaketaktif`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpaketaktif`  AS   (select `tblpaket`.`idPaket` AS `idPaket`,`tblpaket`.`namaPaket` AS `namaPaket`,`tblpaket`.`deskripsiPaket` AS `deskripsiPaket`,`tblpaket`.`kuota` AS `kuota`,`tblpaket`.`hargaPaket` AS `hargaPaket` from `tblpaket` where `tblpaket`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwpaketnonaktif`
--
DROP TABLE IF EXISTS `vwpaketnonaktif`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpaketnonaktif`  AS   (select `tblpaket`.`idPaket` AS `idPaket`,`tblpaket`.`namaPaket` AS `namaPaket`,`tblpaket`.`deskripsiPaket` AS `deskripsiPaket`,`tblpaket`.`kuota` AS `kuota`,`tblpaket`.`hargaPaket` AS `hargaPaket` from `tblpaket` where `tblpaket`.`statusAktif` = '0')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwpendingtransaksipaket`
--
DROP TABLE IF EXISTS `vwpendingtransaksipaket`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpendingtransaksipaket`  AS   (select `tbltransaksipaket`.`idTransaksiPaket` AS `idTransaksiPaket`,`tbltransaksipaket`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipaket`.`idPaket` AS `idPaket`,`tblpaket`.`namaPaket` AS `namaPaket`,`tblpaket`.`kuota` AS `kuota`,`tblpaket`.`hargaPaket` AS `hargaPaket`,`tbltransaksipaket`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipaket`.`statusTransaksi` AS `statusTransaksi` from ((`tbltransaksipaket` join `tblcustomer` on(`tbltransaksipaket`.`idCustomer` = `tblcustomer`.`idCustomer`)) join `tblpaket` on(`tbltransaksipaket`.`idPaket` = `tblpaket`.`idPaket`)) where `tbltransaksipaket`.`statusAktif` = '1' and `tbltransaksipaket`.`statusTransaksi` = 'diproses' and `tblcustomer`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwpendingtransaksipulsa`
--
DROP TABLE IF EXISTS `vwpendingtransaksipulsa`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpendingtransaksipulsa`  AS   (select `tbltransaksipulsa`.`idTransaksiPulsa` AS `idTransaksiPulsa`,`tbltransaksipulsa`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tbltransaksipulsa`.`jumlahPulsa` AS `jumlahPulsa`,`tbltransaksipulsa`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksipulsa`.`statusTransaksi` AS `statusTransaksi` from (`tbltransaksipulsa` join `tblcustomer` on(`tbltransaksipulsa`.`idCustomer` = `tblcustomer`.`idCustomer`)) where `tbltransaksipulsa`.`statusAktif` = '1' and `tbltransaksipulsa`.`statusTransaksi` = 'diproses' and `tblcustomer`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwpendingtransaksisaldo`
--
DROP TABLE IF EXISTS `vwpendingtransaksisaldo`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpendingtransaksisaldo`  AS   (select `tbltransaksisaldo`.`idTransaksiSaldo` AS `idTransaksiSaldo`,`tbltransaksisaldo`.`idMitra` AS `idMitra`,`tblmitra`.`namaMitra` AS `namaMitra`,`tbltransaksisaldo`.`jumlahSaldo` AS `jumlahSaldo`,`tbltransaksisaldo`.`waktuTransaksi` AS `waktuTransaksi`,`tbltransaksisaldo`.`statusTransaksi` AS `statusTransaksi` from (`tbltransaksisaldo` join `tblmitra` on(`tbltransaksisaldo`.`idMitra` = `tblmitra`.`idMitra`)) where `tbltransaksisaldo`.`statusAktif` = '1' and `tbltransaksisaldo`.`statusTransaksi` = 'diproses' and `tblmitra`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwpulsakuotacustomer`
--
DROP TABLE IF EXISTS `vwpulsakuotacustomer`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwpulsakuotacustomer`  AS   (select `tblpulsakuotacustomer`.`idPulsaKuotaCustomer` AS `idPulsaKuotaCustomer`,`tblcustomer`.`idCustomer` AS `idCustomer`,`tblcustomer`.`namaCustomer` AS `namaCustomer`,`tblcustomer`.`nomorHpCustomer` AS `nomorHpCustomer`,`tblpulsakuotacustomer`.`pulsaCustomer` AS `pulsaCustomer`,`tblpulsakuotacustomer`.`kuotaCustomer` AS `kuotaCustomer` from (`tblpulsakuotacustomer` join `tblcustomer` on(`tblpulsakuotacustomer`.`idCustomer` = `tblcustomer`.`idCustomer`)) where `tblcustomer`.`statusAktif` = '1')  ;

-- --------------------------------------------------------

--
-- Structure for view `vwsaldomitra`
--
DROP TABLE IF EXISTS `vwsaldomitra`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `vwsaldomitra`  AS SELECT `s`.`idSaldoMitra` AS `idSaldoMitra`, `m`.`idMitra` AS `idMitra`, `m`.`namaMitra` AS `namaMitra`, `m`.`emailMitra` AS `emailMitra`, `s`.`saldoMitra` AS `saldoMitra` FROM (`tblmitra` `m` left join `tblsaldomitra` `s` on(`m`.`idMitra` = `s`.`idMitra`)) WHERE `m`.`statusVerifikasi` = '1' AND `m`.`statusAktif` = '1' ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `tblcustomer`
--
ALTER TABLE `tblcustomer`
  ADD PRIMARY KEY (`idCustomer`),
  ADD UNIQUE KEY `UNIQUE` (`nomorHpCustomer`,`emailCustomer`);

--
-- Indexes for table `tblmitra`
--
ALTER TABLE `tblmitra`
  ADD PRIMARY KEY (`idMitra`),
  ADD UNIQUE KEY `UNIQUE` (`emailMitra`);

--
-- Indexes for table `tblpaket`
--
ALTER TABLE `tblpaket`
  ADD PRIMARY KEY (`idPaket`);

--
-- Indexes for table `tblpulsakuotacustomer`
--
ALTER TABLE `tblpulsakuotacustomer`
  ADD PRIMARY KEY (`idPulsaKuotaCustomer`),
  ADD KEY `KEY` (`idCustomer`);

--
-- Indexes for table `tblsaldomitra`
--
ALTER TABLE `tblsaldomitra`
  ADD PRIMARY KEY (`idSaldoMitra`),
  ADD KEY `KEY` (`idMitra`);

--
-- Indexes for table `tbltransaksipaket`
--
ALTER TABLE `tbltransaksipaket`
  ADD PRIMARY KEY (`idTransaksiPaket`),
  ADD KEY `KEY` (`idCustomer`,`idPaket`),
  ADD KEY `idPaketTransaksiPaket` (`idPaket`);

--
-- Indexes for table `tbltransaksipulsa`
--
ALTER TABLE `tbltransaksipulsa`
  ADD PRIMARY KEY (`idTransaksiPulsa`),
  ADD KEY `KEY` (`idCustomer`,`idMitra`),
  ADD KEY `fk_mitra` (`idMitra`);

--
-- Indexes for table `tbltransaksisaldo`
--
ALTER TABLE `tbltransaksisaldo`
  ADD PRIMARY KEY (`idTransaksiSaldo`),
  ADD KEY `KEY` (`idMitra`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `tblcustomer`
--
ALTER TABLE `tblcustomer`
  MODIFY `idCustomer` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `tblmitra`
--
ALTER TABLE `tblmitra`
  MODIFY `idMitra` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT for table `tblpaket`
--
ALTER TABLE `tblpaket`
  MODIFY `idPaket` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `tblpulsakuotacustomer`
--
ALTER TABLE `tblpulsakuotacustomer`
  MODIFY `idPulsaKuotaCustomer` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `tblsaldomitra`
--
ALTER TABLE `tblsaldomitra`
  MODIFY `idSaldoMitra` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT for table `tbltransaksipaket`
--
ALTER TABLE `tbltransaksipaket`
  MODIFY `idTransaksiPaket` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `tbltransaksipulsa`
--
ALTER TABLE `tbltransaksipulsa`
  MODIFY `idTransaksiPulsa` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `tbltransaksisaldo`
--
ALTER TABLE `tbltransaksisaldo`
  MODIFY `idTransaksiSaldo` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tblpulsakuotacustomer`
--
ALTER TABLE `tblpulsakuotacustomer`
  ADD CONSTRAINT `idCustomerPulsaKuota` FOREIGN KEY (`idCustomer`) REFERENCES `tblcustomer` (`idCustomer`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tblsaldomitra`
--
ALTER TABLE `tblsaldomitra`
  ADD CONSTRAINT `idMitraSaldoMitra` FOREIGN KEY (`idMitra`) REFERENCES `tblmitra` (`idMitra`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tbltransaksipaket`
--
ALTER TABLE `tbltransaksipaket`
  ADD CONSTRAINT `idCustomerTransaksiPaket` FOREIGN KEY (`idCustomer`) REFERENCES `tblcustomer` (`idCustomer`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `idPaketTransaksiPaket` FOREIGN KEY (`idPaket`) REFERENCES `tblpaket` (`idPaket`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tbltransaksipulsa`
--
ALTER TABLE `tbltransaksipulsa`
  ADD CONSTRAINT `fk_customer` FOREIGN KEY (`idCustomer`) REFERENCES `tblcustomer` (`idCustomer`),
  ADD CONSTRAINT `fk_mitra` FOREIGN KEY (`idMitra`) REFERENCES `tblmitra` (`idMitra`),
  ADD CONSTRAINT `idCustomerTransaksiPulsa` FOREIGN KEY (`idCustomer`) REFERENCES `tblcustomer` (`idCustomer`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `idMitraTransaksiPulsa` FOREIGN KEY (`idMitra`) REFERENCES `tblmitra` (`idMitra`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tbltransaksisaldo`
--
ALTER TABLE `tbltransaksisaldo`
  ADD CONSTRAINT `idMitraTransaksiSaldo` FOREIGN KEY (`idMitra`) REFERENCES `tblmitra` (`idMitra`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

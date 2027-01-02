<?php
require 'includes/fungsi.php';
wajibLogin();
atas('Dashboard');
echo '<div class="ringkas">';
foreach (['Paket aktif' => 'tblpaket WHERE statusAktif="1"', 'Customer aktif' => 'tblcustomer WHERE statusAktif="1"',
    'Mitra aktif' => 'tblmitra WHERE statusAktif="1"',
    'Pulsa diproses' => 'tbltransaksipulsa WHERE statusTransaksi="diproses" AND statusAktif="1"',
    'Paket diproses' => 'tbltransaksipaket WHERE statusTransaksi="diproses" AND statusAktif="1"',
    'Saldo diproses' => 'tbltransaksisaldo WHERE statusTransaksi="diproses" AND statusAktif="1"'] as $label => $dari)
    echo '<div><strong>' . sql("SELECT COUNT(*) FROM $dari")->fetchColumn() . "</strong>$label</div>";
echo '</div>';
bawah();

<?php
session_name('pulsaku');
session_start();
$_SESSION = [];
session_destroy();
header('Location: login.php');

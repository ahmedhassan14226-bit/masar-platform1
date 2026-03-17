<?php
session_start();
require 'dpcon.php';
if (isset($_SESSION['user_id'])) {
    // تحديث حالة الاتصال إلى غير متصل
    $upd = $pdo->prepare("UPDATE users SET is_logged_in = 0 WHERE id = ?");
    $upd->execute([$_SESSION['user_id']]);
    session_unset();
    session_destroy();
    header('Location: register.html');
    exit;
}

<?php
session_start();
require 'dpcon.php';

header('Content-Type: application/json'); // لازم نرجع JSON

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email']);
    $password = $_POST['password'];

    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if ($user && password_verify($password, $user['password'])) {
        // حفظ الجلسة
        $_SESSION['user_id'] = $user['id'];
        // تحديث آخر تسجيل دخول وحالة الاتصـال في قاعدة البيانات
        $upd = $pdo->prepare("UPDATE users SET last_login = NOW(), is_logged_in = 1 WHERE id = ?");
        $upd->execute([$user['id']]);

        echo json_encode([
            'success' => true,
            'name'    => $user['name'],
            'role'    => $user['role'],
            'avatar'  => $user['avatar'] ?? ''
        ]);
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
        ]);
    }

    exit;
}
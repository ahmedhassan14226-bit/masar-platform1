<?php
session_start();
if (!isset($_SESSION['user_id']) || $_SESSION['user_role'] !== 'student') {
    header('Location: login.html');
    exit;
}

require 'dpcon.php';  // اتصال قاعدة البيانات
$stmt = $pdo->prepare("SELECT last_login, is_logged_in FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
$userStatus = $stmt->fetch(PDO::FETCH_ASSOC);

// عرض الترحيب وحالة المستخدم
echo "<p>مرحباً " . htmlspecialchars($_SESSION['user_name']) . " في لوحة التحكم الخاصة بالطالب.</p>";
echo "<p>آخر تسجيل دخول: " . htmlspecialchars($userStatus['last_login']) . "</p>";
echo "<p>حالة تسجيل الدخول: " . ($userStatus['is_logged_in'] ? 'مفعل' : 'غير مفعل') . "</p>";

// هنا تضيف محتوى لوحة التحكم الخاصة بالطالب، مثلاً قائمة الكورسات، الدورات إلخ

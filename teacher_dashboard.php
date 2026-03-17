<?php
session_start();
if (!isset($_SESSION['user_id']) || $_SESSION['user_role'] !== 'teacher') {
    header('Location: login.html');
    exit;
}

echo "مرحباً " . htmlspecialchars($_SESSION['user_name']) . " في لوحة التحكم الخاصة بالمدرس.";

// هنا تضيف وظائف المدرس، رفع كورسات، تعديلها، متابعة الطلبة إلخ
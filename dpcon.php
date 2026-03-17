<?php
$host = 'localhost'; // عدل لو السيرفر عندك مختلف
$db   = 'masar_db';  // اسم قاعدة البيانات بتاعتك
$user = 'root';      // اسم المستخدم
$pass = '';          // كلمة السر بتاعتك
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";

$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    die("فشل الاتصال بقاعدة البيانات: " . $e->getMessage());
}
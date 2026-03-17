<?php
session_start();
require __DIR__ . '/dpcon.php';
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// استلام البيانات
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$grade = trim($_POST['grade'] ?? '');
$stream = trim($_POST['stream'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$role = 'student';

// تحقق من البيانات
if (!$name || !$email || !$password) {
    echo json_encode(['success' => false, 'message' => 'يرجى ملء الحقول الأساسية']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'البريد الإلكتروني غير صالح']);
    exit;
}
if (strlen($password) < 6) {
    echo json_encode(['success' => false, 'message' => 'كلمة المرور يجب أن تكون 6 أحرف على الأقل']);
    exit;
}

// تحقق من وجود البريد مسبقًا
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    echo json_encode(['success' => false, 'message' => 'هذا البريد مستخدم بالفعل']);
    exit;
}

// تشفير كلمة المرور
$hash = password_hash($password, PASSWORD_DEFAULT);

// معالجة رفع الصورة
$avatarPath = '';
if (!empty($_FILES['avatar']['tmp_name']) && $_FILES['avatar']['error'] === UPLOAD_ERR_OK) {
    $uploaddir = __DIR__ . '/uploads/';
    if (!is_dir($uploaddir)) mkdir($uploaddir, 0755, true);
    $ext = pathinfo($_FILES['avatar']['name'], PATHINFO_EXTENSION);
    $file = uniqid('avatar_') . '.' . $ext;
    move_uploaded_file($_FILES['avatar']['tmp_name'], $uploaddir . $file);
    $avatarPath = 'uploads/' . $file;
}

// إدخال المستخدم
$stmt = $pdo->prepare("INSERT INTO users (name,email,password,role,grade,stream,phone,avatar) VALUES (?,?,?,?,?,?,?,?)");
$stmt->execute([$name, $email, $hash, $role, $grade, $stream, $phone, $avatarPath]);
$userId = $pdo->lastInsertId();

// حماية الجلسة
session_regenerate_id(true);
$_SESSION['user_id'] = $userId;

// رجع بيانات المستخدم
echo json_encode([
    'success' => true,
    'profile' => [
        'id' => $userId,
        'name' => $name,
        'email' => $email,
        'role' => $role,
        'grade' => $grade,
        'stream' => $stream,
        'phone' => $phone,
        'avatar' => $avatarPath
    ]
]);
exit;
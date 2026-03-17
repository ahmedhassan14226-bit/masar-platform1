document.getElementById('login-form').addEventListener('submit', async function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // تحقق من بيانات الأدمن مباشرة
    if (email === 'radyahmed117@gmail.com' && password === 'rady') {
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', 'Admin');
        localStorage.setItem('studentProfile', JSON.stringify({
            name: 'Admin',
            email: email,
            avatar: ''
        }));
        alert('تم تسجيل دخول الأدمن بنجاح!');
        window.location.href = 'admindashboard.html';
        return;
    }

    if (!email || !password) {
        alert('يرجى ملء جميع الحقول');
        return;
    }

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    try {
        const response = await fetch('login.php', {
            method: 'POST',
            body: formData,
            credentials: 'include' // للحفاظ على الكوكيز وجلسة العمل
        });
        const data = await response.json();

        if (data.success) {
            // حفظ بيانات المستخدم في localStorage
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', data.name);
            localStorage.setItem('studentProfile', JSON.stringify({
                name: data.name,
                email: email,
                avatar: data.avatar
            }));

            alert('تم تسجيل الدخول بنجاح!');

            // تحويل حسب الدور
            if (data.role === 'admin') {
                window.location.href = 'admindashboard.html';
            } else {
                window.location.href = 'student-dashboard.html';
            }
        } else {
            alert(data.message);
        }
    } catch (error) {
        alert('تعذر الاتصال بالخادم. حاول لاحقاً.');
        console.error(error);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('error')) {
        const errorType = params.get('error');
        if (errorType === 'invalid_credentials') {
            const toastBody = document.getElementById('login-toast-body');
            toastBody.textContent = 'خطأ: البريد الإلكتروني أو كلمة المرور غير صحيحة.';
            const loginToast = new bootstrap.Toast(document.getElementById('login-toast'));
            loginToast.show();
        }
    }
});


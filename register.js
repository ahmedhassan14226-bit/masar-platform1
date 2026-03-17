document.getElementById('register-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    if (password !== confirmPassword) {
        alert('كلمتا المرور غير متطابقتين. يرجى المحاولة مرة أخرى.');
        return;
    }

    // تحقق من بيانات الأدمن مباشرة
    if (email === 'radyahmed117@gmail.com' && password === 'rady') {
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('studentProfile', JSON.stringify({
            name: name,
            email: email,
            avatar: ''
        }));
        alert('تم إنشاء حساب الأدمن بنجاح!');
        window.location.href = 'admindashboard.html';
        return;
    }

    // Simulate form submission
    alert(`تم إنشاء الحساب بنجاح!\nالاسم: ${name}\nالبريد الإلكتروني: ${email}`);

    // Save user profile for dropdown
    const grade = document.getElementById('grade').value;
    const stream = document.getElementById('stream').value;
    const phone = document.getElementById('phone').value;
    localStorage.setItem('studentProfile', JSON.stringify({ name, email, avatar: '', grade, stream, phone }));
    // Save user name in localStorage
    localStorage.setItem('userName', name);

    // Redirect to student dashboard and mark to open profile dropdown
    localStorage.setItem('openProfileDropdown', 'true');
    window.location.href = 'student-dashboard.html';
});

// Clear user data on window unload
window.addEventListener('beforeunload', () => {
    localStorage.removeItem('userName');
});

document.addEventListener('DOMContentLoaded', function () {
    // تفعيل الدارك مود تلقائياً إذا كان محفوظاً
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = document.getElementById('theme-toggle')?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }

    // بعد إنشاء الحساب، إظهار شريط الملف الشخصي بالصورة مباشرة
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', async function (event) {
            event.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            if (!name || !email || !password || !confirmPassword) {
                showRegisterToast('يرجى ملء جميع الحقول.', 'danger');
                return;
            }
            if (password !== confirmPassword) {
                showRegisterToast('كلمتا المرور غير متطابقتين.', 'danger');
                return;
            }
            if (password.length < 6) {
                showRegisterToast('كلمة المرور يجب أن تكون 6 أحرف على الأقل.', 'danger');
                return;
            }
            // تحقق من صحة البريد
            if (!/^\S+@\S+\.\S+$/.test(email)) {
                showRegisterToast('البريد الإلكتروني غير صالح.', 'danger');
                return;
            }
            showRegisterLoader(true);
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            // إضافة حقول الملف الشخصي الإضافية
            formData.append('grade', document.getElementById('grade').value);
            formData.append('stream', document.getElementById('stream').value);
            formData.append('phone', document.getElementById('phone').value);
            const avatarFile = document.getElementById('avatar').files[0];
            if (avatarFile) formData.append('avatar', avatarFile);
            try {
                const res = await fetch('register.php', {
                    method: 'POST',
                    body: formData,
                    credentials: 'include'
                });
                const data = await res.json();
                showRegisterLoader(false);
                if (data && data.success) {
                    localStorage.setItem('studentProfile', JSON.stringify(data.profile));
                    showRegisterToast('تم إنشاء الحساب بنجاح! سيتم تحويلك للوحة التحكم...', 'success');
                    // Set flag to auto-open profile dropdown on dashboard
                    localStorage.setItem('openProfileDropdown', 'true');
                    setTimeout(() => {
                        window.location.href = 'student_dashboard.php';
                    }, 1200);
                } else {
                    showRegisterToast(data.message || 'حدث خطأ أثناء إنشاء الحساب.', 'danger');
                }
            } catch (err) {
                showRegisterLoader(false);
                showRegisterToast('تعذر الاتصال بالخادم. حاول لاحقاً.', 'danger');
            }
        });
    }

    // avatar image preview
    const avatarInput = document.getElementById('avatar');
    const avatarPreview = document.getElementById('avatar-preview');
    if (avatarInput && avatarPreview) {
        avatarInput.addEventListener('change', function () {
            const file = this.files[0];
            if (file) {
                avatarPreview.src = URL.createObjectURL(file);
                avatarPreview.style.display = 'block';
            } else {
                avatarPreview.style.display = 'none';
            }
        });
    }
});

// دوال Toast و Loader بسيطة (يمكنك استبدالها بـ Bootstrap Toast إذا أردت)
function showRegisterToast(msg, type) {
    alert(msg); // استبدلها بـ Toast احترافي إذا أردت
}
function showRegisterLoader(show) {
    // يمكنك إضافة سبينر هنا إذا أردت
}

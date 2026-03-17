document.addEventListener('DOMContentLoaded', function () {
    // بيانات وهمية (يمكن ربطها بقاعدة بيانات حقيقية لاحقاً)
    let courses = [
        { name: "الرياضيات للثانوية العامة", teacher: "أ. محمد أحمد", lessons: 24, date: "2024-05-30" },
        { name: "الفيزياء للثانوية العامة", teacher: "د. سمير محمود", lessons: 18, date: "2024-05-28" },
        { name: "اللغة الإنجليزية للثانوية العامة", teacher: "أ. عمر خالد", lessons: 25, date: "2024-05-25" }
    ];
    let students = [
        { name: "أحمد محمد", email: "ahmed@email.com", grade: "ثالثة ثانوي", date: "2024-06-01" },
        { name: "سارة علي", email: "sara@email.com", grade: "ثانية ثانوي", date: "2024-05-28" },
        { name: "محمد حسن", email: "mohamed@email.com", grade: "أولى ثانوي", date: "2024-05-25" }
    ];
    let teachers = [
        { name: "أ. محمد أحمد", email: "m.ahmed@email.com", subject: "رياضيات" },
        { name: "د. سمير محمود", email: "samir@email.com", subject: "فيزياء" },
        { name: "أ. عمر خالد", email: "omar@email.com", subject: "إنجليزي" }
    ];

    // تحديث الوقت والتاريخ في الهيدر
    function updateAdminDatetime() {
        const now = new Date();
        document.getElementById('admin-datetime').textContent =
            now.toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) +
            ' - ' + now.toLocaleTimeString('ar-EG');
    }
    setInterval(updateAdminDatetime, 1000);
    updateAdminDatetime();

    // تحديث الإحصائيات السريعة بشكل ديناميكي من بيانات المستخدمين والكورسات والمدرسين
    function updateQuickStats() {
        // جلب بيانات الطلاب من قاعدة بيانات المستخدمين
        let users = JSON.parse(localStorage.getItem('usersDB') || '[]');
        // جلب بيانات الكورسات من localStorage أو من المتغير courses
        let coursesList = JSON.parse(localStorage.getItem('coursesDB') || '[]');
        if (!coursesList.length && typeof courses !== "undefined") coursesList = courses;
        // جلب بيانات المدرسين من localStorage أو من المتغير teachers
        let teachersList = JSON.parse(localStorage.getItem('teachersDB') || '[]');
        if (!teachersList.length && typeof teachers !== "undefined") teachersList = teachers;

        document.getElementById('quick-stats-students').textContent = users.length;
        document.getElementById('quick-stats-teachers').textContent = teachersList.length;
        document.getElementById('quick-stats-courses').textContent = coursesList.length;
        document.getElementById('quick-stats-visits').textContent = Math.floor(Math.random() * 200 + 100);
        document.getElementById('courses-count').textContent = coursesList.length;
        document.getElementById('students-count').textContent = users.length;
        document.getElementById('teachers-count').textContent = teachersList.length;
        document.getElementById('analytics-students').textContent = users.length;
        document.getElementById('analytics-teachers').textContent = teachersList.length;
        document.getElementById('analytics-courses').textContent = coursesList.length;
        document.getElementById('analytics-visits').textContent = Math.floor(Math.random() * 200 + 100);
    }
    updateQuickStats();

    // تحديث جداول الكورسات/الطلاب/المدرسين
    function renderCoursesTable() {
        const tbody = document.querySelector('#courses-table tbody');
        tbody.innerHTML = '';
        courses.forEach((c, i) => {
            tbody.innerHTML += `
              <tr>
                  <td>${c.name}</td>
                  <td>${c.teacher}</td>
                  <td><a href="${c.link || '#'}" target="_blank">رابط الكورس</a></td>
                  <td>${c.lessons || '-'}</td>
                  <td>${c.date}</td>
                  <td>${isAdmin ? `<button class='btn btn-danger btn-sm delete-course' data-idx='${i}'>حذف</button>` : ''}</td>
              </tr>
          `;
        });
    }
    function renderStudentsTable() {
        const tbody = document.querySelector('#students-table tbody');
        tbody.innerHTML = '';
        students.forEach((s, i) => {
            tbody.innerHTML += `
              <tr>
                  <td>${s.name}</td>
                  <td>${s.email}</td>
                  <td>${s.grade}</td>
                  <td>${s.date}</td>
                  <td><button class="btn btn-danger btn-sm delete-student" data-idx="${i}">حذف</button></td>
              </tr>
          `;
        });
    }
    function renderTeachersTable() {
        const tbody = document.querySelector('#teachers-table tbody');
        tbody.innerHTML = '';
        teachers.forEach((t, i) => {
            tbody.innerHTML += `
              <tr>
                  <td>${t.name}</td>
                  <td>${t.email}</td>
                  <td>${t.subject}</td>
                  <td><button class="btn btn-danger btn-sm delete-teacher" data-idx="${i}">حذف</button></td>
              </tr>
          `;
        });
    }
    renderCoursesTable();
    renderStudentsTable();
    renderTeachersTable();

    // حذف كورس/طالب/مدرس
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('delete-course')) {
            const idx = +e.target.dataset.idx;
            if (confirm('هل أنت متأكد من حذف الكورس؟')) {
                courses.splice(idx, 1);
                renderCoursesTable();
                updateQuickStats();
                showToast('تم حذف الكورس بنجاح');
            }
        }
        if (e.target.classList.contains('delete-student')) {
            const idx = +e.target.dataset.idx;
            if (confirm('هل أنت متأكد من حذف الطالب؟')) {
                students.splice(idx, 1);
                renderStudentsTable();
                updateQuickStats();
                showToast('تم حذف الطالب بنجاح');
            }
        }
        if (e.target.classList.contains('delete-teacher')) {
            const idx = +e.target.dataset.idx;
            if (confirm('هل أنت متأكد من حذف المدرس؟')) {
                teachers.splice(idx, 1);
                renderTeachersTable();
                updateQuickStats();
                showToast('تم حذف المدرس بنجاح');
            }
        }
    });

    // تحقق من أن المستخدم أدمن
    const adminEmail = 'radyahmed117@gmail.com';
    const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    const isAdmin = profile.email === adminEmail;

    // إخفاء زر إضافة كورس إذا لم يكن أدمن
    if (!isAdmin) {
        document.getElementById('showAddCourseBtn').style.display = 'none';
    }

    // تفعيل إضافة كورس جديد للأدمن فقط
    if (isAdmin) {
        document.getElementById('addCourseForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('courseName').value.trim();
            const teacher = document.getElementById('teacherName').value.trim();
            const link = document.getElementById('courseLink').value.trim();
            if (!name || !teacher || !link) {
                showToast('يرجى ملء جميع الحقول');
                return;
            }
            courses.unshift({ name, teacher, link, lessons: 0, date: new Date().toISOString().slice(0, 10) });
            renderCoursesTable();
            updateQuickStats();
            showToast('تم إضافة الكورس بنجاح');
            document.getElementById('addCourseForm').reset();
            bootstrap.Modal.getInstance(document.getElementById('addCourseModal')).hide();
        });
    }

    // إضافة طالب جديد
    document.getElementById('addStudentForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('studentName').value.trim();
        const email = document.getElementById('studentEmail').value.trim();
        const grade = document.getElementById('studentGrade').value.trim();
        students.unshift({
            name, email, grade,
            date: new Date().toISOString().slice(0, 10)
        });
        renderStudentsTable();
        updateQuickStats();
        showToast('تم إضافة الطالب بنجاح');
        document.getElementById('addStudentForm').reset();
        bootstrap.Modal.getInstance(document.getElementById('addStudentModal')).hide();
    });

    // إضافة مدرس جديد
    document.getElementById('addTeacherForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('teacherFullName').value.trim();
        const email = document.getElementById('teacherEmail').value.trim();
        const subject = document.getElementById('teacherSubject').value.trim();
        teachers.unshift({ name, email, subject });
        renderTeachersTable();
        updateQuickStats();
        showToast('تم إضافة المدرس بنجاح');
        document.getElementById('addTeacherForm').reset();
        bootstrap.Modal.getInstance(document.getElementById('addTeacherModal')).hide();
    });

    // بحث الكورسات/الطلاب/المدرسين
    document.getElementById('courseSearch').addEventListener('input', function () {
        const val = this.value.trim();
        const tbody = document.querySelector('#courses-table tbody');
        tbody.querySelectorAll('tr').forEach(tr => {
            tr.style.display = tr.children[0].textContent.includes(val) ? '' : 'none';
        });
    });
    document.getElementById('studentSearch').addEventListener('input', function () {
        const val = this.value.trim();
        const tbody = document.querySelector('#students-table tbody');
        tbody.querySelectorAll('tr').forEach(tr => {
            tr.style.display = tr.children[0].textContent.includes(val) ? '' : 'none';
        });
    });
    document.getElementById('teacherSearch').addEventListener('input', function () {
        const val = this.value.trim();
        const tbody = document.querySelector('#teachers-table tbody');
        tbody.querySelectorAll('tr').forEach(tr => {
            tr.style.display = tr.children[0].textContent.includes(val) ? '' : 'none';
        });
    });

    // إعدادات المنصة (تغيير اسم المنصة والبريد)
    document.getElementById('settingsForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('platformName').value.trim();
        const email = document.getElementById('platformEmail').value.trim();
        localStorage.setItem('platformName', name);
        localStorage.setItem('platformEmail', email);
        document.querySelectorAll('.navbar-brand').forEach(el => el.innerHTML = `<img src="${localStorage.getItem('platformLogo') || './img/logo.png'}" alt="Msar Logo">${name}`);
        showToast('تم حفظ إعدادات المنصة بنجاح');
    });

    // إعدادات المنصة: إضافة ميزات احترافية (تغيير الشعار، تفعيل/تعطيل التسجيل، تغيير ألوان رئيسية)
    document.addEventListener('DOMContentLoaded', function () {
        // تحميل الإعدادات من localStorage
        const name = localStorage.getItem('platformName');
        const email = localStorage.getItem('platformEmail');
        const logo = localStorage.getItem('platformLogo');
        const allowRegister = localStorage.getItem('platformAllowRegister');
        const mainColor = localStorage.getItem('platformMainColor');

        if (name) {
            document.getElementById('platformName').value = name;
            document.querySelectorAll('.navbar-brand').forEach(el => el.innerHTML = `<img src="${logo || './img/logo.png'}" alt="Msar Logo">${name}`);
        }
        if (email) document.getElementById('platformEmail').value = email;
        if (logo) {
            document.getElementById('platformLogoPreview').src = logo;
        }
        if (allowRegister !== null) {
            document.getElementById('platformAllowRegister').checked = allowRegister === 'true';
        }
        if (mainColor) {
            document.documentElement.style.setProperty('--bs-primary', mainColor);
            document.getElementById('platformMainColor').value = mainColor;
        }

        // تغيير الشعار مباشرة عند اختيار صورة جديدة
        document.getElementById('platformLogo').addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                localStorage.setItem('platformLogo', ev.target.result);
                document.getElementById('platformLogoPreview').src = ev.target.result;
                document.querySelectorAll('.navbar-brand img').forEach(img => img.src = ev.target.result);
            };
            reader.readAsDataURL(file);
        });

        // تغيير اللون الرئيسي مباشرة
        document.getElementById('platformMainColor').addEventListener('input', function (e) {
            const color = e.target.value;
            document.documentElement.style.setProperty('--bs-primary', color);
            localStorage.setItem('platformMainColor', color);
        });

        // تفعيل/تعطيل التسجيل
        document.getElementById('platformAllowRegister').addEventListener('change', function (e) {
            localStorage.setItem('platformAllowRegister', e.target.checked ? 'true' : 'false');
            showToast(e.target.checked ? 'تم تفعيل التسجيل للطلاب' : 'تم تعطيل التسجيل للطلاب');
        });
    });

    // ========== ميزة: تغيير لغة لوحة التحكم ==========
    document.addEventListener('DOMContentLoaded', function () {
        const langSelect = document.getElementById('platformLang');
        if (langSelect) {
            langSelect.value = localStorage.getItem('platformLang') || 'ar';
            langSelect.addEventListener('change', function () {
                localStorage.setItem('platformLang', langSelect.value);
                showToast('تم تغيير اللغة، أعد تحميل الصفحة للتطبيق.');
            });
        }
    });

    // ========== ميزة: تفعيل/تعطيل وضع الصيانة ==========
    document.addEventListener('DOMContentLoaded', function () {
        const maintenanceSwitch = document.getElementById('platformMaintenance');
        if (maintenanceSwitch) {
            maintenanceSwitch.checked = localStorage.getItem('platformMaintenance') === 'true';
            maintenanceSwitch.addEventListener('change', function () {
                localStorage.setItem('platformMaintenance', maintenanceSwitch.checked ? 'true' : 'false');
                showToast(maintenanceSwitch.checked ? 'تم تفعيل وضع الصيانة' : 'تم إيقاف وضع الصيانة');
            });
        }
    });

    // ========== ميزة: عرض سجل العمليات بشكل ديناميكي ==========
    function addLogEntry(msg) {
        const logsList = document.getElementById('logs-list');
        const now = new Date();
        const time = `[${now.toLocaleDateString()} ${now.toLocaleTimeString()}]`;
        const li = document.createElement('li');
        li.className = 'list-group-item';
        li.textContent = `${time} ${msg}`;
        if (logsList) logsList.prepend(li);
        // حفظ في localStorage
        let logs = JSON.parse(localStorage.getItem('adminLogs') || '[]');
        logs.unshift(`${time} ${msg}`);
        if (logs.length > 50) logs = logs.slice(0, 50);
        localStorage.setItem('adminLogs', JSON.stringify(logs));
    }
    document.addEventListener('DOMContentLoaded', function () {
        const logsList = document.getElementById('logs-list');
        let logs = JSON.parse(localStorage.getItem('adminLogs') || '[]');
        if (logsList && logs.length) {
            logsList.innerHTML = logs.map(l => `<li class="list-group-item">${l}</li>`).join('');
        }
    });

    // مثال: إضافة سجل عند إضافة كورس/طالب/مدرس جديد
    document.getElementById('addCourseForm')?.addEventListener('submit', function () {
        addLogEntry('تم إضافة كورس جديد');
    });
    document.getElementById('addStudentForm')?.addEventListener('submit', function () {
        addLogEntry('تم إضافة طالب جديد');
    });
    document.getElementById('addTeacherForm')?.addEventListener('submit', function () {
        addLogEntry('تم إضافة مدرس جديد');
    });

    // ========== ميزة: تصدير بيانات المنصة ==========
    document.addEventListener('DOMContentLoaded', function () {
        const exportBtn = document.getElementById('exportPlatformData');
        if (exportBtn) {
            exportBtn.addEventListener('click', function () {
                const data = {
                    users: JSON.parse(localStorage.getItem('usersDB') || '[]'),
                    courses: JSON.parse(localStorage.getItem('coursesDB') || '[]'),
                    teachers: JSON.parse(localStorage.getItem('teachersDB') || '[]'),
                    settings: {
                        name: localStorage.getItem('platformName'),
                        email: localStorage.getItem('platformEmail'),
                        logo: localStorage.getItem('platformLogo'),
                        allowRegister: localStorage.getItem('platformAllowRegister'),
                        mainColor: localStorage.getItem('platformMainColor'),
                        lang: localStorage.getItem('platformLang'),
                        maintenance: localStorage.getItem('platformMaintenance')
                    }
                };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'platform_data.json';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                showToast('تم تصدير بيانات المنصة');
            });
        }
    });

    // ========== ميزة: استيراد بيانات المنصة ==========
    document.addEventListener('DOMContentLoaded', function () {
        const importInput = document.getElementById('importPlatformData');
        if (importInput) {
            importInput.addEventListener('change', function (e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function (ev) {
                    try {
                        const data = JSON.parse(ev.target.result);
                        if (data.users) localStorage.setItem('usersDB', JSON.stringify(data.users));
                        if (data.courses) localStorage.setItem('coursesDB', JSON.stringify(data.courses));
                        if (data.teachers) localStorage.setItem('teachersDB', JSON.stringify(data.teachers));
                        if (data.settings) {
                            Object.entries(data.settings).forEach(([k, v]) => localStorage.setItem('platform' + k.charAt(0).toUpperCase() + k.slice(1), v));
                        }
                        showToast('تم استيراد بيانات المنصة بنجاح');
                        setTimeout(() => location.reload(), 1200);
                    } catch {
                        showToast('ملف غير صالح');
                    }
                };
                reader.readAsText(file);
            });
        }
    });

    // تفعيل الإعدادات الاحترافية (لغة المنصة، وضع الصيانة، تصدير/استيراد البيانات) عند تحميل الصفحة
    document.addEventListener('DOMContentLoaded', function () {
        // لغة المنصة
        const langSelect = document.getElementById('platformLang');
        if (langSelect) {
            langSelect.value = localStorage.getItem('platformLang') || 'ar';
            langSelect.addEventListener('change', function () {
                localStorage.setItem('platformLang', langSelect.value);
                showToast('تم تغيير اللغة، أعد تحميل الصفحة للتطبيق.');
            });
        }

        // وضع الصيانة
        const maintenanceSwitch = document.getElementById('platformMaintenance');
        if (maintenanceSwitch) {
            maintenanceSwitch.checked = localStorage.getItem('platformMaintenance') === 'true';
            maintenanceSwitch.addEventListener('change', function () {
                localStorage.setItem('platformMaintenance', maintenanceSwitch.checked ? 'true' : 'false');
                showToast(maintenanceSwitch.checked ? 'تم تفعيل وضع الصيانة' : 'تم إيقاف وضع الصيانة');
            });
        }

        // تصدير بيانات المنصة
        const exportBtn = document.getElementById('exportPlatformData');
        if (exportBtn) {
            exportBtn.addEventListener('click', function () {
                const data = {
                    users: JSON.parse(localStorage.getItem('usersDB') || '[]'),
                    courses: JSON.parse(localStorage.getItem('coursesDB') || '[]'),
                    teachers: JSON.parse(localStorage.getItem('teachersDB') || '[]'),
                    settings: {
                        name: localStorage.getItem('platformName'),
                        email: localStorage.getItem('platformEmail'),
                        logo: localStorage.getItem('platformLogo'),
                        allowRegister: localStorage.getItem('platformAllowRegister'),
                        mainColor: localStorage.getItem('platformMainColor'),
                        lang: localStorage.getItem('platformLang'),
                        maintenance: localStorage.getItem('platformMaintenance')
                    }
                };
                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = 'platform_data.json';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                showToast('تم تصدير بيانات المنصة');
            });
        }

        // استيراد بيانات المنصة
        const importInput = document.getElementById('importPlatformData');
        if (importInput) {
            importInput.addEventListener('change', function (e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function (ev) {
                    try {
                        const data = JSON.parse(ev.target.result);
                        if (data.users) localStorage.setItem('usersDB', JSON.stringify(data.users));
                        if (data.courses) localStorage.setItem('coursesDB', JSON.stringify(data.courses));
                        if (data.teachers) localStorage.setItem('teachersDB', JSON.stringify(data.teachers));
                        if (data.settings) {
                            Object.entries(data.settings).forEach(([k, v]) => localStorage.setItem('platform' + k.charAt(0).toUpperCase() + k.slice(1), v));
                        }
                        showToast('تم استيراد بيانات المنصة بنجاح');
                        setTimeout(() => location.reload(), 1200);
                    } catch {
                        showToast('ملف غير صالح');
                    }
                };
                reader.readAsText(file);
            });
        }
    });

    // تحميل إعدادات المنصة عند الدخول
    document.addEventListener('DOMContentLoaded', function () {
        const name = localStorage.getItem('platformName');
        const email = localStorage.getItem('platformEmail');
        if (name) {
            document.getElementById('platformName').value = name;
            document.querySelectorAll('.navbar-brand').forEach(el => el.innerHTML = `<img src="./img/logo.png" alt="Msar Logo">${name}`);
        }
        if (email) document.getElementById('platformEmail').value = email;
    });

    // إشعار توست احترافي
    function showToast(msg) {
        const toast = document.getElementById('dashboard-toast');
        toast.textContent = msg;
        toast.style.display = 'block';
        toast.className = 'alert alert-success position-fixed top-0 end-0 m-4 animate__animated animate__fadeInDown';
        setTimeout(() => {
            toast.classList.add('animate__fadeOutUp');
            setTimeout(() => {
                toast.style.display = 'none';
                toast.className = '';
            }, 800);
        }, 1800);
    }

});

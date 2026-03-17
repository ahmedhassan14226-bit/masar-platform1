document.addEventListener('DOMContentLoaded', function() {
    // عرض اسم المستخدم إذا كان مسجلاً
    const userName = localStorage.getItem('userName');
    if (userName) {
        document.getElementById('user-name').textContent = `مرحبًا، ${userName}`;
        document.getElementById('user-name-container').style.display = 'block';
        document.getElementById('login-btn').style.display = 'none';
        document.getElementById('register-btn').style.display = 'none';
    }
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
    // تفعيل البحث الفوري
    const searchInput = document.getElementById('header-search-input');
    const searchResults = document.getElementById('header-search-results');
    const searchForm = document.getElementById('header-search-form');
    searchInput.addEventListener('input', function() {
        const val = this.value.trim();
        if (!val) {
            searchResults.style.display = 'none';
            searchResults.innerHTML = '';
            return;
        }
        const results = searchData.filter(item => item.name.includes(val));
        if (results.length === 0) {
            searchResults.innerHTML = '<div class="list-group-item text-center text-muted">لا يوجد نتائج</div>';
        } else {
            searchResults.innerHTML = results.map(item =>
                `<a href="${item.url}" class="list-group-item list-group-item-action">
                    <span class="badge bg-${item.type === 'course' ? 'primary' : 'success'} me-2">${item.type === 'course' ? 'كورس' : 'مدرس'}</span>
                    ${item.name}
                </a>`
            ).join('');
        }
        searchResults.style.display = 'block';
    });
    searchInput.addEventListener('blur', function() {
        setTimeout(()=>{ searchResults.style.display = 'none'; }, 200);
    });
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const val = searchInput.value.trim();
        if (!val) return;
        const result = searchData.find(item => item.name.includes(val));
        if (result) {
            window.location.href = result.url;
        } else {
            searchResults.innerHTML = '<div class="list-group-item text-center text-danger">لا يوجد نتائج مطابقة</div>';
            searchResults.style.display = 'block';
        }
    });
});

// تحسين تجربة المستخدم: إظهار رسالة عند تسجيل الخروج
window.addEventListener('beforeunload', () => {
    if (localStorage.getItem('userName')) {
        alert('تم تسجيل الخروج بنجاح. نراك قريبًا!');
    }
    localStorage.removeItem('userName');
});

// بيانات بحث تجريبية (يمكنك ربطها بقاعدة بيانات لاحقاً)
const searchData = [
  // كورسات
  {type: 'course', name: 'الرياضيات للثانوية العامة', url: 'course-details.html?id=1'},
  {type: 'course', name: 'الفيزياء للثانوية العامة', url: 'course-details.html?id=2'},
  {type: 'course', name: 'اللغة العربية للثانوية العامة', url: 'course-details.html?id=3'},
  {type: 'course', name: 'الكيمياء للثانوية العامة', url: 'course-details.html?id=4'},
  {type: 'course', name: 'الأحياء للثانوية العامة', url: 'course-details.html?id=5'},
  {type: 'course', name: 'اللغة الإنجليزية للثانوية العامة', url: 'course-details.html?id=6'},
  {type: 'course', name: 'التاريخ للثانوية العامة', url: 'course-details.html?id=7'},
  {type: 'course', name: 'الجغرافيا للثانوية العامة', url: 'course-details.html?id=8'},
  // مدرسين
  {type: 'teacher', name: 'أ. محمد صلاح', url: 'teacher-details.html?id=1'},
  {type: 'teacher', name: 'أ. انجلشاوي', url: 'teacher-details.html?id=5'},
  {type: 'teacher', name: 'أ. فرنشاوي', url: 'teacher-details.html?id=2'},
  {type: 'teacher', name: 'د. خالد صقر', url: 'teacher-details.html?id=3'},
  {type: 'teacher', name: 'د. محمود مجدي', url: 'teacher-details.html?id=4'},
  {type: 'teacher', name: 'أ. محمد أيمن', url: 'teacher-details.html?id=7'},
  {type: 'teacher', name: 'أ. يلا نفهم', url: 'teacher-details.html?id=6'},
  {type: 'teacher', name: 'أ. تاريخ وجغرافيا', url: 'teacher-details.html?id=8'},
  // ...يمكنك إضافة المزيد هنا...
];

    document.addEventListener('DOMContentLoaded', function () {
        const headerAvatar = document.getElementById('header-avatar');
        const headerAvatarDropdown = document.getElementById('header-avatar-dropdown');
        const headerAvatarName = document.getElementById('header-avatar-name');
        const headerAvatarEmail = document.getElementById('header-avatar-email');
        const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
        if (headerAvatar) headerAvatar.src = studentProfile.avatar || './img/user.png';
        if (headerAvatarDropdown) headerAvatarDropdown.src = studentProfile.avatar || './img/user.png';
        if (headerAvatarName) headerAvatarName.textContent = studentProfile.name || 'اسم الطالب';
        if (headerAvatarEmail) headerAvatarEmail.textContent = studentProfile.email || 'student@email.com';

        function updateHeaderTasksBadge() {
            const tasks = JSON.parse(localStorage.getItem('studentTasks') || '[]');
            const undone = tasks.filter(t=>!t.done).length;
            const badge = document.getElementById('header-tasks-badge');
            if (badge) {
                badge.textContent = undone;
                badge.style.display = undone > 0 ? 'inline-block' : 'none';
            }
            const badge2 = document.getElementById('tasks-badge');
            if (badge2) {
                badge2.textContent = undone;
                badge2.style.display = undone > 0 ? 'inline-block' : 'none';
            }
        }
        updateHeaderTasksBadge();

        document.getElementById('header-tasks-link')?.addEventListener('click', function(e) {
            e.preventDefault();
            if (window.innerWidth < 768) {
                document.getElementById('tasksMenu')?.click();
            } else {
                if (window.location.pathname.endsWith('dachboard.html')) {
                    document.getElementById('activity-tab')?.click();
                    window.scrollTo({top: 0, behavior: 'smooth'});
                } else {
                    window.location.href = 'dachboard.html#activity';
                }
            }
        });

        document.getElementById('header-courses-link')?.addEventListener('click', function(e) {
            e.preventDefault();
            if (window.location.pathname.endsWith('dachboard.html')) {
                document.getElementById('courses-tab')?.click();
                window.scrollTo({top: 0, behavior: 'smooth'});
            } else {
                window.location.href = 'dachboard.html#courses';
            }
        });
        document.getElementById('header-settings-link')?.addEventListener('click', function(e) {
            e.preventDefault();
            if (window.location.pathname.endsWith('dachboard.html')) {
                document.getElementById('settings-tab')?.click();
                window.scrollTo({top: 0, behavior: 'smooth'});
            } else {
                window.location.href = 'dachboard.html#settings';
            }
        });
        document.getElementById('header-logout-link')?.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('هل تريد تسجيل الخروج؟')) {
                localStorage.removeItem('userName');
                localStorage.removeItem('userEmail');
                localStorage.removeItem('userGrade');
                localStorage.removeItem('studentProfile');
                localStorage.removeItem('studentAvatar');
                window.location.href = 'login.html';
            }
        });

        let tasks = JSON.parse(localStorage.getItem('studentTasks') || '[]');
        const tasksList = document.getElementById('tasks-list');
        const tasksBadge = document.getElementById('tasks-badge');
        function renderTasks() {
            if (!tasksList) return;
            if (tasks.length === 0) {
                tasksList.innerHTML = '<div class="text-center text-muted py-2">لا يوجد مهام حالياً</div>';
                tasksBadge.style.display = 'none';
            } else {
                tasksList.innerHTML = tasks.map((task, i) =>
                    `<div class="d-flex align-items-center justify-content-between px-2 py-1 border-bottom">
                        <span class="${task.done ? 'text-decoration-line-through text-muted' : ''}" style="flex:1">${task.text}</span>
                        <button class="btn btn-sm btn-outline-success me-1 mark-task-btn" data-idx="${i}" title="تم"><i class="fas fa-check"></i></button>
                        <button class="btn btn-sm btn-outline-danger delete-task-btn" data-idx="${i}" title="حذف"><i class="fas fa-trash"></i></button>
                    </div>`
                ).join('');
                const undone = tasks.filter(t=>!t.done).length;
                tasksBadge.textContent = undone;
                tasksBadge.style.display = undone > 0 ? 'inline-block' : 'none';
            }
            updateHeaderTasksBadge();
        }
        renderTasks();

        document.getElementById('add-task-btn')?.addEventListener('click', function() {
            const txt = prompt('اكتب المهمة الجديدة:');
            if (txt && txt.trim()) {
                tasks.push({text: txt.trim(), done: false});
                localStorage.setItem('studentTasks', JSON.stringify(tasks));
                renderTasks();
            }
        });
        tasksList?.addEventListener('click', function(e) {
            if (e.target.closest('.mark-task-btn')) {
                const idx = +e.target.closest('.mark-task-btn').dataset.idx;
                tasks[idx].done = !tasks[idx].done;
                localStorage.setItem('studentTasks', JSON.stringify(tasks));
                renderTasks();
            }
            if (e.target.closest('.delete-task-btn')) {
                const idx = +e.target.closest('.delete-task-btn').dataset.idx;
                tasks.splice(idx, 1);
                localStorage.setItem('studentTasks', JSON.stringify(tasks));
                renderTasks();
            }
        });

        // إظهار شريط ملف الشخصي في الهيدر عند تسجيل الدخول
        function renderProfileBar() {
            const userName = localStorage.getItem('userName');
            const userEmail = localStorage.getItem('userEmail');
            const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
            const headerAuthArea = document.getElementById('header-auth-area');
            if (userName && headerAuthArea) {
                headerAuthArea.innerHTML = `
                    <div class="dropdown">
                      <a class="d-flex align-items-center gap-2 nav-link dropdown-toggle" href="#" id="profileMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="${studentProfile.avatar || './img/user.png'}" alt="صورة مصغرة" class="rounded-circle border border-2 border-primary shadow" width="36" height="36" style="object-fit:cover;">
                        <span class="fw-bold text-primary">${userName}</span>
                      </a>
                      <ul class="dropdown-menu dropdown-menu-end shadow" aria-labelledby="profileMenu" style="min-width:220px;">
                        <li>
                          <div class="dropdown-item text-center py-3">
                            <img src="${studentProfile.avatar || './img/user.png'}" alt="صورة حسابي" class="rounded-circle border border-2 border-primary shadow mb-2" width="60" height="60" style="object-fit:cover;">
                            <div class="fw-bold">${userName}</div>
                            <div class="small text-muted">${userEmail || 'student@email.com'}</div>
                          </div>
                        </li>
                        <li><hr class="dropdown-divider"></li>
                        <li>
                          <a class="dropdown-item d-flex align-items-center gap-2" href="dachboard.html">
                            <i class="fas fa-id-badge text-primary"></i> عرض الملف الشخصي
                          </a>
                        </li>
                        <li>
                          <a class="dropdown-item d-flex align-items-center gap-2" href="#" id="header-courses-link">
                            <i class="fas fa-book text-primary"></i> كورساتي
                          </a>
                        </li>
                        <li>
                          <a class="dropdown-item d-flex align-items-center gap-2" href="#" id="header-settings-link">
                            <i class="fas fa-cog text-primary"></i> الإعدادات
                          </a>
                        </li>
                        <li>
                          <a class="dropdown-item d-flex align-items-center gap-2" href="#" id="header-tasks-link">
                            <i class="fas fa-tasks text-primary"></i> مهامي
                            <span class="badge bg-danger ms-auto" id="header-tasks-badge" style="font-size:0.8em;display:none;">0</span>
                          </a>
                        </li>
                        <li><hr class="dropdown-divider"></li>
                        <li>
                          <a class="dropdown-item d-flex align-items-center gap-2 text-danger" href="#" id="header-logout-link">
                            <i class="fas fa-sign-out-alt"></i> تسجيل الخروج
                          </a>
                        </li>
                      </ul>
                    </div>
                `;
            }
        }
        renderProfileBar();
    });
  

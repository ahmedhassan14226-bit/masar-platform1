// student-dashboard.js - تفعيل التفاعل للداشبورد التجريبي

// حماية صفحات الداشبورد (طالب أو مدير)
function protectDashboard(requiredType) {
  fetch('backend/student_profile.php?action=getProfile', { credentials: 'include' })
    .then(res => res.json())
    .then(data => {
      if (!data.success && requiredType === 'student') {
        window.location.href = 'login.html';
      }
    });
  // للمدير: يمكن استدعاء backend/admin_profile.php?action=getAdminProfile
}

document.addEventListener('DOMContentLoaded', function() {
  protectDashboard('student');

  // تبديل القائمة الجانبية
  const navLinks = document.querySelectorAll('.sidebar-nav a');
  const pages = document.querySelectorAll('.dashboard-page');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      const target = this.getAttribute('href').replace('#', '');
      pages.forEach(page => {
        if (page.id === target) page.style.display = 'block';
        else page.style.display = 'none';
      });
    });
  });

  // شريط جانبي تفاعلي
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebar-toggle');
  sidebarToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    sidebar.classList.toggle('collapsed');
    // للموبايل
    if (window.innerWidth <= 900) {
      sidebar.classList.toggle('open');
    }
  });
  // إغلاق الشريط الجانبي عند الضغط خارج الشريط في الموبايل
  window.addEventListener('click', function(e) {
    if (window.innerWidth <= 900 && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && e.target !== sidebarToggle) {
        sidebar.classList.remove('open');
      }
    }
  });

  // إشعارات
  const notifBtn = document.getElementById('notifBtn');
  const notifDropdown = document.getElementById('notifDropdown');
  notifBtn.addEventListener('click', function(e) {
    notifDropdown.style.display = notifDropdown.style.display === 'block' ? 'none' : 'block';
    e.stopPropagation();
  });
  document.addEventListener('click', function() {
    notifDropdown.style.display = 'none';
  });
  notifDropdown.addEventListener('click', function(e) { e.stopPropagation(); });

  // بحث تجريبي
  const searchInput = document.querySelector('.search-input');
  searchInput.addEventListener('input', function() {
    // يمكن إضافة منطق بحث حقيقي هنا
    this.style.borderColor = this.value ? '#00bcd4' : '#e0e7ef';
  });

  // بيانات تجريبية ديناميكية
  const courses = [
    { title: 'رياضيات متقدمة', teacher: 'أ. خالد', progress: 90 },
    { title: 'فيزياء حديثة', teacher: 'د. منى', progress: 60 },
    { title: 'كيمياء عضوية', teacher: 'أ. سامي', progress: 40 }
  ];
  const certificates = [
    { title: 'رياضيات متقدمة', year: 2025 },
    { title: 'كيمياء عضوية', year: 2025 }
  ];
  const tasks = [
    { task: 'حل واجب رياضيات', subject: 'رياضيات', date: '2025-05-20', status: 'pending' },
    { task: 'اختبار فيزياء', subject: 'فيزياء', date: '2025-05-22', status: 'upcoming' },
    { task: 'تسليم مشروع كيمياء', subject: 'كيمياء', date: '2025-05-25', status: 'done' }
  ];
  const dailyTasks = [
    { time: '8:00 ص', task: 'مراجعة رياضيات', subject: 'رياضيات', status: 'done' },
    { time: '10:00 ص', task: 'حل مسائل فيزياء', subject: 'فيزياء', status: 'pending' },
    { time: '12:00 م', task: 'قراءة كيمياء', subject: 'كيمياء', status: 'upcoming' }
  ];
  const messages = [
    { from: 'د. منى', text: 'تم تحديد موعد اختبار الفيزياء', new: true },
    { from: 'أ. خالد', text: 'راجع واجب الرياضيات', new: false },
    { from: 'دعم المنصة', text: 'تم منحك شهادة جديدة', new: true }
  ];

  // كود توليد قائمة الملف الشخصي الاحترافية في جميع الهيدرات
  function renderProfileDropdown() {
    const headerAuthArea = document.getElementById('header-auth-area');
    if (!headerAuthArea) return;
    // لا تكرر إذا كانت موجودة
    if (document.getElementById('profile-dropdown-container')) return;
    headerAuthArea.innerHTML = `
      <div class="dropdown" id="profile-dropdown-container" style="display: inline-block;">
        <button class="btn btn-profile-dropdown d-flex align-items-center gap-2 dropdown-toggle" type="button" id="profileDropdown" data-bs-toggle="dropdown" aria-expanded="false" style="position:relative;">
          <img src="./img/user.png" alt="Avatar" id="header-profile-avatar" class="rounded-circle border border-2 border-primary shadow-sm" width="38" height="38" style="object-fit:cover;transition:box-shadow .2s;">
          <span id="header-profile-name" class="fw-bold text-primary profile-name-animated" style="font-size:1.08em;opacity:0;max-width:0;overflow:hidden;white-space:nowrap;transition:all .35s cubic-bezier(.4,2,.6,1);">اسم الطالب</span>
          <span class="menu-bar ms-2" id="header-menu-bar" style="display:inline-block;width:28px;height:28px;cursor:pointer;position:relative;">
            <span style="display:block;width:22px;height:3px;background:#2563eb;border-radius:2px;margin:5px 0 0 3px;transition:.2s;"></span>
            <span style="display:block;width:18px;height:3px;background:#2563eb;border-radius:2px;margin:5px 0 0 7px;transition:.2s;"></span>
            <span style="display:block;width:14px;height:3px;background:#2563eb;border-radius:2px;margin:5px 0 0 11px;transition:.2s;"></span>
          </span>
        </button>
        <ul class="dropdown-menu dropdown-menu-profile text-end animate__animated animate__fadeIn" aria-labelledby="profileDropdown" style="min-width:220px;">
          <li class="text-center py-2">
            <img src="./img/user.png" id="dropdown-profile-avatar" class="rounded-circle border border-2 border-primary shadow mb-1" width="54" height="54" style="object-fit:cover;">
            <div class="fw-bold mt-1" id="dropdown-profile-name">اسم الطالب</div>
            <div class="small text-muted" id="dropdown-profile-email">email@email.com</div>
          </li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item" href="#overview" onclick="showDashboardSection('overview')"><i class="fas fa-home me-2 text-primary"></i> لوحة التحكم</a></li>
          <li><a class="dropdown-item" href="#courses" onclick="showDashboardSection('courses')"><i class="fas fa-book me-2 text-success"></i> كورساتي</a></li>
          <li><a class="dropdown-item" href="#tasks" onclick="showDashboardSection('tasks')"><i class="fas fa-tasks me-2 text-warning"></i> اختباراتي</a></li>
          <li><a class="dropdown-item" href="#settings" onclick="showDashboardSection('settings')"><i class="fas fa-cog me-2 text-secondary"></i> الإعدادات</a></li>
          <li><a class="dropdown-item" href="#" id="change-avatar-menu"><i class="fas fa-camera me-2 text-info"></i> تغيير الصورة</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item text-danger" href="#" id="header-logout-btn"><i class="fas fa-sign-out-alt me-2"></i> تسجيل الخروج</a></li>
        </ul>
      </div>
      <input type="file" id="header-avatar-input" accept="image/*" class="d-none">
      <style>
        .btn-profile-dropdown {
          background: #fff;
          border-radius: 2em;
          border: 1.5px solid #e3f0ff;
          box-shadow: 0 2px 8px #2563eb11;
          padding: 0.2em 1em 0.2em 0.7em;
          transition: box-shadow .2s, border .2s;
        }
        .btn-profile-dropdown:hover, .btn-profile-dropdown:focus {
          box-shadow: 0 4px 16px #2563eb22;
          border: 1.5px solid #2563eb;
        }
        .btn-profile-dropdown:hover .profile-name-animated, .btn-profile-dropdown:focus .profile-name-animated {
          opacity:1;max-width:200px;padding-right:8px;
        }
        .profile-name-animated {
          opacity:0;max-width:0;overflow:hidden;white-space:nowrap;transition:all .35s cubic-bezier(.4,2,.6,1);
        }
        .btn-profile-dropdown:focus .profile-name-animated {
          opacity:1;max-width:200px;padding-right:8px;
        }
        .menu-bar span {display:block;}
        .dropdown-menu-profile {
          border-radius: 1.2em;
          box-shadow: 0 4px 24px #2563eb22;
          border: 1.5px solid #e3f0ff;
          padding-top: 0.5em;
          padding-bottom: 0.5em;
        }
        .dropdown-menu-profile .dropdown-item {
          border-radius: 0.7em;
          font-size: 1.04em;
          transition: background .15s;
        }
        .dropdown-menu-profile .dropdown-item:hover {
          background: #e3f0ff;
          color: #1746a2;
        }
      </style>
    `;
  }

  document.addEventListener('DOMContentLoaded', function() {
    renderProfileDropdown();
    // كود إظهار الاسم عند الإشارة
    const profileDropdown = document.getElementById('profileDropdown');
    const profileName = document.getElementById('header-profile-name');
    const menuBar = document.getElementById('header-menu-bar');
    if (profileDropdown && profileName && menuBar) {
      [profileDropdown, menuBar].forEach(el => {
        el.addEventListener('mouseenter', function() {
          profileName.style.opacity = '1';
          profileName.style.maxWidth = '200px';
          profileName.style.paddingRight = '8px';
        });
        el.addEventListener('mouseleave', function() {
          profileName.style.opacity = '0';
          profileName.style.maxWidth = '0';
          profileName.style.paddingRight = '0';
        });
      });
    }
  });

  // تحديث نظرة عامة تلقائياً عند أي تغيير في الكورسات أو المهام أو الشهادات
  function updateOverview() {
    // عدد الكورسات
    document.querySelectorAll('.overview-value')[0].textContent = courses.length;
    // نسبة التقدم (متوسط)
    const avg = courses.length ? Math.round(courses.reduce((a, c) => a + c.progress, 0) / courses.length) : 0;
    document.querySelectorAll('.overview-value')[1].textContent = avg + '%';
    // إشعارات جديدة (عدد الرسائل الجديدة + عدد الشهادات الجديدة)
    const notifCount = messages.filter(m => m.new).length + (certificates.length > 2 ? certificates.length - 2 : 0);
    document.querySelectorAll('.overview-value')[2].textContent = notifCount;
  }

  // تحديث جدول المهام في نظرة عامة
  function updateOverviewTasks() {
    const tbody = document.querySelector('#overview .tasks-table tbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    tasks.forEach(t => {
      tbody.innerHTML += `<tr><td>${t.task}</td><td>${t.date}</td><td><span class="status ${t.status}">${t.status === 'pending' ? 'قيد التنفيذ' : t.status === 'upcoming' ? 'قادم' : 'تم'}</span></td></tr>`;
    });
  }

  // تحديث الكورسات في نظرة عامة
  function updateOverviewCourses() {
    const list = document.querySelector('#overview .courses-list');
    if (!list) return;
    list.innerHTML = '';
    courses.forEach(c => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-title">${c.title}</div>
        <div class="course-teacher">${c.teacher}</div>
        <div class="progress-bar"><div class="progress" style="width: ${c.progress}%"></div></div>
        <div class="progress-label">${c.progress}%</div>
      `;
      list.appendChild(card);
    });
  }

  // تحديث الشهادات في نظرة عامة
  function updateOverviewCertificates() {
    const list = document.querySelector('#overview .certificates-list');
    if (!list) return;
    list.innerHTML = '';
    certificates.forEach(c => {
      const card = document.createElement('div');
      card.className = 'certificate-card';
      card.innerHTML = `<i class="fas fa-certificate"></i><div>${c.title}</div>`;
      list.appendChild(card);
    });
  }

  // تحديث كل نظرة عامة
  function updateAllOverview() {
    updateOverview();
    updateOverviewTasks();
    updateOverviewCourses();
    updateOverviewCertificates();
  }

  // تحديث بيانات الطالب في الشريط الجانبي ونظرة عامة بعد حفظ الإعدادات
  function updateProfileEverywhere(profile) {
    // الشريط الجانبي
    const sidebarName = document.querySelector('.sidebar-name');
    if (sidebarName) {
      sidebarName.textContent = profile.name || 'الاسم';
      sidebarName.classList.add('animate__animated', 'animate__pulse');
      setTimeout(()=>sidebarName.classList.remove('animate__animated', 'animate__pulse'), 900);
    }
    const sidebarAvatar = document.querySelector('.sidebar-avatar');
    if (sidebarAvatar && profile.avatar) {
      sidebarAvatar.src = profile.avatar;
      sidebarAvatar.alt = profile.name || 'صورة الطالب';
      sidebarAvatar.classList.add('animate__animated', 'animate__pulse');
      setTimeout(()=>sidebarAvatar.classList.remove('animate__animated', 'animate__pulse'), 900);
    }
    // تحديث الشريط الجانبي الحديث (sidebar-profile-name)
    const sidebarProfileName = document.getElementById('sidebar-profile-name');
    if (sidebarProfileName) sidebarProfileName.textContent = profile.name || 'اسم الطالب';
    const sidebarProfilePic = document.getElementById('sidebar-profile-pic');
    if (sidebarProfilePic && profile.avatar) {
      sidebarProfilePic.src = profile.avatar;
      sidebarProfilePic.alt = profile.name || 'صورة الطالب';
    }
    // نظرة عامة
    const overviewName = document.getElementById('overview-student-name');
    if (overviewName) {
      overviewName.textContent = profile.name || 'اسم الطالب';
      overviewName.classList.add('animate__animated', 'animate__pulse');
      setTimeout(()=>overviewName.classList.remove('animate__animated', 'animate__pulse'), 900);
    }
    const overviewAvatar = document.querySelector('.overview-avatar');
    if (overviewAvatar && profile.avatar) {
      overviewAvatar.src = profile.avatar;
      overviewAvatar.alt = profile.name || 'صورة الطالب';
      overviewAvatar.classList.add('animate__animated', 'animate__pulse');
      setTimeout(()=>overviewAvatar.classList.remove('animate__animated', 'animate__pulse'), 900);
    }
    // صورة الشريط العلوي
    document.querySelectorAll('.topbar-avatar').forEach(img => {
      if (profile.avatar) {
        img.src = profile.avatar;
      }
      img.alt = profile.name || 'صورة الطالب';
      img.classList.add('animate__animated', 'animate__pulse');
      setTimeout(()=>img.classList.remove('animate__animated', 'animate__pulse'), 900);
    });
  }

  // تحديث بيانات الطالب في كل مكان عند تغيير الاسم أو الصورة من الإعدادات
  window.addEventListener('DOMContentLoaded', function() {
    const settingsForm = document.getElementById('settings-form');
    const avatarInput = document.getElementById('settings-avatar-input');

    // تحديث فوري عند تغيير الصورة
    if (avatarInput) {
      avatarInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = function(ev) {
            const avatarUrl = ev.target.result;
            document.getElementById('settings-avatar-preview').src = avatarUrl;
            // تحديث صورة الشريط الجانبي
            document.querySelectorAll('.sidebar-avatar, .topbar-avatar, #overview-student-avatar').forEach(img => {
              img.src = avatarUrl;
            });
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // تحديث فوري عند تغيير الاسم
    if (settingsForm) {
      settingsForm.addEventListener('input', function(e) {
        if (e.target && e.target.id === 'settings-name') {
          const newName = e.target.value;
          document.querySelectorAll('.sidebar-name, #overview-student-name, #messages-student-name').forEach(el => {
            if (el) el.textContent = newName || 'اسم الطالب';
          });
        }
      });
    }

    // بعد الحفظ، تأكيد التحديث في كل مكان
    if (settingsForm) {
      settingsForm.addEventListener('submit', function(e) {
        setTimeout(() => {
          const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
          // تحديث الاسم
          document.querySelectorAll('.sidebar-name, #overview-student-name, #messages-student-name').forEach(el => {
            if (el) el.textContent = profile.name || 'اسم الطالب';
          });
          // تحديث الصورة
          if (profile.avatar) {
            document.querySelectorAll('.sidebar-avatar, .topbar-avatar, #overview-student-avatar').forEach(img => {
              img.src = profile.avatar;
            });
          }
        }, 300);
      });
    }
  });

  // تحديث بيانات نظرة عامة بشكل احترافي
  function updateOverviewSection() {
    // بيانات الطالب
    const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    document.getElementById('overview-student-name').textContent = profile.name || 'اسم الطالب';
    document.getElementById('overview-student-email').textContent = profile.email || '';
    if (profile.avatar) {
      document.getElementById('overview-student-avatar').src = profile.avatar;
    } else {
      document.getElementById('overview-student-avatar').src = './img/user.png';
    }
    // الكورسات
    const courses = JSON.parse(localStorage.getItem('studentCourses') || '[]');
    document.getElementById('overview-courses-count').textContent = courses.length;
    const latestCourses = courses.slice(-3).reverse();
    const coursesMiniList = document.getElementById('overview-courses-mini-list');
    coursesMiniList.innerHTML = latestCourses.length ? latestCourses.map(c =>
      `<div class="border rounded p-1 d-flex justify-content-between align-items-center bg-light mb-1">
        <span class="text-truncate"><i class="fas fa-book text-primary me-2"></i>${c.title}</span>
        <span class="badge bg-primary">${c.progress || 0}%</span>
      </div>`).join('') : '<div class="text-muted">لا يوجد كورسات حديثة</div>';
    // الواجبات
    const tasks = JSON.parse(localStorage.getItem('studentTasks') || '[]');
    document.getElementById('overview-tasks-count').textContent = tasks.length;
    const latestTasks = tasks.slice(-3).reverse();
    const tasksMiniList = document.getElementById('overview-tasks-mini-list');
    tasksMiniList.innerHTML = latestTasks.length ? latestTasks.map(t =>
      `<div class="border rounded p-1 d-flex justify-content-between align-items-center bg-light mb-1">
        <span class="text-truncate"><i class="fas fa-tasks text-success me-2"></i>${t.task}</span>
        <span class="badge ${t.status==='done' ? 'bg-success' : 'bg-warning'}">${t.status==='done' ? 'تم' : t.status==='pending' ? 'قيد التنفيذ' : 'قادم'}</span>
      </div>`).join('') : '<div class="text-muted">لا يوجد مهام حديثة</div>';
    // نسبة إنجاز الواجبات
    const doneCount = tasks.filter(t => t.status === 'done').length;
    const percent = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
    const progressBar = document.getElementById('tasks-progress-bar');
    if (progressBar) progressBar.style.width = percent + '%';
    // الشهادات
    const certificates = JSON.parse(localStorage.getItem('studentCertificates') || '[]');
    document.getElementById('overview-certificates-count').textContent = certificates.length;
    const latestCertificates = certificates.slice(-3).reverse();
    const certificatesMiniList = document.getElementById('overview-certificates-mini-list');
    certificatesMiniList.innerHTML = latestCertificates.length ? latestCertificates.map(c =>
      `<div class="border rounded p-1 d-flex justify-content-between align-items-center bg-light mb-1">
        <span class="text-truncate"><i class="fas fa-certificate text-warning me-2"></i>${c.title}</span>
        <span class="badge bg-warning text-dark">${c.year || ''}</span>
      </div>`).join('') : '<div class="text-muted">لا يوجد شهادات حديثة</div>';
    // الإشعارات
    renderNotifications();
  }

  // جعل الإشعارات ديناميكية بالكامل من localStorage
  function renderNotifications() {
    const notifUl = document.getElementById('overview-latest-notifications');
    let notifications = [];
    try { notifications = JSON.parse(localStorage.getItem('studentNotifications')) || []; } catch { notifications = []; }
    const latestNotifications = notifications.slice(-4).reverse();
    notifUl.innerHTML = latestNotifications.length ? latestNotifications.map(n =>
      `<li class="list-group-item d-flex align-items-center gap-2">
        <i class="fas fa-bell text-info"></i>
        <span class="text-truncate">${n.text}</span>
        <span class="ms-auto small text-muted">${n.date || ''}</span>
      </li>`).join('') : '<li class="list-group-item text-muted">لا يوجد إشعارات جديدة</li>';
  }
  window.addEventListener('DOMContentLoaded', renderNotifications);
  window.addEventListener('storage', renderNotifications);

  // تحديث نظرة عامة عند تحميل الصفحة وأي تغيير في البيانات
  window.addEventListener('DOMContentLoaded', updateOverviewSection);
  window.addEventListener('storage', updateOverviewSection);

  // تحديث كل شيء بعد أي إضافة/حذف
  function updateAll() {
    renderCourses();
    renderCertificates();
    renderTasks();
    renderDailyTasks();
    renderMessages();
    updateAllOverview();
  }

  function renderCourses() {
    const list = document.getElementById('courses-list');
    list.innerHTML = '';
    courses.forEach((c, i) => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-title">${c.title}</div>
        <div class="course-teacher">${c.teacher}</div>
        <div class="progress-bar"><div class="progress" style="width: ${c.progress}%"></div></div>
        <div class="progress-label">${c.progress}%</div>
        <a href="course-details.html" class="btn btn-outline-primary btn-sm mt-2">تفاصيل الكورس</a>
        <button class="btn btn-outline-danger btn-sm mt-2 ms-2 remove-course-btn" data-index="${i}"><i class="fas fa-trash"></i> حذف</button>
      `;
      list.appendChild(card);
    });
    list.querySelectorAll('.remove-course-btn').forEach(btn => {
      btn.onclick = function() {
        removeCourse(this.dataset.index);
      };
    });
  }
  function renderCertificates() {
    const list = document.getElementById('certificates-list');
    list.innerHTML = '';
    certificates.forEach((c, i) => {
      const card = document.createElement('div');
      card.className = 'certificate-card';
      card.innerHTML = `
        <i class="fas fa-certificate"></i>
        <div>
          <div>${c.title}</div>
          <div class='text-muted small'>تاريخ الإصدار: ${c.year}</div>
          <div class='text-muted small'>رقم الشهادة: CERT-${i+1}${c.year}</div>
        </div>
        <span class="badge bg-success ms-2">${c.year}</span>
        <a href="#" class="btn btn-outline-primary btn-sm ms-2">تحميل الشهادة</a>
        <button class="btn btn-outline-info btn-sm ms-2 details-certificate-btn" data-index="${i}">تفاصيل</button>
        <button class="btn btn-outline-danger btn-sm ms-2 remove-certificate-btn" data-index="${i}"><i class="fas fa-trash"></i> حذف</button>
      `;
      list.appendChild(card);
    });
    list.querySelectorAll('.remove-certificate-btn').forEach(btn => {
      btn.onclick = function() {
        removeCertificate(this.dataset.index);
      };
    });
    list.querySelectorAll('.details-certificate-btn').forEach(btn => {
      btn.onclick = function() {
        const c = certificates[this.dataset.index];
        alert(`تفاصيل الشهادة:\nالعنوان: ${c.title}\nسنة الإصدار: ${c.year}\nرقم الشهادة: CERT-${parseInt(this.dataset.index)+1}${c.year}`);
      };
    });
  }
  function renderTasks() {
    const tbody = document.querySelector('#tasks-table tbody');
    tbody.innerHTML = '';
    tasks.forEach((t, i) => {
      tbody.innerHTML += `<tr>
        <td>${t.task}</td><td>${t.subject}</td><td>${t.date}</td>
        <td>
          <select class="form-select status-select-task" data-index="${i}">
            <option value="pending" ${t.status==='pending'?'selected':''}>قيد التنفيذ</option>
            <option value="upcoming" ${t.status==='upcoming'?'selected':''}>قادم</option>
            <option value="done" ${t.status==='done'?'selected':''}>تم</option>
          </select>
        </td>
        <td>
          <button class="btn btn-outline-success btn-sm mark-done-btn" data-index="${i}" ${t.status==='done'?'disabled':''}>تم</button>
          <button class="btn btn-outline-danger btn-sm remove-task-btn ms-1" data-index="${i}"><i class="fas fa-trash"></i> حذف</button>
        </td>
      </tr>`;
    });
    document.querySelectorAll('.remove-task-btn').forEach(btn => {
      btn.onclick = function() {
        removeTask(this.dataset.index);
      };
    });
    document.querySelectorAll('.mark-done-btn').forEach(btn => {
      btn.onclick = function() {
        const idx = this.dataset.index;
        if (tasks[idx].status !== 'done') {
          tasks[idx].status = 'done';
          updateAll();
        }
      };
    });
    document.querySelectorAll('.status-select-task').forEach(sel => {
      sel.onchange = function() {
        const idx = this.dataset.index;
        tasks[idx].status = this.value;
        updateAll();
      };
    });
  }
  function renderDailyTasks() {
    const tbody = document.querySelector('#daily-table tbody');
    tbody.innerHTML = '';
    dailyTasks.forEach((t, i) => {
      tbody.innerHTML += `<tr>
        <td>${t.time}</td><td>${t.task}</td><td>${t.subject}</td>
        <td>
          <select class="form-select status-select" data-index="${i}">
            <option value="pending" ${t.status==='pending'?'selected':''}>قيد التنفيذ</option>
            <option value="upcoming" ${t.status==='upcoming'?'selected':''}>قادم</option>
            <option value="done" ${t.status==='done'?'selected':''}>تم</option>
          </select>
        </td>
        <td>
          <button class="btn btn-outline-success btn-sm mark-daily-done-btn" data-index="${i}" ${t.status==='done'?'disabled':''}>تم</button>
          <button class="btn btn-outline-danger btn-sm remove-daily-btn ms-1" data-index="${i}"><i class="fas fa-trash"></i> حذف</button>
        </td>
      </tr>`;
    });
    document.querySelectorAll('.remove-daily-btn').forEach(btn => {
      btn.onclick = function() {
        removeDailyTask(this.dataset.index);
      };
    });
    document.querySelectorAll('.mark-daily-done-btn').forEach(btn => {
      btn.onclick = function() {
        const idx = this.dataset.index;
        if (dailyTasks[idx].status !== 'done') {
          dailyTasks[idx].status = 'done';
          updateAll();
          showCelebrationBelowTable();
        }
      };
    });
    document.querySelectorAll('.status-select').forEach(sel => {
      sel.onchange = function() {
        const idx = this.dataset.index;
        dailyTasks[idx].status = this.value;
        updateAll();
      };
    });
  }
  function showCelebrationBelowTable() {
    let celebration = document.getElementById('celebration-gif');
    if (!celebration) {
      celebration = document.createElement('img');
      celebration.id = 'celebration-gif';
      celebration.src = 'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWVyaDR0eXZsbGVhOWEwN3R5djRzaml1Z3AyejQ2eDVvN2NyMzRlNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/26vUR4I76C16XbhwA/giphy.gif';
      celebration.style.display = 'block';
      celebration.style.margin = '20px auto 0 auto';
      celebration.style.maxWidth = '220px';
      celebration.style.width = '100%';
      celebration.style.transition = 'opacity 0.5s';
      const calendarSection = document.getElementById('calendar');
      calendarSection.appendChild(celebration);
    } else {
      celebration.style.display = 'block';
      celebration.style.opacity = '1';
    }
    setTimeout(() => {
      celebration.style.opacity = '0';
      setTimeout(() => { celebration.style.display = 'none'; }, 700);
    }, 1800);
  }
  function renderMessages() {
    const list = document.getElementById('messages-list');
    list.innerHTML = '';
    messages.forEach((m, i) => {
      list.innerHTML += `<a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center message-item" data-index="${i}">
        <span><b>${m.from}</b>: ${m.text}</span>
        <span class="badge ${m.new ? 'bg-primary' : 'bg-secondary'}">${m.new ? 'جديد' : 'مقروء'}</span>
      </a>`;
    });
    // تفاصيل الرسالة
    list.querySelectorAll('.message-item').forEach(item => {
      item.onclick = function(e) {
        e.preventDefault();
        const m = messages[this.dataset.index];
        m.new = false;
        alert(`تفاصيل الرسالة:\nمن: ${m.from}\nالمحتوى: ${m.text}\nتاريخ: ${new Date().toLocaleDateString()}`);
        updateAll();
      };
    });
  }
  // إضافة كورس
  function addCourse(title, teacher, progress) {
    courses.push({ title, teacher, progress });
    updateAll();
  }
  // إضافة شهادة
  function addCertificate(title, year) {
    certificates.push({ title, year });
    updateAll();
  }
  // إضافة مهمة
  function addTask(task, subject, date, status) {
    tasks.push({ task, subject, date, status });
    updateAll();
  }
  // إضافة تسك يومي
  function addDailyTask(time, task, subject, status) {
    dailyTasks.push({ time, task, subject, status });
    updateAll();
  }
  // تحسين منطق الرسائل ليظهر اسم الطالب الحالي دائماً
  function addMessage(from, text) {
    const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    messages.unshift({ from: profile.name || from, text, new: true });
    updateAll();
  }
  // حذف كورس
  function removeCourse(index) {
    courses.splice(index, 1);
    updateAll();
  }
  // حذف شهادة
  function removeCertificate(index) {
    certificates.splice(index, 1);
    updateAll();
  }
  // حذف مهمة
  function removeTask(index) {
    tasks.splice(index, 1);
    updateAll();
  }
  // حذف تسك يومي
  function removeDailyTask(index) {
    dailyTasks.splice(index, 1);
    updateAll();
  }
  // إعدادات الحساب الاحترافية
  const settingsForm = document.getElementById('settings-form');
  const settingsSuccess = document.getElementById('settings-success-msg');
  const settingsDanger = document.getElementById('settings-danger-msg');
  const notifSwitch = document.getElementById('settings-notif');
  const langSelect = document.getElementById('settings-lang');
  const darkSwitch = document.getElementById('settings-darkmode');
  const deleteAccountBtn = document.getElementById('delete-account-btn');

  // جلب بيانات الطالب من الباك-إند عند تحميل الصفحة
  async function fetchStudentProfile() {
    try {
      const res = await fetch('backend/student_profile.php?action=getProfile', { credentials: 'include' });
      if (!res.ok) return;
      const data = await res.json();
      if (data.success) {
        document.getElementById('settings-name').value = data.profile.name || '';
        document.getElementById('settings-email').value = data.profile.email || '';
        document.getElementById('settings-phone').value = data.profile.phone || '';
        document.getElementById('settings-grade').value = data.profile.grade || '';
        document.getElementById('settings-lang').value = data.profile.lang || 'ar';
        document.getElementById('settings-notif').checked = !!data.profile.notif;
        document.getElementById('settings-darkmode').checked = !!data.profile.darkmode;
        if (data.profile.avatar) {
          document.getElementById('settings-avatar-preview').src = data.profile.avatar;
          document.querySelectorAll('.topbar-avatar, .sidebar-avatar').forEach(img => img.src = data.profile.avatar);
        }
        // مزامنة البيانات محلياً
        sessionStorage.setItem('studentProfile', JSON.stringify(data.profile));
        localStorage.setItem('studentProfile', JSON.stringify(data.profile));
        updateProfileEverywhere(data.profile);
        updateOverviewSection();
      }
    } catch (e) { /* يمكن عرض رسالة خطأ */ }
  }
  window.addEventListener('DOMContentLoaded', fetchStudentProfile);

  // حفظ الإعدادات مع تحديث الصورة والبيانات فوراً بعد الحفظ من الباك-إند
  if (settingsForm) {
    settingsForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      const formData = new FormData();
      formData.append('name', document.getElementById('settings-name').value.trim());
      formData.append('email', document.getElementById('settings-email').value.trim());
      formData.append('phone', document.getElementById('settings-phone').value.trim());
      formData.append('lang', document.getElementById('settings-lang').value);
      formData.append('notif', document.getElementById('settings-notif').checked ? 1 : 0);
      formData.append('darkmode', document.getElementById('settings-darkmode').checked ? 1 : 0);
      formData.append('grade', document.getElementById('settings-grade').value);
      const password = document.getElementById('settings-password').value;
      if (password) formData.append('password', password);
      // صورة الحساب
      const avatarFile = document.getElementById('settings-avatar-input').files[0];
      if (avatarFile) formData.append('avatar', avatarFile);

      // تحديث البيانات في الواجهة مباشرة قبل انتظار استجابة الباك-إند
      const previewAvatar = document.getElementById('settings-avatar-preview').src;
      const newProfile = {
        name: document.getElementById('settings-name').value.trim(),
        email: document.getElementById('settings-email').value.trim(),
        avatar: previewAvatar,
        grade: document.getElementById('settings-grade').value,
        phone: document.getElementById('settings-phone').value.trim(),
        lang: document.getElementById('settings-lang').value,
        notif: document.getElementById('settings-notif').checked,
        dark: document.getElementById('settings-darkmode').checked
      };
      sessionStorage.setItem('studentProfile', JSON.stringify(newProfile));
      localStorage.setItem('studentProfile', JSON.stringify(newProfile));
      updateProfileEverywhere(newProfile);
      updateOverviewSection();

      try {
        const res = await fetch('backend/student_profile.php?action=updateProfile', {
          method: 'POST',
          body: formData,
          credentials: 'include'
        });
        const data = await res.json();
        if (data.success) {
          // إذا أرجع الباك-إند رابط صورة جديد، حدثه في كل مكان
          let avatarUrl = data.avatar || previewAvatar;
          document.getElementById('settings-avatar-preview').src = avatarUrl;
          document.querySelectorAll('.topbar-avatar, .sidebar-avatar').forEach(img => img.src = avatarUrl);
          const overviewImg = document.getElementById('overview-student-avatar');
          if (overviewImg) overviewImg.src = avatarUrl;
          // تحديث الاسم وباقي البيانات فوراً
          newProfile.avatar = avatarUrl;
          sessionStorage.setItem('studentProfile', JSON.stringify(newProfile));
          localStorage.setItem('studentProfile', JSON.stringify(newProfile));
          updateProfileEverywhere(newProfile);
          updateOverviewSection();
          settingsSuccess.style.display = 'block';
          setTimeout(()=>{ settingsSuccess.style.display = 'none'; }, 2000);
        } else {
          alert(data.message || 'حدث خطأ أثناء الحفظ');
        }
      } catch (e) { alert('تعذر الاتصال بالخادم'); }
    });
  }

  // عند التنقل بين الصفحات، تثبيت الإعدادات من sessionStorage إذا وجدت
  window.addEventListener('DOMContentLoaded', function() {
    let profile = {};
    try {
      profile = JSON.parse(sessionStorage.getItem('studentProfile')) || JSON.parse(localStorage.getItem('studentProfile')) || {};
    } catch { profile = {}; }
    updateProfileEverywhere(profile);
  });

  // تفعيل الوضع الليلي مباشرة
  darkSwitch.addEventListener('change', function() {
    if (this.checked) document.body.classList.add('dark-mode');
    else document.body.classList.remove('dark-mode');
  });

  // حذف الحساب
  const deleteBtn = document.getElementById('delete-account-btn');
  if (deleteBtn) {
    deleteBtn.addEventListener('click', async function() {
      if (!confirm('هل أنت متأكد من حذف الحساب؟')) return;
      try {
        const res = await fetch('backend/register/index.php?action=deleteAccount', { method: 'POST', credentials: 'include' });
        const data = await res.json();
        if (data.success) {
          document.getElementById('settings-danger-msg').style.display = 'block';
          setTimeout(()=>{ window.location.href = 'login.html'; }, 1500);
        } else {
          alert(data.message || 'تعذر حذف الحساب');
        }
      } catch (e) { alert('تعذر الاتصال بالخادم'); }
    });
  }

  // تغيير الصورة مباشرة
  document.getElementById('settings-avatar-input').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        document.getElementById('settings-avatar-preview').src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
  // تغيير صورة الحساب في الإعدادات
  const avatarInput = document.getElementById('settings-avatar-input');
  if (avatarInput) {
    avatarInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(ev) {
          document.getElementById('settings-avatar-preview').src = ev.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // ربط صورة الحساب في الإعدادات مع صورة الشريط العلوي ونظرة عامة وتحديثها بعد الحفظ
  document.getElementById('settings-form').addEventListener('submit', function(e) {
    e.preventDefault();
    // ... حفظ باقي البيانات ...
    const avatarSrc = document.getElementById('settings-avatar-preview').src;
    // تحديث صورة الشريط العلوي
    document.querySelectorAll('.topbar-avatar, .sidebar-avatar').forEach(img => {
      img.src = avatarSrc;
    });
    // تحديث صورة نظرة عامة إذا وجدت
    const overviewImg = document.getElementById('student-avatar-preview');
    if (overviewImg) overviewImg.src = avatarSrc;
    // إظهار رسالة نجاح
    document.getElementById('settings-success-msg').style.display = 'block';
    setTimeout(()=>{
      document.getElementById('settings-success-msg').style.display = 'none';
    }, 2000);
  });

  // إضافة الأحداث للنماذج والأزرار
  window.addEventListener('DOMContentLoaded', function() {
    updateAll();
    // إضافة كورس
    document.getElementById('add-course-btn').onclick = function() {
      const title = prompt('اسم الكورس:');
      if (!title) return;
      const teacher = prompt('اسم المدرس:');
      if (!teacher) return;
      const progress = parseInt(prompt('نسبة التقدم (0-100):'), 10) || 0;
      addCourse(title, teacher, progress);
    };
    // إضافة شهادة
    document.getElementById('add-certificate-btn').onclick = function() {
      const title = prompt('اسم الشهادة:');
      if (!title) return;
      const year = prompt('سنة الحصول عليها:', new Date().getFullYear());
      addCertificate(title, year);
    };
    // إضافة مهمة
    document.getElementById('add-task-btn').onclick = function() {
      var task = prompt('اسم المهمة:');
      if (!task) return;
      var subject = prompt('المادة:');
      if (!subject) return;
      var date = prompt('التاريخ (YYYY-MM-DD):');
      if (!date) return;
      var status = prompt('الحالة (pending/upcoming/done):', 'pending');
      if (!status) return;
      if (typeof addTask === 'function') {
        addTask(task, subject, date, status);
      } else if (window.addTask) {
        window.addTask(task, subject, date, status);
      } else {
        // fallback: حفظ في localStorage مباشرة
        var tasks = [];
        try { tasks = JSON.parse(localStorage.getItem('studentTasks')) || []; } catch { tasks = []; }
        tasks.push({task, subject, date, status});
        localStorage.setItem('studentTasks', JSON.stringify(tasks));
        if (typeof renderTasks === 'function') renderTasks();
      }
    };
    // إضافة تسك يومي
    document.getElementById('add-daily-task-btn').onclick = function() {
      const time = prompt('الوقت:');
      if (!time) return;
      const task = prompt('المهمة:');
      if (!task) return;
      const subject = prompt('المادة:');
      if (!subject) return;
      const status = prompt('الحالة (pending/upcoming/done):', 'pending');
      addDailyTask(time, task, subject, status);
    };
    // إرسال رسالة
    document.getElementById('send-message-form').onsubmit = function(e) {
      e.preventDefault();
      const text = document.getElementById('new-message-text').value.trim();
      if (text) {
        addMessage('أنت', text);
        document.getElementById('new-message-text').value = '';
      }
    };
  });

  // تفعيل الروابط التفاعلية في نظرة عامة والشريط الجانبي
  function activateDashboardLinks() {
    // روابط نظرة عامة
    document.querySelectorAll('.dashboard-link').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('data-target');
        if (target) showDashboardSection(target);
      });
    });
    // روابط الشريط الجانبي
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          const section = href.replace('#', '');
          showDashboardSection(section);
        }
      });
    });
  }

  function showDashboardSection(section) {
    // إخفاء جميع الصفحات
    document.querySelectorAll('.dashboard-page').forEach(page => page.style.display = 'none');
    // إظهار الصفحة المطلوبة
    const page = document.getElementById(section);
    if (page) page.style.display = 'block';
    // تحديث تفعيل الشريط الجانبي
    document.querySelectorAll('.sidebar-nav a').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + section);
    });
  }

  // تفعيل الروابط بعد تحميل الصفحة
  window.addEventListener('DOMContentLoaded', activateDashboardLinks);

  // تفعيل أزرار الإضافة السريعة في نظرة عامة
  window.addEventListener('DOMContentLoaded', function() {
    document.getElementById('quick-add-course')?.addEventListener('click', function() {
      showDashboardSection('courses');
      setTimeout(()=>{
        document.getElementById('add-course-btn')?.focus();
        document.getElementById('add-course-btn')?.click();
      }, 200);
    });
    document.getElementById('quick-add-task')?.addEventListener('click', function() {
      showDashboardSection('tasks');
      setTimeout(()=>{
        document.getElementById('add-task-btn')?.focus();
        document.getElementById('add-task-btn')?.click();
      }, 200);
    });
    document.getElementById('quick-add-certificate')?.addEventListener('click', function() {
      showDashboardSection('certificates');
      setTimeout(()=>{
        document.getElementById('add-certificate-btn')?.focus();
        document.getElementById('add-certificate-btn')?.click();
      }, 200);
    });
    document.getElementById('quick-add-message')?.addEventListener('click', function() {
      showDashboardSection('messages');
      setTimeout(()=>{
        document.getElementById('new-message-text')?.focus();
      }, 200);
    });
  });

  // عند تحميل الصفحة، مزامنة البيانات في كل مكان
  window.addEventListener('DOMContentLoaded', function() {
    const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    updateProfileEverywhere(profile);
  });

  // تحسين كود تفعيل زر إضافة مهمة ليعمل في كل من نظرة عامة والواجبات بشكل احترافي
  window.addEventListener('DOMContentLoaded', function() {
    const overviewAddTaskBtn = document.getElementById('overview-add-task-btn');
    const addTaskBtn = document.getElementById('add-task-btn');

    // وظيفة موحدة لإضافة مهمة (تفتح مودال أو نافذة أو منطق مخصص)
    function handleAddTaskClick(e) {
      e?.preventDefault?.();
      // منطق إضافة مهمة احترافي: يمكنك استبداله بمودال أو نافذة مخصصة
      // showAddTaskModal();
      // مثال افتراضي:
      const task = prompt('اسم المهمة:');
      if (!task) return;
      const subject = prompt('المادة:');
      if (!subject) return;
      const date = prompt('التاريخ (YYYY-MM-DD):');
      if (!date) return;
      const status = prompt('الحالة (pending/upcoming/done):', 'pending');
      if (!status) return;
      if (typeof addTask === 'function') {
        addTask(task, subject, date, status);
      } else if (window.addTask) {
        window.addTask(task, subject, date, status);
      } else {
        // fallback: حفظ في localStorage مباشرة
        let tasks = [];
        try { tasks = JSON.parse(localStorage.getItem('studentTasks')) || []; } catch { tasks = []; }
        tasks.push({task, subject, date, status});
        localStorage.setItem('studentTasks', JSON.stringify(tasks));
        if (typeof renderTasks === 'function') renderTasks();
      }
    }

    if (overviewAddTaskBtn) {
      overviewAddTaskBtn.addEventListener('click', handleAddTaskClick);
    }
    if (addTaskBtn) {
      addTaskBtn.addEventListener('click', handleAddTaskClick);
    }
  });

  // تحديث بيانات الطالب في الداشبورد من localStorage
  function updateStudentProfileUI() {
    const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    if (profile && profile.name) {
      // Sidebar
      const sidebarName = document.querySelector('.sidebar-name');
      const sidebarAvatar = document.querySelector('.sidebar-avatar');
      if (sidebarName) sidebarName.textContent = profile.name;
      if (sidebarAvatar) sidebarAvatar.src = profile.avatar || './img/user.png';
      // Overview
      const overviewName = document.getElementById('overview-student-name');
      const overviewEmail = document.getElementById('overview-student-email');
      const overviewAvatar = document.getElementById('overview-student-avatar');
      if (overviewName) overviewName.textContent = profile.name;
      if (overviewEmail) overviewEmail.textContent = profile.email || '';
      if (overviewAvatar) overviewAvatar.src = profile.avatar || './img/user.png';
    }
  }
  updateStudentProfileUI();
  window.addEventListener('storage', function(e) {
    if (e.key === 'studentProfile') updateStudentProfileUI();
  });

  // Auto-open profile dropdown if flagged from registration
  const openProfile = localStorage.getItem('openProfileDropdown');
  if (openProfile === 'true') {
    const dropdownEl = document.getElementById('profileDropdown');
    if (dropdownEl && window.bootstrap) {
      const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dropdownEl);
      bsDropdown.show();
    } else if (dropdownEl) {
      // fallback: simulate click
      dropdownEl.click();
    }
    localStorage.removeItem('openProfileDropdown');
  }
});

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

    // إظهار شريط الملف الشخصي وإخفاء أزرار تسجيل الدخول/إنشاء الحساب بعد تسجيل الدخول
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
                      <div class="small text-muted">${userEmail || ''}</div>
                    </div>
                  </li>
                  <li><hr class="dropdown-divider"></li>
                  <li>
                    <a class="dropdown-item d-flex align-items-center gap-2" href="dachboard.html">
                      <i class="fas fa-id-badge text-primary"></i> عرض الملف الشخصي
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item d-flex align-items-center gap-2" href="course-details.html">
                      <i class="fas fa-book text-primary"></i> كورساتي
                    </a>
                  </li>
                  <li>
                    <a class="dropdown-item d-flex align-items-center gap-2" href="quize.html">
                      <i class="fas fa-clipboard-list text-primary"></i> اختباراتي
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
        }
    }
    renderProfileBar();
});





      

function renderProfileDropdown() {
  const headerAuthArea = document.getElementById('header-auth-area');
  if (!headerAuthArea) return;
  const profile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
  if (profile && profile.name) {
    headerAuthArea.innerHTML = `
      <div class="dropdown profile-dropdown-menu">
        <a class="d-flex align-items-center gap-2 nav-link dropdown-toggle profile-btn" href="#" id="profileMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
          <img src="${profile.avatar || './img/user.png'}" alt="صورة مصغرة" class="rounded-circle border border-2 border-primary shadow profile-img" width="38" height="38" style="object-fit:cover;transition:transform 0.3s;">
          <span class="fw-bold text-primary">${profile.name}</span>
          <i class="fas fa-chevron-down text-primary profile-arrow" style="transition:transform 0.3s;"></i>
        </a>
        <ul class="dropdown-menu dropdown-menu-end shadow-lg animated-dropdown" aria-labelledby="profileMenu" style="min-width:240px;border-radius:1.2em;overflow:hidden;">
          <li>
            <div class="dropdown-item text-center py-3">
              <img src="${profile.avatar || './img/user.png'}" alt="صورة حسابي" class="rounded-circle border border-2 border-primary shadow mb-2" width="60" height="60" style="object-fit:cover;">
              <div class="fw-bold">${profile.name}</div>
              <div class="small text-muted">${profile.email || ''}</div>
              <div class="small text-muted">${profile.grade ? 'الصف: ' + profile.grade : ''} ${profile.stream ? ' - الشعبة: ' + profile.stream : ''}</div>
              <div class="small text-muted">${profile.phone ? 'الهاتف: ' + profile.phone : ''}</div>
            </div>
          </li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item d-flex align-items-center gap-2" href="student-dashboard.html"><i class="fas fa-id-badge text-primary"></i> لوحة التحكم</a></li>
          <li><a class="dropdown-item d-flex align-items-center gap-2" href="course-details.html"><i class="fas fa-book text-primary"></i> كورساتي</a></li>
          <li><a class="dropdown-item d-flex align-items-center gap-2" href="quize.html"><i class="fas fa-clipboard-list text-primary"></i> اختباراتي</a></li>
          <li><hr class="dropdown-divider"></li>
          <li><a class="dropdown-item d-flex align-items-center gap-2 text-danger" href="#" id="header-logout-link"><i class="fas fa-sign-out-alt"></i> تسجيل الخروج</a></li>
        </ul>
      </div>
    `;
    setTimeout(() => {
      const btn = document.querySelector('.profile-btn');
      const img = document.querySelector('.profile-img');
      const arrow = document.querySelector('.profile-arrow');
      if (btn && img && arrow) {
        btn.addEventListener('mouseenter', () => {
          img.style.transform = 'rotate(8deg) scale(1.08)';
          arrow.style.transform = 'rotate(180deg)';
        });
        btn.addEventListener('mouseleave', () => {
          img.style.transform = '';
          arrow.style.transform = '';
        });
      }
    }, 100);
    document.getElementById('header-logout-link').onclick = function(e) {
      e.preventDefault();
      if (confirm('هل تريد تسجيل الخروج؟')) {
        localStorage.removeItem('studentProfile');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        window.location.href = 'login.html';
      }
    };
  } else {
    headerAuthArea.innerHTML = `
      <button class="btn btn-outline-primary me-2" id="login-btn" onclick="location.href='login.html'">تسجيل الدخول</button>
      <button class="btn btn-primary" id="register-btn" onclick="location.href='register.html'">إنشاء حساب</button>
    `;
  }
}
window.addEventListener('DOMContentLoaded', renderProfileDropdown);
window.addEventListener('storage', function(e) {
  if (e.key === 'studentProfile') renderProfileDropdown();
});

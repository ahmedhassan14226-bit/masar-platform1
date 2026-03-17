// dashboard.js - جميع وظائف جافاسكريبت الخاصة بلوحة تحكم الطالب

// تحديث السنة الحالية في الفوتر تلقائياً
(function updateCurrentYear() {
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
})();

// إظهار رسالة حفظ البيانات الشخصية
function showProfileSaveMsg() {
  const msg = document.getElementById('profile-save-msg');
  if (msg) {
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 2500);
  }
}

// حفظ بيانات الطالب (محاكاة)
document.getElementById('profile-edit-form')?.addEventListener('submit', function(e) {
  e.preventDefault();
  // هنا يمكنك إرسال البيانات للسيرفر أو حفظها في localStorage
  showProfileSaveMsg();
});

// تحديث بيانات الطالب (محاكاة)
document.getElementById('refresh-profile-btn')?.addEventListener('click', function() {
  // جلب البيانات من السيرفر أو localStorage
  // مثال: تحديث الحقول بقيم افتراضية
  document.getElementById('student-dashboard-name').value = 'طالب تجريبي';
  document.getElementById('student-dashboard-email').value = 'student@email.com';
  document.getElementById('student-dashboard-phone').value = '01000000000';
  document.getElementById('student-dashboard-grade').value = 'أولى ثانوي';
});

// حذف صورة الطالب
const removeAvatarBtn = document.getElementById('remove-avatar-btn');
if (removeAvatarBtn) {
  removeAvatarBtn.addEventListener('click', function() {
    document.getElementById('student-avatar-preview-form').src = './img/user.png';
    document.getElementById('student-avatar-preview').src = './img/user.png';
  });
}

// تغيير صورة الطالب
const avatarInput = document.getElementById('student-avatar-input');
if (avatarInput) {
  avatarInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        document.getElementById('student-avatar-preview-form').src = ev.target.result;
        document.getElementById('student-avatar-preview').src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

// تحديث الإحصائيات بشكل ديناميكي (محاكاة)
function updateDashboardStats() {
  document.getElementById('stat-courses').textContent = '5';
  document.getElementById('stat-quizzes').textContent = '3';
  document.getElementById('stat-best').textContent = '95%';
  document.getElementById('stat-study').textContent = '7';
  document.getElementById('dashboard-stats-row').style.opacity = 1;
}
window.addEventListener('DOMContentLoaded', updateDashboardStats);

// Toast/Notification
function showDashboardToast(msg) {
  let toast = document.getElementById('dashboard-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'dashboard-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.display = 'block';
  setTimeout(() => { toast.style.display = 'none'; }, 2500);
}

// إضافة كورس يدوي إلى القائمة
function addManualCourseToList(title, teacher, link) {
  const coursesList = document.getElementById('student-courses-list');
  if (!coursesList) return;
  const col = document.createElement('div');
  col.className = 'col-md-6 col-lg-4';
  let courseHtml = `<div class="card shadow border-0 mb-3">
    <div class="card-body text-center">
      <h6 class="fw-bold mb-2 text-primary">${title}</h6>
      <div class="mb-1 text-muted small">${teacher}</div>`;
  if (link) {
    courseHtml += `<a href="${link}" target="_blank" class="btn btn-outline-info btn-sm mb-2"><i class="fas fa-link"></i> رابط الكورس</a><br>`;
  }
  courseHtml += `<button class="btn btn-outline-danger btn-sm remove-course-btn"><i class="fas fa-trash"></i> حذف</button>
    </div>
  </div>`;
  col.innerHTML = courseHtml;
  // زر حذف الكورس
  col.querySelector('.remove-course-btn').onclick = function() {
    col.remove();
    updateCoursesCount();
  };
  coursesList.appendChild(col);
  updateCoursesCount();
}

// تحديث عداد الكورسات
function updateCoursesCount() {
  const coursesList = document.getElementById('student-courses-list');
  const count = coursesList ? coursesList.children.length : 0;
  const countSpan = document.getElementById('student-courses-count');
  if (countSpan) countSpan.textContent = count;
}

// مثال: عند إضافة كورس يدوي
const addCourseForm = document.getElementById('addCourseForm');
if (addCourseForm) {
  addCourseForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('manualCourseTitle').value.trim();
    const teacher = document.getElementById('manualCourseTeacher').value.trim();
    const link = document.getElementById('manualCourseLink').value.trim();
    if (title && teacher) {
      addManualCourseToList(title, teacher, link);
      showDashboardToast('تمت إضافة الكورس بنجاح!');
    }
    addCourseForm.reset();
    const modal = bootstrap.Modal.getInstance(document.getElementById('addCourseModal'));
    modal?.hide();
  });
}

// مثال: عند تصدير نتائج الاختبارات
const exportQuizBtn = document.getElementById('export-quiz-btn');
if (exportQuizBtn) {
  exportQuizBtn.addEventListener('click', function() {
    showDashboardToast('تم تصدير النتائج بنجاح!');
  });
}

// مثال: عند مسح الإشعارات
const clearNotificationsBtn = document.getElementById('clear-notifications-btn');
if (clearNotificationsBtn) {
  clearNotificationsBtn.addEventListener('click', function() {
    const notifications = document.getElementById('student-notifications');
    if (notifications) notifications.innerHTML = '';
    showDashboardToast('تم مسح جميع الإشعارات!');
  });
}

// مثال: إضافة مهام مذاكرة لكل أيام الأسبوع
const addWeeklyTasksBtn = document.getElementById('add-weekly-tasks-btn');
if (addWeeklyTasksBtn) {
  addWeeklyTasksBtn.addEventListener('click', function() {
    showDashboardToast('تمت إضافة مهام الأسبوع!');
    // أضف المهام فعلياً هنا
  });
}

// مثال: إظهار أنميشن احتفالي عند إنجاز مهمة مذاكرة
function celebrateStudyTask() {
  const img = document.getElementById('study-celebrate-img');
  const anim = document.getElementById('study-celebrate-anim');
  if (img && anim) {
    img.style.display = 'block';
    anim.style.display = 'block';
    setTimeout(() => {
      img.style.display = 'none';
      anim.style.display = 'none';
    }, 2000);
  }
}
// يمكنك استدعاء celebrateStudyTask() عند إنجاز مهمة مذاكرة

// عند تحميل الصفحة: تعبئة بيانات الطالب وبيانات وهمية للكورسات والاختبارات
window.addEventListener('DOMContentLoaded', function() {
  // تعبئة بيانات الطالب
  document.getElementById('student-dashboard-name').value = 'محمد أحمد';
  document.getElementById('student-dashboard-email').value = 'mohamed.ahmed@email.com';
  document.getElementById('student-dashboard-phone').value = '01012345678';
  document.getElementById('student-dashboard-grade').value = 'ثانية ثانوي';
  document.getElementById('profile-join-date').textContent = '2024-09-01';
  document.getElementById('profile-last-login').textContent = '2025-05-19';
  document.getElementById('user-name').textContent = 'محمد أحمد';
  document.getElementById('user-name-container').style.display = 'inline-block';

  // تعبئة الكورسات الوهمية
  const demoCourses = [
    {title: 'رياضيات متقدمة', teacher: 'أ. خالد', link: ''},
    {title: 'فيزياء حديثة', teacher: 'د. منى', link: ''},
    {title: 'كيمياء عضوية', teacher: 'أ. سامي', link: ''}
  ];
  demoCourses.forEach(c => addManualCourseToList(c.title, c.teacher, c.link));

  // تعبئة الاختبارات الوهمية
  const quizzesList = document.getElementById('student-quizzes-list');
  if (quizzesList) {
    quizzesList.innerHTML = '';
    [
      {name: 'اختبار رياضيات', score: 95},
      {name: 'اختبار فيزياء', score: 88},
      {name: 'اختبار كيمياء', score: 92}
    ].forEach(q => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex justify-content-between align-items-center';
      li.innerHTML = `<span>${q.name}</span><span class='badge bg-success'>${q.score}%</span>`;
      quizzesList.appendChild(li);
    });
    document.getElementById('student-quizzes-count').textContent = 3;
    document.getElementById('student-best-score').textContent = '95%';
    document.getElementById('student-avg-score').textContent = '91.7%';
  }

  // تعبئة جدول المذاكرة الوهمي
  const studyTable = document.getElementById('study-table');
  if (studyTable) {
    studyTable.innerHTML = '';
    [
      {day: 'الأحد', task: 'مراجعة رياضيات', done: false},
      {day: 'الإثنين', task: 'حل مسائل فيزياء', done: true},
      {day: 'الثلاثاء', task: 'قراءة كيمياء', done: false}
    ].forEach((t, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${t.day}</td><td>${t.task}</td><td><input type='checkbox' ${t.done ? 'checked' : ''} class='form-check-input study-done-chk'></td><td><button class='btn btn-outline-danger btn-sm remove-study-btn'><i class='fas fa-trash'></i></button></td>`;
      studyTable.appendChild(tr);
    });
    // تفعيل الاحتفال عند إنجاز مهمة
    studyTable.querySelectorAll('.study-done-chk').forEach(chk => {
      chk.addEventListener('change', function() {
        if (this.checked) celebrateStudyTask();
      });
    });
    // حذف مهمة مذاكرة
    studyTable.querySelectorAll('.remove-study-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        this.closest('tr').remove();
      });
    });
  }
});

// تحسينات إضافية يمكن إضافتها حسب الحاجة

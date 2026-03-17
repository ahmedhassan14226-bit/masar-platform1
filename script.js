// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Sample data - in a real app, this would come from an API or database
const courses = [
    {
        id: 1,
        title: "اللغه العربيه للثانوية العامة",
        teacher: "أ. محمد صلاح",
        description: "شرح كامل لمنهج اللغه العربيه للثانوية العامة     ",
        image: "./img/ar.jpg",
        lessons: 24,
        students: 1250,
        grade: "grade3",
        stream: "math"
    },
    {
        id: 2,
        title: "فيزياء  للثانوية العامة",
        teacher: "م. محمود مجدي",
        description: "شرح مفصل لمنهج الفيزياء للثانوية العامة مع تجارب عملية وحل مسائل",
        image: "./img/mg.jpg",
        lessons: 18,
        students: 980,
        grade: "grade3",
        stream: "science"
    },
    {
        id: 3,
        title: "اللغة انجليزي للثانوية العامة",
        teacher: "أ. انجلشاوي ",
        description: "شرح قواعد اللغة الإنجليزية والمفردات والتعبير للثانوية العامة",
        image: "./img/en.jpg",
        lessons: 30,
        students: 1500,
        grade: "grade1",
        stream: "all"
    },
    {
        id: 4,
        title: "الكيمياء للثانوية العامة",
        teacher: "ا. خالد صقر",
        description: "شرح منهج الكيمياء العضوية وغير العضوية للثانوية العامة",
        image: "./img/k.png",
        lessons: 22,
        students: 870,
        grade: "grade3",
        stream: "science"
    },
    {
        id: 5,
        title: "الأحياء للثانوية العامة",
        teacher: "د.محم ايمن ",
        description: "شرح علم الأحياء للثانوية العامة بطريقة مبسطة ومفهومة",
        image: "./img/aa.jpg",
        lessons: 20,
        students: 750,
        grade: "grade2",
        stream: "science"
    },
    {
        id: 6,
        title: "اللغة فرنساوي للثانوية العامة",
        teacher: "أ. عمر خالد",
        description: "شرح قواعد اللغة الفرنسيه والمفردات والتعبير للثانوية العامة",
        image: "./img/f.jpg",
        lessons: 25,
        students: 1100,
        grade: "grade2",
        stream: "literature"
    },
];

const teachers = [
    {
        id: 1,
        name: "أ. محمد صلاح",
        subject: "اللغة العربية",
        image: "./img/ar.jpg",
        bio: "مدرس لغة عربية للثانوية العامة بخبرة 10 سنوات، حاصل على ماجستير في تدريس اللغة العربية، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 4,
        students: 1250,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 2,
        name: "أ. حسين الجبلاوي",
        subject: "اللغة الفرنسية",
        image: "./img/f.jpg",
        bio: "مدرس لغة فرنسية للثانوية العامة بخبرة 15 سنوات، حاصل على ماجستير في تدريس اللغة الفرنسية، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 3,
        students: 980,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 3,
        name: "د. خالد صقر",
        subject: "الكيمياء",
        image: "./img/k.png",
        bio: "دكتوراه في الكيمياء العضوية، خبرة 20 عامًا في تدريس الكيمياء للثانوية العامة، ويتميز بتبسيط المعادلات الكيميائية وربطها بالحياة اليومية.",
        courses: 3,
        students: 870,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 4,
        name: "أ. انجلشاوي",
        subject: "اللغة الإنجليزية",
        image: "./img/en.jpg",
        bio: "مدرس لغة إنجليزية للثانوية العامة بخبرة 8 سنوات، حاصل على ماجستير في تدريس اللغة الإنجليزية، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 3,
        students: 1100,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 5,
        name: "أ. يلا نفهم",
        subject: "الرياضيات",
        image: "./img/mth.jpg",
        bio: "مدرس رياضيات للثانوية العامة بخبرة 10 سنوات، حاصل على ماجستير في تدريس الرياضيات، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 4,
        students: 1250,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 6,
        name: "أ. محمد أيمن",
        subject: "الأحياء",
        image: "./img/aa.jpg",
        bio: "مدرس أحياء للثانوية العامة بخبرة 7 سنوات، حاصل على ماجستير في تدريس الأحياء، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 3,
        students: 980,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    },
    {
        id: 7,
        name: "أ. تاريخ وجغرافيا",
        subject: "التاريخ والجغرافيا",
        image: "./img/tr.jpg",
        bio: "مدرس تاريخ وجغرافيا للثانوية العامة بخبرة 9 سنوات، حاصل على ماجستير في تدريس التاريخ والجغرافيا، ويتميز بأسلوب تدريس مبسط ومبتكر.",
        courses: 3,
        students: 870,
        socialLinks: {
            facebook: "#",
            twitter: "#",
            youtube: "#"
        }
    }
];

// Function to load courses based on filters
function loadCourses() {
    const gradeFilter = document.getElementById('gradeFilter').value;
    const streamFilter = document.getElementById('streamFilter').value;
    const coursesContainer = document.getElementById('courses-container');
    coursesContainer.innerHTML = '';

    const filteredCourses = courses.filter(course => {
        const gradeMatch = gradeFilter === 'all' || course.grade === gradeFilter;
        const streamMatch = streamFilter === 'all' || course.stream === streamFilter || course.stream === 'all';
        return gradeMatch && streamMatch;
    });

    filteredCourses.forEach(course => {
        coursesContainer.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="card course-card h-100">
                    <img src="${course.image}" class="card-img-top" alt="${course.title}" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h3 class="card-title fs-4 fw-bold">${course.title}</h3>
                        <p class="card-text text-muted mb-2">${course.teacher}</p>
                        <p class="card-text mb-4">${course.description}</p>
                        
                        <div class="d-flex justify-content-between text-muted mb-4">
                            <div>
                                <i class="fas fa-video me-1"></i>
                                <span>${course.lessons} درس</span>
                            </div>
                            <div>
                                <i class="fas fa-users me-1"></i>
                                <span>${course.students} طالب</span>
                            </div>
                        </div>
                        
                        <a href="course-details.html?id=${course.id}" class="btn btn-primary w-100">مشاهدة الكورس</a>
                    </div>
                </div>
            </div>
        `;
    });
}

// Function to load teachers based on filters
function loadTeachers() {
    const teachersContainer = document.getElementById('teachers-container');
    teachersContainer.innerHTML = '';

    teachers.forEach(teacher => {
        teachersContainer.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="card teacher-card text-center h-100">
                    <div class="card-body">
                        <img src="${teacher.image}" alt="${teacher.name}" class="teacher-image">
                        <h3 class="card-title fs-5 fw-bold">${teacher.name}</h3>
                        <p class="card-text text-primary">${teacher.subject}</p>
                        <p class="card-text">${teacher.bio}</p>
                        <a href="teacher-details.html?id=${teacher.id}" class="btn btn-light w-100">عرض التفاصيل</a>
                    </div>
                </div>
            </div>
        `;
    });
}

// Event listeners for filters
document.getElementById('gradeFilter').addEventListener('change', () => {
    loadCourses();
    loadTeachers();
});
document.getElementById('streamFilter').addEventListener('change', () => {
    loadCourses();
    loadTeachers();
});

// Initial load of courses and teachers
loadCourses();
loadTeachers();

// Load all teachers on the teachers page
const allTeachersContainer = document.getElementById('all-teachers-container');
if (allTeachersContainer) {
    teachers.forEach(teacher => {
        allTeachersContainer.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="card teacher-card h-100">
                    <div class="card-body text-center">
                        <img src="${teacher.image}" alt="${teacher.name}" class="teacher-image">
                        <h3 class="card-title fs-4 fw-bold mb-1">${teacher.name}</h3>
                        <p class="card-text text-primary fw-medium mb-3">${teacher.subject}</p>
                        
                        <p class="card-text mb-4">${teacher.bio}</p>
                        
                        <div class="d-flex justify-content-center gap-4 text-muted mb-4">
                            <div class="text-center">
                                <div class="fs-5 fw-bold text-primary">${teacher.courses}</div>
                                <div class="small">كورسات</div>
                            </div>
                            <div class="text-center">
                                <div class="fs-5 fw-bold text-primary">${teacher.students}</div>
                                <div class="small">طالب</div>
                            </div>
                        </div>
                        
                        <div class="d-flex justify-content-center gap-3 mb-4">
                            <a href="${teacher.socialLinks.facebook}" class="text-muted"><i class="fab fa-facebook-f"></i></a>
                            <a href="${teacher.socialLinks.twitter}" class="text-muted"><i class="fab fa-twitter"></i></a>
                            <a href="${teacher.socialLinks.youtube}" class="text-muted"><i class="fab fa-youtube"></i></a>
                        </div>
                        
                        <a href="teacher-details.html?id=${teacher.id}" class="btn btn-primary w-100">عرض الكورسات</a>
                    </div>
                </div>
            </div>
        `;
    });
}

// Handle "Remember Me" checkbox
const rememberMeCheckbox = document.getElementById('remember-me');
if (rememberMeCheckbox) {
    rememberMeCheckbox.addEventListener('change', (event) => {
        if (event.target.checked) {
            alert('تم تفعيل خيار تذكرني');
        } else {
            alert('تم إلغاء خيار تذكرني');
        }
    });
}

// Ensure buttons redirect to the correct pages
document.querySelectorAll('button[onclick]').forEach(button => {
    button.addEventListener('click', (event) => {
        const target = event.target.closest('button');
        if (target && target.getAttribute('onclick')) {
            const url = target.getAttribute('onclick').match(/location\.href='([^']+)'/)[1];
            window.location.href = url;
        }
    });
});

// Handle Dark Mode Toggle Button
const themeToggleBtn = document.getElementById('theme-toggle');
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggleBtn.querySelector('i');
        if (document.body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });
}

// Apply saved theme on load
document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = document.getElementById('theme-toggle')?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
});

// Clear user data on window unload
window.addEventListener('beforeunload', () => {
    localStorage.removeItem('userName');
});

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    const elements = document.querySelectorAll('.animate__animated');
    elements.forEach(element => {
        element.classList.add('animate__fadeIn');
    });
});

// Initialize FAQ accordion
document.addEventListener('DOMContentLoaded', () => {
    const faqAccordion = document.getElementById('faqAccordion');
    if (faqAccordion) {
        const accordionItems = faqAccordion.querySelectorAll('.accordion-item');
        accordionItems.forEach(item => {
            const button = item.querySelector('.accordion-button');
            button.addEventListener('click', () => {
                const collapse = item.querySelector('.accordion-collapse');
                if (collapse.classList.contains('show')) {
                    collapse.classList.remove('show');
                } else {
                    faqAccordion.querySelectorAll('.accordion-collapse').forEach(c => c.classList.remove('show'));
                    collapse.classList.add('show');
                }
            });
        });
    }
});

// تحسين تجربة المستخدم: إظهار رسالة ترحيب عند تسجيل الدخول لأول مرة
document.addEventListener('DOMContentLoaded', function () {
    const userName = localStorage.getItem('userName');
    if (userName && !sessionStorage.getItem('welcomed')) {
        setTimeout(() => {
            alert(`مرحبًا بك في منصة Masar يا ${userName}!`);
        }, 500);
        sessionStorage.setItem('welcomed', '1');
    }
});

// تحسين تجربة التنقل: تمرير سلس عند الضغط على روابط التنقل الداخلية
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// تحسين واجهة عرض المزيد/أقل للمواد في كروت الصفوف
function toggleSubjects(button) {
    const moreSubjects = button.previousElementSibling.querySelector('.more-subjects');
    if (!moreSubjects) return;
    if (moreSubjects.style.display === 'block') {
        moreSubjects.style.display = 'none';
        button.innerHTML = 'عرض المزيد <i class="fas fa-arrow-down ms-2"></i>';
    } else {
        moreSubjects.style.display = 'block';
        button.innerHTML = 'إخفاء <i class="fas fa-arrow-up ms-2"></i>';
    }
}

// تحسين تجربة الدارك مود: إضافة انتقال سلس للألوان
document.addEventListener('DOMContentLoaded', function () {
    document.body.style.transition = 'background 0.3s, color 0.3s';
});

// زر عرض المزيد للمواد في كروت الصفوف
function toggleSubjects(btn) {
    const more = btn.parentElement.querySelector('.more-subjects');
    if (!more) return;
    if (more.style.display === 'block') {
        more.style.display = 'none';
        btn.innerHTML = 'عرض المزيد <i class="fas fa-arrow-down ms-2"></i>';
    } else {
        more.style.display = 'block';
        btn.innerHTML = 'إخفاء <i class="fas fa-arrow-up ms-2"></i>';
    }
}

// فلترة كروت الصفوف حسب الصف والشعبة
document.addEventListener('DOMContentLoaded', function () {
    const gradeFilter = document.getElementById('gradeFilter');
    const streamFilter = document.getElementById('streamFilter');
    const cards = document.querySelectorAll('.grade-card');
    function filterCards() {
        const grade = gradeFilter.value;
        const stream = streamFilter.value;
        cards.forEach(card => {
            const cardGrade = card.getAttribute('data-grade');
            const cardStream = card.getAttribute('data-stream');
            let show = true;
            if (grade !== 'all' && cardGrade !== grade) show = false;
            if (stream !== 'all' && cardStream !== 'all' && cardStream !== stream) show = false;
            card.style.display = show ? '' : 'none';
        });
    }
    gradeFilter.addEventListener('change', filterCards);
    streamFilter.addEventListener('change', filterCards);
});

// تحديث السنة تلقائياً في الفوتر
document.addEventListener('DOMContentLoaded', function () {
    var yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});

// Handle Grade and Stream Filter
const gradeFilter = document.getElementById('gradeFilter');
const streamFilter = document.getElementById('streamFilter');
const gradeCardsContainer = document.getElementById('gradeCardsContainer');
const gradeCards = gradeCardsContainer.getElementsByClassName('grade-card');

function filterCards() {
    const selectedGrade = gradeFilter.value;
    const selectedStream = streamFilter.value;

    for (let card of gradeCards) {
        const cardGrade = card.getAttribute('data-grade');
        const cardStream = card.getAttribute('data-stream');

        if ((selectedGrade === 'all' || selectedGrade === cardGrade) &&
            (selectedStream === 'all' || selectedStream === cardStream)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    }
}

gradeFilter.addEventListener('change', filterCards);
streamFilter.addEventListener('change', filterCards);

// وظيفة: تحديث الهيدر ليظهر شريط الملف الشخصي بعد تسجيل الدخول في جميع الصفحات
function renderProfileBar() {
    const studentProfile = JSON.parse(localStorage.getItem('studentProfile') || '{}');
    const headerAuthArea = document.getElementById('header-auth-area');
    if (!headerAuthArea) return;
    if (studentProfile && studentProfile.name) {
        // إذا كان الأدمن
        if (studentProfile.email === 'radyahmed117@gmail.com') {
            headerAuthArea.innerHTML = `
                <div class="dropdown">
                    <a class="d-flex align-items-center gap-2 nav-link dropdown-toggle" href="#" id="profileMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="./img/admin.png" alt="صورة الأدمن" class="rounded-circle border border-2 border-danger shadow" width="36" height="36" style="object-fit:cover;">
                        <span class="fw-bold text-danger">${studentProfile.name} (مدير)</span>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow" aria-labelledby="profileMenu" style="min-width:220px;">
                        <li>
                            <div class="dropdown-item text-center py-3">
                                <img src="./img/admin.png" alt="صورة الأدمن" class="rounded-circle border border-2 border-danger shadow mb-2" width="60" height="60" style="object-fit:cover;">
                                <div class="fw-bold">${studentProfile.name}</div>
                                <div class="small text-muted">${studentProfile.email || ''}</div>
                                <div class="small text-danger">مدير النظام</div>
                            </div>
                        </li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item text-danger" href="logout.php"><i class="fas fa-sign-out-alt me-2"></i> تسجيل الخروج</a></li>
                    </ul>
                </div>
            `;
        } else {
            headerAuthArea.innerHTML = `
                <div class="dropdown">
                    <a class="d-flex align-items-center gap-2 nav-link dropdown-toggle" href="#" id="profileMenu" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="${studentProfile.avatar || './img/user.png'}" alt="صورة مصغرة" class="rounded-circle border border-2 border-primary shadow" width="36" height="36" style="object-fit:cover;">
                        <span class="fw-bold text-primary">${studentProfile.name}</span>
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end shadow" aria-labelledby="profileMenu" style="min-width:220px;">
                        <li>
                            <div class="dropdown-item text-center py-3">
                                <img src="${studentProfile.avatar || './img/user.png'}" alt="صورة حسابي" class="rounded-circle border border-2 border-primary shadow mb-2" width="60" height="60" style="object-fit:cover;">
                                <div class="fw-bold">${studentProfile.name}</div>
                                <div class="small text-muted">${studentProfile.email || ''}</div>
                                <div class="small text-muted">${studentProfile.grade ? 'الصف: ' + studentProfile.grade : ''} ${studentProfile.stream ? ' - الشعبة: ' + studentProfile.stream : ''}</div>
                                <div class="small text-muted">${studentProfile.phone ? 'الهاتف: ' + studentProfile.phone : ''}</div>
                            </div>
                        </li>
                        <li><hr class="dropdown-divider"></li>
                        <li>
                            <a class="dropdown-item d-flex align-items-center gap-2" href="student-dashboard.html">
                                <i class="fas fa-id-badge text-primary"></i> لوحة التحكم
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
        }
    } else {
        headerAuthArea.innerHTML = `
            <div class="me-3" id="user-name-container" style="display: none;">
                <span class="fw-bold text-primary" id="user-name"></span>
            </div>
            <button class="btn btn-outline-primary me-2" id="login-btn" onclick="location.href='login.html'">تسجيل الدخول</button>
            <button class="btn btn-primary" id="register-btn" onclick="location.href='register.html'">إنشاء حساب</button>
        `;
    }
}

// تحديث شريط الملف الشخصي عند تحميل الصفحة وأي تغيير في بيانات المستخدم
document.addEventListener('DOMContentLoaded', renderProfileBar);
window.addEventListener('storage', function (e) {
    if (
        e.key === 'userName' ||
        e.key === 'userEmail' ||
        e.key === 'studentProfile'
    ) {
        renderProfileBar();
    }
});

// تسجيل الدخول: حفظ بيانات المستخدم وتحديث الهيدر وتخزين الحساب في قاعدة بيانات المستخدمين
function loginUser(name, email) {
    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('studentProfile', JSON.stringify({
        name: name,
        email: email,
        avatar: './img/user.png'
    }));

    // إضافة الحساب إلى قاعدة بيانات جميع المستخدمين
    let users = JSON.parse(localStorage.getItem('usersDB') || '[]');
    if (!users.some(u => u.email === email)) {
        users.push({
            name: name,
            email: email,
            avatar: './img/user.png',
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('usersDB', JSON.stringify(users));
    }

    renderProfileBar();
    window.location.href = 'dachboard.html';
}

// تسجيل حساب جديد: نفس فكرة loginUser (للاستخدام في صفحة التسجيل)
function registerUser(name, email) {
    loginUser(name, email);
}

// تسجيل الخروج: حذف بيانات المستخدم وتحديث الهيدر
function logoutUser() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userGrade');
    localStorage.removeItem('studentProfile');
    localStorage.removeItem('studentAvatar');
    window.location.href = 'login.html';
}

// تفعيل زر تسجيل الخروج في الهيدر (في جميع الصفحات)
document.addEventListener('DOMContentLoaded', function () {
    document.body.addEventListener('click', function (e) {
        const logoutBtn = e.target.closest('#header-logout-link');
        if (logoutBtn) {
            e.preventDefault();
            if (confirm('هل تريد تسجيل الخروج؟')) {
                logoutUser();
            }
        }
    });
});

// مزامنة الهيدر تلقائياً بين جميع الصفحات والتبويبات عند تغيير بيانات المستخدم
window.addEventListener('storage', function (e) {
    if (
        e.key === 'userName' ||
        e.key === 'userEmail' ||
        e.key === 'studentProfile'
    ) {
        renderProfileBar();
    }
});

// مثال: تفعيل تسجيل الدخول من صفحة login/register (يمكنك تخصيصه حسب نموذجك)
document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            const name = email.split('@')[0] || 'طالب';
            loginUser(name, email);
        });
    }
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            registerUser(name, email);
        });
    }
});

// وظيفة: إعادة توجيه المستخدم للوحة التحكم إذا كان مسجلاً الدخول بالفعل (فقط لصفحات login/register)
function redirectIfLoggedIn() {
    const userName = localStorage.getItem('userName');
    const isDashboard = window.location.pathname.endsWith('dachboard.html');
    const isLogin = window.location.pathname.endsWith('login.html');
    const isRegister = window.location.pathname.endsWith('register.html');
    if (userName && (isLogin || isRegister)) {
        window.location.href = 'dachboard.html';
    }
}

// وظيفة: إعادة توجيه المستخدم إلى صفحة تسجيل الدخول إذا لم يكن مسجلاً الدخول (لصفحات تتطلب تسجيل دخول)
function requireLoginForProtectedPages() {
    const userName = localStorage.getItem('userName');
    const protectedPages = [
        'dachboard.html',
        'course-details.html',
        'quize.html'
    ];
    const currentPage = window.location.pathname.split('/').pop();
    if (protectedPages.includes(currentPage) && !userName) {
        window.location.href = 'login.html';
    }
}

// وظيفة: حماية لوحة تحكم المدير
function requireAdminForAdminDashboard() {
    const currentPage = window.location.pathname.split('/').pop();
    if (currentPage === 'admindashboard.html') {
        const userEmail = localStorage.getItem('userEmail');
        if (userEmail !== 'radyahmed117@gmail.com') {
            window.location.href = 'login.html';
        }
    }
}

// وظيفة: تحسين تجربة المستخدم
function showWelcomeMessage() {
    const userName = localStorage.getItem('userName');
    if (userName && !sessionStorage.getItem('welcomed')) {
        setTimeout(() => {
            alert(`مرحباً بك يا ${userName} في منصة Masar!`);
            sessionStorage.setItem('welcomed', '1');
        }, 700);
    }
}

// وظيفة: تحسين البحث في الهيدر
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('header-search-input');
    const searchResults = document.getElementById('header-search-results');
    if (searchInput && searchResults) {
        searchInput.addEventListener('input', function () {
            const val = searchInput.value.trim();
            if (!val) {
                searchResults.style.display = 'none';
                searchResults.innerHTML = '';
                return;
            }
            // بحث في الكورسات والمدرسين
            let results = [];
            courses.forEach(c => {
                if (c.title.includes(val) || c.teacher.includes(val)) {
                    results.push(`<a href="course-details.html?id=${c.id}" class="list-group-item list-group-item-action">${c.title} - ${c.teacher}</a>`);
                }
            });
            teachers.forEach(t => {
                if (t.name.includes(val) || t.subject.includes(val)) {
                    results.push(`<a href="teacher-details.html?id=${t.id}" class="list-group-item list-group-item-action">${t.name} - ${t.subject}</a>`);
                }
            });
            if (results.length) {
                searchResults.innerHTML = results.join('');
                searchResults.style.display = '';
            } else {
                searchResults.innerHTML = '<div class="list-group-item text-muted text-center">لا يوجد نتائج</div>';
                searchResults.style.display = '';
            }
        });
        document.addEventListener('click', function (e) {
            if (!searchResults.contains(e.target) && e.target !== searchInput) {
                searchResults.style.display = 'none';
            }
        });
    }
});

// وظيفة: تحسين تجربة الدارك مود
document.addEventListener('DOMContentLoaded', function () {
    document.body.style.transition = 'background 0.3s, color 0.3s';
});

// وظيفة: تحديث السنة تلقائياً في الفوتر
document.addEventListener('DOMContentLoaded', function () {
    var yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
});

// ====== Auth Header Logic (Login State Persistence) ======
document.addEventListener('DOMContentLoaded', function () {
    const authArea = document.getElementById('header-auth-area');
    const userNameContainer = document.getElementById('user-name-container');
    const userNameSpan = document.getElementById('user-name');
    // Remove any previous profile image
    let oldImg = document.getElementById('user-profile-img');
    if (oldImg) oldImg.remove();
    // Remove any previous logout button
    let oldLogout = document.getElementById('logout-btn');
    if (oldLogout) oldLogout.remove();

    // Get user from localStorage
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.username) {
        // Hide login/signup
        document.getElementById('login-btn').style.display = 'none';
        document.getElementById('register-btn').style.display = 'none';
        // Show username
        userNameContainer.style.display = 'inline-block';
        userNameSpan.textContent = user.username;
        // Add profile image if available
        if (user.profileImg) {
            const img = document.createElement('img');
            img.src = user.profileImg;
            img.alt = 'Profile';
            img.id = 'user-profile-img';
            img.style.width = '32px';
            img.style.height = '32px';
            img.style.objectFit = 'cover';
            img.style.borderRadius = '50%';
            img.style.marginLeft = '8px';
            userNameContainer.prepend(img);
        }
        // Add logout button
        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-outline-danger ms-2';
        logoutBtn.id = 'logout-btn';
        logoutBtn.textContent = 'تسجيل الخروج';
        logoutBtn.onclick = function () {
            localStorage.removeItem('user');
            location.reload();
        };
        authArea.appendChild(logoutBtn);
    } else {
        // Not logged in
        document.getElementById('login-btn').style.display = '';
        document.getElementById('register-btn').style.display = '';
        userNameContainer.style.display = 'none';
    }
});

// وظيفة: تفعيل جميع الوظائف عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    renderProfileBar();
    requireLoginForProtectedPages();
    requireAdminForAdminDashboard();
    showWelcomeMessage();
});
localStorage.setItem('user', JSON.stringify({
    username: 'اسم المستخدم',
    profileImg: 'رابط أو base64 للصورة' // يمكن تركها فارغة إذا لم توجد صورة
}));

// ====== فيتشرز البحث والتصنيف في صفحة الكورسات ======
document.addEventListener('DOMContentLoaded', function () {
    // بحث الكورسات
    const searchInput = document.getElementById('courseSearch');
    const subjectFilter = document.getElementById('subjectFilter');
    const courseSections = document.querySelectorAll('section');

    function filterCourses() {
        const search = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const subject = subjectFilter ? subjectFilter.value : '';
        courseSections.forEach(section => {
            const title = section.querySelector('h2');
            if (!title) return;
            const sectionText = title.textContent.trim().toLowerCase();
            let show = true;
            if (subject && !sectionText.includes(subject)) show = false;
            if (search && !sectionText.includes(search)) show = false;
            section.style.display = show ? '' : 'none';
        });
    }
    if (searchInput) searchInput.addEventListener('input', filterCourses);
    if (subjectFilter) subjectFilter.addEventListener('change', filterCourses);

    // زر العودة لأعلى الصفحة
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            backToTop.style.display = 'block';
        } else {
            backToTop.style.display = 'none';
        }
    });
    if (backToTop) {
        backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});



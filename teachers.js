// This file contains additional JavaScript for the teachers page
// It's already included in the main script.js file, but you can add more specific functionality here

// For example, you could add filtering functionality for teachers by subject
document.addEventListener('DOMContentLoaded', function() {
    // بيانات المدرسين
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
        },
        {
            id: 8,
            name: "أ. أحمد علي",
            subject: "اللغة العربية",
            image: "./img/ar.jpg",
            bio: "مدرس لغة عربية للثانوية العامة بخبرة 12 سنوات، حاصل على ماجستير في تدريس اللغة العربية، ويتميز بأسلوب تدريس مبسط ومبتكر.",
            courses: 5,
            students: 1300,
            socialLinks: {
                facebook: "#",
                twitter: "#",
                youtube: "#"
            }
        },
        {
            id: 9,
            name: "أ. علي محمد",
            subject: "اللغة الإنجليزية",
            image: "./img/en.jpg",
            bio: "مدرسة لغة إنجليزية للثانوية العامة بخبرة 9 سنوات، حاصلة على ماجستير في تدريس اللغة الإنجليزية، وتتميز بأسلوب تدريس مبسط ومبتكر.",
            courses: 4,
            students: 1150,
            socialLinks: {
                facebook: "#",
                twitter: "#",
                youtube: "#"
            }
        },
        {
            id: 10,
            name: "أ. خالد عبد الله",
            subject: "الكيمياء",
            image: "./img/k.png",
            bio: "مدرس كيمياء للثانوية العامة بخبرة 11 سنوات، حاصل على ماجستير في تدريس الكيمياء، ويتميز بأسلوب تدريس مبسط ومبتكر.",
            courses: 4,
            students: 1200,
            socialLinks: {
                facebook: "#",
                twitter: "#",
                youtube: "#"
            }
        },
        {
            id: 11,
            name: "أ. سمير محمود",
            subject: "الفيزياء",
            image: "./img/f.jpg",
            bio: "مدرس فيزياء للثانوية العامة بخبرة 13 سنوات، حاصل على ماجستير في تدريس الفيزياء، ويتميز بأسلوب تدريس مبسط ومبتكر.",
            courses: 5,
            students: 1350,
            socialLinks: {
                facebook: "#",
                twitter: "#",
                youtube: "#"
            }
        },
        {
            id: 12,
            name: "أ.احمد  علي",
            subject: "الأحياء",
            image: "./img/aa.jpg",
            bio: "مدرسة أحياء للثانوية العامة بخبرة 8 سنوات، حاصلة على ماجستير في تدريس الأحياء، وتتميز بأسلوب تدريس مبسط ومبتكر.",
            courses: 3,
            students: 1000,
            socialLinks: { 
                facebook: "#",
                twitter: "#",
                youtube: "#"
            }
        }
    ];

    // إنشاء فلتر المواد
    const filterContainer = document.createElement('div');
    filterContainer.className = 'mb-4 text-center';
    filterContainer.innerHTML = `
        <div class="btn-group" role="group">
            <button type="button" class="btn btn-outline-primary active" data-filter="all">الكل</button>
            <button type="button" class="btn btn-outline-primary" data-filter="الرياضيات">الرياضيات</button>
            <button type="button" class="btn btn-outline-primary" data-filter="الفيزياء">الفيزياء</button>
            <button type="button" class="btn btn-outline-primary" data-filter="اللغة العربية">اللغة العربية</button>
            <button type="button" class="btn btn-outline-primary" data-filter="الكيمياء">الكيمياء</button>
        </div>
    `;

    // إدراج الفلتر قبل قائمة المدرسين
    const teachersContainer = document.getElementById('all-teachers-container');
    if (teachersContainer) {
        teachersContainer.parentNode.insertBefore(filterContainer, teachersContainer);

        // استخراج المواد الفريدة من بيانات المدرسين
        const uniqueSubjects = [...new Set(teachers.map(t => t.subject))];
        const filterGroup = filterContainer.querySelector('.btn-group');
        uniqueSubjects.forEach(subject => {
            if (!filterGroup.querySelector(`[data-filter="${subject}"]`)) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn btn-outline-primary';
                btn.setAttribute('data-filter', subject);
                btn.textContent = subject;
                filterGroup.appendChild(btn);
            }
        });

        // تفعيل الفلترة
        const filterButtons = filterContainer.querySelectorAll('[data-filter]');
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const filter = button.dataset.filter;
                const teacherCards = document.querySelectorAll('.teacher-card');
                teacherCards.forEach(card => {
                    const subject = card.querySelector('.text-primary').textContent;
                    card.parentElement.style.display = (filter === 'all' || subject === filter) ? 'block' : 'none';
                });
            });
        });
    }

    // عرض المدرسين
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
                        <div class="d-flex justify-content-center gap-3 mb-4">
                            <a href="${teacher.socialLinks.facebook}" class="text-muted"><i class="fab fa-facebook-f"></i></a>
                            <a href="${teacher.socialLinks.twitter}" class="text-muted"><i class="fab fa-twitter"></i></a>
                            <a href="${teacher.socialLinks.youtube}" class="text-muted"><i class="fab fa-youtube"></i></a>
                        </div>
                        <a href="teacher-details.html?id=${teacher.id}" class="btn btn-light w-100">عرض التفاصيل</a>
                    </div>
                </div>
            </div>
        `;
    });
});

// Enable dark mode toggle functionality
document.getElementById('theme-toggle').addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
  const icon = this.querySelector('i');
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

// Apply saved theme on page load
document.addEventListener('DOMContentLoaded', function() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    const icon = document.getElementById('theme-toggle')?.querySelector('i');
    if (icon) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    }
  }

  // Apply dark mode styles to specific sections
  document.querySelectorAll('section.bg-light, section.bg-white').forEach(section => {
    section.classList.toggle('dark-mode', savedTheme === 'dark');
  });

  document.getElementById('theme-toggle').addEventListener('click', function() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    document.querySelectorAll('section.bg-light, section.bg-white').forEach(section => {
      section.classList.toggle('dark-mode', isDarkMode);
    });
  });
});

// Add interactivity for search and filter
document.getElementById('search-btn').addEventListener('click', function() {
  const searchQuery = document.getElementById('teacher-search').value.toLowerCase();
  const teacherCards = document.querySelectorAll('.teacher-card');
  teacherCards.forEach(card => {
    const teacherName = card.querySelector('.card-title').textContent.toLowerCase();
    card.style.display = teacherName.includes(searchQuery) ? '' : 'none';
  });
});

document.getElementById('subject-filter').addEventListener('change', function() {
  const selectedSubject = this.value;
  const teacherCards = document.querySelectorAll('.teacher-card');
  teacherCards.forEach(card => {
    const teacherSubject = card.querySelector('.card-text.text-primary').textContent;
    card.style.display = (selectedSubject === 'all' || teacherSubject === selectedSubject) ? '' : 'none';
  });
});
  // Enable dark mode toggle functionality
      document.getElementById('theme-toggle').addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const icon = this.querySelector('i');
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

      // Apply saved theme on page load
      document.addEventListener('DOMContentLoaded', function() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
          document.body.classList.add('dark-mode');
          const icon = document.getElementById('theme-toggle').querySelector('i');
          icon.classList.remove('fa-moon');
          icon.classList.add('fa-sun');
        }
      });

      // تفعيل الدارك مود تلقائياً إذا كان محفوظاً
      document.addEventListener('DOMContentLoaded', function () {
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

      // Add interactivity for search and filter
      document.getElementById('search-btn').addEventListener('click', function() {
        const searchQuery = document.getElementById('teacher-search').value.toLowerCase();
        const teacherCards = document.querySelectorAll('.teacher-card');
        teacherCards.forEach(card => {
          const teacherName = card.querySelector('.card-title').textContent.toLowerCase();
          card.style.display = teacherName.includes(searchQuery) ? '' : 'none';
        });
      });

      document.getElementById('subject-filter').addEventListener('change', function() {
        const selectedSubject = this.value;
        const teacherCards = document.querySelectorAll('.teacher-card');
        teacherCards.forEach(card => {
          const teacherSubject = card.querySelector('.card-text.text-primary').textContent;
          card.style.display = (selectedSubject === 'all' || teacherSubject === selectedSubject) ? '' : 'none';
        });
      });

      // Apply dark mode styles to specific sections
      document.addEventListener('DOMContentLoaded', function() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
          document.querySelectorAll('section.bg-light, section.bg-white').forEach(section => {
            section.classList.add('dark-mode');
          });
        }

        document.getElementById('theme-toggle').addEventListener('click', function() {
          const isDarkMode = document.body.classList.toggle('dark-mode');
          document.querySelectorAll('section.bg-light, section.bg-white').forEach(section => {
            section.classList.toggle('dark-mode', isDarkMode);
          });
        });
      });
    
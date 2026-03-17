// ترتيب وتبسيط كود الدارك مود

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
    function updateDarkModeSections() {
        if (document.body.classList.contains('dark-mode')) {
            document.querySelectorAll('.bg-primary').forEach(el => el.classList.add('text-white'));
            document.querySelectorAll('.card.course-card, .card.teacher-card').forEach(el => el.classList.add('shadow-sm'));
        } else {
            document.querySelectorAll('.bg-primary').forEach(el => el.classList.remove('text-white'));
        }
    }
    updateDarkModeSections();
    const observer = new MutationObserver(updateDarkModeSections);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
});

// تحسين تجربة الدارك مود: إضافة انتقال سلس للألوان
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.transition = 'background 0.3s, color 0.3s';
});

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

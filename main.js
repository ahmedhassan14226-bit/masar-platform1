// main.js: Loads header.html and manages login state for all pages

// 1. Dynamically load header.html into the top of the <body> (removes any existing header first)
function loadHeader() {
  // Remove any existing header (prevents double header)
  const oldHeader = document.querySelector('header.navbar');
  if (oldHeader) oldHeader.remove();
  fetch('header.html')
    .then(res => res.text())
    .then(html => {
      const temp = document.createElement('div');
      temp.innerHTML = html;
      document.body.insertBefore(temp.firstElementChild, document.body.firstChild);
      setupHeaderAuth();
      setupHeaderEvents();
    });
}

// 2. Update header based on login state in localStorage
function setupHeaderAuth() {
  const user = JSON.parse(localStorage.getItem('user'));
  const loginBtn = document.getElementById('login-btn');
  const registerBtn = document.getElementById('register-btn');
  const profileDropdown = document.getElementById('profile-dropdown');
  const profileImg = document.getElementById('profile-img');
  const profileUsername = document.getElementById('profile-username');

  if (user && user.username) {
    loginBtn.style.display = 'none';
    registerBtn.style.display = 'none';
    profileDropdown.classList.remove('d-none');
    profileUsername.textContent = user.username;
    if (user.profileImg) profileImg.src = user.profileImg;
    else profileImg.src = './img/user.png';
  } else {
    loginBtn.style.display = '';
    registerBtn.style.display = '';
    profileDropdown.classList.add('d-none');
    profileUsername.textContent = '';
    profileImg.src = './img/user.png';
  }
}

// 3. Attach events: login, register, logout, dark mode
function setupHeaderEvents() {
  // Login/Signup buttons
  document.getElementById('login-btn').onclick = function() {
    window.location.href = 'login.html';
  };
  document.getElementById('register-btn').onclick = function() {
    window.location.href = 'register.html';
  };
  // Logout
  document.getElementById('logout-btn').onclick = function(e) {
    e.preventDefault();
    localStorage.removeItem('user');
    loadHeader();
  };
  // Dark mode toggle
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
    // Apply saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.classList.add('dark-mode');
      const icon = themeToggleBtn.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      }
    }
  }
}

// 4. Load header on every page
window.addEventListener('DOMContentLoaded', loadHeader);
// 5. Also update header if localStorage changes (multi-tab sync)
window.addEventListener('storage', function(e) {
  if (e.key === 'user') loadHeader();
});

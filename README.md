# Masar Platform (منصة مسار التعليمية)

## 📚 Project Description
Masar Platform is a comprehensive educational platform for Egyptian high school students (ثانوية عامة), offering structured courses, practice tests, dashboards, and AI-powered assistance—all in one place. The platform is designed to help students excel by providing free and paid courses, teacher directories, interactive dashboards, and smart recommendations.

---

## 🏗️ Project Structure

```
masar-platform/
│
├── public/
│   ├── assets/
│   │   ├── css/
│   │   ├── js/
│   │   ├── images/
│   │   ├── videos/
│   │   └── fonts/
│   └── uploads/
│
├── src/
│   ├── frontend/
│   │   ├── views/
│   │   └── components/
│   ├── backend/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   └── ai/
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── README.md
└── .gitignore
```

---

## 🚀 Main Features
- Free and paid courses (YouTube integration)
- Smart course recommendations (AI-powered)
- Teacher directory and profiles
- Practice tests and instant feedback
- Student and admin dashboards
- Homework and certificate management
- Messaging and notifications
- Responsive design with dark mode
- WhatsApp and AI assistant integration
- SEO and performance optimizations
- Modular, scalable codebase

---

## 🛠️ Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd masar-platform
   ```
2. **Install dependencies:**
   - For PHP backend: Make sure you have PHP 8+ and Composer installed.
   - For MySQL: Import `database/schema.sql` into your MySQL server.
3. **Configure environment:**
   - Update database credentials in `src/backend/models/db.php` or `.env`.
4. **Run the project locally:**
   - For PHP: `php -S localhost:8000 -t public`
   - Or use XAMPP/WAMP and place the project in `htdocs`.
5. **Start developing!**

---

## 🤝 Contribution Guidelines
- Fork the repo and create a new branch for each feature.
- Write clear, well-documented code.
- Add tests for new features.
- Submit pull requests with detailed descriptions.

---

## 📧 Support
For questions or support, open an issue or contact the project maintainer.

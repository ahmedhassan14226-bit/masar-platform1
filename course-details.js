// Get course ID from URL
const urlParams = new URLSearchParams(window.location.search);
const courseId = parseInt(urlParams.get('id')) || 1;

// Sample course data - in a real app, this would come from an API or database
const courseDetails = {
    id: courseId,
    title: courseId === 1 ? "الرياضيات للثانوية العامة" : "الفيزياء للثانوية العامة",
    teacher: courseId === 1 ? "أ. محمد أحمد" : "د. سمير محمود",
    description: courseId === 1 
        ? "شرح كامل لمنهج الرياضيات للثانوية العامة يشمل الجبر والهندسة والتفاضل والتكامل. يتميز هذا الكورس بتبسيط المفاهيم الرياضية المعقدة وتقديمها بطريقة سهلة الفهم مع الكثير من الأمثلة والتمارين التي تساعد الطالب على إتقان المادة." 
        : "شرح مفصل لمنهج الفيزياء للثانوية العامة مع تجارب عملية وحل مسائل. يغطي هذا الكورس جميع أجزاء منهج الفيزياء للثانوية العامة بطريقة مبسطة ومنظمة، مع التركيز على فهم القوانين الفيزيائية وتطبيقاتها في الحياة اليومية.",
    image: courseId === 1 
        ? "https://placehold.co/800x400/2563eb/FFF?text=الرياضيات" 
        : "https://placehold.co/800x400/2563eb/FFF?text=الفيزياء",
    lessons: [
        {
            id: 1,
            title: "مقدمة في المنهج",
            duration: "15:30",
            videoUrl: "#",
            completed: true,
        },
        {
            id: 2,
            title: "الدرس الأول",
            duration: "42:15",
            videoUrl: "#",
            completed: true,
        },
        {
            id: 3,
            title: "الدرس الثاني",
            duration: "38:45",
            videoUrl: "#",
            completed: false,
        },
        {
            id: 4,
            title: "الدرس الثالث",
            duration: "51:20",
            videoUrl: "#",
            completed: false,
        },
        {
            id: 5,
            title: "الدرس الرابع",
            duration: "47:10",
            videoUrl: "#",
            completed: false,
        },
    ],
    quizzes: [
        {
            id: 1,
            lessonId: 2,
            questions: [
                {
                    id: 1,
                    question: courseId === 1 
                        ? "ما هي النتيجة الصحيحة للعملية 5 × (3 + 2)؟" 
                        : "ما هي وحدة قياس القوة في النظام الدولي؟",
                    options: courseId === 1 
                        ? ["10", "15", "25", "30"] 
                        : ["واط", "جول", "نيوتن", "باسكال"],
                    correctAnswer: courseId === 1 ? 1 : 2,
                },
                {
                    id: 2,
                    question: courseId === 1 
                        ? "ما هو الجذر التربيعي للعدد 144؟" 
                        : "ما هو قانون نيوتن الثاني للحركة؟",
                    options: courseId === 1 
                        ? ["12", "14", "16", "18"] 
                        : ["القوة = الكتلة × التسارع", "الطاقة = الكتلة × مربع سرعة الضوء", "لكل فعل رد فعل مساوٍ له في المقدار ومضاد له في الاتجاه", "الجسم يبقى على حالته ما لم تؤثر عليه قوة خارجية"],
                    correctAnswer: courseId === 1 ? 0 : 0,
                },
                {
                    id: 3,
                    question: courseId === 1 
                        ? "إذا كان س + ص = 10 و س - ص = 4، فما قيمة س؟" 
                        : "ما هي وحدة قياس الطاقة في النظام الدولي؟",
                    options: courseId === 1 
                        ? ["3", "5", "7", "9"] 
                        : ["واط", "جول", "نيوتن", "أمبير"],
                    correctAnswer: courseId === 1 ? 2 : 1,
                },
            ],
        },
    ],
};

// Load course details
document.getElementById('course-title').textContent = courseDetails.title;
document.getElementById('course-teacher').textContent = courseDetails.teacher;
document.getElementById('course-description').textContent = courseDetails.description;

// Set default active lesson
let activeLesson = courseDetails.lessons[0];
document.getElementById('current-lesson-title').textContent = activeLesson.title;
document.getElementById('lesson-title').textContent = activeLesson.title;

// Check if there's a quiz for the active lesson
const hasQuiz = courseDetails.quizzes.some(quiz => quiz.lessonId === activeLesson.id);
const showQuizBtn = document.getElementById('show-quiz-btn');
showQuizBtn.style.display = hasQuiz ? 'block' : 'none';

// Load lessons list
const lessonsList = document.getElementById('lessons-list');
courseDetails.lessons.forEach((lesson, index) => {
    const lessonItem = document.createElement('button');
    lessonItem.className = `list-group-item list-group-item-action d-flex justify-content-between align-items-center ${index === 0 ? 'active' : ''}`;
    lessonItem.innerHTML = `
        <div>
            <i class="fas ${lesson.completed ? 'fa-check-circle text-success' : 'fa-play-circle text-muted'}"></i>
            ${lesson.title}
        </div>
        <span class="text-muted small">${lesson.duration}</span>
    `;
    
    lessonItem.addEventListener('click', () => {
        // Update active lesson
        document.querySelectorAll('.list-group-item').forEach(item => {
            item.classList.remove('active');
        });
        lessonItem.classList.add('active');
        
        activeLesson = lesson;
        document.getElementById('current-lesson-title').textContent = activeLesson.title;
        document.getElementById('lesson-title').textContent = activeLesson.title;
        
        // Hide quiz and show video
        document.getElementById('video-container').classList.remove('d-none');
        document.getElementById('quiz-container').classList.add('d-none');
        
        // Check if there's a quiz for this lesson
        const hasQuiz = courseDetails.quizzes.some(quiz => quiz.lessonId === activeLesson.id);
        showQuizBtn.style.display = hasQuiz ? 'block' : 'none';
    });
    
    lessonsList.appendChild(lessonItem);
});

// Quiz functionality
const showQuizButton = document.getElementById('show-quiz-btn');
const quizContainer = document.getElementById('quiz-container');
const videoContainer = document.getElementById('video-container');
const backToLessonButton = document.getElementById('back-to-lesson-btn');
const submitQuizButton = document.getElementById('submit-quiz-btn');
const quizLessonTitle = document.getElementById('quiz-lesson-title');
const quizQuestions = document.getElementById('quiz-questions');

// Show quiz
showQuizButton.addEventListener('click', () => {
    videoContainer.classList.add('d-none');
    quizContainer.classList.remove('d-none');
    quizLessonTitle.textContent = activeLesson.title;
    
    // Find quiz for current lesson
    const currentQuiz = courseDetails.quizzes.find(quiz => quiz.lessonId === activeLesson.id);
    
    if (currentQuiz) {
        // Clear previous questions
        quizQuestions.innerHTML = '';
        
        // Load quiz questions
        currentQuiz.questions.forEach((question, qIndex) => {
            const questionElement = document.createElement('div');
            questionElement.className = 'mb-4';
            questionElement.innerHTML = `
                <h4 class="fs-5 fw-semibold mb-3">${qIndex + 1}. ${question.question}</h4>
                <div class="quiz-options" data-question="${question.id}">
                    ${question.options.map((option, oIndex) => `
                        <div class="quiz-option" data-index="${oIndex}">
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="question-${question.id}" id="option-${question.id}-${oIndex}">
                                <label class="form-check-label" for="option-${question.id}-${oIndex}">
                                    ${option}
                                </label>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="feedback mt-2 d-none"></div>
            `;
            
            quizQuestions.appendChild(questionElement);
        });
        
        // Add click event to quiz options
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', () => {
                const questionId = option.parentElement.dataset.question;
                const optionIndex = option.dataset.index;
                
                // Select the radio input
                const radioInput = option.querySelector('input[type="radio"]');
                radioInput.checked = true;
                
                // Mark as selected
                document.querySelectorAll(`.quiz-options[data-question="${questionId}"] .quiz-option`).forEach(opt => {
                    opt.classList.remove('selected');
                });
                option.classList.add('selected');
            });
        });
    }
});

// Back to lesson
backToLessonButton.addEventListener('click', () => {
    quizContainer.classList.add('d-none');
    videoContainer.classList.remove('d-none');
});

// Submit quiz
submitQuizButton.addEventListener('click', () => {
    const currentQuiz = courseDetails.quizzes.find(quiz => quiz.lessonId === activeLesson.id);
    
    if (currentQuiz) {
        let correctAnswers = 0;
        let totalQuestions = currentQuiz.questions.length;
        
        currentQuiz.questions.forEach(question => {
            const questionElement = document.querySelector(`.quiz-options[data-question="${question.id}"]`);
            const selectedOption = questionElement.querySelector('.quiz-option.selected');
            const feedbackElement = questionElement.nextElementSibling;
            
            feedbackElement.classList.remove('d-none');
            
            if (selectedOption) {
                const selectedIndex = parseInt(selectedOption.dataset.index);
                
                // Mark correct and incorrect answers
                questionElement.querySelectorAll('.quiz-option').forEach(option => {
                    const optionIndex = parseInt(option.dataset.index);
                    
                    if (optionIndex === question.correctAnswer) {
                        option.classList.add('correct');
                    } else if (optionIndex === selectedIndex && selectedIndex !== question.correctAnswer) {
                        option.classList.add('incorrect');
                    }
                });
                
                // Show feedback
                if (selectedIndex === question.correctAnswer) {
                    feedbackElement.innerHTML = '<p class="text-success">إجابة صحيحة!</p>';
                    correctAnswers++;
                } else {
                    feedbackElement.innerHTML = `<p class="text-danger">إجابة خاطئة. الإجابة الصحيحة هي: ${question.options[question.correctAnswer]}</p>`;
                }
            } else {
                // No answer selected
                feedbackElement.innerHTML = `<p class="text-warning">لم تختر إجابة. الإجابة الصحيحة هي: ${question.options[question.correctAnswer]}</p>`;
                
                // Mark correct answer
                questionElement.querySelectorAll('.quiz-option').forEach(option => {
                    const optionIndex = parseInt(option.dataset.index);
                    if (optionIndex === question.correctAnswer) {
                        option.classList.add('correct');
                    }
                });
            }
        });
        
        // Show score
        const score = Math.round((correctAnswers / totalQuestions) * 100);
        alert(`نتيجتك: ${score}%\nالإجابات الصحيحة: ${correctAnswers} من ${totalQuestions}`);
        
        // Disable submit button
        submitQuizButton.disabled = true;
        submitQuizButton.textContent = 'تم إرسال الإجابات';
    }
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
    // تطبيق الثيم المحفوظ
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        const icon = document.getElementById('theme-toggle')?.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    // التأكد من ظهور كلاس شرح الصفحة إذا وُجد
    const aboutSection = document.querySelector('.about-course-details-section');
    if (aboutSection) {
        aboutSection.style.display = '';
        aboutSection.classList.remove('d-none');
        aboutSection.classList.add('animate__fadeInDown');
    }
});
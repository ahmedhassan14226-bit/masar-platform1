// بيانات أسئلة تجريبية (يمكنك التوسعة لاحقاً حسب الصف والترم)
const quizzes = {
  grade1: {
    1: { // الترم الأول
      math: [
        { q: "ما نتيجة 5 × 6 ؟", options: ["11", "30", "56", "25"], answer: 1 },
        { q: "ما هو الجذر التربيعي للعدد 49؟", options: ["6", "7", "8", "9"], answer: 1 }
      ],
      physics: [
        { q: "ما وحدة قياس القوة؟", options: ["نيوتن", "جول", "واط", "أوم"], answer: 0 }
      ],
      arabic: [
        { q: "ما جمع كلمة 'كتاب'؟", options: ["كتب", "كتابات", "كاتبون", "كتبة"], answer: 0 }
      ],
      english: [
        { q: "What is the synonym of 'happy'?", options: ["sad", "joyful", "angry", "weak"], answer: 1 }
      ]
    },
    2: { // الترم الثاني
      math: [
        { q: "كم يساوي 12 ÷ 3 ؟", options: ["3", "4", "5", "6"], answer: 1 }
      ],
      physics: [
        { q: "ما هو رمز المقاومة الكهربائية؟", options: ["V", "A", "Ω", "W"], answer: 2 }
      ],
      arabic: [
        { q: "ما ضد كلمة 'سعيد'؟", options: ["حزين", "كبير", "قوي", "سريع"], answer: 0 }
      ],
      english: [
        { q: "Choose the correct verb: He ____ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1 }
      ]
    }
  },
  grade2: {
    1: {
      math: [
        { q: "ما نتيجة 7 + 8 ؟", options: ["14", "15", "16", "17"], answer: 1 }
      ]
    },
    2: {
      math: [
        { q: "ما نتيجة 9 × 2 ؟", options: ["16", "18", "20", "22"], answer: 1 }
      ]
    }
  },
  grade3: {
    1: {
      math: [
        { q: "ما نتيجة 10 × 10 ؟", options: ["100", "90", "110", "120"], answer: 0 }
      ]
    },
    2: {
      math: [
        { q: "ما نتيجة 50 ÷ 2 ؟", options: ["20", "25", "30", "35"], answer: 1 }
      ]
    }
  }
};

// عرض الأسئلة عند اختيار الصف والترم والمادة
document.getElementById('quiz-select-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const grade = document.getElementById('quiz-grade').value;
  const term = document.getElementById('quiz-term').value;
  const subject = document.getElementById('quiz-subject').value;
  const quizArea = document.getElementById('quiz-area');
  const quizQuestions = document.getElementById('quiz-questions');
  const quizResult = document.getElementById('quiz-result');
  const quizProgress = document.getElementById('quiz-progress');
  const quizProgressBar = document.getElementById('quiz-progress-bar');
  quizResult.style.display = 'none';
  quizQuestions.innerHTML = '';
  quizArea.style.display = 'none';
  quizProgress.style.display = 'none';
  document.getElementById('reset-quiz-btn').style.display = 'none';

  if (!grade || !term || !subject || !quizzes[grade] || !quizzes[grade][term] || !quizzes[grade][term][subject]) {
    quizQuestions.innerHTML = '<div class="alert alert-warning text-center">لا توجد أسئلة متاحة لهذا الاختيار حالياً.</div>';
    quizArea.style.display = '';
    return;
  }
  const questions = quizzes[grade][term][subject];
  questions.forEach((q, idx) => {
    let opts = q.options.map((opt, i) =>
      `<div class="form-check mb-2">
        <input class="form-check-input" type="radio" name="q${idx}" id="q${idx}opt${i}" value="${i}" required>
        <label class="form-check-label" for="q${idx}opt${i}">${opt}</label>
      </div>`
    ).join('');
    quizQuestions.innerHTML += `
      <div class="mb-4">
        <div class="fw-bold mb-2">${idx+1}. ${q.q}</div>
        ${opts}
      </div>
    `;
  });
  quizArea.style.display = '';
  quizProgress.style.display = '';
  quizProgressBar.style.width = '0%';
  quizProgressBar.textContent = '0%';
  // تحديث التقدم عند اختيار إجابة
  quizQuestions.querySelectorAll('input[type=radio]').forEach(input => {
    input.addEventListener('change', function() {
      const total = questions.length;
      const answered = quizQuestions.querySelectorAll('input[type=radio]:checked').length;
      const percent = Math.round((answered/total)*100);
      quizProgressBar.style.width = percent + '%';
      quizProgressBar.textContent = percent + '%';
    });
  });
  updateDashboard(subject);
});

// تصحيح الاختبار وعرض النتيجة + حفظ الإحصائيات
document.getElementById('quiz-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const grade = document.getElementById('quiz-grade').value;
  const term = document.getElementById('quiz-term').value;
  const subject = document.getElementById('quiz-subject').value;
  const form = e.target;
  let score = 0;
  if (!quizzes[grade] || !quizzes[grade][term] || !quizzes[grade][term][subject]) return;
  const questions = quizzes[grade][term][subject];
  questions.forEach((q, idx) => {
    const userAns = form['q'+idx].value;
    if (parseInt(userAns) === q.answer) score++;
  });
  const total = questions.length;
  const percent = Math.round((score/total)*100);
  let msg = `<span class="fs-4">درجتك: ${score} من ${total} (${percent}%)</span><br>`;
  if (percent === 100) msg += "<span class='text-success'>ممتاز! إجاباتك كلها صحيحة 👏</span>";
  else if (percent >= 70) msg += "<span class='text-success'>جيد جداً! استمر في المذاكرة 👍</span>";
  else if (percent >= 50) msg += "<span class='text-warning'>جيد، يمكنك التحسن أكثر!</span>";
  else msg += "<span class='text-danger'>حاول مرة أخرى، يمكنك مراجعة الدروس.</span>";
  document.getElementById('quiz-result').innerHTML = msg;
  document.getElementById('quiz-result').style.display = '';
  document.getElementById('reset-quiz-btn').style.display = '';
  document.getElementById('quiz-progress-bar').style.width = '100%';
  document.getElementById('quiz-progress-bar').textContent = '100%';
  window.scrollTo({top: document.getElementById('quiz-result').offsetTop-100, behavior:'smooth'});
  // حفظ النتيجة في localStorage
  const statsKey = 'quiz-stats-' + subject;
  let stats = JSON.parse(localStorage.getItem(statsKey) || '[]');
  stats.push(percent);
  if (stats.length > 10) stats = stats.slice(stats.length-10); // احتفظ بآخر 10 نتائج فقط
  localStorage.setItem(statsKey, JSON.stringify(stats));
  updateDashboard(subject);
  // حفظ الإجابات للمراجعة
  lastAnswers = [];
  questions.forEach((q, idx) => {
    lastAnswers.push({
      question: q.q,
      options: q.options,
      correct: q.answer,
      user: parseInt(form['q'+idx].value)
    });
  });
  document.getElementById('review-answers-btn').style.display = '';
  // مشاركة النتيجة
  document.getElementById('share-result-area').style.display = '';
  document.getElementById('copy-result-btn').onclick = function() {
    const txt = `نتيجتي في اختبار ${getSubjectName(subject)}: ${score} من ${total} (${percent}%) عبر منصة Masar`;
    navigator.clipboard.writeText(txt);
    document.getElementById('copy-result-msg').style.display = '';
    setTimeout(()=>{document.getElementById('copy-result-msg').style.display='none';}, 1500);
  };
  document.getElementById('print-result-area').style.display = '';
  updateRecentQuizzes();
});

// زر إعادة الاختبار
document.getElementById('reset-quiz-btn').addEventListener('click', function() {
  document.getElementById('quiz-area').style.display = 'none';
  document.getElementById('quiz-result').style.display = 'none';
  document.getElementById('quiz-progress').style.display = 'none';
  this.style.display = 'none';
  document.getElementById('quiz-select-form').reset();
});

// لوحة إحصائيات المادة
function updateDashboard(subject) {
  const statsKey = 'quiz-stats-' + subject;
  let stats = JSON.parse(localStorage.getItem(statsKey) || '[]');
  document.getElementById('dashboard-subject').textContent =
    document.querySelector(`#quiz-subject option[value="${subject}"]`)?.textContent || '---';
  document.getElementById('dashboard-attempts').textContent = stats.length;
  document.getElementById('dashboard-best').textContent = stats.length ? Math.max(...stats) + '%' : '---';
  document.getElementById('dashboard-last').textContent = stats.length ? stats[stats.length-1] + '%' : '---';
  document.getElementById('dashboard-avg').textContent = stats.length ? Math.round(stats.reduce((a,b)=>a+b,0)/stats.length) + '%' : '---';
  // رسم بياني بسيط
  const canvas = document.getElementById('dashboardChartCanvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (stats.length) {
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.beginPath();
    stats.forEach((val, i) => {
      const x = 20 + i * ((canvas.width-40)/Math.max(stats.length-1,1));
      const y = canvas.height - (val/100)*(canvas.height-30) - 10;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
      ctx.arc(x, y, 3, 0, 2*Math.PI);
    });
    ctx.stroke();
    ctx.fillStyle = "#2563eb";
    stats.forEach((val, i) => {
      const x = 20 + i * ((canvas.width-40)/Math.max(stats.length-1,1));
      const y = canvas.height - (val/100)*(canvas.height-30) - 10;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2*Math.PI);
      ctx.fill();
    });
  } else {
    ctx.font = "14px Tahoma";
    ctx.fillStyle = "#bbb";
    ctx.fillText("لا يوجد بيانات بعد", 60, 60);
  }
}

// تحديث سجل الاختبارات الأخيرة
function updateRecentQuizzes() {
  const list = document.getElementById('recent-quizzes-list');
  let allStats = [];
  ['math','physics','arabic','english'].forEach(sub => {
    let stats = JSON.parse(localStorage.getItem('quiz-stats-' + sub) || '[]');
    stats.forEach((val, idx) => {
      allStats.push({subject: sub, score: val});
    });
  });
  allStats = allStats.slice(-10).reverse();
  list.innerHTML = allStats.length
    ? allStats.map(s => `<li class="list-group-item d-flex justify-content-between align-items-center">
      <span>${getSubjectName(s.subject)}</span>
      <span class="badge bg-primary">${s.score}%</span>
    </li>`).join('')
    : '<li class="list-group-item text-center text-muted">لا يوجد اختبارات بعد</li>';
}
function getSubjectName(sub) {
  switch(sub) {
    case 'math': return 'الرياضيات';
    case 'physics': return 'الفيزياء';
    case 'arabic': return 'اللغة العربية';
    case 'english': return 'اللغة الإنجليزية';
    default: return sub;
  }
}

// تصدير النتائج
document.getElementById('export-stats-btn').onclick = function() {
  const subject = document.getElementById('quiz-subject').value;
  const statsKey = 'quiz-stats-' + subject;
  let stats = JSON.parse(localStorage.getItem(statsKey) || '[]');
  let csv = 'المادة,النتيجة (%)\n' + stats.map(s => `${getSubjectName(subject)},${s}`).join('\n');
  const blob = new Blob([csv], {type: 'text/csv'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `quiz_stats_${subject}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// حذف جميع النتائج
document.getElementById('clear-stats-btn').onclick = function() {
  const subject = document.getElementById('quiz-subject').value;
  if (confirm('هل أنت متأكد من حذف جميع نتائج هذه المادة؟')) {
    localStorage.removeItem('quiz-stats-' + subject);
    updateDashboard(subject);
    updateRecentQuizzes();
  }
};

// زر مراجعة الإجابات
document.getElementById('review-answers-btn').onclick = function() {
  let html = '<h5 class="mb-3">مراجعة إجاباتك</h5>';
  lastAnswers.forEach((ans, idx) => {
    html += `<div class="mb-3">
      <div class="fw-bold">${idx+1}. ${ans.question}</div>
      <ul class="list-group">` +
      ans.options.map((opt, i) =>
        `<li class="list-group-item${i===ans.correct ? ' list-group-item-success' : ''}${i===ans.user && i!==ans.correct ? ' list-group-item-danger' : ''}">
          ${opt} ${i===ans.correct ? '<i class="fas fa-check text-success"></i>' : ''}${i===ans.user && i!==ans.correct ? '<i class="fas fa-times text-danger"></i>' : ''}
        </li>`
      ).join('') +
      `</ul></div>`;
  });
  const modal = document.createElement('div');
  modal.className = 'modal fade';
  modal.tabIndex = -1;
  modal.innerHTML = `<div class="modal-dialog"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">مراجعة الإجابات</h5>
    <button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
    <div class="modal-body">${html}</div>
  </div></div>`;
  document.body.appendChild(modal);
  const bsModal = new bootstrap.Modal(modal);
  bsModal.show();
  modal.addEventListener('hidden.bs.modal', ()=>modal.remove());
};

// تحديث سجل الاختبارات عند تحميل الصفحة أو تغيير المادة
document.addEventListener('DOMContentLoaded', updateRecentQuizzes);
document.getElementById('quiz-subject').addEventListener('change', updateRecentQuizzes);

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
    
      // إضافة حدث لتفعيل الدارك مود عند الضغط على الزر
      const themeToggleBtn = document.getElementById('theme-toggle');
      if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', function () {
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
// إضافة حدث لتفعيل الدارك مود عند تحميل الصفحة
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

      
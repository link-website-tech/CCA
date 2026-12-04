(() => {
  'use strict';

  const STORAGE_KEY = 'lapcode100_local_progress_v1';

  const ALL_LESSONS = [
    ...(Array.isArray(window.LESSONS_PART_1) ? window.LESSONS_PART_1 : []),
    ...(Array.isArray(window.LESSONS_PART_2) ? window.LESSONS_PART_2 : [])
  ].sort((a, b) => a.id - b.id);

  const TASKS_META = [
    {
      id: 1,
      title: 'Task 1: Nền tảng cấu trúc & liên kết HTML',
      rangeText: 'Bài 1 – Bài 15',
      examScopeText: 'Kiểm tra tích lũy kiến thức từ Bài 1 đến Bài 15',
      startId: 1,
      endId: 15
    },
    {
      id: 2,
      title: 'Task 2: Đa phương tiện, bảng biểu & ngữ nghĩa',
      rangeText: 'Bài 16 – Bài 30',
      examScopeText: 'Kiểm tra tích lũy kiến thức từ Bài 1 đến Bài 30',
      startId: 16,
      endId: 30
    },
    {
      id: 3,
      title: 'Task 3: Biểu mẫu, siêu dữ liệu, trợ năng & SVG',
      rangeText: 'Bài 31 – Bài 45',
      examScopeText: 'Kiểm tra tích lũy kiến thức từ Bài 1 đến Bài 45',
      startId: 31,
      endId: 45
    },
    {
      id: 4,
      title: 'Task 4: Canvas, đo lường, chuẩn hóa & tổng kết',
      rangeText: 'Bài 46 – Bài 60',
      examScopeText: 'Kiểm tra tích lũy kiến thức từ Bài 1 đến Bài 60',
      startId: 46,
      endId: 60
    }
  ];

  function getTodayVnDate() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    const y = parts.find((p) => p.type === 'year')?.value || '2026';
    const m = parts.find((p) => p.type === 'month')?.value || '01';
    const d = parts.find((p) => p.type === 'day')?.value || '01';
    return `${y}-${m}-${d}`;
  }

  function getYesterdayDateStr(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    dt.setUTCDate(dt.getUTCDate() - 1);
    return dt.toISOString().slice(0, 10);
  }

  function loadLocalState() {
    const fallback = {
      display_name: 'Học viên',
      streak: 0,
      last_study_date: null,
      gems: 0,
      completed_lessons: [],
      passed_tasks: [],
      rewarded_keys: []
    };

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        display_name: typeof parsed.display_name === 'string' && parsed.display_name.trim()
          ? parsed.display_name.trim()
          : 'Học viên',
        streak: Number(parsed.streak) || 0,
        last_study_date: parsed.last_study_date || null,
        gems: Number(parsed.gems) || 0,
        completed_lessons: Array.isArray(parsed.completed_lessons)
          ? parsed.completed_lessons.map(Number).filter(Boolean)
          : [],
        passed_tasks: Array.isArray(parsed.passed_tasks)
          ? parsed.passed_tasks.map(Number).filter(Boolean)
          : [],
        rewarded_keys: Array.isArray(parsed.rewarded_keys)
          ? parsed.rewarded_keys.map(String)
          : []
      };
    } catch (_err) {
      return fallback;
    }
  }

  function saveLocalState(profileObj) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profileObj));
    } catch (_err) {
      // Bỏ qua nếu trình duyệt chặn lưu trữ cục bộ
    }
  }

  const state = {
    profile: loadLocalState(),
    currentView: 'dashboard',
    taskFilter: 'all',
    currentLessonId: 1,
    selectedQuizOption: null,
    activeExamTaskId: null,
    activeExamQuestions: []
  };

  const els = {
    globalNotice: document.getElementById('globalNotice'),
    authSection: document.getElementById('authSection'),
    appWorkspace: document.getElementById('appWorkspace'),
    navButtons: [...document.querySelectorAll('.nav-btn')],
    views: {
      dashboard: document.getElementById('view-dashboard'),
      curriculum: document.getElementById('view-curriculum'),
      exam: document.getElementById('view-exam'),
      account: document.getElementById('view-account')
    },
    statStreak: document.getElementById('statStreak'),
    statGems: document.getElementById('statGems'),
    statProgress: document.getElementById('statProgress'),
    welcomeHeading: document.getElementById('welcomeHeading'),
    welcomeSubtext: document.getElementById('welcomeSubtext'),
    continueStudyBtn: document.getElementById('continueStudyBtn'),
    dashStreak: document.getElementById('dashStreak'),
    dashLastStudy: document.getElementById('dashLastStudy'),
    dashGems: document.getElementById('dashGems'),
    dashCompletedCount: document.getElementById('dashCompletedCount'),
    dashProgressBar: document.getElementById('dashProgressBar'),
    dashTasksCount: document.getElementById('dashTasksCount'),
    dashTaskSummary: document.getElementById('dashTaskSummary'),
    tasksOverviewGrid: document.getElementById('tasksOverviewGrid'),
    completedHistoryList: document.getElementById('completedHistoryList'),
    taskFilterBar: document.getElementById('taskFilterBar'),
    lessonSidebarList: document.getElementById('lessonSidebarList'),
    lessonTaskBadge: document.getElementById('lessonTaskBadge'),
    lessonStatusBadge: document.getElementById('lessonStatusBadge'),
    lessonTitle: document.getElementById('lessonTitle'),
    lessonExplanation: document.getElementById('lessonExplanation'),
    lessonExampleCode: document.getElementById('lessonExampleCode'),
    lessonExampleFrame: document.getElementById('lessonExampleFrame'),
    lessonPracticePrompt: document.getElementById('lessonPracticePrompt'),
    practiceEditor: document.getElementById('practiceEditor'),
    practiceOutputFrame: document.getElementById('practiceOutputFrame'),
    runPracticeBtn: document.getElementById('runPracticeBtn'),
    resetPracticeBtn: document.getElementById('resetPracticeBtn'),
    practiceFeedback: document.getElementById('practiceFeedback'),
    lessonQuizQuestion: document.getElementById('lessonQuizQuestion'),
    lessonQuizOptions: document.getElementById('lessonQuizOptions'),
    prevLessonBtn: document.getElementById('prevLessonBtn'),
    submitLessonBtn: document.getElementById('submitLessonBtn'),
    nextLessonBtn: document.getElementById('nextLessonBtn'),
    examSelectorGrid: document.getElementById('examSelectorGrid'),
    examWorkspace: document.getElementById('examWorkspace'),
    activeExamTitle: document.getElementById('activeExamTitle'),
    activeExamScope: document.getElementById('activeExamScope'),
    closeExamBtn: document.getElementById('closeExamBtn'),
    examForm: document.getElementById('examForm'),
    submitExamBtn: document.getElementById('submitExamBtn'),
    examResultBox: document.getElementById('examResultBox'),
    accUserId: document.getElementById('accUserId'),
    accEmail: document.getElementById('accEmail'),
    accProvider: document.getElementById('accProvider'),
    updateProfileForm: document.getElementById('updateProfileForm'),
    accDisplayName: document.getElementById('accDisplayName'),
    updatePasswordForm: document.getElementById('updatePasswordForm'),
    newAccountPassword: document.getElementById('newAccountPassword'),
    logoutBtn: document.getElementById('logoutBtn')
  };

  function showNotice(message, type = 'success') {
    if (!els.globalNotice) return;
    els.globalNotice.textContent = message;
    els.globalNotice.className = `notice-banner glass-surface ${type}`;
    els.globalNotice.classList.remove('hidden');
  }

  function hideNotice() {
    if (!els.globalNotice) return;
    els.globalNotice.classList.add('hidden');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderIframeHtml(iframeEl, htmlSnippet) {
    if (!iframeEl) return;
    iframeEl.srcdoc = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      margin: 12px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      line-height: 1.5;
      color: #0f172a;
      background: #ffffff;
    }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 10px; text-align: left; }
    th { background: #f1f5f9; }
    fieldset { border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px 14px; }
    button, input, select, textarea { font-family: inherit; padding: 6px 10px; margin: 4px 0; }
  </style>
</head>
<body>${htmlSnippet}</body>
</html>`;
  }

  function applyDailyStreakAndReward(rewardKey, rewardAmount) {
    const today = getTodayVnDate();
    const yesterday = getYesterdayDateStr(today);

    if (!state.profile.last_study_date) {
      state.profile.streak = 1;
    } else if (state.profile.last_study_date === today) {
      state.profile.streak = Math.max(1, Number(state.profile.streak) || 1);
    } else if (state.profile.last_study_date === yesterday) {
      state.profile.streak = (Number(state.profile.streak) || 0) + 1;
    } else {
      state.profile.streak = 1;
    }
    state.profile.last_study_date = today;

    const rewardedSet = new Set(state.profile.rewarded_keys || []);
    let added = 0;
    if (!rewardedSet.has(rewardKey)) {
      rewardedSet.add(rewardKey);
      state.profile.rewarded_keys = [...rewardedSet];
      state.profile.gems = (Number(state.profile.gems) || 0) + rewardAmount;
      added = rewardAmount;
    }

    saveLocalState(state.profile);
    return added;
  }

  function isLessonUnlocked(lessonId) {
    if (lessonId <= 1) return true;
    const completed = new Set(state.profile.completed_lessons || []);
    if (!completed.has(lessonId - 1)) return false;

    if (lessonId === 16) return (state.profile.passed_tasks || []).includes(1);
    if (lessonId === 31) return (state.profile.passed_tasks || []).includes(2);
    if (lessonId === 46) return (state.profile.passed_tasks || []).includes(3);
    return true;
  }

  function areTaskLessonsCompleted(taskId) {
    const task = TASKS_META.find((t) => t.id === taskId);
    if (!task) return false;
    const completed = new Set(state.profile.completed_lessons || []);
    for (let id = task.startId; id <= task.endId; id += 1) {
      if (!completed.has(id)) return false;
    }
    return true;
  }

  function isTaskExamUnlocked(taskId) {
    if (taskId === 1) return areTaskLessonsCompleted(1);
    if (taskId === 2) return (state.profile.passed_tasks || []).includes(1) && areTaskLessonsCompleted(2);
    if (taskId === 3) return (state.profile.passed_tasks || []).includes(2) && areTaskLessonsCompleted(3);
    if (taskId === 4) return (state.profile.passed_tasks || []).includes(3) && areTaskLessonsCompleted(4);
    return false;
  }

  function switchView(viewName) {
    state.currentView = viewName;
    els.navButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    Object.entries(els.views).forEach(([key, section]) => {
      if (!section) return;
      section.classList.toggle('hidden', key !== viewName);
    });

    if (viewName === 'dashboard') renderDashboard();
    if (viewName === 'curriculum') renderCurriculum();
    if (viewName === 'exam') renderExamSelector();
    if (viewName === 'account') renderAccountPanel();
  }

  function syncHeaderStats() {
    const count = (state.profile.completed_lessons || []).length;
    els.statStreak.textContent = `${state.profile.streak} ngày`;
    els.statGems.textContent = `${state.profile.gems} Gems`;
    els.statProgress.textContent = `${count}/${ALL_LESSONS.length}`;
  }

  function renderDashboard() {
    const completedSet = new Set(state.profile.completed_lessons || []);
    const passedTasks = new Set(state.profile.passed_tasks || []);
    const completedCount = completedSet.size;
    const pct = Math.round((completedCount / ALL_LESSONS.length) * 100);

    els.welcomeHeading.textContent = `Xin chào, ${state.profile.display_name}`;
    els.welcomeSubtext.textContent = state.profile.last_study_date
      ? `Ngày học gần nhất: ${state.profile.last_study_date} (đang lưu trên trình duyệt hiện tại).`
      : 'Bắt đầu bài học đầu tiên để ghi nhận chuỗi ngày học và tích lũy Gems.';

    els.dashStreak.textContent = `${state.profile.streak} ngày`;
    els.dashLastStudy.textContent = state.profile.last_study_date
      ? `Cập nhật gần nhất: ${state.profile.last_study_date}`
      : 'Chưa có hoạt động hoàn thành bài học nào.';
    els.dashGems.textContent = `${state.profile.gems} Gems`;
    els.dashCompletedCount.textContent = `${completedCount} / ${ALL_LESSONS.length}`;
    els.dashProgressBar.style.width = `${pct}%`;
    els.dashTasksCount.textContent = `${passedTasks.size} / ${TASKS_META.length} Task`;
    els.dashTaskSummary.textContent = passedTasks.size === 4
      ? 'Bạn đã vượt qua toàn bộ 4 kỳ kiểm tra tích lũy.'
      : 'Hoàn thành đủ 15 bài mỗi Task và đạt bài kiểm tra tương ứng để mở khóa chặng tiếp theo.';

    els.tasksOverviewGrid.innerHTML = TASKS_META.map((task) => {
      let doneInTask = 0;
      for (let i = task.startId; i <= task.endId; i += 1) {
        if (completedSet.has(i)) doneInTask += 1;
      }
      const totalInTask = task.endId - task.startId + 1;
      const examPassed = passedTasks.has(task.id);
      const examUnlocked = isTaskExamUnlocked(task.id);

      let statusLabel = 'Đang khóa';
      if (examPassed) statusLabel = 'Đã vượt qua kiểm tra Task';
      else if (examUnlocked) statusLabel = 'Sẵn sàng làm bài kiểm tra';
      else if (doneInTask > 0) statusLabel = 'Đang học các bài thuộc Task';

      return `
        <div class="task-card">
          <h3>${escapeHtml(task.title)}</h3>
          <p>Phạm vi bài học: ${escapeHtml(task.rangeText)} — Đã học: <strong>${doneInTask}/${totalInTask}</strong> bài</p>
          <p>Trạng thái kiểm tra (${escapeHtml(task.examScopeText)}): <strong>${statusLabel}</strong></p>
          <button type="button" class="btn btn-glass" data-open-task-filter="${task.id}">Mở danh sách bài của Task ${task.id}</button>
        </div>
      `;
    }).join('');

    els.tasksOverviewGrid.querySelectorAll('[data-open-task-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.taskFilter = btn.dataset.openTaskFilter;
        switchView('curriculum');
      });
    });

    const sortedDone = [...completedSet].sort((a, b) => a - b);
    if (sortedDone.length === 0) {
      els.completedHistoryList.innerHTML = '<p class="muted-text">Chưa có bài học nào được hoàn thành.</p>';
    } else {
      els.completedHistoryList.innerHTML = sortedDone.map((id) => {
        const l = ALL_LESSONS.find((item) => item.id === id);
        const label = l ? `Bài ${l.id}` : `Bài ${id}`;
        return `<button type="button" class="completed-chip" data-jump-lesson="${id}">${escapeHtml(label)}</button>`;
      }).join('');

      els.completedHistoryList.querySelectorAll('[data-jump-lesson]').forEach((chip) => {
        chip.addEventListener('click', () => {
          const targetId = Number(chip.dataset.jumpLesson);
          if (isLessonUnlocked(targetId)) {
            state.currentLessonId = targetId;
            state.selectedQuizOption = null;
            switchView('curriculum');
          }
        });
      });
    }
  }

  function renderCurriculum() {
    els.taskFilterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.taskFilter === String(state.taskFilter));
    });

    const filteredLessons = ALL_LESSONS.filter((lesson) => {
      if (state.taskFilter === 'all') return true;
      return String(lesson.task) === String(state.taskFilter);
    });

    const completedSet = new Set(state.profile.completed_lessons || []);

    els.lessonSidebarList.innerHTML = filteredLessons.map((lesson) => {
      const unlocked = isLessonUnlocked(lesson.id);
      const isDone = completedSet.has(lesson.id);
      const isActive = lesson.id === state.currentLessonId;
      const stateText = isDone ? 'Đã xong' : unlocked ? 'Mở khóa' : 'Khóa';

      return `
        <li>
          <button
            type="button"
            class="lesson-item-btn ${isActive ? 'active' : ''} ${!unlocked ? 'locked' : ''}"
            data-lesson-id="${lesson.id}"
            ${!unlocked ? 'aria-disabled="true"' : ''}
          >
            <span>${escapeHtml(lesson.title)}</span>
            <span class="lesson-state-tag ${isDone ? 'done' : ''}">${stateText}</span>
          </button>
        </li>
      `;
    }).join('');

    els.lessonSidebarList.querySelectorAll('[data-lesson-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.lessonId);
        if (!isLessonUnlocked(id)) {
          showNotice('Bài học này chưa mở khóa. Hãy hoàn thành bài học trước đó và vượt qua bài kiểm tra Task nếu cần.', 'error');
          return;
        }
        hideNotice();
        state.currentLessonId = id;
        state.selectedQuizOption = null;
        renderCurriculum();
      });
    });

    const currentLesson = ALL_LESSONS.find((l) => l.id === state.currentLessonId) || ALL_LESSONS[0];
    if (!currentLesson) return;

    const isDone = completedSet.has(currentLesson.id);
    els.lessonTaskBadge.textContent = `Task ${currentLesson.task}`;
    els.lessonStatusBadge.textContent = isDone ? 'Đã hoàn thành (+10 Gems)' : 'Chưa hoàn thành';
    els.lessonTitle.textContent = currentLesson.title;

    els.lessonExplanation.innerHTML = currentLesson.explanation
      .map((para) => `<p>${escapeHtml(para)}</p>`)
      .join('');

    els.lessonExampleCode.textContent = currentLesson.exampleCode;
    renderIframeHtml(els.lessonExampleFrame, currentLesson.exampleCode);

    els.lessonPracticePrompt.textContent = currentLesson.practicePrompt;
    els.practiceEditor.value = currentLesson.starterCode;
    renderIframeHtml(els.practiceOutputFrame, currentLesson.starterCode);
    els.practiceFeedback.className = 'feedback-box hidden';
    els.practiceFeedback.textContent = '';

    els.lessonQuizQuestion.textContent = currentLesson.quiz.question;
    els.lessonQuizOptions.innerHTML = currentLesson.quiz.options.map((opt, idx) => {
      const checkedAttr = state.selectedQuizOption === idx ? 'checked' : '';
      return `
        <label class="quiz-option-label">
          <input type="radio" name="lessonQuizChoice" value="${idx}" ${checkedAttr}>
          <span>${escapeHtml(opt)}</span>
        </label>
      `;
    }).join('');

    els.lessonQuizOptions.querySelectorAll('input[name="lessonQuizChoice"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.selectedQuizOption = Number(e.target.value);
      });
    });

    els.prevLessonBtn.disabled = currentLesson.id <= 1;
    els.nextLessonBtn.disabled = currentLesson.id >= ALL_LESSONS.length || !isLessonUnlocked(currentLesson.id + 1);
  }

  function handleCompleteCurrentLesson() {
    const lesson = ALL_LESSONS.find((l) => l.id === state.currentLessonId);
    if (!lesson) return;

    const userCode = els.practiceEditor.value || '';
    renderIframeHtml(els.practiceOutputFrame, userCode);

    const practiceResult = typeof lesson.validatePractice === 'function'
      ? lesson.validatePractice(userCode)
      : { ok: false, message: 'Không tìm thấy bộ kiểm tra bài thực hành.' };

    if (!practiceResult.ok) {
      els.practiceFeedback.className = 'feedback-box error';
      els.practiceFeedback.textContent = `Bài thực hành chưa đạt: ${practiceResult.message}`;
      els.practiceFeedback.classList.remove('hidden');
      return;
    }

    if (state.selectedQuizOption !== lesson.quiz.answer) {
      els.practiceFeedback.className = 'feedback-box error';
      els.practiceFeedback.textContent = 'Bài thực hành đã đạt, nhưng câu hỏi kiểm tra hiểu bài chưa chọn đúng đáp án. Hãy kiểm tra lại lựa chọn.';
      els.practiceFeedback.classList.remove('hidden');
      return;
    }

    els.practiceFeedback.className = 'feedback-box success';
    els.practiceFeedback.textContent = `${practiceResult.message} Câu trả lời kiểm tra chính xác.`;
    els.practiceFeedback.classList.remove('hidden');

    const completedSet = new Set(state.profile.completed_lessons || []);
    completedSet.add(lesson.id);
    state.profile.completed_lessons = [...completedSet];

    const earned = applyDailyStreakAndReward(`lesson_${lesson.id}`, 10);
    if (earned > 0) {
      showNotice(`Hoàn thành ${lesson.title}! Bạn nhận được +${earned} Gems và Streak hiện tại là ${state.profile.streak} ngày.`, 'success');
    } else {
      showNotice(`Đã xác nhận hoàn thành ${lesson.title} (bài này đã được cộng Gems trước đó).`, 'success');
    }

    syncHeaderStats();
    renderCurriculum();
    renderDashboard();
    renderExamSelector();
  }

  function buildCumulativeExamQuestions(taskId) {
    const task = TASKS_META.find((t) => t.id === taskId);
    if (!task) return [];
    const pool = ALL_LESSONS.filter((l) => l.id >= 1 && l.id <= task.endId);
    const totalQuestions = Math.min(12, Math.max(5, Math.floor(pool.length / 3)));
    const selected = [];
    const step = pool.length / totalQuestions;

    for (let i = 0; i < totalQuestions; i += 1) {
      const idx = Math.min(pool.length - 1, Math.floor(i * step));
      selected.push(pool[idx]);
    }
    return selected;
  }

  function renderExamSelector() {
    const passedSet = new Set(state.profile.passed_tasks || []);
    els.examSelectorGrid.innerHTML = TASKS_META.map((task) => {
      const unlocked = isTaskExamUnlocked(task.id);
      const passed = passedSet.has(task.id);
      const statusText = passed
        ? 'Đã vượt qua bài kiểm tra'
        : unlocked
          ? 'Đã mở khóa — Sẵn sàng làm bài'
          : `Chưa mở khóa (Cần hoàn thành đủ các bài đến hết ${task.rangeText} và các Task trước)`;

      return `
        <div class="task-card">
          <h3>Kiểm tra ${escapeHtml(task.title)}</h3>
          <p><strong>Phạm vi:</strong> ${escapeHtml(task.examScopeText)}</p>
          <p><strong>Trạng thái:</strong> ${escapeHtml(statusText)}</p>
          <button
            type="button"
            class="btn ${unlocked ? 'btn-primary' : 'btn-glass'}"
            data-start-exam="${task.id}"
            ${!unlocked ? 'disabled' : ''}
          >
            ${passed ? 'Làm lại bài kiểm tra' : 'Bắt đầu kiểm tra'}
          </button>
        </div>
      `;
    }).join('');

    els.examSelectorGrid.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openTaskExam(Number(btn.dataset.startExam));
      });
    });
  }

  function openTaskExam(taskId) {
    if (!isTaskExamUnlocked(taskId)) {
      showNotice('Bạn chưa đủ điều kiện mở khóa bài kiểm tra của Task này.', 'error');
      return;
    }
    const task = TASKS_META.find((t) => t.id === taskId);
    const questions = buildCumulativeExamQuestions(taskId);
    state.activeExamTaskId = taskId;
    state.activeExamQuestions = questions;

    els.activeExamTitle.textContent = `Bài kiểm tra ${task.title}`;
    els.activeExamScope.textContent = `${task.examScopeText} (${questions.length} câu hỏi, cần đạt từ 80% trở lên)`;
    els.examResultBox.className = 'feedback-box hidden';
    els.examResultBox.textContent = '';

    els.examForm.innerHTML = questions.map((item, qIdx) => {
      const optsHtml = item.quiz.options.map((opt, oIdx) => `
        <label class="quiz-option-label">
          <input type="radio" name="exam_q_${qIdx}" value="${oIdx}">
          <span>${escapeHtml(opt)}</span>
        </label>
      `).join('');

      return `
        <div class="exam-question-card">
          <p>Câu ${qIdx + 1} (Tham chiếu ${escapeHtml(item.title)}): ${escapeHtml(item.quiz.question)}</p>
          <div class="quiz-options">${optsHtml}</div>
        </div>
      `;
    }).join('');

    els.examWorkspace.classList.remove('hidden');
    els.examWorkspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSubmitTaskExam() {
    if (!state.activeExamTaskId) return;
    const questions = state.activeExamQuestions;
    if (!questions.length) return;

    let answeredCount = 0;
    let correctCount = 0;

    questions.forEach((item, qIdx) => {
      const selected = els.examForm.querySelector(`input[name="exam_q_${qIdx}"]:checked`);
      if (selected) {
        answeredCount += 1;
        if (Number(selected.value) === item.quiz.answer) {
          correctCount += 1;
        }
      }
    });

    if (answeredCount < questions.length) {
      els.examResultBox.className = 'feedback-box error';
      els.examResultBox.textContent = `Bạn mới trả lời ${answeredCount}/${questions.length} câu hỏi. Vui lòng hoàn thành tất cả câu hỏi trước khi nộp bài.`;
      els.examResultBox.classList.remove('hidden');
      return;
    }

    const scoreRatio = correctCount / questions.length;
    const scorePercent = Math.round(scoreRatio * 100);

    if (scoreRatio < 0.8) {
      els.examResultBox.className = 'feedback-box error';
      els.examResultBox.textContent = `Bạn đạt ${correctCount}/${questions.length} câu (${scorePercent}%). Cần đạt tối thiểu 80% để vượt qua bài kiểm tra Task ${state.activeExamTaskId}. Hãy ôn tập thêm và thử lại.`;
      els.examResultBox.classList.remove('hidden');
      return;
    }

    const passedSet = new Set(state.profile.passed_tasks || []);
    passedSet.add(state.activeExamTaskId);
    state.profile.passed_tasks = [...passedSet];

    const added = applyDailyStreakAndReward(`task_exam_${state.activeExamTaskId}`, 50);
    els.examResultBox.className = 'feedback-box success';
    els.examResultBox.textContent = added > 0
      ? `Chúc mừng! Bạn đạt ${correctCount}/${questions.length} câu (${scorePercent}%), vượt qua kiểm tra Task ${state.activeExamTaskId} và nhận +${added} Gems.`
      : `Chúc mừng! Bạn đạt ${correctCount}/${questions.length} câu (${scorePercent}%) và hoàn thành bài kiểm tra Task ${state.activeExamTaskId}.`;
    els.examResultBox.classList.remove('hidden');

    syncHeaderStats();
    renderDashboard();
    renderCurriculum();
    renderExamSelector();
  }

  function renderAccountPanel() {
    if (els.accUserId) els.accUserId.textContent = 'local-browser-session';
    if (els.accEmail) els.accEmail.textContent = 'Chế độ học trực tiếp (không cần đăng nhập)';
    if (els.accProvider) els.accProvider.textContent = 'Lưu cục bộ trên trình duyệt';
    if (els.accDisplayName) els.accDisplayName.value = state.profile.display_name || 'Học viên';
    if (els.updatePasswordForm) els.updatePasswordForm.classList.add('hidden');
    if (els.logoutBtn) els.logoutBtn.textContent = 'Xóa dữ liệu tiến độ trên trình duyệt này';
  }

  function bindEvents() {
    els.navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.view);
      });
    });

    els.continueStudyBtn.addEventListener('click', () => {
      const completedSet = new Set(state.profile.completed_lessons || []);
      let nextId = 1;
      for (const lesson of ALL_LESSONS) {
        if (!completedSet.has(lesson.id) && isLessonUnlocked(lesson.id)) {
          nextId = lesson.id;
          break;
        }
        if (completedSet.has(lesson.id) && lesson.id < ALL_LESSONS.length && isLessonUnlocked(lesson.id + 1)) {
          nextId = lesson.id + 1;
        }
      }
      state.currentLessonId = nextId;
      state.selectedQuizOption = null;
      switchView('curriculum');
    });

    els.taskFilterBar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.taskFilter = btn.dataset.taskFilter;
        renderCurriculum();
      });
    });

    els.runPracticeBtn.addEventListener('click', () => {
      renderIframeHtml(els.practiceOutputFrame, els.practiceEditor.value);
    });

    els.resetPracticeBtn.addEventListener('click', () => {
      const lesson = ALL_LESSONS.find((l) => l.id === state.currentLessonId);
      if (lesson) {
        els.practiceEditor.value = lesson.starterCode;
        renderIframeHtml(els.practiceOutputFrame, lesson.starterCode);
        els.practiceFeedback.className = 'feedback-box hidden';
      }
    });

    els.prevLessonBtn.addEventListener('click', () => {
      if (state.currentLessonId > 1) {
        state.currentLessonId -= 1;
        state.selectedQuizOption = null;
        renderCurriculum();
      }
    });

    els.nextLessonBtn.addEventListener('click', () => {
      const targetId = state.currentLessonId + 1;
      if (targetId <= ALL_LESSONS.length && isLessonUnlocked(targetId)) {
        state.currentLessonId = targetId;
        state.selectedQuizOption = null;
        renderCurriculum();
      }
    });

    els.submitLessonBtn.addEventListener('click', handleCompleteCurrentLesson);

    els.closeExamBtn.addEventListener('click', () => {
      els.examWorkspace.classList.add('hidden');
      state.activeExamTaskId = null;
    });

    els.submitExamBtn.addEventListener('click', handleSubmitTaskExam);

    if (els.updateProfileForm) {
      els.updateProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = (els.accDisplayName.value || '').trim();
        if (!newName) return;
        state.profile.display_name = newName;
        saveLocalState(state.profile);
        renderDashboard();
        showNotice('Đã cập nhật tên hiển thị trên trình duyệt.', 'success');
      });
    }

    if (els.logoutBtn) {
      els.logoutBtn.addEventListener('click', () => {
        state.profile = {
          display_name: 'Học viên',
          streak: 0,
          last_study_date: null,
          gems: 0,
          completed_lessons: [],
          passed_tasks: [],
          rewarded_keys: []
        };
        saveLocalState(state.profile);
        state.currentLessonId = 1;
        state.selectedQuizOption = null;
        syncHeaderStats();
        renderDashboard();
        renderCurriculum();
        renderExamSelector();
        renderAccountPanel();
        showNotice('Đã đặt lại toàn bộ tiến độ cục bộ về 0.', 'success');
      });
    }
  }

  function bootstrap() {
    bindEvents();
    if (els.authSection) els.authSection.classList.add('hidden');
    if (els.appWorkspace) els.appWorkspace.classList.remove('hidden');
    hideNotice();
    syncHeaderStats();
    switchView('dashboard');
  }

  bootstrap();
})();

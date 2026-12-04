(() => {
  'use strict';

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

  const state = {
    supabase: null,
    isConfigured: false,
    user: null,
    profile: {
      display_name: 'Học viên',
      streak: 0,
      last_study_date: null,
      gems: 0,
      completed_lessons: [],
      passed_tasks: []
    },
    currentView: 'dashboard',
    taskFilter: 'all',
    currentLessonId: 1,
    selectedQuizOption: null,
    activeExamTaskId: null,
    activeExamQuestions: [],
    isSubmitting: false
  };

  const els = {
    globalNotice: document.getElementById('globalNotice'),
    authSection: document.getElementById('authSection'),
    appWorkspace: document.getElementById('appWorkspace'),
    configWarningText: document.getElementById('configWarningText'),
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
    authTabs: [...document.querySelectorAll('[data-auth-tab]')],
    loginForm: document.getElementById('loginForm'),
    registerForm: document.getElementById('registerForm'),
    resetForm: document.getElementById('resetForm'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    registerName: document.getElementById('registerName'),
    registerEmail: document.getElementById('registerEmail'),
    registerPassword: document.getElementById('registerPassword'),
    resetEmail: document.getElementById('resetEmail'),
    oauthButtons: [...document.querySelectorAll('.oauth-btn')],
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
    const safeDoc = `<!DOCTYPE html>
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
    iframeEl.srcdoc = safeDoc;
  }

  function isLessonUnlocked(lessonId) {
    if (lessonId <= 1) return true;
    const prevLesson = ALL_LESSONS.find((l) => l.id === lessonId - 1);
    if (!prevLesson) return false;
    const completed = new Set(state.profile.completed_lessons || []);
    if (!completed.has(lessonId - 1)) return false;

    // Nếu lessonId là bài đầu tiên của một Task mới (16, 31, 46), yêu cầu đã vượt qua kỳ kiểm tra Task trước đó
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
    if (!state.user && viewName !== 'dashboard') {
      showNotice('Vui lòng đăng nhập để sử dụng đầy đủ khu vực học tập và đồng bộ dữ liệu.', 'error');
      return;
    }
    state.currentView = viewName;
    els.navButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    Object.entries(els.views).forEach(([key, section]) => {
      if (!section) return;
      section.classList.toggle('hidden', key !== viewName);
    });

    if (state.user) {
      if (viewName === 'dashboard') renderDashboard();
      if (viewName === 'curriculum') renderCurriculum();
      if (viewName === 'exam') renderExamSelector();
      if (viewName === 'account') renderAccountPanel();
    }
  }

  function initSupabase() {
    const cfg = window.LAPCODE_CONFIG || {};
    const validUrl = typeof cfg.SUPABASE_URL === 'string'
      && cfg.SUPABASE_URL.startsWith('https://')
      && !cfg.SUPABASE_URL.includes('YOUR_PROJECT_ID');
    const validKey = typeof cfg.SUPABASE_ANON_KEY === 'string'
      && cfg.SUPABASE_ANON_KEY.length > 20
      && !cfg.SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_PUBLIC_KEY');

    if (!validUrl || !validKey || !window.supabase || typeof window.supabase.createClient !== 'function') {
      state.isConfigured = false;
      if (els.configWarningText) {
        els.configWarningText.textContent =
          'Chưa cấu hình Supabase trong file config.js. Vui lòng cập nhật SUPABASE_URL và SUPABASE_ANON_KEY để kích hoạt xác thực tài khoản và lưu dữ liệu thực tế.';
      }
      showNotice('Hệ thống chưa được cấu hình thông tin Supabase trong config.js. Xem hướng dẫn cấu hình để kết nối.', 'error');
      return;
    }

    state.supabase = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY);
    state.isConfigured = true;
    if (els.configWarningText) {
      els.configWarningText.textContent =
        'Đã kết nối tới dự án Supabase. Bạn có thể đăng ký, đăng nhập và đồng bộ tiến độ thực tế theo tài khoản.';
    }
  }

  async function loadUserProgress() {
    if (!state.supabase || !state.user) return;
    const { data, error } = await state.supabase
      .from('user_progress')
      .select('display_name, streak, last_study_date, gems, completed_lessons, passed_tasks')
      .eq('user_id', state.user.id)
      .maybeSingle();

    if (error) {
      showNotice(`Không thể tải dữ liệu tiến độ từ máy chủ: ${error.message}`, 'error');
      return;
    }

    if (data) {
      state.profile = {
        display_name: data.display_name || state.user.email || 'Học viên',
        streak: Number(data.streak) || 0,
        last_study_date: data.last_study_date || null,
        gems: Number(data.gems) || 0,
        completed_lessons: Array.isArray(data.completed_lessons) ? data.completed_lessons : [],
        passed_tasks: Array.isArray(data.passed_tasks) ? data.passed_tasks : []
      };
    } else {
      const fallbackName = state.user.user_metadata?.full_name || state.user.email || 'Học viên';
      const { error: insertErr } = await state.supabase
        .from('user_progress')
        .insert({ user_id: state.user.id, display_name: fallbackName });
      if (!insertErr) {
        state.profile = {
          display_name: fallbackName,
          streak: 0,
          last_study_date: null,
          gems: 0,
          completed_lessons: [],
          passed_tasks: []
        };
      }
    }

    syncHeaderStats();
    renderDashboard();
    renderCurriculum();
    renderExamSelector();
    renderAccountPanel();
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
      ? `Ngày học gần nhất được ghi nhận: ${state.profile.last_study_date}.`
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
        renderCurriculum();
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
            switchView('curriculum');
            renderCurriculum();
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

  async function handleCompleteCurrentLesson() {
    if (!state.user || !state.supabase || state.isSubmitting) return;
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

    state.isSubmitting = true;
    els.submitLessonBtn.disabled = true;

    try {
      const { data, error } = await state.supabase.rpc('complete_lesson_and_reward', {
        p_lesson_id: lesson.id,
        p_gems_reward: 10
      });

      if (error) {
        showNotice(`Không thể lưu tiến độ lên máy chủ: ${error.message}`, 'error');
        return;
      }

      if (data) {
        state.profile.streak = Number(data.streak ?? state.profile.streak);
        state.profile.gems = Number(data.gems ?? state.profile.gems);
        if (Array.isArray(data.completed_lessons)) {
          state.profile.completed_lessons = data.completed_lessons;
        }
        const earned = Number(data.gems_added || 0);
        if (earned > 0) {
          showNotice(`Hoàn thành ${lesson.title}! Bạn nhận được +${earned} Gems và Streak hiện tại là ${state.profile.streak} ngày.`, 'success');
        } else {
          showNotice(`Đã xác nhận hoàn thành ${lesson.title} (bài học này đã được cộng thưởng trước đó, không cộng trùng Gems).`, 'success');
        }
      }

      syncHeaderStats();
      renderCurriculum();
      renderDashboard();
      renderExamSelector();
    } finally {
      state.isSubmitting = false;
      els.submitLessonBtn.disabled = false;
    }
  }

  function buildCumulativeExamQuestions(taskId) {
    const task = TASKS_META.find((t) => t.id === taskId);
    if (!task) return [];
    // Luôn lấy từ Bài 1 đến hết phạm vi của Task (1..15, 1..30, 1..45, 1..60)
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
        const taskId = Number(btn.dataset.startExam);
        openTaskExam(taskId);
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

  async function handleSubmitTaskExam() {
    if (!state.user || !state.supabase || !state.activeExamTaskId || state.isSubmitting) return;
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

    state.isSubmitting = true;
    els.submitExamBtn.disabled = true;

    try {
      const { data, error } = await state.supabase.rpc('complete_task_exam', {
        p_task_id: state.activeExamTaskId,
        p_gems_reward: 50
      });

      if (error) {
        els.examResultBox.className = 'feedback-box error';
        els.examResultBox.textContent = `Lỗi khi ghi nhận kết quả lên hệ thống: ${error.message}`;
        els.examResultBox.classList.remove('hidden');
        return;
      }

      if (data) {
        state.profile.streak = Number(data.streak ?? state.profile.streak);
        state.profile.gems = Number(data.gems ?? state.profile.gems);
        if (Array.isArray(data.passed_tasks)) {
          state.profile.passed_tasks = data.passed_tasks;
        }
      }

      const added = Number(data?.gems_added || 0);
      els.examResultBox.className = 'feedback-box success';
      els.examResultBox.textContent = added > 0
        ? `Chúc mừng! Bạn đạt ${correctCount}/${questions.length} câu (${scorePercent}%), vượt qua kiểm tra Task ${state.activeExamTaskId} và nhận +${added} Gems.`
        : `Chúc mừng! Bạn đạt ${correctCount}/${questions.length} câu (${scorePercent}%) và hoàn thành bài kiểm tra Task ${state.activeExamTaskId}.`;
      els.examResultBox.classList.remove('hidden');

      syncHeaderStats();
      renderDashboard();
      renderCurriculum();
      renderExamSelector();
    } finally {
      state.isSubmitting = false;
      els.submitExamBtn.disabled = false;
    }
  }

  function renderAccountPanel() {
    if (!state.user) return;
    els.accUserId.textContent = state.user.id || '—';
    els.accEmail.textContent = state.user.email || '—';
    const provider = state.user.app_metadata?.provider || 'email';
    els.accProvider.textContent = provider;
    els.accDisplayName.value = state.profile.display_name || '';
  }

  function bindEvents() {
    els.navButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.dataset.view);
      });
    });

    els.authTabs.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const mode = tabBtn.dataset.authTab;
        els.authTabs.forEach((t) => t.classList.toggle('active', t === tabBtn));
        els.loginForm.classList.toggle('hidden', mode !== 'login');
        els.registerForm.classList.toggle('hidden', mode !== 'register');
        els.resetForm.classList.toggle('hidden', mode !== 'reset');
        hideNotice();
      });
    });

    els.loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.isConfigured) {
        showNotice('Vui lòng cấu hình Supabase trong config.js trước khi đăng nhập.', 'error');
        return;
      }
      const email = els.loginEmail.value.trim();
      const password = els.loginPassword.value;
      const { error } = await state.supabase.auth.signInWithPassword({ email, password });
      if (error) {
        showNotice(`Đăng nhập thất bại: ${error.message}`, 'error');
      } else {
        hideNotice();
      }
    });

    els.registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.isConfigured) {
        showNotice('Vui lòng cấu hình Supabase trong config.js trước khi đăng ký.', 'error');
        return;
      }
      const fullName = els.registerName.value.trim();
      const email = els.registerEmail.value.trim();
      const password = els.registerPassword.value;

      const { data, error } = await state.supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName }
        }
      });

      if (error) {
        showNotice(`Đăng ký thất bại: ${error.message}`, 'error');
        return;
      }

      if (data.user && !data.session) {
        showNotice('Đăng ký thành công! Vui lòng kiểm tra hộp thư email để xác nhận tài khoản trước khi đăng nhập.', 'success');
      } else {
        showNotice('Đăng ký tài khoản thành công.', 'success');
      }
    });

    els.resetForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.isConfigured) {
        showNotice('Vui lòng cấu hình Supabase trong config.js trước khi khôi phục mật khẩu.', 'error');
        return;
      }
      const email = els.resetEmail.value.trim();
      const { error } = await state.supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.href
      });
      if (error) {
        showNotice(`Không thể gửi yêu cầu khôi phục mật khẩu: ${error.message}`, 'error');
      } else {
        showNotice('Đã gửi liên kết khôi phục mật khẩu tới email của bạn.', 'success');
      }
    });

    els.oauthButtons.forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!state.isConfigured) {
          showNotice('Chưa cấu hình dự án Supabase trong config.js.', 'error');
          return;
        }
        const provider = btn.dataset.provider;
        const { error } = await state.supabase.auth.signInWithOAuth({
          provider,
          options: {
            redirectTo: window.location.href
          }
        });
        if (error) {
          showNotice(`Không thể khởi tạo đăng nhập ${btn.textContent}: ${error.message}`, 'error');
        }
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
      switchView('curriculum');
      renderCurriculum();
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

    els.updateProfileForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.user || !state.supabase) return;
      const newName = els.accDisplayName.value.trim();
      if (!newName) return;

      const { error } = await state.supabase
        .from('user_progress')
        .update({ display_name: newName, updated_at: new Date().toISOString() })
        .eq('user_id', state.user.id);

      if (error) {
        showNotice(`Cập nhật tên thất bại: ${error.message}`, 'error');
      } else {
        state.profile.display_name = newName;
        renderDashboard();
        showNotice('Đã cập nhật tên hiển thị thành công.', 'success');
      }
    });

    els.updatePasswordForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!state.user || !state.supabase) return;
      const pwd = els.newAccountPassword.value;
      const { error } = await state.supabase.auth.updateUser({ password: pwd });
      if (error) {
        showNotice(`Đổi mật khẩu thất bại: ${error.message}`, 'error');
      } else {
        els.newAccountPassword.value = '';
        showNotice('Đã cập nhật mật khẩu tài khoản thành công.', 'success');
      }
    });

    els.logoutBtn.addEventListener('click', async () => {
      if (!state.supabase) return;
      await state.supabase.auth.signOut();
    });
  }

  async function bootstrap() {
    bindEvents();
    initSupabase();

    if (!state.isConfigured || !state.supabase) {
      els.authSection.classList.remove('hidden');
      els.appWorkspace.classList.add('hidden');
      return;
    }

    const { data: { session } } = await state.supabase.auth.getSession();
    state.user = session?.user || null;

    if (state.user) {
      els.authSection.classList.add('hidden');
      els.appWorkspace.classList.remove('hidden');
      await loadUserProgress();
    } else {
      els.authSection.classList.remove('hidden');
      els.appWorkspace.classList.add('hidden');
    }

    state.supabase.auth.onAuthStateChange(async (_event, sessionData) => {
      state.user = sessionData?.user || null;
      if (state.user) {
        els.authSection.classList.add('hidden');
        els.appWorkspace.classList.remove('hidden');
        await loadUserProgress();
        switchView(state.currentView);
      } else {
        state.profile = {
          display_name: 'Học viên',
          streak: 0,
          last_study_date: null,
          gems: 0,
          completed_lessons: [],
          passed_tasks: []
        };
        syncHeaderStats();
        els.authSection.classList.remove('hidden');
        els.appWorkspace.classList.add('hidden');
      }
    });
  }

  bootstrap();
})();
/**
 * app.js
 * منطق موقع بنك أسئلة HTML: عرض، بحث، فلترة، تتبّع التقدّم، والوضع الليلي.
 * ملاحظة: تتبّع التقدّم بيتم بمتغيرات JavaScript في الذاكرة فقط (من غير localStorage)،
 * يعني هيترجع للصفر لما الصفحة تتحدّث.
 */

(function () {
  'use strict';

  // أيقونة تمثيلية لكل موضوع (لازم أسماء المواضيع تتطابق مع TOPICS في questions.js)
  const TOPIC_ICONS = {
    'أساسيات HTML والهيكل الأساسي': '🧱',
    'العناوين والفقرات والنصوص': '✍️',
    'القوائم والصور والروابط': '🔗',
    'الجداول': '📊',
    'الوسائط (فيديو وصوت)': '🎬',
    'الديفات والـ span والـ classes والـ ids': '🧩',
    'العناصر الدلالية والـ block/inline': '🏷️',
    'الفورمز (Forms)': '📋',
    'الخصائص (Attributes)': '⚙️',
    'أسئلة متقدمة وعامة': '🚀',
    'المحتوى المُضمّن (iframe)': '🖼️'
  };
  const DEFAULT_TOPIC_ICON = '📄';

  // ------------------------------------------------------------
  // الحالة العامة (State) — كلها متغيرات في الذاكرة
  // ------------------------------------------------------------
  const state = {
    searchTerm: '',
    topicFilter: 'all',
    levelFilter: 'all',
    doneIds: new Set(),      // مجموعة أرقام الأسئلة اللي اتحلت
    openAnswerIds: new Set() // مجموعة أرقام الأسئلة اللي إجابتها ظاهرة حالياً
  };

  // ------------------------------------------------------------
  // مراجع عناصر DOM
  // ------------------------------------------------------------
  const dom = {
    questionsContainer: document.getElementById('questionsContainer'),
    emptyState: document.getElementById('emptyState'),
    searchInput: document.getElementById('searchInput'),
    levelPills: document.getElementById('levelPills'),
    topicList: document.getElementById('topicList'),
    clearFiltersBtn: document.getElementById('clearFiltersBtn'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    visibleCount: document.getElementById('visibleCount'),
    totalCount: document.getElementById('totalCount'),
    progressCount: document.getElementById('progressCount'),
    progressTotal: document.getElementById('progressTotal'),
    progressPercent: document.getElementById('progressPercent'),
    progressBarFill: document.getElementById('progressBarFill'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    themeLabel: document.getElementById('themeLabel'),
    scrollTopBtn: document.getElementById('scrollTopBtn'),
    sidebar: document.getElementById('sidebar'),
    sidebarOverlay: document.getElementById('sidebarOverlay'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    filtersToggle: document.getElementById('filtersToggle'),
    currentYear: document.getElementById('currentYear')
  };

  // ==============================================================
  // التهيئة الأولى
  // ==============================================================
  function init() {
    buildLevelPills();
    buildTopicList();
    bindEvents();
    dom.totalCount.textContent = QUESTIONS.length;
    dom.progressTotal.textContent = QUESTIONS.length;
    renderQuestions();
    updateProgressUI();
    initTheme();
    dom.currentYear.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------
  // بناء أزرار فلتر المستوى (الكل + كل مستوى موجود في LEVELS)
  // ------------------------------------------------------------
  function buildLevelPills() {
    const allLevels = ['all'].concat(LEVELS);
    dom.levelPills.innerHTML = allLevels.map(function (level) {
      const label = level === 'all' ? 'كل المستويات' : level;
      const isActive = state.levelFilter === level;
      return (
        '<button class="level-pill' + (isActive ? ' active' : '') + '" type="button" data-level="' + level + '">' +
          (level !== 'all' ? '<span class="dot" aria-hidden="true"></span>' : '') +
          label +
        '</button>'
      );
    }).join('');
  }

  // ------------------------------------------------------------
  // بناء قائمة فلتر المواضيع مع عدد الأسئلة المطابقة لكل موضوع
  // ------------------------------------------------------------
  function buildTopicList() {
    const counts = getTopicCounts();
    const totalMatching = QUESTIONS.filter(matchesSearchAndLevel).length;

    const allItem = renderTopicItem('all', 'كل المواضيع', '🗂️', totalMatching);
    const topicItems = TOPICS.map(function (topic) {
      const icon = TOPIC_ICONS[topic] || DEFAULT_TOPIC_ICON;
      return renderTopicItem(topic, topic, icon, counts[topic] || 0);
    }).join('');

    dom.topicList.innerHTML = allItem + topicItems;
  }

  function renderTopicItem(value, label, icon, count) {
    const isActive = state.topicFilter === value;
    return (
      '<li>' +
        '<button class="topic-item' + (isActive ? ' active' : '') + '" type="button" data-topic="' + escapeAttr(value) + '">' +
          '<span class="topic-icon" aria-hidden="true">' + icon + '</span>' +
          '<span class="topic-name">' + label + '</span>' +
          '<span class="topic-count">' + count + '</span>' +
        '</button>' +
      '</li>'
    );
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, '&quot;');
  }

  // عدد الأسئلة لكل موضوع مع مراعاة البحث الحالي وفلتر المستوى الحالي (فلترة تفاعلية)
  function getTopicCounts() {
    const counts = {};
    QUESTIONS.filter(matchesSearchAndLevel).forEach(function (q) {
      counts[q.topic] = (counts[q.topic] || 0) + 1;
    });
    return counts;
  }

  function matchesSearchAndLevel(q) {
    const matchesSearch =
      state.searchTerm === '' ||
      q.question.toLowerCase().includes(state.searchTerm) ||
      q.answer.toLowerCase().includes(state.searchTerm);
    const matchesLevel = state.levelFilter === 'all' || q.level === state.levelFilter;
    return matchesSearch && matchesLevel;
  }

  // ==============================================================
  // ربط الأحداث (Event Listeners)
  // ==============================================================
  function bindEvents() {
    dom.searchInput.addEventListener('input', function (e) {
      state.searchTerm = e.target.value.trim().toLowerCase();
      buildTopicList();
      renderQuestions();
    });

    dom.levelPills.addEventListener('click', function (e) {
      const btn = e.target.closest('.level-pill');
      if (!btn) return;
      state.levelFilter = btn.dataset.level;
      buildLevelPills();
      buildTopicList();
      renderQuestions();
      closeSidebarOnMobile();
    });

    dom.topicList.addEventListener('click', function (e) {
      const btn = e.target.closest('.topic-item');
      if (!btn) return;
      state.topicFilter = btn.dataset.topic;
      buildTopicList();
      renderQuestions();
      closeSidebarOnMobile();
    });

    dom.clearFiltersBtn.addEventListener('click', function () {
      state.searchTerm = '';
      state.topicFilter = 'all';
      state.levelFilter = 'all';
      dom.searchInput.value = '';
      buildLevelPills();
      buildTopicList();
      renderQuestions();
      closeSidebarOnMobile();
    });

    dom.resetProgressBtn.addEventListener('click', function () {
      state.doneIds.clear();
      updateProgressUI();
      renderQuestions();
    });

    dom.themeToggle.addEventListener('click', toggleTheme);

    // فتح/قفل الفلاتر على الموبايل
    dom.filtersToggle.addEventListener('click', openSidebar);
    dom.sidebarCloseBtn.addEventListener('click', closeSidebar);
    dom.sidebarOverlay.addEventListener('click', closeSidebar);

    // زر العودة لأعلى الصفحة
    window.addEventListener('scroll', function () {
      dom.scrollTopBtn.hidden = window.scrollY < 400;
    });
    dom.scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function openSidebar() {
    dom.sidebar.classList.add('is-open');
    dom.sidebarOverlay.classList.add('is-visible');
    document.body.classList.add('no-scroll');
  }

  function closeSidebar() {
    dom.sidebar.classList.remove('is-open');
    dom.sidebarOverlay.classList.remove('is-visible');
    document.body.classList.remove('no-scroll');
  }

  function closeSidebarOnMobile() {
    if (window.innerWidth <= 960) {
      closeSidebar();
    }
  }

  // ==============================================================
  // فلترة الأسئلة حسب البحث والفلاتر الحالية
  // ==============================================================
  function getFilteredQuestions() {
    return QUESTIONS.filter(function (q) {
      const matchesTopic = state.topicFilter === 'all' || q.topic === state.topicFilter;
      return matchesSearchAndLevel(q) && matchesTopic;
    });
  }

  // ==============================================================
  // عرض الأسئلة في الصفحة
  // ==============================================================
  function renderQuestions() {
    const filtered = getFilteredQuestions();

    dom.visibleCount.textContent = filtered.length;
    dom.emptyState.hidden = filtered.length !== 0;

    dom.questionsContainer.innerHTML = filtered.map(createQuestionCardHTML).join('');
  }

  // بناء الـ HTML الخاص ببطاقة سؤال واحدة
  function createQuestionCardHTML(q) {
    const isDone = state.doneIds.has(q.id);
    const isOpen = state.openAnswerIds.has(q.id);
    const topicIcon = TOPIC_ICONS[q.topic] || DEFAULT_TOPIC_ICON;

    return `
      <article class="question-card ${isDone ? 'answered' : ''}" data-id="${q.id}">
        <div class="card-top">
          <div class="card-badges">
            <span class="badge badge-topic">${topicIcon} ${q.topic}</span>
            <span class="badge badge-level-${q.level}">${q.level}</span>
            ${isDone ? '<span class="badge badge-done">✓ تم الحل</span>' : ''}
          </div>
          <span class="question-id">#${q.id}</span>
        </div>

        <p class="question-text">${q.question}</p>

        <div class="card-actions">
          <button class="btn-toggle-answer" type="button" data-action="toggle-answer" data-id="${q.id}">
            ${isOpen ? '🙈 إخفاء الإجابة' : '👁 أظهر الإجابة'}
          </button>
          <button class="btn-mark-done ${isDone ? 'is-done' : ''}" type="button" data-action="toggle-done" data-id="${q.id}">
            ${isDone ? '✓ تم الحل' : 'وضع علامة "تم"'}
          </button>
        </div>

        <div class="answer-box ${isOpen ? 'visible' : ''}">
          <span class="answer-label">💡 الإجابة</span>
          ${q.answer}
        </div>
      </article>
    `;
  }

  // ==============================================================
  // التعامل مع الضغط داخل حاوية الأسئلة (Event Delegation)
  // ==============================================================
  function handleContainerClick(e) {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;

    if (action === 'toggle-answer') {
      toggleAnswer(id);
    } else if (action === 'toggle-done') {
      toggleDone(id);
    }
  }

  function toggleAnswer(id) {
    if (state.openAnswerIds.has(id)) {
      state.openAnswerIds.delete(id);
    } else {
      state.openAnswerIds.add(id);
    }
    renderQuestions();
  }

  function toggleDone(id) {
    if (state.doneIds.has(id)) {
      state.doneIds.delete(id);
    } else {
      state.doneIds.add(id);
    }
    updateProgressUI();
    renderQuestions();
  }

  // ==============================================================
  // تحديث واجهة شريط التقدّم
  // ==============================================================
  function updateProgressUI() {
    const total = QUESTIONS.length;
    const done = state.doneIds.size;
    const percentage = total === 0 ? 0 : Math.round((done / total) * 100);

    dom.progressCount.textContent = done;
    dom.progressPercent.textContent = percentage + '%';
    dom.progressBarFill.style.width = percentage + '%';
  }

  // ==============================================================
  // الوضع الليلي / النهاري
  // ==============================================================
  function initTheme() {
    // الافتراضي: الوضع النهاري. يتغير فقط بضغط المستخدم على الزر (بدون تخزين دائم).
    applyTheme('light');
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      dom.themeIcon.textContent = '☀️';
      dom.themeLabel.textContent = 'الوضع النهاري';
    } else {
      document.documentElement.removeAttribute('data-theme');
      dom.themeIcon.textContent = '🌙';
      dom.themeLabel.textContent = 'الوضع الليلي';
    }
  }

  // ربط حدث الضغط على البطاقات (تفويض الأحداث لأداء أفضل)
  dom.questionsContainer.addEventListener('click', handleContainerClick);

  // ==============================================================
  // تشغيل التطبيق
  // ==============================================================
  init();

})();

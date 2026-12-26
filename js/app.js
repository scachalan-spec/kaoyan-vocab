(() => {
  'use strict';

  // 标准艾宾浩斯记忆间隔（单位：天）
  // 第1次答对 -> 1天后复习；第2次连续答对 -> 2天后；第3次 -> 4天后；第4次 -> 7天后；第5次 -> 15天后；第6次 -> 30天后
  const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15, 30];

  const STORAGE_KEY_RECORDS = 'qihang_hb28_records_v1';
  const STORAGE_KEY_SETTINGS = 'qihang_hb28_settings_v1';
  const STORAGE_KEY_DAILY = 'qihang_hb28_daily_v1';

  const ALL_WORDS = Array.isArray(window.KAOYAN_WORDS) ? window.KAOYAN_WORDS : [];
  const ALL_UNITS = Array.isArray(window.KAOYAN_UNITS) ? window.KAOYAN_UNITS : [];
  const WORD_MAP = new Map(ALL_WORDS.map(w => [w.id, w]));

  // 按 rootGroup 聚合本单元同词根关联词
  const ROOT_SIBLINGS_MAP = new Map();
  for (const w of ALL_WORDS) {
    if (!w.rootGroup) continue;
    const key = `${w.unit}::${w.rootGroup}`;
    if (!ROOT_SIBLINGS_MAP.has(key)) ROOT_SIBLINGS_MAP.set(key, []);
    ROOT_SIBLINGS_MAP.get(key).push(w.word);
  }

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDaysStr(dateStr, days) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    dt.setDate(dt.getDate() + days);
    const ny = dt.getFullYear();
    const nm = String(dt.getMonth() + 1).padStart(2, '0');
    const nd = String(dt.getDate()).padStart(2, '0');
    return `${ny}-${nm}-${nd}`;
  }

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  // 用户设置
  const settings = Object.assign(
    {
      dailyNewLimit: 25,
      masteryStreak: 5,
      showPhoneticFront: false,
      autoPlayOnReveal: false,
      darkMode: false
    },
    loadJSON(STORAGE_KEY_SETTINGS, {})
  );

  // 累计学习打卡日期记录
  const STORAGE_KEY_STUDY_DAYS = 'qihang_hb28_days_v1';
  let studyDays = loadJSON(STORAGE_KEY_STUDY_DAYS, []);

  function applyTheme() {
    const isDark = !!settings.darkMode;
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const metaTheme = document.getElementById('metaThemeColor');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#1B1012' : '#8E191E');
    const iconMoon = document.getElementById('iconMoon');
    const iconSun = document.getElementById('iconSun');
    if (iconMoon && iconSun) {
      iconMoon.classList.toggle('hidden', isDark);
      iconSun.classList.toggle('hidden', !isDark);
    }
  }

  function updateStreakPill() {
    const el = document.getElementById('streakDaysText');
    if (!el) return;
    // 若 records 中已有历史 learnedDate / lastReviewDate，自动汇总进打卡日集合
    const daySet = new Set(Array.isArray(studyDays) ? studyDays : []);
    for (const r of Object.values(records)) {
      if (r && r.learnedDate) daySet.add(r.learnedDate);
      if (r && r.lastReviewDate) daySet.add(r.lastReviewDate);
    }
    studyDays = [...daySet].sort();
    el.textContent = `打卡 ${Math.max(1, studyDays.length)} 天`;
  }

  // 每个单词的学习记录:
  // {
  //   learnedDate: 'YYYY-MM-DD',
  //   lastReviewDate: 'YYYY-MM-DD',
  //   nextReviewDate: 'YYYY-MM-DD',
  //   streak: number,          // 连续按记忆曲线答对次数
  //   mastered: boolean,       // 已掌握（不再推送）
  //   totalReviews: number
  // }
  let records = loadJSON(STORAGE_KEY_RECORDS, {});

  // 当日会话统计（支持当日动态调整新词上限与顺延加练）
  let dailyLog = loadJSON(STORAGE_KEY_DAILY, {
    date: getTodayStr(),
    extraQuota: 0,
    completedIds: []
  });

  function ensureTodayLog() {
    const today = getTodayStr();
    if (dailyLog.date !== today) {
      dailyLog = {
        date: today,
        extraQuota: 0,
        completedIds: []
      };
      saveJSON(STORAGE_KEY_DAILY, dailyLog);
    }
  }

  // 当前会话运行态
  // mode: 'ebbinghaus' (日常艾宾浩斯计划) | 'practice' (自由抽查，不改记忆曲线)
  let sessionMode = 'ebbinghaus';
  let practiceTitle = '';
  let sessionQueue = [];     // 元素: { id, kind: 'review'|'new'|'retry'|'practice', hadLapseToday?: boolean }
  let sessionDoneCount = 0;
  let sessionTotalInitial = 0;
  let isRevealed = false;

  // 构建今日艾宾浩斯队列：
  // 1) 所有曲线到期旧词 (nextReviewDate <= today && !mastered)
  // 2) 按 Unit 01 -> Unit 40 顺序依次抽取今日新词配额
  function buildEbbinghausQueue() {
    ensureTodayLog();
    sessionMode = 'ebbinghaus';
    practiceTitle = '';

    const today = getTodayStr();
    const dueReviews = [];
    let todayNewStartedCount = 0;

    for (const w of ALL_WORDS) {
      const rec = records[w.id];
      if (!rec) continue;
      if (rec.learnedDate === today) {
        todayNewStartedCount++;
      }
      if (rec.mastered) continue;
      if (rec.nextReviewDate && rec.nextReviewDate <= today) {
        dueReviews.push({
          id: w.id,
          kind: rec.learnedDate === today ? 'retry' : 'review',
          hadLapseToday: rec.learnedDate === today
        });
      }
    }

    const targetNewToday = Math.max(1, Number(settings.dailyNewLimit) || 25) + (dailyLog.extraQuota || 0);
    const remainingNewAllowance = Math.max(0, targetNewToday - todayNewStartedCount);

    const newItems = [];
    if (remainingNewAllowance > 0) {
      // ALL_WORDS 已经严格按 Unit 01 -> Unit 40 及页码顺序排列
      const sortedWords = [...ALL_WORDS].sort((a, b) => (a.unit - b.unit) || (a.page - b.page));
      for (const w of sortedWords) {
        if (newItems.length >= remainingNewAllowance) break;
        if (!records[w.id]) {
          newItems.push({ id: w.id, kind: 'new', hadLapseToday: false });
        }
      }
    }

    // 保留当前仍在队内需今日重现的错词/模糊词
    const existingRetries = sessionQueue.filter(item => {
      const rec = records[item.id];
      return item.hadLapseToday && (!rec || !rec.mastered);
    });
    const retrySet = new Set(existingRetries.map(x => x.id));

    const merged = [
      ...dueReviews.filter(x => !retrySet.has(x.id)),
      ...existingRetries,
      ...newItems.filter(x => !retrySet.has(x.id))
    ];

    sessionQueue = merged;
    const completedToday = new Set(dailyLog.completedIds || []).size;
    sessionDoneCount = completedToday;
    sessionTotalInitial = completedToday + sessionQueue.length;
    isRevealed = false;
  }

  function startPracticeQueue(wordList, label) {
    if (!wordList.length) return;
    sessionMode = 'practice';
    practiceTitle = label;
    const shuffled = [...wordList];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    sessionQueue = shuffled.map(w => ({ id: w.id, kind: 'practice' }));
    sessionDoneCount = 0;
    sessionTotalInitial = sessionQueue.length;
    isRevealed = false;
    switchTab('study');
    renderStudyView();
  }

  // ==================== DOM 引用 ====================
  const elNavTabs = document.querySelectorAll('.nav-tab');
  const elNavDueCount = document.getElementById('navDueCount');
  const elNavMasteredCount = document.getElementById('navMasteredCount');

  const views = {
    study: document.getElementById('view-study'),
    units: document.getElementById('view-units'),
    mastered: document.getElementById('view-mastered'),
    settings: document.getElementById('view-settings')
  };

  const elStatReviewLeft = document.getElementById('statReviewLeft');
  const elStatNewLeft = document.getElementById('statNewLeft');
  const elStatDailyQuotaLabel = document.getElementById('statDailyQuotaLabel');
  const elStatCurrentUnit = document.getElementById('statCurrentUnit');
  const elStatMasteredTotal = document.getElementById('statMasteredTotal');

  const elSessionProgressWrap = document.getElementById('sessionProgressWrap');
  const elSessionProgressFill = document.getElementById('sessionProgressFill');
  const elSessionProgressText = document.getElementById('sessionProgressText');

  const elFlashcard = document.getElementById('flashcard');
  const elCardMetaBadges = document.getElementById('cardMetaBadges');
  const elCardCurveIndicator = document.getElementById('cardCurveIndicator');
  const elCardWordText = document.getElementById('cardWordText');
  const elCardPhoneticPreview = document.getElementById('cardPhoneticPreview');
  const elBtnPlayAudio = document.getElementById('btnPlayAudio');

  const elRevealPrompt = document.getElementById('revealPrompt');
  const elBookDetail = document.getElementById('bookDetail');
  const elDetailMeaningBox = document.getElementById('detailMeaningBox');
  const elDetailRootBanner = document.getElementById('detailRootBanner');
  const elDetailKnowledgeList = document.getElementById('detailKnowledgeList');

  const elJudgeBar = document.getElementById('judgeBar');
  const elBtnForgot = document.getElementById('btnForgot');
  const elBtnVague = document.getElementById('btnVague');
  const elBtnKnow = document.getElementById('btnKnow');
  const elBtnMasterNow = document.getElementById('btnMasterNow');
  const elSubKnow = document.getElementById('subKnow');

  const elDonePanel = document.getElementById('donePanel');
  const elDoneTitle = document.getElementById('doneTitle');
  const elDoneDesc = document.getElementById('doneDesc');
  const elBtnExtraTen = document.getElementById('btnExtraTen');
  const elBtnFreePractice = document.getElementById('btnFreePractice');

  // ==================== 发音支持 ====================
  let activeAudio = null;
  function speakWord(word) {
    if (!word) return;
    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio = null;
      }
      // 优先尝试有道在线真实现代词典语音，失败自动回退本地浏览器 SpeechSynthesis
      const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(word)}&type=1`);
      activeAudio = audio;
      audio.play().catch(() => {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(word);
          utter.lang = 'en-GB';
          utter.rate = 0.95;
          window.speechSynthesis.speak(utter);
        }
      });
    } catch (_) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(word);
        utter.lang = 'en-GB';
        window.speechSynthesis.speak(utter);
      }
    }
  }

  // ==================== 真题例句高亮目标词 ====================
  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightExamSentence(sentence, baseWord) {
    const safe = escapeHTML(sentence);
    if (!baseWord) return safe;
    // 匹配词根词干的常见屈折变化（如 precede -> precedes/preceded/preceding, refer -> referred）
    const stem = baseWord.length > 4 && baseWord.endsWith('e')
      ? baseWord.slice(0, -1)
      : baseWord.length > 4 && baseWord.endsWith('y')
        ? baseWord.slice(0, -1)
        : baseWord;
    const escapedStem = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b(${escapedStem}[a-zA-Z]{0,5})\\b`, 'gi');
    return safe.replace(regex, '<span class="exam-hl">$1</span>');
  }

  // ==================== 渲染今日刷词视图 ====================
  function getActiveUnitNum() {
    const sorted = [...ALL_WORDS].sort((a, b) => (a.unit - b.unit) || (a.page - b.page));
    for (const w of sorted) {
      const rec = records[w.id];
      if (!rec || !rec.mastered) return w.unit;
    }
    return sorted.length ? sorted[sorted.length - 1].unit : 1;
  }

  function updateGlobalStats() {
    const masteredCount = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered).length;
    const reviewLeft = sessionMode === 'ebbinghaus'
      ? sessionQueue.filter(x => x.kind === 'review' || x.kind === 'retry').length
      : 0;
    const newLeft = sessionMode === 'ebbinghaus'
      ? sessionQueue.filter(x => x.kind === 'new').length
      : 0;

    elNavDueCount.textContent = sessionMode === 'ebbinghaus' ? sessionQueue.length : 0;
    elNavMasteredCount.textContent = masteredCount;

    elStatReviewLeft.textContent = reviewLeft;
    elStatNewLeft.textContent = newLeft;
    const quota = Math.max(1, Number(settings.dailyNewLimit) || 25) + (dailyLog.extraQuota || 0);
    elStatDailyQuotaLabel.textContent = `目标 ${quota}`;

    const activeUnit = getActiveUnitNum();
    elStatCurrentUnit.textContent = `Unit ${String(activeUnit).padStart(2, '0')}`;
    elStatMasteredTotal.textContent = masteredCount;
  }

  function renderStudyView() {
    updateGlobalStats();

    const pct = sessionTotalInitial > 0
      ? Math.min(100, Math.round((sessionDoneCount / sessionTotalInitial) * 100))
      : 100;
    elSessionProgressFill.style.width = `${pct}%`;
    elSessionProgressText.textContent = sessionMode === 'practice'
      ? `${practiceTitle} · ${sessionDoneCount} / ${sessionTotalInitial}`
      : `今日进度 ${sessionDoneCount} / ${sessionTotalInitial}`;

    if (sessionQueue.length === 0) {
      elFlashcard.classList.add('hidden');
      elDonePanel.classList.remove('hidden');

      const totalMastered = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered).length;
      const unlearnedCount = ALL_WORDS.filter(w => !records[w.id]).length;

      if (sessionMode === 'practice') {
        elDoneTitle.textContent = `${practiceTitle} 抽查已完成`;
        elDoneDesc.textContent = `本次共自由抽查 ${sessionTotalInitial} 个单词（不影响日常艾宾浩斯复习排期）。`;
        elBtnExtraTen.textContent = '返回今日艾宾浩斯计划';
      } else {
        elBtnExtraTen.textContent = unlearnedCount > 0 ? '顺延再学 10 个新词' : '当前已导入词库已全部排入计划';
        elBtnExtraTen.disabled = unlearnedCount === 0;
        elDoneTitle.textContent = '今日艾宾浩斯复习与新词任务已完成';
        elDoneDesc.textContent = unlearnedCount > 0
          ? `当前词库共 ${ALL_WORDS.length} 词，累计已掌握 ${totalMastered} 词，尚有 ${unlearnedCount} 个未学新词将在后续天数按单元顺序推送。`
          : `当前已导入的 ${ALL_WORDS.length} 个单词已全部进入艾宾浩斯复习周期（已掌握 ${totalMastered} 词）。发给我新的单元图片后会自动往后衔接！`;
      }
      return;
    }

    elDonePanel.classList.add('hidden');
    elFlashcard.classList.remove('hidden');

    const currentItem = sessionQueue[0];
    const wordObj = WORD_MAP.get(currentItem.id);
    if (!wordObj) {
      sessionQueue.shift();
      renderStudyView();
      return;
    }

    const rec = records[wordObj.id] || { streak: 0, mastered: false };
    const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);

    // 顶部徽章：分频类别 + 单元 + 页码 + 当前卡片类型
    const unitCode = `Unit ${String(wordObj.unit).padStart(2, '0')}`;
    const pageNumStr = String(wordObj.page).padStart(3, '0');
    const pageCode = `P.${pageNumStr}`;
    let kindBadge = '<span class="badge badge-stone">新学词</span>';
    if (currentItem.kind === 'review') {
      kindBadge = '<span class="badge badge-crimson">曲线到期复习</span>';
    } else if (currentItem.kind === 'retry') {
      kindBadge = '<span class="badge badge-amber">今日巩固</span>';
    } else if (currentItem.kind === 'practice') {
      kindBadge = `<span class="badge badge-stone">${escapeHTML(practiceTitle)}</span>`;
    }

    elCardMetaBadges.innerHTML = `
      <span class="badge badge-sage">${escapeHTML(wordObj.category)} · ${unitCode}</span>
      <span class="badge badge-stone">${pageCode}</span>
      ${kindBadge}
    `;

    const frontFooter = document.getElementById('frontPageFooter');
    const backFooter = document.getElementById('backPageFooter');
    if (frontFooter) frontFooter.textContent = `· ${pageNumStr} ·`;
    if (backFooter) backFooter.textContent = `· ${pageNumStr} ·`;

    // 艾宾浩斯记忆阶梯点阵
    let dotsHtml = '';
    for (let i = 0; i < targetStreak; i++) {
      const filled = i < (rec.streak || 0) ? 'filled' : '';
      dotsHtml += `<span class="curve-dot ${filled}"></span>`;
    }
    elCardCurveIndicator.innerHTML = `
      <span>连对 ${rec.streak || 0}/${targetStreak}</span>
      <span class="curve-dots">${dotsHtml}</span>
    `;

    // 词头与默想态音标
    elCardWordText.textContent = wordObj.word;
    const allPhonetics = (wordObj.entries || []).map(e => e.phonetic).filter(Boolean).join('  ');
    elCardPhoneticPreview.textContent = settings.showPhoneticFront ? allPhonetics : '';
    elCardPhoneticPreview.classList.toggle('hidden', !settings.showPhoneticFront);

    if (!isRevealed) {
      elFlashcard.classList.add('unrevealed');
      elFlashcard.classList.remove('revealed');
      elRevealPrompt.classList.remove('hidden');
      elBookDetail.classList.add('hidden');
      elJudgeBar.classList.add('hidden');
    } else {
      elFlashcard.classList.remove('unrevealed');
      elFlashcard.classList.add('revealed');
      elRevealPrompt.classList.add('hidden');
      elBookDetail.classList.remove('hidden');
      elJudgeBar.classList.remove('hidden');

      renderRevealedDetail(wordObj, rec, currentItem, targetStreak);
    }
  }

  function formatMeaningWithPosPills(raw) {
    const safe = escapeHTML(raw);
    return safe.replace(/\b(v|vt|vi|n|a|adj|ad|adv|prep|conj|pron)\./g, '<span class="pos-pill">$1.</span>');
  }

  function renderRevealedDetail(wordObj, rec, currentItem, targetStreak) {
    // 1. 原书左侧豆绿中文释义栏（含多音多义与词性胶囊）
    elDetailMeaningBox.innerHTML = (wordObj.entries || [])
      .map(entry => `
        <div class="meaning-entry">
          ${entry.phonetic ? `<span class="meaning-phonetic">${escapeHTML(entry.phonetic)}</span>` : ''}
          <span class="meaning-zh">${formatMeaningWithPosPills(entry.meaning)}</span>
        </div>
      `)
      .join('');

    // 2. 原书回形针词根家族条
    if (wordObj.rootGroup) {
      const siblings = ROOT_SIBLINGS_MAP.get(`${wordObj.unit}::${wordObj.rootGroup}`) || [];
      const chips = siblings
        .map(sw => `<span class="sibling-chip ${sw === wordObj.word ? 'current' : ''}">${escapeHTML(sw)}</span>`)
        .join('');
      elDetailRootBanner.innerHTML = `
        <div class="root-banner-head">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M13.2 7.3L7.4 13.1a3.2 3.2 0 0 1-4.5-4.5l6.2-6.2a2.1 2.1 0 0 1 3 3L6.2 11.3a1.1 1.1 0 0 1-1.5-1.5L10.3 4.2"></path>
          </svg>
          <span>词根串记  ${escapeHTML(wordObj.rootGroup)}</span>
        </div>
        <div class="root-siblings">${chips}</div>
      `;
      elDetailRootBanner.classList.remove('hidden');
    } else {
      elDetailRootBanner.classList.add('hidden');
    }

    // 3. 原书 [记] [派] [短] [近] [真] 模块
    const rows = [];
    if (wordObj.memory) {
      rows.push(`
        <div class="k-row">
          <span class="k-tag k-tag-mem">[记]</span>
          <div class="k-body">${escapeHTML(wordObj.memory)}</div>
        </div>
      `);
    }
    if (wordObj.derivatives) {
      rows.push(`
        <div class="k-row">
          <span class="k-tag k-tag-der">[派]</span>
          <div class="k-body">${escapeHTML(wordObj.derivatives)}</div>
        </div>
      `);
    }
    if (wordObj.phrases) {
      rows.push(`
        <div class="k-row">
          <span class="k-tag k-tag-phr">[短]</span>
          <div class="k-body">${escapeHTML(wordObj.phrases)}</div>
        </div>
      `);
    }
    if (wordObj.synonyms) {
      rows.push(`
        <div class="k-row">
          <span class="k-tag k-tag-syn">[近]</span>
          <div class="k-body">${escapeHTML(wordObj.synonyms)}</div>
        </div>
      `);
    }
    if (wordObj.exam && wordObj.exam.en) {
      rows.push(`
        <div class="k-row k-row-exam">
          <span class="k-tag k-tag-exm">[真]</span>
          <div class="k-body">
            <div class="exam-en">
              ${highlightExamSentence(wordObj.exam.en, wordObj.word)}
              ${wordObj.exam.source ? `<span class="exam-source">${escapeHTML(wordObj.exam.source)}</span>` : ''}
            </div>
            <div class="exam-zh">${escapeHTML(wordObj.exam.zh || '')}</div>
          </div>
        </div>
      `);
    }

    elDetailKnowledgeList.innerHTML = rows.join('');

    // 4. 更新按钮下方的艾宾浩斯下次复习间隔提示
    if (sessionMode === 'practice') {
      elSubKnow.textContent = '下一题（自测不改排期）';
    } else if (currentItem.hadLapseToday) {
      elSubKnow.textContent = '今日巩固通过 · 1天后复习';
    } else {
      const nextStreak = (rec.streak || 0) + 1;
      if (nextStreak >= targetStreak) {
        elSubKnow.textContent = `满 ${targetStreak} 次连对 · 移入已掌握`;
      } else {
        const days = EBBINGHAUS_INTERVALS[Math.min(nextStreak - 1, EBBINGHAUS_INTERVALS.length - 1)];
        elSubKnow.textContent = `连对 ${nextStreak}/${targetStreak} · ${days}天后复习`;
      }
    }
  }

  // ==================== 判定与艾宾浩斯状态流转 ====================
  function revealCurrentCard() {
    if (isRevealed || sessionQueue.length === 0) return;
    isRevealed = true;
    renderStudyView();
    if (settings.autoPlayOnReveal) {
      const w = WORD_MAP.get(sessionQueue[0].id);
      if (w) speakWord(w.word);
    }
  }

  function handleJudge(action) {
    if (!isRevealed || sessionQueue.length === 0) return;
    const currentItem = sessionQueue.shift();
    const wordObj = WORD_MAP.get(currentItem.id);
    if (!wordObj) return;

    // 自由抽查模式：错词本轮末尾重看，对词直接过，不修改正式艾宾浩斯排期
    if (sessionMode === 'practice') {
      if (action === 'forgot' || action === 'vague') {
        const insertIdx = Math.min(sessionQueue.length, action === 'forgot' ? 3 : 6);
        sessionQueue.splice(insertIdx, 0, currentItem);
      } else {
        sessionDoneCount++;
      }
      isRevealed = false;
      renderStudyView();
      return;
    }

    ensureTodayLog();
    const today = getTodayStr();
    const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
    const prev = records[wordObj.id] || {
      learnedDate: today,
      lastReviewDate: today,
      nextReviewDate: today,
      streak: 0,
      mastered: false,
      totalReviews: 0
    };

    if (!prev.learnedDate) prev.learnedDate = today;
    prev.lastReviewDate = today;
    prev.totalReviews = (prev.totalReviews || 0) + 1;

    if (action === 'master_now') {
      prev.streak = targetStreak;
      prev.mastered = true;
      prev.nextReviewDate = null;
      markCompletedToday(wordObj.id);
    } else if (action === 'forgot') {
      // 没想起来：连续答对次数归零，3张卡片后今日立即重现
      prev.streak = 0;
      prev.mastered = false;
      prev.nextReviewDate = today;
      const reItem = { id: wordObj.id, kind: 'retry', hadLapseToday: true };
      const insertAt = Math.min(sessionQueue.length, 3);
      sessionQueue.splice(insertAt, 0, reItem);
    } else if (action === 'vague') {
      // 有点模糊：不跨级，稍后在今日队尾再巩固一次
      prev.mastered = false;
      prev.nextReviewDate = today;
      const reItem = { id: wordObj.id, kind: 'retry', hadLapseToday: true };
      const insertAt = Math.min(sessionQueue.length, 6);
      sessionQueue.splice(insertAt, 0, reItem);
    } else if (action === 'know') {
      if (currentItem.hadLapseToday) {
        // 今日曾卡壳/答错后的重测通过：稳妥排到 1 天后（若原阶段更高则维持至少1天后复习）
        const baseStreak = Math.max(1, prev.streak || 1);
        prev.streak = baseStreak;
        const days = EBBINGHAUS_INTERVALS[Math.min(baseStreak - 1, EBBINGHAUS_INTERVALS.length - 1)];
        prev.nextReviewDate = addDaysStr(today, days);
      } else {
        // 一次即想出：艾宾浩斯连续答对 +1
        prev.streak = (prev.streak || 0) + 1;
        if (prev.streak >= targetStreak) {
          prev.mastered = true;
          prev.nextReviewDate = null;
        } else {
          const days = EBBINGHAUS_INTERVALS[Math.min(prev.streak - 1, EBBINGHAUS_INTERVALS.length - 1)];
          prev.nextReviewDate = addDaysStr(today, days);
        }
      }
      markCompletedToday(wordObj.id);
    }

    prev.updatedAt = Date.now();
    records[wordObj.id] = prev;
    saveJSON(STORAGE_KEY_RECORDS, records);
    scheduleCloudPush();

    isRevealed = false;
    renderStudyView();
  }

  function markCompletedToday(wordId) {
    if (!dailyLog.completedIds.includes(wordId)) {
      dailyLog.completedIds.push(wordId);
      saveJSON(STORAGE_KEY_DAILY, dailyLog);
    }
    const today = getTodayStr();
    if (!studyDays.includes(today)) {
      studyDays.push(today);
      saveJSON(STORAGE_KEY_STUDY_DAYS, studyDays);
    }
    updateStreakPill();
    sessionDoneCount = dailyLog.completedIds.length;
    sessionTotalInitial = sessionDoneCount + sessionQueue.length;
  }

  // ==================== 视图 2：40 单元全局蓝图 ====================
  let activeDrawerUnit = null;

  function renderUnitsView() {
    document.getElementById('importedSummaryBadge').textContent = `已录入 ${ALL_WORDS.length} 词 / 共 40 单元`;

    const groups = [
      { title: '第一部分 · 常考词（Unit 01 – Unit 17）', badgeClass: 'badge-sage', filter: u => u.unit >= 1 && u.unit <= 17 },
      { title: '第二部分 · 偶考词（Unit 18 – Unit 30）', badgeClass: 'badge-blue', filter: u => u.unit >= 18 && u.unit <= 30 },
      { title: '第三部分 · 未考词（Unit 31 – Unit 40）', badgeClass: 'badge-amber', filter: u => u.unit >= 31 && u.unit <= 40 }
    ];

    const container = document.getElementById('unitsRoadmapContainer');
    container.innerHTML = groups.map(grp => {
      const units = ALL_UNITS.filter(grp.filter);
      const cardsHtml = units.map(u => {
        const uWords = ALL_WORDS.filter(w => w.unit === u.unit);
        const imported = uWords.length > 0;
        if (!imported) {
          return `
            <div class="unit-card locked">
              <div class="unit-top">
                <span class="unit-name">${escapeHTML(u.title)}</span>
                <span class="badge badge-stone">待发图导入</span>
              </div>
              <div class="unit-meta">按顺序推进至此处时导入</div>
            </div>
          `;
        }
        const learned = uWords.filter(w => !!records[w.id]).length;
        const mastered = uWords.filter(w => records[w.id] && records[w.id].mastered).length;
        return `
          <div class="unit-card imported" data-unit="${u.unit}">
            <div class="unit-top">
              <span class="unit-name">${escapeHTML(u.title)}</span>
              <span class="badge ${grp.badgeClass}">${uWords.length} 词</span>
            </div>
            <div class="unit-meta">已学 ${learned} · 已掌握 ${mastered}</div>
          </div>
        `;
      }).join('');

      return `
        <div class="category-block">
          <div class="category-heading">${escapeHTML(grp.title)}</div>
          <div class="units-grid">${cardsHtml}</div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.unit-card.imported').forEach(card => {
      card.addEventListener('click', () => {
        const unitNum = Number(card.getAttribute('data-unit'));
        openUnitDrawer(unitNum);
      });
    });

    if (activeDrawerUnit) {
      openUnitDrawer(activeDrawerUnit, false);
    }
  }

  function openUnitDrawer(unitNum, shouldScroll = true) {
    activeDrawerUnit = unitNum;
    const uWords = ALL_WORDS.filter(w => w.unit === unitNum);
    const drawer = document.getElementById('unitDetailDrawer');
    if (!uWords.length) {
      drawer.classList.add('hidden');
      return;
    }
    drawer.classList.remove('hidden');
    const code = String(unitNum).padStart(2, '0');
    document.getElementById('unitDrawerTitle').textContent = `Unit ${code} 原书已录入词表（${uWords.length} 词）`;
    const minP = Math.min(...uWords.map(w => w.page));
    const maxP = Math.max(...uWords.map(w => w.page));
    document.getElementById('unitDrawerSub').textContent = `覆盖原书 P.${String(minP).padStart(3, '0')} – P.${String(maxP).padStart(3, '0')} · 点击右侧按钮可单独抽查本单元`;

    const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
    document.getElementById('unitDrawerList').innerHTML = uWords.map((w, idx) => {
      const rec = records[w.id];
      const meaningText = (w.entries || []).map(e => e.meaning).join(' | ');
      const ph = (w.entries && w.entries[0] && w.entries[0].phonetic) || '';
      let statusBadge = '<span class="badge badge-stone">未学</span>';
      if (rec && rec.mastered) {
        statusBadge = '<span class="badge badge-sage">已掌握</span>';
      } else if (rec) {
        statusBadge = `<span class="badge badge-blue">连对 ${rec.streak || 0}/${targetStreak} · 下次 ${rec.nextReviewDate || '今日'}</span>`;
      }
      return `
        <div class="word-list-row">
          <div class="wl-main">
            <span class="unit-meta">#${String(idx + 1).padStart(2, '0')}</span>
            <span class="wl-word">${escapeHTML(w.word)}</span>
            <span class="wl-phonetic">${escapeHTML(ph)}</span>
            <span class="wl-meaning">${escapeHTML(meaningText)}</span>
          </div>
          <div class="wl-right">${statusBadge}</div>
        </div>
      `;
    }).join('');

    if (shouldScroll) {
      drawer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ==================== 视图 3：已掌握单词库 ====================
  function renderMasteredView() {
    const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
    document.getElementById('masteredRuleDesc').textContent =
      `连续 ${targetStreak} 次在艾宾浩斯复习节点答对（或手动点击“直接已掌握”）的单词归入此处，日常不再重复推送`;

    const q = (document.getElementById('masteredSearchInput').value || '').trim().toLowerCase();
    const masteredWords = ALL_WORDS.filter(w => {
      const rec = records[w.id];
      if (!rec || !rec.mastered) return false;
      if (!q) return true;
      const mStr = (w.entries || []).map(e => e.meaning).join(' ').toLowerCase();
      return w.word.toLowerCase().includes(q) || mStr.includes(q);
    });

    const box = document.getElementById('masteredListContainer');
    if (masteredWords.length === 0) {
      box.innerHTML = `
        <div style="padding: 42px 24px; text-align: center; color: var(--text-muted); font-size: 14px;">
          ${q ? '没有匹配的已掌握单词' : '暂无已掌握单词。刷词时连续按记忆曲线答对或点击“直接已掌握”后会自动收纳到这里。'}
        </div>
      `;
      return;
    }

    box.innerHTML = masteredWords.map(w => {
      const meaningText = (w.entries || []).map(e => e.meaning).join(' | ');
      const unitCode = `Unit ${String(w.unit).padStart(2, '0')}`;
      return `
        <div class="word-list-row">
          <div class="wl-main">
            <span class="badge badge-sage">${unitCode}</span>
            <span class="wl-word">${escapeHTML(w.word)}</span>
            <span class="wl-meaning">${escapeHTML(meaningText)}</span>
          </div>
          <div class="wl-right">
            <button class="btn-secondary btn-restore-word" data-id="${w.id}" type="button" style="padding: 5px 11px; font-size: 12px;">
              恢复推送
            </button>
          </div>
        </div>
      `;
    }).join('');

    box.querySelectorAll('.btn-restore-word').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (records[id]) {
          records[id].mastered = false;
          records[id].streak = 0;
          records[id].nextReviewDate = getTodayStr();
          records[id].updatedAt = Date.now();
          saveJSON(STORAGE_KEY_RECORDS, records);
          scheduleCloudPush();
          buildEbbinghausQueue();
          updateGlobalStats();
          renderMasteredView();
        }
      });
    });
  }

  // ==================== 视图 4：设置、备份与 GitHub Gist 云同步 ====================
  const STORAGE_KEY_SYNC = 'qihang_hb28_gistsync_v1';
  const GIST_FILENAME = 'qihang_hb28_ebbinghaus_sync.json';
  let syncConfig = loadJSON(STORAGE_KEY_SYNC, { token: '', gistId: '' });
  let pushTimer = null;

  function setSyncStatus(msg, isError = false) {
    const el = document.getElementById('syncStatusText');
    if (!el) return;
    el.textContent = msg;
    el.style.color = isError ? 'var(--rose-text)' : 'var(--sage-text)';
  }

  function mergeRemoteRecords(remoteRecords) {
    if (!remoteRecords || typeof remoteRecords !== 'object') return false;
    let changed = false;
    for (const [id, rRec] of Object.entries(remoteRecords)) {
      if (!rRec || typeof rRec !== 'object') continue;
      const lRec = records[id];
      if (!lRec || (rRec.updatedAt || 0) > (lRec.updatedAt || 0)) {
        records[id] = rRec;
        changed = true;
      }
    }
    if (changed) {
      saveJSON(STORAGE_KEY_RECORDS, records);
    }
    return changed;
  }

  async function syncWithGist(interactive = false) {
    const token = (syncConfig.token || '').trim();
    if (!token) {
      if (interactive) setSyncStatus('请先填写带有 gist 权限的 GitHub Token', true);
      return;
    }
    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${token}`
    };

    try {
      setSyncStatus('正在同步云端艾宾浩斯进度...');
      let gistId = (syncConfig.gistId || '').trim();

      // 若未填 Gist ID，先自动检索账号下是否已有同名同步 Gist
      if (!gistId) {
        const listResp = await fetch('https://api.github.com/gists?per_page=50', { headers });
        if (!listResp.ok) throw new Error(`HTTP ${listResp.status}`);
        const gists = await listResp.json();
        const found = Array.isArray(gists) && gists.find(g => g.files && g.files[GIST_FILENAME]);
        if (found) gistId = found.id;
      }

      if (gistId) {
        const getResp = await fetch(`https://api.github.com/gists/${gistId}`, { headers });
        if (!getResp.ok) throw new Error(`Gist 读取失败 (HTTP ${getResp.status})`);
        const gistData = await getResp.json();
        const fileObj = gistData.files && gistData.files[GIST_FILENAME];
        if (fileObj && fileObj.content) {
          const parsed = JSON.parse(fileObj.content);
          mergeRemoteRecords(parsed.records);
        }
        // 将合并后的最新记录回写云端
        await fetch(`https://api.github.com/gists/${gistId}`, {
          method: 'PATCH',
          headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
          body: JSON.stringify({
            files: {
              [GIST_FILENAME]: {
                content: JSON.stringify({ updatedAt: new Date().toISOString(), settings, records }, null, 2)
              }
            }
          })
        });
      } else {
        // 首次自动创建私有 Gist
        const createResp = await fetch('https://api.github.com/gists', {
          method: 'POST',
          headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
          body: JSON.stringify({
            description: '启航红宝书 28版 · 艾宾浩斯刷词进度自动云同步',
            public: false,
            files: {
              [GIST_FILENAME]: {
                content: JSON.stringify({ updatedAt: new Date().toISOString(), settings, records }, null, 2)
              }
            }
          })
        });
        if (!createResp.ok) throw new Error(`创建私有 Gist 失败 (HTTP ${createResp.status})`);
        const created = await createResp.json();
        gistId = created.id;
      }

      syncConfig.gistId = gistId;
      saveJSON(STORAGE_KEY_SYNC, syncConfig);
      const idInput = document.getElementById('inputGistId');
      if (idInput) idInput.value = gistId;

      buildEbbinghausQueue();
      renderStudyView();
      setSyncStatus(`云同步已就绪 (Gist: ${gistId.slice(0, 8)}...) · 手机与电脑自动互通`);
    } catch (err) {
      setSyncStatus(`同步失败：${err.message || '请检查 Token 是否勾选 gist 权限'}`, true);
    }
  }

  function scheduleCloudPush() {
    if (!syncConfig.token || !syncConfig.gistId) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncWithGist(false);
    }, 1800);
  }

  function syncSettingsForm() {
    document.getElementById('inputDailyLimit').value = settings.dailyNewLimit;
    document.getElementById('selectMasteryStreak').value = String(settings.masteryStreak);
    document.getElementById('chkShowPhoneticFront').checked = !!settings.showPhoneticFront;
    const elAutoPlay = document.getElementById('chkAutoPlayOnReveal');
    if (elAutoPlay) elAutoPlay.checked = !!settings.autoPlayOnReveal;
    document.getElementById('inputGistToken').value = syncConfig.token || '';
    document.getElementById('inputGistId').value = syncConfig.gistId || '';
    if (syncConfig.token && syncConfig.gistId) {
      setSyncStatus(`已绑定云同步 (Gist: ${syncConfig.gistId.slice(0, 8)}...)`);
    }
  }

  function applyNewDailyLimit(val) {
    const clean = Math.max(1, Math.min(500, Number(val) || 25));
    settings.dailyNewLimit = clean;
    document.getElementById('inputDailyLimit').value = clean;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
    buildEbbinghausQueue();
    updateGlobalStats();
  }

  // ==================== 标签页切换与事件绑定 ====================
  function switchTab(tabName) {
    elNavTabs.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });
    Object.keys(views).forEach(k => {
      views[k].classList.toggle('hidden', k !== tabName);
    });

    if (tabName === 'study') renderStudyView();
    else if (tabName === 'units') renderUnitsView();
    else if (tabName === 'mastered') renderMasteredView();
    else if (tabName === 'settings') syncSettingsForm();
  }

  elNavTabs.forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  // 点击单词卡片任意位置（除发音与底部评判按钮外）即显示中文与原书解析
  elFlashcard.addEventListener('click', (e) => {
    if (isRevealed) return;
    if (e.target.closest('#btnPlayAudio') || e.target.closest('#judgeBar')) return;
    revealCurrentCard();
  });

  // 即使点击卡片外侧的刷词区空白背景，只要处于默想态，也同样支持一键翻开
  views.study.addEventListener('click', (e) => {
    if (isRevealed) return;
    if (e.target.closest('.status-strip') || e.target.closest('#btnPlayAudio') || e.target.closest('#donePanel')) return;
    revealCurrentCard();
  });

  elBtnPlayAudio.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!sessionQueue.length) return;
    const w = WORD_MAP.get(sessionQueue[0].id);
    if (w) speakWord(w.word);
  });

  elBtnForgot.addEventListener('click', (e) => { e.stopPropagation(); handleJudge('forgot'); });
  elBtnVague.addEventListener('click', (e) => { e.stopPropagation(); handleJudge('vague'); });
  elBtnKnow.addEventListener('click', (e) => { e.stopPropagation(); handleJudge('know'); });
  elBtnMasterNow.addEventListener('click', (e) => { e.stopPropagation(); handleJudge('master_now'); });

  // 键盘快捷键：Space/Enter 翻开解析；1=没想起来，2=有点模糊，3=想出来了，M=直接已掌握，P=发音
  document.addEventListener('keydown', (e) => {
    if (views.study.classList.contains('hidden')) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA')) return;
    if (sessionQueue.length === 0) return;

    if ((e.code === 'Space' || e.code === 'Enter') && !isRevealed) {
      e.preventDefault();
      revealCurrentCard();
    } else if (e.key === 'p' || e.key === 'P') {
      e.preventDefault();
      const w = WORD_MAP.get(sessionQueue[0].id);
      if (w) speakWord(w.word);
    } else if (isRevealed) {
      if (e.key === '1') { e.preventDefault(); handleJudge('forgot'); }
      else if (e.key === '2') { e.preventDefault(); handleJudge('vague'); }
      else if (e.key === '3' || e.code === 'Space') { e.preventDefault(); handleJudge('know'); }
      else if (e.key === 'm' || e.key === 'M') { e.preventDefault(); handleJudge('master_now'); }
    }
  });

  // 完成面板按钮
  elBtnExtraTen.addEventListener('click', () => {
    if (sessionMode === 'practice') {
      buildEbbinghausQueue();
      renderStudyView();
      return;
    }
    ensureTodayLog();
    dailyLog.extraQuota = (dailyLog.extraQuota || 0) + 10;
    saveJSON(STORAGE_KEY_DAILY, dailyLog);
    buildEbbinghausQueue();
    renderStudyView();
  });

  elBtnFreePractice.addEventListener('click', () => {
    const learnedPool = ALL_WORDS.filter(w => !!records[w.id]);
    const pool = learnedPool.length > 0 ? learnedPool : ALL_WORDS;
    startPracticeQueue(pool, '随机抽查自测');
  });

  // 单元抽屉按钮
  document.getElementById('btnCloseUnitDrawer').addEventListener('click', () => {
    activeDrawerUnit = null;
    document.getElementById('unitDetailDrawer').classList.add('hidden');
  });

  document.getElementById('btnPracticeThisUnit').addEventListener('click', () => {
    if (!activeDrawerUnit) return;
    const uWords = ALL_WORDS.filter(w => w.unit === activeDrawerUnit);
    const code = String(activeDrawerUnit).padStart(2, '0');
    startPracticeQueue(uWords, `Unit ${code} 专项抽查`);
  });

  // 已掌握搜索
  document.getElementById('masteredSearchInput').addEventListener('input', renderMasteredView);

  // 设置项事件
  document.querySelectorAll('.quota-preset').forEach(btn => {
    btn.addEventListener('click', () => applyNewDailyLimit(btn.getAttribute('data-val')));
  });

  document.getElementById('inputDailyLimit').addEventListener('change', (e) => {
    applyNewDailyLimit(e.target.value);
  });

  document.getElementById('selectMasteryStreak').addEventListener('change', (e) => {
    settings.masteryStreak = Number(e.target.value) || 5;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
    updateGlobalStats();
  });

  document.getElementById('chkShowPhoneticFront').addEventListener('change', (e) => {
    settings.showPhoneticFront = !!e.target.checked;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
  });

  document.getElementById('chkAutoPlayOnReveal').addEventListener('change', (e) => {
    settings.autoPlayOnReveal = !!e.target.checked;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
  });

  document.getElementById('btnToggleTheme').addEventListener('click', () => {
    settings.darkMode = !settings.darkMode;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
    applyTheme();
  });

  // 导出 / 导入备份
  document.getElementById('btnExportBackup').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings,
      records,
      dailyLog
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `启航红宝书_艾宾浩斯进度备份_${getTodayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  const elFileImport = document.getElementById('fileImportBackup');
  document.getElementById('btnImportBackup').addEventListener('click', () => elFileImport.click());
  elFileImport.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        if (data.records && typeof data.records === 'object') {
          records = data.records;
          saveJSON(STORAGE_KEY_RECORDS, records);
        }
        if (data.settings && typeof data.settings === 'object') {
          Object.assign(settings, data.settings);
          saveJSON(STORAGE_KEY_SETTINGS, settings);
        }
        syncSettingsForm();
        buildEbbinghausQueue();
        renderStudyView();
        alert('学习进度备份已成功导入！');
      } catch (_) {
        alert('备份文件格式有误，请确认选择的是导出的 .json 文件。');
      }
      elFileImport.value = '';
    };
    reader.readAsText(file);
  });

  // 云同步按钮绑定
  document.getElementById('btnSyncPullPush').addEventListener('click', () => {
    syncConfig.token = (document.getElementById('inputGistToken').value || '').trim();
    syncConfig.gistId = (document.getElementById('inputGistId').value || '').trim();
    saveJSON(STORAGE_KEY_SYNC, syncConfig);
    syncWithGist(true);
  });

  document.getElementById('btnClearSync').addEventListener('click', () => {
    syncConfig = { token: '', gistId: '' };
    saveJSON(STORAGE_KEY_SYNC, syncConfig);
    document.getElementById('inputGistToken').value = '';
    document.getElementById('inputGistId').value = '';
    setSyncStatus('已断开云同步（本地记忆记录不受影响）');
  });

  // 初始化启动
  applyTheme();
  updateStreakPill();
  buildEbbinghausQueue();
  renderStudyView();
  if (syncConfig.token) {
    syncWithGist(false);
  }
})();

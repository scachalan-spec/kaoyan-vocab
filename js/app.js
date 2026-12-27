(() => {
  'use strict';

  // 标准艾宾浩斯记忆间隔（单位：天）
  // 第1次答对 -> 1天后复习；第2次连续答对 -> 2天后；第3次 -> 4天后；第4次 -> 7天后；第5次 -> 15天后；第6次 -> 30天后
  const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15, 30];

  const STORAGE_KEY_RECORDS = 'qihang_hb28_records_v1';
  const STORAGE_KEY_SETTINGS = 'qihang_hb28_settings_v1';
  const STORAGE_KEY_DAILY = 'qihang_hb28_daily_v1';
  const STORAGE_KEY_MISTAKES = 'qihang_hb28_mistakes_v1';
  const STORAGE_KEY_SENSES = 'qihang_hb28_senses_v1';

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
      hideKnownSenses: true,
      showPhoneticFront: false,
      autoPlayOnNext: true,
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

  // 每日错误单词库：按日期分桶记录每次「没想起来」与「有点模糊」，方便睡前重刷
  // 结构: { 'YYYY-MM-DD': { [wordId]: { forgotCount, vagueCount, lastType, reviewedAtNight, updatedAt } } }
  let dailyMistakes = loadJSON(STORAGE_KEY_MISTAKES, {});
  if (!dailyMistakes || typeof dailyMistakes !== 'object' || Array.isArray(dailyMistakes)) {
    dailyMistakes = {};
  }

  // 多义词各义项掌握标记：{ [wordId]: { updatedAt: number, map: { [senseKey]: 'known' | 'missed' } } }
  let senseMarks = loadJSON(STORAGE_KEY_SENSES, {});
  if (!senseMarks || typeof senseMarks !== 'object' || Array.isArray(senseMarks)) {
    senseMarks = {};
  }

  const PARSED_SENSES_CACHE = new Map();
  let activeRevealedWordId = null;
  let cardInitialKnownKeys = new Set();
  let cardExpandKnown = false;

  function parseEntryGroups(rawMeaning) {
    const str = String(rawMeaning || '').trim();
    if (!str) return [];
    const posRegex = /(?:^|\s+)((?:v|vt|vi|n|a|adj|ad|adv|prep|conj|pron|num|art|int)(?:\/(?:v|vt|vi|n|a|adj|ad|adv|prep|conj|pron))*)\.\s*/g;
    const matches = [];
    let m;
    while ((m = posRegex.exec(str)) !== null) {
      const posToken = m[1] + '.';
      const tokenStart = m.index + m[0].indexOf(m[1]);
      const bodyStart = m.index + m[0].length;
      matches.push({ pos: posToken, tokenStart, bodyStart });
    }

    const rawGroups = [];
    if (matches.length === 0) {
      rawGroups.push({ pos: '', body: str });
    } else {
      if (matches[0].tokenStart > 0) {
        const pre = str.slice(0, matches[0].tokenStart).trim();
        if (pre) rawGroups.push({ pos: '', body: pre });
      }
      for (let i = 0; i < matches.length; i++) {
        const end = i + 1 < matches.length ? matches[i + 1].tokenStart : str.length;
        rawGroups.push({ pos: matches[i].pos, body: str.slice(matches[i].bodyStart, end).trim() });
      }
    }

    return rawGroups.map(g => {
      const senses = [];
      let buf = '';
      let depth = 0;
      for (const ch of g.body) {
        if (ch === '（' || ch === '(') { depth++; buf += ch; }
        else if (ch === '）' || ch === ')') { depth = Math.max(0, depth - 1); buf += ch; }
        else if ((ch === '；' || ch === ';') && depth === 0) {
          if (buf.trim()) senses.push(buf.trim());
          buf = '';
        } else {
          buf += ch;
        }
      }
      if (buf.trim()) senses.push(buf.trim());
      return { pos: g.pos, senses };
    });
  }

  function getParsedWordSenses(wordObj) {
    if (!wordObj) return { entries: [], allKeys: [] };
    if (PARSED_SENSES_CACHE.has(wordObj.id)) {
      return PARSED_SENSES_CACHE.get(wordObj.id);
    }
    const allKeys = [];
    const keyCounter = new Map();
    const entries = (wordObj.entries || []).map(entry => {
      const groups = parseEntryGroups(entry.meaning).map(grp => {
        const items = grp.senses.map(text => {
          const baseKey = `${grp.pos}::${text}`;
          const seen = keyCounter.get(baseKey) || 0;
          keyCounter.set(baseKey, seen + 1);
          const key = seen === 0 ? baseKey : `${baseKey}#${seen}`;
          allKeys.push(key);
          return { text, key };
        });
        return { pos: grp.pos, items };
      });
      return { phonetic: entry.phonetic || '', groups };
    });
    const res = { entries, allKeys };
    PARSED_SENSES_CACHE.set(wordObj.id, res);
    return res;
  }

  function getWordSenseStates(wordObj) {
    const parsed = getParsedWordSenses(wordObj);
    const recObj = senseMarks[wordObj.id];
    const rawMap = (recObj && recObj.map && typeof recObj.map === 'object') ? recObj.map : {};
    const hasAnyKnown = parsed.allKeys.some(k => rawMap[k] === 'known');
    const stateMap = {};
    let knownCount = 0;
    let missedCount = 0;
    let hasAnyMark = false;

    for (const k of parsed.allKeys) {
      if (rawMap[k] === 'known' || rawMap[k] === 'missed') hasAnyMark = true;
      if (rawMap[k] === 'known') {
        stateMap[k] = 'known';
        knownCount++;
      } else if (rawMap[k] === 'missed' || hasAnyKnown) {
        stateMap[k] = 'missed';
        missedCount++;
      } else {
        stateMap[k] = 'normal';
      }
    }

    return {
      parsed,
      stateMap,
      total: parsed.allKeys.length,
      knownCount,
      missedCount,
      hasAnyMark
    };
  }

  function prepareSenseRevealSnapshot(wordId, force = false) {
    if (!force && activeRevealedWordId === wordId) return;
    activeRevealedWordId = wordId;
    cardExpandKnown = false;
    const recObj = senseMarks[wordId];
    const rawMap = (recObj && recObj.map && typeof recObj.map === 'object') ? recObj.map : {};
    cardInitialKnownKeys = new Set(
      Object.keys(rawMap).filter(k => rawMap[k] === 'known')
    );
  }

  function toggleSenseMark(wordObj, senseKey) {
    if (!wordObj || !senseKey) return;
    const { stateMap } = getWordSenseStates(wordObj);
    const curVisual = stateMap[senseKey] || 'normal';
    const curEntry = senseMarks[wordObj.id];
    const nextMap = Object.assign({}, (curEntry && curEntry.map) || {});

    if (curVisual === 'normal' || curVisual === 'missed') {
      nextMap[senseKey] = 'known';
    } else {
      nextMap[senseKey] = 'missed';
    }

    senseMarks[wordObj.id] = {
      updatedAt: Date.now(),
      map: nextMap
    };
    saveJSON(STORAGE_KEY_SENSES, senseMarks);
    scheduleCloudPush();
  }

  function resetWordSenseMarks(wordObj) {
    if (!wordObj) return;
    delete senseMarks[wordObj.id];
    cardInitialKnownKeys = new Set();
    cardExpandKnown = false;
    saveJSON(STORAGE_KEY_SENSES, senseMarks);
    scheduleCloudPush();
  }

  function renderInlineMeaningHTML(wordObj) {
    const { parsed, stateMap, hasAnyMark } = getWordSenseStates(wordObj);
    if (!hasAnyMark) {
      const rawText = (wordObj.entries || []).map(e => e.meaning).join(' | ');
      return formatMeaningWithPosPills(rawText);
    }
    return parsed.entries.map(entry => {
      return entry.groups.map(grp => {
        const posHtml = grp.pos ? `<span class="pos-pill">${escapeHTML(grp.pos)}</span>` : '';
        const sensesHtml = grp.items.map(it => {
          const st = stateMap[it.key];
          if (st === 'missed') {
            return `<span class="wl-sense-missed">${escapeHTML(it.text)}</span>`;
          }
          if (st === 'known') {
            return `<span class="wl-sense-known">${escapeHTML(it.text)}</span>`;
          }
          return escapeHTML(it.text);
        }).join('；');
        return `${posHtml}${sensesHtml}`;
      }).join('  ');
    }).join(' | ');
  }

  const SVG_MOON_INLINE = '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: -1.5px; margin-right: 3px;" aria-hidden="true"><path d="M13.4 10.1A5.7 5.7 0 0 1 5.9 2.6a5.7 5.7 0 1 0 7.5 7.5z"></path></svg>';

  let selectedMistakeDate = getTodayStr();
  let selectedMistakeFilter = 'all';

  function recordDailyMistake(wordId, type) {
    const today = getTodayStr();
    if (!dailyMistakes[today] || typeof dailyMistakes[today] !== 'object') {
      dailyMistakes[today] = {};
    }
    const prev = dailyMistakes[today][wordId] || {
      forgotCount: 0,
      vagueCount: 0,
      lastType: type,
      reviewedAtNight: false,
      updatedAt: 0
    };
    if (type === 'forgot') {
      prev.forgotCount = (prev.forgotCount || 0) + 1;
    } else {
      prev.vagueCount = (prev.vagueCount || 0) + 1;
    }
    prev.lastType = type;
    prev.reviewedAtNight = false;
    prev.updatedAt = Date.now();
    dailyMistakes[today][wordId] = prev;
    saveJSON(STORAGE_KEY_MISTAKES, dailyMistakes);
    scheduleCloudPush();
  }

  function setMistakeReviewed(dateKey, wordId, reviewed) {
    const now = Date.now();
    if (dateKey === 'ALL') {
      for (const bucket of Object.values(dailyMistakes)) {
        if (bucket && bucket[wordId]) {
          bucket[wordId].reviewedAtNight = !!reviewed;
          bucket[wordId].updatedAt = now;
        }
      }
    } else if (dailyMistakes[dateKey] && dailyMistakes[dateKey][wordId]) {
      dailyMistakes[dateKey][wordId].reviewedAtNight = !!reviewed;
      dailyMistakes[dateKey][wordId].updatedAt = now;
    }
    saveJSON(STORAGE_KEY_MISTAKES, dailyMistakes);
    scheduleCloudPush();
  }

  function removeMistakeEntry(dateKey, wordId) {
    if (dateKey === 'ALL') {
      for (const [d, bucket] of Object.entries(dailyMistakes)) {
        if (bucket && bucket[wordId]) {
          delete bucket[wordId];
          if (Object.keys(bucket).length === 0) delete dailyMistakes[d];
        }
      }
    } else if (dailyMistakes[dateKey] && dailyMistakes[dateKey][wordId]) {
      delete dailyMistakes[dateKey][wordId];
      if (Object.keys(dailyMistakes[dateKey]).length === 0) {
        delete dailyMistakes[dateKey];
      }
    }
    saveJSON(STORAGE_KEY_MISTAKES, dailyMistakes);
    scheduleCloudPush();
  }

  function getMistakeEntriesForDate(dateKey) {
    if (dateKey === 'ALL') {
      const agg = new Map();
      for (const [d, bucket] of Object.entries(dailyMistakes)) {
        if (!bucket || typeof bucket !== 'object') continue;
        for (const [wid, info] of Object.entries(bucket)) {
          const w = WORD_MAP.get(wid);
          if (!w || !info) continue;
          const cur = agg.get(wid) || {
            word: w,
            entry: {
              forgotCount: 0,
              vagueCount: 0,
              lastType: 'vague',
              reviewedAtNight: true,
              updatedAt: 0,
              daysCount: 0,
              lastDate: ''
            }
          };
          cur.entry.forgotCount += Number(info.forgotCount) || 0;
          cur.entry.vagueCount += Number(info.vagueCount) || 0;
          cur.entry.daysCount += 1;
          if (!info.reviewedAtNight) cur.entry.reviewedAtNight = false;
          if ((info.updatedAt || 0) >= cur.entry.updatedAt) {
            cur.entry.updatedAt = info.updatedAt || 0;
            cur.entry.lastType = info.lastType || cur.entry.lastType;
            cur.entry.lastDate = d;
          }
          agg.set(wid, cur);
        }
      }
      return [...agg.values()].sort((a, b) => {
        if (a.entry.reviewedAtNight !== b.entry.reviewedAtNight) {
          return a.entry.reviewedAtNight ? 1 : -1;
        }
        const scoreA = a.entry.forgotCount * 2 + a.entry.vagueCount;
        const scoreB = b.entry.forgotCount * 2 + b.entry.vagueCount;
        if (scoreB !== scoreA) return scoreB - scoreA;
        return (b.entry.updatedAt || 0) - (a.entry.updatedAt || 0);
      });
    }

    const bucket = dailyMistakes[dateKey];
    if (!bucket || typeof bucket !== 'object') return [];
    const list = [];
    for (const [wid, info] of Object.entries(bucket)) {
      const w = WORD_MAP.get(wid);
      if (!w || !info) continue;
      list.push({ word: w, entry: info });
    }
    return list.sort((a, b) => {
      if (!!a.entry.reviewedAtNight !== !!b.entry.reviewedAtNight) {
        return a.entry.reviewedAtNight ? 1 : -1;
      }
      if (a.entry.lastType !== b.entry.lastType) {
        return a.entry.lastType === 'forgot' ? -1 : 1;
      }
      const totalA = (a.entry.forgotCount || 0) + (a.entry.vagueCount || 0);
      const totalB = (b.entry.forgotCount || 0) + (b.entry.vagueCount || 0);
      if (totalB !== totalA) return totalB - totalA;
      return (b.entry.updatedAt || 0) - (a.entry.updatedAt || 0);
    });
  }

  function formatDatePillLabel(dateStr) {
    const today = getTodayStr();
    if (dateStr === today) return '今天';
    if (dateStr === addDaysStr(today, -1)) return '昨天';
    const curYear = today.slice(0, 4);
    return dateStr.startsWith(curYear + '-') ? dateStr.slice(5) : dateStr;
  }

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
  // mode: 'ebbinghaus' (日常艾宾浩斯计划) | 'mistakes' (睡前错词专刷) | 'practice' (自由抽查，不改记忆曲线)
  let sessionMode = 'ebbinghaus';
  let practiceTitle = '';
  let activeMistakeReviewDate = null;
  let sessionQueue = [];     // 元素: { id, kind: 'review'|'new'|'retry'|'practice'|'mistake_review', hadLapseToday?: boolean }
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
    activeMistakeReviewDate = null;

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
    activeMistakeReviewDate = null;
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
    playCurrentQueueWordIfEnabled();
  }

  function startMistakeReview(dateKey, onlyPending = false) {
    const items = getMistakeEntriesForDate(dateKey);
    const filtered = onlyPending ? items.filter(it => !it.entry.reviewedAtNight) : items;
    if (!filtered.length) {
      alert(onlyPending ? '该日期的错词今晚已经全部刷完过关啦！' : '该日期暂无错误单词记录。');
      return;
    }
    sessionMode = 'mistakes';
    activeMistakeReviewDate = dateKey;
    const labelPrefix = dateKey === 'ALL'
      ? '全部历史错词'
      : (dateKey === getTodayStr() ? '今日错词' : `${formatDatePillLabel(dateKey)} 错词`);
    practiceTitle = `睡前专刷 · ${labelPrefix}`;
    sessionQueue = filtered.map(it => ({
      id: it.word.id,
      kind: 'mistake_review',
      hadLapseToday: false
    }));
    sessionDoneCount = 0;
    sessionTotalInitial = sessionQueue.length;
    isRevealed = false;
    switchTab('study');
    renderStudyView();
    playCurrentQueueWordIfEnabled();
  }

  // ==================== DOM 引用 ====================
  const elNavTabs = document.querySelectorAll('.nav-tab');
  const elNavDueCount = document.getElementById('navDueCount');
  const elNavMistakeCount = document.getElementById('navMistakeCount');
  const elNavMasteredCount = document.getElementById('navMasteredCount');

  const views = {
    study: document.getElementById('view-study'),
    mistakes: document.getElementById('view-mistakes'),
    units: document.getElementById('view-units'),
    mastered: document.getElementById('view-mastered'),
    settings: document.getElementById('view-settings')
  };

  const elSessionModeBanner = document.getElementById('sessionModeBanner');
  const elModeBannerBadge = document.getElementById('modeBannerBadge');
  const elModeBannerText = document.getElementById('modeBannerText');
  const elBtnExitSpecialMode = document.getElementById('btnExitSpecialMode');

  const elTodayMistakeShortcut = document.getElementById('todayMistakeShortcut');
  const elTodayMistakeShortcutText = document.getElementById('todayMistakeShortcutText');
  const elBtnQuickNightReview = document.getElementById('btnQuickNightReview');
  const elBtnQuickOpenMistakes = document.getElementById('btnQuickOpenMistakes');

  const elStatusStrip = document.getElementById('statusStrip');
  const elStatReviewLeft = document.getElementById('statReviewLeft');
  const elStatNewLeft = document.getElementById('statNewLeft');
  const elStatDailyQuotaLabel = document.getElementById('statDailyQuotaLabel');
  const elStatCurrentUnit = document.getElementById('statCurrentUnit');
  const elStatMasteredTotal = document.getElementById('statMasteredTotal');

  const elStatInspectorDrawer = document.getElementById('statInspectorDrawer');
  const elStatInspectorTitle = document.getElementById('statInspectorTitle');
  const elStatInspectorSub = document.getElementById('statInspectorSub');
  const elStatInspectorActions = document.getElementById('statInspectorActions');
  const elStatInspectorPills = document.getElementById('statInspectorPills');
  const elStatInspectorSearch = document.getElementById('statInspectorSearch');
  const elBtnToggleInspectorMask = document.getElementById('btnToggleInspectorMask');
  const elStatInspectorList = document.getElementById('statInspectorList');

  const elSessionProgressWrap = document.getElementById('sessionProgressWrap');
  const elSessionProgressFill = document.getElementById('sessionProgressFill');
  const elSessionProgressText = document.getElementById('sessionProgressText');

  const elFlashcard = document.getElementById('flashcard');
  const elCardMetaBadges = document.getElementById('cardMetaBadges');
  const elCardCurveIndicator = document.getElementById('cardCurveIndicator');
  const elCardWordText = document.getElementById('cardWordText');
  const elCardPhoneticPreview = document.getElementById('cardPhoneticPreview');
  const elCardSenseCue = document.getElementById('cardSenseCue');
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
  const elSubForgot = document.getElementById('subForgot');
  const elSubVague = document.getElementById('subVague');
  const elSubKnow = document.getElementById('subKnow');

  const elDonePanel = document.getElementById('donePanel');
  const elDoneTitle = document.getElementById('doneTitle');
  const elDoneDesc = document.getElementById('doneDesc');
  const elBtnDoneNightReview = document.getElementById('btnDoneNightReview');
  const elBtnExtraTen = document.getElementById('btnExtraTen');
  const elBtnFreePractice = document.getElementById('btnFreePractice');

  // ==================== 发音支持 ====================
  let activeAudio = null;
  let audioSeq = 0;
  let speakingTimer = null;

  function setAudioSpeakingUI(active) {
    if (!elBtnPlayAudio) return;
    if (speakingTimer) {
      clearTimeout(speakingTimer);
      speakingTimer = null;
    }
    elBtnPlayAudio.classList.toggle('is-speaking', !!active);
    if (active) {
      speakingTimer = setTimeout(() => {
        elBtnPlayAudio.classList.remove('is-speaking');
      }, 1000);
    }
  }

  function speakWord(word) {
    if (!word) return;
    const speakTarget = String(word).split('/')[0].trim();
    const mySeq = ++audioSeq;
    setAudioSpeakingUI(true);
    try {
      if (activeAudio) {
        activeAudio.pause();
        activeAudio.src = '';
        activeAudio = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      // 优先尝试有道在线真实现代词典语音，失败自动回退本地浏览器 SpeechSynthesis
      const audio = new Audio(`https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(speakTarget)}&type=1`);
      activeAudio = audio;
      audio.addEventListener('ended', () => {
        if (mySeq === audioSeq) setAudioSpeakingUI(false);
      });
      audio.play().catch(() => {
        if (mySeq !== audioSeq) return;
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(speakTarget);
          utter.lang = 'en-GB';
          utter.rate = 0.95;
          utter.onend = () => { if (mySeq === audioSeq) setAudioSpeakingUI(false); };
          window.speechSynthesis.speak(utter);
        }
      });
    } catch (_) {
      if (mySeq !== audioSeq) return;
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(speakTarget);
        utter.lang = 'en-GB';
        utter.rate = 0.95;
        utter.onend = () => { if (mySeq === audioSeq) setAudioSpeakingUI(false); };
        window.speechSynthesis.speak(utter);
      }
    }
  }

  function playCurrentQueueWordIfEnabled() {
    if (!settings.autoPlayOnNext || sessionQueue.length === 0) return;
    const nextWord = WORD_MAP.get(sessionQueue[0].id);
    if (nextWord) speakWord(nextWord.word);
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
    // 兼容斜杠双拼写词（如 artefact/artifact）及常见屈折变化
    const stems = String(baseWord)
      .split('/')
      .map(s => s.trim())
      .filter(Boolean)
      .map(w => {
        const stem = w.length > 4 && w.endsWith('e')
          ? w.slice(0, -1)
          : w.length > 4 && w.endsWith('y')
            ? w.slice(0, -1)
            : w;
        return stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      });
    if (!stems.length) return safe;
    const regex = new RegExp(`\\b((?:${stems.join('|')})[a-zA-Z]{0,5})\\b`, 'gi');
    return safe.replace(regex, '<span class="exam-hl">$1</span>');
  }

  // ==================== 渲染今日刷词视图 & 四宫格交互检视 ====================
  let activeStatPanel = null; // 'review' | 'new' | 'unit' | 'mastered' | null
  let inspectorSubFilter = '';
  let inspectorUnitNum = null;
  let inspectorMaskMeanings = false;
  let inspectorExpandedIds = new Set();

  function getActiveUnitNum() {
    const sorted = [...ALL_WORDS].sort((a, b) => (a.unit - b.unit) || (a.page - b.page));
    for (const w of sorted) {
      const rec = records[w.id];
      if (!rec || !rec.mastered) return w.unit;
    }
    return sorted.length ? sorted[sorted.length - 1].unit : 1;
  }

  function computeEbbinghausPlanBuckets() {
    ensureTodayLog();
    const today = getTodayStr();
    const dueWords = [];
    const dueSet = new Set();
    const upcomingWords = [];
    const reviewedTodayWords = [];
    const startedTodayWords = [];

    if (sessionMode === 'ebbinghaus') {
      for (const item of sessionQueue) {
        if (item.kind === 'review' || item.kind === 'retry') {
          const w = WORD_MAP.get(item.id);
          if (w && !dueSet.has(w.id)) {
            dueSet.add(w.id);
            dueWords.push(w);
          }
        }
      }
    }

    for (const w of ALL_WORDS) {
      const rec = records[w.id];
      if (!rec) continue;
      if (rec.learnedDate === today) {
        startedTodayWords.push(w);
      } else if (rec.lastReviewDate === today) {
        reviewedTodayWords.push(w);
      }
      if (rec.mastered) continue;
      if (rec.nextReviewDate && rec.nextReviewDate <= today) {
        if (!dueSet.has(w.id)) {
          dueSet.add(w.id);
          dueWords.push(w);
        }
      } else if (rec.nextReviewDate && rec.nextReviewDate > today) {
        upcomingWords.push(w);
      }
    }

    upcomingWords.sort((a, b) => {
      const ra = (records[a.id] && records[a.id].nextReviewDate) || '';
      const rb = (records[b.id] && records[b.id].nextReviewDate) || '';
      return ra.localeCompare(rb) || (a.unit - b.unit) || (a.page - b.page);
    });

    let queuedNewWords = [];
    if (sessionMode === 'ebbinghaus') {
      queuedNewWords = sessionQueue
        .filter(x => x.kind === 'new')
        .map(x => WORD_MAP.get(x.id))
        .filter(Boolean);
    } else {
      const targetNewToday = Math.max(1, Number(settings.dailyNewLimit) || 25) + (dailyLog.extraQuota || 0);
      const remainingAllowance = Math.max(0, targetNewToday - startedTodayWords.length);
      if (remainingAllowance > 0) {
        const sortedWords = [...ALL_WORDS].sort((a, b) => (a.unit - b.unit) || (a.page - b.page));
        for (const w of sortedWords) {
          if (queuedNewWords.length >= remainingAllowance) break;
          if (!records[w.id]) queuedNewWords.push(w);
        }
      }
    }

    return {
      dueWords,
      upcomingWords,
      reviewedTodayWords,
      queuedNewWords,
      startedTodayWords
    };
  }

  function updateGlobalStats() {
    const masteredCount = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered).length;
    const todayMistakes = getMistakeEntriesForDate(getTodayStr());
    const todayMistakeTotal = todayMistakes.length;
    const todayMistakePending = todayMistakes.filter(it => !it.entry.reviewedAtNight).length;

    const plan = computeEbbinghausPlanBuckets();
    const reviewLeft = plan.dueWords.length;
    const newLeft = plan.queuedNewWords.length;

    elNavDueCount.textContent = reviewLeft + newLeft;
    if (elNavMistakeCount) {
      elNavMistakeCount.textContent = todayMistakeTotal;
      elNavMistakeCount.classList.toggle('is-zero', todayMistakeTotal === 0);
    }
    elNavMasteredCount.textContent = masteredCount;

    elStatReviewLeft.textContent = reviewLeft;
    elStatNewLeft.textContent = newLeft;
    const quota = Math.max(1, Number(settings.dailyNewLimit) || 25) + (dailyLog.extraQuota || 0);
    elStatDailyQuotaLabel.textContent = `目标 ${quota}`;

    const activeUnit = getActiveUnitNum();
    elStatCurrentUnit.textContent = `Unit ${String(activeUnit).padStart(2, '0')}`;
    elStatMasteredTotal.textContent = masteredCount;

    // 专项模式条（睡前错词专刷 / 自由抽查）
    if (elSessionModeBanner) {
      if (sessionMode === 'mistakes') {
        elSessionModeBanner.classList.remove('hidden');
        elModeBannerBadge.innerHTML = `${SVG_MOON_INLINE}${escapeHTML(practiceTitle)}`;
        elModeBannerText.textContent = '专攻错词，答对自动标为「睡前已过」，不打乱白天曲线排期';
      } else if (sessionMode === 'practice') {
        elSessionModeBanner.classList.remove('hidden');
        elModeBannerBadge.textContent = practiceTitle;
        elModeBannerText.textContent = '自由抽查模式，不改动艾宾浩斯复习周期（答错仍会自动记入今日错词库）';
      } else {
        elSessionModeBanner.classList.add('hidden');
      }
    }

    // 今日错词快捷睡前重刷条（日常主计划且有今日错词时轻盈显示）
    if (elTodayMistakeShortcut) {
      const showShortcut = sessionMode === 'ebbinghaus' && todayMistakeTotal > 0 && sessionQueue.length > 0;
      elTodayMistakeShortcut.classList.toggle('hidden', !showShortcut);
      if (showShortcut) {
        elTodayMistakeShortcutText.textContent = todayMistakePending > 0
          ? `今日已收录 ${todayMistakeTotal} 个错词（待睡前巩固 ${todayMistakePending} 词）`
          : `今日 ${todayMistakeTotal} 个错词已全部睡前巩固过关`;
        elBtnQuickNightReview.textContent = todayMistakePending > 0 ? '睡前重刷' : '再刷一遍';
      }
    }

    if (activeStatPanel) {
      renderStatInspector();
    }
  }

  function syncStatCellActiveUI() {
    if (!elStatusStrip) return;
    elStatusStrip.querySelectorAll('[data-stat-panel]').forEach(btn => {
      const isAct = btn.getAttribute('data-stat-panel') === activeStatPanel;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-expanded', isAct ? 'true' : 'false');
    });
  }

  function closeStatPanel() {
    activeStatPanel = null;
    if (elStatInspectorDrawer) elStatInspectorDrawer.classList.add('hidden');
    syncStatCellActiveUI();
  }

  function openOrToggleStatPanel(kind) {
    if (activeStatPanel === kind) {
      closeStatPanel();
      return;
    }
    activeStatPanel = kind;
    inspectorExpandedIds = new Set();
    if (elStatInspectorSearch) elStatInspectorSearch.value = '';
    const plan = computeEbbinghausPlanBuckets();

    if (kind === 'review') {
      inspectorSubFilter = plan.dueWords.length > 0
        ? 'due'
        : (plan.upcomingWords.length > 0 ? 'upcoming' : 'due');
    } else if (kind === 'new') {
      inspectorSubFilter = 'all';
    } else if (kind === 'unit') {
      inspectorUnitNum = getActiveUnitNum();
      inspectorSubFilter = 'all';
    } else if (kind === 'mastered') {
      const hasMastered = ALL_WORDS.some(w => records[w.id] && records[w.id].mastered);
      inspectorSubFilter = hasMastered ? 'mastered' : 'mastered';
    }

    syncStatCellActiveUI();
    renderStatInspector();
  }

  function renderInspectorWordDetailHTML(wordObj) {
    const blocks = [];
    if (wordObj.rootGroup) {
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-phr">词根</span>` +
          `<div>${escapeHTML(wordObj.rootGroup)}</div>` +
        `</div>`
      );
    }
    if (wordObj.memory) {
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-mem">[记]</span>` +
          `<div>${escapeHTML(wordObj.memory)}</div>` +
        `</div>`
      );
    }
    if (wordObj.derivatives) {
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-der">[派]</span>` +
          `<div>${escapeHTML(wordObj.derivatives)}</div>` +
        `</div>`
      );
    }
    if (wordObj.phrases) {
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-phr">[短]</span>` +
          `<div>${escapeHTML(wordObj.phrases)}</div>` +
        `</div>`
      );
    }
    if (wordObj.synonyms) {
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-syn">[近]</span>` +
          `<div>${escapeHTML(wordObj.synonyms)}</div>` +
        `</div>`
      );
    }
    if (wordObj.exam && wordObj.exam.en) {
      const srcTag = wordObj.exam.source
        ? `<span class="exam-source">${escapeHTML(wordObj.exam.source)}</span>`
        : '';
      blocks.push(
        `<div class="inspector-detail-row">` +
          `<span class="k-tag k-tag-exm">[真]</span>` +
          `<div>` +
            `<div style="font-family: var(--font-word); color: var(--text-primary);">${highlightExamSentence(wordObj.exam.en, wordObj.word)}${srcTag}</div>` +
            (wordObj.exam.zh ? `<div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">${escapeHTML(wordObj.exam.zh)}</div>` : '') +
          `</div>` +
        `</div>`
      );
    }
    if (!blocks.length) {
      return `<div class="inspector-detail"><div style="color: var(--text-muted);">该词暂无额外拓展条目</div></div>`;
    }
    return `<div class="inspector-detail">${blocks.join('')}</div>`;
  }

  function buildStatInspectorModel() {
    const today = getTodayStr();
    const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
    const plan = computeEbbinghausPlanBuckets();

    if (activeStatPanel === 'review') {
      const pills = [
        { key: 'due', label: `当前待复习 (${plan.dueWords.length})` },
        { key: 'upcoming', label: `未来待到期 (${plan.upcomingWords.length})` },
        { key: 'done', label: `今日已复习 (${plan.reviewedTodayWords.length})` }
      ];
      if (!pills.some(p => p.key === inspectorSubFilter)) inspectorSubFilter = 'due';
      let items = plan.dueWords;
      let emptyText = '当前没有到期需复习的单词！你可以点击上方「未来待到期」查看艾宾浩斯排期队列。';
      if (inspectorSubFilter === 'upcoming') {
        items = plan.upcomingWords;
        emptyText = '暂无未来待到期复习词，先去学习今日新词建立记忆周期吧。';
      } else if (inspectorSubFilter === 'done') {
        items = plan.reviewedTodayWords;
        emptyText = '今天还没有已完成的旧词复习记录。';
      }
      const actionsHtml =
        (sessionMode !== 'ebbinghaus' && plan.dueWords.length > 0
          ? `<button type="button" class="mistake-mini-btn" data-inspector-head-action="back-ebbinghaus">返回今日复习</button>`
          : '') +
        `<button type="button" class="mistake-mini-btn" data-inspector-head-action="close">收起 ✕</button>`;

      return {
        theme: 'review',
        title: `曲线待复习词表`,
        sub: `当前到期 ${plan.dueWords.length} 词 · 周期内待到期 ${plan.upcomingWords.length} 词 · 点击任一词条可展开原书 [记][派][短][真] 精讲`,
        actionsHtml,
        pillsHtml: pills.map(p =>
          `<button type="button" class="filter-pill ${inspectorSubFilter === p.key ? 'active' : ''}" data-inspector-pill="${p.key}">${escapeHTML(p.label)}</button>`
        ).join(''),
        items,
        emptyText,
        badgeForWord(w) {
          const rec = records[w.id];
          const inRetry = sessionQueue.some(x => x.id === w.id && x.hadLapseToday);
          if (inRetry) return `<span class="badge badge-crimson">今日待重现巩固</span>`;
          if (!rec) return `<span class="badge badge-stone">未学</span>`;
          if (rec.nextReviewDate && rec.nextReviewDate <= today) {
            return `<span class="badge badge-crimson">今日到期 · 连对 ${rec.streak || 0}/${targetStreak}</span>`;
          }
          return `<span class="badge badge-blue">下次 ${escapeHTML(formatDatePillLabel(rec.nextReviewDate || today))} · 连对 ${rec.streak || 0}/${targetStreak}</span>`;
        }
      };
    }

    if (activeStatPanel === 'new') {
      const seen = new Set();
      const allTodayNew = [];
      for (const w of [...plan.queuedNewWords, ...plan.startedTodayWords]) {
        if (!seen.has(w.id)) {
          seen.add(w.id);
          allTodayNew.push(w);
        }
      }
      const quota = Math.max(1, Number(settings.dailyNewLimit) || 25) + (dailyLog.extraQuota || 0);
      const pills = [
        { key: 'all', label: `全部今日新词 (${allTodayNew.length})` },
        { key: 'queued', label: `待学新词 (${plan.queuedNewWords.length})` },
        { key: 'started', label: `今日已学 (${plan.startedTodayWords.length})` }
      ];
      if (!pills.some(p => p.key === inspectorSubFilter)) inspectorSubFilter = 'all';
      let items = allTodayNew;
      let emptyText = '今日新词配额已学完或词库已全部排入复习！可点击右上角「+5 今日新词」继续加学。';
      if (inspectorSubFilter === 'queued') {
        items = plan.queuedNewWords;
        emptyText = '今日待学新词已全部刷完！点上方「今日已学」可回看今天刚学的新词。';
      } else if (inspectorSubFilter === 'started') {
        items = plan.startedTodayWords;
        emptyText = '今天还没有开始学习新词，点击「待学新词」可预览今日即将推送的单词。';
      }

      const unlearnedTotal = ALL_WORDS.filter(w => !records[w.id]).length;
      const actionsHtml =
        (unlearnedTotal > 0
          ? `<button type="button" class="mistake-mini-btn" data-inspector-head-action="add-five">+5 今日新词</button>`
          : '') +
        `<button type="button" class="mistake-mini-btn" data-inspector-head-action="close">收起 ✕</button>`;

      return {
        theme: 'new',
        title: `今日新词计划（目标 ${quota} 词）`,
        sub: `剩余待学 ${plan.queuedNewWords.length} 词 · 今日已学 ${plan.startedTodayWords.length} 词 · 按原书单元与页码顺序依次推进`,
        actionsHtml,
        pillsHtml: pills.map(p =>
          `<button type="button" class="filter-pill ${inspectorSubFilter === p.key ? 'active' : ''}" data-inspector-pill="${p.key}">${escapeHTML(p.label)}</button>`
        ).join(''),
        items,
        emptyText,
        badgeForWord(w) {
          const rec = records[w.id];
          if (!rec) return `<span class="badge badge-sage">今日待推送</span>`;
          if (rec.mastered) return `<span class="badge badge-amber">今日已标熟</span>`;
          if (rec.nextReviewDate && rec.nextReviewDate <= today) {
            return `<span class="badge badge-crimson">今日巩固中</span>`;
          }
          return `<span class="badge badge-blue">✓ 今日已学 · 连对 ${rec.streak || 0}/${targetStreak}</span>`;
        }
      };
    }

    if (activeStatPanel === 'unit') {
      const importedUnits = [...new Set(ALL_WORDS.map(w => w.unit))].sort((a, b) => a - b);
      const curActiveUnit = getActiveUnitNum();
      if (!inspectorUnitNum || !importedUnits.includes(inspectorUnitNum)) {
        inspectorUnitNum = curActiveUnit;
      }
      const uWords = ALL_WORDS.filter(w => w.unit === inspectorUnitNum);
      const unlearned = uWords.filter(w => !records[w.id]);
      const learning = uWords.filter(w => records[w.id] && !records[w.id].mastered);
      const mastered = uWords.filter(w => records[w.id] && records[w.id].mastered);

      const pills = [
        { key: 'all', label: `全部 (${uWords.length})` },
        { key: 'unlearned', label: `未学 (${unlearned.length})` },
        { key: 'learning', label: `学习中 (${learning.length})` },
        { key: 'mastered', label: `已掌握 (${mastered.length})` }
      ];
      if (!pills.some(p => p.key === inspectorSubFilter)) inspectorSubFilter = 'all';

      let items = uWords;
      if (inspectorSubFilter === 'unlearned') items = unlearned;
      else if (inspectorSubFilter === 'learning') items = learning;
      else if (inspectorSubFilter === 'mastered') items = mastered;

      const code = String(inspectorUnitNum).padStart(2, '0');
      const minP = uWords.length ? Math.min(...uWords.map(w => w.page)) : 0;
      const maxP = uWords.length ? Math.max(...uWords.map(w => w.page)) : 0;

      const unitSwitchHtml = importedUnits.length > 1
        ? importedUnits.map(uNum => {
            const uCode = `Unit ${String(uNum).padStart(2, '0')}`;
            const isCur = uNum === inspectorUnitNum ? 'active' : '';
            const tag = uNum === curActiveUnit ? ' · 当前' : '';
            return `<button type="button" class="filter-pill ${isCur}" data-inspector-unit="${uNum}">${uCode}${tag}</button>`;
          }).join('') + `<span style="color: var(--border-strong); margin: 0 2px;">|</span>`
        : '';

      const actionsHtml =
        `<button type="button" class="mistake-mini-btn" data-inspector-head-action="practice-unit">抽查 Unit ${code}</button>` +
        `<button type="button" class="mistake-mini-btn" data-inspector-head-action="open-units-tab">40单元总览 →</button>` +
        `<button type="button" class="mistake-mini-btn" data-inspector-head-action="close">收起 ✕</button>`;

      return {
        theme: 'unit',
        title: `Unit ${code} 原书词表（P.${String(minP).padStart(3, '0')}–P.${String(maxP).padStart(3, '0')}）`,
        sub: `本单元共 ${uWords.length} 词 · 未学 ${unlearned.length} · 学习中 ${learning.length} · 已掌握 ${mastered.length}`,
        actionsHtml,
        pillsHtml: unitSwitchHtml + pills.map(p =>
          `<button type="button" class="filter-pill ${inspectorSubFilter === p.key ? 'active' : ''}" data-inspector-pill="${p.key}">${escapeHTML(p.label)}</button>`
        ).join(''),
        items,
        emptyText: '该筛选状态下暂无单词。',
        badgeForWord(w) {
          const rec = records[w.id];
          if (!rec) return `<span class="badge badge-stone">未学</span>`;
          if (rec.mastered) return `<span class="badge badge-sage">已掌握</span>`;
          return `<span class="badge badge-blue">连对 ${rec.streak || 0}/${targetStreak} · 下次 ${escapeHTML(formatDatePillLabel(rec.nextReviewDate || today))}</span>`;
        }
      };
    }

    // mastered
    const masteredWords = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered);
    const climbingWords = ALL_WORDS
      .filter(w => records[w.id] && !records[w.id].mastered && (records[w.id].streak || 0) >= 1)
      .sort((a, b) => ((records[b.id].streak || 0) - (records[a.id].streak || 0)));

    const pills = [
      { key: 'mastered', label: `已掌握停推 (${masteredWords.length})` },
      { key: 'climbing', label: `冲刺中 · 连对≥1 (${climbingWords.length})` }
    ];
    if (!pills.some(p => p.key === inspectorSubFilter)) inspectorSubFilter = 'mastered';
    const items = inspectorSubFilter === 'climbing' ? climbingWords : masteredWords;
    const emptyText = inspectorSubFilter === 'climbing'
      ? '暂无处于连对周期中的单词，开始今日刷词后会自动记录。'
      : `暂无已掌握单词（连续答对满 ${targetStreak} 次或点卡片底部「太熟 · 直接标为已掌握」即归入此处；也可点上方「冲刺中」查看进度）。`;

    const actionsHtml =
      (masteredWords.length > 0
        ? `<button type="button" class="mistake-mini-btn" data-inspector-head-action="practice-mastered">抽查熟词</button>`
        : '') +
      `<button type="button" class="mistake-mini-btn" data-inspector-head-action="open-mastered-tab">熟词库专页 →</button>` +
      `<button type="button" class="mistake-mini-btn" data-inspector-head-action="close">收起 ✕</button>`;

    return {
      theme: 'mastered',
      title: `已掌握熟词库（日常不再重复推送）`,
      sub: `累计已掌握 ${masteredWords.length} 词 · 连对冲刺中 ${climbingWords.length} 词 · 支持随时一键恢复推送`,
      actionsHtml,
      pillsHtml: pills.map(p =>
        `<button type="button" class="filter-pill ${inspectorSubFilter === p.key ? 'active' : ''}" data-inspector-pill="${p.key}">${escapeHTML(p.label)}</button>`
      ).join(''),
      items,
      emptyText,
      isMasteredPanel: true,
      badgeForWord(w) {
        const rec = records[w.id];
        if (rec && rec.mastered) return `<span class="badge badge-amber">已掌握停推</span>`;
        return `<span class="badge badge-blue">连对 ${(rec && rec.streak) || 0}/${targetStreak}</span>`;
      }
    };
  }

  function renderStatInspectorListOnly(cachedModel = null) {
    if (!activeStatPanel || !elStatInspectorList) return;
    const model = cachedModel || buildStatInspectorModel();
    const q = ((elStatInspectorSearch && elStatInspectorSearch.value) || '').trim().toLowerCase();
    const filtered = model.items.filter(w => {
      if (!q) return true;
      const mStr = (w.entries || []).map(e => e.meaning).join(' ').toLowerCase();
      return w.word.toLowerCase().includes(q) || mStr.includes(q);
    });

    if (filtered.length === 0) {
      elStatInspectorList.innerHTML = `<div class="inspector-empty">${escapeHTML(q ? '没有匹配该搜索词的单词。' : model.emptyText)}</div>`;
      return;
    }

    const queueIdSet = new Set(sessionQueue.map(x => x.id));
    elStatInspectorList.innerHTML = filtered.map((w, idx) => {
      const ph = (w.entries && w.entries[0] && w.entries[0].phonetic) || '';
      const unitPage = `U${String(w.unit).padStart(2, '0')}·P.${String(w.page).padStart(3, '0')}`;
      const meaningHtml = renderInlineMeaningHTML(w);
      const isExpanded = inspectorExpandedIds.has(w.id);
      const inQueue = queueIdSet.has(w.id);
      const rec = records[w.id];

      let extraActionBtn = '';
      if (model.isMasteredPanel && rec && rec.mastered) {
        extraActionBtn = `<button type="button" class="mistake-mini-btn" data-inspector-row-action="restore-mastered" data-id="${w.id}">恢复推送</button>`;
      } else if (model.isMasteredPanel && (!rec || !rec.mastered)) {
        extraActionBtn = `<button type="button" class="mistake-mini-btn" data-inspector-row-action="mark-mastered" data-id="${w.id}">直接标熟</button>`;
      } else if (inQueue) {
        const isCurrentTop = sessionQueue.length > 0 && sessionQueue[0].id === w.id;
        extraActionBtn = isCurrentTop
          ? `<span class="badge badge-stone">当前卡片</span>`
          : `<button type="button" class="mistake-mini-btn" data-inspector-row-action="jump" data-id="${w.id}">优先背它</button>`;
      } else {
        extraActionBtn = `<button type="button" class="mistake-mini-btn" data-inspector-row-action="jump" data-id="${w.id}">单测</button>`;
      }

      return (
        `<div class="inspector-row-wrap">` +
          `<div class="inspector-row">` +
            `<div class="inspector-main" data-inspector-toggle-id="${w.id}" title="点击展开/收起该词红宝书精讲">` +
              `<span class="inspector-idx">#${String(idx + 1).padStart(2, '0')}</span>` +
              `<span class="badge badge-stone">${unitPage}</span>` +
              `<span class="wl-word">${escapeHTML(w.word)}</span>` +
              (ph ? `<span class="wl-phonetic">${escapeHTML(ph)}</span>` : '') +
              `<span class="inspector-meaning">${meaningHtml}</span>` +
            `</div>` +
            `<div class="inspector-right">` +
              model.badgeForWord(w) +
              `<button type="button" class="mistake-mini-btn" data-inspector-row-action="speak" data-word="${escapeHTML(w.word)}">发音</button>` +
              `<button type="button" class="mistake-mini-btn ${isExpanded ? 'is-cleared' : ''}" data-inspector-row-action="toggle-detail" data-id="${w.id}">${isExpanded ? '收起' : '精讲'}</button>` +
              extraActionBtn +
            `</div>` +
          `</div>` +
          (isExpanded ? renderInspectorWordDetailHTML(w) : '') +
        `</div>`
      );
    }).join('');
  }

  function renderStatInspector() {
    if (!activeStatPanel || !elStatInspectorDrawer) return;
    syncStatCellActiveUI();
    const model = buildStatInspectorModel();
    elStatInspectorDrawer.classList.remove('hidden');
    elStatInspectorDrawer.setAttribute('data-panel-theme', model.theme);
    elStatInspectorDrawer.classList.toggle('mask-meanings', inspectorMaskMeanings);
    if (elBtnToggleInspectorMask) {
      elBtnToggleInspectorMask.classList.toggle('active', inspectorMaskMeanings);
      elBtnToggleInspectorMask.textContent = inspectorMaskMeanings ? '显示中文' : '遮住中文';
    }
    elStatInspectorTitle.textContent = model.title;
    elStatInspectorSub.textContent = model.sub;
    elStatInspectorActions.innerHTML = model.actionsHtml;
    elStatInspectorPills.innerHTML = model.pillsHtml;
    renderStatInspectorListOnly(model);
  }

  function renderStudyView() {
    updateGlobalStats();

    const pct = sessionTotalInitial > 0
      ? Math.min(100, Math.round((sessionDoneCount / sessionTotalInitial) * 100))
      : 100;
    elSessionProgressFill.style.width = `${pct}%`;
    elSessionProgressText.textContent = sessionMode !== 'ebbinghaus'
      ? `${practiceTitle} · ${sessionDoneCount} / ${sessionTotalInitial}`
      : `今日进度 ${sessionDoneCount} / ${sessionTotalInitial}`;

    if (sessionQueue.length === 0) {
      elFlashcard.classList.add('hidden');
      elDonePanel.classList.remove('hidden');

      const totalMastered = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered).length;
      const unlearnedCount = ALL_WORDS.filter(w => !records[w.id]).length;
      const todayMistakes = getMistakeEntriesForDate(getTodayStr());
      const todayPendingCount = todayMistakes.filter(it => !it.entry.reviewedAtNight).length;

      if (sessionMode === 'mistakes') {
        elDoneTitle.textContent = `${practiceTitle} 已全部过关`;
        elDoneDesc.textContent = `本次共强化巩固了 ${sessionTotalInitial} 个错词，已标记为「睡前已过」，安心休息吧！`;
        elBtnExtraTen.textContent = '返回今日艾宾浩斯计划';
        elBtnExtraTen.disabled = false;
        if (elBtnDoneNightReview) elBtnDoneNightReview.classList.add('hidden');
      } else if (sessionMode === 'practice') {
        elDoneTitle.textContent = `${practiceTitle} 抽查已完成`;
        elDoneDesc.textContent = `本次共自由抽查 ${sessionTotalInitial} 个单词（不影响日常艾宾浩斯复习排期）。`;
        elBtnExtraTen.textContent = '返回今日艾宾浩斯计划';
        elBtnExtraTen.disabled = false;
        if (elBtnDoneNightReview) elBtnDoneNightReview.classList.add('hidden');
      } else {
        elBtnExtraTen.textContent = unlearnedCount > 0 ? '顺延再学 10 个新词' : '当前已导入词库已全部排入计划';
        elBtnExtraTen.disabled = unlearnedCount === 0;
        elDoneTitle.textContent = '今日艾宾浩斯复习与新词任务已完成';
        elDoneDesc.textContent = unlearnedCount > 0
          ? `当前词库共 ${ALL_WORDS.length} 词，累计已掌握 ${totalMastered} 词，尚有 ${unlearnedCount} 个未学新词将在后续天数按单元顺序推送。`
          : `当前已导入的 ${ALL_WORDS.length} 个单词已全部进入艾宾浩斯复习周期（已掌握 ${totalMastered} 词）。发给我新的单元图片后会自动往后衔接！`;
        if (elBtnDoneNightReview) {
          if (todayMistakes.length > 0) {
            elBtnDoneNightReview.classList.remove('hidden');
            elBtnDoneNightReview.innerHTML = todayPendingCount > 0
              ? `${SVG_MOON_INLINE}睡前重刷今日 ${todayPendingCount} 个未过错词`
              : `${SVG_MOON_INLINE}再刷一遍今日 ${todayMistakes.length} 个错词`;
          } else {
            elBtnDoneNightReview.classList.add('hidden');
          }
        }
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
    } else if (currentItem.kind === 'mistake_review') {
      kindBadge = `<span class="badge badge-crimson">${SVG_MOON_INLINE}睡前错词专刷</span>`;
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

    // 词头与默想态音标 + 多义盲区提醒
    elCardWordText.textContent = wordObj.word;
    const allPhonetics = (wordObj.entries || []).map(e => e.phonetic).filter(Boolean).join('  ');
    elCardPhoneticPreview.textContent = settings.showPhoneticFront ? allPhonetics : '';
    elCardPhoneticPreview.classList.toggle('hidden', !settings.showPhoneticFront);

    if (!isRevealed) {
      activeRevealedWordId = null;
      if (elCardSenseCue) {
        const senseSummary = getWordSenseStates(wordObj);
        if (senseSummary.missedCount > 0) {
          const hideTail = (settings.hideKnownSenses && senseSummary.knownCount > 0)
            ? ` · 已隐 ${senseSummary.knownCount} 熟义`
            : (senseSummary.knownCount > 0 ? ` · 已熟 ${senseSummary.knownCount} 项` : '');
          elCardSenseCue.className = 'front-sense-cue has-blindspot';
          elCardSenseCue.innerHTML = `<span class="front-cue-dot"></span><span>重点回想 ${senseSummary.missedCount} 个标红未熟义项${hideTail}</span>`;
        } else if (senseSummary.total >= 3 && !senseSummary.hasAnyMark) {
          elCardSenseCue.className = 'front-sense-cue';
          elCardSenseCue.textContent = `一词多义 · 共 ${senseSummary.total} 个义项`;
        } else {
          elCardSenseCue.classList.add('hidden');
        }
      }

      elFlashcard.classList.add('unrevealed');
      elFlashcard.classList.remove('revealed');
      elRevealPrompt.classList.remove('hidden');
      elBookDetail.classList.add('hidden');
      elJudgeBar.classList.add('hidden');
    } else {
      if (elCardSenseCue) elCardSenseCue.classList.add('hidden');
      prepareSenseRevealSnapshot(wordObj.id);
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

  function renderMeaningBox(wordObj) {
    const { parsed, stateMap, total, knownCount, missedCount, hasAnyMark } = getWordSenseStates(wordObj);
    const shouldCollapseBaselineKnown = !!settings.hideKnownSenses && !cardExpandKnown;

    let hiddenKnownCount = 0;
    if (shouldCollapseBaselineKnown) {
      for (const k of parsed.allKeys) {
        if (stateMap[k] === 'known' && cardInitialKnownKeys.has(k)) {
          hiddenKnownCount++;
        }
      }
    }

    // 顶部状态统计胶囊
    let statPillHtml = `<span class="meaning-stat-pill">共 ${total} 义项</span>`;
    if (hasAnyMark) {
      if (missedCount > 0) {
        statPillHtml = `<span class="meaning-stat-pill has-missed">待记盲区 ${missedCount} · 已熟 ${knownCount}</span>`;
      } else if (knownCount === total && total > 0) {
        statPillHtml = `<span class="meaning-stat-pill all-known">✓ ${total} 个义项已全熟</span>`;
      }
    }

    const hideToggleActive = settings.hideKnownSenses ? 'active' : '';
    const hideToggleText = settings.hideKnownSenses ? '隐去熟义: 开' : '隐去熟义: 关';
    const resetBtnHtml = hasAnyMark
      ? `<button type="button" class="btn-sense-tool btn-sense-reset" data-sense-action="reset" title="清空本词的义项标记">重置</button>`
      : '';

    const entriesHtml = parsed.entries.map(entry => {
      const phHtml = entry.phonetic
        ? `<span class="meaning-phonetic">${escapeHTML(entry.phonetic)}</span>`
        : '';

      const groupsHtml = entry.groups.map(grp => {
        const visibleChips = [];
        for (const it of grp.items) {
          const st = stateMap[it.key];
          if (shouldCollapseBaselineKnown && st === 'known' && cardInitialKnownKeys.has(it.key)) {
            continue;
          }
          if (st === 'known') {
            visibleChips.push(
              `<button type="button" class="sense-chip is-known" data-sense-key="${escapeHTML(it.key)}" title="已想出（再点一下可改标为未想出红底）">` +
                `<span class="sense-chip-mark">✓</span>` +
                `<span>${escapeHTML(it.text)}</span>` +
              `</button>`
            );
          } else if (st === 'missed') {
            visibleChips.push(
              `<button type="button" class="sense-chip is-missed" data-sense-key="${escapeHTML(it.key)}" title="未想出重点提示（下次想出来后点一下即可变浅）">` +
                `<span class="sense-missed-dot"></span>` +
                `<span>${escapeHTML(it.text)}</span>` +
              `</button>`
            );
          } else {
            visibleChips.push(
              `<button type="button" class="sense-chip is-normal" data-sense-key="${escapeHTML(it.key)}" title="点一下标记为已想出（变浅），其余未点项自动红底提示">` +
                `<span>${escapeHTML(it.text)}</span>` +
              `</button>`
            );
          }
        }
        if (visibleChips.length === 0) return '';
        const posHtml = grp.pos ? `<span class="pos-pill">${escapeHTML(grp.pos)}</span>` : '';
        return `<span class="pos-group">${posHtml}${visibleChips.join('')}</span>`;
      }).filter(Boolean).join('');

      if (!groupsHtml && hiddenKnownCount > 0) {
        return phHtml ? `<div class="meaning-entry">${phHtml}</div>` : '';
      }
      return `<div class="meaning-entry">${phHtml}${groupsHtml}</div>`;
    }).filter(Boolean).join('');

    const expandFoldHtml = hiddenKnownCount > 0
      ? `<button type="button" class="btn-expand-known" data-sense-action="expand-known">已隐去 ${hiddenKnownCount} 个熟义 · 点此查看</button>`
      : '';

    const footerHintHtml = (!hasAnyMark && total >= 2)
      ? `<div class="meaning-hint-line">提示：轻点<strong>已想出</strong>的词义使其变浅（下次自动隐去），未想出的词义会自动<strong>红底加重</strong>重点提示</div>`
      : (expandFoldHtml ? `<div class="meaning-hint-line">${expandFoldHtml}</div>` : '');

    elDetailMeaningBox.innerHTML =
      `<div class="meaning-toolbar">` +
        `<div class="meaning-toolbar-left">` +
          `<span class="meaning-box-title">词义自检</span>` +
          statPillHtml +
        `</div>` +
        `<div class="meaning-toolbar-right">` +
          `<button type="button" class="btn-sense-tool ${hideToggleActive}" data-sense-action="toggle-hide" title="开启后，下次翻开该词自动隐藏已想出的熟义">${hideToggleText}</button>` +
          resetBtnHtml +
        `</div>` +
      `</div>` +
      `<div class="meaning-entries-list">${entriesHtml || `<div class="meaning-entry">${expandFoldHtml}</div>`}</div>` +
      ((entriesHtml && footerHintHtml) ? footerHintHtml : '');
  }

  function renderRevealedDetail(wordObj, rec, currentItem, targetStreak) {
    // 1. 原书左侧豆绿中文释义栏（支持多义点击变浅/隐藏 + 未想出红底重点提示）
    renderMeaningBox(wordObj);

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
      const enText = String(wordObj.exam.en).trim();
      const zhText = String(wordObj.exam.zh || '').trim();
      const sizeClass = enText.length <= 65
        ? 'exam-short'
        : (enText.length >= 130 ? 'exam-long' : 'exam-medium');
      const sourceBadge = wordObj.exam.source
        ? `<span class="exam-source">${escapeHTML(wordObj.exam.source)}</span>`
        : '';
      rows.push(
        `<div class="k-row k-row-exam ${sizeClass}">` +
          `<span class="k-tag k-tag-exm">[真]</span>` +
          `<div class="k-body">` +
            `<div class="exam-en">${highlightExamSentence(enText, wordObj.word)}${sourceBadge}</div>` +
            (zhText ? `<div class="exam-zh">${escapeHTML(zhText)}</div>` : '') +
          `</div>` +
        `</div>`
      );
    }

    elDetailKnowledgeList.innerHTML = rows.join('');

    // 4. 更新按钮下方的艾宾浩斯下次复习间隔提示
    if (sessionMode === 'mistakes') {
      if (elSubForgot) elSubForgot.textContent = '3张后重现 · 保持未过';
      if (elSubVague) elSubVague.textContent = '6张后巩固 · 保持未过';
      elSubKnow.textContent = '标记睡前已过（不改曲线）';
    } else if (sessionMode === 'practice') {
      if (elSubForgot) elSubForgot.textContent = '3张后重现 · 记入错词';
      if (elSubVague) elSubVague.textContent = '6张后巩固 · 记入错词';
      elSubKnow.textContent = '下一题（自测不改排期）';
    } else {
      if (elSubForgot) elSubForgot.textContent = '连对清零 · 记入错词';
      if (elSubVague) elSubVague.textContent = '队尾巩固 · 记入错词';
      if (currentItem.hadLapseToday) {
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

    // 睡前错词专刷模式：不打乱正式艾宾浩斯次日排期；答对标记睡前已过，答错本轮继续重现
    if (sessionMode === 'mistakes') {
      if (action === 'forgot' || action === 'vague') {
        recordDailyMistake(wordObj.id, action);
        const insertIdx = Math.min(sessionQueue.length, action === 'forgot' ? 3 : 6);
        sessionQueue.splice(insertIdx, 0, currentItem);
      } else {
        if (activeMistakeReviewDate) {
          setMistakeReviewed(activeMistakeReviewDate, wordObj.id, true);
        }
        if (action === 'master_now') {
          const today = getTodayStr();
          const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
          const prev = records[wordObj.id] || {
            learnedDate: today,
            lastReviewDate: today,
            nextReviewDate: null,
            streak: targetStreak,
            mastered: true,
            totalReviews: 0
          };
          prev.lastReviewDate = today;
          prev.streak = targetStreak;
          prev.mastered = true;
          prev.nextReviewDate = null;
          prev.totalReviews = (prev.totalReviews || 0) + 1;
          prev.updatedAt = Date.now();
          records[wordObj.id] = prev;
          saveJSON(STORAGE_KEY_RECORDS, records);
          scheduleCloudPush();
        }
        sessionDoneCount++;
      }
      isRevealed = false;
      renderStudyView();
      playCurrentQueueWordIfEnabled();
      return;
    }

    // 自由抽查模式：错词自动记入今日错词库并在本轮重看，对词直接过，不修改正式艾宾浩斯排期
    if (sessionMode === 'practice') {
      if (action === 'forgot' || action === 'vague') {
        recordDailyMistake(wordObj.id, action);
        const insertIdx = Math.min(sessionQueue.length, action === 'forgot' ? 3 : 6);
        sessionQueue.splice(insertIdx, 0, currentItem);
      } else {
        sessionDoneCount++;
      }
      isRevealed = false;
      renderStudyView();
      playCurrentQueueWordIfEnabled();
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
      // 没想起来：连续答对次数归零，自动收录进今日错词库，3张卡片后今日立即重现
      recordDailyMistake(wordObj.id, 'forgot');
      prev.streak = 0;
      prev.mastered = false;
      prev.nextReviewDate = today;
      const reItem = { id: wordObj.id, kind: 'retry', hadLapseToday: true };
      const insertAt = Math.min(sessionQueue.length, 3);
      sessionQueue.splice(insertAt, 0, reItem);
    } else if (action === 'vague') {
      // 有点模糊：不跨级，自动收录进今日错词库，稍后在今日队尾再巩固一次
      recordDailyMistake(wordObj.id, 'vague');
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
    playCurrentQueueWordIfEnabled();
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

  // ==================== 视图 2：每日错误单词库（睡前巩固专刷） ====================
  function renderMistakesView() {
    const today = getTodayStr();
    const recordedDates = Object.keys(dailyMistakes)
      .filter(d => dailyMistakes[d] && Object.keys(dailyMistakes[d]).length > 0)
      .sort()
      .reverse();

    const dateList = [today, ...recordedDates.filter(d => d !== today)];
    if (selectedMistakeDate !== 'ALL' && !dateList.includes(selectedMistakeDate)) {
      selectedMistakeDate = today;
    }

    const allAggCount = getMistakeEntriesForDate('ALL').length;
    const pillsContainer = document.getElementById('mistakeDatePills');
    pillsContainer.innerHTML = [
      ...dateList.map(d => {
        const cnt = getMistakeEntriesForDate(d).length;
        const active = selectedMistakeDate === d ? 'active' : '';
        return `
          <button class="date-pill ${active}" data-date="${d}" type="button">
            <span>${escapeHTML(formatDatePillLabel(d))}</span>
            <span class="date-pill-num">${cnt}</span>
          </button>
        `;
      }),
      `<button class="date-pill ${selectedMistakeDate === 'ALL' ? 'active' : ''}" data-date="ALL" type="button">
        <span>全部历史错词</span>
        <span class="date-pill-num">${allAggCount}</span>
      </button>`
    ].join('');

    pillsContainer.querySelectorAll('.date-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedMistakeDate = btn.getAttribute('data-date') || today;
        renderMistakesView();
      });
    });

    const rawEntries = getMistakeEntriesForDate(selectedMistakeDate);
    const totalCount = rawEntries.length;
    const forgotTotal = rawEntries.filter(it => (it.entry.forgotCount || 0) > 0).length;
    const clearedTotal = rawEntries.filter(it => !!it.entry.reviewedAtNight).length;
    const pendingTotal = totalCount - clearedTotal;

    document.getElementById('msTotalCount').textContent = totalCount;
    document.getElementById('msForgotCount').textContent = forgotTotal;
    document.getElementById('msClearedCount').textContent = clearedTotal;
    document.getElementById('msPendingCount').textContent = pendingTotal;

    const btnAll = document.getElementById('btnStartMistakeAll');
    const btnPending = document.getElementById('btnStartMistakePending');
    btnAll.disabled = totalCount === 0;
    btnPending.disabled = pendingTotal === 0;
    const labelStr = selectedMistakeDate === 'ALL'
      ? '全部历史错词'
      : (selectedMistakeDate === today ? '今日错词' : `${formatDatePillLabel(selectedMistakeDate)}错词`);
    btnAll.innerHTML = `${SVG_MOON_INLINE}睡前重刷${escapeHTML(labelStr)}（${totalCount}）`;
    btnPending.textContent = `仅刷睡前未过（${pendingTotal}）`;

    const q = (document.getElementById('mistakeSearchInput').value || '').trim().toLowerCase();
    const filtered = rawEntries.filter(({ word, entry }) => {
      if (selectedMistakeFilter === 'pending' && entry.reviewedAtNight) return false;
      if (selectedMistakeFilter === 'forgot' && !(entry.forgotCount > 0)) return false;
      if (selectedMistakeFilter === 'vague' && !(entry.vagueCount > 0)) return false;
      if (!q) return true;
      const mStr = (word.entries || []).map(e => e.meaning).join(' ').toLowerCase();
      return word.word.toLowerCase().includes(q) || mStr.includes(q);
    });

    const box = document.getElementById('mistakesListContainer');
    if (filtered.length === 0) {
      box.innerHTML = `
        <div style="padding: 42px 24px; text-align: center; color: var(--text-muted); font-size: 14px;">
          ${totalCount === 0
            ? (selectedMistakeDate === today
              ? '今天还没有错误单词记录。白天刷词时点「没想起来」或「有点模糊」会自动收集到这里，方便晚上睡前专刷！'
              : '该日期暂无错误单词记录。')
            : '当前筛选条件下没有匹配的错词。'}
        </div>
      `;
      return;
    }

    box.innerHTML = filtered.map(({ word, entry }) => {
      const meaningHtml = renderInlineMeaningHTML(word);
      const ph = (word.entries && word.entries[0] && word.entries[0].phonetic) || '';
      const unitCode = `Unit ${String(word.unit).padStart(2, '0')}`;
      const errBadges = [];
      if (entry.forgotCount > 0) {
        errBadges.push(`<span class="badge badge-crimson">没想起来 ×${entry.forgotCount}</span>`);
      }
      if (entry.vagueCount > 0) {
        errBadges.push(`<span class="badge badge-amber">模糊 ×${entry.vagueCount}</span>`);
      }
      if (selectedMistakeDate === 'ALL' && entry.daysCount > 1) {
        errBadges.push(`<span class="badge badge-blue">累计 ${entry.daysCount} 天出错</span>`);
      }
      const clearedBtnClass = entry.reviewedAtNight ? 'is-cleared' : '';
      const clearedBtnText = entry.reviewedAtNight ? '✓ 睡前已过' : '标为已过';

      return `
        <div class="word-list-row">
          <div class="wl-main">
            <span class="badge badge-sage">${unitCode}</span>
            <span class="wl-word">${escapeHTML(word.word)}</span>
            <span class="wl-phonetic">${escapeHTML(ph)}</span>
            <span class="wl-meaning">${meaningHtml}</span>
          </div>
          <div class="wl-right" style="flex-wrap: wrap;">
            ${errBadges.join('')}
            <button class="mistake-mini-btn btn-mistake-speak" data-word="${escapeHTML(word.word)}" type="button" title="播放发音">发音</button>
            <button class="mistake-mini-btn btn-mistake-toggle ${clearedBtnClass}" data-id="${word.id}" data-cleared="${entry.reviewedAtNight ? '1' : '0'}" type="button">${clearedBtnText}</button>
            <button class="mistake-mini-btn btn-mistake-remove" data-id="${word.id}" type="button" title="从该日错词库移出">移出</button>
          </div>
        </div>
      `;
    }).join('');

    box.querySelectorAll('.btn-mistake-speak').forEach(btn => {
      btn.addEventListener('click', () => speakWord(btn.getAttribute('data-word')));
    });

    box.querySelectorAll('.btn-mistake-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const wid = btn.getAttribute('data-id');
        const wasCleared = btn.getAttribute('data-cleared') === '1';
        setMistakeReviewed(selectedMistakeDate, wid, !wasCleared);
        updateGlobalStats();
        renderMistakesView();
      });
    });

    box.querySelectorAll('.btn-mistake-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const wid = btn.getAttribute('data-id');
        removeMistakeEntry(selectedMistakeDate, wid);
        updateGlobalStats();
        renderMistakesView();
      });
    });
  }

  // ==================== 视图 3：40 单元全局蓝图 ====================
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
      const meaningHtml = renderInlineMeaningHTML(w);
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
            <span class="wl-meaning">${meaningHtml}</span>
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
    el.style.color = isError ? 'var(--hb-crimson)' : 'var(--book-sage)';
  }

  function mergeRemoteMistakes(remoteMistakes) {
    if (!remoteMistakes || typeof remoteMistakes !== 'object') return false;
    let changed = false;
    for (const [dateStr, rBucket] of Object.entries(remoteMistakes)) {
      if (!rBucket || typeof rBucket !== 'object') continue;
      if (!dailyMistakes[dateStr] || typeof dailyMistakes[dateStr] !== 'object') {
        dailyMistakes[dateStr] = {};
      }
      for (const [wid, rItem] of Object.entries(rBucket)) {
        if (!rItem || typeof rItem !== 'object') continue;
        const lItem = dailyMistakes[dateStr][wid];
        if (!lItem || (rItem.updatedAt || 0) > (lItem.updatedAt || 0)) {
          dailyMistakes[dateStr][wid] = rItem;
          changed = true;
        }
      }
    }
    if (changed) {
      saveJSON(STORAGE_KEY_MISTAKES, dailyMistakes);
    }
    return changed;
  }

  function mergeRemoteSenses(remoteSenses) {
    if (!remoteSenses || typeof remoteSenses !== 'object') return false;
    let changed = false;
    for (const [wid, rItem] of Object.entries(remoteSenses)) {
      if (!rItem || typeof rItem !== 'object') continue;
      const lItem = senseMarks[wid];
      if (!lItem || (rItem.updatedAt || 0) > (lItem.updatedAt || 0)) {
        senseMarks[wid] = rItem;
        changed = true;
      }
    }
    if (changed) {
      saveJSON(STORAGE_KEY_SENSES, senseMarks);
    }
    return changed;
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
          mergeRemoteMistakes(parsed.dailyMistakes);
          mergeRemoteSenses(parsed.senseMarks);
        }
        // 将合并后的最新记录回写云端
        await fetch(`https://api.github.com/gists/${gistId}`, {
          method: 'PATCH',
          headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
          body: JSON.stringify({
            files: {
              [GIST_FILENAME]: {
                content: JSON.stringify({ updatedAt: new Date().toISOString(), settings, records, dailyMistakes, senseMarks }, null, 2)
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
                content: JSON.stringify({ updatedAt: new Date().toISOString(), settings, records, dailyMistakes, senseMarks }, null, 2)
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
    const elHideKnown = document.getElementById('chkHideKnownSenses');
    if (elHideKnown) elHideKnown.checked = !!settings.hideKnownSenses;
    document.getElementById('chkShowPhoneticFront').checked = !!settings.showPhoneticFront;
    const elAutoPlayNext = document.getElementById('chkAutoPlayOnNext');
    if (elAutoPlayNext) elAutoPlayNext.checked = !!settings.autoPlayOnNext;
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
    else if (tabName === 'mistakes') renderMistakesView();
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
    if (
      e.target.closest('.status-strip') ||
      e.target.closest('#statInspectorDrawer') ||
      e.target.closest('#sessionModeBanner') ||
      e.target.closest('#todayMistakeShortcut') ||
      e.target.closest('#btnPlayAudio') ||
      e.target.closest('#donePanel')
    ) return;
    revealCurrentCard();
  });

  // 四宫格仪表盘点击交互（待复习 / 今日新词 / 当前推进 / 已掌握停推）
  if (elStatusStrip) {
    elStatusStrip.addEventListener('click', (e) => {
      const cell = e.target.closest('[data-stat-panel]');
      if (!cell) return;
      e.stopPropagation();
      openOrToggleStatPanel(cell.getAttribute('data-stat-panel'));
    });
  }

  if (elStatInspectorSearch) {
    elStatInspectorSearch.addEventListener('input', () => {
      renderStatInspectorListOnly();
    });
  }

  if (elBtnToggleInspectorMask) {
    elBtnToggleInspectorMask.addEventListener('click', (e) => {
      e.stopPropagation();
      inspectorMaskMeanings = !inspectorMaskMeanings;
      if (elStatInspectorDrawer) {
        elStatInspectorDrawer.classList.toggle('mask-meanings', inspectorMaskMeanings);
      }
      elBtnToggleInspectorMask.classList.toggle('active', inspectorMaskMeanings);
      elBtnToggleInspectorMask.textContent = inspectorMaskMeanings ? '显示中文' : '遮住中文';
    });
  }

  if (elStatInspectorDrawer) {
    elStatInspectorDrawer.addEventListener('click', (e) => {
      e.stopPropagation();

      const pill = e.target.closest('[data-inspector-pill]');
      if (pill) {
        inspectorSubFilter = pill.getAttribute('data-inspector-pill') || 'all';
        renderStatInspector();
        return;
      }

      const unitBtn = e.target.closest('[data-inspector-unit]');
      if (unitBtn) {
        inspectorUnitNum = Number(unitBtn.getAttribute('data-inspector-unit')) || getActiveUnitNum();
        renderStatInspector();
        return;
      }

      const headAct = e.target.closest('[data-inspector-head-action]');
      if (headAct) {
        const act = headAct.getAttribute('data-inspector-head-action');
        if (act === 'close') {
          closeStatPanel();
        } else if (act === 'add-five') {
          ensureTodayLog();
          dailyLog.extraQuota = (dailyLog.extraQuota || 0) + 5;
          saveJSON(STORAGE_KEY_DAILY, dailyLog);
          buildEbbinghausQueue();
          renderStudyView();
        } else if (act === 'back-ebbinghaus') {
          closeStatPanel();
          buildEbbinghausQueue();
          renderStudyView();
          playCurrentQueueWordIfEnabled();
        } else if (act === 'practice-unit') {
          const targetU = inspectorUnitNum || getActiveUnitNum();
          const uWords = ALL_WORDS.filter(w => w.unit === targetU);
          closeStatPanel();
          startPracticeQueue(uWords, `Unit ${String(targetU).padStart(2, '0')} 专项抽查`);
        } else if (act === 'open-units-tab') {
          const targetU = inspectorUnitNum || getActiveUnitNum();
          closeStatPanel();
          switchTab('units');
          openUnitDrawer(targetU, false);
        } else if (act === 'practice-mastered') {
          const mWords = ALL_WORDS.filter(w => records[w.id] && records[w.id].mastered);
          closeStatPanel();
          startPracticeQueue(mWords, '已掌握熟词抽查');
        } else if (act === 'open-mastered-tab') {
          closeStatPanel();
          switchTab('mastered');
        }
        return;
      }

      const rowAct = e.target.closest('[data-inspector-row-action]');
      if (rowAct) {
        const act = rowAct.getAttribute('data-inspector-row-action');
        const wid = rowAct.getAttribute('data-id');
        if (act === 'speak') {
          speakWord(rowAct.getAttribute('data-word'));
        } else if (act === 'toggle-detail' && wid) {
          if (inspectorExpandedIds.has(wid)) inspectorExpandedIds.delete(wid);
          else inspectorExpandedIds.add(wid);
          renderStatInspectorListOnly();
        } else if (act === 'jump' && wid) {
          const qIdx = sessionQueue.findIndex(x => x.id === wid);
          if (qIdx >= 0) {
            const [picked] = sessionQueue.splice(qIdx, 1);
            sessionQueue.unshift(picked);
            isRevealed = false;
            closeStatPanel();
            renderStudyView();
            playCurrentQueueWordIfEnabled();
          } else {
            const w = WORD_MAP.get(wid);
            if (w) {
              closeStatPanel();
              startPracticeQueue([w], `单测 · ${w.word}`);
            }
          }
        } else if (act === 'restore-mastered' && wid) {
          if (records[wid]) {
            records[wid].mastered = false;
            records[wid].streak = 0;
            records[wid].nextReviewDate = getTodayStr();
            records[wid].updatedAt = Date.now();
            saveJSON(STORAGE_KEY_RECORDS, records);
            scheduleCloudPush();
            buildEbbinghausQueue();
            renderStudyView();
          }
        } else if (act === 'mark-mastered' && wid) {
          const today = getTodayStr();
          const targetStreak = Math.max(2, Number(settings.masteryStreak) || 5);
          const prev = records[wid] || {
            learnedDate: today,
            lastReviewDate: today,
            nextReviewDate: null,
            streak: targetStreak,
            mastered: true,
            totalReviews: 0
          };
          prev.lastReviewDate = today;
          prev.streak = targetStreak;
          prev.mastered = true;
          prev.nextReviewDate = null;
          prev.updatedAt = Date.now();
          records[wid] = prev;
          saveJSON(STORAGE_KEY_RECORDS, records);
          scheduleCloudPush();
          if (sessionMode === 'ebbinghaus') {
            sessionQueue = sessionQueue.filter(x => x.id !== wid);
          }
          renderStudyView();
        }
        return;
      }

      const mainRow = e.target.closest('[data-inspector-toggle-id]');
      if (mainRow) {
        if (inspectorMaskMeanings) {
          const meaningEl = mainRow.querySelector('.inspector-meaning');
          if (meaningEl && !meaningEl.classList.contains('peeked')) {
            meaningEl.classList.add('peeked');
            return;
          }
        }
        const wid = mainRow.getAttribute('data-inspector-toggle-id');
        if (wid) {
          if (inspectorExpandedIds.has(wid)) inspectorExpandedIds.delete(wid);
          else inspectorExpandedIds.add(wid);
          renderStatInspectorListOnly();
        }
      }
    });
  }

  // 专项模式返回今日计划 & 今日错词快捷条按钮
  if (elBtnExitSpecialMode) {
    elBtnExitSpecialMode.addEventListener('click', (e) => {
      e.stopPropagation();
      buildEbbinghausQueue();
      renderStudyView();
      playCurrentQueueWordIfEnabled();
    });
  }

  if (elBtnQuickNightReview) {
    elBtnQuickNightReview.addEventListener('click', (e) => {
      e.stopPropagation();
      const today = getTodayStr();
      const hasPending = getMistakeEntriesForDate(today).some(it => !it.entry.reviewedAtNight);
      startMistakeReview(today, hasPending);
    });
  }

  if (elBtnQuickOpenMistakes) {
    elBtnQuickOpenMistakes.addEventListener('click', (e) => {
      e.stopPropagation();
      selectedMistakeDate = getTodayStr();
      switchTab('mistakes');
    });
  }

  if (elBtnDoneNightReview) {
    elBtnDoneNightReview.addEventListener('click', () => {
      const today = getTodayStr();
      const hasPending = getMistakeEntriesForDate(today).some(it => !it.entry.reviewedAtNight);
      startMistakeReview(today, hasPending);
    });
  }

  // 每日错词库页面按钮与筛选事件
  document.getElementById('btnStartMistakeAll').addEventListener('click', () => {
    startMistakeReview(selectedMistakeDate, false);
  });

  document.getElementById('btnStartMistakePending').addEventListener('click', () => {
    startMistakeReview(selectedMistakeDate, true);
  });

  document.getElementById('mistakeSearchInput').addEventListener('input', renderMistakesView);

  document.querySelectorAll('#mistakeFilterPills .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedMistakeFilter = btn.getAttribute('data-filter') || 'all';
      document.querySelectorAll('#mistakeFilterPills .filter-pill').forEach(p => {
        p.classList.toggle('active', p === btn);
      });
      renderMistakesView();
    });
  });

  // 释义栏多义词义项点击交互（事件委托：点选义项变浅/标红、切换自动隐去熟义、展开已隐熟义、重置本词）
  elDetailMeaningBox.addEventListener('click', (e) => {
    const chip = e.target.closest('.sense-chip[data-sense-key]');
    if (chip) {
      e.stopPropagation();
      if (!sessionQueue.length) return;
      const wordObj = WORD_MAP.get(sessionQueue[0].id);
      if (!wordObj) return;
      toggleSenseMark(wordObj, chip.getAttribute('data-sense-key'));
      renderMeaningBox(wordObj);
      return;
    }

    const actionBtn = e.target.closest('[data-sense-action]');
    if (actionBtn) {
      e.stopPropagation();
      if (!sessionQueue.length) return;
      const wordObj = WORD_MAP.get(sessionQueue[0].id);
      if (!wordObj) return;
      const act = actionBtn.getAttribute('data-sense-action');
      if (act === 'toggle-hide') {
        settings.hideKnownSenses = !settings.hideKnownSenses;
        saveJSON(STORAGE_KEY_SETTINGS, settings);
        if (settings.hideKnownSenses) {
          prepareSenseRevealSnapshot(wordObj.id, true);
        } else {
          cardExpandKnown = true;
        }
        renderMeaningBox(wordObj);
      } else if (act === 'expand-known') {
        cardExpandKnown = true;
        renderMeaningBox(wordObj);
      } else if (act === 'reset') {
        resetWordSenseMarks(wordObj);
        renderMeaningBox(wordObj);
      }
    }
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

  // 键盘快捷键：Esc 收起检视抽屉；Space/Enter 翻开解析；1=没想起来，2=有点模糊，3=想出来了，M=直接已掌握，P=发音
  document.addEventListener('keydown', (e) => {
    if (views.study.classList.contains('hidden')) return;
    if (e.key === 'Escape' && activeStatPanel) {
      e.preventDefault();
      closeStatPanel();
      return;
    }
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
    if (sessionMode === 'practice' || sessionMode === 'mistakes') {
      buildEbbinghausQueue();
      renderStudyView();
      playCurrentQueueWordIfEnabled();
      return;
    }
    ensureTodayLog();
    dailyLog.extraQuota = (dailyLog.extraQuota || 0) + 10;
    saveJSON(STORAGE_KEY_DAILY, dailyLog);
    buildEbbinghausQueue();
    renderStudyView();
    playCurrentQueueWordIfEnabled();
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

  document.getElementById('chkHideKnownSenses').addEventListener('change', (e) => {
    settings.hideKnownSenses = !!e.target.checked;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
  });

  document.getElementById('chkShowPhoneticFront').addEventListener('change', (e) => {
    settings.showPhoneticFront = !!e.target.checked;
    saveJSON(STORAGE_KEY_SETTINGS, settings);
  });

  document.getElementById('chkAutoPlayOnNext').addEventListener('change', (e) => {
    settings.autoPlayOnNext = !!e.target.checked;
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
      dailyLog,
      dailyMistakes,
      senseMarks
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
        if (data.dailyMistakes && typeof data.dailyMistakes === 'object') {
          dailyMistakes = data.dailyMistakes;
          saveJSON(STORAGE_KEY_MISTAKES, dailyMistakes);
        }
        if (data.senseMarks && typeof data.senseMarks === 'object') {
          senseMarks = data.senseMarks;
          saveJSON(STORAGE_KEY_SENSES, senseMarks);
        }
        if (data.settings && typeof data.settings === 'object') {
          Object.assign(settings, data.settings);
          saveJSON(STORAGE_KEY_SETTINGS, settings);
        }
        syncSettingsForm();
        buildEbbinghausQueue();
        renderStudyView();
        alert('学习进度与每日错词库备份已成功导入！');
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

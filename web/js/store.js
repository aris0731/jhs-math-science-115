/**
 * 狀態管理、艾賓浩斯記憶曲線 (SRS)、localStorage + Python API 雙重持久化
 */
window.AppStore = (() => {
  const STORAGE_KEY = "jhs_math_science_115_v1";
  const DAY_MS = 24 * 60 * 60 * 1000;

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getAllBankQuestions() {
    const defaultTerms = (window.CURRICULUM_115 && window.CURRICULUM_115.chapterDefaultExamTerm) || {};
    const combined = [
      ...(window.QUESTION_BANK_MATH || []),
      ...(window.QUESTION_BANK_SCIENCE || []),
      ...(window.QUESTION_BANK_PUBLISHERS || []),
      ...(window.QUESTION_BANK_MATH_EXTRA || []),
      ...(window.QUESTION_BANK_SCIENCE_EXTRA || [])
    ];
    return combined.map((q) => ({
      ...q,
      publisher: q.publisher || "common",
      examTerm: q.examTerm || defaultTerms[q.chapterId] || "exam1"
    }));
  }

  function createStarterState() {
    const now = Date.now();
    const rawStarters = getAllBankQuestions().filter((q) => q.starterMistake);
    const mathStarters = rawStarters.filter((q) => q.subject === "math");
    const sciStarters = rawStarters.filter((q) => q.subject === "science");
    // Interleave Math & Science so both subjects are immediately visible on Dashboard & Mistake Notebook
    const interleaved = [];
    const maxLen = Math.max(mathStarters.length, sciStarters.length);
    for (let i = 0; i < maxLen; i++) {
      if (mathStarters[i]) interleaved.push(mathStarters[i]);
      if (sciStarters[i]) interleaved.push(sciStarters[i]);
    }
    const starters = interleaved.map((q, idx) => ({
      id: "M-" + q.id,
      sourceId: q.id,
      subject: q.subject,
      grade: q.grade,
      chapterId: q.chapterId,
      chapterName: q.chapterName,
      publisher: q.publisher || "common",
      examTerm: q.examTerm || "exam1",
      difficulty: q.difficulty,
      question: q.question,
      options: [...q.options],
      answer: q.answer,
      formula: q.formula || "",
      solution: q.solution || "",
      trap: q.trap || "",
      note: "系統預載 115 學年度經典易錯示範題，可自行編輯訂正心得或拍照補充。",
      errorTags: q.defaultErrorTag ? [q.defaultErrorTag] : ["concept"],
      imageData: "",
      level: idx < 6 ? 0 : idx === 6 ? 1 : 2,
      nextReviewAt: idx < 6 ? now - 3600 * 1000 : now + 2 * DAY_MS,
      wrongCount: idx < 4 ? 2 : 1,
      correctStreak: idx >= 6 ? 2 : 0,
      starred: idx === 1 || idx === 4,
      createdAt: now - (8 - idx) * DAY_MS,
      updatedAt: now - (idx % 3) * 3600 * 1000
    }));

    return {
      version: 1,
      updatedAt: now,
      settings: {
        studentName: "同學",
        preferredPublisher: "all",
        targetExamName: "116年國中教育會考",
        targetExamDate: "2027-05-15",
        dailyGoal: 5,
        darkMode: false,
        autoCollectWrong: true
      },
      studyLog: {
        [todayStr()]: 0
      },
      mistakes: starters,
      quizHistory: []
    };
  }

  let state = createStarterState();
  let saveTimer = null;
  let listeners = [];

  function notify() {
    listeners.forEach((fn) => {
      try {
        fn(state);
      } catch (e) {
        console.error(e);
      }
    });
  }

  function subscribe(fn) {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter((x) => x !== fn);
    };
  }

  function persistLocal() {
    state.updatedAt = Date.now();
    const serialized = JSON.stringify(state);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      console.warn("localStorage 儲存失敗（可能圖片過大）", e);
    }
    // Native iOS WKWebView Documents/ persistence bridge
    try {
      if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosStore) {
        window.webkit.messageHandlers.iosStore.postMessage(serialized);
      }
    } catch (e) {}
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      fetch("/api/save-user-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized
      }).catch(() => {});
    }, 350);
  }

  async function init() {
    // 1. Read localStorage
    let localData = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localData = JSON.parse(raw);
    } catch (e) {
      localData = null;
    }

    // 2. Try Python backend JSON
    let serverData = null;
    try {
      const res = await fetch("/api/load-user-data", { cache: "no-store" });
      if (res.ok) {
        const parsed = await res.json();
        if (parsed && Array.isArray(parsed.mistakes)) {
          serverData = parsed;
        }
      }
    } catch (e) {
      serverData = null;
    }

    // Pick newest valid state
    if (serverData && localData) {
      state = (serverData.updatedAt || 0) >= (localData.updatedAt || 0) ? serverData : localData;
    } else if (serverData) {
      state = serverData;
    } else if (localData && Array.isArray(localData.mistakes)) {
      state = localData;
    } else {
      state = createStarterState();
      persistLocal();
    }

    // Ensure schema defaults
    state.settings = {
      studentName: "同學",
      preferredPublisher: "all",
      targetExamName: "116年國中教育會考",
      targetExamDate: "2027-05-15",
      dailyGoal: 5,
      darkMode: false,
      autoCollectWrong: true,
      ...(state.settings || {})
    };
    state.studyLog = state.studyLog || {};
    state.quizHistory = state.quizHistory || [];
    state.mistakes = state.mistakes || [];

    notify();
    return state;
  }

  function getState() {
    return state;
  }

  function recordActivity(count = 1) {
    const key = todayStr();
    state.studyLog[key] = (state.studyLog[key] || 0) + count;
  }

  function getTodayCount() {
    return state.studyLog[todayStr()] || 0;
  }

  function getStreakDays() {
    let streak = 0;
    const d = new Date();
    // If today has activity, start from today; otherwise check yesterday
    const tKey = todayStr();
    if (!(state.studyLog[tKey] > 0)) {
      d.setDate(d.getDate() - 1);
    }
    while (true) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const k = `${y}-${m}-${day}`;
      if (state.studyLog[k] > 0) {
        streak++;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function isDue(mistake) {
    if (mistake.level >= 5) return false;
    return (mistake.nextReviewAt || 0) <= Date.now();
  }

  function addOrUpdateMistake(payload) {
    const now = Date.now();
    if (payload.id) {
      const idx = state.mistakes.findIndex((m) => m.id === payload.id);
      if (idx >= 0) {
        state.mistakes[idx] = {
          ...state.mistakes[idx],
          ...payload,
          updatedAt: now
        };
        persistLocal();
        notify();
        return state.mistakes[idx];
      }
    }

    // If linked to a question bank item, check duplicate
    if (payload.sourceId) {
      const existing = state.mistakes.find((m) => m.sourceId === payload.sourceId);
      if (existing) {
        existing.wrongCount = (existing.wrongCount || 1) + 1;
        existing.level = Math.max(0, (existing.level || 0) - 1);
        existing.correctStreak = 0;
        existing.nextReviewAt = now;
        existing.updatedAt = now;
        if (payload.errorTags && payload.errorTags.length) {
          existing.errorTags = Array.from(new Set([...(existing.errorTags || []), ...payload.errorTags]));
        }
        persistLocal();
        notify();
        return existing;
      }
    }

    const newItem = {
      id: "M-" + now + "-" + Math.random().toString(36).slice(2, 6),
      sourceId: payload.sourceId || null,
      subject: payload.subject || "math",
      grade: payload.grade || "8A",
      chapterId: payload.chapterId || "",
      chapterName: payload.chapterName || "自訂單元",
      publisher: payload.publisher || (state.settings.preferredPublisher && state.settings.preferredPublisher !== "all" ? state.settings.preferredPublisher : "common"),
      examTerm: payload.examTerm || ((window.CURRICULUM_115 && window.CURRICULUM_115.chapterDefaultExamTerm && window.CURRICULUM_115.chapterDefaultExamTerm[payload.chapterId]) || "exam1"),
      difficulty: payload.difficulty || "進階",
      question: payload.question || "",
      options: payload.options || [],
      answer: typeof payload.answer === "number" ? payload.answer : 0,
      answerText: payload.answerText || "",
      formula: payload.formula || "",
      solution: payload.solution || "",
      trap: payload.trap || "",
      note: payload.note || "",
      errorTags: payload.errorTags && payload.errorTags.length ? payload.errorTags : ["concept"],
      imageData: payload.imageData || "",
      level: 0,
      nextReviewAt: now,
      wrongCount: 1,
      correctStreak: 0,
      starred: Boolean(payload.starred),
      createdAt: now,
      updatedAt: now
    };
    state.mistakes.unshift(newItem);
    persistLocal();
    notify();
    return newItem;
  }

  function deleteMistake(id) {
    state.mistakes = state.mistakes.filter((m) => m.id !== id);
    persistLocal();
    notify();
  }

  function toggleStar(id) {
    const item = state.mistakes.find((m) => m.id === id);
    if (!item) return;
    item.starred = !item.starred;
    item.updatedAt = Date.now();
    persistLocal();
    notify();
  }

  function reviewMistake(id, isCorrect) {
    const item = state.mistakes.find((m) => m.id === id);
    if (!item) return null;
    const now = Date.now();
    const srs = window.CURRICULUM_115.srsLevels;

    if (isCorrect) {
      item.level = Math.min(5, (item.level || 0) + 1);
      item.correctStreak = (item.correctStreak || 0) + 1;
      const days = srs[item.level] ? srs[item.level].days : 30;
      item.nextReviewAt = now + days * DAY_MS;
    } else {
      item.level = 0;
      item.correctStreak = 0;
      item.wrongCount = (item.wrongCount || 0) + 1;
      item.nextReviewAt = now;
    }
    item.updatedAt = now;
    recordActivity(1);
    persistLocal();
    notify();
    return item;
  }

  function recordQuizSession(sessionSummary) {
    state.quizHistory.unshift({
      id: "Q-" + Date.now(),
      finishedAt: Date.now(),
      ...sessionSummary
    });
    if (state.quizHistory.length > 60) {
      state.quizHistory = state.quizHistory.slice(0, 60);
    }
    recordActivity(sessionSummary.total || 1);
    persistLocal();
    notify();
  }

  function updateSettings(partial) {
    state.settings = { ...state.settings, ...partial };
    persistLocal();
    notify();
  }

  function exportJson() {
    return JSON.stringify(state, null, 2);
  }

  function importJson(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || !Array.isArray(parsed.mistakes)) {
      throw new Error("檔案格式不符：缺少 mistakes 錯題陣列");
    }
    state = {
      ...createStarterState(),
      ...parsed,
      settings: {
        ...createStarterState().settings,
        ...(parsed.settings || {})
      }
    };
    persistLocal();
    notify();
    return state;
  }

  function resetToDemo() {
    state = createStarterState();
    persistLocal();
    notify();
    return state;
  }

  return {
    init,
    getState,
    subscribe,
    getAllBankQuestions,
    getTodayCount,
    getStreakDays,
    isDue,
    addOrUpdateMistake,
    deleteMistake,
    toggleStar,
    reviewMistake,
    recordQuizSession,
    updateSettings,
    exportJson,
    importJson,
    resetToDemo
  };
})();

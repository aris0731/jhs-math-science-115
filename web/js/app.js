/**
 * 115學年度國中數學／理化錯題本與互動測驗 App 主程式
 */
window.App = (() => {
  const C = window.CURRICULUM_115;

  let activeTab = "dashboard";
  let lastFocusedField = null;
  let tempPhotoData = "";

  // Mistake notebook filters & UI state
  let mistakeFilter = {
    subject: "all",
    grade: "all",
    chapterId: "all",
    publisher: "all",
    examTerm: "all",
    status: "all", // all | due | learning | mastered | starred
    errorTag: "all",
    search: ""
  };
  let revealedMistakeIds = new Set();

  // Formula hub filter
  let formulaFilter = {
    subject: "all",
    search: ""
  };

  // Full Question Bank browser filter & UI state
  let bankFilter = {
    subject: "all", // all | math | science
    publisher: "all",
    grade: "all",
    examTerm: "all",
    chapterId: "all",
    search: ""
  };
  let revealedBankIds = new Set();

  // Quiz customizer & active session state
  let quizConfig = {
    publisher: "hanlin",
    examTerm: "all",
    includeCommon: true,
    autoFillInfinite: true,
    subject: "all",
    grade: "all",
    chapterId: "all",
    count: 20,
    instantFeedback: true,
    mockMinutes: 20
  };
  let quizSession = null;
  let quizTimerHandle = null;

  // ====== Utilities ======
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function gradeLabel(gradeId) {
    const map = { "7A": "七上", "7B": "七下", "8A": "八上", "8B": "八下", "9A": "九上", "9B": "九下" };
    return map[gradeId] || gradeId;
  }

  function subjectLabel(subj) {
    return subj === "science" ? "理化" : "數學";
  }

  function pubObj(pubId) {
    return (C.publishers && C.publishers[pubId]) || { id: "common", name: "三版通用", icon: "📚" };
  }

  function examTermLabel(termId) {
    return (C.examTerms && C.examTerms[termId] && C.examTerms[termId].label) || "段考";
  }

  function examTermShort(termId) {
    return (C.examTerms && C.examTerms[termId] && C.examTerms[termId].short) || "";
  }

  function publisherBadgeHtml(pubId, termId) {
    const p = pubObj(pubId);
    const tShort = examTermShort(termId);
    const cls = `badge-pub-${p.id}`;
    return `<span class="badge ${cls}">${p.icon} ${esc(p.name)}${tShort ? "・" + esc(tShort) : ""}</span>`;
  }

  function formatDateShort(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}分${String(s).padStart(2, "0")}秒`;
  }

  function getErrorTagObj(tagId) {
    return C.errorTags.find((t) => t.id === tagId) || { id: tagId, label: tagId, icon: "🏷️", color: "#64748b", tip: "" };
  }

  function getChaptersFor(subject, grade) {
    const subjectsToScan = subject === "all" ? ["math", "science"] : [subject];
    const list = [];
    for (const s of subjectsToScan) {
      const sObj = C.subjects[s];
      if (!sObj) continue;
      for (const g of sObj.grades) {
        if (grade !== "all" && g.id !== grade) continue;
        for (const ch of g.chapters) {
          list.push({ ...ch, subject: s, grade: g.id, gradeLabel: g.label });
        }
      }
    }
    return list;
  }

  // ====== Header & Global Chrome ======
  function updateHeaderChrome() {
    const st = AppStore.getState();
    // Dark mode
    document.body.classList.toggle("dark", Boolean(st.settings.darkMode));
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) themeBtn.textContent = st.settings.darkMode ? "☀️" : "🌙";

    // Countdown
    const pill = document.getElementById("countdown-pill");
    if (pill) {
      const target = new Date(st.settings.targetExamDate + "T00:00:00");
      const now = new Date();
      const diffDays = Math.ceil((target.getTime() - now.getTime()) / (24 * 60 * 60 * 1000));
      const name = st.settings.targetExamName || "段考／會考";
      if (isNaN(diffDays)) {
        pill.textContent = `⏳ 設定考試倒數`;
      } else if (diffDays > 0) {
        pill.textContent = `⏳ 距離 ${name} 還有 ${diffDays} 天`;
      } else if (diffDays === 0) {
        pill.textContent = `🔥 今天就是 ${name}！加油！`;
      } else {
        pill.textContent = `📅 ${name}（點擊更新日期）`;
      }
    }

    // Due badge
    const dueCount = st.mistakes.filter((m) => AppStore.isDue(m)).length;
    const badge = document.getElementById("nav-due-badge");
    if (badge) {
      badge.textContent = dueCount;
      badge.style.display = dueCount > 0 ? "inline-flex" : "none";
    }
  }

  function toggleTheme() {
    const st = AppStore.getState();
    AppStore.updateSettings({ darkMode: !st.settings.darkMode });
    updateHeaderChrome();
    if (window.Scratchpad) Scratchpad.redrawAll();
  }

  function switchTab(tab) {
    if (quizSession && !quizSession.finished && tab !== "quiz") {
      if (!confirm("測驗正在進行中，離開將中斷本次作答，確定要切換分頁嗎？")) return;
      stopQuizTimer();
      quizSession = null;
    }
    activeTab = tab;
    document.querySelectorAll(".dnav-btn, .bnav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ====== Render Dispatcher ======
  function render() {
    updateHeaderChrome();
    const main = document.getElementById("app-main");
    if (!main) return;
    if (activeTab === "dashboard") {
      main.innerHTML = renderDashboard();
    } else if (activeTab === "mistakes") {
      main.innerHTML = renderMistakesView();
    } else if (activeTab === "bank") {
      main.innerHTML = renderQuestionBankView();
    } else if (activeTab === "quiz") {
      main.innerHTML = renderQuizView();
    } else if (activeTab === "formulas") {
      main.innerHTML = renderFormulasView();
    } else if (activeTab === "settings") {
      main.innerHTML = renderSettingsView();
    }
  }

  // ====== 1. Dashboard ======
  function renderDashboard() {
    const st = AppStore.getState();
    const mistakes = st.mistakes;
    const total = mistakes.length;
    const mathCount = mistakes.filter((m) => m.subject === "math").length;
    const sciCount = mistakes.filter((m) => m.subject === "science").length;
    const dueList = mistakes.filter((m) => AppStore.isDue(m));
    // Balance Math & Science in Dashboard preview so both subjects appear immediately
    const dueMath = dueList.filter((m) => m.subject === "math");
    const dueSci = dueList.filter((m) => m.subject === "science");
    const duePreview = [];
    for (let i = 0; i < Math.max(dueMath.length, dueSci.length) && duePreview.length < 4; i++) {
      if (dueMath[i] && duePreview.length < 4) duePreview.push(dueMath[i]);
      if (dueSci[i] && duePreview.length < 4) duePreview.push(dueSci[i]);
    }
    const allBank = AppStore.getAllBankQuestions();
    const bankMathCnt = allBank.filter((q) => q.subject === "math").length;
    const bankSciCnt = allBank.filter((q) => q.subject === "science").length;
    const masteredCount = mistakes.filter((m) => m.level >= 5).length;
    const masteryPct = total ? Math.round((masteredCount / total) * 100) : 0;

    const todayDone = AppStore.getTodayCount();
    const dailyGoal = st.settings.dailyGoal || 5;
    const goalPct = Math.min(100, Math.round((todayDone / dailyGoal) * 100));
    const streak = AppStore.getStreakDays();

    const avgScore = st.quizHistory.length
      ? Math.round(st.quizHistory.reduce((acc, q) => acc + (q.score || 0), 0) / st.quizHistory.length)
      : null;

    // Error cause statistics
    const tagCounts = {};
    mistakes.forEach((m) => {
      (m.errorTags || []).forEach((t) => {
        tagCounts[t] = (tagCounts[t] || 0) + 1;
      });
    });
    const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1]);
    const maxTagCount = sortedTags.length ? sortedTags[0][1] : 1;

    // Chapter weakness statistics
    const chapterCounts = {};
    mistakes.filter((m) => m.level < 5).forEach((m) => {
      const key = `${subjectLabel(m.subject)} ${gradeLabel(m.grade)}・${m.chapterName}`;
      chapterCounts[key] = (chapterCounts[key] || 0) + (m.wrongCount || 1);
    });
    const sortedChapters = Object.entries(chapterCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const maxChCount = sortedChapters.length ? sortedChapters[0][1] : 1;

    return `
      <div class="stack-16">
        <!-- Hero -->
        <section class="hero-banner">
          <div>
            <h2>👋 ${esc(st.settings.studentName || "同學")}，今天一起把弱點變強項！</h2>
            <p>今日學習進度：已完成 <strong>${todayDone} / ${dailyGoal}</strong> 題（${goalPct}%）‧ 連續學習 <strong>${streak}</strong> 天 🔥</p>
            <div class="progress-track" style="margin-top:10px;max-width:380px;background:rgba(255,255,255,0.24);">
              <div class="progress-fill" style="width:${goalPct}%;background:#ffffff;"></div>
            </div>
          </div>
          <div class="hero-actions">
            <button class="btn btn-white" onclick="App.startSrsQuiz()">🎯 開始到期錯題回刷 (${dueList.length})</button>
            <button class="btn btn-glass" onclick="App.openBankWithSubject('math')">📐 數學題庫 (${bankMathCnt} 題)</button>
            <button class="btn btn-glass" onclick="App.openBankWithSubject('science')">⚗️ 理化題庫 (${bankSciCnt} 題)</button>
            <button class="btn btn-glass" onclick="App.openMistakeModal()">➕ 新增錯題</button>
          </div>
        </section>

        <!-- KPIs -->
        <section class="grid-4">
          <div class="kpi-card kpi-blue">
            <span class="kpi-label">錯題本收錄總數</span>
            <span class="kpi-value">${total}</span>
            <span class="kpi-sub">數學 ${mathCount} 題 ‧ 理化 ${sciCount} 題</span>
          </div>
          <div class="kpi-card kpi-rose">
            <span class="kpi-label">今日到期必刷 (SRS)</span>
            <span class="kpi-value">${dueList.length}</span>
            <span class="kpi-sub">依艾賓浩斯記憶曲線排程</span>
          </div>
          <div class="kpi-card kpi-teal">
            <span class="kpi-label">已精熟錯題比例</span>
            <span class="kpi-value">${masteryPct}%</span>
            <span class="kpi-sub">${masteredCount} / ${total} 題達 Lv.5 精熟</span>
          </div>
          <div class="kpi-card kpi-amber">
            <span class="kpi-label">互動測驗平均得分</span>
            <span class="kpi-value">${avgScore !== null ? avgScore + " 分" : "尚無紀錄"}</span>
            <span class="kpi-sub">累計完成 ${st.quizHistory.length} 回測驗</span>
          </div>
        </section>

        <!-- Two Column Diagnosis -->
        <section class="grid-2">
          <!-- Due Queue -->
          <div class="card">
            <div class="card-header">
              <div class="card-title">⏰ 今日優先複習錯題</div>
              <button class="btn btn-outline btn-sm" onclick="App.goMistakesDue()">查看全部</button>
            </div>
            ${
              dueList.length === 0
                ? `<div class="empty-state" style="padding:24px 10px;">
                    <div class="empty-state-icon">🎉</div>
                    <div>太棒了！今天到期的錯題已全部複習完畢！</div>
                   </div>`
                : `<div class="stack-16" style="gap:10px;">
                    ${duePreview
                      .map((m) => {
                        const srs = C.srsLevels[m.level] || C.srsLevels[0];
                        return `
                          <div style="padding:12px;border:1px solid var(--border);border-radius:11px;background:var(--surface-soft);display:flex;justify-content:space-between;align-items:center;gap:10px;">
                            <div style="min-width:0;">
                              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                                <span class="badge ${m.subject === "science" ? "badge-science" : "badge-math"}">${subjectLabel(m.subject)} ${gradeLabel(m.grade)}</span>
                                <span class="badge ${srs.badgeClass}">${srs.label}</span>
                                <span class="badge badge-grade">錯 ${m.wrongCount || 1} 次</span>
                              </div>
                              <div style="font-size:0.9rem;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                                ${esc(m.question)}
                              </div>
                            </div>
                            <button class="btn btn-primary btn-sm" style="flex-shrink:0;white-space:nowrap;" onclick="App.jumpToMistake('${esc(m.id)}')">去複習</button>
                          </div>
                        `;
                      })
                      .join("")}
                   </div>`
            }
          </div>

          <!-- Weakness Diagnosis -->
          <div class="card">
            <div class="card-header">
              <div class="card-title">🩺 弱點單元與錯因診斷</div>
            </div>
            ${
              sortedTags.length === 0
                ? `<div class="empty-state" style="padding:24px 10px;">尚無錯題紀錄可供診斷。</div>`
                : `
                  <div style="margin-bottom:16px;">
                    <div style="font-size:0.84rem;font-weight:700;color:var(--text-light);margin-bottom:8px;">最常失分原因分布</div>
                    ${sortedTags
                      .slice(0, 4)
                      .map(([tagId, cnt]) => {
                        const t = getErrorTagObj(tagId);
                        const pct = Math.round((cnt / maxTagCount) * 100);
                        return `
                          <div class="bar-row">
                            <div class="bar-label-row">
                              <span>${t.icon} ${esc(t.label)}</span>
                              <span>${cnt} 題</span>
                            </div>
                            <div class="progress-track">
                              <div class="progress-fill" style="width:${pct}%;background:${t.color};"></div>
                            </div>
                          </div>
                        `;
                      })
                      .join("")}
                    ${
                      sortedTags.length
                        ? `<div class="solution-trap" style="margin-top:12px;">
                            💡 <strong>改善建議：</strong>針對最常見的「${esc(getErrorTagObj(sortedTags[0][0]).label)}」，${esc(getErrorTagObj(sortedTags[0][0]).tip)}
                           </div>`
                        : ""
                    }
                  </div>
                  ${
                    sortedChapters.length
                      ? `<div>
                          <div style="font-size:0.84rem;font-weight:700;color:var(--text-light);margin-bottom:8px;">最需加強單元（依累計錯誤權重）</div>
                          ${sortedChapters
                            .map(([chLabel, weight]) => {
                              const pct = Math.round((weight / maxChCount) * 100);
                              return `
                                <div class="bar-row">
                                  <div class="bar-label-row">
                                    <span>${esc(chLabel)}</span>
                                    <span>權重 ${weight}</span>
                                  </div>
                                  <div class="progress-track">
                                    <div class="progress-fill" style="width:${pct}%;"></div>
                                  </div>
                                </div>
                              `;
                            })
                            .join("")}
                         </div>`
                      : ""
                  }
                `
            }
          </div>
        </section>

        <!-- Recent Quiz History -->
        <section class="card">
          <div class="card-header">
            <div class="card-title">📈 最近測驗紀錄</div>
            <button class="btn btn-primary btn-sm" onclick="App.switchTab('quiz')">前往測驗中心</button>
          </div>
          ${
            st.quizHistory.length === 0
              ? `<div class="empty-state" style="padding:20px;">
                  還沒有測驗紀錄喔！快點擊上方「每日 5 題快刷」或前往「互動測驗」挑戰看看吧！
                 </div>`
              : `<div style="overflow-x:auto;">
                  <table style="width:100%;border-collapse:collapse;font-size:0.88rem;">
                    <thead>
                      <tr style="border-bottom:2px solid var(--border);text-align:left;color:var(--text-light);">
                        <th style="padding:8px;">日期</th>
                        <th style="padding:8px;">測驗模式</th>
                        <th style="padding:8px;">範圍</th>
                        <th style="padding:8px;">答對／總題</th>
                        <th style="padding:8px;">得分</th>
                        <th style="padding:8px;">耗時</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${st.quizHistory
                        .slice(0, 8)
                        .map((h) => `
                          <tr style="border-bottom:1px solid var(--border);">
                            <td style="padding:9px 8px;">${formatDateShort(h.finishedAt)}</td>
                            <td style="padding:9px 8px;font-weight:700;">${esc(h.modeLabel || h.mode)}</td>
                            <td style="padding:9px 8px;">${esc(h.scopeLabel || "綜合")}</td>
                            <td style="padding:9px 8px;">${h.correct} / ${h.total}</td>
                            <td style="padding:9px 8px;font-weight:800;color:${h.score >= 80 ? "var(--success)" : h.score >= 60 ? "var(--amber)" : "var(--danger)"};">${h.score} 分</td>
                            <td style="padding:9px 8px;color:var(--text-light);">${formatDuration(h.durationSec || 0)}</td>
                          </tr>
                        `)
                        .join("")}
                    </tbody>
                  </table>
                 </div>`
          }
        </section>
      </div>
    `;
  }

  function goMistakesDue() {
    mistakeFilter = { subject: "all", grade: "all", chapterId: "all", publisher: "all", examTerm: "all", status: "due", errorTag: "all", search: "" };
    switchTab("mistakes");
  }

  function jumpToMistake(id) {
    mistakeFilter = { subject: "all", grade: "all", chapterId: "all", publisher: "all", examTerm: "all", status: "all", errorTag: "all", search: "" };
    revealedMistakeIds.delete(id);
    switchTab("mistakes");
    setTimeout(() => {
      const el = document.getElementById("mistake-card-" + id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  }

  // ====== 2. Mistake Notebook ======
  function getFilteredMistakes() {
    const list = AppStore.getState().mistakes;
    return list.filter((m) => {
      if (mistakeFilter.subject !== "all" && m.subject !== mistakeFilter.subject) return false;
      if (mistakeFilter.grade !== "all" && m.grade !== mistakeFilter.grade) return false;
      if (mistakeFilter.chapterId !== "all" && m.chapterId !== mistakeFilter.chapterId) return false;
      if (mistakeFilter.publisher !== "all" && (m.publisher || "common") !== mistakeFilter.publisher) return false;
      if (mistakeFilter.examTerm !== "all" && (m.examTerm || "exam1") !== mistakeFilter.examTerm) return false;
      if (mistakeFilter.status === "due" && !AppStore.isDue(m)) return false;
      if (mistakeFilter.status === "learning" && m.level >= 5) return false;
      if (mistakeFilter.status === "mastered" && m.level < 5) return false;
      if (mistakeFilter.status === "starred" && !m.starred) return false;
      if (mistakeFilter.errorTag !== "all" && !(m.errorTags || []).includes(mistakeFilter.errorTag)) return false;
      if (mistakeFilter.search.trim()) {
        const kw = mistakeFilter.search.trim().toLowerCase();
        const hay = `${m.question} ${m.chapterName} ${m.solution} ${m.formula} ${m.trap} ${m.note}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderMistakesView() {
    const allMistakes = AppStore.getState().mistakes;
    const mAllCnt = allMistakes.length;
    const mMathCnt = allMistakes.filter((m) => m.subject === "math").length;
    const mSciCnt = allMistakes.filter((m) => m.subject === "science").length;
    const filtered = getFilteredMistakes();
    const chapters = getChaptersFor(mistakeFilter.subject, mistakeFilter.grade);
    const gradeOptions =
      mistakeFilter.subject === "science"
        ? ["8A", "8B", "9A", "9B"]
        : ["7A", "7B", "8A", "8B", "9A", "9B"];

    return `
      <div class="stack-16">
        <div class="section-heading">
          <span>📓 115學年度 智慧錯題本（共 ${filtered.length} 題符合條件）</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="App.openMistakeModal()">➕ 新增錯題</button>
            <button class="btn btn-science" onclick="App.startFilteredMistakesQuiz()">🎯 回刷目前篩選題</button>
            <button class="btn btn-outline" onclick="App.printMistakes(false)">🖨️ 列印考卷</button>
            <button class="btn btn-outline" onclick="App.printMistakes(true)">📄 列印訂正本</button>
          </div>
        </div>

        <!-- Quick Subject Switcher -->
        <div class="chip-row">
          <button class="filter-chip ${mistakeFilter.subject === "all" ? "active" : ""}" onclick="App.setMistakeFilter('subject', 'all')">全部錯題 (${mAllCnt})</button>
          <button class="filter-chip ${mistakeFilter.subject === "math" ? "active" : ""}" onclick="App.setMistakeFilter('subject', 'math')">📐 國中數學 (${mMathCnt})</button>
          <button class="filter-chip ${mistakeFilter.subject === "science" ? "active" : ""}" style="${mistakeFilter.subject === "science" ? "background:var(--science);border-color:var(--science);color:#fff;" : ""}" onclick="App.setMistakeFilter('subject', 'science')">⚗️ 國中理化 (${mSciCnt})</button>
          <button class="btn btn-outline btn-sm" style="margin-left:auto;" onclick="App.switchTab('bank')">📚 瀏覽完整 ${AppStore.getAllBankQuestions().length} 題題庫</button>
        </div>

        <!-- Filters -->
        <div class="filter-bar">
          <select aria-label="篩選科目" onchange="App.setMistakeFilter('subject', this.value)">
            <option value="all" ${mistakeFilter.subject === "all" ? "selected" : ""}>全部科目（數＋理）</option>
            <option value="math" ${mistakeFilter.subject === "math" ? "selected" : ""}>📐 國中數學</option>
            <option value="science" ${mistakeFilter.subject === "science" ? "selected" : ""}>⚗️ 國中理化</option>
          </select>

          <select aria-label="篩選年級" onchange="App.setMistakeFilter('grade', this.value)">
            <option value="all" ${mistakeFilter.grade === "all" ? "selected" : ""}>全部年級</option>
            ${gradeOptions
              .map((g) => `<option value="${g}" ${mistakeFilter.grade === g ? "selected" : ""}>${gradeLabel(g)}</option>`)
              .join("")}
          </select>

          <select aria-label="篩選單元" style="max-width:220px;" onchange="App.setMistakeFilter('chapterId', this.value)">
            <option value="all">全部單元</option>
            ${chapters
              .map(
                (ch) =>
                  `<option value="${ch.id}" ${mistakeFilter.chapterId === ch.id ? "selected" : ""}>${ch.gradeLabel} ${ch.code} ${esc(ch.name)}</option>`
              )
              .join("")}
          </select>

          <select aria-label="篩選版本" onchange="App.setMistakeFilter('publisher', this.value)">
            <option value="all" ${mistakeFilter.publisher === "all" ? "selected" : ""}>全部版本</option>
            <option value="hanlin" ${mistakeFilter.publisher === "hanlin" ? "selected" : ""}>📘 翰林版</option>
            <option value="kanghsuan" ${mistakeFilter.publisher === "kanghsuan" ? "selected" : ""}>📗 康軒版</option>
            <option value="nanyi" ${mistakeFilter.publisher === "nanyi" ? "selected" : ""}>📙 南一版</option>
            <option value="common" ${mistakeFilter.publisher === "common" ? "selected" : ""}>📚 三版通用</option>
          </select>

          <select aria-label="篩選段考" onchange="App.setMistakeFilter('examTerm', this.value)">
            <option value="all" ${mistakeFilter.examTerm === "all" ? "selected" : ""}>全部段考</option>
            <option value="exam1" ${mistakeFilter.examTerm === "exam1" ? "selected" : ""}>第一次段考</option>
            <option value="exam2" ${mistakeFilter.examTerm === "exam2" ? "selected" : ""}>第二次段考</option>
            <option value="exam3" ${mistakeFilter.examTerm === "exam3" ? "selected" : ""}>第三次段考</option>
          </select>

          <select aria-label="篩選錯因" onchange="App.setMistakeFilter('errorTag', this.value)">
            <option value="all">全部錯因標籤</option>
            ${C.errorTags
              .map((t) => `<option value="${t.id}" ${mistakeFilter.errorTag === t.id ? "selected" : ""}>${t.icon} ${esc(t.label)}</option>`)
              .join("")}
          </select>

          <input
            type="search"
            placeholder="🔍 搜尋題目、公式、筆記關鍵字..."
            value="${esc(mistakeFilter.search)}"
            oninput="App.setMistakeFilter('search', this.value)"
          />
        </div>

        <div class="chip-row">
          ${[
            ["all", "全部錯題"],
            ["due", "⏰ 今日到期必刷"],
            ["learning", "🔄 未精熟"],
            ["mastered", "✅ 已精熟 (Lv.5)"],
            ["starred", "⭐ 重要星號"]
          ]
            .map(
              ([val, lbl]) =>
                `<button class="filter-chip ${mistakeFilter.status === val ? "active" : ""}" onclick="App.setMistakeFilter('status', '${val}')">${lbl}</button>`
            )
            .join("")}
        </div>

        <!-- Mistake Cards -->
        ${
          filtered.length === 0
            ? `<div class="card empty-state">
                <div class="empty-state-icon">📭</div>
                <div style="font-weight:700;margin-bottom:6px;">目前篩選條件下沒有錯題</div>
                <div style="font-size:0.88rem;margin-bottom:14px;">可以切換篩選條件、新增自己的考卷錯題，或在互動測驗中自動收錄錯題！</div>
                <button class="btn btn-primary" onclick="App.openMistakeModal()">➕ 新增一題錯題</button>
               </div>`
            : `<div class="mistake-list">
                ${filtered.map(renderMistakeCard).join("")}
               </div>`
        }
      </div>
    `;
  }

  function renderMistakeCard(m) {
    const srs = C.srsLevels[m.level] || C.srsLevels[0];
    const due = AppStore.isDue(m);
    const revealed = revealedMistakeIds.has(m.id);
    const letters = ["A", "B", "C", "D"];

    return `
      <article id="mistake-card-${esc(m.id)}" class="mistake-card subject-${esc(m.subject)}">
        <div class="mistake-meta">
          <div class="mistake-badges">
            <span class="badge ${m.subject === "science" ? "badge-science" : "badge-math"}">${m.subject === "science" ? "⚗️ 理化" : "📐 數學"}</span>
            ${publisherBadgeHtml(m.publisher, m.examTerm)}
            <span class="badge badge-grade">${gradeLabel(m.grade)} ‧ ${esc(m.chapterName)}</span>
            <span class="badge badge-diff-${esc(m.difficulty || "進階")}">${esc(m.difficulty || "進階")}</span>
            <span class="badge ${srs.badgeClass}">${due ? "⏰ 到期・" : ""}${srs.label}</span>
            <span class="badge badge-grade">累計錯 ${m.wrongCount || 1} 次</span>
          </div>
          <div class="mistake-actions">
            <button class="btn btn-ghost btn-sm" title="標記星號" onclick="App.toggleStar('${esc(m.id)}')">${m.starred ? "⭐" : "☆"}</button>
            <button class="btn btn-ghost btn-sm" title="開啟草稿板計算" onclick="Scratchpad.openModal()">✍️</button>
            <button class="btn btn-ghost btn-sm" title="編輯錯題" onclick="App.openMistakeModal('${esc(m.id)}')">✏️</button>
            <button class="btn btn-ghost btn-sm" title="刪除錯題" onclick="App.deleteMistake('${esc(m.id)}')">🗑️</button>
          </div>
        </div>

        <div class="mistake-question">${esc(m.question)}</div>

        ${
          m.imageData
            ? `<img src="${m.imageData}" alt="題目照片" class="mistake-photo-thumb" onclick="App.openLightbox(this.src)" />`
            : ""
        }

        ${
          m.options && m.options.length
            ? `<div class="mistake-options-preview">
                ${m.options
                  .map(
                    (opt, idx) => `
                      <div class="opt-preview ${revealed && idx === m.answer ? "correct-reveal" : ""}">
                        <strong>(${letters[idx]})</strong> ${esc(opt)} ${revealed && idx === m.answer ? "✓" : ""}
                      </div>
                    `
                  )
                  .join("")}
               </div>`
            : ""
        }

        ${
          revealed
            ? `<div class="solution-box">
                ${
                  !(m.options && m.options.length) && m.answerText
                    ? `<div style="font-weight:800;color:var(--success);">✅ 正確答案：${esc(m.answerText)}</div>`
                    : ""
                }
                ${m.formula ? `<div class="solution-formula">📌 核心公式：${esc(m.formula)}</div>` : ""}
                <div class="solution-text"><strong>📝 詳細解析：</strong>\n${esc(m.solution || "尚未填寫解析")}</div>
                ${m.trap ? `<div class="solution-trap">⚠️ 陷阱破解：${esc(m.trap)}</div>` : ""}
                ${m.note ? `<div class="solution-note">🗒️ 我的訂正筆記：${esc(m.note)}</div>` : ""}
               </div>`
            : ""
        }

        <div class="mistake-footer">
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            ${(m.errorTags || [])
              .map((tid) => {
                const t = getErrorTagObj(tid);
                return `<span class="error-tag-chip">${t.icon} ${esc(t.label)}</span>`;
              })
              .join("")}
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-outline btn-sm" onclick="App.toggleRevealMistake('${esc(m.id)}')">
              ${revealed ? "🙈 隱藏解答" : "👁️ 檢視答案與詳解"}
            </button>
            ${
              revealed
                ? `
                  <button class="btn btn-danger btn-sm" onclick="App.markMistakeReview('${esc(m.id)}', false)">🔁 還是錯（重置）</button>
                  <button class="btn btn-success btn-sm" onclick="App.markMistakeReview('${esc(m.id)}', true)">✅ 我會了（升級 Lv.${Math.min(5, (m.level || 0) + 1)}）</button>
                `
                : ""
            }
          </div>
        </div>
      </article>
    `;
  }

  function setMistakeFilter(key, value) {
    mistakeFilter[key] = value;
    if (key === "subject") {
      mistakeFilter.grade = "all";
      mistakeFilter.chapterId = "all";
    } else if (key === "grade") {
      mistakeFilter.chapterId = "all";
    }
    render();
  }

  function toggleRevealMistake(id) {
    if (revealedMistakeIds.has(id)) revealedMistakeIds.delete(id);
    else revealedMistakeIds.add(id);
    render();
  }

  function markMistakeReview(id, ok) {
    const updated = AppStore.reviewMistake(id, ok);
    revealedMistakeIds.delete(id);
    if (updated) {
      const srs = C.srsLevels[updated.level] || C.srsLevels[0];
      toast(ok ? `✅ 太棒了！已升級至 ${srs.label}` : "🔁 已重設為待首刷，稍後再挑戰一次！");
    }
    render();
  }

  function toggleStar(id) {
    AppStore.toggleStar(id);
    render();
  }

  function deleteMistake(id) {
    if (!confirm("確定要從錯題本刪除此題嗎？")) return;
    AppStore.deleteMistake(id);
    toast("🗑️ 已刪除錯題");
    render();
  }

  function printMistakes(withSolutions) {
    const list = getFilteredMistakes();
    if (!list.length) {
      toast("⚠️ 目前篩選結果為空，沒有題目可列印");
      return;
    }
    const letters = ["A", "B", "C", "D"];
    const area = document.getElementById("print-area");
    area.innerHTML = `
      <div class="print-sheet-header">
        <h2>115學年度 國中數學／理化 ${withSolutions ? "錯題訂正本（含詳解）" : "個人專屬錯題回刷考卷"}</h2>
        <div style="font-size:13px;margin-top:4px;">
          姓名：${esc(AppStore.getState().settings.studentName || "________")}　　
          列印日期：${new Date().toLocaleDateString("zh-TW")}　　
          總題數：${list.length} 題
        </div>
      </div>
      ${list
        .map(
          (m, idx) => `
          <div class="print-item">
            <div class="print-item-q">${idx + 1}. [${subjectLabel(m.subject)} ${gradeLabel(m.grade)}・${esc(m.chapterName)}] ${esc(m.question)}</div>
            ${
              m.options && m.options.length
                ? `<div class="print-item-opts">
                    ${m.options.map((o, i) => `<div>(${letters[i]}) ${esc(o)}</div>`).join("")}
                   </div>`
                : `<div style="height:56px;border:1px dashed #cbd5e1;margin:6px 0;padding:4px;font-size:11px;color:#64748b;">作答區：</div>`
            }
            ${
              withSolutions
                ? `<div class="print-item-sol">
                    <strong>答案：</strong>${m.options && m.options.length ? `(${letters[m.answer]}) ${esc(m.options[m.answer])}` : esc(m.answerText || "見解析")}<br/>
                    ${m.formula ? `<strong>公式：</strong>${esc(m.formula)}<br/>` : ""}
                    <strong>解析：</strong>${esc(m.solution)}
                    ${m.trap ? `<br/><strong>陷阱：</strong>${esc(m.trap)}` : ""}
                   </div>`
                : ""
            }
          </div>
        `
        )
        .join("")}
    `;
    window.print();
  }

  // ====== Add / Edit Mistake Modal ======
  function initSymbolBar() {
    const bar = document.getElementById("symbol-bar");
    if (!bar) return;
    bar.innerHTML = C.quickSymbols
      .map((sym) => `<button type="button" class="sym-btn" onclick="App.insertSymbol('${sym}')">${sym}</button>`)
      .join("");

    // Track focused text fields inside modal
    document.querySelectorAll("#mistake-form input[type='text'], #mistake-form textarea").forEach((el) => {
      el.addEventListener("focus", () => {
        lastFocusedField = el;
      });
    });
  }

  function insertSymbol(sym) {
    const field = lastFocusedField || document.getElementById("mf-question");
    if (!field) return;
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? field.value.length;
    field.value = field.value.slice(0, start) + sym + field.value.slice(end);
    field.focus();
    field.setSelectionRange(start + sym.length, start + sym.length);
  }

  function populateFormSubjects(selectedSubject) {
    const sel = document.getElementById("mf-subject");
    sel.innerHTML = `
      <option value="math" ${selectedSubject === "math" ? "selected" : ""}>📐 國中數學</option>
      <option value="science" ${selectedSubject === "science" ? "selected" : ""}>⚗️ 國中理化</option>
    `;
  }

  function populateFormGrades(subject, selectedGrade) {
    const sObj = C.subjects[subject] || C.subjects.math;
    const sel = document.getElementById("mf-grade");
    sel.innerHTML = sObj.grades
      .map((g) => `<option value="${g.id}" ${g.id === selectedGrade ? "selected" : ""}>${g.label}（${g.fullName}）</option>`)
      .join("");
  }

  function populateFormChapters(subject, grade, selectedChapterId) {
    const sObj = C.subjects[subject] || C.subjects.math;
    const gObj = sObj.grades.find((g) => g.id === grade) || sObj.grades[0];
    const sel = document.getElementById("mf-chapter");
    sel.innerHTML = gObj.chapters
      .map((ch) => `<option value="${ch.id}" ${ch.id === selectedChapterId ? "selected" : ""}>${ch.code} ${esc(ch.name)}</option>`)
      .join("");
  }

  function onFormSubjectChange() {
    const subj = document.getElementById("mf-subject").value;
    const defaultGrade = subj === "science" ? "8A" : "7A";
    populateFormGrades(subj, defaultGrade);
    populateFormChapters(subj, defaultGrade, "");
  }

  function onFormGradeChange() {
    const subj = document.getElementById("mf-subject").value;
    const grade = document.getElementById("mf-grade").value;
    populateFormChapters(subj, grade, "");
  }

  function toggleFormQType() {
    const mode = document.querySelector("input[name='mf-qtype']:checked")?.value || "mcq";
    document.getElementById("mf-mcq-box").style.display = mode === "mcq" ? "block" : "none";
    document.getElementById("mf-open-box").style.display = mode === "open" ? "block" : "none";
  }

  function renderFormErrorTags(selectedTags) {
    const wrap = document.getElementById("mf-error-tags");
    wrap.innerHTML = C.errorTags
      .map((t) => {
        const isSel = selectedTags.includes(t.id);
        return `<button type="button" class="tag-toggle ${isSel ? "selected" : ""}" data-tag="${t.id}" onclick="this.classList.toggle('selected')">${t.icon} ${esc(t.label)}</button>`;
      })
      .join("");
  }

  function openMistakeModal(editId) {
    const modal = document.getElementById("mistake-modal");
    const titleEl = document.getElementById("mistake-modal-title");
    const existing = editId ? AppStore.getState().mistakes.find((m) => m.id === editId) : null;

    document.getElementById("mf-id").value = existing ? existing.id : "";
    titleEl.textContent = existing ? "✏️ 編輯錯題" : "➕ 新增錯題至 115 錯題本";

    const subj = existing ? existing.subject : mistakeFilter.subject === "science" ? "science" : "math";
    const grade = existing ? existing.grade : subj === "science" ? "8A" : "8A";
    populateFormSubjects(subj);
    populateFormGrades(subj, grade);
    populateFormChapters(subj, grade, existing ? existing.chapterId : "");

    document.getElementById("mf-difficulty").value = existing ? existing.difficulty || "進階" : "進階";
    const prefPub = AppStore.getState().settings.preferredPublisher;
    document.getElementById("mf-publisher").value = existing
      ? existing.publisher || "common"
      : prefPub && prefPub !== "all"
      ? prefPub
      : "hanlin";
    document.getElementById("mf-exam-term").value = existing ? existing.examTerm || "exam1" : "exam1";
    document.getElementById("mf-question").value = existing ? existing.question : "";
    document.getElementById("mf-formula").value = existing ? existing.formula || "" : "";
    document.getElementById("mf-trap").value = existing ? existing.trap || "" : "";
    document.getElementById("mf-solution").value = existing ? existing.solution || "" : "";
    document.getElementById("mf-note").value = existing ? existing.note || "" : "";

    const isMcq = !existing || (existing.options && existing.options.length > 0);
    document.querySelector(`input[name='mf-qtype'][value='${isMcq ? "mcq" : "open"}']`).checked = true;
    toggleFormQType();

    for (let i = 0; i < 4; i++) {
      document.getElementById("mf-opt-" + i).value = existing && existing.options ? existing.options[i] || "" : "";
    }
    document.getElementById("mf-answer").value = existing && typeof existing.answer === "number" ? String(existing.answer) : "0";
    document.getElementById("mf-answer-text").value = existing ? existing.answerText || "" : "";

    renderFormErrorTags(existing ? existing.errorTags || ["concept"] : ["concept"]);

    tempPhotoData = existing ? existing.imageData || "" : "";
    updatePhotoPreview();

    modal.classList.add("open");
    lastFocusedField = document.getElementById("mf-question");
  }

  function closeMistakeModal() {
    document.getElementById("mistake-modal").classList.remove("open");
  }

  function updatePhotoPreview() {
    const box = document.getElementById("mf-photo-preview");
    const clearBtn = document.getElementById("mf-photo-clear");
    if (tempPhotoData) {
      box.innerHTML = `<img src="${tempPhotoData}" alt="預覽照片" />`;
      clearBtn.style.display = "inline-flex";
    } else {
      box.innerHTML = "";
      clearBtn.style.display = "none";
    }
  }

  function handleMistakePhoto(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        tempPhotoData = canvas.toDataURL("image/jpeg", 0.78);
        updatePhotoPreview();
        toast("📷 已自動壓縮並載入題目照片");
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    event.target.value = "";
  }

  function clearMistakePhoto() {
    tempPhotoData = "";
    updatePhotoPreview();
  }

  function submitMistakeForm(e) {
    e.preventDefault();
    const id = document.getElementById("mf-id").value || null;
    const subject = document.getElementById("mf-subject").value;
    const grade = document.getElementById("mf-grade").value;
    const chapterSel = document.getElementById("mf-chapter");
    const chapterId = chapterSel.value;
    const chapterName = chapterSel.options[chapterSel.selectedIndex]?.textContent || "自訂單元";
    const publisher = document.getElementById("mf-publisher").value || "common";
    const examTerm = document.getElementById("mf-exam-term").value || "exam1";
    const difficulty = document.getElementById("mf-difficulty").value;
    const question = document.getElementById("mf-question").value.trim();
    const formula = document.getElementById("mf-formula").value.trim();
    const trap = document.getElementById("mf-trap").value.trim();
    const solution = document.getElementById("mf-solution").value.trim();
    const note = document.getElementById("mf-note").value.trim();

    const mode = document.querySelector("input[name='mf-qtype']:checked")?.value || "mcq";
    let options = [];
    let answer = 0;
    let answerText = "";

    if (mode === "mcq") {
      options = [0, 1, 2, 3].map((i) => document.getElementById("mf-opt-" + i).value.trim());
      if (options.some((o) => !o)) {
        toast("⚠️ 選擇題請填寫完整四個選項，或切換為「非選／計算題」");
        return;
      }
      answer = parseInt(document.getElementById("mf-answer").value, 10) || 0;
    } else {
      answerText = document.getElementById("mf-answer-text").value.trim();
    }

    const errorTags = Array.from(document.querySelectorAll("#mf-error-tags .tag-toggle.selected")).map(
      (btn) => btn.dataset.tag
    );

    AppStore.addOrUpdateMistake({
      id,
      subject,
      grade,
      chapterId,
      chapterName,
      publisher,
      examTerm,
      difficulty,
      question,
      options,
      answer,
      answerText,
      formula,
      trap,
      solution,
      note,
      errorTags: errorTags.length ? errorTags : ["concept"],
      imageData: tempPhotoData
    });

    closeMistakeModal();
    toast(id ? "✅ 錯題已更新儲存" : "✅ 已成功新增至錯題本！");
    render();
  }

  // ====== 2.5 Full Question Bank Browser (82 Questions: Math + Science) ======
  function getFilteredBankQuestions() {
    const all = AppStore.getAllBankQuestions();
    return all.filter((q) => {
      if (bankFilter.subject !== "all" && q.subject !== bankFilter.subject) return false;
      if (bankFilter.publisher !== "all" && (q.publisher || "common") !== bankFilter.publisher) return false;
      if (bankFilter.grade !== "all" && q.grade !== bankFilter.grade) return false;
      if (bankFilter.examTerm !== "all" && (q.examTerm || "exam1") !== bankFilter.examTerm) return false;
      if (bankFilter.chapterId !== "all" && q.chapterId !== bankFilter.chapterId) return false;
      if (bankFilter.search.trim()) {
        const kw = bankFilter.search.trim().toLowerCase();
        const hay = `${q.question} ${q.chapterName} ${q.formula || ""} ${q.solution || ""} ${q.trap || ""}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }

  function renderQuestionBankView() {
    const all = AppStore.getAllBankQuestions();
    const mathTotal = all.filter((q) => q.subject === "math").length;
    const sciTotal = all.filter((q) => q.subject === "science").length;
    const hanlinCnt = all.filter((q) => q.publisher === "hanlin").length;
    const khCnt = all.filter((q) => q.publisher === "kanghsuan").length;
    const nyCnt = all.filter((q) => q.publisher === "nanyi").length;
    const commonCnt = all.filter((q) => q.publisher === "common").length;

    const filtered = getFilteredBankQuestions();
    const chapters = getChaptersFor(bankFilter.subject, bankFilter.grade);
    const gradeOptions =
      bankFilter.subject === "science" ? ["8A", "8B", "9A", "9B"] : ["7A", "7B", "8A", "8B", "9A", "9B"];
    const mistakeSourceIds = new Set(AppStore.getState().mistakes.map((m) => m.sourceId).filter(Boolean));
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="stack-16">
        <div class="section-heading">
          <span>📚 115學年度 完整題庫總覽（目前顯示 ${filtered.length} / ${all.length} 題）</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="App.startFilteredBankQuiz(false)">⚡ 練習這 ${filtered.length} 題</button>
            <button class="btn btn-danger" onclick="App.startFilteredBankQuiz(true)">⏱️ 編成限時模擬考</button>
          </div>
        </div>

        <!-- Subject & Publisher Breakdown Summary -->
        <div class="grid-4">
          <div class="kpi-card kpi-blue" style="cursor:pointer;" onclick="App.setBankFilter('subject','math')">
            <span class="kpi-label">📐 國中數學總題數（點擊篩選）</span>
            <span class="kpi-value">${mathTotal} 題</span>
            <span class="kpi-sub">涵蓋七上～九下 108 課綱單元</span>
          </div>
          <div class="kpi-card kpi-teal" style="cursor:pointer;" onclick="App.setBankFilter('subject','science')">
            <span class="kpi-label">⚗️ 國中理化總題數（點擊篩選）</span>
            <span class="kpi-value">${sciTotal} 題</span>
            <span class="kpi-sub">涵蓋八上～九下（物理＋化學）</span>
          </div>
          <div class="kpi-card kpi-amber">
            <span class="kpi-label">🏫 三版本專屬段考題</span>
            <span class="kpi-value">${hanlinCnt + khCnt + nyCnt} 題</span>
            <span class="kpi-sub">翰林 ${hanlinCnt} ‧ 康軒 ${khCnt} ‧ 南一 ${nyCnt}</span>
          </div>
          <div class="kpi-card">
            <span class="kpi-label">📚 三版通用高頻必考題</span>
            <span class="kpi-value" style="color:var(--text);">${commonCnt} 題</span>
            <span class="kpi-sub">跨版本共通核心易錯題</span>
          </div>
        </div>

        <!-- Subject Quick Tabs -->
        <div class="chip-row">
          <button class="filter-chip ${bankFilter.subject === "all" ? "active" : ""}" onclick="App.setBankFilter('subject', 'all')">全部題庫 (${all.length})</button>
          <button class="filter-chip ${bankFilter.subject === "math" ? "active" : ""}" onclick="App.setBankFilter('subject', 'math')">📐 國中數學 (${mathTotal})</button>
          <button class="filter-chip ${bankFilter.subject === "science" ? "active" : ""}" style="${bankFilter.subject === "science" ? "background:var(--science);border-color:var(--science);color:#fff;" : ""}" onclick="App.setBankFilter('subject', 'science')">⚗️ 國中理化 (${sciTotal})</button>
          ${bankFilter.subject === "science" ? `<span style="font-size:0.82rem;color:var(--science);font-weight:700;align-self:center;margin-left:6px;">💡 108 課綱國中理化為八年級～九年級（八上～九下）</span>` : ""}
        </div>

        <!-- Filter Bar -->
        <div class="filter-bar">
          <select aria-label="題庫版本篩選" onchange="App.setBankFilter('publisher', this.value)">
            <option value="all" ${bankFilter.publisher === "all" ? "selected" : ""}>全部版本 (${all.length})</option>
            <option value="hanlin" ${bankFilter.publisher === "hanlin" ? "selected" : ""}>📘 翰林版 (${hanlinCnt})</option>
            <option value="kanghsuan" ${bankFilter.publisher === "kanghsuan" ? "selected" : ""}>📗 康軒版 (${khCnt})</option>
            <option value="nanyi" ${bankFilter.publisher === "nanyi" ? "selected" : ""}>📙 南一版 (${nyCnt})</option>
            <option value="common" ${bankFilter.publisher === "common" ? "selected" : ""}>📚 三版通用 (${commonCnt})</option>
          </select>

          <select aria-label="題庫年級篩選" onchange="App.setBankFilter('grade', this.value)">
            <option value="all" ${bankFilter.grade === "all" ? "selected" : ""}>全部年級</option>
            ${gradeOptions
              .map((g) => `<option value="${g}" ${bankFilter.grade === g ? "selected" : ""}>${gradeLabel(g)}</option>`)
              .join("")}
          </select>

          <select aria-label="題庫段考篩選" onchange="App.setBankFilter('examTerm', this.value)">
            <option value="all" ${bankFilter.examTerm === "all" ? "selected" : ""}>全部段考</option>
            <option value="exam1" ${bankFilter.examTerm === "exam1" ? "selected" : ""}>第一次段考</option>
            <option value="exam2" ${bankFilter.examTerm === "exam2" ? "selected" : ""}>第二次段考</option>
            <option value="exam3" ${bankFilter.examTerm === "exam3" ? "selected" : ""}>第三次段考</option>
          </select>

          <select aria-label="題庫單元篩選" style="max-width:220px;" onchange="App.setBankFilter('chapterId', this.value)">
            <option value="all">全部單元</option>
            ${chapters
              .map(
                (ch) =>
                  `<option value="${ch.id}" ${bankFilter.chapterId === ch.id ? "selected" : ""}>${ch.gradeLabel} ${ch.code} ${esc(ch.name)}</option>`
              )
              .join("")}
          </select>

          <input
            type="search"
            placeholder="🔍 搜尋題目、公式、理化觀念關鍵字（如：浮力、電功率、畢氏）..."
            value="${esc(bankFilter.search)}"
            oninput="App.setBankFilter('search', this.value)"
          />
        </div>

        <!-- Question Cards -->
        ${
          filtered.length === 0
            ? `<div class="card empty-state">
                <div class="empty-state-icon">🔍</div>
                <div style="font-weight:700;margin-bottom:6px;">目前篩選條件下沒有對應題目</div>
                <div style="font-size:0.86rem;margin-bottom:12px;">可放寬「版本／段考／年級」篩選條件，即可瀏覽全部 82 題（數學 41 題 ＋ 理化 41 題）。</div>
                <button class="btn btn-outline" onclick="App.resetBankFilter()">重設所有篩選</button>
               </div>`
            : `<div class="mistake-list">
                ${filtered
                  .map((q, idx) => {
                    const revealed = revealedBankIds.has(q.id);
                    const inMistakes = mistakeSourceIds.has(q.id);
                    return `
                      <article class="mistake-card subject-${esc(q.subject)}">
                        <div class="mistake-meta">
                          <div class="mistake-badges">
                            <span class="badge badge-grade">#${idx + 1}</span>
                            <span class="badge ${q.subject === "science" ? "badge-science" : "badge-math"}">${q.subject === "science" ? "⚗️ 理化" : "📐 數學"}</span>
                            ${publisherBadgeHtml(q.publisher, q.examTerm)}
                            <span class="badge badge-grade">${gradeLabel(q.grade)} ‧ ${esc(q.chapterName)}</span>
                            <span class="badge badge-diff-${esc(q.difficulty || "進階")}">${esc(q.difficulty || "進階")}</span>
                          </div>
                          <div class="mistake-actions">
                            ${
                              inMistakes
                                ? `<span class="badge badge-diff-進階">📓 已在錯題本</span>`
                                : `<button class="btn btn-outline btn-sm" onclick="App.collectBankQuestion('${esc(q.id)}')">📥 加入錯題本</button>`
                            }
                          </div>
                        </div>

                        <div class="mistake-question">${esc(q.question)}</div>

                        <div class="mistake-options-preview">
                          ${(q.options || [])
                            .map(
                              (opt, oi) => `
                              <div class="opt-preview ${revealed && oi === q.answer ? "correct-reveal" : ""}">
                                <strong>(${letters[oi]})</strong> ${esc(opt)} ${revealed && oi === q.answer ? "✓" : ""}
                              </div>
                            `
                            )
                            .join("")}
                        </div>

                        ${
                          revealed
                            ? `<div class="solution-box">
                                ${q.formula ? `<div class="solution-formula">📌 核心公式：${esc(q.formula)}</div>` : ""}
                                <div class="solution-text"><strong>📝 詳細解析：</strong>\n${esc(q.solution)}</div>
                                ${q.trap ? `<div class="solution-trap">⚠️ 陷阱破解：${esc(q.trap)}</div>` : ""}
                               </div>`
                            : ""
                        }

                        <div class="mistake-footer">
                          <span style="font-size:0.8rem;color:var(--text-light);">題號：${esc(q.id)}</span>
                          <button class="btn btn-outline btn-sm" onclick="App.toggleRevealBank('${esc(q.id)}')">
                            ${revealed ? "🙈 隱藏詳解" : "👁️ 檢視答案與詳解"}
                          </button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")}
               </div>`
        }
      </div>
    `;
  }

  function openBankWithSubject(subject) {
    bankFilter = { subject: subject || "all", publisher: "all", grade: "all", examTerm: "all", chapterId: "all", search: "" };
    switchTab("bank");
  }

  function setBankFilter(key, value) {
    bankFilter[key] = value;
    if (key === "subject") {
      if (value === "science" && (bankFilter.grade === "7A" || bankFilter.grade === "7B")) {
        bankFilter.grade = "all";
        toast("💡 108 課綱國中理化自八年級開始，已自動顯示八～九年級理化題庫");
      }
      bankFilter.chapterId = "all";
    } else if (key === "grade") {
      bankFilter.chapterId = "all";
    }
    render();
  }

  function resetBankFilter() {
    bankFilter = { subject: "all", publisher: "all", grade: "all", examTerm: "all", chapterId: "all", search: "" };
    render();
  }

  function toggleRevealBank(id) {
    if (revealedBankIds.has(id)) revealedBankIds.delete(id);
    else revealedBankIds.add(id);
    render();
  }

  function collectBankQuestion(id) {
    const q = AppStore.getAllBankQuestions().find((x) => x.id === id);
    if (!q) return;
    AppStore.addOrUpdateMistake({
      sourceId: q.id,
      subject: q.subject,
      grade: q.grade,
      chapterId: q.chapterId,
      chapterName: q.chapterName,
      publisher: q.publisher || "common",
      examTerm: q.examTerm || "exam1",
      difficulty: q.difficulty,
      question: q.question,
      options: q.options,
      answer: q.answer,
      formula: q.formula,
      solution: q.solution,
      trap: q.trap,
      errorTags: [q.defaultErrorTag || "concept"]
    });
    toast("📥 已收錄進錯題本！");
    render();
  }

  function startFilteredBankQuiz(isTimed) {
    const pool = getFilteredBankQuestions();
    if (!pool.length) {
      toast("⚠️ 目前篩選結果沒有題目可測驗！");
      return;
    }
    const items = shuffleArray(pool).slice(0, Math.min(30, pool.length));
    const subjTxt = bankFilter.subject === "all" ? "數理綜合" : subjectLabel(bankFilter.subject);
    launchQuiz({
      mode: isTimed ? "mock" : "chapter",
      modeLabel: isTimed ? `⏱️ ${subjTxt} 題庫限時模擬` : `📚 ${subjTxt} 題庫精選練習`,
      scopeLabel: `${subjTxt} (${items.length} 題)`,
      items,
      instantFeedback: !isTimed,
      timeLimitSec: isTimed ? 15 * 60 : 0
    });
  }

  // ====== 3. Interactive Quiz Engine ======
  function prepareQuestionItem(raw) {
    // Shuffle options while preserving correct answer index!
    const indexed = (raw.options || []).map((text, idx) => ({ text, isCorrect: idx === raw.answer }));
    const shuffled = shuffleArray(indexed);
    const newAnswer = shuffled.findIndex((o) => o.isCorrect);
    return {
      sourceId: raw.sourceId || raw.id,
      mistakeId: raw.mistakeId || (String(raw.id || "").startsWith("M-") ? raw.id : null),
      subject: raw.subject,
      grade: raw.grade,
      chapterId: raw.chapterId,
      chapterName: raw.chapterName,
      publisher: raw.publisher || "common",
      examTerm: raw.examTerm || "exam1",
      difficulty: raw.difficulty || "進階",
      isGenerated: Boolean(raw.isGenerated),
      question: raw.question,
      imageData: raw.imageData || "",
      options: shuffled.map((o) => o.text),
      answer: newAnswer >= 0 ? newAnswer : 0,
      formula: raw.formula || "",
      solution: raw.solution || "",
      trap: raw.trap || "",
      defaultErrorTag: raw.defaultErrorTag || (raw.errorTags && raw.errorTags[0]) || "concept",
      userChoice: null,
      flagged: false,
      collectedMistakeId: null
    };
  }

  function stopQuizTimer() {
    if (quizTimerHandle) {
      clearInterval(quizTimerHandle);
      quizTimerHandle = null;
    }
  }

  function launchQuiz({ mode, modeLabel, scopeLabel, items, instantFeedback, timeLimitSec }) {
    if (!items.length) {
      toast("⚠️ 沒有符合條件的選擇題可供測驗！");
      return;
    }
    stopQuizTimer();
    quizSession = {
      mode,
      modeLabel,
      scopeLabel,
      items: items.map(prepareQuestionItem),
      currentIdx: 0,
      instantFeedback: Boolean(instantFeedback),
      timeLimitSec: timeLimitSec || 0,
      remainingSec: timeLimitSec || 0,
      startedAt: Date.now(),
      finished: false,
      combo: 0,
      maxCombo: 0,
      durationSec: 0
    };
    activeTab = "quiz";
    document.querySelectorAll(".dnav-btn, .bnav-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === "quiz"));

    if (timeLimitSec > 0) {
      quizTimerHandle = setInterval(() => {
        if (!quizSession || quizSession.finished) {
          stopQuizTimer();
          return;
        }
        quizSession.remainingSec--;
        const tEl = document.getElementById("quiz-timer-display");
        if (tEl) {
          tEl.textContent = `⏱️ 剩餘 ${formatDuration(Math.max(0, quizSession.remainingSec))}`;
          tEl.classList.toggle("urgent", quizSession.remainingSec <= 60);
        }
        if (quizSession.remainingSec <= 0) {
          toast("⏰ 時間到！系統已自動交卷");
          finishQuiz();
        }
      }, 1000);
    }

    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startSrsQuiz() {
    const st = AppStore.getState();
    let pool = st.mistakes.filter((m) => AppStore.isDue(m) && m.options && m.options.length >= 2);
    if (!pool.length) {
      pool = st.mistakes.filter((m) => m.level < 5 && m.options && m.options.length >= 2);
    }
    if (!pool.length) {
      pool = st.mistakes.filter((m) => m.options && m.options.length >= 2);
    }
    if (!pool.length) {
      toast("📭 錯題本中目前沒有選擇題可供回刷，先去做單元測驗吧！");
      switchTab("quiz");
      return;
    }
    launchQuiz({
      mode: "srs",
      modeLabel: "🎯 艾賓浩斯錯題回刷",
      scopeLabel: `錯題本精選 (${pool.length} 題)`,
      items: shuffleArray(pool).slice(0, 15).map((m) => ({ ...m, mistakeId: m.id })),
      instantFeedback: true,
      timeLimitSec: 0
    });
  }

  function startFilteredMistakesQuiz() {
    const pool = getFilteredMistakes().filter((m) => m.options && m.options.length >= 2);
    if (!pool.length) {
      toast("⚠️ 目前篩選結果中沒有選擇題（非選題請直接展開詳解自我檢核）");
      return;
    }
    launchQuiz({
      mode: "srs",
      modeLabel: "🎯 篩選錯題回刷",
      scopeLabel: `篩選錯題 (${pool.length} 題)`,
      items: shuffleArray(pool).map((m) => ({ ...m, mistakeId: m.id })),
      instantFeedback: true,
      timeLimitSec: 0
    });
  }

  function startDailySprint() {
    const all = AppStore.getAllBankQuestions();
    const math = shuffleArray(all.filter((q) => q.subject === "math")).slice(0, 3);
    const sci = shuffleArray(all.filter((q) => q.subject === "science")).slice(0, 2);
    launchQuiz({
      mode: "sprint",
      modeLabel: "🔥 每日 5 題快刷挑戰",
      scopeLabel: "數學 3 題 ＋ 理化 2 題",
      items: shuffleArray([...math, ...sci]),
      instantFeedback: true,
      timeLimitSec: 0
    });
  }

  function getPublisherExamPool(cfg = quizConfig) {
    let pool = AppStore.getAllBankQuestions();
    const bankIds = new Set(pool.map((q) => q.id));
    const customMcqs = AppStore.getState().mistakes.filter(
      (m) => !bankIds.has(m.sourceId) && m.options && m.options.length >= 2
    );
    pool = [...pool, ...customMcqs];

    if (cfg.publisher && cfg.publisher !== "all") {
      pool = pool.filter((q) => {
        const p = q.publisher || "common";
        return p === cfg.publisher || (cfg.includeCommon && p === "common");
      });
    }
    if (cfg.examTerm && cfg.examTerm !== "all") {
      pool = pool.filter((q) => (q.examTerm || "exam1") === cfg.examTerm);
    }
    if (cfg.subject !== "all") pool = pool.filter((q) => q.subject === cfg.subject);
    if (cfg.grade !== "all") pool = pool.filter((q) => q.grade === cfg.grade);
    if (cfg.chapterId !== "all") pool = pool.filter((q) => q.chapterId === cfg.chapterId);
    return pool;
  }

  function startPublisherExamQuiz(isTimed) {
    const pool = getPublisherExamPool(quizConfig);
    // Prioritize publisher-specific items first when slicing
    const pubSpecific = shuffleArray(pool.filter((q) => q.publisher === quizConfig.publisher));
    const commonOthers = shuffleArray(pool.filter((q) => q.publisher !== quizConfig.publisher));
    let ordered = [...pubSpecific, ...commonOthers];

    const targetCount = quizConfig.count === "all" ? ordered.length : Number(quizConfig.count) || 20;
    if (quizConfig.autoFillInfinite && window.QuestionGenerator && ordered.length < targetCount) {
      const need = targetCount - ordered.length;
      const genItems = QuestionGenerator.generateBatch(quizConfig, need);
      ordered = [...ordered, ...genItems];
    }

    if (!ordered.length) {
      toast("⚠️ 目前範圍內尚無題目，請勾選「納入三版通用題」或「智慧動態出題補足」！");
      return;
    }

    const finalCount = quizConfig.count === "all" ? ordered.length : Math.min(targetCount, ordered.length);
    const pInfo = quizConfig.publisher === "all" ? { name: "全版本" } : pubObj(quizConfig.publisher);
    const termTxt = quizConfig.examTerm === "all" ? "全學期段考" : examTermLabel(quizConfig.examTerm);
    const mins = Number(quizConfig.mockMinutes) || 20;

    launchQuiz({
      mode: isTimed ? "mock" : "publisher",
      modeLabel: isTimed ? `⏱️ ${pInfo.name} 限時段考模擬` : `🏫 ${pInfo.name} 段考精選練習`,
      scopeLabel: `${pInfo.name}・${termTxt}・${quizConfig.subject === "all" ? "數理綜合" : subjectLabel(quizConfig.subject)} (${finalCount} 題)`,
      items: shuffleArray(ordered.slice(0, finalCount)),
      instantFeedback: !isTimed,
      timeLimitSec: isTimed ? mins * 60 : 0
    });
  }

  function startInfiniteDrill(subject, count = 20) {
    if (!window.QuestionGenerator) {
      toast("⚠️ 動態出題引擎未載入");
      return;
    }
    const items = QuestionGenerator.generateBatch(
      { subject, grade: quizConfig.grade, publisher: quizConfig.publisher },
      count
    );
    const label = subject === "math" ? "📐 數學無限刷題特訓" : subject === "science" ? "⚗️ 理化無限刷題特訓" : "♾️ 數理綜合無限特訓";
    launchQuiz({
      mode: "infinite",
      modeLabel: label,
      scopeLabel: `智慧動態出題・每次全新不重複 (${items.length} 題)`,
      items,
      instantFeedback: true,
      timeLimitSec: 0
    });
  }

  function startChapterQuiz(overrideCfg) {
    const cfg = overrideCfg || quizConfig;
    let pool = AppStore.getAllBankQuestions();
    // Also merge custom MCQ mistakes into practice pool if not already in bank
    const bankIds = new Set(pool.map((q) => q.id));
    const customMcqs = AppStore.getState().mistakes.filter(
      (m) => !bankIds.has(m.sourceId) && m.options && m.options.length >= 2
    );
    pool = [...pool, ...customMcqs];

    if (cfg.subject !== "all") pool = pool.filter((q) => q.subject === cfg.subject);
    if (cfg.grade !== "all") pool = pool.filter((q) => q.grade === cfg.grade);
    if (cfg.chapterId !== "all") pool = pool.filter((q) => q.chapterId === cfg.chapterId);

    const count = cfg.count === "all" ? pool.length : Math.min(Number(cfg.count) || 10, pool.length);
    const scopeParts = [
      cfg.subject === "all" ? "數理綜合" : subjectLabel(cfg.subject),
      cfg.grade === "all" ? "全冊" : gradeLabel(cfg.grade)
    ];

    launchQuiz({
      mode: "chapter",
      modeLabel: "📚 單元精選測驗",
      scopeLabel: scopeParts.join("・"),
      items: shuffleArray(pool).slice(0, count),
      instantFeedback: cfg.instantFeedback,
      timeLimitSec: 0
    });
  }

  function startMockExam() {
    let pool = AppStore.getAllBankQuestions();
    if (quizConfig.subject !== "all") pool = pool.filter((q) => q.subject === quizConfig.subject);
    if (quizConfig.grade !== "all") pool = pool.filter((q) => q.grade === quizConfig.grade);
    const target = 25;
    if (window.QuestionGenerator && pool.length < target) {
      pool = [...pool, ...QuestionGenerator.generateBatch({ subject: quizConfig.subject, grade: quizConfig.grade }, target - pool.length)];
    }
    const count = Math.min(target, pool.length);
    const mins = Number(quizConfig.mockMinutes) || 20;
    launchQuiz({
      mode: "mock",
      modeLabel: "⏱️ 段考／會考模擬測驗",
      scopeLabel: `${quizConfig.subject === "all" ? "數理綜合" : subjectLabel(quizConfig.subject)} ${quizConfig.grade === "all" ? "全範圍" : gradeLabel(quizConfig.grade)} (${count} 題)`,
      items: shuffleArray(pool).slice(0, count),
      instantFeedback: false,
      timeLimitSec: mins * 60
    });
  }

  function setQuizConfig(key, value) {
    quizConfig[key] = value;
    if (key === "subject") {
      if (value === "science" && (quizConfig.grade === "7A" || quizConfig.grade === "7B")) {
        toast("💡 108 課綱國中理化為八～九年級，已自動切換為全部理化年級");
      }
      quizConfig.grade = "all";
      quizConfig.chapterId = "all";
    } else if (key === "grade") {
      quizConfig.chapterId = "all";
    }
    render();
  }

  function selectQuizOption(optIdx) {
    if (!quizSession || quizSession.finished) return;
    const item = quizSession.items[quizSession.currentIdx];
    if (quizSession.instantFeedback && item.userChoice !== null) return;

    item.userChoice = optIdx;
    const isCorrect = optIdx === item.answer;

    if (quizSession.instantFeedback) {
      if (isCorrect) {
        quizSession.combo++;
        quizSession.maxCombo = Math.max(quizSession.maxCombo, quizSession.combo);
      } else {
        quizSession.combo = 0;
      }

      // Update SRS if reviewing mistake
      if (item.mistakeId) {
        AppStore.reviewMistake(item.mistakeId, isCorrect);
      } else if (!isCorrect && AppStore.getState().settings.autoCollectWrong) {
        const added = AppStore.addOrUpdateMistake({
          sourceId: item.sourceId,
          subject: item.subject,
          grade: item.grade,
          chapterId: item.chapterId,
          chapterName: item.chapterName,
          publisher: item.publisher || "common",
          examTerm: item.examTerm || "exam1",
          difficulty: item.difficulty,
          question: item.question,
          options: item.options,
          answer: item.answer,
          formula: item.formula,
          solution: item.solution,
          trap: item.trap,
          errorTags: [item.defaultErrorTag],
          imageData: item.imageData
        });
        item.collectedMistakeId = added.id;
      }
    }

    render();
  }

  function toggleFlagCurrent() {
    if (!quizSession || quizSession.finished) return;
    const item = quizSession.items[quizSession.currentIdx];
    item.flagged = !item.flagged;
    render();
  }

  function goQuizQuestion(idx) {
    if (!quizSession) return;
    if (idx >= 0 && idx < quizSession.items.length) {
      quizSession.currentIdx = idx;
      render();
    }
  }

  function finishQuiz() {
    if (!quizSession || quizSession.finished) return;
    stopQuizTimer();
    quizSession.finished = true;
    quizSession.durationSec = Math.max(1, Math.round((Date.now() - quizSession.startedAt) / 1000));

    let correct = 0;
    const autoCollect = AppStore.getState().settings.autoCollectWrong;

    quizSession.items.forEach((item) => {
      const ok = item.userChoice === item.answer;
      if (ok) correct++;

      // If non-instant mode, sync SRS & auto-collect wrong on submit
      if (!quizSession.instantFeedback) {
        if (item.mistakeId) {
          AppStore.reviewMistake(item.mistakeId, ok);
        } else if (!ok && autoCollect) {
          const added = AppStore.addOrUpdateMistake({
            sourceId: item.sourceId,
            subject: item.subject,
            grade: item.grade,
            chapterId: item.chapterId,
            chapterName: item.chapterName,
            difficulty: item.difficulty,
            question: item.question,
            options: item.options,
            answer: item.answer,
            formula: item.formula,
            solution: item.solution,
            trap: item.trap,
            errorTags: [item.defaultErrorTag],
            imageData: item.imageData
          });
          item.collectedMistakeId = added.id;
        }
      }
    });

    const total = quizSession.items.length;
    const score = Math.round((correct / total) * 100);
    AppStore.recordQuizSession({
      mode: quizSession.mode,
      modeLabel: quizSession.modeLabel,
      scopeLabel: quizSession.scopeLabel,
      total,
      correct,
      score,
      durationSec: quizSession.durationSec
    });

    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function collectQuizItemManually(itemIdx) {
    if (!quizSession) return;
    const item = quizSession.items[itemIdx];
    const added = AppStore.addOrUpdateMistake({
      sourceId: item.sourceId,
      subject: item.subject,
      grade: item.grade,
      chapterId: item.chapterId,
      chapterName: item.chapterName,
      difficulty: item.difficulty,
      question: item.question,
      options: item.options,
      answer: item.answer,
      formula: item.formula,
      solution: item.solution,
      trap: item.trap,
      errorTags: [item.defaultErrorTag],
      imageData: item.imageData
    });
    item.collectedMistakeId = added.id;
    toast("📥 已收錄至錯題本！");
    render();
  }

  function tagCollectedMistake(mistakeId, tagId) {
    const m = AppStore.getState().mistakes.find((x) => x.id === mistakeId);
    if (!m) return;
    const tags = new Set(m.errorTags || []);
    if (tags.has(tagId)) tags.delete(tagId);
    else tags.add(tagId);
    AppStore.addOrUpdateMistake({ id: m.id, errorTags: Array.from(tags) });
    render();
  }

  function exitQuiz() {
    if (quizSession && !quizSession.finished) {
      if (!confirm("確定要離開目前的測驗嗎？")) return;
    }
    stopQuizTimer();
    quizSession = null;
    render();
  }

  function renderQuizView() {
    if (!quizSession) return renderQuizLobby();
    if (quizSession.finished) return renderQuizSummary();
    return renderQuizRunner();
  }

  function renderQuizLobby() {
    const st = AppStore.getState();
    const allBank = AppStore.getAllBankQuestions();
    const dueCount = st.mistakes.filter((m) => AppStore.isDue(m) && m.options && m.options.length >= 2).length;
    const chapters = getChaptersFor(quizConfig.subject, quizConfig.grade);
    const gradeOptions =
      quizConfig.subject === "science" ? ["8A", "8B", "9A", "9B"] : ["7A", "7B", "8A", "8B", "9A", "9B"];
    const pubMatched = getPublisherExamPool(quizConfig).length;

    const pubCounts = {
      hanlin: allBank.filter((q) => q.publisher === "hanlin").length,
      kanghsuan: allBank.filter((q) => q.publisher === "kanghsuan").length,
      nanyi: allBank.filter((q) => q.publisher === "nanyi").length,
      common: allBank.filter((q) => q.publisher === "common").length
    };

    return `
      <div class="stack-16">
        <div class="section-heading">
          <span>⚡ 115學年度 互動測驗與段考模擬中心</span>
          <span class="badge badge-grade">內建 ${allBank.length} 題（翰林 ${pubCounts.hanlin} ‧ 康軒 ${pubCounts.kanghsuan} ‧ 南一 ${pubCounts.nanyi} ‧ 三版通用 ${pubCounts.common}）</span>
        </div>

        <!-- Publisher Exam Zone (翰林 / 康軒 / 南一) -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">🏫 115學年度 翰林／康軒／南一 分版本段考題庫專區</div>
            <span class="badge badge-math">符合條件共 ${pubMatched} 題</span>
          </div>

          <div class="pub-banner-grid">
            ${["hanlin", "kanghsuan", "nanyi"]
              .map((pid) => {
                const p = C.publishers[pid];
                const isActive = quizConfig.publisher === pid;
                return `
                  <button type="button" class="pub-card ${isActive ? "active-" + pid : ""}" onclick="App.setQuizConfig('publisher', '${pid}')">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                      <strong style="font-size:1rem;">${p.icon} ${esc(p.name)}</strong>
                      <span class="badge badge-pub-${pid}">專屬 ${pubCounts[pid]} 題</span>
                    </div>
                    <div style="font-size:0.8rem;color:var(--text-light);">${esc(p.desc)}</div>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="form-grid-3">
            <div class="form-group">
              <label>科目範圍</label>
              <select onchange="App.setQuizConfig('subject', this.value)">
                <option value="all" ${quizConfig.subject === "all" ? "selected" : ""}>全部（數學＋理化）</option>
                <option value="math" ${quizConfig.subject === "math" ? "selected" : ""}>📐 國中數學</option>
                <option value="science" ${quizConfig.subject === "science" ? "selected" : ""}>⚗️ 國中理化</option>
              </select>
            </div>
            <div class="form-group">
              <label>年級學期</label>
              <select onchange="App.setQuizConfig('grade', this.value)">
                <option value="all" ${quizConfig.grade === "all" ? "selected" : ""}>全部年級</option>
                ${gradeOptions
                  .map((g) => `<option value="${g}" ${quizConfig.grade === g ? "selected" : ""}>${gradeLabel(g)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label>段考次數</label>
              <select onchange="App.setQuizConfig('examTerm', this.value)">
                <option value="all" ${quizConfig.examTerm === "all" ? "selected" : ""}>全部段考（1～3段）</option>
                <option value="exam1" ${quizConfig.examTerm === "exam1" ? "selected" : ""}>第一次段考</option>
                <option value="exam2" ${quizConfig.examTerm === "exam2" ? "selected" : ""}>第二次段考</option>
                <option value="exam3" ${quizConfig.examTerm === "exam3" ? "selected" : ""}>第三次段考</option>
              </select>
            </div>
          </div>

          <div class="form-grid-3">
            <div class="form-group">
              <label>指定單元（可不限）</label>
              <select onchange="App.setQuizConfig('chapterId', this.value)">
                <option value="all">全部單元</option>
                ${chapters
                  .map(
                    (ch) =>
                      `<option value="${ch.id}" ${quizConfig.chapterId === ch.id ? "selected" : ""}>${ch.gradeLabel} ${ch.code} ${esc(ch.name)}</option>`
                  )
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label>測驗題數</label>
              <select onchange="App.setQuizConfig('count', this.value)">
                <option value="5" ${quizConfig.count == 5 ? "selected" : ""}>5 題</option>
                <option value="10" ${quizConfig.count == 10 ? "selected" : ""}>10 題</option>
                <option value="15" ${quizConfig.count == 15 ? "selected" : ""}>15 題</option>
                <option value="20" ${quizConfig.count == 20 ? "selected" : ""}>20 題（推薦）</option>
                <option value="30" ${quizConfig.count == 30 ? "selected" : ""}>30 題（段考滿額）</option>
                <option value="50" ${quizConfig.count == 50 ? "selected" : ""}>50 題（密集特訓）</option>
                <option value="all" ${quizConfig.count === "all" ? "selected" : ""}>範圍內全部固定題</option>
              </select>
            </div>
            <div class="form-group">
              <label>模擬考限時</label>
              <select onchange="App.setQuizConfig('mockMinutes', this.value)">
                <option value="10" ${quizConfig.mockMinutes == 10 ? "selected" : ""}>10 分鐘</option>
                <option value="15" ${quizConfig.mockMinutes == 15 ? "selected" : ""}>15 分鐘</option>
                <option value="20" ${quizConfig.mockMinutes == 20 ? "selected" : ""}>20 分鐘</option>
                <option value="30" ${quizConfig.mockMinutes == 30 ? "selected" : ""}>30 分鐘</option>
                <option value="45" ${quizConfig.mockMinutes == 45 ? "selected" : ""}>45 分鐘（正式段考）</option>
              </select>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:6px;">
            <div style="display:flex;flex-direction:column;gap:6px;">
              <label class="radio-chip" style="font-weight:700;color:var(--text-muted);">
                <input type="checkbox" ${quizConfig.includeCommon ? "checked" : ""} onchange="App.setQuizConfig('includeCommon', this.checked)" />
                同時納入「三版通用 108 課綱必考題」組滿段考模擬卷
              </label>
              <label class="radio-chip" style="font-weight:700;color:var(--primary);">
                <input type="checkbox" ${quizConfig.autoFillInfinite ? "checked" : ""} onchange="App.setQuizConfig('autoFillInfinite', this.checked)" />
                ♾️ 題數不足時自動以「智慧動態出題引擎」補足全新計算題（刷 20～50 題不重複！）
              </label>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <button class="btn btn-primary" onclick="App.startPublisherExamQuiz(false)">📝 開始版本段考練習（即時詳解）</button>
              <button class="btn btn-danger" onclick="App.startPublisherExamQuiz(true)">⏱️ 啟動版本限時段考模擬</button>
            </div>
          </div>
        </div>

        <!-- Infinite Procedural Drill Banner -->
        <div class="card" style="background:linear-gradient(135deg, var(--primary-soft), var(--science-soft));border-color:var(--primary);">
          <div class="card-header" style="margin-bottom:8px;">
            <div class="card-title">♾️ 無限動態題庫特訓（每次全新數字與算式，永不刷完！）</div>
            <span class="badge badge-math">內建 ${window.QuestionGenerator ? QuestionGenerator.templateCount : 28} 大數理動態出題引擎</span>
          </div>
          <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:12px;">
            除了 <strong>${allBank.length} 題精選固定題庫</strong>（數學 ${allBank.filter((q) => q.subject === "math").length} 題 ＋ 理化 ${allBank.filter((q) => q.subject === "science").length} 題）外，點擊下方按鈕可即時自動產生全新計算題（答錯同樣自動收錄進錯題本）：
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" onclick="App.startInfiniteDrill('math', 20)">📐 數學無限特訓 20 題</button>
            <button class="btn btn-science" onclick="App.startInfiniteDrill('science', 20)">⚗️ 理化無限特訓 20 題</button>
            <button class="btn btn-outline" onclick="App.startInfiniteDrill('all', 30)">🔥 數理綜合馬拉松 30 題</button>
            <button class="btn btn-outline" onclick="App.startInfiniteDrill('all', 50)">💪 數理終極耐力賽 50 題</button>
          </div>
        </div>

        <!-- Quick Mode Cards -->
        <div class="grid-3">
          <div class="quiz-mode-card">
            <div>
              <div class="quiz-mode-icon">🎯</div>
              <h3 style="margin:6px 0 4px;">艾賓浩斯錯題回刷</h3>
              <p style="font-size:0.86rem;color:var(--text-light);">自動抓取錯題本中今日到期與未精熟的題目。答對自動升級記憶等級，答錯重置複習！</p>
            </div>
            <button class="btn btn-primary" onclick="App.startSrsQuiz()">開始回刷（${dueCount} 題到期）</button>
          </div>

          <div class="quiz-mode-card">
            <div>
              <div class="quiz-mode-icon">🔥</div>
              <h3 style="margin:6px 0 4px;">每日 5 題快刷挑戰</h3>
              <p style="font-size:0.86rem;color:var(--text-light);">3 題數學 ＋ 2 題理化極速暖身！即時顯示詳解與連擊 Combo，每天 5 分鐘保持手感。</p>
            </div>
            <button class="btn btn-science" onclick="App.startDailySprint()">立即開刷 5 題</button>
          </div>

          <div class="quiz-mode-card">
            <div>
              <div class="quiz-mode-icon">🏆</div>
              <h3 style="margin:6px 0 4px;">跨版本綜合會考模擬</h3>
              <p style="font-size:0.86rem;color:var(--text-light);">橫跨翰林、康軒、南一全題庫隨機抽題計時，交卷後自動批改並將錯題收錄進錯題本。</p>
            </div>
            <button class="btn btn-outline" onclick="App.startMockExam()">開始全版本綜合模擬 (${quizConfig.mockMinutes} 分)</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuizRunner() {
    const q = quizSession.items[quizSession.currentIdx];
    const total = quizSession.items.length;
    const idx = quizSession.currentIdx;
    const letters = ["A", "B", "C", "D"];
    const answered = q.userChoice !== null;
    const showFeedback = quizSession.instantFeedback && answered;
    const isCorrect = q.userChoice === q.answer;
    const answeredCount = quizSession.items.filter((x) => x.userChoice !== null).length;

    return `
      <div class="stack-16">
        <div class="quiz-header-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong>${esc(quizSession.modeLabel)}</strong>
            <span class="badge badge-grade">第 ${idx + 1} / ${total} 題（已答 ${answeredCount} 題）</span>
            ${quizSession.instantFeedback && quizSession.combo >= 2 ? `<span class="badge badge-diff-基礎">🔥 ${quizSession.combo} 連擊！</span>` : ""}
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${
              quizSession.timeLimitSec > 0
                ? `<span id="quiz-timer-display" class="quiz-timer ${quizSession.remainingSec <= 60 ? "urgent" : ""}">⏱️ 剩餘 ${formatDuration(quizSession.remainingSec)}</span>`
                : ""
            }
            <button class="btn btn-outline btn-sm" onclick="Scratchpad.openModal()">✍️ 草稿板</button>
            <button class="btn btn-outline btn-sm" onclick="App.toggleFlagCurrent()">${q.flagged ? "🚩 已標記" : "🏳️ 標記"}</button>
            <button class="btn btn-ghost btn-sm" onclick="App.exitQuiz()">退出</button>
          </div>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${Math.round(((idx + 1) / total) * 100)}%;"></div>
        </div>

        <div class="card">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <span class="badge ${q.subject === "science" ? "badge-science" : "badge-math"}">${q.subject === "science" ? "⚗️ 理化" : "📐 數學"}</span>
            ${q.isGenerated ? `<span class="badge badge-pub-hanlin">♾️ 動態新題</span>` : publisherBadgeHtml(q.publisher, q.examTerm)}
            <span class="badge badge-grade">${gradeLabel(q.grade)} ‧ ${esc(q.chapterName)}</span>
            <span class="badge badge-diff-${esc(q.difficulty)}">${esc(q.difficulty)}</span>
          </div>

          <div style="font-size:1.12rem;font-weight:800;white-space:pre-wrap;margin-bottom:14px;">
            ${esc(q.question)}
          </div>

          ${
            q.imageData
              ? `<img src="${q.imageData}" alt="題目附圖" class="mistake-photo-thumb" onclick="App.openLightbox(this.src)" />`
              : ""
          }

          <div class="stack-16" style="gap:10px;">
            ${q.options
              .map((opt, i) => {
                let cls = "quiz-option-btn";
                if (showFeedback) {
                  if (i === q.answer) cls += " correct";
                  else if (i === q.userChoice && i !== q.answer) cls += " wrong";
                } else if (i === q.userChoice) {
                  cls += " selected";
                }
                return `
                  <button class="${cls}" ${showFeedback ? "disabled" : ""} onclick="App.selectQuizOption(${i})">
                    <span class="opt-letter">${letters[i]}</span>
                    <span>${esc(opt)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          ${
            showFeedback
              ? `<div class="solution-box" style="margin-top:16px;">
                  <div style="font-weight:800;font-size:1rem;color:${isCorrect ? "var(--success)" : "var(--danger)"};">
                    ${isCorrect ? "✅ 恭喜答對！" : `❌ 答錯了！正確答案為 (${letters[q.answer]}) ${esc(q.options[q.answer])}`}
                    ${!isCorrect && q.collectedMistakeId ? `<span class="badge badge-diff-會考挑戰" style="margin-left:8px;">📥 已自動收入錯題本</span>` : ""}
                  </div>
                  ${q.formula ? `<div class="solution-formula">📌 核心公式：${esc(q.formula)}</div>` : ""}
                  <div class="solution-text"><strong>📝 詳細解析：</strong>\n${esc(q.solution)}</div>
                  ${q.trap ? `<div class="solution-trap">⚠️ 陷阱破解：${esc(q.trap)}</div>` : ""}
                 </div>`
              : ""
          }

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding-top:14px;border-top:1px solid var(--border);flex-wrap:wrap;gap:10px;">
            <button class="btn btn-outline" ${idx === 0 ? "disabled" : ""} onclick="App.goQuizQuestion(${idx - 1})">⬅️ 上一題</button>
            <div style="display:flex;gap:8px;">
              ${
                idx < total - 1
                  ? `<button class="btn btn-primary" onclick="App.goQuizQuestion(${idx + 1})">下一題 ➡️</button>`
                  : `<button class="btn btn-success" onclick="App.finishQuiz()">🏁 交卷並查看診斷報告</button>`
              }
            </div>
          </div>
        </div>

        <!-- Question Navigator -->
        <div class="card" style="padding:14px 16px;">
          <div style="font-size:0.82rem;font-weight:700;color:var(--text-light);margin-bottom:8px;">題號快速導覽（橘色為已標記不確定）</div>
          <div class="quiz-nav-dots">
            ${quizSession.items
              .map((it, i) => {
                let c = "q-dot";
                if (i === idx) c += " current";
                if (it.flagged) c += " flagged";
                else if (it.userChoice !== null) c += " answered";
                return `<button class="${c}" onclick="App.goQuizQuestion(${i})">${i + 1}</button>`;
              })
              .join("")}
          </div>
          ${
            !quizSession.instantFeedback
              ? `<div style="margin-top:12px;text-align:right;">
                  <button class="btn btn-success btn-sm" onclick="App.finishQuiz()">🏁 提前交卷批改（已作答 ${answeredCount}/${total}）</button>
                 </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderQuizSummary() {
    const total = quizSession.items.length;
    const correct = quizSession.items.filter((x) => x.userChoice === x.answer).length;
    const score = Math.round((correct / total) * 100);
    const wrongItems = quizSession.items.filter((x) => x.userChoice !== x.answer);
    const letters = ["A", "B", "C", "D"];

    return `
      <div class="stack-16">
        <section class="hero-banner">
          <div>
            <h2>🏆 測驗完成！得分：${score} 分</h2>
            <p>${esc(quizSession.modeLabel)} ‧ 答對 ${correct} / ${total} 題 ‧ 耗時 ${formatDuration(quizSession.durationSec)}${quizSession.maxCombo >= 2 ? ` ‧ 最高 ${quizSession.maxCombo} 連擊` : ""}</p>
          </div>
          <div class="hero-actions">
            <button class="btn btn-white" onclick="App.exitQuiz()">🔄 回測驗大廳</button>
            <button class="btn btn-glass" onclick="App.switchTab('mistakes')">📓 查看錯題本</button>
          </div>
        </section>

        <div class="card">
          <div class="card-header">
            <div class="card-title">📋 逐題診斷與錯因標記（共錯 ${wrongItems.length} 題）</div>
          </div>
          <div class="stack-16">
            ${quizSession.items
              .map((it, i) => {
                const ok = it.userChoice === it.answer;
                const linkedId = it.collectedMistakeId || it.mistakeId;
                const linkedMistake = linkedId ? AppStore.getState().mistakes.find((m) => m.id === linkedId) : null;
                return `
                  <div style="border:1px solid var(--border);border-left:5px solid ${ok ? "var(--success)" : "var(--danger)"};border-radius:12px;padding:14px 16px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                        <strong>第 ${i + 1} 題</strong>
                        <span class="badge ${it.subject === "science" ? "badge-science" : "badge-math"}">${subjectLabel(it.subject)} ${gradeLabel(it.grade)}</span>
                        ${publisherBadgeHtml(it.publisher, it.examTerm)}
                        <span class="badge ${ok ? "srs-5" : "srs-0"}">${ok ? "✅ 答對" : "❌ 答錯"}</span>
                      </div>
                      ${
                        !linkedMistake
                          ? `<button class="btn btn-outline btn-sm" onclick="App.collectQuizItemManually(${i})">📥 收入錯題本</button>`
                          : `<span class="badge badge-diff-進階">📓 已在錯題本</span>`
                      }
                    </div>
                    <div style="font-weight:700;margin-bottom:6px;white-space:pre-wrap;">${esc(it.question)}</div>
                    <div style="font-size:0.88rem;margin-bottom:8px;">
                      你的作答：<strong>${it.userChoice !== null ? `(${letters[it.userChoice]}) ${esc(it.options[it.userChoice])}` : "未作答"}</strong>　｜　
                      正確答案：<strong style="color:var(--success);">(${letters[it.answer]}) ${esc(it.options[it.answer])}</strong>
                    </div>
                    <div class="solution-box" style="margin-top:6px;">
                      ${it.formula ? `<div class="solution-formula">📌 公式：${esc(it.formula)}</div>` : ""}
                      <div class="solution-text">${esc(it.solution)}</div>
                      ${it.trap ? `<div class="solution-trap">⚠️ 陷阱：${esc(it.trap)}</div>` : ""}
                    </div>
                    ${
                      !ok && linkedMistake
                        ? `<div style="margin-top:10px;">
                            <div style="font-size:0.8rem;font-weight:700;color:var(--text-light);margin-bottom:6px;">幫這題標記錯因（點選切換）：</div>
                            <div class="tag-picker">
                              ${C.errorTags
                                .map((t) => {
                                  const active = (linkedMistake.errorTags || []).includes(t.id);
                                  return `<button class="tag-toggle ${active ? "selected" : ""}" onclick="App.tagCollectedMistake('${esc(linkedMistake.id)}', '${t.id}')">${t.icon} ${esc(t.label)}</button>`;
                                })
                                .join("")}
                            </div>
                           </div>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  // ====== 4. Formula Hub & Mini Calculators ======
  function renderFormulasView() {
    const list = C.formulas.filter((f) => {
      if (formulaFilter.subject !== "all" && f.subject !== formulaFilter.subject) return false;
      if (formulaFilter.search.trim()) {
        const kw = formulaFilter.search.trim().toLowerCase();
        const hay = `${f.title} ${f.chapter} ${f.formula} ${f.details} ${f.trap}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    return `
      <div class="stack-16">
        <div class="section-heading">
          <span>📐 115學年度 必背公式速查與互動驗算工具</span>
        </div>

        <!-- Mini Interactive Calculators -->
        <div class="grid-3">
          <!-- Quadratic Solver -->
          <div class="card">
            <div class="card-title" style="margin-bottom:10px;">🧮 一元二次方程式驗算</div>
            <div style="font-size:0.82rem;color:var(--text-light);margin-bottom:8px;">輸入 ax² + bx + c = 0 係數，即時求判別式與根</div>
            <div class="form-grid-3">
              <div class="form-group"><label>a</label><input id="calc-qa" type="number" step="any" value="1" /></div>
              <div class="form-group"><label>b</label><input id="calc-qb" type="number" step="any" value="-5" /></div>
              <div class="form-group"><label>c</label><input id="calc-qc" type="number" step="any" value="6" /></div>
            </div>
            <button class="btn btn-primary btn-sm" style="width:100%;" onclick="App.calcQuadratic()">立即求解</button>
            <div id="calc-q-out" class="calc-result">點擊上方按鈕立即計算</div>
          </div>

          <!-- Thermal Equilibrium Calculator -->
          <div class="card">
            <div class="card-title" style="margin-bottom:10px;">🌡️ 熱平衡末溫驗算</div>
            <div style="font-size:0.82rem;color:var(--text-light);margin-bottom:8px;">冷熱水混合（同為水 s=1，無熱量散失）</div>
            <div class="form-grid-2">
              <div class="form-group"><label>熱水質量 (g)</label><input id="calc-m1" type="number" step="any" value="200" /></div>
              <div class="form-group"><label>熱水溫度 (°C)</label><input id="calc-t1" type="number" step="any" value="80" /></div>
              <div class="form-group"><label>冷水質量 (g)</label><input id="calc-m2" type="number" step="any" value="300" /></div>
              <div class="form-group"><label>冷水溫度 (°C)</label><input id="calc-t2" type="number" step="any" value="30" /></div>
            </div>
            <button class="btn btn-science btn-sm" style="width:100%;" onclick="App.calcHeat()">計算平衡末溫</button>
            <div id="calc-h-out" class="calc-result">點擊上方按鈕立即計算</div>
          </div>

          <!-- Ohm & Power Calculator -->
          <div class="card">
            <div class="card-title" style="margin-bottom:10px;">⚡ 歐姆定律與電費度數驗算</div>
            <div style="font-size:0.82rem;color:var(--text-light);margin-bottom:8px;">輸入電壓 V、電阻 R 與使用小時數</div>
            <div class="form-grid-3">
              <div class="form-group"><label>電壓 V</label><input id="calc-ev" type="number" step="any" value="110" /></div>
              <div class="form-group"><label>電阻 Ω</label><input id="calc-er" type="number" step="any" value="22" /></div>
              <div class="form-group"><label>時間 h</label><input id="calc-eh" type="number" step="any" value="2" /></div>
            </div>
            <button class="btn btn-science btn-sm" style="width:100%;" onclick="App.calcElectric()">計算電流／功率／度數</button>
            <div id="calc-e-out" class="calc-result">點擊上方按鈕立即計算</div>
          </div>
        </div>

        <!-- Formula Search & Filter -->
        <div class="filter-bar">
          <div class="chip-row">
            <button class="filter-chip ${formulaFilter.subject === "all" ? "active" : ""}" onclick="App.setFormulaFilter('subject', 'all')">全部公式 (${C.formulas.length})</button>
            <button class="filter-chip ${formulaFilter.subject === "math" ? "active" : ""}" onclick="App.setFormulaFilter('subject', 'math')">📐 國中數學</button>
            <button class="filter-chip ${formulaFilter.subject === "science" ? "active" : ""}" onclick="App.setFormulaFilter('subject', 'science')">⚗️ 國中理化</button>
          </div>
          <input
            type="search"
            placeholder="🔍 搜尋公式關鍵字（如：畢氏、浮力、凸透鏡、電功率、判別式...）"
            value="${esc(formulaFilter.search)}"
            oninput="App.setFormulaFilter('search', this.value)"
          />
        </div>

        <div class="grid-2">
          ${list
            .map(
              (f) => `
              <div class="formula-card ${f.subject}">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="badge ${f.subject === "science" ? "badge-science" : "badge-math"}">${subjectLabel(f.subject)} ‧ ${esc(f.grade)}</span>
                  <span style="font-size:0.8rem;color:var(--text-light);font-weight:600;">${esc(f.chapter)}</span>
                </div>
                <h3 style="font-size:1.05rem;">${esc(f.title)}</h3>
                <div class="formula-equation">${esc(f.formula)}</div>
                <div style="font-size:0.88rem;color:var(--text-muted);white-space:pre-wrap;">${esc(f.details)}</div>
                <div class="solution-trap">⚠️ 考場陷阱：${esc(f.trap)}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  function setFormulaFilter(k, v) {
    formulaFilter[k] = v;
    render();
  }

  function calcQuadratic() {
    const a = parseFloat(document.getElementById("calc-qa").value);
    const b = parseFloat(document.getElementById("calc-qb").value);
    const c = parseFloat(document.getElementById("calc-qc").value);
    const out = document.getElementById("calc-q-out");
    if (isNaN(a) || isNaN(b) || isNaN(c) || a === 0) {
      out.textContent = "⚠️ 二次項係數 a 不可為 0！";
      return;
    }
    const D = b * b - 4 * a * c;
    if (D > 0) {
      const r1 = (-b + Math.sqrt(D)) / (2 * a);
      const r2 = (-b - Math.sqrt(D)) / (2 * a);
      out.textContent = `判別式 D = ${D} > 0（兩相異實根）\nx₁ = ${Number(r1.toFixed(4))} ， x₂ = ${Number(r2.toFixed(4))}`;
    } else if (D === 0) {
      const r = -b / (2 * a);
      out.textContent = `判別式 D = 0（重根）\nx = ${Number(r.toFixed(4))}`;
    } else {
      out.textContent = `判別式 D = ${D} < 0\n無實數解！`;
    }
  }

  function calcHeat() {
    const m1 = parseFloat(document.getElementById("calc-m1").value);
    const t1 = parseFloat(document.getElementById("calc-t1").value);
    const m2 = parseFloat(document.getElementById("calc-m2").value);
    const t2 = parseFloat(document.getElementById("calc-t2").value);
    const out = document.getElementById("calc-h-out");
    if ([m1, t1, m2, t2].some(isNaN) || m1 <= 0 || m2 <= 0) {
      out.textContent = "⚠️ 請輸入有效的正數質量與溫度！";
      return;
    }
    const T = (m1 * t1 + m2 * t2) / (m1 + m2);
    const H = Math.abs(m1 * (t1 - T));
    out.textContent = `熱平衡末溫 T = ${Number(T.toFixed(2))} °C\n傳遞熱量 H = ${Number(H.toFixed(1))} cal`;
  }

  function calcElectric() {
    const V = parseFloat(document.getElementById("calc-ev").value);
    const R = parseFloat(document.getElementById("calc-er").value);
    const h = parseFloat(document.getElementById("calc-eh").value);
    const out = document.getElementById("calc-e-out");
    if ([V, R, h].some(isNaN) || R <= 0 || h < 0) {
      out.textContent = "⚠️ 請輸入有效電壓、正電阻與時間！";
      return;
    }
    const I = V / R;
    const P = V * I;
    const kWh = (P / 1000) * h;
    out.textContent = `電流 I = ${Number(I.toFixed(3))} A\n電功率 P = ${Number(P.toFixed(2))} W\n耗電量 = ${Number(kWh.toFixed(3))} 度 (kWh)`;
  }

  // ====== 5. Settings & 115 Curriculum Overview ======
  function renderSettingsView() {
    const s = AppStore.getState().settings;
    return `
      <div class="stack-16">
        <div class="section-heading">
          <span>⚙️ 個人學習設定、資料備份與 115 學年度課綱總覽</span>
        </div>

        <div class="grid-2">
          <!-- Study Settings -->
          <div class="card">
            <div class="card-title" style="margin-bottom:14px;">🎯 個人化與考試倒數設定</div>
            <div class="form-grid-2">
              <div class="form-group">
                <label for="set-name">學生暱稱</label>
                <input id="set-name" type="text" value="${esc(s.studentName || "")}" />
              </div>
              <div class="form-group">
                <label for="set-publisher">學校使用版本</label>
                <select id="set-publisher">
                  <option value="all" ${s.preferredPublisher === "all" ? "selected" : ""}>不限（全部版本）</option>
                  <option value="hanlin" ${s.preferredPublisher === "hanlin" ? "selected" : ""}>📘 翰林版</option>
                  <option value="kanghsuan" ${s.preferredPublisher === "kanghsuan" ? "selected" : ""}>📗 康軒版</option>
                  <option value="nanyi" ${s.preferredPublisher === "nanyi" ? "selected" : ""}>📙 南一版</option>
                </select>
              </div>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label for="set-exam-name">目標考試名稱</label>
                <input id="set-exam-name" type="text" value="${esc(s.targetExamName || "")}" placeholder="如：第一次段考 / 116會考" />
              </div>
              <div class="form-group">
                <label for="set-exam-date">考試日期</label>
                <input id="set-exam-date" type="date" value="${esc(s.targetExamDate || "")}" />
              </div>
            </div>
            <div class="form-grid-2">
              <div class="form-group">
                <label for="set-goal">每日刷題目標（題數）</label>
                <input id="set-goal" type="number" min="1" max="100" value="${s.dailyGoal || 5}" />
              </div>
              <div class="form-group">
                <label>測驗答錯自動收入錯題本</label>
                <select id="set-autocollect">
                  <option value="true" ${s.autoCollectWrong ? "selected" : ""}>開啟（推薦）</option>
                  <option value="false" ${!s.autoCollectWrong ? "selected" : ""}>關閉（手動收入）</option>
                </select>
              </div>
            </div>
            <button class="btn btn-primary" onclick="App.saveSettings()">💾 儲存設定</button>
          </div>

          <!-- Backup & Restore -->
          <div class="card">
            <div class="card-title" style="margin-bottom:14px;">💾 資料備份與還原</div>
            <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:14px;">
              所有錯題、訂正筆記、拍照圖檔、記憶曲線進度與測驗紀錄皆自動儲存於瀏覽器及本機 <code>user_math_science_data.json</code>。換電腦或平板時可匯出／匯入備份檔。
            </p>
            <div class="stack-16" style="gap:10px;">
              <button class="btn btn-primary" onclick="App.exportBackup()">⬇️ 匯出錯題本備份 (.json)</button>
              <label class="btn btn-outline" style="cursor:pointer;">
                ⬆️ 匯入備份檔案 (.json)
                <input type="file" accept=".json,application/json" style="display:none;" onchange="App.importBackup(event)" />
              </label>
              <button class="btn btn-danger" onclick="App.resetDemoData()">⚠️ 重設為 115 學年度預設示範資料</button>
            </div>
          </div>
        </div>

        <!-- 115 Curriculum Map -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">📚 115學年度（108課綱）國中數學與理化完整單元導覽</div>
            <span style="font-size:0.82rem;color:var(--text-light);">點擊「練這單元」直接開始該章節互動測驗</span>
          </div>
          <div class="grid-2">
            ${["math", "science"]
              .map((subKey) => {
                const sub = C.subjects[subKey];
                return `
                  <div style="border:1px solid var(--border);border-radius:12px;padding:14px;background:var(--surface-soft);">
                    <h3 style="margin-bottom:10px;color:${sub.color};">${sub.icon} ${sub.name}</h3>
                    ${sub.grades
                      .map(
                        (g) => `
                        <div style="margin-bottom:12px;">
                          <div style="font-weight:800;font-size:0.9rem;margin-bottom:6px;">${g.fullName}</div>
                          <div style="display:flex;flex-direction:column;gap:6px;">
                            ${g.chapters
                              .map((ch) => {
                                const qCnt = AppStore.getAllBankQuestions().filter((q) => q.chapterId === ch.id).length;
                                return `
                                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--surface);padding:8px 10px;border-radius:8px;border:1px solid var(--border);">
                                    <div style="font-size:0.84rem;">
                                      <strong>${ch.code} ${esc(ch.name)}</strong>
                                      <div style="font-size:0.75rem;color:var(--text-light);">${esc(ch.topics.join("、"))}</div>
                                    </div>
                                    ${
                                      qCnt > 0
                                        ? `<button class="btn btn-outline btn-sm" style="flex-shrink:0;" onclick="App.practiceChapter('${subKey}','${g.id}','${ch.id}')">練這單元 (${qCnt})</button>`
                                        : `<span style="font-size:0.74rem;color:var(--text-light);flex-shrink:0;">可自訂收錄</span>`
                                    }
                                  </div>
                                `;
                              })
                              .join("")}
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function practiceChapter(subject, grade, chapterId) {
    startChapterQuiz({
      subject,
      grade,
      chapterId,
      count: "all",
      instantFeedback: true
    });
  }

  function saveSettings() {
    const prefPub = document.getElementById("set-publisher")?.value || "all";
    AppStore.updateSettings({
      studentName: document.getElementById("set-name").value.trim() || "同學",
      preferredPublisher: prefPub,
      targetExamName: document.getElementById("set-exam-name").value.trim() || "116年國中教育會考",
      targetExamDate: document.getElementById("set-exam-date").value || "2027-05-15",
      dailyGoal: Math.max(1, parseInt(document.getElementById("set-goal").value, 10) || 5),
      autoCollectWrong: document.getElementById("set-autocollect").value === "true"
    });
    if (prefPub !== "all") {
      quizConfig.publisher = prefPub;
    }
    toast("✅ 個人設定已儲存！");
    render();
  }

  function exportBackup() {
    const content = AppStore.exportJson();
    const filename = `115國中數理錯題本備份_${new Date().toISOString().slice(0, 10)}.json`;
    if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosExport) {
      window.webkit.messageHandlers.iosExport.postMessage({ filename, content });
      toast("📤 已開啟 iOS 分享選單匯出備份檔");
      return;
    }
    const blob = new Blob([content], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast("⬇️ 已匯出 JSON 備份檔");
  }

  function importBackup(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        AppStore.importJson(e.target.result);
        toast("✅ 備份匯入成功！");
        render();
      } catch (err) {
        toast("❌ 匯入失敗：" + err.message);
      }
    };
    reader.readAsText(file, "utf-8");
    event.target.value = "";
  }

  function resetDemoData() {
    if (!confirm("確定要清除目前資料並重設為 115 學年度預設示範錯題嗎？建議先匯出備份！")) return;
    AppStore.resetToDemo();
    toast("🔄 已重設為 115 學年度示範資料");
    render();
  }

  // ====== Modals Helpers ======
  function selectPen(btn, color) {
    document.querySelectorAll(".pen-swatch").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("eraser-btn")?.classList.remove("btn-primary");
    Scratchpad.setColor(color);
  }

  function toggleEraser() {
    const btn = document.getElementById("eraser-btn");
    const active = btn.classList.toggle("btn-primary");
    Scratchpad.setEraser(active);
  }

  function openLanModal() {
    const modal = document.getElementById("lan-modal");
    modal.classList.add("open");
    const urlEl = document.getElementById("lan-url-text");
    fetch("/api/lan-info", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        urlEl.textContent = d.url || window.location.href;
      })
      .catch(() => {
        urlEl.textContent = window.location.href;
      });
  }

  function closeLanModal() {
    document.getElementById("lan-modal").classList.remove("open");
  }

  function copyLanUrl() {
    const txt = document.getElementById("lan-url-text").textContent;
    if (navigator.clipboard && txt) {
      navigator.clipboard.writeText(txt).then(() => toast("📋 已複製連線網址！")).catch(() => toast("請手動複製網址"));
    }
  }

  function openLightbox(src) {
    document.getElementById("lightbox-img").src = src;
    document.getElementById("image-modal").classList.add("open");
  }

  // ====== Boot ======
  async function boot() {
    initSymbolBar();
    await AppStore.init();
    const prefPub = AppStore.getState().settings.preferredPublisher;
    if (prefPub && prefPub !== "all") {
      quizConfig.publisher = prefPub;
    }
    render();
  }

  document.addEventListener("DOMContentLoaded", boot);

  return {
    switchTab,
    toggleTheme,
    goMistakesDue,
    jumpToMistake,
    setMistakeFilter,
    toggleRevealMistake,
    markMistakeReview,
    toggleStar,
    deleteMistake,
    printMistakes,
    openMistakeModal,
    closeMistakeModal,
    openBankWithSubject,
    setBankFilter,
    resetBankFilter,
    toggleRevealBank,
    collectBankQuestion,
    startFilteredBankQuiz,
    onFormSubjectChange,
    onFormGradeChange,
    toggleFormQType,
    insertSymbol,
    handleMistakePhoto,
    clearMistakePhoto,
    submitMistakeForm,
    startSrsQuiz,
    startFilteredMistakesQuiz,
    startDailySprint,
    startPublisherExamQuiz,
    startInfiniteDrill,
    startChapterQuiz,
    startMockExam,
    setQuizConfig,
    selectQuizOption,
    toggleFlagCurrent,
    goQuizQuestion,
    finishQuiz,
    collectQuizItemManually,
    tagCollectedMistake,
    exitQuiz,
    setFormulaFilter,
    calcQuadratic,
    calcHeat,
    calcElectric,
    practiceChapter,
    saveSettings,
    exportBackup,
    importBackup,
    resetDemoData,
    selectPen,
    toggleEraser,
    openLanModal,
    closeLanModal,
    copyLanUrl,
    openLightbox
  };
})();

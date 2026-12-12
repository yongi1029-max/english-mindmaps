/**
 * 英文不繞路 — 三館旗艦心智圖互動、隨堂測驗與 A4 渲染引擎
 * 支援：
 *   1. CEFR 分級館（A1–C2，310 張，含 GEPT / 劍橋對照與自動考點高亮）
 *   2. 台灣國高中 63 張文法特輯（9 大模組，含 8 大高頻魔鬼考點）
 *   3. GEPT × 劍橋英檢實戰館（40 張，初～高級・YLE/KET/PET/FCE/CAE/CPE）
 *   4. 每張 3 題即時隨堂小測驗（附詳解）
 *   5. 個人學習進度追蹤（✅ 已學會 / ⭐ 待複習，localStorage 持久化）
 *   6. 跨館相關主題延伸閱讀跳轉、依篩選批次列印 A4 PDF、Web Speech 語音朗讀
 */
(function () {
  const STORAGE_KEY = 'english_mindmaps_progress_v1';
  const WRONGBOOK_KEY = 'english_mindmaps_wrongbook_v1';

  const COLLECTIONS = {
    cefr: {
      key: 'cefr',
      name: 'CEFR 分級館（A1–C2）',
      shortName: 'CEFR',
      groups: window.MINDMAP_LEVELS || {},
      catalog: window.MINDMAP_CATALOG || [],
      data: window.MINDMAP_DATA || {},
      categories: ['全部', '文法', '單字', '溝通與寫作', '片語動詞', '發音與拼字'],
      bannerTitle: 'CEFR A1 到 C2 完整 310 張英文心智圖藍圖',
      bannerDesc: '涵蓋文法、核心單字、職場溝通與寫作、片語動詞、發音與拼字，各級同步標註 GEPT 與劍橋對應等級。'
    },
    tw55: {
      key: 'tw55',
      name: '台灣國高中 63 張文法特輯',
      shortName: '國高中特輯',
      groups: window.TW_MODULES || {},
      catalog: window.TW_CATALOG || [],
      data: window.TW_MINDMAP_DATA || {},
      categories: ['全部', '國中基礎', '國中後段～高中', '寫作與考試整理', '魔鬼考點專題'],
      bannerTitle: '台灣國高中 63 張圖解文法地圖（9 大模組）',
      bannerDesc: '專為台灣國一至高三段考、會考、學測整理：含 8 大高頻魔鬼考點、奶油點陣紙感、黃色螢光筆考點標註與考試小撇步。'
    },
    exam40: {
      key: 'exam40',
      name: 'GEPT × 劍橋英檢實戰館',
      shortName: 'GEPT／劍橋',
      groups: window.EXAM_MODULES || {},
      catalog: window.EXAM_CATALOG || [],
      data: window.EXAM_MINDMAP_DATA || {},
      categories: ['全部', '聽力與口說', '閱讀與文法', '寫作實戰', '語用與文法', '兒童與基礎'],
      bannerTitle: 'GEPT 全民英檢 × 劍橋主流英檢實戰館（40 張）',
      bannerDesc: '涵蓋 GEPT 初級～高級，以及劍橋 YLE / KET / PET / FCE / CAE / CPE 的聽、說、讀、寫與 Use of English 實戰解題策略。'
    }
  };

  const BRANCH_PALETTE = [
    '#D9534F',
    '#E67E22',
    '#27AE60',
    '#2980B9',
    '#8E44AD',
    '#16A085',
    '#C0392B',
    '#34495E'
  ];

  // 讀取個人學習進度 { [id]: 'learned' | 'review' }
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {
      // ignore storage quota / private mode errors
    }
  }

  function loadWrongBook() {
    try {
      const raw = localStorage.getItem(WRONGBOOK_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveWrongBook(list) {
    try {
      localStorage.setItem(WRONGBOOK_KEY, JSON.stringify(list.slice(0, 100)));
    } catch (e) {
      // ignore storage errors
    }
  }

  const state = {
    collection: 'cefr',
    level: 'ALL',
    category: '全部',
    status: 'all', // all | review | learned | unseen
    query: '',
    activeMapId: null,
    navIds: null, // 閱讀時上一張／下一張依序走的清單（跟著目錄篩選）
    highlightEnabled: true,
    maskMode: 'off', // off | en | zh
    progress: loadProgress(),
    wrongBook: loadWrongBook()
  };

  const el = {
    brandHome: document.getElementById('brandHome'),
    progressPill: document.getElementById('progressPill'),
    progressText: document.getElementById('progressText'),
    btnGuide: document.getElementById('btnGuide'),
    btnOfficialDownloads: document.getElementById('btnOfficialDownloads'),
    btnWrongBook: document.getElementById('btnWrongBook'),
    btnMockExam: document.getElementById('btnMockExam'),
    btnPrintFiltered: document.getElementById('btnPrintFiltered'),
    collectionSwitcher: document.getElementById('collectionSwitcher'),
    catalogView: document.getElementById('catalogView'),
    mockExamView: document.getElementById('mockExamView'),
    officialView: document.getElementById('officialView'),
    btnBackFromOfficial: document.getElementById('btnBackFromOfficial'),
    btnJumpMockFromOfficial: document.getElementById('btnJumpMockFromOfficial'),
    mockExamTitle: document.getElementById('mockExamTitle'),
    mockExamPanel: document.getElementById('mockExamPanel'),
    examConfigBar: document.getElementById('examConfigBar'),
    examTrackSelect: document.getElementById('examTrackSelect'),
    examCountSelect: document.getElementById('examCountSelect'),
    btnStartCustomExam: document.getElementById('btnStartCustomExam'),
    examSeenMeta: document.getElementById('examSeenMeta'),
    btnResetSeen: document.getElementById('btnResetSeen'),
    officialResourcesPanel: document.getElementById('officialResourcesPanel'),
    btnBackFromMock: document.getElementById('btnBackFromMock'),
    btnNewMockExam: document.getElementById('btnNewMockExam'),
    readerView: document.getElementById('readerView'),
    levelTabs: document.getElementById('levelTabs'),
    levelBanner: document.getElementById('levelBanner'),
    searchInput: document.getElementById('searchInput'),
    categoryFilters: document.getElementById('categoryFilters'),
    statusToggle: document.getElementById('statusToggle'),
    resultsMeta: document.getElementById('resultsMeta'),
    catalogGrid: document.getElementById('catalogGrid'),
    btnBackCatalog: document.getElementById('btnBackCatalog'),
    btnPrevMap: document.getElementById('btnPrevMap'),
    btnNextMap: document.getElementById('btnNextMap'),
    readerCounter: document.getElementById('readerCounter'),
    btnToggleLearned: document.getElementById('btnToggleLearned'),
    btnToggleReview: document.getElementById('btnToggleReview'),
    btnToggleHighlight: document.getElementById('btnToggleHighlight'),
    btnMaskMode: document.getElementById('btnMaskMode'),
    btnToggleQuiz: document.getElementById('btnToggleQuiz'),
    btnShareLink: document.getElementById('btnShareLink'),
    ttsAccent: document.getElementById('ttsAccent'),
    ttsRate: document.getElementById('ttsRate'),
    btnSpeakAll: document.getElementById('btnSpeakAll'),
    btnPrintSingle: document.getElementById('btnPrintSingle'),
    singleSheetStage: document.getElementById('singleSheetStage'),
    quizPanel: document.getElementById('quizPanel'),
    relatedPanel: document.getElementById('relatedPanel'),
    printContainer: document.getElementById('printContainer'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalTitle: document.getElementById('modalTitle'),
    modalBody: document.getElementById('modalBody'),
    modalClose: document.getElementById('modalClose')
  };

  function getActiveCollection() {
    return COLLECTIONS[state.collection];
  }

  function getReadyCatalogItems(col) {
    const c = col || getActiveCollection();
    return c.catalog.filter((item) => Boolean(c.data[item.id]));
  }

  function updateProgress() {
    const allCols = Object.values(COLLECTIONS);
    const totalAll = allCols.reduce((sum, c) => sum + c.catalog.length, 0);
    const vals = Object.values(state.progress);
    const learnedCount = vals.filter((v) => v === 'learned').length;
    const reviewCount = vals.filter((v) => v === 'review').length;
    el.progressText.textContent = `已學會 ${learnedCount} / ${totalAll} 張` + (reviewCount ? ` · 待複習 ${reviewCount}` : '');
    updateWrongBookButton();
  }

  function updateWrongBookButton() {
    if (!el.btnWrongBook) return;
    const n = state.wrongBook.length;
    el.btnWrongBook.textContent = `🔥 錯題本 (${n})`;
    el.btnWrongBook.disabled = n === 0;
  }

  function recordWrongQuestion(q) {
    const key = `${q.sourceId || 'map'}::${q.q}`;
    if (state.wrongBook.some((item) => item.key === key)) return;
    state.wrongBook.unshift({
      key,
      q: q.q,
      options: q.options,
      answer: q.answer,
      explain: q.explain,
      sourceId: q.sourceId || null,
      sourceCol: q.sourceCol || state.collection,
      sourceLabel: q.sourceLabel || (q.sourceId ? `${q.sourceId}` : '')
    });
    saveWrongBook(state.wrongBook);
    updateWrongBookButton();
  }

  function removeWrongQuestion(key) {
    const before = state.wrongBook.length;
    state.wrongBook = state.wrongBook.filter((item) => item.key !== key);
    if (state.wrongBook.length !== before) {
      saveWrongBook(state.wrongBook);
      updateWrongBookButton();
      if (el.btnNewMockExam && el.btnNewMockExam.dataset.mode === 'clear-wrong' && el.mockExamTitle) {
        el.mockExamTitle.textContent = `🔥 專屬錯題本重測（目前累積 ${state.wrongBook.length} 題 · 答對自動移出）`;
      }
      return true;
    }
    return false;
  }

  function applyMaskModeToActiveSheet() {
    const sheet = el.singleSheetStage.querySelector('.a4-sheet');
    if (sheet) {
      sheet.classList.toggle('mask-en', state.maskMode === 'en');
      sheet.classList.toggle('mask-zh', state.maskMode === 'zh');
      sheet.querySelectorAll('.example-item.revealed').forEach((it) => it.classList.remove('revealed'));
    }
    if (el.btnMaskMode) {
      const labels = { off: '👁️ 遮罩：關', en: '🙈 遮住英文', zh: '🙈 遮住中文' };
      el.btnMaskMode.textContent = labels[state.maskMode] || labels.off;
      el.btnMaskMode.classList.toggle('active-chip', state.maskMode !== 'off');
    }
  }

  function setItemProgress(id, statusVal) {
    if (state.progress[id] === statusVal) {
      delete state.progress[id];
    } else {
      state.progress[id] = statusVal;
    }
    saveProgress(state.progress);
    updateProgress();
    syncReaderStudyButtons();
  }

  function syncReaderStudyButtons() {
    if (!state.activeMapId) return;
    const st = state.progress[state.activeMapId];
    el.btnToggleLearned.classList.toggle('is-learned', st === 'learned');
    el.btnToggleLearned.textContent = st === 'learned' ? '✅ 已學會（取消）' : '✅ 標記已學會';
    el.btnToggleReview.classList.toggle('is-review', st === 'review');
    el.btnToggleReview.textContent = st === 'review' ? '⭐ 待複習中' : '⭐ 待複習';
  }

  // 切換三館
  function switchCollection(key, skipRender) {
    if (!COLLECTIONS[key]) return;
    stopSpeaking();
    state.collection = key;
    state.level = 'ALL';
    state.category = '全部';
    state.navIds = null;
    // 搜尋字保留，換館後可直接看到同一個關鍵字在新館的結果

    el.collectionSwitcher.querySelectorAll('.collection-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.collection === key);
    });

    // 一律重畫目錄（即使目前在閱讀畫面），避免列印按鈕等文字停在上一館的數字
    renderLevelTabs();
    renderLevelBanner();
    renderCategoryFilters();
    renderCatalogGrid();
  }

  // 渲染分級／模組分頁列
  function renderLevelTabs() {
    const col = getActiveCollection();
    const inCategory = (c) => state.category === '全部' || c.category === state.category;
    const allCount = col.catalog.filter(inCategory).length;
    const isTw = col.key === 'tw55';
    const isExam = col.key === 'exam40';
    const allColor = isTw ? '#92400e' : isExam ? '#4338ca' : '#0f172a';
    const allLabel = isTw ? '全部模組' : isExam ? '全部檢定' : '全部程度';

    const tabs = [
      { code: 'ALL', label: allLabel, count: allCount, color: allColor },
      ...Object.values(col.groups).map((g) => ({
        code: g.code,
        label: isTw || isExam ? g.name : `${g.code} ${g.name}`,
        count: col.catalog.filter((c) => c.level === g.code && inCategory(c)).length,
        color: g.color
      }))
    ];

    el.levelTabs.innerHTML = tabs
      .map((t) => {
        const isActive = state.level === t.code;
        const style = isActive ? `background:${t.color};border-color:${t.color};` : '';
        return `
          <button type="button" class="level-tab ${isActive ? 'active' : ''}" data-level="${t.code}" style="${style}">
            <span class="dot" style="background:${t.color}"></span>
            <span>${t.label}</span>
            <span class="count">(${t.count})</span>
          </button>
        `;
      })
      .join('');

    el.levelTabs.querySelectorAll('.level-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.level = btn.dataset.level;
        renderLevelTabs();
        renderLevelBanner();
        renderCategoryFilters();
        renderCatalogGrid();
      });
    });
  }

  // 渲染說明橫幅
  function renderLevelBanner() {
    const col = getActiveCollection();
    const isTw = col.key === 'tw55';
    const isExam = col.key === 'exam40';

    if (state.level === 'ALL') {
      const learnedInCol = col.catalog.filter((c) => state.progress[c.id] === 'learned').length;
      el.levelBanner.style.borderLeftColor = isTw ? '#c05621' : isExam ? '#4f46e5' : '#0f172a';
      el.levelBanner.innerHTML = `
        <div>
          <h2>${col.bannerTitle}</h2>
          <p>${col.bannerDesc}</p>
        </div>
        <div class="level-banner-stats">共 ${col.catalog.length} 張 · 已學會 ${learnedInCol} 張</div>
      `;
      return;
    }

    const g = col.groups[state.level];
    const items = col.catalog.filter((c) => c.level === g.code);
    const learnedCount = items.filter((c) => state.progress[c.id] === 'learned').length;
    el.levelBanner.style.borderLeftColor = g.color;
    const titleText =
      isTw || isExam
        ? `${g.name} · ${g.enName}（${items.length} 張）— ${g.stage}`
        : `${g.code} · ${g.name}（${items.length} 張）— ${g.approx}`;

    el.levelBanner.innerHTML = `
      <div>
        <h2 style="color:${g.color}">${titleText}</h2>
        <p>${g.summary}</p>
      </div>
      <div class="level-banner-stats" style="color:${g.color};background:${g.colorLight};border-color:${g.colorBorder}">
        已學會 ${learnedCount} / ${items.length} 張
      </div>
    `;
  }

  // 渲染分類篩選
  function renderCategoryFilters() {
    const col = getActiveCollection();
    const inLevel = col.catalog.filter((c) => state.level === 'ALL' || c.level === state.level);
    el.categoryFilters.innerHTML = col.categories
      .map((cat) => {
        const count =
          cat === '全部'
            ? inLevel.length
            : inLevel.filter((c) => c.category === cat).length;
        return `
          <button type="button" class="cat-chip ${state.category === cat ? 'active' : ''}" data-cat="${cat}">
            ${cat} (${count})
          </button>
        `;
      })
      .join('');

    el.categoryFilters.querySelectorAll('.cat-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        renderCategoryFilters();
        renderLevelTabs();
        renderCatalogGrid();
      });
    });
  }

  function matchesQuery(item, q) {
    if (!q) return true;
    const hay = `${item.id} ${item.title} ${item.centerLabel} ${item.category} ${item.level}`.toLowerCase();
    return hay.includes(q);
  }

  // 取得篩選後清單
  function getFilteredCatalog() {
    const col = getActiveCollection();
    const q = state.query.trim().toLowerCase();
    return col.catalog.filter((item) => {
      if (state.level !== 'ALL' && item.level !== state.level) return false;
      if (state.category !== '全部' && item.category !== state.category) return false;
      const st = state.progress[item.id] || 'unseen';
      if (state.status === 'learned' && st !== 'learned') return false;
      if (state.status === 'review' && st !== 'review') return false;
      if (state.status === 'unseen' && st !== 'unseen') return false;
      if (!matchesQuery(item, q)) return false;
      return true;
    });
  }

  // 渲染目錄卡片
  function renderCatalogGrid() {
    const col = getActiveCollection();
    const isTw = col.key === 'tw55';
    const items = getFilteredCatalog();
    const readyItems = items.filter((i) => Boolean(col.data[i.id]));
    const readyInView = readyItems.length;

    el.resultsMeta.textContent = `顯示 ${items.length} 張心智圖（點擊卡片即可閱讀、語音朗讀、隨堂測驗與列印 A4 PDF）`;
    const q = state.query.trim().toLowerCase();
    if (q) {
      const otherHits = Object.values(COLLECTIONS)
        .filter((c) => c.key !== col.key)
        .map((c) => ({ key: c.key, name: c.name, n: c.catalog.filter((it) => matchesQuery(it, q)).length }))
        .filter((h) => h.n > 0);
      if (otherHits.length) {
        const span = document.createElement('span');
        span.className = 'other-hits';
        span.append(' ・ 其他館也找到：');
        otherHits.forEach((h) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'btn-mini';
          b.textContent = `${h.name} ${h.n} 張 →`;
          b.addEventListener('click', () => switchCollection(h.key));
          span.append(b, ' ');
        });
        el.resultsMeta.append(span);
      }
    }

    const scopeLabel =
      state.level === 'ALL'
        ? isTw
          ? ' 63 張特輯'
          : col.key === 'exam40'
          ? '英檢 40 張'
          : '目前篩選'
        : ` ${isTw || col.key === 'exam40' ? col.groups[state.level].name : state.level} `;
    el.btnPrintFiltered.textContent = `列印${scopeLabel.trim()} (${readyInView} 張 PDF)`;
    el.btnPrintFiltered.disabled = readyInView === 0;
    el.btnMockExam.textContent = '🏆 題庫模擬考';
    el.btnMockExam.disabled = false;

    if (items.length === 0) {
      el.catalogGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:#64748b;background:#fff;border-radius:12px;border:1px dashed #cbd5e1;">
          找不到符合條件的心智圖，請調整搜尋關鍵字或篩選條件${q ? '（上方若有「其他館也找到」，可直接點過去）' : ''}。
        </div>
      `;
      return;
    }

    el.catalogGrid.innerHTML = items
      .map((item) => {
        const g = col.groups[item.level];
        const badgeText = isTw ? `圖 ${String(item.index).padStart(2, '0')}` : item.id;
        const st = state.progress[item.id];
        const statusHtml =
          st === 'learned'
            ? '<span class="topic-status ready">✅ 已學會</span>'
            : st === 'review'
            ? '<span class="topic-status review">⭐ 待複習</span>'
            : '<span class="topic-status planned">點擊學習</span>';

        return `
          <article class="topic-card is-ready"
                   data-id="${item.id}"
                   style="--lvl-color:${g.color};--lvl-light:${g.colorLight};">
            <div class="topic-card-top">
              <div class="topic-id">
                <span class="topic-id-pill">${badgeText}</span>
                <span>${item.category}</span>
              </div>
              ${statusHtml}
            </div>
            <h3 class="topic-title">${escapeHtml(item.title)}</h3>
            <p class="topic-sub">${escapeHtml(item.centerLabel)}</p>
            <div class="topic-footer">
              <span>第 ${item.index} / ${col.catalog.length} 張</span>
              <span>開啟心智圖・測驗 →</span>
            </div>
          </article>
        `;
      })
      .join('');

    el.catalogGrid.querySelectorAll('.topic-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        if (!col.data[id]) return;
        state.navIds = items.filter((i) => Boolean(col.data[i.id])).map((i) => i.id);
        openReader(id);
      });
    });
  }

  // 從主題抽取自動考點關鍵字（讓沒有 ==...== 的 CEFR 310 張也享有黃色螢光標記）
  const STOP_WORDS = new Set([
    'the', 'and', 'for', 'with', 'that', 'this', 'from', 'your', 'about', 'words',
    'verbs', 'nouns', 'basic', 'advanced', 'common', 'uses', 'part', 'english',
    'vs', 'simple', 'past', 'present', 'future', 'tense', 'tenses', 'clauses',
    'phrasal', 'confusing', 'questions', 'sentences', 'patterns', 'rules'
  ]);

  function extractAutoKeywords(catalogItem, mapData) {
    const src = `${catalogItem.centerLabel || ''} ${mapData.title || ''}`;
    const matches = src.match(/[A-Za-z][A-Za-z'-]{1,}/g) || [];
    const uniq = [];
    for (const w of matches) {
      const lw = w.toLowerCase();
      if (lw.length < 2 || STOP_WORDS.has(lw)) continue;
      if (!uniq.includes(lw)) uniq.push(lw);
    }
    return uniq.slice(0, 6);
  }

  function renderHighlightedHtml(str, autoKeywords) {
    const raw = String(str ?? '');
    if (!state.highlightEnabled) {
      return escapeHtml(raw.replace(/==(.+?)==/g, '$1'));
    }
    if (raw.includes('==')) {
      return escapeHtml(raw).replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');
    }
    let html = escapeHtml(raw);
    if (autoKeywords && autoKeywords.length) {
      const escapedTerms = autoKeywords
        .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
        .sort((a, b) => b.length - a.length);
      const regex = new RegExp(`\\b(${escapedTerms.join('|')})\\b`, 'gi');
      html = html.replace(regex, '<mark class="hl">$1</mark>');
    }
    return html;
  }

  // =========================================================================
  // 建立單張 A4 心智圖 DOM
  // =========================================================================
  function buildA4SheetElement(catalogItem, mapData, colKey) {
    const col = COLLECTIONS[colKey || state.collection];
    const isTw = col.key === 'tw55';
    const isExam = col.key === 'exam40';
    const g = col.groups[catalogItem.level];
    const branches = mapData.branches || [];
    const half = Math.ceil(branches.length / 2);
    const leftBranches = branches.slice(0, half);
    const rightBranches = branches.slice(half);
    const autoKw = !isTw && !isExam ? extractAutoKeywords(catalogItem, mapData) : [];

    const sheet = document.createElement('section');
    sheet.className = isTw ? 'a4-sheet theme-tw' : isExam ? 'a4-sheet theme-exam' : 'a4-sheet';
    sheet.style.setProperty('--lvl-color', g.color);
    sheet.style.setProperty('--lvl-light', g.colorLight);
    sheet.style.setProperty('--lvl-border', g.colorBorder);

    const renderBranchCard = (b, globalIdx, side) => {
      const bColor = b.color || BRANCH_PALETTE[globalIdx % BRANCH_PALETTE.length];
      const examplesHtml = (b.examples || [])
        .map(
          (ex) => `
          <div class="example-item">
            <div class="example-en">
              <span>${renderHighlightedHtml(ex.en, autoKw)}</span>
              <button type="button" class="btn-speak-inline no-print" data-speak="${escapeHtml(ex.en)}" title="點擊朗讀這句英文" aria-label="朗讀例句">🔊</button>
            </div>
            <div class="example-zh">${renderHighlightedHtml(ex.zh)}</div>
          </div>
        `
        )
        .join('');
      const noteHtml = b.note ? `<div class="branch-note">${renderHighlightedHtml(b.note)}</div>` : '';
      return `
        <div class="branch-card" data-side="${side}" data-color="${bColor}" style="--b-color:${bColor};">
          <div class="branch-header">
            <span class="branch-num">${globalIdx + 1}</span>
            <span>${escapeHtml(b.title)}</span>
          </div>
          <div class="branch-body">
            ${examplesHtml}
            ${noteHtml}
          </div>
        </div>
      `;
    };

    const leftHtml = leftBranches.map((b, i) => renderBranchCard(b, i, 'left')).join('');
    const rightHtml = rightBranches.map((b, i) => renderBranchCard(b, half + i, 'right')).join('');

    let tableHtml = '';
    if (mapData.table && Array.isArray(mapData.table.headers) && Array.isArray(mapData.table.rows)) {
      const ths = mapData.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('');
      const trs = mapData.table.rows
        .map((row) => `<tr>${row.map((cell) => `<td>${renderHighlightedHtml(cell)}</td>`).join('')}</tr>`)
        .join('');
      tableHtml = `
        <div class="sheet-table-wrap">
          ${mapData.table.title ? `<div class="sheet-table-title">📊 ${escapeHtml(mapData.table.title)}</div>` : ''}
          <table class="sheet-table">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }

    const examTipHtml = mapData.examTip
      ? `
        <div class="exam-tip-box">
          <span class="exam-tip-pill">${isExam ? '🏆 評分官加分撇步' : '💡 考試小撇步'}</span>
          <span>${renderHighlightedHtml(mapData.examTip)}</span>
        </div>
      `
      : '';

    const badgeText = isTw ? `圖 ${String(catalogItem.index).padStart(2, '0')}` : isExam ? catalogItem.id : g.code;
    const metaLine =
      isTw || isExam
        ? `${g.name} · ${g.enName} · ${catalogItem.category}`
        : `${catalogItem.category} · ${catalogItem.id} · ${g.name}（${g.approx}）`;
    const brandText = isTw ? '一頁懂英文 · 台灣特輯' : isExam ? 'GEPT × 劍橋實戰館' : '英文不繞路';
    const footerLeft = isTw
      ? `台灣國高中 63 張圖解文法地圖 · ${g.name}（${g.stage}）`
      : isExam
      ? `GEPT × 劍橋英檢實戰館 · ${g.name}（${g.enName}）`
      : `英文不繞路 · CEFR ${g.code}（${g.approx}）`;
    const footerRight = `${catalogItem.id} · 第 ${catalogItem.index} / ${col.catalog.length} 張`;

    sheet.innerHTML = `
      <header class="sheet-header">
        <div class="sheet-header-left">
          <div class="sheet-level-badge">${escapeHtml(badgeText)}</div>
          <div>
            <div class="sheet-meta-line">${escapeHtml(metaLine)}</div>
            <h2 class="sheet-title">${escapeHtml(mapData.title || catalogItem.title)}</h2>
          </div>
        </div>
        <div class="sheet-brand">${brandText}</div>
      </header>

      <div class="sheet-core">
        <span class="core-pill">核心</span>
        <span>${renderHighlightedHtml(mapData.core)}</span>
      </div>

      <div class="mindmap-canvas">
        <svg class="mindmap-svg" aria-hidden="true"></svg>
        <div class="branch-col branch-col-left">${leftHtml}</div>
        <div class="center-col">
          <div class="center-node">${escapeHtml(mapData.center || catalogItem.centerLabel).replace(/\n/g, '<br>')}</div>
        </div>
        <div class="branch-col branch-col-right">${rightHtml}</div>
      </div>

      ${tableHtml}

      <div class="sheet-bottom">
        <div class="mistake-box">
          <span class="box-tag tag-mistake">${isTw || isExam ? '⚠️ 常見錯誤 Common Mistakes' : '錯誤示範'}</span>
          <div class="mistake-row">
            <span>❌</span>
            <span class="mistake-wrong">${escapeHtml(mapData.mistake.wrong)}</span>
          </div>
          <div class="mistake-row">
            <span>✅</span>
            <span class="mistake-right">${renderHighlightedHtml(mapData.mistake.right, autoKw)}</span>
          </div>
          <div class="mistake-why"><strong>為什麼：</strong>${renderHighlightedHtml(mapData.mistake.why)}</div>
        </div>

        <div class="remember-box">
          <span class="box-tag tag-remember">記住</span>
          <div class="remember-text">${renderHighlightedHtml(mapData.remember)}</div>
        </div>
      </div>

      ${examTipHtml}

      <footer class="sheet-footer">
        <span>${escapeHtml(footerLeft)}</span>
        <span>${escapeHtml(footerRight)}</span>
      </footer>
    `;

    return sheet;
  }

  // 繪製 SVG 貝茲曲線
  function drawMindmapConnectors(sheetEl) {
    const canvas = sheetEl.querySelector('.mindmap-canvas');
    const svg = sheetEl.querySelector('.mindmap-svg');
    const centerNode = sheetEl.querySelector('.center-node');
    if (!canvas || !svg || !centerNode) return;

    const canvasRect = canvas.getBoundingClientRect();
    if (canvasRect.width === 0 || canvasRect.height === 0) return;

    const cRect = centerNode.getBoundingClientRect();
    const cxLeft = cRect.left - canvasRect.left;
    const cxRight = cRect.right - canvasRect.left;
    const cyMid = cRect.top - canvasRect.top + cRect.height / 2;

    svg.setAttribute('viewBox', `0 0 ${canvasRect.width} ${canvasRect.height}`);
    const cards = canvas.querySelectorAll('.branch-card');

    let paths = '';
    cards.forEach((card) => {
      const side = card.dataset.side;
      const color = card.dataset.color || '#64748b';
      const r = card.getBoundingClientRect();

      const startX = side === 'left' ? cxLeft : cxRight;
      const startY = cyMid;
      const endX = side === 'left' ? r.right - canvasRect.left : r.left - canvasRect.left;
      const endY = r.top - canvasRect.top + r.height / 2;
      const dx = Math.abs(endX - startX) * 0.55;
      const cp1x = side === 'left' ? startX - dx : startX + dx;
      const cp2x = side === 'left' ? endX + dx : endX - dx;

      paths += `
        <path d="M ${startX} ${startY} C ${cp1x} ${startY}, ${cp2x} ${endY}, ${endX} ${endY}"
              fill="none" stroke="${color}" stroke-width="2.2" stroke-opacity="0.72" />
        <circle cx="${endX}" cy="${endY}" r="3.5" fill="${color}" />
      `;
    });

    svg.innerHTML = paths;
  }

  // =========================================================================
  // 隨堂小測驗 ＋ 文法考點挖空克漏字 ＋ 10 題隨機模擬考引擎
  // =========================================================================
  const GRAMMAR_DISTRACTORS = [
    'since', 'for', 'during', 'while', 'although', 'unless', 'despite', 'because',
    'must', 'should', 'would', 'might', 'have to', 'used to', 'which', 'who',
    'where', 'when', 'whose', 'that', 'what', 'however', 'therefore', 'moreover',
    'in', 'on', 'at', 'by', 'until', 'with', 'from', 'to', 'has', 'had', 'was', 'were'
  ];

  function stripMarks(s) {
    return String(s || '').replace(/==(.+?)==/g, '$1').trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function shuffleQuestionOptions(q) {
    const tagged = q.options.map((text, idx) => ({ text, ok: idx === q.answer }));
    const mixed = shuffle(tagged);
    return {
      ...q,
      options: mixed.map((m) => m.text),
      answer: mixed.findIndex((m) => m.ok)
    };
  }

  // 從例句生成多題不重複的「文法考點挖空克漏字」
  function makeClozeQuestions(mapData, catalogItem, maxCount) {
    const candidates = [];
    const poolTokens = new Set();
    const autoKw = extractAutoKeywords(catalogItem || {}, mapData);
    autoKw.forEach((k) => poolTokens.add(k));

    (mapData.branches || []).forEach((b) => {
      (b.examples || []).forEach((ex) => {
        const rawEn = String(ex.en || '');
        const cleanZh = stripMarks(ex.zh);
        const markMatch = rawEn.match(/==([^=]{2,26})==/);
        if (markMatch) {
          const ans = markMatch[1].trim();
          poolTokens.add(ans);
          const blanked = rawEn
            .replace(/==([^=]{2,26})==/, '______')
            .replace(/==(.+?)==/g, '$1');
          candidates.push({ blanked, ans, zh: cleanZh, branchTitle: b.title });
        } else if (autoKw.length) {
          const cleanEn = stripMarks(rawEn);
          for (const kw of autoKw) {
            const re = new RegExp(`\\b(${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i');
            const m = cleanEn.match(re);
            if (m) {
              const ans = m[1];
              poolTokens.add(ans);
              const blanked = cleanEn.replace(re, '______');
              candidates.push({ blanked, ans, zh: cleanZh, branchTitle: b.title });
              break;
            }
          }
        }
      });
    });

    if (!candidates.length) return [];
    const pickedList = shuffle(candidates).slice(0, maxCount || 2);
    const out = [];

    for (const picked of pickedList) {
      const ansLower = picked.ans.toLowerCase();
      const localPool = Array.from(poolTokens).filter(
        (t) => t.toLowerCase() !== ansLower && t.length <= 28
      );
      const fallbackPool = GRAMMAR_DISTRACTORS.filter(
        (t) => t.toLowerCase() !== ansLower && !localPool.some((l) => l.toLowerCase() === t.toLowerCase())
      );
      let distractors = null;
      if (window.EXAM_GENERATOR && window.EXAM_GENERATOR.makeClozeDistractors) {
        // 與題庫模擬考同一套規則：用答案本身的其他詞形與同類字當錯誤選項
        distractors = window.EXAM_GENERATOR.makeClozeDistractors(picked.ans, picked.blanked, poolTokens);
      }
      if (!distractors) distractors = [...shuffle(localPool), ...shuffle(fallbackPool)].slice(0, 3);
      if (distractors.length < 3) continue;

      const opts = shuffle([
        { text: picked.ans, ok: true },
        ...distractors.map((d) => ({ text: d, ok: false }))
      ]);

      out.push({
        q: `【考點克漏字】請選出最適合填入空格的字詞：「${picked.blanked}」（中文：${picked.zh}）`,
        options: opts.map((o) => o.text),
        answer: opts.findIndex((o) => o.ok),
        explain: `正確答案為「${picked.ans}」。完整句：${picked.blanked.replace('______', picked.ans)}（對應重點：【${picked.branchTitle}】）。`
      });
    }

    return out;
  }

  function buildQuestionsForMap(mapData, catalogItem, forceDynamic) {
    const TARGET_COUNT = 5;
    const questions = [];

    // 若有手寫精選仿真題且非強制動態模式，先放入並隨機打亂選項，再以動態題補足至 5 題
    if (!forceDynamic && Array.isArray(mapData.quiz) && mapData.quiz.length) {
      shuffle(mapData.quiz)
        .slice(0, TARGET_COUNT)
        .map(shuffleQuestionOptions)
        .forEach((q) => questions.push(q));
    }

    const allExamples = [];
    (mapData.branches || []).forEach((b) => {
      (b.examples || []).forEach((ex) => {
        allExamples.push({ en: stripMarks(ex.en), zh: stripMarks(ex.zh), branchTitle: b.title });
      });
    });

    // 考點挖空克漏字（最多補 2 題）
    const clozeNeed = Math.min(2, TARGET_COUNT - questions.length);
    if (clozeNeed > 0) {
      makeClozeQuestions(mapData, catalogItem, clozeNeed).forEach((q) => questions.push(q));
    }

    // 常見錯誤排雷題（若尚未滿 5 題）
    if (questions.length < TARGET_COUNT && mapData.mistake && mapData.mistake.wrong && mapData.mistake.right) {
      const firstAlt = (t) => String(t).replace(/([.!?])\s*\/.*$/, '$1').replace(/(\S+) \/ \S+/g, '$1').trim();
      const correctStr = firstAlt(stripMarks(mapData.mistake.right));
      const wrongStr = firstAlt(stripMarks(mapData.mistake.wrong));
      // 其他選項都是這張圖的正確例句，所以問「哪一句有錯」，答案只有一個
      const plain = (t) => /[A-Za-z]/.test(t) && !/[→=]|\s\/\s|\.\.\./.test(t) && t.trim().split(/\s+/).length >= 3;
      const distractors = shuffle(
        allExamples
          .map((e) => e.en)
          .filter((e) => e !== correctStr && e !== wrongStr && plain(e))
      ).slice(0, 2);
      const opts = shuffle([
        { text: wrongStr, ok: true },
        { text: correctStr, ok: false },
        ...distractors.map((d) => ({ text: d, ok: false }))
      ]);
      questions.push({
        q: `【常見錯誤排雷】針對「${mapData.title}」，下列哪一句是常見錯誤或不夠道地的說法？`,
        options: opts.map((o) => o.text),
        answer: opts.findIndex((o) => o.ok),
        explain: `「${wrongStr}」是常見錯誤或不夠道地的說法，建議改為「${correctStr}」。${stripMarks(mapData.mistake.why)}`
      });
    }

    // 補滿至 5 題：交替出「考點歸類」與「語意配對」
    const picked = shuffle(allExamples);
    for (const target of picked) {
      if (questions.length >= TARGET_COUNT) break;
      const otherBranches = shuffle(
        (mapData.branches || []).map((b) => b.title).filter((t) => t !== target.branchTitle)
      ).slice(0, 3);

      if (questions.length % 2 === 0 && otherBranches.length >= 2) {
        const opts = shuffle([
          { text: target.branchTitle, ok: true },
          ...otherBranches.map((t) => ({ text: t, ok: false }))
        ]);
        questions.push({
          q: `【考點歸類】例句「${target.en}」主要示範本張心智圖的哪一個重點？`,
          options: opts.map((o) => o.text),
          answer: opts.findIndex((o) => o.ok),
          explain: `此句翻譯為「${target.zh}」，對應重點為【${target.branchTitle}】。`
        });
      } else {
        const wrongEns = shuffle(
          allExamples.map((e) => e.en).filter((e) => e !== target.en)
        ).slice(0, 3);
        if (wrongEns.length < 2) continue;
        const opts = shuffle([
          { text: target.en, ok: true },
          ...wrongEns.map((e) => ({ text: e, ok: false }))
        ]);
        questions.push({
          q: `【語意配對】哪一句英文最符合中文「${target.zh}」的用法？`,
          options: opts.map((o) => o.text),
          answer: opts.findIndex((o) => o.ok),
          explain: `正確對應為「${target.en}」（屬於【${target.branchTitle}】）。`
        });
      }
    }

    return questions.slice(0, TARGET_COUNT);
  }

  function renderInteractiveQuizInto(containerEl, questions, options) {
    const opts = options || {};
    const pageSize = opts.pageSize || 20;
    const totalPages = Math.max(1, Math.ceil(questions.length / pageSize));
    let currentPage = 1;
    const userAnswers = new Array(questions.length).fill(null);

    function calcStats() {
      let answered = 0;
      let correctCount = 0;
      userAnswers.forEach((ans, idx) => {
        if (ans !== null) {
          answered++;
          if (ans === questions[idx].answer) correctCount++;
        }
      });
      return { answered, correctCount };
    }

    function renderPage() {
      const start = (currentPage - 1) * pageSize;
      const end = Math.min(questions.length, start + pageSize);
      const { answered, correctCount } = calcStats();
      const pct = answered ? Math.round((correctCount / questions.length) * 100) : 0;
      const scoreText =
        answered === questions.length
          ? `本輪完成：${pct} 分（對 ${correctCount} / ${questions.length} 題）${correctCount === questions.length ? ' 🎉' : ''}`
          : `作答進度：${answered} / ${questions.length}（目前對 ${correctCount} 題）`;

      const paginationHtml =
        totalPages > 1
          ? `
            <div class="exam-pagination">
              ${Array.from({ length: totalPages }, (_, pi) => {
                const p = pi + 1;
                const pStart = pi * pageSize + 1;
                const pEnd = Math.min(questions.length, p * pageSize);
                return `<button type="button" class="page-btn ${p === currentPage ? 'active' : ''}" data-page="${p}">第 ${p} 頁 (${pStart}-${pEnd})</button>`;
              }).join('')}
            </div>
          `
          : '';

      const sliceHtml = [];
      for (let qi = start; qi < end; qi++) {
        const q = questions[qi];
        const chosen = userAnswers[qi];
        const isAnswered = chosen !== null;
        const isCorrect = chosen === q.answer;
        const actionBtns = [];
        if (q.sourceId) {
          actionBtns.push(
            reviewButtonHtml(q.sourceId)
          );
          if (opts.allowJump) {
            actionBtns.push(
              `<button type="button" class="btn-mini" data-jump-col="${q.sourceCol}" data-jump-id="${q.sourceId}">📖 查看原心智圖</button>`
            );
          }
        }

        sliceHtml.push(`
          <div class="quiz-item" data-qi="${qi}">
            ${
              q.sourceLabel
                ? `<div class="quiz-source-bar"><span>出題來源：${escapeHtml(q.sourceLabel)}</span>${q.track ? `<span>${escapeHtml(q.track)}</span>` : ''}</div>`
                : ''
            }
            <div class="quiz-q">${qi + 1}. ${escapeHtml(q.q).replace(/______/g, '<span class="quiz-blank">______</span>')}</div>
            <div class="quiz-options">
              ${q.options
                .map((opt, oi) => {
                  let cls = 'quiz-opt';
                  if (isAnswered) {
                    if (oi === q.answer) cls += ' correct';
                    else if (oi === chosen) cls += ' wrong';
                  }
                  return `
                    <button type="button" class="${cls}" data-qi="${qi}" data-oi="${oi}" ${isAnswered ? 'disabled' : ''}>
                      ${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}
                    </button>
                  `;
                })
                .join('')}
            </div>
            <div class="quiz-explain ${isAnswered ? '' : 'hidden'}" data-exp="${qi}">
              ${
                isAnswered
                  ? `<div><strong>${isCorrect ? '✅ 答對了！' : '❌ 答錯囉！'}</strong> ${escapeHtml(q.explain)}</div>${
                      actionBtns.length ? `<div class="quiz-exp-actions">${actionBtns.join('')}</div>` : ''
                    }`
                  : ''
              }
            </div>
          </div>
        `);
      }

      containerEl.innerHTML = `
        <div class="quiz-header">
          <h3>${escapeHtml(opts.heading || `📝 隨堂小測驗（共 ${questions.length} 題 · 即時批改附詳解）`)}</h3>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="quiz-score" data-role="score">${scoreText}</span>
            ${opts.onRetry ? '<button type="button" class="btn btn-secondary" data-role="retry">🔄 換題再測</button>' : ''}
          </div>
        </div>
        ${paginationHtml}
        <div>${sliceHtml.join('')}</div>
        ${paginationHtml}
      `;

      // 綁定分頁按鈕
      containerEl.querySelectorAll('.page-btn').forEach((pb) => {
        pb.addEventListener('click', () => {
          currentPage = Number(pb.dataset.page);
          renderPage();
          containerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      // 綁定作答按鈕
      containerEl.querySelectorAll('.quiz-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.dataset.qi);
          const oi = Number(btn.dataset.oi);
          if (userAnswers[qi] !== null) return;
          userAnswers[qi] = oi;

          const q = questions[qi];
          const parent = containerEl.querySelector(`.quiz-item[data-qi="${qi}"]`);
          parent.querySelectorAll('.quiz-opt').forEach((b, idx) => {
            b.disabled = true;
            if (idx === q.answer) b.classList.add('correct');
            else if (idx === oi) b.classList.add('wrong');
          });

          const { answered: aNow, correctCount: cNow } = calcStats();
          const scoreEl = containerEl.querySelector('[data-role="score"]');
          if (scoreEl) {
            const pNow = Math.round((cNow / questions.length) * 100);
            scoreEl.textContent =
              aNow === questions.length
                ? `本輪完成：${pNow} 分（對 ${cNow} / ${questions.length} 題）${cNow === questions.length ? ' 🎉' : ''}`
                : `作答進度：${aNow} / ${questions.length}（目前對 ${cNow} 題）`;
          }

          let wrongNote = '';
          if (oi !== q.answer) {
            recordWrongQuestion(q);
            wrongNote = '（已自動收錄至 🔥 錯題本）';
          } else if (opts.isWrongBookMode && q.key) {
            if (removeWrongQuestion(q.key)) {
              wrongNote = '（🎉 已自動移出錯題本！）';
            }
          }

          const expEl = containerEl.querySelector(`[data-exp="${qi}"]`);
          if (expEl) {
            const actionBtns = [];
            if (q.sourceId) {
              actionBtns.push(
                reviewButtonHtml(q.sourceId)
              );
              if (opts.allowJump) {
                actionBtns.push(
                  `<button type="button" class="btn-mini" data-jump-col="${q.sourceCol}" data-jump-id="${q.sourceId}">📖 查看原心智圖</button>`
                );
              }
            }
            expEl.innerHTML = `
              <div><strong>${oi === q.answer ? '✅ 答對了！' : '❌ 答錯囉！'}${wrongNote}</strong> ${escapeHtml(q.explain)}</div>
              ${actionBtns.length ? `<div class="quiz-exp-actions">${actionBtns.join('')}</div>` : ''}
            `;
            expEl.classList.remove('hidden');
            bindExplainActions(expEl);
          }
        });
      });

      containerEl.querySelectorAll('.quiz-explain:not(.hidden)').forEach(bindExplainActions);

      const retryBtn = containerEl.querySelector('[data-role="retry"]');
      if (retryBtn && opts.onRetry) {
        retryBtn.addEventListener('click', opts.onRetry);
      }
    }

    // 「加入待複習」按鈕：已學會的圖不會被悄悄改掉，按鈕會寫清楚是「改回待複習」
    function reviewButtonHtml(id) {
      const st = state.progress[id];
      if (st === 'review') {
        return `<button type="button" class="btn-mini" data-review-id="${id}" disabled>⭐ 已在待複習</button>`;
      }
      const label = st === 'learned' ? '⭐ 改回待複習（目前標記已學會）' : '⭐ 加入待複習';
      return `<button type="button" class="btn-mini" data-review-id="${id}">${label}</button>`;
    }

    function bindExplainActions(expEl) {
      expEl.querySelectorAll('[data-review-id]').forEach((rb) => {
        rb.addEventListener('click', () => {
          state.progress[rb.dataset.reviewId] = 'review';
          saveProgress(state.progress);
          updateProgress();
          syncReaderStudyButtons();
          rb.textContent = '⭐ 已加入待複習';
          rb.disabled = true;
        });
      });
      expEl.querySelectorAll('[data-jump-id]').forEach((jb) => {
        jb.addEventListener('click', () => {
          el.mockExamView.classList.add('hidden');
          if (jb.dataset.jumpCol && jb.dataset.jumpCol !== state.collection) {
            switchCollection(jb.dataset.jumpCol, true);
          }
          openReader(jb.dataset.jumpId);
        });
      });
    }

    renderPage();
  }

  function renderQuizPanel(mapData, catalogItem, forceDynamic) {
    const col = getActiveCollection();
    const questions = buildQuestionsForMap(mapData, catalogItem, forceDynamic).map((q) => ({
      ...q,
      sourceId: catalogItem ? catalogItem.id : null,
      sourceCol: col.key,
      sourceLabel: catalogItem ? `${catalogItem.id} · ${catalogItem.title}` : ''
    }));
    renderInteractiveQuizInto(el.quizPanel, questions, {
      heading: `📝 隨堂小測驗（共 ${questions.length} 題 · 即時批改附詳解）`,
      onRetry: () => renderQuizPanel(mapData, catalogItem, true)
    });
  }

  // 渲染官方免費考古題與英聽下載專區（會考・學測・英聽・GEPT・劍橋）
  function renderOfficialResources() {
    const list = (window.EXAM_GENERATOR && window.EXAM_GENERATOR.OFFICIAL_RESOURCES) || [];
    if (!el.officialResourcesPanel || !list.length) return;
    el.officialResourcesPanel.innerHTML = `
      <h3 style="font-size:15px;font-weight:800;color:#0f172a;">📚 官方免費考古題與英聽下載專區（會考・學測・英聽・GEPT・劍橋）</h3>
      <p style="font-size:12.5px;color:#64748b;margin-top:3px;">以下連結全部連到各考試主辦單位的官方網站，原卷 PDF、聽力音檔與參考答案都可免費下載。建議流程：<strong>寫一份官方原卷 → 對答案 → 回本站找對應心智圖複習 → 用題庫模擬考補強</strong>。</p>
      <div class="official-grid">
        ${list
          .map(
            (r) => `
          <div class="official-card" style="--off-color:${escapeHtml(r.color)};">
            <div class="official-card-top">
              <span class="official-name">${escapeHtml(r.name)}</span>
              <span class="official-badge">${escapeHtml(r.badge)}</span>
            </div>
            <div class="official-desc">${escapeHtml(r.desc)}</div>
            <div class="official-tip">💡 ${escapeHtml(r.tip)}</div>
            <a class="official-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.urlLabel || '前往官方免費下載頁 →')}</a>
            ${
              Array.isArray(r.links) && r.links.length
                ? `<div class="official-sublinks">${r.links
                    .map(
                      (lk) =>
                        `<a class="official-sublink" href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lk.label)}</a>`
                    )
                    .join('')}</div>`
                : ''
            }
          </div>
        `
          )
          .join('')}
      </div>
      <p class="official-footnote">※ 各官網偶爾會改版調整網址；若連結失效，可從該考試官網首頁的「歷屆試題」「練習題」或「Preparation」選單進入。試題著作權屬各主辦單位，僅供個人練習使用。</p>
    `;
  }

  function updateSeenMetaText(resetNotice) {
    if (!el.examSeenMeta || !window.EXAM_GENERATOR) return;
    const track = el.examTrackSelect ? el.examTrackSelect.value : 'all';
    if (track === 'filtered') {
      el.examSeenMeta.textContent = '從目前目錄篩選出的心智圖隨堂題中抽題（每張圖抽 1 題）';
      return;
    }
    const seen = window.EXAM_GENERATOR.getSeenCount(track);
    const total = window.EXAM_GENERATOR.getPoolSize ? window.EXAM_GENERATOR.getPoolSize(track) : 0;
    el.examSeenMeta.textContent = resetNotice
      ? `🎉 這個題庫的 ${total} 題都出過一輪了，已從頭開始新一輪（本輪已出 ${seen} 題）`
      : `這個題庫共 ${total} 題，已出過 ${seen} 題；會先出還沒出過的題目，全部出完一輪才重新開始`;
  }

  // 開啟獨立的「📚 官方免費考古題與英聽下載專區」
  function openOfficialDownloads() {
    stopSpeaking();
    state.activeMapId = null;
    renderOfficialResources();
    el.catalogView.classList.add('hidden');
    el.readerView.classList.add('hidden');
    el.mockExamView.classList.add('hidden');
    el.officialView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 啟動「🔥 錯題本重測」模式
  function openWrongBookExam() {
    stopSpeaking();
    state.activeMapId = null;
    if (!state.wrongBook.length) return;
    const picked = shuffle(state.wrongBook).slice(0, 20).map((q) => shuffleQuestionOptions(q));

    el.examConfigBar.classList.add('hidden');
    el.mockExamTitle.textContent = `🔥 專屬錯題本重測（目前累積 ${state.wrongBook.length} 題 · 答對自動移出）`;
    el.btnNewMockExam.textContent = '🗑️ 清空錯題本';
    el.btnNewMockExam.dataset.mode = 'clear-wrong';

    el.catalogView.classList.add('hidden');
    el.readerView.classList.add('hidden');
    el.officialView.classList.add('hidden');
    el.mockExamView.classList.remove('hidden');

    renderInteractiveQuizInto(el.mockExamPanel, picked, {
      heading: `🔥 錯題弱點重測（本次抽 ${picked.length} 題 · 答對即自動消滅錯題）`,
      allowJump: true,
      isWrongBookMode: true,
      pageSize: 20,
      onRetry: () => {
        if (state.wrongBook.length) openWrongBookExam();
        else backToCatalog();
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 啟動「🏆 題庫模擬考中心」（支援 10 / 20 / 50 / 200 題，同卷不重複、優先出沒出過的題）
  function openMockExam() {
    stopSpeaking();
    state.activeMapId = null;
    el.examConfigBar.classList.remove('hidden');

    const track = el.examTrackSelect ? el.examTrackSelect.value : 'all';
    const count = el.examCountSelect ? parseInt(el.examCountSelect.value, 10) || 20 : 20;

    let examQuestions = [];
    let resetNotice = false;
    let headingLabel = '';

    if (track === 'filtered') {
      const col = getActiveCollection();
      const pool = getFilteredCatalog().filter((i) => Boolean(col.data[i.id]));
      const pickedItems = shuffle(pool).slice(0, Math.min(count, pool.length));
      examQuestions = pickedItems.map((item) => {
        const mapData = col.data[item.id];
        const qs = buildQuestionsForMap(mapData, item, false);
        const chosen = qs[Math.floor(Math.random() * qs.length)];
        return {
          ...chosen,
          sourceId: item.id,
          sourceCol: col.key,
          sourceLabel: `${item.id} · ${item.title}`
        };
      });
      headingLabel = `${col.name}篩選模擬考（共 ${examQuestions.length} 題）`;
    } else if (window.EXAM_GENERATOR) {
      const res = window.EXAM_GENERATOR.generateFreshExam(track, count);
      examQuestions = res.questions;
      resetNotice = res.resetNotice;
      const trackNames = {
        all: '四大考試綜合題庫',
        cap: '國中教育會考題庫',
        gsat: '高中學測題庫',
        gept: 'GEPT 全民英檢題庫',
        cambridge: '劍橋英檢題庫'
      };
      headingLabel = `${trackNames[track] || '綜合模擬考'}（本卷 ${examQuestions.length} 題，題目不重複）`;
    }

    el.mockExamTitle.textContent = `🏆 ${headingLabel}`;
    el.btnNewMockExam.textContent = `🚀 再出一份新考卷 (${count} 題)`;
    el.btnNewMockExam.dataset.mode = 'mock';

    el.catalogView.classList.add('hidden');
    el.readerView.classList.add('hidden');
    el.officialView.classList.add('hidden');
    el.mockExamView.classList.remove('hidden');

    updateSeenMetaText(resetNotice);
    renderInteractiveQuizInto(el.mockExamPanel, examQuestions, {
      heading: `🏆 ${headingLabel}`,
      allowJump: true,
      pageSize: 20,
      onRetry: openMockExam
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================================
  // 跨館相關主題延伸閱讀推薦（Knowledge Graph）
  // =========================================================================
  function tokenizeForMatch(text) {
    const s = String(text || '').toLowerCase();
    const enTokens = s.match(/[a-z]{3,}/g) || [];
    const zhTokens = (s.match(/[\u4e00-\u9fff]{2,}/g) || []).flatMap((chunk) => {
      const out = [];
      for (let i = 0; i < chunk.length - 1; i++) out.push(chunk.slice(i, i + 2));
      return out;
    });
    return new Set([...enTokens, ...zhTokens]);
  }

  function renderRelatedPanel(currentItem, currentColKey) {
    const curTokens = tokenizeForMatch(`${currentItem.title} ${currentItem.centerLabel}`);
    const candidates = [];

    Object.values(COLLECTIONS).forEach((col) => {
      col.catalog.forEach((item) => {
        if (col.key === currentColKey && item.id === currentItem.id) return;
        const tks = tokenizeForMatch(`${item.title} ${item.centerLabel}`);
        let score = 0;
        tks.forEach((t) => {
          if (curTokens.has(t)) score += t.length >= 4 ? 3 : 2;
        });
        // 稍微加權跨館連結，讓使用者能發現台灣特輯與 GEPT/劍橋對應卡片
        if (score > 0 && col.key !== currentColKey) score += 1.5;
        if (score > 0) {
          candidates.push({ item, col, score });
        }
      });
    });

    candidates.sort((a, b) => b.score - a.score);
    const top4 = candidates.slice(0, 4);

    if (!top4.length) {
      el.relatedPanel.classList.add('hidden');
      return;
    }

    el.relatedPanel.classList.remove('hidden');
    el.relatedPanel.innerHTML = `
      <h3>🔗 相關主題延伸閱讀（點擊可跨館跳轉）</h3>
      <div class="related-grid">
        ${top4
          .map(({ item, col }) => {
            const g = col.groups[item.level];
            return `
              <button type="button" class="related-card" data-col="${col.key}" data-id="${item.id}" style="--rel-color:${g.color};">
                <div class="related-badge">${col.shortName} · ${item.id}</div>
                <div class="related-title">${escapeHtml(item.title)}</div>
              </button>
            `;
          })
          .join('')}
      </div>
    `;

    el.relatedPanel.querySelectorAll('.related-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetCol = btn.dataset.col;
        const targetId = btn.dataset.id;
        if (targetCol !== state.collection) {
          switchCollection(targetCol, true);
        }
        openReader(targetId);
      });
    });
  }

  // =========================================================================
  // 英文語音朗讀（Web Speech API）
  // =========================================================================
  let isSpeakingAll = false;

  function cleanTextForSpeech(text) {
    return String(text || '')
      .replace(/==(.+?)==/g, '$1')
      .replace(/^Instead of:\s*/i, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pickVoice(lang) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase());
    if (exact) return exact;
    const prefix = lang.slice(0, 2).toLowerCase();
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function clearSpeakingHighlight() {
    document.querySelectorAll('.btn-speak-inline.speaking').forEach((b) => b.classList.remove('speaking'));
  }

  function stopSpeaking() {
    isSpeakingAll = false;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearSpeakingHighlight();
    if (el.btnSpeakAll) {
      el.btnSpeakAll.textContent = '🔊 朗讀本頁';
    }
  }

  function speakText(text, btnEl, onEndCallback) {
    if (!('speechSynthesis' in window)) {
      alert('目前瀏覽器不支援語音朗讀功能（Web Speech API），建議使用 Chrome 或 Edge 開啟。');
      return;
    }
    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) {
      if (onEndCallback) onEndCallback();
      return;
    }
    const lang = el.ttsAccent ? el.ttsAccent.value : 'en-US';
    const rate = el.ttsRate ? parseFloat(el.ttsRate.value) || 0.95 : 0.95;

    const utter = new SpeechSynthesisUtterance(cleaned);
    utter.lang = lang;
    utter.rate = rate;
    const voice = pickVoice(lang);
    if (voice) utter.voice = voice;

    utter.onstart = () => {
      clearSpeakingHighlight();
      if (btnEl) btnEl.classList.add('speaking');
    };
    utter.onend = () => {
      if (btnEl) btnEl.classList.remove('speaking');
      if (onEndCallback) onEndCallback();
    };
    utter.onerror = () => {
      if (btnEl) btnEl.classList.remove('speaking');
      if (onEndCallback) onEndCallback();
    };

    window.speechSynthesis.speak(utter);
  }

  function toggleSpeakAllInSheet() {
    if (isSpeakingAll) {
      stopSpeaking();
      return;
    }
    const btns = Array.from(el.singleSheetStage.querySelectorAll('.btn-speak-inline'));
    if (!btns.length) return;

    stopSpeaking();
    isSpeakingAll = true;
    el.btnSpeakAll.textContent = '⏹ 停止朗讀';

    let i = 0;
    const next = () => {
      if (!isSpeakingAll || i >= btns.length) {
        stopSpeaking();
        return;
      }
      const btn = btns[i++];
      speakText(btn.dataset.speak, btn, next);
    };
    next();
  }

  // 開啟單張閱讀器
  function openReader(mapId) {
    stopSpeaking();
    const col = getActiveCollection();
    const allReady = getReadyCatalogItems(col);
    if (!allReady.some((i) => i.id === mapId)) return;
    // 上一張／下一張跟著「從目錄點進來時看到的清單」走；不在清單裡（例如從相關圖、網址跳進來）就用整館
    if (!state.navIds || !state.navIds.includes(mapId)) {
      const shown = getFilteredCatalog()
        .filter((i) => Boolean(col.data[i.id]))
        .map((i) => i.id);
      state.navIds = shown.includes(mapId) ? shown : allReady.map((i) => i.id);
    }
    const isSubset = state.navIds.length < allReady.length;
    const readyItems = state.navIds.map((id) => allReady.find((i) => i.id === id)).filter(Boolean);
    const idx = readyItems.findIndex((i) => i.id === mapId);

    state.activeMapId = mapId;
    if (window.location.hash !== `#${mapId}`) {
      try {
        history.replaceState(null, '', `#${mapId}`);
      } catch (e) {
        // ignore file:// history restrictions
      }
    }
    el.catalogView.classList.add('hidden');
    el.mockExamView.classList.add('hidden');
    el.officialView.classList.add('hidden');
    el.readerView.classList.remove('hidden');

    const item = readyItems[idx];
    const mapData = col.data[item.id];
    el.readerCounter.textContent = isSubset
      ? `${item.id}（目前篩選第 ${idx + 1} / ${readyItems.length} 張）`
      : `${item.id}（本館第 ${idx + 1} / ${readyItems.length} 張）`;
    el.btnPrevMap.disabled = idx === 0;
    el.btnNextMap.disabled = idx === readyItems.length - 1;

    syncReaderStudyButtons();

    el.singleSheetStage.innerHTML = '';
    const sheet = buildA4SheetElement(item, mapData, col.key);
    el.singleSheetStage.appendChild(sheet);
    applyMaskModeToActiveSheet();

    sheet.querySelectorAll('.btn-speak-inline').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopSpeaking();
        speakText(btn.dataset.speak, btn);
      });
    });

    // 遮罩模式下點擊單句揭曉／重新遮住（手機超好用）
    sheet.querySelectorAll('.example-item').forEach((exItem) => {
      exItem.addEventListener('click', () => {
        if (state.maskMode !== 'off') {
          exItem.classList.toggle('revealed');
        }
      });
    });

    // 重置並準備隨堂測驗（預設收合，點按鈕展開）
    el.quizPanel.classList.add('hidden');
    el.btnToggleQuiz.textContent = '📝 隨堂小測驗';
    renderQuizPanel(mapData, item, false);

    // 渲染跨館相關主題
    renderRelatedPanel(item, col.key);

    requestAnimationFrame(() => drawMindmapConnectors(sheet));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToCatalog() {
    stopSpeaking();
    state.activeMapId = null;
    state.navIds = null;
    if (window.location.hash) {
      try {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (e) {
        // ignore
      }
    }
    el.readerView.classList.add('hidden');
    el.mockExamView.classList.add('hidden');
    el.officialView.classList.add('hidden');
    el.catalogView.classList.remove('hidden');
    renderLevelTabs();
    renderLevelBanner();
    renderCategoryFilters();
    renderCatalogGrid();
  }

  // 解析網址錨點（如 #TW-09）直接開啟對應心智圖
  function openByHash() {
    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, '')).trim();
    if (!hashId) return false;
    for (const col of Object.values(COLLECTIONS)) {
      if (col.data[hashId]) {
        if (col.key !== state.collection) {
          switchCollection(col.key, true);
        }
        openReader(hashId);
        return true;
      }
    }
    return false;
  }

  // 批次列印 A4 PDF
  function printSheets(items, colKey) {
    if (!items.length) return;
    const col = COLLECTIONS[colKey || state.collection];
    el.printContainer.innerHTML = '';
    const sheets = items.map((item) => {
      const sheet = buildA4SheetElement(item, col.data[item.id], col.key);
      el.printContainer.appendChild(sheet);
      return sheet;
    });

    el.printContainer.style.display = 'block';
    el.printContainer.style.position = 'fixed';
    el.printContainer.style.left = '-9999px';
    el.printContainer.style.top = '0';

    requestAnimationFrame(() => {
      sheets.forEach((s) => drawMindmapConnectors(s));
      el.printContainer.style.display = '';
      el.printContainer.style.position = '';
      el.printContainer.style.left = '';
      el.printContainer.style.top = '';
      window.print();
    });
  }

  // 學習進度總覽儀表板 Modal
  function openProgressDashboard() {
    const allCols = Object.values(COLLECTIONS);
    const totalAll = allCols.reduce((s, c) => s + c.catalog.length, 0);
    const learnedAll = Object.values(state.progress).filter((v) => v === 'learned').length;
    const reviewAll = Object.values(state.progress).filter((v) => v === 'review').length;
    const wrongAll = state.wrongBook.length;
    const seenAll = window.EXAM_GENERATOR ? window.EXAM_GENERATOR.getSeenCount() : 0;
    const overallPct = totalAll ? Math.round((learnedAll / totalAll) * 100) : 0;

    const renderGroupBars = (col) =>
      Object.values(col.groups)
        .map((g) => {
          const items = col.catalog.filter((c) => c.level === g.code);
          const done = items.filter((c) => state.progress[c.id] === 'learned').length;
          const pct = items.length ? Math.round((done / items.length) * 100) : 0;
          const label = col.key === 'cefr' ? `${g.code} ${g.name}` : g.name;
          return `
            <div class="dash-bar-row">
              <div class="dash-bar-meta">
                <span>${escapeHtml(label)}</span>
                <span>${done} / ${items.length} 張 (${pct}%)</span>
              </div>
              <div class="dash-bar-track">
                <div class="dash-bar-fill" style="width:${pct}%;background:${g.color};"></div>
              </div>
            </div>
          `;
        })
        .join('');

    el.modalTitle.textContent = '📊 個人學習進度儀表板';
    el.modalBody.innerHTML = `
      <div class="dash-kpi-grid">
        <div class="dash-kpi">
          <div class="dash-kpi-label">✅ 全站總完成度</div>
          <div class="dash-kpi-val" style="color:#15803d;">${learnedAll} / ${totalAll} <span style="font-size:13px;">(${overallPct}%)</span></div>
        </div>
        <div class="dash-kpi">
          <div class="dash-kpi-label">⭐ 待複習心智圖</div>
          <div class="dash-kpi-val" style="color:#b45309;">${reviewAll} 張</div>
        </div>
        <div class="dash-kpi">
          <div class="dash-kpi-label">🔥 錯題本累積</div>
          <div class="dash-kpi-val" style="color:#b91c1c;">${wrongAll} 題</div>
        </div>
        <div class="dash-kpi">
          <div class="dash-kpi-label">🏆 題庫已出過的題目</div>
          <div class="dash-kpi-val" style="color:#4338ca;">${seenAll} 題</div>
        </div>
      </div>

      <div class="dash-section-title">📚 CEFR 分級館（A1–C2 · 310 張）</div>
      <div class="dash-bar-list">${renderGroupBars(COLLECTIONS.cefr)}</div>

      <div class="dash-section-title">🎯 台灣國高中特輯（9 大模組 · 63 張）</div>
      <div class="dash-bar-list">${renderGroupBars(COLLECTIONS.tw55)}</div>

      <div class="dash-section-title">🏆 GEPT × 劍橋英檢館（5 大模組 · 40 張）</div>
      <div class="dash-bar-list">${renderGroupBars(COLLECTIONS.exam40)}</div>

      <div class="dash-actions">
        <button type="button" class="btn btn-secondary" id="btnDashExport">💾 匯出進度備份 (JSON)</button>
        <button type="button" class="btn btn-secondary" id="btnDashImport">📂 匯入還原進度</button>
        <input type="file" id="dashImportFile" accept="application/json" class="hidden" />
      </div>
    `;

    const exportBtn = document.getElementById('btnDashExport');
    const importBtn = document.getElementById('btnDashImport');
    const importInput = document.getElementById('dashImportFile');

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = {
          exportedAt: new Date().toISOString(),
          progress: state.progress,
          wrongBook: state.wrongBook
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `english-mindmaps-progress-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      });
    }

    if (importBtn && importInput) {
      importBtn.addEventListener('click', () => importInput.click());
      importInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (parsed.progress && typeof parsed.progress === 'object') {
              state.progress = parsed.progress;
              saveProgress(state.progress);
            }
            if (Array.isArray(parsed.wrongBook)) {
              state.wrongBook = parsed.wrongBook;
              saveWrongBook(state.wrongBook);
            }
            updateProgress();
            renderLevelBanner();
            renderCatalogGrid();
            openProgressDashboard();
            alert('✅ 學習進度與錯題本已成功還原！');
          } catch (err) {
            alert('❌ 檔案格式不正確，請選擇本系統匯出的 JSON 備份檔。');
          }
        };
        reader.readAsText(file);
      });
    }

    el.modalBackdrop.classList.remove('hidden');
  }

  // 擴充心智圖指南 Modal（系統使用總覽 + 新增心智圖的實際資料格式）
  function openGuideModal() {
    const totalCount = Object.values(COLLECTIONS).reduce((sum, c) => sum + c.catalog.length, 0);
    el.modalTitle.textContent = `擴充心智圖指南（目前共 ${totalCount} 張）`;
    el.modalBody.innerHTML = `
      <div class="guide-toc">
        <a href="#guide-use">① 三館與學習工具</a>
        <a href="#guide-add">② 新增一張心智圖</a>
        <a href="#guide-format">③ 資料欄位說明</a>
        <a href="#guide-check">④ 上線前檢查</a>
      </div>

      <h3 class="guide-h" id="guide-use">① 三館與學習工具</h3>
      <ul class="guide-list">
        <li><strong>📚 CEFR 分級館（${COLLECTIONS.cefr.catalog.length} 張）</strong>：A1–C2 文法・單字・溝通寫作・片語動詞・發音，各級標註 GEPT 與劍橋對照。</li>
        <li><strong>🎯 台灣國高中文法特輯（${COLLECTIONS.tw55.catalog.length} 張）</strong>：9 大模組，涵蓋段考、會考、學測與高頻魔鬼考點。</li>
        <li><strong>🏆 GEPT × 劍橋英檢實戰館（${COLLECTIONS.exam40.catalog.length} 張）</strong>：GEPT 初～高級與劍橋 YLE / KET / PET / FCE / CAE / CPE 實戰策略。</li>
      </ul>
      <p>每張圖都有 <strong>✅ 已學會／⭐ 待複習</strong>（存在本機瀏覽器）、<strong>📝 5 題隨堂小測驗</strong>、<strong>✨ 考點高亮</strong>、<strong>👁️ 遮罩背誦</strong>、<strong>🔊 美式／英式朗讀</strong>與 <strong>🔗 複製分享連結</strong>。頂部另有 <strong>🏆 無限題庫模擬考</strong>（10／20／50／200 題、不重複新題）、<strong>🔥 錯題本</strong>、<strong>📚 官方考古題</strong>與 <strong>📊 學習進度儀表板</strong>（可匯出／匯入 JSON 備份）。</p>

      <h3 class="guide-h" id="guide-add">② 新增一張心智圖（兩個步驟）</h3>
      <p><strong>步驟 1：在目錄檔加一列。</strong>目錄決定卡片出現在哪一館、哪一級、哪個分類；沒有目錄列的資料不會顯示。</p>
      <table class="guide-table">
        <thead><tr><th>館別</th><th>目錄檔</th><th>編號格式</th><th>內容檔／變數</th></tr></thead>
        <tbody>
          <tr><td>CEFR 分級館</td><td><code>data/catalog.js</code></td><td><code>A1-51</code>、<code>B2-56</code></td><td><code>data/maps-a1.js</code>～<code>maps-c2.js</code><br><code>window.MINDMAP_DATA</code></td></tr>
          <tr><td>國高中特輯</td><td><code>data/tw-catalog.js</code></td><td><code>TW-64</code></td><td><code>data/maps-tw-1.js</code>～<code>maps-tw-5.js</code><br><code>window.TW_MINDMAP_DATA</code></td></tr>
          <tr><td>GEPT × 劍橋館</td><td><code>data/exam-catalog.js</code></td><td><code>EX-41</code></td><td><code>data/maps-exam-1.js</code>～<code>maps-exam-2.js</code><br><code>window.EXAM_MINDMAP_DATA</code></td></tr>
        </tbody>
      </table>
      <p>目錄每一列固定 5 個欄位：<code>[編號, 級別或模組代號, 分類, 中文標題, 圓心英文標籤]</code>。分類必須和該館篩選按鈕的文字完全相同（CEFR：${COLLECTIONS.cefr.categories.slice(1).join('、')}；國高中：${COLLECTIONS.tw55.categories.slice(1).join('、')}；英檢館：${COLLECTIONS.exam40.categories.slice(1).join('、')}）。</p>
      <pre class="code-block">// data/catalog.js 的 raw 陣列最後加一列
['A1-51', 'A1', '文法', 'there is / there are 存在句', 'There is / There are']</pre>

      <p><strong>步驟 2：在對應的內容檔加一筆資料。</strong>編號要和目錄完全一致，系統就會自動套用該級代表色、畫出曲線、更新進度與題庫。</p>
      <pre class="code-block">window.MINDMAP_DATA['A1-51'] = {
  title: 'there is / there are 存在句',
  center: 'There is\\nThere are',          // \\n 會在圓心換行
  core: '表示「某處有某物」時用 ==there is + 單數==、==there are + 複數==。',
  branches: [                              // 建議 4～6 個分支，最多 8 個
    {
      title: '單數與不可數名詞',
      color: '#D9534F',                    // 可省略，會自動套用預設色盤
      examples: [
        { en: '==There is== a cat on the sofa.', zh: '沙發上有一隻貓。' },
        { en: '==There is== some milk in the fridge.', zh: '冰箱裡有一些牛奶。' }
      ],
      note: '選填：規則小提示'
    }
    // …其他分支，全部合計 12～18 個例句
  ],
  mistake: {
    wrong: 'There have many people in the park.',
    right: 'There are many people in the park.',
    why: '中文「有」直覺翻成 have，但表示存在要用 there be。'
  },
  remember: '某處「有」東西 → there be，不是 have！'
};</pre>

      <h3 class="guide-h" id="guide-format">③ 資料欄位說明</h3>
      <table class="guide-table">
        <thead><tr><th>欄位</th><th>必填</th><th>用途</th></tr></thead>
        <tbody>
          <tr><td><code>title</code></td><td>✔</td><td>A4 圖頂部標題，建議與目錄中文標題相同</td></tr>
          <tr><td><code>center</code></td><td>✔</td><td>圓心文字，用 <code>\\n</code> 換行</td></tr>
          <tr><td><code>core</code></td><td>✔</td><td>一句話講清楚核心用法</td></tr>
          <tr><td><code>branches</code></td><td>✔</td><td>分支陣列：<code>title</code>、<code>examples</code>（<code>en</code>／<code>zh</code>）、選填 <code>color</code>、<code>note</code></td></tr>
          <tr><td><code>mistake</code></td><td>✔</td><td>常見錯誤：<code>wrong</code>、<code>right</code>、<code>why</code>，也會變成小測驗題目</td></tr>
          <tr><td><code>remember</code></td><td>✔</td><td>複習口訣</td></tr>
          <tr><td><code>examTip</code></td><td>選填</td><td>💡 考試小撇步框（英檢館顯示為「評分官加分撇步」）</td></tr>
          <tr><td><code>table</code></td><td>選填</td><td>比較表：<code>{ title, headers: [...], rows: [[...], ...] }</code></td></tr>
          <tr><td><code>quiz</code></td><td>選填</td><td>手寫精選題：<code>{ q, options: ['A. …','B. …','C. …','D. …'], answer: 正解索引（從 0 起算）, explain }</code>，不足 5 題時系統自動用例句補題</td></tr>
        </tbody>
      </table>
      <p>✨ <strong>螢光考點標記</strong>：在 <code>core</code>、例句、<code>examTip</code> 或表格中用 <code>==文字==</code> 包起來，就會顯示黃色螢光；朗讀與測驗會自動去掉 <code>==</code>。</p>

      <h3 class="guide-h" id="guide-check">④ 上線前檢查</h3>
      <ul class="guide-list">
        <li>新增的是全新內容檔時，記得在 <code>index.html</code> 底部加上對應的 <code>&lt;script src="data/…"&gt;</code>，且要放在 <code>js/app.js</code> 之前。</li>
        <li>總張數會依目錄自動計算；但 <code>index.html</code> 頁首副標、館別按鈕與 <code>js/app.js</code> 的館別說明文字是手寫的（例如「310 張」「63 張」），張數改變時請一併更新。</li>
        <li>直接用瀏覽器開啟 <code>index.html</code>，搜尋新編號，確認卡片出現、A4 圖排版正常、隨堂小測驗能作答。</li>
        <li>確認無誤後再推上 GitHub，GitHub Pages 約 1～2 分鐘後更新線上版。</li>
      </ul>

      <h3 class="guide-h">🖨️ 列印 A4 PDF 技巧</h3>
      <p>點選列印 → 目的地選 <strong>另存為 PDF</strong>、紙張 <strong>A4</strong>、邊界 <strong>無</strong>、勾選 <strong>背景圖形</strong>。</p>
    `;
    el.modalBody.querySelectorAll('.guide-toc a').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = el.modalBody.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    el.modalBackdrop.classList.remove('hidden');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 事件綁定
  el.collectionSwitcher.querySelectorAll('.collection-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchCollection(btn.dataset.collection));
  });

  el.brandHome.addEventListener('click', backToCatalog);
  if (el.progressPill) el.progressPill.addEventListener('click', openProgressDashboard);
  el.btnBackCatalog.addEventListener('click', backToCatalog);
  el.btnBackFromMock.addEventListener('click', backToCatalog);
  if (el.btnOfficialDownloads) el.btnOfficialDownloads.addEventListener('click', openOfficialDownloads);
  if (el.btnBackFromOfficial) el.btnBackFromOfficial.addEventListener('click', backToCatalog);
  if (el.btnJumpMockFromOfficial) el.btnJumpMockFromOfficial.addEventListener('click', openMockExam);
  el.btnWrongBook.addEventListener('click', openWrongBookExam);
  el.btnMockExam.addEventListener('click', openMockExam);
  if (el.btnStartCustomExam) el.btnStartCustomExam.addEventListener('click', openMockExam);
  if (el.btnResetSeen) {
    el.btnResetSeen.addEventListener('click', () => {
      if (window.EXAM_GENERATOR && confirm('確定要重置已出題紀錄嗎？（之後會重新從還沒出過的題目開始出）')) {
        window.EXAM_GENERATOR.resetSeenHistory();
        updateSeenMetaText(false);
      }
    });
  }
  el.btnNewMockExam.addEventListener('click', () => {
    if (el.btnNewMockExam.dataset.mode === 'clear-wrong') {
      if (confirm('確定要清空錯題本中的所有錯題紀錄嗎？')) {
        state.wrongBook = [];
        saveWrongBook(state.wrongBook);
        updateWrongBookButton();
        backToCatalog();
      }
    } else {
      openMockExam();
    }
  });
  el.btnGuide.addEventListener('click', openGuideModal);
  el.modalClose.addEventListener('click', () => el.modalBackdrop.classList.add('hidden'));
  el.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === el.modalBackdrop) el.modalBackdrop.classList.add('hidden');
  });

  if (el.examTrackSelect) {
    el.examTrackSelect.addEventListener('change', () => updateSeenMetaText(false));
  }

  el.searchInput.addEventListener('input', (e) => {
    state.query = e.target.value;
    renderCatalogGrid();
  });

  el.statusToggle.querySelectorAll('.toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.statusToggle.querySelectorAll('.toggle-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.status = btn.dataset.status;
      renderCatalogGrid();
    });
  });

  el.btnToggleLearned.addEventListener('click', () => {
    if (state.activeMapId) setItemProgress(state.activeMapId, 'learned');
  });

  el.btnToggleReview.addEventListener('click', () => {
    if (state.activeMapId) setItemProgress(state.activeMapId, 'review');
  });

  el.btnToggleHighlight.addEventListener('click', () => {
    state.highlightEnabled = !state.highlightEnabled;
    el.btnToggleHighlight.classList.toggle('active-chip', state.highlightEnabled);
    el.btnToggleHighlight.textContent = state.highlightEnabled ? '✨ 考點高亮：開' : '✨ 考點高亮：關';
    if (state.activeMapId) openReader(state.activeMapId);
  });

  el.btnMaskMode.addEventListener('click', () => {
    const order = ['off', 'en', 'zh'];
    state.maskMode = order[(order.indexOf(state.maskMode) + 1) % order.length];
    applyMaskModeToActiveSheet();
  });

  el.btnShareLink.addEventListener('click', () => {
    if (!state.activeMapId) return;
    const base = window.location.href.split('#')[0];
    const shareUrl = `${base}#${state.activeMapId}`;
    const done = () => {
      el.btnShareLink.textContent = '✅ 已複製連結！';
      setTimeout(() => {
        el.btnShareLink.textContent = '🔗 複製連結';
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(done).catch(() => {
        prompt('請複製這張心智圖的專屬連結：', shareUrl);
      });
    } else {
      prompt('請複製這張心智圖的專屬連結：', shareUrl);
    }
  });

  el.btnToggleQuiz.addEventListener('click', () => {
    const isHidden = el.quizPanel.classList.toggle('hidden');
    el.btnToggleQuiz.textContent = isHidden ? '📝 隨堂小測驗' : '📝 收合測驗';
    if (!isHidden) {
      el.quizPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  el.btnPrevMap.addEventListener('click', () => {
    const ids = state.navIds || getReadyCatalogItems().map((i) => i.id);
    const idx = ids.indexOf(state.activeMapId);
    if (idx > 0) openReader(ids[idx - 1]);
  });

  el.btnNextMap.addEventListener('click', () => {
    const ids = state.navIds || getReadyCatalogItems().map((i) => i.id);
    const idx = ids.indexOf(state.activeMapId);
    if (idx !== -1 && idx < ids.length - 1) openReader(ids[idx + 1]);
  });

  el.btnPrintSingle.addEventListener('click', () => {
    stopSpeaking();
    const col = getActiveCollection();
    const item = col.catalog.find((c) => c.id === state.activeMapId);
    if (item && col.data[item.id]) printSheets([item], col.key);
  });

  el.btnSpeakAll.addEventListener('click', toggleSpeakAllInSheet);

  el.btnPrintFiltered.addEventListener('click', () => {
    stopSpeaking();
    const col = getActiveCollection();
    const filteredReady = getFilteredCatalog().filter((i) => Boolean(col.data[i.id]));
    if (!filteredReady.length) return;
    if (filteredReady.length > 80) {
      const ok = confirm(
        `目前篩選共有 ${filteredReady.length} 張心智圖，一次產生大量 A4 PDF 可能需要幾秒鐘。\n\n建議也可先選擇單一程度／模組分冊匯出。\n要現在繼續列印這 ${filteredReady.length} 張嗎？`
      );
      if (!ok) return;
    }
    printSheets(filteredReady, col.key);
  });

  window.addEventListener('keydown', (e) => {
    // 只在「單張心智圖閱讀」畫面才用方向鍵換張、Esc 回目錄；
    // 模擬考、錯題本、官方考古題、彈出視窗與輸入框中一律不處理，避免作答到一半被切走
    if (!state.activeMapId || el.readerView.classList.contains('hidden')) return;
    if (el.modalBackdrop && !el.modalBackdrop.classList.contains('hidden')) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (e.target && e.target.isContentEditable)) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') el.btnPrevMap.click();
    if (e.key === 'ArrowRight') el.btnNextMap.click();
    if (e.key === 'Escape') backToCatalog();
  });

  window.addEventListener('resize', () => {
    const activeSheet = el.singleSheetStage.querySelector('.a4-sheet');
    if (activeSheet) drawMindmapConnectors(activeSheet);
  });

  window.addEventListener('hashchange', openByHash);

  // 初始化
  updateProgress();
  renderLevelTabs();
  renderLevelBanner();
  renderCategoryFilters();
  renderCatalogGrid();
  openByHash();
})();

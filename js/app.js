/**
 * 英文不繞路 — 雙館心智圖互動與 A4 渲染引擎
 * 支援：
 *   1. CEFR 分級館（A1–C2，310 張）
 *   2. 台灣國高中 55 張文法特輯（8 大模組，奶油點陣紙感＋黃色螢光筆標註＋對照表＋考試小撇步）
 *   3. 依篩選結果批次列印 A4 PDF
 *   4. Web Speech API 英文例句單句／整頁語音朗讀
 */
(function () {
  const COLLECTIONS = {
    cefr: {
      key: 'cefr',
      name: 'CEFR 分級館（A1–C2）',
      groups: window.MINDMAP_LEVELS || {},
      catalog: window.MINDMAP_CATALOG || [],
      data: window.MINDMAP_DATA || {},
      categories: ['全部', '文法', '單字', '溝通與寫作', '片語動詞', '發音與拼字'],
      bannerTitle: 'CEFR A1 到 C2 完整 310 張英文心智圖藍圖',
      bannerDesc: '涵蓋文法、核心單字、職場溝通與寫作、片語動詞、發音與拼字。點擊卡片即可開啟還原版 A4 心智圖、聆聽英文發音與列印 PDF。'
    },
    tw55: {
      key: 'tw55',
      name: '台灣國高中 55 張文法特輯',
      groups: window.TW_MODULES || {},
      catalog: window.TW_CATALOG || [],
      data: window.TW_MINDMAP_DATA || {},
      categories: ['全部', '國中基礎', '國中後段～高中', '寫作與考試整理'],
      bannerTitle: '台灣國高中 55 張圖解文法地圖（8 大模組）',
      bannerDesc: '專為台灣國一至高三段考、會考、學測整理：採用台灣課本文法名詞、奶油點陣紙感、黃色螢光筆考點標註、常見錯誤與考試小撇步。'
    },
    exam40: {
      key: 'exam40',
      name: 'GEPT × 劍橋英檢實戰館',
      groups: window.EXAM_MODULES || {},
      catalog: window.EXAM_CATALOG || [],
      data: window.EXAM_MINDMAP_DATA || {},
      categories: ['全部', '聽力與口說', '閱讀與文法', '寫作實戰', '語用與文法', '兒童與基礎'],
      bannerTitle: 'GEPT 全民英檢 × 劍橋主流英檢實戰館（40 張）',
      bannerDesc: '涵蓋 GEPT 初級～高級，以及劍橋 YLE / KET / PET / FCE / CAE / CPE 的聽、說、讀、寫與 Use of English 實戰解題策略、必考句型與評分加分撇步。'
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

  const state = {
    collection: 'cefr', // 'cefr' | 'tw55'
    level: 'ALL',
    category: '全部',
    status: 'all', // all | ready | planned
    query: '',
    activeMapId: null
  };

  const el = {
    brandHome: document.getElementById('brandHome'),
    progressText: document.getElementById('progressText'),
    btnGuide: document.getElementById('btnGuide'),
    btnPrintFiltered: document.getElementById('btnPrintFiltered'),
    collectionSwitcher: document.getElementById('collectionSwitcher'),
    catalogView: document.getElementById('catalogView'),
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
    ttsAccent: document.getElementById('ttsAccent'),
    ttsRate: document.getElementById('ttsRate'),
    btnSpeakAll: document.getElementById('btnSpeakAll'),
    btnPrintSingle: document.getElementById('btnPrintSingle'),
    singleSheetStage: document.getElementById('singleSheetStage'),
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
    const readyAll = allCols.reduce((sum, c) => sum + getReadyCatalogItems(c).length, 0);
    el.progressText.textContent = `全站已完成 ${readyAll} / ${totalAll} 張`;
  }

  // 切換雙館
  function switchCollection(key) {
    if (!COLLECTIONS[key] || state.collection === key) return;
    stopSpeaking();
    state.collection = key;
    state.level = 'ALL';
    state.category = '全部';
    state.query = '';
    el.searchInput.value = '';

    el.collectionSwitcher.querySelectorAll('.collection-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.collection === key);
    });

    renderLevelTabs();
    renderLevelBanner();
    renderCategoryFilters();
    renderCatalogGrid();
  }

  // 渲染分級／模組分頁列
  function renderLevelTabs() {
    const col = getActiveCollection();
    const allCount = col.catalog.length;
    const isTw = col.key === 'tw55';
    const isExam = col.key === 'exam40';
    const allColor = isTw ? '#92400e' : isExam ? '#4338ca' : '#0f172a';
    const allLabel = isTw ? '全部模組' : isExam ? '全部檢定' : '全部程度';

    const tabs = [
      { code: 'ALL', label: allLabel, count: allCount, color: allColor },
      ...Object.values(col.groups).map((g) => ({
        code: g.code,
        label: isTw || isExam ? g.name : `${g.code} ${g.name}`,
        count: col.catalog.filter((c) => c.level === g.code).length,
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
      const readyCount = getReadyCatalogItems(col).length;
      el.levelBanner.style.borderLeftColor = isTw ? '#c05621' : isExam ? '#4f46e5' : '#0f172a';
      el.levelBanner.innerHTML = `
        <div>
          <h2>${col.bannerTitle}</h2>
          <p>${col.bannerDesc}</p>
        </div>
        <div class="level-banner-stats">本館已完成 ${readyCount} / ${col.catalog.length} 張</div>
      `;
      return;
    }

    const g = col.groups[state.level];
    const items = col.catalog.filter((c) => c.level === g.code);
    const readyCount = items.filter((c) => Boolean(col.data[c.id])).length;
    el.levelBanner.style.borderLeftColor = g.color;
    const titleText = isTw || isExam
      ? `${g.name} · ${g.enName}（${items.length} 張）— ${g.stage}`
      : `${g.code} · ${g.name}（${items.length} 張）— ${g.approx}`;

    el.levelBanner.innerHTML = `
      <div>
        <h2 style="color:${g.color}">${titleText}</h2>
        <p>${g.summary}</p>
      </div>
      <div class="level-banner-stats" style="color:${g.color};background:${g.colorLight};border-color:${g.colorBorder}">
        本區已完成 ${readyCount} / ${items.length} 張
      </div>
    `;
  }

  // 渲染分類篩選
  function renderCategoryFilters() {
    const col = getActiveCollection();
    el.categoryFilters.innerHTML = col.categories
      .map((cat) => {
        const count =
          cat === '全部'
            ? col.catalog.length
            : col.catalog.filter((c) => c.category === cat).length;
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
        renderCatalogGrid();
      });
    });
  }

  // 取得篩選後清單
  function getFilteredCatalog() {
    const col = getActiveCollection();
    const q = state.query.trim().toLowerCase();
    return col.catalog.filter((item) => {
      if (state.level !== 'ALL' && item.level !== state.level) return false;
      if (state.category !== '全部' && item.category !== state.category) return false;
      const isReady = Boolean(col.data[item.id]);
      if (state.status === 'ready' && !isReady) return false;
      if (state.status === 'planned' && isReady) return false;
      if (q) {
        const hay = `${item.id} ${item.title} ${item.centerLabel} ${item.category} ${item.level}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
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

    el.resultsMeta.textContent = `顯示 ${items.length} 張主題（其中 ${readyInView} 張已完成完整心智圖，點擊即可閱讀、朗讀與列印）`;

    const scopeLabel =
      state.level === 'ALL'
        ? isTw
          ? ' 55 張特輯'
          : col.key === 'exam40'
          ? '英檢 40 張'
          : '目前篩選'
        : ` ${isTw || col.key === 'exam40' ? col.groups[state.level].name : state.level} `;
    el.btnPrintFiltered.textContent = `列印${scopeLabel.trim()} (${readyInView} 張 PDF)`;
    el.btnPrintFiltered.disabled = readyInView === 0;

    if (items.length === 0) {
      el.catalogGrid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:#64748b;background:#fff;border-radius:12px;border:1px dashed #cbd5e1;">
          找不到符合條件的心智圖主題，請調整搜尋關鍵字或篩選條件。
        </div>
      `;
      return;
    }

    el.catalogGrid.innerHTML = items
      .map((item) => {
        const g = col.groups[item.level];
        const isReady = Boolean(col.data[item.id]);
        const badgeText = isTw ? `圖 ${String(item.index).padStart(2, '0')}` : item.id;
        return `
          <article class="topic-card ${isReady ? 'is-ready' : 'is-planned'}"
                   data-id="${item.id}"
                   style="--lvl-color:${g.color};--lvl-light:${g.colorLight};">
            <div class="topic-card-top">
              <div class="topic-id">
                <span class="topic-id-pill">${badgeText}</span>
                <span>${item.category}</span>
              </div>
              <span class="topic-status ${isReady ? 'ready' : 'planned'}">
                ${isReady ? '● 已完成' : '待擴充'}
              </span>
            </div>
            <h3 class="topic-title">${escapeHtml(item.title)}</h3>
            <p class="topic-sub">${escapeHtml(item.centerLabel)}</p>
            <div class="topic-footer">
              <span>第 ${item.index} / ${col.catalog.length} 張</span>
              <span>${isReady ? '點擊開啟 A4 心智圖 →' : '查看擴充範本 →'}</span>
            </div>
          </article>
        `;
      })
      .join('');

    el.catalogGrid.querySelectorAll('.topic-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        if (col.data[id]) {
          openReader(id);
        } else {
          openPlannedModal(id);
        }
      });
    });
  }

  // 支援 ==黃色螢光筆重點標註==
  function renderHighlightedHtml(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');
  }

  // =========================================================================
  // 建立單張 A4 心智圖 DOM（支援 CEFR 風格與台灣 55 張奶油點陣＋螢光標註風格）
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
              <span>${renderHighlightedHtml(ex.en)}</span>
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

    // 選配：總整理對照表（如 12 種時態矩陣表、主動 vs 被動轉換表）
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

    // 選配：考試小撇步（台灣特輯與英檢館專屬）
    const examTipHtml = mapData.examTip
      ? `
        <div class="exam-tip-box">
          <span class="exam-tip-pill">${isExam ? '🏆 評分官加分撇步' : '💡 考試小撇步'}</span>
          <span>${renderHighlightedHtml(mapData.examTip)}</span>
        </div>
      `
      : '';

    const badgeText = isTw ? `圖 ${String(catalogItem.index).padStart(2, '0')}` : isExam ? catalogItem.id : g.code;
    const metaLine = isTw || isExam
      ? `${g.name} · ${g.enName} · ${catalogItem.category}`
      : `${catalogItem.category} · ${catalogItem.id} · ${g.name}`;
    const brandText = isTw ? '一頁懂英文 · 台灣特輯' : isExam ? 'GEPT × 劍橋實戰館' : '英文不繞路';
    const footerLeft = isTw
      ? `台灣國高中 55 張圖解文法地圖 · ${g.name}（${g.stage}）`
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
          <span class="box-tag tag-mistake">${isTw ? '⚠️ 常見錯誤 Common Mistakes' : '錯誤示範'}</span>
          <div class="mistake-row">
            <span>❌</span>
            <span class="mistake-wrong">${escapeHtml(mapData.mistake.wrong)}</span>
          </div>
          <div class="mistake-row">
            <span>✅</span>
            <span class="mistake-right">${renderHighlightedHtml(mapData.mistake.right)}</span>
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
      el.btnSpeakAll.textContent = '🔊 朗讀本頁例句';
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
    const readyItems = getReadyCatalogItems(col);
    const idx = readyItems.findIndex((i) => i.id === mapId);
    if (idx === -1) return;

    state.activeMapId = mapId;
    el.catalogView.classList.add('hidden');
    el.readerView.classList.remove('hidden');

    const item = readyItems[idx];
    const mapData = col.data[item.id];
    el.readerCounter.textContent = `${item.id}（本館第 ${idx + 1} / ${readyItems.length} 張）`;
    el.btnPrevMap.disabled = idx === 0;
    el.btnNextMap.disabled = idx === readyItems.length - 1;

    el.singleSheetStage.innerHTML = '';
    const sheet = buildA4SheetElement(item, mapData, col.key);
    el.singleSheetStage.appendChild(sheet);

    sheet.querySelectorAll('.btn-speak-inline').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        stopSpeaking();
        speakText(btn.dataset.speak, btn);
      });
    });

    requestAnimationFrame(() => drawMindmapConnectors(sheet));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function backToCatalog() {
    stopSpeaking();
    state.activeMapId = null;
    el.readerView.classList.add('hidden');
    el.catalogView.classList.remove('hidden');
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

  // 待擴充卡片 Modal
  function openPlannedModal(id) {
    const col = getActiveCollection();
    const item = col.catalog.find((c) => c.id === id);
    if (!item) return;
    const g = col.groups[item.level];
    const targetVar = col.key === 'tw55' ? 'window.TW_MINDMAP_DATA' : 'window.MINDMAP_DATA';
    const skeleton = `${targetVar}['${item.id}'] = {
  title: '${item.title}',
  center: '${item.centerLabel}',
  core: '用一句簡明中文講清楚核心用法（可用 ==關鍵字== 加上黃色螢光標註）。',
  branches: [
    {
      title: '分支 1 標題',
      examples: [
        { en: 'Example ==keyword== sentence.', zh: '例句中文翻譯。' }
      ],
      note: '補充小提示'
    }
  ],
  mistake: { wrong: '常犯錯句', right: '正確句子', why: '原因解析' },
  remember: '一句話記憶口訣',
  examTip: '會考／學測高頻考點小撇步（選填）'
};`;

    el.modalTitle.textContent = `${item.id}｜${item.title}（待擴充）`;
    el.modalBody.innerHTML = `
      <p>這張心智圖屬於 <strong>${g.name}（${item.category}）</strong>。</p>
      <pre class="code-block">${escapeHtml(skeleton)}</pre>
    `;
    el.modalBackdrop.classList.remove('hidden');
  }

  // 擴充指南 Modal
  function openGuideModal() {
    el.modalTitle.textContent = '系統說明與擴充指南（365 張雙館架構）';
    el.modalBody.innerHTML = `
      <p>本系統整合兩大完整專館，共 <strong>365 張</strong>可列印 A4 心智圖：</p>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px;">
        <li><strong>📚 CEFR 分級館（310 張）</strong>：<code>data/catalog.js</code> 與 <code>data/maps-a1.js</code>～<code>maps-c2.js</code>。</li>
        <li><strong>🎯 台灣國高中 55 張文法特輯</strong>：<code>data/tw-catalog.js</code> 與 <code>data/maps-tw-1.js</code>～<code>maps-tw-4.js</code>，支援奶油點陣紙感、<code>==黃色螢光標註==</code>、總整理對照表與考試小撇步。</li>
      </ul>
      <p><strong>列印 A4 PDF 技巧：</strong>點擊「列印目前篩選」或單張「列印此張 A4 PDF」→ 目的地選 <strong>另存為 PDF</strong>、紙張 <strong>A4</strong>、邊界 <strong>無</strong>、勾選 <strong>背景圖形</strong> 即可得到高質感彩色 PDF。</p>
    `;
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
  el.btnBackCatalog.addEventListener('click', backToCatalog);
  el.btnGuide.addEventListener('click', openGuideModal);
  el.modalClose.addEventListener('click', () => el.modalBackdrop.classList.add('hidden'));
  el.modalBackdrop.addEventListener('click', (e) => {
    if (e.target === el.modalBackdrop) el.modalBackdrop.classList.add('hidden');
  });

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

  el.btnPrevMap.addEventListener('click', () => {
    const readyItems = getReadyCatalogItems();
    const idx = readyItems.findIndex((i) => i.id === state.activeMapId);
    if (idx > 0) openReader(readyItems[idx - 1].id);
  });

  el.btnNextMap.addEventListener('click', () => {
    const readyItems = getReadyCatalogItems();
    const idx = readyItems.findIndex((i) => i.id === state.activeMapId);
    if (idx !== -1 && idx < readyItems.length - 1) openReader(readyItems[idx + 1].id);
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
    if (!state.activeMapId) return;
    if (e.key === 'ArrowLeft') el.btnPrevMap.click();
    if (e.key === 'ArrowRight') el.btnNextMap.click();
    if (e.key === 'Escape') backToCatalog();
  });

  window.addEventListener('resize', () => {
    const activeSheet = el.singleSheetStage.querySelector('.a4-sheet');
    if (activeSheet) drawMindmapConnectors(activeSheet);
  });

  // 初始化
  updateProgress();
  renderLevelTabs();
  renderLevelBanner();
  renderCategoryFilters();
  renderCatalogGrid();
})();

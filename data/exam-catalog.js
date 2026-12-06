/**
 * GEPT 全民英檢 × 劍橋主流英檢實戰館（5 大模組，共 40 張）
 * ---------------------------------------------------------
 * E1｜GEPT 初級（Elementary ≈ A2，8 張）
 * E2｜GEPT 中級（Intermediate ≈ B1，8 張）
 * E3｜GEPT 中高級＆高級（High-Int / Adv ≈ B2–C1，8 張）
 * E4｜劍橋 YLE / KET / PET（Pre-A1～B1，8 張）
 * E5｜劍橋 FCE / CAE / CPE（B2～C2，8 張）
 * 總計：40 張
 */

window.EXAM_MODULES = {
  E1: {
    code: 'E1',
    name: 'GEPT 初級',
    enName: 'Elementary (≈ A2)',
    stage: 'GEPT 全民英檢',
    color: '#0D9488',
    colorLight: '#F0FDFA',
    colorBorder: '#99F6E4',
    summary: '對應國中畢業程度：涵蓋初試聽力（看圖／問答／簡短對話）、閱讀克漏字，以及複試單句寫作、看圖寫作與口說朗讀／回答問題。'
  },
  E2: {
    code: 'E2',
    name: 'GEPT 中級',
    enName: 'Intermediate (≈ B1)',
    stage: 'GEPT 全民英檢',
    color: '#0284C7',
    colorLight: '#F0F9FF',
    colorBorder: '#BAE6FD',
    summary: '對應高中畢業程度：涵蓋中級聽力推論、文意選填與長文閱讀、中譯英高頻句型、書信／記敘文寫作，以及口說看圖敘述與回答問題。'
  },
  E3: {
    code: 'E3',
    name: 'GEPT 中高級＆高級',
    enName: 'High-Int / Adv (≈ B2–C1)',
    stage: 'GEPT 全民英檢',
    color: '#4F46E5',
    colorLight: '#EEF2FF',
    colorBorder: '#C7D2FE',
    summary: '對應大學與職場進階：涵蓋長篇聽力筆記、學術閱讀推論、進階中譯英、議論文與摘要寫作，以及口說立場陳述與高階即席問答。'
  },
  E4: {
    code: 'E4',
    name: '劍橋 YLE / KET / PET',
    enName: 'Pre-A1 to B1',
    stage: '劍橋主流英檢',
    color: '#D97706',
    colorLight: '#FFFBEB',
    colorBorder: '#FDE68A',
    summary: '涵蓋劍橋兒童英檢（Starters / Movers / Flyers）、A2 Key (KET) 與 B1 Preliminary (PET) 的核心單字文法、閱讀配對、Email／故事寫作與雙人口說互動。'
  },
  E5: {
    code: 'E5',
    name: '劍橋 FCE / CAE / CPE',
    enName: 'B2 to C2',
    stage: '劍橋主流英檢',
    color: '#9333EA',
    colorLight: '#FAF5FF',
    colorBorder: '#E9D5FF',
    summary: '專攻劍橋高階核心考點：Use of English 四大題型（語用填空、Open Cloze、字形變化、Key Word Transformation）、Essay/Report/Proposal 寫作與雙人協商口說。'
  }
};

window.EXAM_MINDMAP_DATA = window.EXAM_MINDMAP_DATA || {};

(function buildExamCatalog() {
  const raw = [
    // E1｜GEPT 初級（8 張）
    ['EX-01', 'E1', '聽力與口說', 'GEPT 初級聽力：看圖辨義與問答必考陷阱', 'GEPT Elem Listening'],
    ['EX-02', 'E1', '聽力與口說', 'GEPT 初級聽力：簡短對話時間、數字與地點', 'GEPT Elem Dialogues'],
    ['EX-03', 'E1', '閱讀與文法', 'GEPT 初級閱讀：詞彙與結構高頻文法 6 大點', 'GEPT Elem Grammar'],
    ['EX-04', 'E1', '閱讀與文法', 'GEPT 初級閱讀：段落填空與實用短文（海報／時刻表）', 'GEPT Elem Reading'],
    ['EX-05', 'E1', '寫作實戰', 'GEPT 初級寫作：句子改寫、合併與重組攻略', 'GEPT Elem Sentences'],
    ['EX-06', 'E1', '寫作實戰', 'GEPT 初級寫作：三格看圖寫作（50 字高分模板）', 'GEPT Elem Picture Writing'],
    ['EX-07', 'E1', '聽力與口說', 'GEPT 初級口說：複誦與朗讀短文（連音・重音・停頓）', 'GEPT Elem Reading Aloud'],
    ['EX-08', 'E1', '聽力與口說', 'GEPT 初級口說：回答問題萬用句型（15 秒不斷電）', 'GEPT Elem Q&A'],

    // E2｜GEPT 中級（8 張）
    ['EX-09', 'E2', '聽力與口說', 'GEPT 中級聽力：簡短對話語氣推論與弦外之音', 'GEPT Int Listening'],
    ['EX-10', 'E2', '閱讀與文法', 'GEPT 中級閱讀：詞彙結構高頻片語與子句考點', 'GEPT Int Vocab & Cloze'],
    ['EX-11', 'E2', '閱讀與文法', 'GEPT 中級閱讀：長文主旨、細節定位與推論技巧', 'GEPT Int Reading'],
    ['EX-12', 'E2', '寫作實戰', 'GEPT 中級寫作：中譯英必考 6 大高頻句型', 'GEPT Int Translation'],
    ['EX-13', 'E2', '寫作實戰', 'GEPT 中級寫作：書信、Email 與經驗記敘文（120 字）', 'GEPT Int Composition'],
    ['EX-14', 'E2', '聽力與口說', 'GEPT 中級口說：朗讀短文語調與數字／專有名詞念法', 'GEPT Int Reading Aloud'],
    ['EX-15', 'E2', '聽力與口說', 'GEPT 中級口說：回答問題（理由＋舉例 30 秒結構）', 'GEPT Int Q&A'],
    ['EX-16', 'E2', '聽力與口說', 'GEPT 中級口說：看圖敘述（場景→動作→推測 90 秒）', 'GEPT Int Picture Talk'],

    // E3｜GEPT 中高級＆高級（8 張）
    ['EX-17', 'E3', '聽力與口說', 'GEPT 中高級聽力：長篇對談與短講筆記速記法', 'GEPT High-Int Listening'],
    ['EX-18', 'E3', '閱讀與文法', 'GEPT 中高級閱讀：快速掃讀（Skimming）與長難句拆解', 'GEPT High-Int Reading'],
    ['EX-19', 'E3', '寫作實戰', 'GEPT 中高級寫作：中譯英進階（無靈主詞・分詞・倒裝）', 'GEPT High-Int Translation'],
    ['EX-20', 'E3', '寫作實戰', 'GEPT 中高級寫作：雙邊觀點議論文（250 字四段架構）', 'GEPT High-Int Essay'],
    ['EX-21', 'E3', '聽力與口說', 'GEPT 中高級口說：看圖比較與表達立場（90 秒邏輯框架）', 'GEPT High-Int Speaking'],
    ['EX-22', 'E3', '寫作實戰', 'GEPT 高級寫作：整合資料摘要與批判性論述（Summary & Essay）', 'GEPT Adv Writing'],
    ['EX-23', 'E3', '聽力與口說', 'GEPT 高級口說：簡報陳述、反駁提問與即時應變', 'GEPT Adv Speaking'],
    ['EX-24', 'E3', '閱讀與文法', 'GEPT 分級總覽與跨級備考策略（初級→優級）', 'GEPT Full Roadmap'],

    // E4｜劍橋 YLE / KET / PET（8 張）
    ['EX-25', 'E4', '兒童與基礎', '劍橋兒童英檢 YLE（Starters / Movers / Flyers）能力總圖', 'Cambridge YLE'],
    ['EX-26', 'E4', '閱讀與文法', '劍橋 A2 Key (KET) 閱讀：告示牌理解、三選一與開放填空', 'KET Reading & Cloze'],
    ['EX-27', 'E4', '寫作實戰', '劍橋 A2 Key (KET) 寫作：25 字短訊 Email 與三圖故事寫作', 'KET Writing'],
    ['EX-28', 'E4', '聽力與口說', '劍橋 A2 Key (KET) 口說：個人問答與雙人圖片討論', 'KET Speaking'],
    ['EX-29', 'E4', '閱讀與文法', '劍橋 B1 Preliminary (PET) 閱讀：人物配對與句子回填', 'PET Reading'],
    ['EX-30', 'E4', '閱讀與文法', '劍橋 B1 Preliminary (PET) Open Cloze 開放式填空必考字', 'PET Open Cloze'],
    ['EX-31', 'E4', '寫作實戰', '劍橋 B1 Preliminary (PET) 寫作：100 字 Email、文章與故事', 'PET Writing'],
    ['EX-32', 'E4', '聽力與口說', '劍橋 B1 Preliminary (PET) 口說：一分鐘描述照片與協商決策', 'PET Speaking'],

    // E5｜劍橋 FCE / CAE / CPE（8 張）
    ['EX-33', 'E5', '語用與文法', '劍橋 Use of English Part 1：搭配詞、片語與近義詞選擇', 'Multiple-Choice Cloze'],
    ['EX-34', 'E5', '語用與文法', '劍橋 Use of English Part 2：Open Cloze 功能字大補帖', 'Advanced Open Cloze'],
    ['EX-35', 'E5', '語用與文法', '劍橋 Use of English Part 3：Word Formation 字形變化規律', 'Word Formation'],
    ['EX-36', 'E5', '語用與文法', '劍橋 Use of English Part 4：Key Word Transformation 關鍵字改寫', 'Key Word Transformation'],
    ['EX-37', 'E5', '寫作實戰', '劍橋 FCE / CAE 必考寫作：正式 Essay 論說文高分結構', 'Cambridge Essay'],
    ['EX-38', 'E5', '寫作實戰', '劍橋 FCE / CAE / CPE 選題寫作：Report、Proposal 與 Review', 'Report · Proposal · Review'],
    ['EX-39', 'E5', '聽力與口說', '劍橋 FCE / CAE 口說 Part 2 & 3：雙圖比較與雙人協商達共識', 'Cambridge Speaking'],
    ['EX-40', 'E5', '閱讀與文法', '劍橋全級別總覽與 CEFR / GEPT / IELTS 精準對照表', 'Cambridge & GEPT Map']
  ];

  window.EXAM_CATALOG = raw.map((item, idx) => ({
    index: idx + 1,
    id: item[0],
    level: item[1],
    category: item[2],
    title: item[3],
    centerLabel: item[4],
    collection: 'exam40'
  }));
})();

/**
 * 台灣國高中 55 張文法特輯（8 大模組：段考・會考・學測全範圍）
 * ---------------------------------------------------------
 * 模組 1｜詞性（8 張）
 * 模組 2｜動詞與時態（8 張）
 * 模組 3｜句子結構（8 張）
 * 模組 4｜子句與連接（7 張）
 * 模組 5｜不定詞・動名詞・分詞（6 張）
 * 模組 6｜特殊句型（8 張）
 * 模組 7｜易混淆與常見錯誤（6 張）
 * 模組 8｜寫作與考試（4 張）
 * 總計：55 張
 */

window.TW_MODULES = {
  M1: {
    code: 'M1',
    name: '模組 1・詞性',
    enName: 'Parts of Speech',
    stage: '國中基礎',
    color: '#1E8449',
    colorLight: '#EAFAF1',
    colorBorder: '#A9DFBF',
    summary: '八大詞性、可數／不可數名詞、代名詞、冠詞、形容詞順序、副詞與時間／地點介系詞。'
  },
  M2: {
    code: 'M2',
    name: '模組 2・動詞與時態',
    enName: 'Verbs & Tenses',
    stage: '國中基礎',
    color: '#0E8A7E',
    colorLight: '#E8F8F5',
    colorBorder: '#A3E4D7',
    summary: '12 種時態一張看懂、現在／過去／完成／未來時態對比、不規則動詞三態分組記憶與情態助動詞。'
  },
  M3: {
    code: 'M3',
    name: '模組 3・句子結構',
    enName: 'Sentence Structure',
    stage: '國中基礎',
    color: '#1D6FA5',
    colorLight: '#EBF5FB',
    colorBorder: '#AED6F1',
    summary: '主詞與動詞、五大句型、直接／間接受詞、主詞動詞一致、疑問句、附加問句、There is/are 與感嘆句。'
  },
  M4: {
    code: 'M4',
    name: '模組 4・子句與連接',
    enName: 'Clauses & Connectors',
    stage: '國中後段～高中',
    color: '#434EA8',
    colorLight: '#EEF0FA',
    colorBorder: '#B9C0EA',
    summary: '對等連接詞 FANBOYS、從屬連接詞、名詞子句、關係代名詞、關係副詞、間接問句與四大句構分類。'
  },
  M5: {
    code: 'M5',
    name: '模組 5・不定詞・動名詞・分詞',
    enName: 'Verbals & Participles',
    stage: '國中後段～高中',
    color: '#6D3B8E',
    colorLight: '#F5EEF8',
    colorBorder: '#D2B4DE',
    summary: '不定詞 to V 三用法、動名詞 V-ing、接 to V 還是 V-ing、現在／過去分詞、分詞構句與使役／感官動詞。'
  },
  M6: {
    code: 'M6',
    name: '模組 6・特殊句型',
    enName: 'Special Structures',
    stage: '國中後段～高中',
    color: '#C05621',
    colorLight: '#FFF5EB',
    colorBorder: '#FBD38D',
    summary: '被動語態、比較級／最高級、倍數比較、假設語氣（一）（二）、倒裝句、強調分裂句與 so…that / too…to。'
  },
  M7: {
    code: 'M7',
    name: '模組 7・易混淆與常見錯誤',
    enName: 'Confusing & Errors',
    stage: '寫作與考試整理',
    color: '#B03A2E',
    colorLight: '#FDEDEC',
    colorBorder: '#F5B7B1',
    summary: '高頻易混淆動詞、數量詞辨析、台灣學生最常犯中式英文 10 錯、標點大小寫與直接／間接引述。'
  },
  M8: {
    code: 'M8',
    name: '模組 8・寫作與考試',
    enName: 'Writing & Exams',
    stage: '寫作與考試整理',
    color: '#2C5282',
    colorLight: '#EBF8FF',
    colorBorder: '#90CDF4',
    summary: '英文作文三段式架構、高分轉折詞、看圖寫作與主題句、會考・學測文法題解題 5 步驟。'
  },
  M9: {
    code: 'M9',
    name: '模組 9・高頻魔鬼考點',
    enName: 'High-Frequency Traps',
    stage: '魔鬼考點專題',
    color: '#9B1C1C',
    colorLight: '#FEF2F2',
    colorBorder: '#FECACA',
    summary: '台灣會考、學測、GEPT 與劍橋最愛考的 8 大細項盲點：it/that/as 總整理、易混介系詞、部分否定、授與連綴動詞、複合關代與時態例外。'
  }
};

window.TW_MINDMAP_DATA = window.TW_MINDMAP_DATA || {};

(function buildTwCatalog() {
  const raw = [
    // 模組 1｜詞性（8 張）
    ['TW-01', 'M1', '國中基礎', '八大詞性', '8 Parts of Speech'],
    ['TW-02', 'M1', '國中基礎', '名詞：可數與不可數', 'Countable & Uncountable'],
    ['TW-03', 'M1', '國中基礎', '代名詞：主格・受格・所有格・反身', 'Pronouns Overview'],
    ['TW-04', 'M1', '國中基礎', '冠詞 a / an / the', 'Articles: a · an · the'],
    ['TW-05', 'M1', '國中基礎', '形容詞：位置・順序・-ed 與 -ing', 'Adjectives & Order'],
    ['TW-06', 'M1', '國中基礎', '副詞：種類・位置・頻率副詞', 'Adverbs & Frequency'],
    ['TW-07', 'M1', '國中基礎', '介系詞（時間）in / on / at…', 'Time Prepositions'],
    ['TW-08', 'M1', '國中基礎', '介系詞（地點與方向）', 'Place & Direction'],

    // 模組 2｜動詞與時態（8 張）
    ['TW-09', 'M2', '國中基礎', '12 種時態一張看懂', '12 English Tenses'],
    ['TW-10', 'M2', '國中基礎', '現在簡單式 vs 現在進行式', 'Present Simple vs Continuous'],
    ['TW-11', 'M2', '國中基礎', '過去簡單式 vs 過去進行式', 'Past Simple vs Continuous'],
    ['TW-12', 'M2', '國中基礎', '現在完成式 vs 過去簡單式', 'Present Perfect vs Past'],
    ['TW-13', 'M2', '國中基礎', '完成進行式（現在・過去）', 'Perfect Continuous'],
    ['TW-14', 'M2', '國中基礎', '未來式：will・be going to・現在進行表未來', 'Future Forms'],
    ['TW-15', 'M2', '國中基礎', '不規則動詞三態（分組記憶法）', 'Irregular Verbs Groups'],
    ['TW-16', 'M2', '國中基礎', '情態助動詞 can / may / must / should / have to', 'Modal Verbs'],

    // 模組 3｜句子結構（8 張）
    ['TW-17', 'M3', '國中基礎', '主詞與動詞', 'Subject & Verb'],
    ['TW-18', 'M3', '國中基礎', '五大句型', '5 Basic Sentence Patterns'],
    ['TW-19', 'M3', '國中基礎', '直接受詞與間接受詞', 'Direct & Indirect Objects'],
    ['TW-20', 'M3', '國中基礎', '主詞動詞一致', 'Subject-Verb Agreement'],
    ['TW-21', 'M3', '國中基礎', '疑問句：Yes/No 與 Wh- 問句', 'Yes/No & Wh- Questions'],
    ['TW-22', 'M3', '國中基礎', '附加問句', 'Question Tags'],
    ['TW-23', 'M3', '國中基礎', 'There is / There are 與 have 的差別', 'There is/are vs have'],
    ['TW-24', 'M3', '國中基礎', '祈使句與感嘆句', 'Imperatives & Exclamations'],

    // 模組 4｜子句與連接（7 張）
    ['TW-25', 'M4', '國中後段～高中', '對等連接詞 FANBOYS', 'FANBOYS Conjunctions'],
    ['TW-26', 'M4', '國中後段～高中', '從屬連接詞與副詞子句', 'Adverbial Clauses'],
    ['TW-27', 'M4', '國中後段～高中', '名詞子句 that / whether / wh-', 'Noun Clauses'],
    ['TW-28', 'M4', '國中後段～高中', '關係代名詞 who / whom / whose / which / that', 'Relative Pronouns'],
    ['TW-29', 'M4', '國中後段～高中', '關係副詞 where / when / why 與 what 的用法', 'Relative Adverbs & what'],
    ['TW-30', 'M4', '國中後段～高中', '間接問句', 'Indirect Questions'],
    ['TW-31', 'M4', '國中後段～高中', '簡單句・合句・複句・複合句', '4 Sentence Types'],

    // 模組 5｜不定詞・動名詞・分詞（6 張）
    ['TW-32', 'M5', '國中後段～高中', '不定詞 to V 的 3 種用法', 'Infinitives (to V)'],
    ['TW-33', 'M5', '國中後段～高中', '動名詞 V-ing 當名詞', 'Gerunds (V-ing)'],
    ['TW-34', 'M5', '國中後段～高中', '接 to V 還是 V-ing？', 'to V vs V-ing'],
    ['TW-35', 'M5', '國中後段～高中', '現在分詞 vs 過去分詞（-ing / -ed）', 'Present vs Past Participles'],
    ['TW-36', 'M5', '國中後段～高中', '分詞構句', 'Participle Clauses'],
    ['TW-37', 'M5', '國中後段～高中', '使役動詞與感官動詞 make / let / have / see / hear', 'Causative & Perception Verbs'],

    // 模組 6｜特殊句型（8 張）
    ['TW-38', 'M6', '國中後段～高中', '被動語態', 'Passive Voice'],
    ['TW-39', 'M6', '國中後段～高中', '比較級與最高級', 'Comparatives & Superlatives'],
    ['TW-40', 'M6', '國中後段～高中', '同級比較與倍數 as…as', 'as…as & Multiples'],
    ['TW-41', 'M6', '國中後段～高中', '假設語氣（一）與現在事實相反・條件句 If', 'Conditionals & Present Unreal'],
    ['TW-42', 'M6', '國中後段～高中', '假設語氣（二）與過去事實相反・wish・as if', 'Past Unreal · wish · as if'],
    ['TW-43', 'M6', '國中後段～高中', '倒裝句', 'Inversion'],
    ['TW-44', 'M6', '國中後段～高中', '強調句 It is … that 與分裂句', 'Cleft Sentences'],
    ['TW-45', 'M6', '國中後段～高中', 'so…that / such…that / too…to / enough to', 'Result & Degree Clauses'],

    // 模組 7｜易混淆與常見錯誤（6 張）
    ['TW-46', 'M7', '寫作與考試整理', '易混淆動詞：say / tell / speak / talk・borrow / lend', 'Confusing Verbs 1'],
    ['TW-47', 'M7', '寫作與考試整理', '易混淆動詞：see / look / watch・hear / listen・bring / take', 'Confusing Verbs 2'],
    ['TW-48', 'M7', '寫作與考試整理', '數量詞 many / much / few / a few / little / a little', 'Quantifiers'],
    ['TW-49', 'M7', '寫作與考試整理', '台灣學生最常犯的中式英文 10 錯', 'Top 10 Chinglish Errors'],
    ['TW-50', 'M7', '寫作與考試整理', '標點符號與大小寫', 'Punctuation & Capitalization'],
    ['TW-51', 'M7', '寫作與考試整理', '直接引述與間接引述', 'Direct & Reported Speech'],

    // 模組 8｜寫作與考試（4 張）
    ['TW-52', 'M8', '寫作與考試整理', '英文作文三段式：開頭・主體・結尾', '3-Part Essay Structure'],
    ['TW-53', 'M8', '寫作與考試整理', '轉折詞與連接詞', 'Transitions & Linkers'],
    ['TW-54', 'M8', '寫作與考試整理', '看圖寫作與主題句', 'Picture Writing & Topic Sentences'],
    ['TW-55', 'M8', '寫作與考試整理', '會考・學測文法題解題 5 步驟', '5-Step Grammar Exam Strategy'],

    // 模組 9｜高頻魔鬼考點（8 張）
    ['TW-56', 'M9', '魔鬼考點專題', 'it 的七大句型總整理（虛主詞・虛受詞・強調句）', '7 Uses of "it"'],
    ['TW-57', 'M9', '魔鬼考點專題', 'that 的七大用法與「絕不能省略」規則', '7 Uses of "that"'],
    ['TW-58', 'M9', '魔鬼考點專題', 'as 的六大詞性與高頻句型（時間・原因・讓步倒裝）', '6 Uses of "as"'],
    ['TW-59', 'M9', '魔鬼考點專題', '高頻易混介系詞對照（in/on time・by/until・of/from）', 'Confusing Prepositions'],
    ['TW-60', 'M9', '魔鬼考點專題', '部分否定 vs. 全部否定（not all / none / hardly）', 'Partial vs Full Negation'],
    ['TW-61', 'M9', '魔鬼考點專題', '連綴動詞與授與動詞 to / for 精準分類', 'Linking & Dative Verbs'],
    ['TW-62', 'M9', '魔鬼考點專題', '複合關代（whatever / whoever）vs. no matter 讓步子句', '-ever vs no matter'],
    ['TW-63', 'M9', '魔鬼考點專題', '動詞時態一致與例外（客觀真理・現在代未來）', 'Sequence of Tenses']
  ];

  window.TW_CATALOG = raw.map((item, idx) => ({
    index: idx + 1,
    id: item[0],
    level: item[1],     // 對應模組代號 M1~M8
    category: item[2],  // 對應學習階段
    title: item[3],
    centerLabel: item[4],
    collection: 'tw55'
  }));
})();

/**
 * 動態文法出題引擎（Procedural Grammar & Exam Question Generator）
 * --------------------------------------------------------------------
 * 支援四大考試軌道，離線動態組合模板題＋413 張心智圖例句題（各考試類型的題數以 getPoolSize 實際計算）：
 *   - cap       : 國中教育會考高頻文法
 *   - gsat      : 高中學測綜合測驗與高頻魔鬼考點
 *   - gept      : GEPT 全民英檢（初級／中級／中高級）
 *   - cambridge : 劍橋主流英檢（KET / PET / FCE / CAE Use of English）
 *   - all       : 四大考試綜合大亂鬥
 * 同一份考卷內題目文字絕不重複；localStorage 記錄已出過的題目，整個題庫出完一輪才重新開始。
 */
(function () {
  const SEEN_KEY = 'english_mindmaps_seen_q_v2';
  try {
    localStorage.removeItem('english_mindmaps_seen_uids_v1'); // 舊版紀錄以題目代碼計算，會重複計數，已停用
  } catch (e) {
    // ignore
  }

  const SUBJECTS_3S = [
    { en: 'Amy', zh: 'Amy', pron: 'she', poss: 'her' },
    { en: 'Kevin', zh: 'Kevin', pron: 'he', poss: 'his' },
    { en: 'My sister', zh: '我姊姊', pron: 'she', poss: 'her' },
    { en: 'The manager', zh: '經理', pron: 'he', poss: 'his' },
    { en: 'Our teacher', zh: '我們老師', pron: 'she', poss: 'her' },
    { en: 'Jason', zh: 'Jason', pron: 'he', poss: 'his' },
    { en: 'Emily', zh: 'Emily', pron: 'she', poss: 'her' },
    { en: 'The engineer', zh: '這位工程師', pron: 'he', poss: 'his' },
    { en: 'My cousin', zh: '我表哥', pron: 'he', poss: 'his' },
    { en: 'The student', zh: '那位學生', pron: 'she', poss: 'her' },
    { en: 'David', zh: 'David', pron: 'he', poss: 'his' },
    { en: 'Sophie', zh: 'Sophie', pron: 'she', poss: 'her' }
  ];

  const SUBJECTS_PL = [
    { en: 'The students', zh: '學生們', pron: 'they' },
    { en: 'My parents', zh: '我父母', pron: 'they' },
    { en: 'Our teammates', zh: '我們隊友', pron: 'they' },
    { en: 'Many travelers', zh: '許多旅客', pron: 'they' },
    { en: 'The engineers', zh: '工程師們', pron: 'they' },
    { en: 'Those children', zh: '那些孩子', pron: 'they' },
    { en: 'My classmates', zh: '我同學們', pron: 'they' },
    { en: 'The visitors', zh: '訪客們', pron: 'they' }
  ];

  const CITIES = ['Taipei', 'Tainan', 'Taichung', 'Kaohsiung', 'Hsinchu', 'Tokyo', 'London', 'Seattle'];
  const YEARS = ['2016', '2018', '2019', '2020', '2021', '2022', '2023'];
  const DURATIONS = ['three years', 'five years', 'two months', 'six weeks', 'ten days', 'a long time'];

  // 主詞放在句中時，"My sister" / "The manager" 要改成小寫開頭；人名維持大寫
  function mid(subject) {
    return /^(My|The|Our|Those|Many|Your|His|Her)\b/.test(subject)
      ? subject.charAt(0).toLowerCase() + subject.slice(1)
      : subject;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildChoice(qObj) {
    const tagged = qObj.options.map((text, idx) => ({ text, ok: idx === qObj.answer }));
    const mixed = shuffle(tagged);
    return {
      ...qObj,
      options: mixed.map((m) => m.text),
      answer: mixed.findIndex((m) => m.ok)
    };
  }

  function loadSeenSet() {
    try {
      const raw = localStorage.getItem(SEEN_KEY);
      return new Set(raw ? JSON.parse(raw) : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveSeenSet(set) {
    try {
      const arr = Array.from(set);
      localStorage.setItem(SEEN_KEY, JSON.stringify(arr.slice(-6000)));
    } catch (e) {
      // ignore
    }
  }

  // =========================================================================
  // 參數化出題模板群（每組模板皆能展開數十至數百道自然仿真題）
  // =========================================================================
  const GENERATORS = {
    // -------------------- 1. 國中會考（CAP） --------------------
    cap: [
      // T1: 現在完成式 since vs for
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const city = CITIES[Math.floor(seed / 3) % CITIES.length];
        const isSince = seed % 2 === 0;
        const timeVal = isSince ? YEARS[seed % YEARS.length] : DURATIONS[seed % DURATIONS.length];
        const ans = isSince ? 'since' : 'for';
        return {
          uid: `cap-pp-${s.en}-${city}-${timeVal}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-12',
          sourceLabel: '會考文法｜TW-12 現在完成式 vs 過去簡單式',
          q: `${s.en} has lived in ${city} ______ ${timeVal}.`,
          options: ['since', 'for', 'during', 'in'],
          answer: isSince ? 0 : 1,
          explain: isSince
            ? `後面接「時間點（${timeVal}）」，現在完成式要用 since（自從…以來）。`
            : `後面接「一段時間（${timeVal}）」，現在完成式要用 for（持續…之久）。`
        };
      },
      // T2: 過去式 vs 現在完成式時間副詞判斷
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const pastTimes = ['yesterday', 'last weekend', 'two days ago', 'last month', 'in 2021'];
        const verbs = [
          { v1: 'visit', ing: 'visiting', v2: 'visited', pp: 'visited', obj: 'the night market' },
          { v1: 'buy', ing: 'buying', v2: 'bought', pp: 'bought', obj: 'a new scooter' },
          { v1: 'finish', ing: 'finishing', v2: 'finished', pp: 'finished', obj: 'the science project' },
          { v1: 'watch', ing: 'watching', v2: 'watched', pp: 'watched', obj: 'that baseball game' },
          { v1: 'send', ing: 'sending', v2: 'sent', pp: 'sent', obj: 'the postcard' },
          { v1: 'write', ing: 'writing', v2: 'wrote', pp: 'written', obj: 'a thank-you card' }
        ];
        const v = verbs[Math.floor(seed / 2) % verbs.length];
        const pt = pastTimes[seed % pastTimes.length];
        return {
          uid: `cap-past-${s.en}-${v.v1}-${pt}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-12',
          sourceLabel: '會考文法｜TW-12 現在完成式 vs 過去簡單式',
          q: `${s.en} ______ ${v.obj} ${pt}.`,
          options: [v.v2, `has ${v.pp}`, `is ${v.ing}`, `will ${v.v1}`],
          answer: 0,
          explain: `句尾有明確的過去時間「${pt}」，必須使用過去簡單式 ${v.v2}，不可用現在完成式。`
        };
      },
      // T3: 時間介系詞 in / on / at
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const cases = [
          { phrase: 'Monday morning', ans: 'on', why: '特定某一天的早上／下午／晚上用 on。' },
          { phrase: 'July 15', ans: 'on', why: '特定日期（幾月幾日）用 on。' },
          { phrase: '7:30 a.m.', ans: 'at', why: '精確幾點幾分用 at。' },
          { phrase: 'noon', ans: 'at', why: 'at noon / at night / at midnight 固定用 at。' },
          { phrase: 'October', ans: 'in', why: '單純月份、年份或季節用 in。' },
          { phrase: 'the winter', ans: 'in', why: '季節前面用 in。' },
          { phrase: 'New Year\'s Eve', ans: 'on', why: '特定節日當天（含 Day / Eve）用 on。' },
          { phrase: 'midnight', ans: 'at', why: 'at midnight 是固定時間點搭配。' }
        ];
        const c = cases[seed % cases.length];
        const acts = ['usually arrives', 'has a piano lesson', 'goes jogging', 'meets friends', 'starts work'];
        const act = acts[Math.floor(seed / 3) % acts.length];
        return {
          uid: `cap-prep-${s.en}-${act}-${c.phrase}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-07',
          sourceLabel: '會考文法｜TW-07 介系詞（時間）in / on / at',
          q: `${s.en} ${act} ______ ${c.phrase}.`,
          options: [c.ans, c.ans === 'in' ? 'on' : 'in', c.ans === 'at' ? 'on' : 'at', 'by'],
          answer: 0,
          explain: c.why
        };
      },
      // T4: 連綴動詞 + 形容詞
      (seed) => {
        const items = [
          { subj: 'The beef noodles', verb: 'smell', adj: 'delicious', adv: 'deliciously' },
          { subj: 'Your new idea', verb: 'sounds', adj: 'wonderful', adv: 'wonderfully' },
          { subj: 'This silk scarf', verb: 'feels', adj: 'soft', adv: 'softly' },
          { subj: 'The bubble tea', verb: 'tastes', adj: 'sweet', adv: 'sweetly' },
          { subj: 'The sky tonight', verb: 'looks', adj: 'peaceful', adv: 'peacefully' },
          { subj: 'The fresh mango', verb: 'tastes', adj: 'juicy', adv: 'juicily' },
          { subj: 'Her voice on the phone', verb: 'sounded', adj: 'nervous', adv: 'nervously' },
          { subj: 'The classroom', verb: 'became', adj: 'quiet', adv: 'quietly' }
        ];
        const it = items[seed % items.length];
        const advs = ['really', 'very', 'so', 'quite'];
        const mod = advs[Math.floor(seed / 2) % advs.length];
        return {
          uid: `cap-link-${it.subj}-${mod}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-61',
          sourceLabel: '會考文法｜TW-61 連綴動詞與授與動詞',
          q: `${it.subj} ${it.verb} ${mod} ______.`,
          options: [it.adj, it.adv, `to be ${it.adv}`, `more ${it.adv}`],
          answer: 0,
          explain: `${it.verb} 是連綴動詞，後面必須接形容詞（${it.adj}）修飾主詞，不可接副詞（${it.adv}）。`
        };
      },
      // T5: 授與動詞 to vs for
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const verbs = [
          { v: 'bought', obj: 'a birthday gift', prep: 'for', why: 'buy / make / cook / get 表「為某人」做，改寫用 for。' },
          { v: 'made', obj: 'a warm bento box', prep: 'for', why: 'make sth for sb 固定搭配介系詞 for。' },
          { v: 'cooked', obj: 'chicken soup', prep: 'for', why: 'cook sth for sb 表「為某人煮」，用 for。' },
          { v: 'sent', obj: 'a clear message', prep: 'to', why: 'send / give / show / lend 表「傳遞方向」，改寫用 to。' },
          { v: 'gave', obj: 'a helpful map', prep: 'to', why: 'give sth to sb 固定搭配介系詞 to。' },
          { v: 'showed', obj: 'the travel photos', prep: 'to', why: 'show sth to sb 固定搭配介系詞 to。' },
          { v: 'lent', obj: 'an umbrella', prep: 'to', why: 'lend sth to sb 表借出方向，固定用 to。' }
        ];
        const v = verbs[Math.floor(seed / 2) % verbs.length];
        const targets = ['me', 'his little brother', 'her best friend', 'our neighbor'];
        const t = targets[seed % targets.length];
        return {
          uid: `cap-dative-${s.en}-${v.v}-${t}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-61',
          sourceLabel: '會考文法｜TW-61 連綴動詞與授與動詞',
          q: `${s.en} ${v.v} ${v.obj} ______ ${t} yesterday.`,
          options: [v.prep, v.prep === 'to' ? 'for' : 'to', 'with', 'at'],
          answer: 0,
          explain: v.why
        };
      },
      // T6: 使役動詞 make / let / have + 原形動詞
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const caus = ['made', 'let', 'had'];
        const c = caus[seed % caus.length];
        const actions = [
          { v: 'clean', ing: 'cleaning', tov: 'to clean', past: 'cleaned', rest: 'the classroom after school' },
          { v: 'finish', ing: 'finishing', tov: 'to finish', past: 'finished', rest: 'the homework before dinner' },
          { v: 'wait', ing: 'waiting', tov: 'to wait', past: 'waited', rest: 'outside the office for ten minutes' },
          { v: 'practice', ing: 'practicing', tov: 'to practice', past: 'practiced', rest: 'the speech twice' },
          { v: 'carry', ing: 'carrying', tov: 'to carry', past: 'carried', rest: 'the heavy boxes upstairs' }
        ];
        const a = actions[Math.floor(seed / 3) % actions.length];
        const objs = ['us', 'him', 'her', 'the kids'];
        const o = objs[seed % objs.length];
        return {
          uid: `cap-caus-${s.en}-${c}-${a.v}-${o}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-37',
          sourceLabel: '會考文法｜TW-37 使役動詞與感官動詞',
          q: `${s.en} ${c} ${o} ______ ${a.rest}.`,
          options: [a.v, a.tov, a.ing, a.past],
          answer: 0,
          explain: `使役動詞 ${c} 後面接人（主動做動作）時，必須接原形動詞「${a.v}」，不可加 to。`
        };
      },
      // T7: 不定詞 vs 動名詞（enjoy / practice / avoid / finish / mind vs decide / plan / hope / want）
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const vIngVerbs = ['enjoys', 'practices', 'avoids', 'finished', 'keeps'];
        const toVVerbs = ['decided', 'plans', 'hopes', 'wants', 'promised'];
        const isIng = seed % 2 === 0;
        const mv = isIng ? vIngVerbs[seed % vIngVerbs.length] : toVVerbs[seed % toVVerbs.length];
        const acts = [
          { v: 'read', ing: 'reading', tov: 'to read', s3: 'reads', rest: 'English novels before bed' },
          { v: 'cook', ing: 'cooking', tov: 'to cook', s3: 'cooks', rest: 'healthy meals at home' },
          { v: 'jog', ing: 'jogging', tov: 'to jog', s3: 'jogs', rest: 'in the park every morning' },
          { v: 'study', ing: 'studying', tov: 'to study', s3: 'studies', rest: 'abroad next year' },
          { v: 'take', ing: 'taking', tov: 'to take', s3: 'takes', rest: 'photos along the coast' }
        ];
        const a = acts[Math.floor(seed / 2) % acts.length];
        return {
          uid: `cap-gerund-${s.en}-${mv}-${a.v}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-34',
          sourceLabel: '會考文法｜TW-34 接 to V 還是 V-ing？',
          q: `${s.en} ${mv} ______ ${a.rest}.`,
          options: isIng ? [a.ing, a.tov, a.v, a.s3] : [a.tov, a.ing, a.v, a.s3],
          answer: 0,
          explain: isIng
            ? `動詞 ${mv} 後面固定接動名詞 V-ing（${a.ing}）。`
            : `動詞 ${mv} 表未來意願或計畫，後面固定接不定詞 to V（${a.tov}）。`
        };
      },
      // T8: 附加問句（前肯後否 / 前否後肯 / 否定副詞）
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const patterns = [
          { stem: `${s.en} can speak Japanese, ______?`, ans: `can't ${s.pron}`, w1: `can ${s.pron}`, w2: `doesn't ${s.pron}`, w3: `isn't ${s.pron}`, why: '前句肯定（can），附加問句用否定 can\'t＋代名詞。' },
          { stem: `${s.en} seldom eats fast food, ______?`, ans: `does ${s.pron}`, w1: `doesn't ${s.pron}`, w2: `is ${s.pron}`, w3: `didn't ${s.pron}`, why: 'seldom 表否定，所以附加問句必須用肯定 does＋代名詞！' },
          { stem: `${s.en} has already left, ______?`, ans: `hasn't ${s.pron}`, w1: `doesn't ${s.pron}`, w2: `has ${s.pron}`, w3: `isn't ${s.pron}`, why: '完成式助動詞為 has，前肯後否用 hasn\'t＋代名詞。' },
          { stem: `${s.en} wasn't at the party, ______?`, ans: `was ${s.pron}`, w1: `wasn't ${s.pron}`, w2: `did ${s.pron}`, w3: `is ${s.pron}`, why: '前句否定（wasn\'t），後句用肯定 was＋代名詞。' }
        ];
        const p = patterns[Math.floor(seed / 3) % patterns.length];
        return {
          uid: `cap-tag-${s.en}-${Math.floor(seed / 3) % patterns.length}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-22',
          sourceLabel: '會考文法｜TW-22 附加問句',
          q: p.stem,
          options: [p.ans, p.w1, p.w2, p.w3],
          answer: 0,
          explain: p.why
        };
      },
      // T9: 間接問句（主詞＋動詞不倒裝）
      (seed) => {
        const openers = ['Could you tell me', 'Do you know', 'I wonder', 'Please tell me'];
        const op = openers[seed % openers.length];
        const qs = [
          { ans: 'where the MRT station is', w1: 'where is the MRT station', w2: 'where does the MRT station', w3: 'is where the MRT station' },
          { ans: 'what time the movie starts', w1: 'what time does the movie start', w2: 'what time starts the movie', w3: 'does what time the movie start' },
          { ans: 'why he was late today', w1: 'why was he late today', w2: 'why did he late today', w3: 'was why he late today' },
          { ans: 'how much this jacket costs', w1: 'how much does this jacket cost', w2: 'how much costs this jacket', w3: 'does how much this jacket cost' },
          { ans: 'when the library closes', w1: 'when does the library close', w2: 'when closes the library', w3: 'does when the library close' }
        ];
        const q = qs[Math.floor(seed / 2) % qs.length];
        return {
          uid: `cap-indq-${op}-${q.ans}`,
          track: '國中會考',
          sourceCol: 'tw55',
          sourceId: 'TW-30',
          sourceLabel: '會考文法｜TW-30 間接問句',
          q: `${op} ______${op.startsWith('I ') || op.startsWith('Please') ? '.' : '?'}`,
          options: [q.ans, q.w1, q.w2, q.w3],
          answer: 0,
          explain: '間接問句屬於名詞子句，語序必須是「疑問詞＋主詞＋動詞」，絕對不可倒裝也不加多餘助動詞 do/does/did。'
        };
      }
    ],

    // -------------------- 2. 高中學測（GSAT） --------------------
    gsat: [
      // T1: 分詞構句（主動 V-ing vs 被動 p.p.）
      (seed) => {
        const cases = [
          { q: '______ from the top of Taipei 101, the city looks like a sea of lights.', ans: 'Seen', w: ['Seeing', 'To see', 'Saw'], why: '主詞 the city 是「被看」，故用過去分詞 Seen。' },
          { q: '______ by the loud thunder, the puppy hid under the sofa.', ans: 'Frightened', w: ['Frightening', 'Frighten', 'Having frighten'], why: '主詞 the puppy 是「被嚇到」，表示被動狀態用 Frightened。' },
          { q: '______ all her homework, Emily went out for bubble tea.', ans: 'Having finished', w: ['Finished', 'Finish', 'Being finished'], why: '主詞 Emily 主動完成且動作發生在主要動詞之前，用 Having finished。' },
          { q: '______ in 1920, the historic museum still attracts thousands of tourists.', ans: 'Built', w: ['Building', 'Having built', 'To build'], why: '主詞 the historic museum 是「被建造」，用過去分詞 Built。' },
          { q: '______ along the river, Jason ran into his junior high school teacher.', ans: 'Walking', w: ['Walked', 'Walk', 'Being walked'], why: '主詞 Jason 是主動「散步」，故用現在分詞 Walking。' },
          { q: '______ enough sleep, the athlete felt energetic during the final match.', ans: 'Getting', w: ['Got', 'Gotten', 'Being got'], why: '主詞 the athlete 主動獲得充足睡眠，用現在分詞 Getting。' },
          { q: '______ in simple English, this guidebook is easy for beginners to read.', ans: 'Written', w: ['Writing', 'Write', 'Having written'], why: '主詞 this guidebook 是「被寫成」，用過去分詞 Written。' }
        ];
        const c = cases[seed % cases.length];
        return {
          uid: `gsat-part-${seed % cases.length}-${Math.floor(seed / cases.length) % 3}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: 'TW-36',
          sourceLabel: '學測文法｜TW-36 分詞構句',
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      },
      // T2: 否定副詞倒裝（Never / Rarely / Not only / Little）
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const forms = [
          { q: `Never ______ ${mid(s.en)} seen such a breathtaking sunset before.`, ans: 'has', w: ['did', 'is', 'was'], why: 'Never 放句首引發倒裝，後面有過去分詞 seen，故用助動詞 has。' },
          { q: `Rarely ______ ${mid(s.en)} complain about working overtime.`, ans: 'does', w: ['is', 'has', 'was'], why: 'Rarely 放句首倒裝，原形動詞 complain 需搭配現在式助動詞 does。' },
          { q: `Little ______ ${mid(s.en)} realize how important that decision was.`, ans: 'did', w: ['was', 'has', 'does'], why: '句尾為過去式 was，Little 放句首倒裝搭配原形 realize 需用 did。' },
          { q: `Not only ______ ${mid(s.en)} pass the exam, but ${s.pron} also won a scholarship.`, ans: 'did', w: ['was', 'has', 'does'], why: '後句為過去式 won，Not only 放句首倒裝接原形 pass 需用 did。' }
        ];
        const f = forms[Math.floor(seed / 3) % forms.length];
        return {
          uid: `gsat-inv-${s.en}-${Math.floor(seed / 3) % forms.length}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: 'TW-43',
          sourceLabel: '學測文法｜TW-43 倒裝句',
          q: f.q,
          options: [f.ans, ...f.w],
          answer: 0,
          explain: f.why
        };
      },
      // T3: 關係代名詞（介系詞 + which / 逗號後非限定不用 that / whose）
      (seed) => {
        const cases = [
          { q: 'This is the small cafe in ______ we celebrated our graduation.', ans: 'which', w: ['that', 'where', 'what'], why: '介系詞 in 後面指事物時只能用 which，絕不可用 that 或 where。' },
          { q: 'My uncle, ______ lives in Kaohsiung, is a marine biologist.', ans: 'who', w: ['that', 'whom', 'which'], why: '非限定關係子句（有逗號）絕不可用 that，先行詞是人且當主詞用 who。' },
          { q: 'I met a designer ______ portfolio won an international award.', ans: 'whose', w: ['who', 'which', 'that'], why: '後面直接接名詞 portfolio 表「她的作品集」，所有格關係代名詞用 whose。' },
          { q: 'She apologized for ______ she had said during the heated argument.', ans: 'what', w: ['that', 'which', 'who'], why: '前面沒有先行詞，用複合關代 what（= the thing that）。' },
          { q: 'The hotel ______ we stayed last summer has been renovated.', ans: 'where', w: ['which', 'that', 'what'], why: '子句 we stayed 已完整（stay 為不及物動詞），缺地點副詞故用關係副詞 where。' },
          { q: 'He missed the train, ______ made him thirty minutes late for the interview.', ans: 'which', w: ['that', 'what', 'who'], why: '逗號後代表前面整件事的關代只能用 which，不可用 that。' }
        ];
        const c = cases[seed % cases.length];
        return {
          uid: `gsat-rel-${seed % cases.length}-${Math.floor(seed / cases.length) % 2}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: 'TW-28',
          sourceLabel: '學測文法｜TW-28 關係代名詞與非限定用法',
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      },
      // T4: 假設語氣（與過去事實相反 / Had + S + p.p. / If I were）
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const forms = [
          { q: `If ${mid(s.en)} had left ten minutes earlier, ${s.pron} ______ the express train.`, ans: 'would have caught', w: ['would catch', 'will catch', 'caught'], why: '與過去事實相反的假設語氣：If + had + p.p., S + would have + p.p.。' },
          { q: `______ ${mid(s.en)} known about the typhoon warning, ${s.pron} would have canceled the hike.`, ans: 'Had', w: ['If', 'Were', 'Should'], why: '省略 if 的過去假設倒裝句：Had + S + p.p., S + would have + p.p.。' },
          { q: `${s.en} wishes ${s.pron} ______ more time to travel around Europe right now.`, ans: 'had', w: ['has', 'will have', 'have'], why: 'wish 表「與現在事實相反的願望」，子句動詞退一步用過去式 had。' },
          { q: `If I ______ in ${s.poss} shoes, I would accept the internship offer immediately.`, ans: 'were', w: ['am', 'will be', 'have been'], why: '與現在事實相反的假設語氣，be 動詞正式考題一律用 were。' }
        ];
        const f = forms[Math.floor(seed / 3) % forms.length];
        return {
          uid: `gsat-cond-${s.en}-${Math.floor(seed / 3) % forms.length}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: 'TW-42',
          sourceLabel: '學測文法｜TW-42 假設語氣與 wish',
          q: f.q,
          options: [f.ans, ...f.w],
          answer: 0,
          explain: f.why
        };
      },
      // T5: 轉折詞詞性對照（Although vs Despite / Because vs Because of / However）
      (seed) => {
        const cases = [
          { q: '______ the heavy rain, the outdoor concert still went on as planned.', ans: 'Despite', w: ['Although', 'Even though', 'However'], why: '後面是名詞片語 the heavy rain（無動詞），必須用介系詞 Despite。' },
          { q: '______ it rained heavily all afternoon, the runners refused to give up.', ans: 'Although', w: ['Despite', 'In spite of', 'Because of'], why: '後面是完整子句（有主詞 it 與動詞 rained），必須用從屬連接詞 Although。' },
          { q: 'The project was delayed; ______, the final quality exceeded everyone\'s expectations.', ans: 'however', w: ['although', 'despite', 'because'], why: '分號後接逗號的位置需要轉折副詞 however（不可用連接詞 although）。' },
          { q: 'The flight was canceled ______ the dense fog at the airport.', ans: 'due to', w: ['because', 'since', 'although'], why: '後面為名詞片語 the dense fog，需用介系詞片語 due to / because of。' },
          { q: '______ hard she tried, she could not open the rusted jar lid.', ans: 'However', w: ['Whatever', 'Although', 'Despite'], why: '修飾形容詞或副詞（hard）表「無論多麼…」，必須用 However（= No matter how）。' }
        ];
        const c = cases[seed % cases.length];
        return {
          uid: `gsat-trans-${seed % cases.length}-${Math.floor(seed / cases.length) % 2}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: 'TW-53',
          sourceLabel: '學測文法｜TW-53 轉折詞與連接詞',
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      },
      // T6: 魔鬼考點（it / as / 複合關代 / 部分否定）
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const cases = [
          { id: 'TW-56', q: `${s.en} finds ______ difficult to wake up early on cold winter mornings.`, ans: 'it', w: ['that', 'this', 'what'], why: 'find / make / consider + 虛受詞 it + 形容詞 + to V 是學測超高頻句型，虛受詞只能用 it。' },
          { id: 'TW-58', q: `Young ______ ${mid(s.en)} is, ${s.pron} handles international clients with great confidence.`, ans: 'as', w: ['although', 'despite', 'while'], why: '「形容詞／名詞 + as + S + V」為表讓步的倒裝句型（= Although S is young）。' },
          { id: 'TW-62', q: `______ finishes the puzzle first will receive a special prize.`, ans: 'Whoever', w: ['No matter who', 'Whomever', 'Anyone'], why: '空格引導名詞子句當整句的主詞，只能用複合關代 Whoever，不可用只能引導副詞子句的 No matter who。' },
          { id: 'TW-60', q: `Not all of the applicants passed the interview; some of them ______ still waiting for feedback.`, ans: 'are', w: ['is', 'was', 'has'], why: 'Not all 是「部分否定（並非全部）」，複數 some of them 搭配複數動詞 are。' },
          { id: 'TW-63', q: `The science teacher explained that light ______ much faster than sound.`, ans: 'travels', w: ['traveled', 'was traveling', 'had traveled'], why: '「光速比音速快」是永恆不變的客觀真理，即使主要動詞為過去式 explained，子句仍維持現在簡單式 travels。' }
        ];
        const c = cases[Math.floor(seed / 2) % cases.length];
        return {
          uid: `gsat-trap-${s.en}-${c.id}`,
          track: '高中學測',
          sourceCol: 'tw55',
          sourceId: c.id,
          sourceLabel: `學測魔鬼考點｜${c.id}`,
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      }
    ],

    // -------------------- 3. GEPT 全民英檢 --------------------
    gept: [
      // T1: GEPT 初級／中級高頻片語動詞
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const pvs = [
          { q: `${s.en} had to ______ the meeting until Friday because of a sudden client visit.`, ans: 'put off', w: ['put on', 'put out', 'put up'], why: 'put off = 延期（postpone），為 GEPT 中級超高頻片語。' },
          { q: `We ______ milk this morning, so please buy a carton on your way home.`, ans: 'ran out of', w: ['ran into', 'ran over', 'ran away'], why: 'run out of = 用完、耗盡。' },
          { q: `Could you please ______ this application form and hand it to the front desk?`, ans: 'fill out', w: ['fill up', 'fall behind', 'figure out'], why: 'fill out / fill in a form = 填寫表格。' },
          { q: `${s.en} ______ the job offer in another city because ${s.pron} wanted to stay near family.`, ans: 'turned down', w: ['turned up', 'turned on', 'turned into'], why: 'turn down = 婉拒（邀約、錄取通知）。' },
          { q: `It took our team three hours to ______ what caused the system crash.`, ans: 'figure out', w: ['give up', 'show up', 'take off'], why: 'figure out = 弄清楚、找出原因。' },
          { q: `${s.en} is really looking forward to ______ ${s.poss} cousins during Lunar New Year.`, ans: 'seeing', w: ['see', 'saw', 'be seen'], why: 'look forward to 的 to 是介系詞，後面一定要接 V-ing（seeing）。' }
        ];
        const p = pvs[Math.floor(seed / 2) % pvs.length];
        return {
          uid: `gept-pv-${s.en}-${p.ans}`,
          track: 'GEPT 全民英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-10',
          sourceLabel: 'GEPT 中級｜EX-10 高頻片語與子句考點',
          q: p.q,
          options: [p.ans, ...p.w],
          answer: 0,
          explain: p.why
        };
      },
      // T2: GEPT 中級中譯英／常見語病句型
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const items = [
          { q: `It ______ ${mid(s.en)} forty minutes to commute to the office by MRT every day.`, ans: 'takes', w: ['spends', 'costs', 'uses'], why: '虛主詞 It 當主詞表「花時間做某事」固定用 It takes + 人 + 時間 + to V。' },
          { q: `${s.en} ______ two hours practicing English speaking every weekend.`, ans: 'spends', w: ['takes', 'costs', 'pays'], why: '「人」當主詞且後接 V-ing，花時間必須用 spend（人 + spend + 時間 + V-ing）。' },
          { q: `The newly renovated library is well worth ______.`, ans: 'visiting', w: ['to visit', 'visited', 'visit'], why: 'be worth + V-ing（值得…）是 GEPT 中級與中高級必考慣用語，不可接 to V。' },
          { q: `${s.en} is used to ______ early for morning workouts now.`, ans: 'getting up', w: ['get up', 'got up', 'gets up'], why: 'be used to + V-ing 表「現在習慣於…」；used to + 原形 V 才是「過去曾經」。' },
          { q: `No sooner had ${mid(s.en)} arrived at the station ______ the train departed.`, ans: 'than', w: ['when', 'then', 'that'], why: 'No sooner ... than（一…就…）是 GEPT 中高級必考固定搭配。' }
        ];
        const it = items[Math.floor(seed / 2) % items.length];
        return {
          uid: `gept-tr-${s.en}-${it.ans}`,
          track: 'GEPT 全民英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-12',
          sourceLabel: 'GEPT 中級｜EX-12 中譯英高頻句型',
          q: it.q,
          options: [it.ans, ...it.w],
          answer: 0,
          explain: it.why
        };
      },
      // T3: GEPT 易混淆字與情態動詞
      (seed) => {
        const pl = SUBJECTS_PL[seed % SUBJECTS_PL.length];
        const cases = [
          { q: `${pl.en} ______ bring umbrellas today because the weather forecast says it will be sunny all day.`, ans: "don't have to", w: ["mustn't", "can't", 'had better not to'], why: "don't have to = 不必；mustn't 是「嚴格禁止」，語意完全不同。" },
          { q: `Passengers ______ smoke anywhere inside the high-speed rail station.`, ans: "mustn't", w: ["don't have to", "needn't", 'should'], why: "法規嚴格禁止使用 mustn't（不准）。" },
          { q: `${pl.en} were deeply ______ by the documentary about ocean conservation.`, ans: 'moved', w: ['moving', 'move', 'movement'], why: '描述「人感到感動」用過去分詞 moved；moving 是「令人感動的」。' },
          { q: `Could you ______ me your charger? My phone battery is almost dead.`, ans: 'lend', w: ['borrow', 'rent', 'bring'], why: '「借出去給某人」用 lend + 人 + 物；borrow 是「借進來」。' },
          { q: `The price of fresh vegetables has ______ sharply after the typhoon.`, ans: 'risen', w: ['raised', 'aroused', 'rose'], why: 'rise 為不及物動詞（價格自己上漲），完成式用 has risen；raise 必須接人或物作受詞。' }
        ];
        const c = cases[Math.floor(seed / 2) % cases.length];
        return {
          uid: `gept-conf-${pl.en}-${c.ans}`,
          track: 'GEPT 全民英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-03',
          sourceLabel: 'GEPT 實戰｜EX-03 詞彙與結構高頻考點',
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      }
    ],

    // -------------------- 4. 劍橋英檢（KET / PET / FCE / CAE） --------------------
    cambridge: [
      // T1: Use of English Part 1 — Collocations 動詞名詞搭配
      (seed) => {
        const s = SUBJECTS_3S[seed % SUBJECTS_3S.length];
        const colls = [
          { q: `It is still too early to ______ a firm conclusion from the initial survey.`, ans: 'draw', w: ['do', 'build', 'put'], why: 'draw a conclusion（得出結論）是劍橋 FCE/CAE 必考固定搭配詞。' },
          { q: `After three hours of negotiation, both sides finally ______ a consensus.`, ans: 'reached', w: ['arrived', 'got', 'did'], why: 'reach a consensus / an agreement（達成共識／協議）固定用 reach。' },
          { q: `The charity campaign aims to ______ awareness of plastic pollution.`, ans: 'raise', w: ['rise', 'lift', 'grow'], why: 'raise awareness（提高意識）固定用及物動詞 raise。' },
          { q: `${s.en} worked late to make sure the team would ______ the tight deadline.`, ans: 'meet', w: ['catch', 'touch', 'reach'], why: 'meet a deadline / meet expectations（趕上期限／符合期待）固定用 meet。' },
          { q: `Extreme weather events ______ a serious threat to coastal agriculture.`, ans: 'pose', w: ['make', 'do', 'give'], why: 'pose a threat / risk（構成威脅）是劍橋高階核心搭配詞。' },
          { q: `${s.en} paid close ______ to every detail in the contract before signing.`, ans: 'attention', w: ['notice', 'focus', 'care'], why: 'pay close attention to（密切注意）固定搭配 attention。' }
        ];
        const c = colls[Math.floor(seed / 2) % colls.length];
        return {
          uid: `cam-uoe1-${s.en}-${c.ans}`,
          track: '劍橋英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-33',
          sourceLabel: '劍橋 FCE/CAE｜EX-33 Use of English Part 1 搭配詞',
          q: c.q,
          options: [c.ans, ...c.w],
          answer: 0,
          explain: c.why
        };
      },
      // T2: Use of English Part 3 — Word Formation 字形變化
      (seed) => {
        const forms = [
          { base: 'DECIDE', q: 'Making the right career ______ requires careful self-reflection. (DECIDE)', ans: 'decision', w: ['decisive', 'decided', 'decisively'], why: '冠詞 the 與形容詞 right career 後需要名詞形式 decision。' },
          { base: 'RELY', q: 'Public transportation in Taipei is remarkably ______ and clean. (RELY)', ans: 'reliable', w: ['reliance', 'relying', 'reliably'], why: 'be 動詞＋副詞 remarkably 後需要形容詞 reliable（可靠的）。' },
          { base: 'SUCCESS', q: 'The research team ______ launched the satellite on their first attempt. (SUCCESS)', ans: 'successfully', w: ['successful', 'success', 'succeed'], why: '修飾動詞 launched 需要副詞 successfully。' },
          { base: 'FORTUNE', q: '______, the sudden rainstorm forced the organizers to cancel the marathon. (FORTUNE)', ans: 'Unfortunately', w: ['Fortunately', 'Unfortunate', 'Fortune'], why: '句首逗號前修飾整句，且語意為遺憾（取消比賽），需用否定副詞 Unfortunately。' },
          { base: 'SOLVE', q: 'Engineers are looking for a cost-effective ______ to the battery issue. (SOLVE)', ans: 'solution', w: ['solvable', 'solving', 'solved'], why: '不定冠詞 a + 形容詞 cost-effective 後接單數名詞 solution。' },
          { base: 'COMFORT', q: 'The waiting room chairs were so ______ that many passengers preferred standing. (COMFORT)', ans: 'uncomfortable', w: ['comfortable', 'comfortably', 'comfort'], why: '由「寧可站著」可知椅子不舒服，需加否定字首 un- 成 uncomfortable。' },
          { base: 'RESPONSIBLE', q: 'Every manager must take full ______ for the safety of their team. (RESPONSIBLE)', ans: 'responsibility', w: ['responsible', 'responsibly', 'irresponsible'], why: '形容詞 full 後面需要名詞 responsibility（責任）。' }
        ];
        const f = forms[seed % forms.length];
        return {
          uid: `cam-uoe3-${f.base}-${Math.floor(seed / forms.length) % 2}`,
          track: '劍橋英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-35',
          sourceLabel: '劍橋 FCE/CAE｜EX-35 Use of English Part 3 字形變化',
          q: f.q,
          options: [f.ans, ...f.w],
          answer: 0,
          explain: f.why
        };
      },
      // T3: Use of English Part 4 — Key Word Transformation 關鍵字改寫
      (seed) => {
        const kwts = [
          {
            q: '【關鍵字改寫 WISH】I regret not taking her advice. → I ______ her advice.',
            ans: 'wish I had taken',
            w: ['wish I took', 'wish to take', 'wish I would take'],
            why: '對「過去」的懊悔用 wish + S + had + p.p.（wish I had taken）。'
          },
          {
            q: '【關鍵字改寫 USED】It was hard at first, but now I find driving on the left normal. → Now I ______ on the left.',
            ans: 'am used to driving',
            w: ['used to drive', 'am used to drive', 'get used to drive'],
            why: '表「現在已習慣某事」用 be used to + V-ing（am used to driving）。'
          },
          {
            q: '【關鍵字改寫 SPITE】Although the tickets were expensive, the show sold out. → In ______ expensive, the show sold out.',
            ans: 'spite of the tickets being',
            w: ['spite of the tickets were', 'spite that the tickets were', 'spite for the tickets being'],
            why: 'In spite of 是介系詞片語，後面必須接名詞或動名詞結構（the tickets being）。'
          },
          {
            q: '【關鍵字改寫 BEEN】It is five years since I last saw my cousin. → I ______ my cousin for five years.',
            ans: 'have not seen',
            w: ['did not see', 'had not seen', 'do not see'],
            why: 'It is + 時間 + since + 過去式 ＝ S + have/has not + p.p. + for + 時間。'
          },
          {
            q: '【關鍵字改寫 POINT】There is no reason to complain about the weather. → There is ______ about the weather.',
            ans: 'no point in complaining',
            w: ['no point to complain', 'not point in complaining', 'no point for complain'],
            why: 'There is no point (in) + V-ing（做某事沒有意義）是劍橋 FCE Part 4 超高頻改寫句型。'
          },
          {
            q: '【關鍵字改寫 MUST】I am sure Kevin forgot his keys at home. → Kevin ______ his keys at home.',
            ans: 'must have forgotten',
            w: ['must forget', 'should have forgotten', 'can have forgotten'],
            why: '對「過去事情」的高度肯定推測用 must have + p.p.。'
          }
        ];
        const k = kwts[seed % kwts.length];
        return {
          uid: `cam-uoe4-${seed % kwts.length}-${Math.floor(seed / kwts.length) % 2}`,
          track: '劍橋英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-36',
          sourceLabel: '劍橋 FCE/CAE｜EX-36 Key Word Transformation 關鍵字改寫',
          q: k.q,
          options: [k.ans, ...k.w],
          answer: 0,
          explain: k.why
        };
      },
      // T4: Open Cloze 功能字（PET / FCE Part 2）
      (seed) => {
        const opens = [
          { q: 'We brought extra jackets in ______ it gets chilly in the mountains.', ans: 'case', w: ['time', 'order', 'fact'], why: 'in case（以防萬一）是 PET / FCE Open Cloze 必考功能字。' },
          { q: 'You can borrow my laptop as ______ as you return it before Monday.', ans: 'long', w: ['far', 'well', 'soon'], why: 'as long as（只要）表條件。' },
          { q: 'The museum is open daily, ______ from Mondays when it closes for maintenance.', ans: 'apart', w: ['except', 'besides', 'instead'], why: 'apart from（除了…之外），注意 except 後不接 from。' },
          { q: 'Not ______ did they finish ahead of schedule, they also saved 15% of the budget.', ans: 'only', w: ['just', 'merely', 'even'], why: 'Not only + 倒裝, ... also ... 為 Open Cloze 高頻結構。' },
          { q: 'She speaks English so fluently ______ everyone assumed she grew up in Canada.', ans: 'that', w: ['which', 'as', 'than'], why: 'so + 副詞/形容詞 + that（如此…以致於…）。' },
          { q: 'Whether you succeed or not depends entirely ______ how consistently you practice.', ans: 'on', w: ['in', 'at', 'of'], why: 'depend on（取決於）固定搭配介系詞 on。' }
        ];
        const o = opens[seed % opens.length];
        return {
          uid: `cam-uoe2-${o.ans}-${seed % opens.length}`,
          track: '劍橋英檢',
          sourceCol: 'exam40',
          sourceId: 'EX-34',
          sourceLabel: '劍橋 PET/FCE｜EX-34 Open Cloze 功能字大補帖',
          q: o.q,
          options: [o.ans, ...o.w],
          answer: 0,
          explain: o.why
        };
      }
    ]
  };

  // =========================================================================
  // 題庫組裝：把模板題與 413 張心智圖例句題全部展開，依「題目文字」去重
  // （同一份考卷、以及「已出過」紀錄都用題目文字判斷，不會再出現一模一樣的題目）
  // =========================================================================
  function textKey(qText) {
    const norm = String(qText || '').toLowerCase().replace(/\s+/g, ' ').trim();
    let h = 5381;
    for (let i = 0; i < norm.length; i++) h = ((h << 5) + h + norm.charCodeAt(i)) | 0;
    return 'q' + (h >>> 0).toString(36) + norm.length.toString(36);
  }

  const TEMPLATE_SEED_RANGE = 2400;

  // 干擾選項：同一類功能字互相干擾（介系詞配介系詞、連接詞配連接詞……）
  const WORD_CLASSES = [
    ['in', 'on', 'at', 'by', 'for', 'with', 'from', 'to', 'of', 'about', 'into', 'during', 'until', 'through', 'over', 'under', 'between', 'among', 'without', 'within', 'across', 'along', 'toward', 'against'],
    ['although', 'though', 'because', 'since', 'while', 'unless', 'if', 'whereas', 'once', 'as soon as', 'so that', 'even though', 'as long as', 'in case', 'before', 'after', 'when'],
    ['however', 'therefore', 'moreover', 'nevertheless', 'otherwise', 'instead', 'meanwhile', 'furthermore', 'besides', 'thus'],
    ['despite', 'in spite of', 'because of', 'due to', 'instead of', 'thanks to', 'according to'],
    ['who', 'whom', 'whose', 'which', 'that', 'what', 'where', 'when', 'why', 'how', 'whoever', 'whatever', 'whichever'],
    ['can', 'could', 'may', 'might', 'must', 'should', 'would', 'will', 'shall', 'have to', 'had better', 'ought to', 'need to', 'used to'],
    ['is', 'am', 'are', 'was', 'were', 'be', 'been', 'being', 'has', 'have', 'had', 'do', 'does', 'did'],
    ['a', 'an', 'the', 'some', 'any', 'much', 'many', 'few', 'a few', 'little', 'a little', 'each', 'every', 'both', 'either', 'neither']
  ];
  // 可以互換、同時成立的字不能互當干擾選項
  const INTERCHANGEABLE = [
    ['a', 'an'], ['which', 'that'], ['who', 'that'], ['who', 'whom'], ['although', 'though', 'even though'],
    ['because', 'since'], ['must', 'have to'], ['may', 'might', 'could'], ['will', 'shall'],
    ['while', 'whereas'], ['however', 'nevertheless'], ['despite', 'in spite of'],
    ['because of', 'due to'], ['moreover', 'furthermore', 'besides'], ['therefore', 'thus'],
    ['a few', 'some'], ['a little', 'some'], ['when', 'once', 'as soon as', 'after'],
    ['since', 'as', 'now that', 'because'], ['if', 'as long as'], ['can', 'could'], ['should', 'ought to']
  ];
  const FALLBACK_DISTRACTORS = ['since', 'during', 'although', 'despite', 'unless', 'which', 'whose', 'must', 'would'];

  function wordShape(token) {
    const t = token.toLowerCase();
    if (/ing$/.test(t)) return 'ing';
    if (/ed$/.test(t)) return 'ed';
    if (/ly$/.test(t)) return 'ly';
    if (/(tion|sion|ment|ness|ity)$/.test(t)) return 'noun';
    return 'other';
  }

  // ---- 依答案本身變化詞形來出錯誤選項（parked → parking / to park / park），最像真正的文法考題 ----
  const IRREGULAR = [
    'be was were been being is are am', 'go went gone going goes', 'take took taken taking takes',
    'give gave given giving gives', 'get got gotten getting gets', 'make made making makes',
    'do did done doing does', 'have had having has', 'see saw seen seeing sees', 'come came coming comes',
    'know knew known knowing knows', 'think thought thinking thinks', 'tell told telling tells',
    'say said saying says', 'find found finding finds', 'leave left leaving leaves', 'feel felt feeling feels',
    'bring brought bringing brings', 'buy bought buying buys', 'catch caught catching catches',
    'teach taught teaching teaches', 'write wrote written writing writes', 'speak spoke spoken speaking speaks',
    'break broke broken breaking breaks', 'choose chose chosen choosing chooses', 'eat ate eaten eating eats',
    'drink drank drunk drinking drinks', 'begin began begun beginning begins', 'swim swam swum swimming swims',
    'run ran running runs', 'sit sat sitting sits', 'stand stood standing stands', 'lose lost losing loses',
    'meet met meeting meets', 'pay paid paying pays', 'send sent sending sends', 'spend spent spending spends',
    'build built building builds', 'keep kept keeping keeps', 'sleep slept sleeping sleeps',
    'hold held holding holds', 'read reading reads', 'put putting puts', 'cut cutting cuts', 'let letting lets',
    'set setting sets', 'hit hitting hits', 'cost costing costs', 'shut shutting shuts', 'hurt hurting hurts',
    'fall fell fallen falling falls', 'forget forgot forgotten forgetting forgets', 'grow grew grown growing grows',
    'drive drove driven driving drives', 'ride rode ridden riding rides', 'rise rose risen rising rises',
    'wear wore worn wearing wears', 'steal stole stolen stealing steals', 'fly flew flown flying flies',
    'draw drew drawn drawing draws', 'show showed shown showing shows', 'hear heard hearing hears',
    'win won winning wins', 'sell sold selling sells', 'understand understood understanding understands',
    'lie lay lain lying lies', 'lay laid laying lays', 'hide hid hidden hiding hides', 'shake shook shaken shaking shakes'
  ].map((l) => l.split(' '));
  const NOT_VERB_FORMS = new Set(['during', 'nothing', 'something', 'anything', 'everything', 'morning', 'evening', 'ceiling', 'building', 'interesting', 'boring', 'amazing', 'exciting', 'thing', 'king', 'ring', 'sing', 'bring', 'spring', 'string', 'need', 'speed', 'seed', 'feed', 'indeed', 'red', 'bed', 'bus', 'yes', 'this', 'his', 'is', 'was', 'has', 'us', 'as', 'its', 'less', 'news', 'always', 'perhaps', 'series', 'species', 'physics', 'economics']);

  let VOCAB = null;
  function getVocab() {
    if (VOCAB) return VOCAB;
    VOCAB = new Set();
    const add = (str) => String(str || '').toLowerCase().replace(/==/g, '').split(/[^a-z']+/).forEach((w) => w && VOCAB.add(w));
    [window.MINDMAP_DATA, window.TW_MINDMAP_DATA, window.EXAM_MINDMAP_DATA].forEach((data) => {
      Object.values(data || {}).forEach((m) => {
        (m.branches || []).forEach((b) => (b.examples || []).forEach((ex) => add(ex.en)));
        if (m.mistake) { add(m.mistake.right); add(m.mistake.wrong); }
      });
    });
    IRREGULAR.forEach((forms) => forms.forEach((f) => VOCAB.add(f)));
    return VOCAB;
  }

  function possibleBases(w) {
    const out = new Set([w]);
    const add = (b) => { if (b && b.length >= 2) out.add(b); };
    if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w) && !/ss$/.test(w)) add(w.slice(0, -1));
    if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (/([^aeiou])\1ed$/.test(w)) add(w.slice(0, -3)); }
    if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (/([^aeiou])\1ing$/.test(w)) add(w.slice(0, -4)); if (/ying$/.test(w)) add(w.slice(0, -4) + 'ie'); }
    return Array.from(out);
  }

  // 回傳同一個字的其他詞形（只留資料裡真的出現過的拼法，避免造出錯字）
  function wordForms(word) {
    const w = word.toLowerCase();
    if (NOT_VERB_FORMS.has(w) || !/^[a-z]+$/.test(w) || w.length < 3) return { forms: [], base: null };
    const vocab = getVocab();
    const irr = IRREGULAR.find((forms) => forms.includes(w));
    if (irr) return { forms: irr.filter((f) => f !== w), base: irr[0] };
    let best = null;
    for (const b of possibleBases(w)) {
      if (!vocab.has(b) && b !== w) continue;
      const last = b.slice(-1);
      const cands = [
        b, b + 's', b + 'es', b.replace(/y$/, 'ies'), b + 'ed', b + 'd', b.replace(/y$/, 'ied'), b + last + 'ed',
        b + 'ing', b.replace(/e$/, 'ing'), b + last + 'ing', b.replace(/ie$/, 'ying')
      ].filter((c) => c !== w && vocab.has(c));
      const uniq = Array.from(new Set(cands));
      if (!best || uniq.length > best.forms.length) best = { forms: uniq, base: b };
    }
    if (!best || !best.forms.length) return { forms: [], base: null };
    // 看起來是動詞（有 -ing 或 -ed 形）才加 to + 原形
    const looksVerb = [w, ...best.forms].some((f) => /(ing|ed)$/.test(f)) && vocab.has(best.base);
    return { forms: best.forms, base: looksVerb ? best.base : null };
  }

  // 空格前若是 like / love / start 這類「接 to V 或 V-ing 都對」的字，就不能拿另一種當錯誤選項
  const BOTH_TO_AND_ING = /\b(like|likes|liked|love|loves|loved|hate|hates|hated|start|starts|started|begin|begins|began|continue|continues|continued|prefer|prefers|preferred)\s*$/i;

  function morphVariants(ans, sentence) {
    const origWords = ans.split(/\s+/);
    const before = sentence.split('______')[0] || '';
    const bothOk = BOTH_TO_AND_ING.test(before.trim());
    const variants = [];
    origWords.forEach((ow, wi) => {
      const lw = ow.toLowerCase();
      if (WORD_CLASSES.some((c) => c.includes(lw))) return;
      const { forms, base } = wordForms(ow);
      const cap = /^[A-Z]/.test(ow);
      const allCaps = ow.length > 1 && ow === ow.toUpperCase();
      const fix = (f) => (allCaps ? f.toUpperCase() : cap ? f.charAt(0).toUpperCase() + f.slice(1) : f);
      forms.forEach((f) => {
        if (bothOk && (/ing$/.test(f) || /ing$/.test(lw))) return;
        const v = origWords.slice();
        v[wi] = fix(f);
        variants.push(v.join(' '));
      });
      // 「to + 原形」只加在答案的第一個字（parked outside → to park outside）
      if (base && wi === 0 && !bothOk && origWords[0].toLowerCase() !== 'to') {
        const v = origWords.slice();
        v[0] = cap ? 'To ' + base : 'to ' + base;
        variants.push(v.join(' '));
      }
    });
    // 答案以 to 開頭（to travel）→ 去掉 to 或改成 -ing
    if (origWords.length >= 2 && origWords[0].toLowerCase() === 'to') {
      const rest = origWords.slice(1);
      const { forms } = wordForms(rest[0]);
      variants.push(rest.join(' '));
      if (!bothOk) forms.filter((f) => /ing$/.test(f)).forEach((f) => variants.push([f, ...rest.slice(1)].join(' ')));
    }
    return Array.from(new Set(variants)).filter((v) => v.toLowerCase() !== ans.toLowerCase());
  }

  function pickDistractors(ans, sentence, sameMapTokens, globalTokens, globalOriginal) {
    const ansL = ans.toLowerCase();
    const sentL = ' ' + sentence.toLowerCase().replace(/[^a-z'\s-]/g, ' ').replace(/\s+/g, ' ') + ' ';
    const banned = new Set([ansL]);
    INTERCHANGEABLE.forEach((grp) => {
      if (grp.includes(ansL)) grp.forEach((w) => banned.add(w));
    });
    const ok = (w) => {
      const wl = w.toLowerCase();
      if (banned.has(wl)) return false;
      if (sameMapTokens.has(wl)) return false; // 同一張圖的考點字常常也說得通，不拿來當錯誤選項
      if (sentL.includes(` ${wl} `)) return false;
      // 拼出「as as」「little little」「a an」這種一看就錯的組合不算好選項
      const parts = wl.split(/\s+/);
      for (let i = 1; i < parts.length; i += 1) {
        if (parts[i] === parts[i - 1]) return false;
        if (/^(a|an|the)$/.test(parts[i]) && /^(a|an|the|few|either|every|much|many|some)$/.test(parts[i - 1])) return false;
      }
      if (/\bto (not )?to\b/.test(wl)) return false;
      const fullL = sentL.replace(/ _+ /, ` ${wl} `);
      if (/ (\w+) \1 /.test(fullL)) return false;
      return true;
    };

    let pool = [];
    const cls = WORD_CLASSES.find((c) => c.includes(ansL));
    if (cls) {
      pool = shuffle(cls.filter(ok));
    } else {
      // 片語答案：把其中的功能字換成同類字（must wear → should wear / can wear），最像真正考題
      const words = ansL.split(/\s+/);
      const origWords = ans.split(/\s+/);
      const variants = [];
      words.forEach((w, wi) => {
        const c = WORD_CLASSES.find((cl) => cl.includes(w));
        if (!c || words.length === 1) return;
        const bannedHere = new Set([w]);
        INTERCHANGEABLE.forEach((grp) => {
          if (grp.includes(w)) grp.forEach((x) => bannedHere.add(x));
        });
        c.filter((x) => !bannedHere.has(x)).forEach((x) => {
          const v = origWords.length === words.length ? origWords.slice() : words.slice();
          v[wi] = x;
          variants.push(v.join(' '));
        });
      });
      const morph = morphVariants(ans, sentence).filter(ok);
      const swaps = shuffle(variants.filter(ok));
      // 先用同一個字的其他詞形，再用功能字替換，兩種交錯讓選項有變化
      const mixed = [];
      const m2 = shuffle(morph);
      while (m2.length || swaps.length) {
        if (m2.length) mixed.push(m2.shift());
        if (m2.length) mixed.push(m2.shift());
        if (swaps.length) mixed.push(swaps.shift());
      }
      pool = mixed;
      // 單字答案才用其他圖的同類字補（片語答案用其他圖的字會一眼看穿，寧可不出這題）
      if (words.length === 1) {
        const shape = wordShape(ansL);
        const sameShape = globalTokens.filter(
          (t) =>
            /^[a-z][a-z']*[a-z]$/.test(t) &&
            wordShape(t) === shape &&
            shape !== 'other' &&
            ok(t) &&
            !WORD_CLASSES.some((c) => c.includes(t))
        );
        pool = pool.concat(shuffle(sameShape).map((t) => globalOriginal.get(t) || t));
      }
    }
    const picked = [];
    const seenL = new Set([ansL]);
    for (const w of pool) {
      if (picked.length >= 3) break;
      if (!seenL.has(w.toLowerCase())) { picked.push(w); seenL.add(w.toLowerCase()); }
    }
    if (cls) {
      for (const w of shuffle(FALLBACK_DISTRACTORS)) {
        if (picked.length >= 3) break;
        if (ok(w) && !seenL.has(w)) { picked.push(w); seenL.add(w); }
      }
    }
    if (picked.length < 3) return null;
    const cap = /^[A-Z]/.test(ans);
    const atStart = /^\s*______/.test(sentence);
    return picked.map((w) => {
      if (cap && atStart) return w.charAt(0).toUpperCase() + w.slice(1);
      if (!cap && /^[A-Z][a-z]/.test(w) && !/^I\b/.test(w) && (WORD_CLASSES.some((c) => c.includes(w.toLowerCase().split(' ')[0])) || !/\s/.test(w))) {
        return w.charAt(0).toLowerCase() + w.slice(1);
      }
      return w;
    });
  }

  function mindmapCards(track) {
    const pools = [];
    if (track === 'all' || track === 'cap' || track === 'gsat') {
      pools.push({ colKey: 'tw55', cat: window.TW_CATALOG || [], data: window.TW_MINDMAP_DATA || {} });
    }
    if (track === 'all' || track === 'gept' || track === 'cambridge') {
      pools.push({ colKey: 'exam40', cat: window.EXAM_CATALOG || [], data: window.EXAM_MINDMAP_DATA || {} });
    }
    pools.push({ colKey: 'cefr', cat: window.MINDMAP_CATALOG || [], data: window.MINDMAP_DATA || {} });

    const cards = [];
    pools.forEach((p) => {
      p.cat.forEach((item) => {
        if (track === 'cap' && p.colKey === 'cefr' && !['A1', 'A2'].includes(item.level)) return;
        if (track === 'gsat' && p.colKey === 'cefr' && !['B1', 'B2'].includes(item.level)) return;
        if (track === 'gept' && p.colKey === 'exam40' && !['E1', 'E2', 'E3'].includes(item.level)) return;
        if (track === 'cambridge' && p.colKey === 'exam40' && !['E4', 'E5'].includes(item.level)) return;
        const m = p.data[item.id];
        if (m) cards.push({ item, m, colKey: p.colKey });
      });
    });
    return cards;
  }

  function stripMk(s) {
    return String(s || '').replace(/==(.+?)==/g, '$1');
  }

  // 從心智圖例句展開所有可出的題目（每張圖一組）
  function buildMindmapGroups(track) {
    const cards = mindmapCards(track);
    const globalSet = new Set();
    const globalOriginal = new Map();
    const perCard = cards.map(({ m }) => {
      const set = new Set();
      (m.branches || []).forEach((b) =>
        (b.examples || []).forEach((ex) => {
          const mm = String(ex.en || '').match(/==([^=]{2,26})==/g) || [];
          mm.forEach((x) => {
            const orig = x.replace(/==/g, '').trim();
            const t = orig.toLowerCase();
            set.add(t);
            globalSet.add(t);
            if (!globalOriginal.has(t)) globalOriginal.set(t, orig);
          });
        })
      );
      return set;
    });
    const globalTokens = Array.from(globalSet);

    return cards.map(({ item, m, colKey }, ci) => {
      const trackLabel = colKey === 'tw55' ? '國高中特輯' : colKey === 'exam40' ? 'GEPT／劍橋' : `CEFR ${item.level}`;
      const base = { track: trackLabel, sourceCol: colKey, sourceId: item.id, sourceLabel: `${item.id} · ${item.title}` };
      const qs = [];
      (m.branches || []).forEach((b) => {
        (b.examples || []).forEach((ex) => {
          const rawEn = String(ex.en || '');
          const match = rawEn.match(/==([^=]{2,26})==/);
          if (!match) return;
          const ans = match[1].trim();
          const blanked = stripMk(rawEn.replace(/==([^=]{2,26})==/, '______'));
          const zh = stripMk(ex.zh);
          const qText = `【語境克漏字】「${blanked}」（中文：${zh}）`;
          qs.push({ qText, make: () => {
            const d = pickDistractors(ans, blanked, perCard[ci], globalTokens, globalOriginal);
            if (!d) return null;
            return {
              ...base,
              q: qText,
              options: [ans, ...d],
              answer: 0,
              explain: `正確答案為「${ans}」。完整句：${blanked.replace('______', ans)}（出自【${b.title}】）。`
            };
          } });
        });
      });
      if (m.mistake && m.mistake.wrong && m.mistake.right) {
        const rightStr = firstAlternative(stripMk(m.mistake.right));
        const wrongStr = firstAlternative(stripMk(m.mistake.wrong));
        const exList = [];
        (m.branches || []).forEach((b) =>
          (b.examples || []).forEach((ex) => {
            const clean = stripMk(ex.en);
            if (clean && clean !== rightStr && clean !== wrongStr && isPlainSentence(clean)) exList.push(clean);
          })
        );
        // 其他選項都是心智圖裡的正確例句，所以題目問「哪一句有錯」，答案只有一個
        if (exList.length >= 2 && isPlainSentence(wrongStr) && isPlainSentence(rightStr)) {
          const qText = `【常見錯誤排雷】關於「${item.title}」，下列哪一句是常見錯誤或不夠道地的說法？`;
          qs.push({ qText, make: () => ({
            ...base,
            q: qText,
            options: [wrongStr, rightStr, ...shuffle(exList).slice(0, 2)],
            answer: 0,
            explain: `「${wrongStr}」是常見錯誤或不夠道地的說法，建議改為「${rightStr}」。${stripMk(m.mistake.why)}`
          }) });
        }
      }
      return qs.map((x) => ({ make: x.make, key: textKey(x.qText) }));
    });
  }

  // 「…years. / since three years ago.」只留第一種寫法；「checked / fixed」只留第一個字
  function firstAlternative(str) {
    return String(str)
      .replace(/([.!?])\s*\/.*$/, '$1')
      .replace(/(\S+) \/ \S+/g, '$1')
      .trim();
  }

  // 只拿完整英文句子當選項（排除「A → B」「x / y」這類筆記格式）
  function isPlainSentence(str) {
    return /[A-Za-z]/.test(str) && !/[→=]|\s\/\s|\.\.\./.test(str) && str.trim().split(/\s+/).length >= 3;
  }

  // 模板題全部展開並依題目文字去重
  function buildTemplateGroups(track) {
    const activeTracks = track === 'all' ? ['cap', 'gsat', 'gept', 'cambridge'] : [track];
    const fns = activeTracks.flatMap((t) => GENERATORS[t] || []);
    return fns.map((fn) => {
      const seenKeys = new Set();
      const list = [];
      for (let seed = 0; seed < TEMPLATE_SEED_RANGE; seed++) {
        const q = fn(seed);
        if (!q) continue;
        const k = textKey(q.q);
        if (seenKeys.has(k)) continue;
        seenKeys.add(k);
        list.push({ ...q, uid: k });
      }
      return list;
    });
  }

  const poolCache = {};
  function getTrackPool(track) {
    if (poolCache[track]) return poolCache[track];
    const templateGroups = buildTemplateGroups(track);
    const mmGroups = buildMindmapGroups(track);
    // 跨組去重（同一句題幹在不同模板／不同圖出現時只算一題）
    const allKeys = new Set();
    const dedupe = (arr, getKey) =>
      arr.filter((x) => {
        const k = getKey(x);
        if (allKeys.has(k)) return false;
        allKeys.add(k);
        return true;
      });
    const tGroups = templateGroups.map((g) => dedupe(g, (q) => q.uid)).filter((g) => g.length);
    const mGroups = mmGroups.map((g) => dedupe(g, (e) => e.key)).filter((g) => g.length);
    const total = tGroups.reduce((s, g) => s + g.length, 0) + mGroups.reduce((s, g) => s + g.length, 0);
    poolCache[track] = { tGroups, mGroups, total };
    return poolCache[track];
  }

  // 從多組題目中輪流抽題（讓每個文法點、每張圖平均出現），略過已用過的題目
  function roundRobinPick(groups, need, isUsed, keyOf) {
    const out = [];
    const queues = shuffle(groups).map((g) => shuffle(g));
    let progress = true;
    while (out.length < need && progress) {
      progress = false;
      for (const q of queues) {
        if (out.length >= need) break;
        while (q.length) {
          const cand = q.pop();
          const k = keyOf(cand);
          if (isUsed(k)) continue;
          out.push(cand);
          progress = true;
          break;
        }
      }
    }
    return out;
  }

  /**
   * 產生指定軌道與題數的考卷：同一份考卷內題目文字絕不重複；
   * 優先出「還沒出過」的題目，整個題庫出完一輪才會重新開始。
   * @param {string} track - 'all' | 'cap' | 'gsat' | 'gept' | 'cambridge'
   * @param {number} count - 10 | 20 | 50 | 200
   * @returns {{ questions: Array, seenTotal: number, poolTotal: number, resetNotice: boolean }}
   */
  function generateFreshExam(track, count) {
    const pool = getTrackPool(track);
    let seen = loadSeenSet();
    const inExam = new Set();
    const picked = [];

    const fill = (useSeen) => {
      const need = count - picked.length;
      if (need <= 0) return;
      const isUsed = (k) => inExam.has(k) || (useSeen && seen.has(k));
      const templateNeed = Math.min(need, Math.ceil(need * 0.65));
      const tPick = roundRobinPick(pool.tGroups, templateNeed, isUsed, (q) => q.uid);
      tPick.forEach((q) => {
        inExam.add(q.uid);
        picked.push(buildChoice(q));
      });
      const mPick = roundRobinPick(pool.mGroups, count - picked.length, isUsed, (e) => e.key);
      mPick.forEach((e) => {
        const q = e.make();
        if (!q) return;
        inExam.add(e.key);
        picked.push(buildChoice({ ...q, uid: e.key }));
      });
      // 心智圖題不夠時再用模板題補滿
      if (picked.length < count) {
        roundRobinPick(pool.tGroups, count - picked.length, isUsed, (q) => q.uid).forEach((q) => {
          inExam.add(q.uid);
          picked.push(buildChoice(q));
        });
      }
    };

    fill(true);
    let resetNotice = false;
    if (picked.length < count) {
      // 這個考試類型的題目都出過了：清掉這個題庫的紀錄，從頭再來一輪
      resetNotice = true;
      const trackKeys = new Set();
      pool.tGroups.forEach((g) => g.forEach((q) => trackKeys.add(q.uid)));
      pool.mGroups.forEach((g) => g.forEach((e) => trackKeys.add(e.key)));
      seen = new Set(Array.from(seen).filter((k) => !trackKeys.has(k)));
      fill(false);
    }

    picked.forEach((q) => seen.add(q.uid));
    saveSeenSet(seen);

    return {
      questions: shuffle(picked).slice(0, count),
      seenTotal: countSeenInTrack(track, seen),
      poolTotal: pool.total,
      resetNotice
    };
  }

  function countSeenInTrack(track, seenSet) {
    const pool = getTrackPool(track);
    const s = seenSet || loadSeenSet();
    let n = 0;
    pool.tGroups.forEach((g) => g.forEach((q) => { if (s.has(q.uid)) n++; }));
    pool.mGroups.forEach((g) => g.forEach((e) => { if (s.has(e.key)) n++; }));
    return n;
  }

  function getSeenCount(track) {
    return countSeenInTrack(track || 'all');
  }

  function getPoolSize(track) {
    return getTrackPool(track || 'all').total;
  }

  function resetSeenHistory() {
    saveSeenSet(new Set());
  }

  // 官方免費考古題與聽力下載資源（連結皆為各考試主辦單位官網，2026-12 檢查）
  // 每張卡片：url＝主要入口；links＝直達各級／各年度的官方頁面（可自行增減）
  const OFFICIAL_RESOURCES = [
    {
      name: '國中教育會考（心測中心）',
      badge: '歷屆閱讀＋英聽題本與音檔',
      color: '#1E8449',
      desc: '官方免費提供每年英語科「閱讀題本」、「聽力題本（含音檔壓縮檔）」與選擇題參考答案，可下載整份 ZIP 一次存好。',
      url: 'https://cap.rcpet.edu.tw/examination.html',
      urlLabel: '歷屆試題總覽 →',
      tip: '先寫閱讀題本（60 分鐘）再做聽力（約 25 分鐘），對答案後把錯題對應的心智圖標成「⭐ 待複習」。',
      links: [
        { label: '113 年題本＋英聽音檔', url: 'https://cap.rcpet.edu.tw/113capexam.html' },
        { label: '會考官網首頁', url: 'https://cap.rcpet.edu.tw/index.html' }
      ]
    },
    {
      name: '高中學測 英文考科（大考中心）',
      badge: '歷年試題＋答案＋評分原則',
      color: '#1D6FA5',
      desc: '83 學年度至今的學測試題全部免費下載：英文試題（PDF／Word）、答題卷、選擇題答案與翻譯、作文的非選擇題評分原則。',
      url: 'https://www.ceec.edu.tw/xmfile?xsmsid=0J052424829869345634',
      urlLabel: '歷年試題下載 →',
      tip: '進入後在「科目」選「英文」即可只列英文卷；寫作務必對照「非選擇題評分原則」自評。',
      links: [
        {
          label: '英文考科考試說明（115 學年度起）',
          url: 'https://www.ceec.edu.tw/files/file_pool/1/0P091472305863258925/01_115%E5%AD%B8%E5%B9%B4%E5%BA%A6%E8%B5%B7%E9%81%A9%E7%94%A8%E5%AD%B8%E6%B8%AC%E8%8B%B1%E6%96%87%E8%80%83%E7%A7%91%E8%80%83%E8%A9%A6%E8%AA%AA%E6%98%8E.pdf'
        }
      ]
    },
    {
      name: '高中英語聽力測驗（大考中心）',
      badge: '試題示例＋參考試卷',
      color: '#2563EB',
      desc: '大考中心公告的英聽試題示例說明與 111 學年度起適用的參考試卷，熟悉辨識句意、基本問答、言談理解與多圖選擇等題型。',
      url: 'https://www.ceec.edu.tw/xmdoc?xsmsid=0J018576253614017417',
      urlLabel: '試題示例／參考試卷 →',
      tip: '英聽每題只播一次，作答前先快速掃過選項，預測會考的是時間、地點還是人物關係。',
      links: []
    },
    {
      name: '全民英檢 GEPT（LTTC 官方）',
      badge: '初～高級官方練習題＋音檔',
      color: '#0D9488',
      desc: 'LTTC 官方練習題頁面含聽力音檔、閱讀、寫作、口說樣題、正答與聽力稿；另有「全民英檢 i 學網」可線上模擬練習。',
      url: 'https://www.gept.org.tw/2022/geptpracticee.htm',
      urlLabel: '初級練習題 →',
      tip: '先做與自己目標同級的練習題，再搭配本站「GEPT × 劍橋英檢實戰館」對應模組的心智圖複習。',
      links: [
        { label: '中級練習題', url: 'https://www.gept.org.tw/2022/geptpractice.htm' },
        { label: '中高級練習題', url: 'https://www.gept.org.tw/2022/geptpracticehi.htm' },
        { label: '高級測驗介紹＋線上練習', url: 'https://www.gept.org.tw/exam_intro/t04_introduction.asp' },
        { label: '全民英檢 i 學網', url: 'https://prep.gept.org.tw/aboutexam' }
      ]
    },
    {
      name: '劍橋主流英檢（Cambridge English）',
      badge: 'YLE / KET / PET / FCE / CAE 樣卷',
      color: '#6D28D9',
      desc: '各級官方 Preparation 頁面提供免費數位樣卷（聽、讀、寫）與紙本樣卷 ZIP（含口說樣題），兒童英檢 Flyers 另有樣卷 PDF。',
      url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preparation',
      urlLabel: '全級別備考總覽 →',
      tip: '在各級頁面找「Free: Digital sample tests」或「Paper-based sample tests」即可下載；A2 Key／B1 Preliminary 有 for Schools 版本。',
      links: [
        { label: 'A2 Flyers（YLE）', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/flyers/preparation/index.aspx' },
        { label: 'A2 Key（KET）', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/key/preparation/index.aspx' },
        { label: 'B1 Preliminary（PET）', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/preliminary/preparation/index.aspx' },
        { label: 'B2 First（FCE）', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/first/preparation/index.aspx' },
        { label: 'C1 Advanced（CAE）', url: 'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/preparation/index.aspx' }
      ]
    }
  ];

  // 給每張圖的「隨堂小測驗」共用同一套錯誤選項規則
  let ALL_CLOZE_TOKENS = null;
  function makeClozeDistractors(ans, sentence, sameMapTokens) {
    if (!ALL_CLOZE_TOKENS) {
      const set = new Set();
      const orig = new Map();
      [window.MINDMAP_DATA, window.TW_MINDMAP_DATA, window.EXAM_MINDMAP_DATA].forEach((data) => {
        Object.values(data || {}).forEach((m) =>
          (m.branches || []).forEach((b) =>
            (b.examples || []).forEach((ex) => {
              (String(ex.en || '').match(/==([^=]{2,26})==/g) || []).forEach((x) => {
                const o = x.replace(/==/g, '').trim();
                const t = o.toLowerCase();
                set.add(t);
                if (!orig.has(t)) orig.set(t, o);
              });
            })
          )
        );
      });
      ALL_CLOZE_TOKENS = { list: Array.from(set), orig };
    }
    const same = new Set(Array.from(sameMapTokens || []).map((t) => String(t).toLowerCase()));
    return pickDistractors(ans, sentence, same, ALL_CLOZE_TOKENS.list, ALL_CLOZE_TOKENS.orig);
  }

  window.EXAM_GENERATOR = {
    makeClozeDistractors,
    generateFreshExam,
    getSeenCount,
    getPoolSize,
    resetSeenHistory,
    OFFICIAL_RESOURCES
  };
})();

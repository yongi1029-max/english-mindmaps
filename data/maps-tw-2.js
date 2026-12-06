window.TW_MINDMAP_DATA = window.TW_MINDMAP_DATA || {};

window.TW_MINDMAP_DATA['TW-17'] = {
  title: '主詞與動詞',
  center: 'Subject &\nVerb',
  core: '英文完整句子的兩大核心是 ==主詞（S）== 與 ==動詞（V）==，一句話只能有 ==一個主要動詞==。',
  branches: [
    {
      title: '名詞與代名詞當主詞',
      color: '#D9534F',
      examples: [
        { en: "==My classmate== plays basketball after school.", zh: '我的同學放學後會打籃球。' },
        { en: "==They== took the MRT to Taipei Main Station.", zh: '他們搭捷運去台北車站。' }
      ],
      note: '主詞放在句首，指出「誰」或「什麼」做動作'
    },
    {
      title: '動名詞與不定詞當主詞',
      color: '#2980B9',
      examples: [
        { en: "==Drinking== bubble tea ==makes== me happy.", zh: '喝珍珠奶茶讓我很開心。' },
        { en: "==To get== up early ==is== hard in winter.", zh: '冬天早起真的很難。' }
      ],
      note: 'V-ing 或 to V 當主詞視為單數，接單數動詞'
    },
    {
      title: '虛主詞 It 的用法',
      color: '#27AE60',
      examples: [
        { en: "==It== is raining heavily outside right now.", zh: '外面現在正下著大雨。' },
        { en: "==It== takes twenty minutes ==to walk== to school.", zh: '走路去學校要花二十分鐘。' }
      ],
      note: '表天氣、時間、距離，或代替後面的 to V 真主詞'
    },
    {
      title: '一般動詞（動作動詞）',
      color: '#8E44AD',
      examples: [
        { en: "Mom ==cooks== beef noodles every Sunday.", zh: '媽媽每個星期天都會煮牛肉麵。' },
        { en: "We ==finished== our math homework early.", zh: '我們提早寫完了數學作業。' }
      ],
      note: '表達具體動作或行為，須隨時態與主詞變化'
    },
    {
      title: 'be 動詞與連綴動詞',
      color: '#E67E22',
      examples: [
        { en: "The night market ==is== always crowded.", zh: '夜市總是人擠人。' },
        { en: "That stinky tofu ==smells== really strong.", zh: '那份臭豆腐聞起來味道很重。' }
      ],
      note: 'be / look / sound / smell / taste / feel 後接形容詞'
    },
    {
      title: '一句一動詞原則',
      color: '#16A085',
      examples: [
        { en: "He ==wants== ==to buy== a new scooter.", zh: '他想買一台新機車。' },
        { en: "She ==enjoys== ==listening== to indie music.", zh: '她喜歡聽獨立音樂。' }
      ],
      note: '沒有連接詞時，第二個動詞須改為 to V 或 V-ing'
    }
  ],
  mistake: {
    wrong: "I very like Taiwan snacks.",
    right: "I ==like== Taiwan snacks ==very much==.",
    why: 'very 不能直接修飾一般動詞；此外常見錯誤是漏掉 be 動詞（如 He tall → He is tall）或一句寫兩個原形動詞。'
  },
  remember: '先找主詞再找動詞，沒連接詞絕不能有兩個主要動詞！',
  examTip: '作答先圈出句子裡唯一的 ==主要動詞==：若題目已有動詞且無連接詞，空格就不能再選原形或過去式動詞，改找 ==to V / V-ing / p.p.==。'
};

window.TW_MINDMAP_DATA['TW-18'] = {
  title: '五大句型',
  center: '5 Basic\nPatterns',
  core: '所有英文長句都由 ==五大基本句型== 擴展而來，關鍵在於判斷動詞是否需要 ==受詞（O）== 與 ==補語（C）==。',
  branches: [
    {
      title: 'S + V（完全不及物）',
      color: '#D9534F',
      examples: [
        { en: "The sun ==rises== in the east.", zh: '太陽從東邊升起。' },
        { en: "The typhoon ==arrived== last night.", zh: '颱風昨晚登陸了。' }
      ],
      note: '動作本身語意完整，後面只接修飾的副詞或介系詞片語'
    },
    {
      title: 'S + V + SC（不完全不及物）',
      color: '#2980B9',
      examples: [
        { en: "My sister ==became== ==a nurse==.", zh: '我姊姊成為了一名護理師。' },
        { en: "The mango shaved ice ==tastes== ==sweet==.", zh: '芒果剉冰吃起來好甜。' }
      ],
      note: 'SC（主詞補語）說明主詞狀態，常為名詞或形容詞'
    },
    {
      title: 'S + V + O（完全及物）',
      color: '#27AE60',
      examples: [
        { en: "Kevin ==lost== ==his EasyCard== on the bus.", zh: '凱文在公車上弄丟了悠遊卡。' },
        { en: "We ==watched== ==a baseball game== together.", zh: '我們一起看了一場棒球賽。' }
      ],
      note: '及物動詞後面一定要接受詞，語意才完整'
    },
    {
      title: 'S + V + IO + DO（授與動詞）',
      color: '#8E44AD',
      examples: [
        { en: "Dad ==bought== ==me== ==a new bicycle==.", zh: '爸爸買了一台新腳踏車給我。' },
        { en: "The teacher ==gave== ==us== ==less homework==.", zh: '老師給了我們比較少的作業。' }
      ],
      note: '「人」是間接受詞（IO），「物」是直接受詞（DO）'
    },
    {
      title: 'S + V + O + OC（不完全及物）',
      color: '#E67E22',
      examples: [
        { en: "The comic book ==made== ==him== ==happy==.", zh: '那本漫畫書讓他很開心。' },
        { en: "We ==elected== ==Amy== ==class leader==.", zh: '我們選艾咪當班長。' }
      ],
      note: 'OC 補充說明受詞的狀態或身分（O = OC）'
    },
    {
      title: '分辨 IO+DO 與 O+OC',
      color: '#16A085',
      examples: [
        { en: "She ==made== ==her son== ==a cake==. (son ≠ cake)", zh: '她做了個蛋糕給兒子。（授與句型）' },
        { en: "She ==made== ==her son== ==a doctor==. (son = doctor)", zh: '她栽培兒子成為醫生。（受詞補語）' }
      ],
      note: '在兩個名詞間放 is：語意通順就是 O + OC，不通就是 IO + DO'
    }
  ],
  table: {
    title: '英文五大基本句型速查表',
    headers: ['句型代號', '結構公式', '動詞類型', '經典例句'],
    rows: [
      ['第 1 句型', 'S + V', '完全不及物', 'Birds fly.'],
      ['第 2 句型', 'S + V + SC', '連綴動詞', 'She looks tired.'],
      ['第 3 句型', 'S + V + O', '完全及物', 'I love music.'],
      ['第 4 句型', 'S + V + IO + DO', '授與動詞', 'He gave me a pen.'],
      ['第 5 句型', 'S + V + O + OC', '不完全及物', 'It keeps us warm.']
    ]
  },
  mistake: {
    wrong: "The soup smells deliciously.",
    right: "The soup ==smells delicious==.",
    why: 'smell 是第 2 句型的連綴動詞，後面要接形容詞（delicious）當主詞補語，不能接副詞（deliciously）。'
  },
  remember: 'S+V 完整、連綴接補語、及物接 O、授與給人物、O+OC 表等同！',
  examTip: '看到 ==keep / find / make / leave + 受詞 + 空格==，通常是第 5 句型，空格要填 ==形容詞== 或 ==名詞／分詞== 當受詞補語，別誤選副詞。'
};

window.TW_MINDMAP_DATA['TW-19'] = {
  title: '直接受詞與間接受詞',
  center: 'Direct &\nIndirect Objects',
  core: '授與動詞後接 ==間接受詞（人 IO）== 與 ==直接受詞（物 DO）==，順序對調時須依動詞加上 ==to / for / of==。',
  branches: [
    {
      title: '基本語序：先人後物',
      color: '#D9534F',
      examples: [
        { en: "Grandma ==told== ==me== ==an old story==.", zh: '阿嬤跟我說了一個古老的故事。' },
        { en: "Please ==pass== ==him== ==the soy sauce==.", zh: '請把醬油遞給他。' }
      ],
      note: 'S + V + 人（IO）+ 物（DO），中間不加介系詞'
    },
    {
      title: '搭配介系詞 to 的動詞',
      color: '#2980B9',
      examples: [
        { en: "She ==sent== a postcard ==to== her cousin.", zh: '她寄了一張明信片給表姊。' },
        { en: "He ==lent== his umbrella ==to== a classmate.", zh: '他把雨傘借給一位同學。' }
      ],
      note: 'give / send / show / teach / tell / lend / write / pass 表「方向傳遞」用 to'
    },
    {
      title: '搭配介系詞 for 的動詞',
      color: '#27AE60',
      examples: [
        { en: "Dad ==bought== a helmet ==for== my brother.", zh: '爸爸幫我弟弟買了一頂安全帽。' },
        { en: "Mom ==made== a bento box ==for== me.", zh: '媽媽幫我做了一個便當。' }
      ],
      note: 'buy / make / cook / get / choose / order 表「替某人做」用 for'
    },
    {
      title: '搭配介系詞 of 的動詞',
      color: '#8E44AD',
      examples: [
        { en: "May I ==ask== a favor ==of== you?", zh: '我可以請你幫個忙嗎？' },
        { en: "She ==asked== a question ==of== the speaker.", zh: '她向講者提了一個問題。' }
      ],
      note: 'ask 調換順序時固定搭配介系詞 of'
    },
    {
      title: 'DO 為代名詞時的鐵則',
      color: '#E67E22',
      examples: [
        { en: "Please ==give it to me== before noon.", zh: '請在中午前把它給我。' },
        { en: "He ==bought them for her== at the mall.", zh: '他在商場買了它們給她。' }
      ],
      note: '直接受詞是 it / them 時，必須放前面並加 to / for'
    },
    {
      title: '不能用「先人後物」的動詞',
      color: '#16A085',
      examples: [
        { en: "He ==explained== the rule ==to us== clearly.", zh: '他清楚地向我們解釋規則。' },
        { en: "She ==introduced== her friend ==to me==.", zh: '她把她的朋友介紹給我。' }
      ],
      note: 'explain / introduce / say / suggest 只能接「物 + to + 人」'
    }
  ],
  mistake: {
    wrong: "Please give me it right now.",
    right: "Please ==give it to me== right now.",
    why: '當直接受詞（物）是代名詞 it 或 them 時，不能放在句尾，必須改用「V + it/them + to/for + 人」。'
  },
  remember: '先人後物不加介，先物後人加 to / for；遇見 it / them 必放前！',
  examTip: '會考與段考超愛考 ==代名詞 it / them== 與 ==buy/make 用 for、give/send 用 to==；看到 ==explain== 絕對不能選 explain me something。'
};

window.TW_MINDMAP_DATA['TW-20'] = {
  title: '主詞動詞一致',
  center: 'Subject-Verb\nAgreement',
  core: '動詞的單複數必須與 ==真正的主詞== 一致，不被中間的 ==介系詞片語== 或 ==修飾語== 干擾。',
  branches: [
    {
      title: '忽略介系詞片語干擾',
      color: '#D9534F',
      examples: [
        { en: "==The price== of these sneakers ==is== too high.", zh: '這雙球鞋的價格太高了。' },
        { en: "==The students== in this cram school ==work== hard.", zh: '這間補習班的學生都很用功。' }
      ],
      note: '先劃掉 of / in / with / along with 引導的片語，再找真主詞'
    },
    {
      title: '不定代名詞必配單數',
      color: '#2980B9',
      examples: [
        { en: "==Everyone== in our class ==has== a smartphone.", zh: '我們班每個人都有智慧型手機。' },
        { en: "==Each== of the apples ==looks== fresh.", zh: '這些蘋果每一顆看起來都很新鮮。' }
      ],
      note: 'each / every / everyone / someone / nobody 永遠視為單數'
    },
    {
      title: '對等連接詞的就近原則',
      color: '#27AE60',
      examples: [
        { en: "Either you or ==he== ==is== going to clean the board.", zh: '不是你就是他要擦黑板。' },
        { en: "Not only Amy but also ==her friends== ==like== K-pop.", zh: '不只艾咪，她的朋友們也喜歡韓流。' }
      ],
      note: 'either…or / neither…nor / not only…but also 看離動詞最近的主詞'
    },
    {
      title: '部分名詞看 of 後面的名詞',
      color: '#8E44AD',
      examples: [
        { en: "==Most of the water== ==is== clean.", zh: '大部分的水都很乾淨。' },
        { en: "==Half of the students== ==are== from Taichung.", zh: '一半的學生來自台中。' }
      ],
      note: 'some / most / all / half / 分數 + of + N，依 N 的單複數決定動詞'
    },
    {
      title: 'the number of vs a number of',
      color: '#E67E22',
      examples: [
        { en: "==The number of== visitors ==is== growing fast.", zh: '遊客的數量正快速增加。' },
        { en: "==A number of== visitors ==are== taking photos.", zh: '許多遊客正在拍照。' }
      ],
      note: 'the number of（……的數量）接單數；a number of（許多）接複數'
    },
    {
      title: '時間・金錢・距離視為單數',
      color: '#16A085',
      examples: [
        { en: "==Ten thousand dollars== ==is== a lot for a student.", zh: '一萬元對學生來說是一筆大數目。' },
        { en: "==Two hours== ==is== enough to finish the exam.", zh: '兩小時足夠寫完這份考卷。' }
      ],
      note: '將時間、金額、距離視為一個整體概念，配單數動詞'
    }
  ],
  mistake: {
    wrong: "One of my favorite subjects are English.",
    right: "One of my favorite subjects ==is== English.",
    why: '真正主詞是 One（其中之一），of my favorite subjects 只是修飾語，所以動詞要用單數 is。'
  },
  remember: '劃掉介系詞片語找真主詞；either/neither 就近看，one of 必配單！',
  examTip: '學測與會考高頻考點：==one of + 複數名詞 + 單數動詞==、==the number of（單）vs a number of（複）==、==as well as 看前面主詞==。'
};

window.TW_MINDMAP_DATA['TW-21'] = {
  title: '疑問句：Yes/No 與 Wh- 問句',
  center: 'Yes/No &\nWh- Questions',
  core: '形成疑問句的黃金規則是 ==把 be 動詞或助動詞移到主詞前==；一般動詞則借用 ==do / does / did== 並將主動詞改回原形。',
  branches: [
    {
      title: 'be 動詞 Yes/No 問句',
      color: '#D9534F',
      examples: [
        { en: "==Are you== ready for the midterm exam?", zh: '你準備好期中考了嗎？' },
        { en: "==Was it== crowded at the concert yesterday?", zh: '昨天演唱會現場很擠嗎？' }
      ],
      note: 'Be + S + …？簡答用 Yes, S + be. / No, S + be not.'
    },
    {
      title: '一般動詞 Yes/No 問句',
      color: '#2980B9',
      examples: [
        { en: "==Does== your brother ==go== to cram school?", zh: '你弟弟有去補習班嗎？' },
        { en: "==Did== you ==bring== your student ID?", zh: '你有帶學生證嗎？' }
      ],
      note: 'Do / Does / Did + S + 原形動詞（V）？'
    },
    {
      title: '情態助動詞與完成式問句',
      color: '#27AE60',
      examples: [
        { en: "==Can== we ==take== pictures in the museum?", zh: '我們可以在博物館裡拍照嗎？' },
        { en: "==Have== you ever ==been== to Kenting?", zh: '你曾經去過墾丁嗎？' }
      ],
      note: '直接將 can / will / should / have(has) 移到主詞前'
    },
    {
      title: 'Wh- 疑問詞問句',
      color: '#8E44AD',
      examples: [
        { en: "==Where did== you ==buy== that cute pencil case?", zh: '你在哪裡買那個可愛鉛筆盒的？' },
        { en: "==Why is== the bus so late today?", zh: '今天公車為什麼這麼晚？' }
      ],
      note: 'Wh- + be/助動詞 + S + (V)？須回答具體資訊，不能只答 Yes/No'
    },
    {
      title: 'How 系列問句',
      color: '#E67E22',
      examples: [
        { en: "==How often== do you ==exercise== a week?", zh: '你一週運動幾次？' },
        { en: "==How long== does it ==take== to get to Tainan?", zh: '去台南要花多久時間？' }
      ],
      note: 'how often（頻率）、how long（多久）、how far（多遠）、how much（價格）'
    },
    {
      title: 'Wh- 疑問詞直接當主詞',
      color: '#16A085',
      examples: [
        { en: "==Who broke== the classroom window?", zh: '是誰打破教室窗戶的？' },
        { en: "==What happened== to your phone?", zh: '你的手機怎麼了？' }
      ],
      note: 'Who / What 當主詞時不加 do/does/did，直接接單數動詞'
    }
  ],
  mistake: {
    wrong: "Did you went to the night market last night?",
    right: "==Did== you ==go== to the night market last night?",
    why: '助動詞 did 已經表示過去式，後面的一般動詞必須還原成原形 go，不能再用過去式 went。'
  },
  remember: '有 be 搬 be、有情搬情、沒助借 do/does/did，動詞立馬變原形！',
  examTip: '看到 ==How soon== 回答用 in + 一段時間；==How long== 用 for + 一段時間；==Who 當主詞== 不借助動詞，直接接動詞。'
};

window.TW_MINDMAP_DATA['TW-22'] = {
  title: '附加問句',
  center: 'Question\nTags',
  core: '附加問句放在句尾確認對方同意，核心原則是 ==前肯後否、前否後肯==，且 ==時態、助動詞、人稱代名詞== 須與前面一致。',
  branches: [
    {
      title: '基本原則：前肯後否／前否後肯',
      color: '#D9534F',
      examples: [
        { en: "You ==are== from Kaohsiung, ==aren't you==?", zh: '你是高雄人，對吧？' },
        { en: "She ==didn't== finish lunch, ==did she==?", zh: '她沒吃完午餐，是嗎？' }
      ],
      note: '前面用肯定，後面用縮寫否定；前面有否定，後面用肯定'
    },
    {
      title: '代名詞與動詞呼應',
      color: '#2980B9',
      examples: [
        { en: "Kevin ==plays== the guitar well, ==doesn't he==?", zh: '凱文吉他彈得很好，不是嗎？' },
        { en: "==There is== a 7-Eleven nearby, ==isn't there==?", zh: '附近有一間 7-Eleven，對吧？' }
      ],
      note: '附加問句主詞只能用代名詞（he/she/it/they/there），不能寫人名'
    },
    {
      title: '半否定詞視為否定句',
      color: '#27AE60',
      examples: [
        { en: "He ==seldom== eats fast food, ==does he==?", zh: '他很少吃速食，對嗎？' },
        { en: "She has ==never== been to Japan, ==has she==?", zh: '她從沒去過日本，是嗎？' }
      ],
      note: 'never / seldom / hardly / little / few / nothing 皆表否定，後面用肯定'
    },
    {
      title: '祈使句的附加問句',
      color: '#8E44AD',
      examples: [
        { en: "==Open== the window, ==will you==?", zh: '打開窗戶，好嗎？' },
        { en: "==Let's== grab some milk tea, ==shall we==?", zh: '我們去買奶茶吧，好不好？' }
      ],
      note: '一般祈使句用 will you / won\'t you；Let\'s 固定用 shall we'
    },
    {
      title: '特殊主詞：this / that / everyone',
      color: '#E67E22',
      examples: [
        { en: "==This== is your locker, ==isn't it==?", zh: '這是你的置物櫃，對吧？' },
        { en: "==Everyone== enjoyed the trip, ==didn't they==?", zh: '大家都很享受這趟旅行，不是嗎？' }
      ],
      note: 'this/that 改用 it；everyone/nobody 改用 they'
    },
    {
      title: '特殊變形：I am 與 have to',
      color: '#16A085',
      examples: [
        { en: "==I am== on the team, ==aren't I==?", zh: '我在隊上，對吧？' },
        { en: "We ==have to== wear uniforms, ==don't we==?", zh: '我們必須穿制服，不是嗎？' }
      ],
      note: 'I am 否定縮寫必用 aren\'t I；have to 表「必須」用 don\'t/doesn\'t'
    }
  ],
  mistake: {
    wrong: "He hardly talks in class, doesn't he?",
    right: "He ==hardly== talks in class, ==does he==?",
    why: 'hardly（幾乎不）本身已具否定意義，依「前否後肯」原則，附加問句必須用肯定 does he。'
  },
  remember: '前肯後否代名詞，半否當否後用肯；Let\'s 配 shall we，I am 配 aren\'t I！',
  examTip: '會考最愛考陷阱：看到 ==hardly / seldom / never / few / little== 先標記為「負號（－）」，後面立刻選 ==肯定== 選項！'
};

window.TW_MINDMAP_DATA['TW-23'] = {
  title: 'There is / There are 與 have 的差別',
  center: 'There is/are\nvs have',
  core: '==There is / There are== 表示「某處存在某物」，而 ==S + have / has== 表示「某人或某物擁有某物」，兩者絕不可混用。',
  branches: [
    {
      title: 'There is + 單數／不可數名詞',
      color: '#D9534F',
      examples: [
        { en: "==There is== ==a convenience store== across the street.", zh: '街對面有一間便利商店。' },
        { en: "==There is== ==some milk== in the fridge.", zh: '冰箱裡有一些牛奶。' }
      ],
      note: 'There is 後面接單數可數名詞或不可數名詞'
    },
    {
      title: 'There are + 複數名詞',
      color: '#2980B9',
      examples: [
        { en: "==There are== ==thirty students== in my class.", zh: '我們班有三十位學生。' },
        { en: "==There are== ==many scooters== on the road.", zh: '馬路上有很多機車。' }
      ],
      note: '真正的名詞主詞在後面，複數名詞就配 are'
    },
    {
      title: '就近原則（多項並列）',
      color: '#27AE60',
      examples: [
        { en: "==There is== ==a pen== and two notebooks on the desk.", zh: '書桌上有一支筆和兩本筆記本。' },
        { en: "==There are== ==two notebooks== and a pen on the desk.", zh: '書桌上有兩本筆記本和一支筆。' }
      ],
      note: '並列多樣物品時，is / are 由緊接在後的第一個名詞決定'
    },
    {
      title: 'There be 的時態變化',
      color: '#8E44AD',
      examples: [
        { en: "==There was== a big earthquake last month.", zh: '上個月發生了一場大地震。' },
        { en: "==There will be== a school fair this Saturday.", zh: '這週六將會有一場園遊會。' }
      ],
      note: '過去式用 There was/were，未來式用 There will be / is going to be'
    },
    {
      title: 'have / has 表示「擁有」',
      color: '#E67E22',
      examples: [
        { en: "My sister ==has== two cute Shiba Inus.", zh: '我姊姊養了兩隻可愛的柴犬。' },
        { en: "Our school ==has== a big swimming pool.", zh: '我們學校有一座大游泳池。' }
      ],
      note: '主詞必須是明確的「人、機構或物體」，不能用 There 當主詞'
    },
    {
      title: '常見中式英文對照',
      color: '#16A085',
      examples: [
        { en: "==There are== many famous snacks in Tainan.", zh: '台南有很多有名的小吃。（地點存在）' },
        { en: "==Tainan has== many famous snacks.", zh: '台南擁有很多有名的小吃。（主詞擁有）' }
      ],
      note: '「在某地有……」用 There be + 物 + 地方；絕不可寫 There have'
    }
  ],
  mistake: {
    wrong: "There will have a concert tonight.",
    right: "==There will be== a concert tonight.",
    why: '中文都翻成「有」，但英文「某地／某時將有……」固定用 There + be 動詞，絕不能寫成 There have。'
  },
  remember: '存在用 There be，擁有用 have；英文世界裡永遠沒有 There have！',
  examTip: '看到 ==There== 開頭的未來式考題，直接排除含 ==have== 的選項，秒選 ==There will be== 或 ==There is/are going to be==。'
};

window.TW_MINDMAP_DATA['TW-24'] = {
  title: '祈使句與感嘆句',
  center: 'Imperatives &\nExclamations',
  core: '==祈使句== 省略主詞 you 並以 ==原形動詞== 開頭表命令或請求；==感嘆句== 則用 ==What + 名詞== 或 ==How + 形容詞／副詞== 表達強烈情緒。',
  branches: [
    {
      title: '肯定祈使句（原形動詞開頭）',
      color: '#D9534F',
      examples: [
        { en: "==Be== quiet in the library, please.", zh: '在圖書館裡請保持安靜。' },
        { en: "==Turn== off the lights before leaving.", zh: '離開前請關燈。' }
      ],
      note: '一律用原形動詞（含 Be）開頭，加 please 更禮貌'
    },
    {
      title: '否定祈使句（Don\'t / Never）',
      color: '#2980B9',
      examples: [
        { en: "==Don't== eat or drink on the MRT.", zh: '在捷運上不要飲食。' },
        { en: "==Never== give up on your dream.", zh: '絕不要放棄你的夢想。' }
      ],
      note: 'Don\'t / Never + 原形動詞（含 Don\'t be late!）'
    },
    {
      title: '祈使句 + and / or（條件結果）',
      color: '#27AE60',
      examples: [
        { en: "Study hard, ==and== you will pass the test.", zh: '用功讀書，那麼你就會通過考試。' },
        { en: "Hurry up, ==or== we will miss the train.", zh: '快點，否則我們會錯過火車。' }
      ],
      note: 'and 表「那麼就會…」；or 表「否則就會…」'
    },
    {
      title: 'Let\'s 提議祈使句',
      color: '#8E44AD',
      examples: [
        { en: "==Let's== go to the night market tonight!", zh: '我們今晚去逛夜市吧！' },
        { en: "==Let's not== stay up too late before the exam.", zh: '考前我們別熬夜太晚吧。' }
      ],
      note: 'Let\'s (= Let us) + 原形動詞；否定為 Let\'s not + V'
    },
    {
      title: 'What 感嘆句（核心是名詞）',
      color: '#E67E22',
      examples: [
        { en: "==What a== nice day (it is)!", zh: '真是個好天氣啊！' },
        { en: "==What== delicious dumplings (these are)!", zh: '多麼好吃的水餃啊！' }
      ],
      note: 'What + (a/an) + 形容詞 + 名詞 + (S + V)！複數與不可數不加 a/an'
    },
    {
      title: 'How 感嘆句（核心是形／副）',
      color: '#16A085',
      examples: [
        { en: "==How== hot the weather is today!", zh: '今天天氣真是熱啊！' },
        { en: "==How== fast she runs!", zh: '她跑得真快啊！' }
      ],
      note: 'How + 形容詞／副詞 + (S + V)！後面不可直接接「a + 名詞」'
    }
  ],
  mistake: {
    wrong: "How a beautiful sunset it is!",
    right: "==What a== beautiful sunset it is!",
    why: '感嘆的對象包含冠詞與名詞（a beautiful sunset），必須用 What；若改用 How 則須寫成 How beautiful the sunset is!'
  },
  remember: '祈使句原形打頭陣；感嘆句有「名」用 What，只剩「形副」用 How！',
  examTip: '感嘆句秒殺法：把句尾的 ==(S + V) 遮起來==，看最後一個字——是 ==名詞== 就選 ==What==，是 ==形容詞／副詞== 就選 ==How==！'
};

window.TW_MINDMAP_DATA['TW-25'] = {
  title: '對等連接詞 FANBOYS',
  center: 'FANBOYS\nConjunctions',
  core: '==FANBOYS==（for, and, nor, but, or, yet, so）連接兩個 ==詞性或結構相等== 的字詞、片語或獨立子句，構成平行結構或合句。',
  branches: [
    {
      title: 'and / or（並列與選擇）',
      color: '#D9534F',
      examples: [
        { en: "I like ==studying== at the cafe ==and== ==drinking== latte.", zh: '我喜歡在咖啡廳讀書並喝拿鐵。' },
        { en: "Would you like ==green tea== ==or== ==black tea==?", zh: '你想喝綠茶還是紅茶？' }
      ],
      note: 'and 表補充並列，or 表選擇；前後詞性與時態須保持一致（平行結構）'
    },
    {
      title: 'but / yet（轉折對比）',
      color: '#2980B9',
      examples: [
        { en: "The ramen was expensive, ==but== it tasted amazing.", zh: '那碗拉麵很貴，但吃起來超讚。' },
        { en: "He practiced hard, ==yet== he still felt nervous.", zh: '他練習很認真，然而還是覺得緊張。' }
      ],
      note: 'but 表直接轉折，yet 語氣更強，表示「然而、儘管如此」'
    },
    {
      title: 'so / for（因果關係）',
      color: '#27AE60',
      examples: [
        { en: "It rained heavily, ==so== we stayed indoors.", zh: '雨下得很大，所以我們待在室內。' },
        { en: "We took a taxi, ==for== we were already late.", zh: '我們搭了計程車，因為我們已經遲到了。' }
      ],
      note: 'so 接「結果」，for 接「補充原因」（較正式，不放句首）'
    },
    {
      title: 'nor（也不：須倒裝）',
      color: '#8E44AD',
      examples: [
        { en: "She doesn't like coffee, ==nor does she== drink tea.", zh: '她不喜歡咖啡，也不喝茶。' },
        { en: "He can't swim, ==nor can== his little brother.", zh: '他不會游泳，他弟弟也不會。' }
      ],
      note: 'nor 連接否定子句，後方須採「nor + 助動詞/be + S」倒裝語序'
    },
    {
      title: '逗號規則（連接兩個子句）',
      color: '#E67E22',
      examples: [
        { en: "The bell ==rang, and== the students ==ran== out.", zh: '鐘響了，學生們衝了出去。' },
        { en: "She ==washed== the dishes ==and wiped== the table.", zh: '她洗了碗並擦了桌子。' }
      ],
      note: '連接兩個完整子句（S+V, FANBOYS S+V）前面加逗號；只連兩個動詞則不加'
    },
    {
      title: '相關連接詞成對搭配',
      color: '#16A085',
      examples: [
        { en: "==Both== Taipei ==and== New Taipei have MRT lines.", zh: '台北和新北都有捷運線。' },
        { en: "==Not only== did he pass, ==but== he ==also== got full marks.", zh: '他不只及格，還拿了滿分。' }
      ],
      note: 'both…and / either…or / neither…nor / not only…but also 須成對出現'
    }
  ],
  mistake: {
    wrong: "Although he was tired, but he finished his report.",
    right: "==Although== he was tired, he finished his report.",
    why: '中文習慣說「雖然……但是……」，但英文一句只需一個連接詞，although 和 but 絕不可同時出現（because 和 so 亦同）。'
  },
  remember: 'FANBOYS 七兄弟連對等；because 不配 so，although 不配 but！',
  examTip: '看到 ==and / or / but== 立刻檢查 ==平行結構==：前面是 V-ing 後面就選 V-ing，前面是過去式後面就選過去式！'
};

window.TW_MINDMAP_DATA['TW-26'] = {
  title: '從屬連接詞與副詞子句',
  center: 'Adverbial\nClauses',
  core: '==從屬連接詞== 引導 ==副詞子句== 修飾主要子句，表達時間、條件、原因或讓步，且不可單獨成句。',
  branches: [
    {
      title: '時間副詞子句（when / while / until）',
      color: '#D9534F',
      examples: [
        { en: "==When== I got home, Mom ==was cooking== dinner.", zh: '我回到家時，媽媽正在煮晚餐。' },
        { en: "Wait here ==until== the rain ==stops==.", zh: '在這裡等到雨停。' }
      ],
      note: 'when（當…時）、while（在…期間）、before / after / since / until / as soon as'
    },
    {
      title: '條件副詞子句（if / unless）',
      color: '#2980B9',
      examples: [
        { en: "==If== it ==rains== tomorrow, we ==will cancel== the picnic.", zh: '如果明天下雨，我們就取消野餐。' },
        { en: "You will miss the bus ==unless== you ==hurry==.", zh: '除非你快一點，否則你會錯過公車。' }
      ],
      note: 'unless = if…not（除非）；表條件的子句裡不重複加 not'
    },
    {
      title: '時間／條件子句：現在式代未來式',
      color: '#27AE60',
      examples: [
        { en: "I ==will call== you as soon as I ==arrive== in Hualien.", zh: '我一抵達花蓮就會打給你。' },
        { en: "==Before== he ==leaves==, he ==will lock== the door.", zh: '在他離開前，他會鎖好門。' }
      ],
      note: '主句用未來式（will + V），時間／條件副詞子句須用現在簡單式'
    },
    {
      title: '原因與結果（because / since / as）',
      color: '#8E44AD',
      examples: [
        { en: "We stayed home ==because== a typhoon ==was coming==.", zh: '我們待在家，因為颱風正要來。' },
        { en: "==Since== everyone is here, let's start the meeting.", zh: '既然大家都到了，我們開始開會吧。' }
      ],
      note: 'because + 子句（S + V）；because of + 名詞／V-ing'
    },
    {
      title: '讓步對比（although / though / even though）',
      color: '#E67E22',
      examples: [
        { en: "==Although== the exam was hard, she ==passed== it.", zh: '雖然考試很難，但她還是通過了。' },
        { en: "He went jogging ==even though== it was cold.", zh: '儘管天氣很冷，他還是去慢跑了。' }
      ],
      note: 'although / though 接子句；despite / in spite of 接名詞或 V-ing'
    },
    {
      title: '位置與逗號規則',
      color: '#16A085',
      examples: [
        { en: "==After== we finished dinner==,== we went for a walk.", zh: '吃完晚餐後，我們去散步了。' },
        { en: "We went for a walk ==after== we finished dinner.", zh: '我們在吃完晚餐後去散步了。' }
      ],
      note: '副詞子句放句首時，中間要加逗號；放句尾時通常不加逗號'
    }
  ],
  mistake: {
    wrong: "If it will rain tomorrow, I will stay home.",
    right: "==If== it ==rains== tomorrow, I ==will stay== home.",
    why: '在 if / when / before / after / as soon as 引導的時間或條件副詞子句中，必須用現在簡單式代替未來式，不能寫 will。'
  },
  remember: '時間條件子句「主將從現」；because/although 接子句，because of/despite 接名詞！',
  examTip: '會考必殺題：先分辨 ==if== 是「如果（條件副詞子句，不可用 will）」還是「是否（名詞子句，可用 will）」！'
};

window.TW_MINDMAP_DATA['TW-27'] = {
  title: '名詞子句 that / whether / wh-',
  center: 'Noun\nClauses',
  core: '==名詞子句== 把一整句話當作「一個名詞」使用，可在句中擔任 ==主詞、受詞或補語==，且內部一律維持 ==直述句語序（S + V）==。',
  branches: [
    {
      title: 'that 引導直述事實（當受詞可省略）',
      color: '#D9534F',
      examples: [
        { en: "I believe ==(that) you will do== well on the test.", zh: '我相信你這次考試會考得很好。' },
        { en: "She told me ==(that) the store was== closed.", zh: '她告訴我那家店關門了。' }
      ],
      note: 'think / know / believe / hope / say + (that) + S + V'
    },
    {
      title: 'that 子句當主詞（不可省略 that）',
      color: '#2980B9',
      examples: [
        { en: "==That== he won first prize ==surprised== everyone.", zh: '他贏得第一名這件事讓大家很驚訝。' },
        { en: "==It== is true ==that== practice makes perfect.", zh: '熟能生巧是真的。（虛主詞 It 移後）' }
      ],
      note: '當主詞視為單數配單數動詞；常改用 It is + adj. + that + S + V'
    },
    {
      title: 'whether / if 引導「是否」子句',
      color: '#27AE60',
      examples: [
        { en: "I don't know ==whether (if) he will come== tonight.", zh: '我不知道他今晚是否會來。' },
        { en: "==Whether== we go hiking ==depends== on the weather.", zh: '我們是否去健行取決於天氣。' }
      ],
      note: '表「是否」時，放句首當主詞、介系詞後、或緊接 or not 時只能用 whether'
    },
    {
      title: 'Wh- 疑問詞引導名詞子句',
      color: '#8E44AD',
      examples: [
        { en: "Please tell me ==where the MRT station is==.", zh: '請告訴我捷運站在哪裡。' },
        { en: "==What you said== ==makes== total sense.", zh: '你說的話非常有道理。' }
      ],
      note: 'wh- + S + V，絕對不可倒裝成疑問句語序'
    },
    {
      title: '當補語或同位語名詞子句',
      color: '#E67E22',
      examples: [
        { en: "The problem is ==that we don't have enough time==.", zh: '問題在於我們沒有足夠的時間。' },
        { en: "The news ==that school is canceled== made us cheer.", zh: '停課的消息讓我們歡呼。' }
      ],
      note: 'news / fact / idea / belief 後面常接 that 同位語子句說明內容'
    },
    {
      title: 'that vs what 的關鍵分辨',
      color: '#16A085',
      examples: [
        { en: "I know ==that== he bought a new phone. (句意完整)", zh: '我知道他買了一支新手機。' },
        { en: "I know ==what== he bought yesterday. (缺受詞)", zh: '我知道他昨天買了什麼。' }
      ],
      note: '後面子句完整不缺主／受詞用 that；缺主詞或受詞時用 what'
    }
  ],
  mistake: {
    wrong: "If he will join us or not is still unknown.",
    right: "==Whether== he will join us or not ==is== still unknown.",
    why: '表「是否」的名詞子句放句首當主詞，或與 or not 連用時，只能用 whether，不可用 if。'
  },
  remember: '名詞子句當單數，語序直述不倒裝；完整用 that，缺詞用 what！',
  examTip: '判斷 ==that vs what== 最快解法：遮掉連接詞看後面——子句 ==S+V+O 完整== 就選 ==that==，少了主詞或受詞就選 ==what==！'
};

window.TW_MINDMAP_DATA['TW-28'] = {
  title: '關係代名詞 who / whom / whose / which / that',
  center: 'Relative\nPronouns',
  core: '==關係代名詞== 兼具「連接詞」與「代名詞」雙重功能，引導 ==形容詞子句== 修飾前面的 ==先行詞（名詞）==。',
  branches: [
    {
      title: '先行詞是「人」：who / whom / that',
      color: '#D9534F',
      examples: [
        { en: "The girl ==who (that)== sits next to me is from Tainan.", zh: '坐在我旁邊的女孩來自台南。（主格）' },
        { en: "The teacher ==(whom/who/that)== we met is very kind.", zh: '我們遇到的那位老師很親切。（受格可省）' }
      ],
      note: '主格用 who / that（不可省）；受格用 whom / who / that（可省）'
    },
    {
      title: '先行詞是「事物／動物」：which / that',
      color: '#2980B9',
      examples: [
        { en: "The scooter ==which (that)== is parked outside is mine.", zh: '停在外面的那台機車是我的。' },
        { en: "The cake ==(which/that)== Mom baked smells great.", zh: '媽媽烤的蛋糕聞起來好香。' }
      ],
      note: '物的主格與受格都用 which / that，受格關代可省略'
    },
    {
      title: '所有格關代：whose（人／物皆可）',
      color: '#27AE60',
      examples: [
        { en: "I have a friend ==whose== father is a pilot.", zh: '我有一個爸爸是機師的朋友。' },
        { en: "We visited a house ==whose== roof was painted blue.", zh: '我們參觀了一間屋頂漆成藍色的房子。' }
      ],
      note: 'whose 後面必接名詞（表「……的」），人與物都能用'
    },
    {
      title: '只能用 that 的必考情境',
      color: '#8E44AD',
      examples: [
        { en: "This is ==the best== movie ==that== I have ever seen.", zh: '這是我看過最棒的電影。' },
        { en: "I saw a boy ==and== his dog ==that== were running.", zh: '我看到一個男孩和他的狗正在奔跑。' }
      ],
      note: '先行詞含最高級、序數、the only / the very / all，或「人 + 物」並用時必用 that'
    },
    {
      title: '不能用 that 的兩大地雷',
      color: '#E67E22',
      examples: [
        { en: "Taipei 101==, which== is famous worldwide, is in Xinyi.", zh: '聞名全球的台北 101 位在信義區。（逗號後）' },
        { en: "This is the house ==in which== I grew up.", zh: '這就是我長大的房子。（介系詞後）' }
      ],
      note: '「逗號後（非限定用法）」與「介系詞後」絕對不可用 that，也不可省略關代'
    },
    {
      title: '關代後的動詞單複數',
      color: '#16A085',
      examples: [
        { en: "The students ==who== ==study== here are friendly.", zh: '在這裡讀書的學生們很友善。' },
        { en: "He is ==one of the players== ==who== ==have== won.", zh: '他是曾獲勝的選手之一。（先行詞為 players）' }
      ],
      note: '主格關代後面的動詞，須與前面的「先行詞」保持單複數一致'
    }
  ],
  table: {
    title: '關係代名詞格位速查表',
    headers: ['先行詞', '主格（不可省）', '受格（可省略）', '所有格（＋名詞）'],
    rows: [
      ['人', 'who / that', 'whom / who / that', 'whose'],
      ['事物／動物', 'which / that', 'which / that', 'whose'],
      ['人＋物／最高級', 'that', 'that', 'whose'],
      ['逗號後／介系詞後', 'who / which（禁用 that）', 'whom / which（不可省）', 'whose']
    ]
  },
  mistake: {
    wrong: "My uncle, that lives in Taichung, is a chef.",
    right: "My uncle==, who== lives in Taichung, is a chef.",
    why: '逗號後屬於非限定用法（補充說明），絕對不能用 that，先行詞是人必須改用 who。'
  },
  remember: '先看先行詞（人/物），再看缺格位（主/受/所有）；逗號介詞後禁 that！',
  examTip: '作答三步驟：①看先行詞是人或物 → ②看空格前有無 ==逗號或介系詞==（有就刪 that）→ ③看空格後是動詞（主格）、名詞（whose）還是完整 S+V（受格）！'
};

window.TW_MINDMAP_DATA['TW-29'] = {
  title: '關係副詞 where / when / why 與 what 的用法',
  center: 'Relative Adverbs\n& what',
  core: '==關係副詞（where / when / why）== 等於「介系詞 + which」，後方接 ==完整子句==；==what== 等於「the thing(s) which」，前面 ==絕不加先行詞==。',
  branches: [
    {
      title: '地點關係副詞 where (= in/at/on which)',
      color: '#D9534F',
      examples: [
        { en: "This is the cafe ==where== we first met.", zh: '這就是我們第一次見面的咖啡廳。' },
        { en: "Tainan is the city ==where== I was born.", zh: '台南是我出生的城市。' }
      ],
      note: '先行詞為地點，且後面子句完整不缺主詞或受詞時用 where'
    },
    {
      title: '時間關係副詞 when (= on/in/at which)',
      color: '#2980B9',
      examples: [
        { en: "I still remember the day ==when== we graduated.", zh: '我還記得我們畢業的那一天。' },
        { en: "Summer is the season ==when== typhoons often hit.", zh: '夏天是颱風經常來襲的季節。' }
      ],
      note: '先行詞為時間名詞（day / year / time），且後面子句完整時用 when'
    },
    {
      title: '原因關係副詞 why (= for which)',
      color: '#27AE60',
      examples: [
        { en: "Tell me the reason ==why== you were late.", zh: '告訴我你遲到的原因。' },
        { en: "That is ==(the reason) why== he quit the club.", zh: '那就是他退出社團的原因。' }
      ],
      note: '先行詞為 the reason，常可省略 the reason 或 why 其中之一'
    },
    {
      title: 'where vs which（學測最愛考！）',
      color: '#8E44AD',
      examples: [
        { en: "This is the school ==where== I ==study==. (完整)", zh: '這是我就讀的學校。（study 不及物）' },
        { en: "This is the school ==which== I ==visited==. (缺受詞)", zh: '這是我參觀過的學校。（visit 缺受詞）' }
      ],
      note: '看到地點別急著選 where！先檢查後面動詞有沒有缺受詞'
    },
    {
      title: '複合關代 what (= the thing(s) which)',
      color: '#E67E22',
      examples: [
        { en: "I didn't hear ==what== you just said.", zh: '我沒聽到你剛剛說的話。' },
        { en: "==What== matters most ==is== your health.", zh: '最重要的是你的健康。' }
      ],
      note: 'what 本身已包含先行詞，前面不能再出現名詞先行詞'
    },
    {
      title: 'the way + (that / in which) 表方式',
      color: '#16A085',
      examples: [
        { en: "I like ==the way== (that) she teaches English.", zh: '我喜歡她教英文的方式。' },
        { en: "I like ==how== she teaches English.", zh: '我喜歡她教英文的方式。' }
      ],
      note: 'the way 和 how 絕不可連用（不可寫 the way how）'
    }
  ],
  mistake: {
    wrong: "This is the museum where we visited last week.",
    right: "This is the museum ==which (that)== we visited last week.",
    why: 'visited 是及物動詞，後面缺少受詞（visited the museum），所以必須用關係代名詞 which/that，而非關係副詞 where。'
  },
  remember: '後句完整用 where/when/why，後句缺詞用 which/that；what 前面沒先行詞！',
  examTip: '學測文法填空必考陷阱：地點後面未必是 where！把先行詞代回後句——需要加介系詞（in/at）才選 ==where==，直接當受詞就選 ==which==。'
};

window.TW_MINDMAP_DATA['TW-30'] = {
  title: '間接問句',
  center: 'Indirect\nQuestions',
  core: '把疑問句放進另一個句子裡當受詞時，稱為 ==間接問句==，最大鐵則是 ==疑問詞 + 主詞 + 動詞（直述句語序，不可倒裝）==。',
  branches: [
    {
      title: '基本轉換：Wh- 問句變直述語序',
      color: '#D9534F',
      examples: [
        { en: "Do you know ==where the restroom is==?", zh: '你知道洗手間在哪裡嗎？' },
        { en: "Could you tell me ==what time the train leaves==?", zh: '請問你能告訴我火車幾點開嗎？' }
      ],
      note: '把 be 動詞搬回主詞後；刪除 do/does/did 並把動詞變回正確時態'
    },
    {
      title: '刪除 do / does / did 並還原時態',
      color: '#2980B9',
      examples: [
        { en: "I wonder ==where he lives==. (← Where does he live?)", zh: '我想知道他住在哪裡。' },
        { en: "She asked ==when the movie started==. (← When did…start?)", zh: '她問電影是什麼時候開始的。' }
      ],
      note: '去掉 does 動詞要加 -s；去掉 did 動詞要變過去式！'
    },
    {
      title: 'Yes/No 問句改用 if / whether',
      color: '#27AE60',
      examples: [
        { en: "Can you tell me ==if (whether) this seat is taken==?", zh: '請問你可以告訴我這座位有人坐嗎？' },
        { en: "He asked me ==whether I liked== bubble tea or not.", zh: '他問我喜不喜歡珍珠奶茶。' }
      ],
      note: '沒有 Wh- 疑問詞的問句，加上 if 或 whether 表「是否」'
    },
    {
      title: 'Wh- 本身當主詞（語序不變）',
      color: '#8E44AD',
      examples: [
        { en: "Do you know ==who broke the vase==?", zh: '你知道是誰打破花瓶的嗎？' },
        { en: "Tell me ==what happened== at school today.", zh: '告訴我今天在學校發生了什麼事。' }
      ],
      note: 'Who / What 本身就是主詞時，直接保留「Who/What + V」即可'
    },
    {
      title: '特殊移前：do you think / believe / guess',
      color: '#E67E22',
      examples: [
        { en: "==Who== do you think ==will win== the game?", zh: '你認為誰會贏得這場比賽？' },
        { en: "==Where== do you guess ==she went==?", zh: '你猜她去哪裡了？' }
      ],
      note: '遇到 think / believe / guess / suppose，須把 Wh- 疑問詞移到整個句子的最前面'
    },
    {
      title: '標點符號看主要子句',
      color: '#16A085',
      examples: [
        { en: "==I don't know== where he went==.== (直述句用句號)", zh: '我不知道他去哪裡了。' },
        { en: "==Do you know== where he went==?== (疑問句用問號)", zh: '你知道他去哪裡了嗎？' }
      ],
      note: '句尾是句號還是問號，完全取決於前面的主要子句'
    }
  ],
  mistake: {
    wrong: "Can you tell me where is the nearest MRT station?",
    right: "Can you tell me ==where the nearest MRT station is==?",
    why: '間接問句不能倒裝！be 動詞 is 必須放回主詞（the nearest MRT station）之後。'
  },
  remember: '間接問句不倒裝：去 do/does/did 變時態，遇 think/guess 把 Wh- 搬句首！',
  examTip: '會考題看到 ==Could you tell me / Do you know / I wonder== 後接空格，立刻刪掉所有「疑問詞 + be/助動詞 + S」的倒裝選項！'
};

window.TW_MINDMAP_DATA['TW-31'] = {
  title: '簡單句・合句・複句・複合句',
  center: '4 Sentence\nTypes',
  core: '英文句子依 ==獨立子句（主句）== 與 ==從屬子句（子句）== 的數量組合，分為四大句構，看懂它就能拆解學測超長難句。',
  branches: [
    {
      title: '簡單句（Simple Sentence）',
      color: '#D9534F',
      examples: [
        { en: "==Tom== ==rode== his bike to school this morning.", zh: '湯姆今天早上騎腳踏車去上學。' },
        { en: "==Amy and Ben== ==studied and practiced== together.", zh: '艾咪和班一起讀書和練習。（仍為 1 組主句）' }
      ],
      note: '結構：1 個獨立子句（可含複數主詞或並列動詞，但仍只算 1 句）'
    },
    {
      title: '合句（Compound Sentence）',
      color: '#2980B9',
      examples: [
        { en: "It was late==, so== we took the last MRT home.", zh: '時間很晚了，所以我們搭最後一班捷運回家。' },
        { en: "She loves dogs==; however,== her brother prefers cats.", zh: '她喜歡狗；然而，她哥哥比較喜歡貓。' }
      ],
      note: '結構：獨立子句 + (, FANBOYS 或 ;) + 獨立子句（兩邊地位相等）'
    },
    {
      title: '複句（Complex Sentence）',
      color: '#27AE60',
      examples: [
        { en: "==Because it rained==, we played board games inside.", zh: '因為下雨了，我們在室內玩桌遊。（副詞子句）' },
        { en: "I know the boy ==who won the speech contest==.", zh: '我認識贏得演講比賽的那位男孩。（形容詞子句）' }
      ],
      note: '結構：1 個主要子句 + 至少 1 個從屬子句（名詞／形容詞／副詞子句）'
    },
    {
      title: '複合句（Compound-Complex）',
      color: '#8E44AD',
      examples: [
        { en: "==When the bell rang==, we packed up==, and== we left.", zh: '鐘響時，我們收拾書包，然後離開了。' },
        { en: "Although he was tired, he studied==, so== he passed.", zh: '雖然他很累，他還是讀了書，所以他及格了。' }
      ],
      note: '結構：2 個以上獨立子句 + 至少 1 個從屬子句（寫作高分句型）'
    },
    {
      title: '常見逗號拼接錯誤（Comma Splice）',
      color: '#E67E22',
      examples: [
        { en: "The bus was full==, so== I walked home. (正確)", zh: '公車滿了，所以我走路回家。' },
        { en: "The bus was full==;== I walked home. (用分號也正確)", zh: '公車滿了；我走路回家。' }
      ],
      note: '兩個完整句子中間「不能只放逗號」，必須補連接詞或改用分號／句號'
    },
    {
      title: '長難句 3 秒拆解法',
      color: '#16A085',
      examples: [
        { en: "The book ==(that I borrowed yesterday)== ==is== great.", zh: '（我昨天借的）那本書很棒。' },
        { en: "==If you focus==, you ==will understand== the text.", zh: '（如果你專心，）你就會看懂這篇文章。' }
      ],
      note: '先用括號框出從屬子句與介系詞片語，剩下的就是主幹 S + V！'
    }
  ],
  mistake: {
    wrong: "I was very hungry, I ate two bowls of beef noodles.",
    right: "I was very hungry==, so== I ate two bowls of beef noodles.",
    why: '兩個獨立子句之間只用逗號連接會造成「逗號拼接錯誤（Comma Splice）」，必須加上對等連接詞（so）或改用分號（;）。'
  },
  remember: '1 主簡單、主＋主合句、主＋從複句；兩句之間絕不單靠逗號連！',
  examTip: '學測作文要拿高分，別整篇都寫簡單句！適度交替使用 ==複句（because / although / which）== 與 ==合句（but / so）== 就能立刻拉高句型分數。'
};

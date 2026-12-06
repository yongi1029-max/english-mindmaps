/**
 * 台灣國高中 55 張文法特輯：TW-01 ～ TW-16
 * 模組 1｜詞性（TW-01 ～ TW-08）
 * 模組 2｜動詞與時態（TW-09 ～ TW-16）
 */
window.TW_MINDMAP_DATA = window.TW_MINDMAP_DATA || {};

window.TW_MINDMAP_DATA['TW-01'] = {
  title: "八大詞性",
  center: "8 Parts of\nSpeech",
  core: "英文單字依功能分為==八大詞性==：先看詞性決定它在句子裡的位置（主詞、動詞、修飾語或連接詞），克漏字與文意字彙就能快速刪去錯誤選項。",
  branches: [
    {
      title: "名詞 (n.) 與代名詞 (pron.)",
      color: "#D9534F",
      examples: [
        { en: "My ==classmate== forgot ==his== lunchbox on the MRT.", zh: "我同學把他的便當忘在捷運上了。" },
        { en: "==She== bought a cup of ==bubble tea== after cram school.", zh: "她補習完買了一杯珍珠奶茶。" }
      ],
      note: "名詞＝人／事／物；代名詞用來取代名詞，避免重複"
    },
    {
      title: "動詞 (v.)",
      color: "#2980B9",
      examples: [
        { en: "We ==study== English at the library every Saturday.", zh: "我們每週六都在圖書館讀英文。" },
        { en: "This beef noodle soup ==smells== amazing!", zh: "這碗牛肉麵聞起來超香！" }
      ],
      note: "句子核心！含動作動詞、be 動詞與連綴動詞（look / smell / feel）"
    },
    {
      title: "形容詞 (adj.)",
      color: "#27AE60",
      examples: [
        { en: "Taipei has a ==convenient== and ==clean== subway system.", zh: "台北有方便又乾淨的捷運系統。" },
        { en: "The math exam was ==difficult== for most students.", zh: "這次數學段考對大多數學生來說很難。" }
      ],
      note: "修飾名詞：放「名詞前」或「be／連綴動詞後」"
    },
    {
      title: "副詞 (adv.)",
      color: "#8E44AD",
      examples: [
        { en: "Kevin ran ==quickly== to catch the school bus.", zh: "凱文跑得很快以趕上校車。" },
        { en: "The night market is ==very== crowded on weekends.", zh: "夜市在週末非常擁擠。" }
      ],
      note: "修飾動詞、形容詞、其他副詞或整句（常以 -ly 結尾）"
    },
    {
      title: "介系詞 (prep.)",
      color: "#E67E22",
      examples: [
        { en: "Our club meets ==at== 4:30 ==in== the music room.", zh: "我們社團四點半在音樂教室集合。" },
        { en: "Put your phone ==on== the desk before the test.", zh: "考試前把手機放在桌上。" }
      ],
      note: "介系詞＋名詞／V-ing，用來表示時間、地點、方向或方式"
    },
    {
      title: "連接詞 (conj.) 與感嘆詞 (interj.)",
      color: "#16A085",
      examples: [
        { en: "I wanted to go out, ==but== it started to rain heavily.", zh: "我想出門，但開始下大雨了。" },
        { en: "==Wow==! You got a perfect score ==because== you practiced hard.", zh: "哇！你因為努力練習而考了滿分。" }
      ],
      note: "連接詞串接字、片語或子句；感嘆詞表達情緒（Oh / Wow / Ouch）"
    }
  ],
  mistake: {
    wrong: "She speaks English very good.",
    right: "She speaks English very well.",
    why: "修飾動詞 speaks 要用副詞 well，不能用形容詞 good。"
  },
  remember: "名代動形副、介連感嘆詞；先找主詞動詞，再看誰修飾誰。",
  examTip: "會考／學測文意字彙與克漏字先看空格前後：==冠詞/所有格後放名詞==、==be動詞後放形容詞==、==修飾一般動詞放副詞==。"
};

window.TW_MINDMAP_DATA['TW-02'] = {
  title: "名詞：可數與不可數",
  center: "Countable &\nUncountable",
  core: "名詞分為==可數名詞==（單數須加冠詞或所有格、複數加 -s/-es）與==不可數名詞==（無複數形、永遠搭配單數動詞，須靠單位詞計量）。",
  branches: [
    {
      title: "可數名詞規則複數",
      color: "#D9534F",
      examples: [
        { en: "I packed two ==sandwiches== and three ==apples== for the field trip.", zh: "我為校外教學準備了兩個三明治和三顆蘋果。" },
        { en: "There are many ==libraries== and ==buses== near my school.", zh: "我學校附近有很多圖書館和公車。" }
      ],
      note: "字尾 s/x/ch/sh 加 -es；子音+y 去 y 加 -ies"
    },
    {
      title: "不規則複數與單複數同形",
      color: "#2980B9",
      examples: [
        { en: "The ==children== brushed their ==teeth== before bed.", zh: "孩子們睡前刷了牙。" },
        { en: "We saw five ==sheep== and three ==deer== at Cingjing Farm.", zh: "我們在清境農場看到五隻綿羊和三隻鹿。" }
      ],
      note: "child→children, tooth→teeth, foot→feet；fish/sheep/deer 單複數同形"
    },
    {
      title: "高頻不可數名詞（段考必背）",
      color: "#27AE60",
      examples: [
        { en: "Our teacher gave us helpful ==advice== and less ==homework==.", zh: "老師給了我們有用的建議和較少的作業。" },
        { en: "Check the ==information== and ==news== on the school website.", zh: "上學校網站查一下資訊和最新消息。" }
      ],
      note: "advice / homework / information / news / furniture / luggage 絕不加 s"
    },
    {
      title: "不可數名詞的計量單位",
      color: "#8E44AD",
      examples: [
        { en: "Could I have ==two cups of== black tea and ==a piece of== cake?", zh: "可以給我兩杯紅茶和一塊蛋糕嗎？" },
        { en: "She bought ==three bottles of== water at the convenience store.", zh: "她在便利商店買了三瓶水。" }
      ],
      note: "數字 + 單位詞 (s) + of + 不可數名詞；複數加在單位詞上"
    },
    {
      title: "搭配數量詞（many vs much）",
      color: "#E67E22",
      examples: [
        { en: "How ==many== comic books do you have in your room?", zh: "你房間裡有幾本漫畫書？" },
        { en: "We don't have ==much== time left before the bell rings.", zh: "打鐘前我們剩下的時間不多了。" }
      ],
      note: "many / a few + 複數可數；much / a little + 不可數；a lot of 兩者皆可"
    },
    {
      title: "單複數動詞一致陷阱",
      color: "#16A085",
      examples: [
        { en: "The ==news== about the typhoon day ==is== exciting.", zh: "關於颱風假的消息令人興奮。" },
        { en: "A ==pair== of new sneakers ==costs== NT$2,500.", zh: "一雙新球鞋要價 2,500 元。" }
      ],
      note: "news 雖有 s 仍為單數；a pair of + 複數名詞，主詞是 pair 用單數動詞"
    }
  ],
  mistake: {
    wrong: "Mr. Lin gave me many good advices.",
    right: "Mr. Lin gave me a lot of good advice.",
    why: "advice 是不可數名詞，不能用 many 修飾，也不能加 s（要計量可說 a piece of advice）。"
  },
  remember: "資訊新聞作業建議家具行李，全都不可數、不加 a/an 也不加 s！",
  examTip: "看到 ==news / homework / advice / information / money / weather== 直接當==單數不可數==，搭配 ==is / much / a little==。"
};

window.TW_MINDMAP_DATA['TW-03'] = {
  title: "代名詞：主格・受格・所有格・反身",
  center: "Pronouns\nOverview",
  core: "代名詞依句子中的位置變換格位：==主格==當主詞、==受格==當受詞、==所有格==修飾名詞、==所有格代名詞==獨立代替「某人的東西」、==反身代名詞==表主詞與受詞為同一人。",
  branches: [
    {
      title: "主格（放動詞前當主詞）",
      color: "#D9534F",
      examples: [
        { en: "==He== and ==I== are in the same basketball team.", zh: "他和我在同一個籃球隊。" },
        { en: "==They== took the High Speed Rail to Kaohsiung.", zh: "他們搭高鐵去高雄。" }
      ],
      note: "I / you / he / she / it / we / they；多個人稱並列時，習慣把 I 放最後"
    },
    {
      title: "受格（放動詞或介系詞後）",
      color: "#2980B9",
      examples: [
        { en: "Please pass ==me== the soy sauce.", zh: "請把醬油遞給我。" },
        { en: "My aunt bought this jacket for ==him== and ==us==.", zh: "我阿姨買這件外套給他和我們。" }
      ],
      note: "me / you / him / her / it / us / them；介系詞（to/for/with/between）後必用受格"
    },
    {
      title: "所有格（後面一定要接名詞）",
      color: "#27AE60",
      examples: [
        { en: "==Her== notebook is neater than ==my== notebook.", zh: "她的筆記本比我的筆記本整齊。" },
        { en: "The dog wagged ==its== tail happily.", zh: "那隻狗開心地搖著牠的尾巴。" }
      ],
      note: "my / your / his / her / its / our / their + 名詞（注意 its 沒撇號！）"
    },
    {
      title: "所有格代名詞（= 所有格 + 名詞）",
      color: "#8E44AD",
      examples: [
        { en: "My umbrella is broken. Can I borrow ==yours==?", zh: "我的雨傘壞了。我可以借你的嗎？" },
        { en: "This green water bottle isn't ==mine==; it's ==hers==.", zh: "這支綠色水壺不是我的；是她的。" }
      ],
      note: "mine / yours / his / hers / ours / theirs，後面絕不再加名詞"
    },
    {
      title: "反身代名詞（主詞＝受詞）",
      color: "#E67E22",
      examples: [
        { en: "Be careful not to cut ==yourself== with the scissors.", zh: "小心別用剪刀割傷你自己。" },
        { en: "The students prepared the skit all by ==themselves==.", zh: "學生們完全靠自己準備這齣短劇。" }
      ],
      note: "單數 -self / 複數 -selves；常見片語：by oneself（獨自）、enjoy oneself（玩得開心）"
    },
    {
      title: "反身代名詞表強調",
      color: "#16A085",
      examples: [
        { en: "The principal ==himself== came to cheer for our class.", zh: "校長親自來為我們班加油。" },
        { en: "I fixed the bicycle ==myself== without asking Dad.", zh: "我自己修好腳踏車，沒有問爸爸。" }
      ],
      note: "放名詞後或句尾表「親自／自己」，拿掉後句子文法依然完整"
    }
  ],
  table: {
    title: "人稱代名詞五格速查表",
    headers: ["主格", "受格", "所有格 (+N)", "所有格代名詞", "反身代名詞"],
    rows: [
      ["I / we", "me / us", "my / our", "mine / ours", "myself / ourselves"],
      ["you", "you", "your", "yours", "yourself / yourselves"],
      ["he / she / it", "him / her / it", "his / her / its", "his / hers / —", "himself / herself / itself"],
      ["they", "them", "their", "theirs", "themselves"]
    ]
  },
  mistake: {
    wrong: "Between you and I, the quiz was super easy.",
    right: "Between you and me, the quiz was super easy.",
    why: "between 是介系詞，後面不論有幾個代名詞都必須用受格（me），不能用主格 I。"
  },
  remember: "動詞前用主格，動介後用受格；有名詞用所有格，沒名詞用所有代。",
  examTip: "段考超愛考 ==its（牠的）vs it's（它是）==，以及 ==介系詞 + 受格==（如 between you and ==me==）、==by oneself==（靠自己）。"
};

window.TW_MINDMAP_DATA['TW-04'] = {
  title: "冠詞 a / an / the",
  center: "Articles:\na · an · the",
  core: "==a / an== 用於「首次提到、不特定」的單數可數名詞（看==發音==決定）；==the== 用於「特定、唯一、最高級或再次提到」的名詞；三餐、球類、學科通常==不加冠詞==。",
  branches: [
    {
      title: "a vs an 看「發音」不看字母",
      color: "#D9534F",
      examples: [
        { en: "It takes ==an hour== to drive to Yilan, and she is ==an honest== girl.", zh: "開車去宜蘭要一小時，而且她是個誠實的女孩。" },
        { en: "He wants to study at ==a university== in ==a European== country.", zh: "他想到歐洲國家的某間大學讀書。" }
      ],
      note: "母音發音開頭用 an（hour / honest / MBA）；子音發音開頭用 a（university / uniform / useful）"
    },
    {
      title: "the 表特定或再次提到",
      color: "#2980B9",
      examples: [
        { en: "I bought a manga yesterday. ==The== manga was hilarious.", zh: "我昨天買了一本漫畫。那本漫畫超好笑。" },
        { en: "Please turn off ==the== air conditioner before leaving ==the== classroom.", zh: "離開教室前請把冷氣關掉。" }
      ],
      note: "雙方都知道指哪一個，或前文已提過的名詞，一律加 the"
    },
    {
      title: "獨一無二、序數與最高級",
      color: "#27AE60",
      examples: [
        { en: "==The== sun rises in ==the== east every morning.", zh: "太陽每天早上從東方升起。" },
        { en: "Taipei 101 is ==the== tallest building in Taiwan, and I live on ==the== fifth floor.", zh: "台北 101 是台灣最高的大樓，而我住在五樓。" }
      ],
      note: "the sun / the moon / the earth / the first / the best 必加 the"
    },
    {
      title: "樂器要加 the vs 球類不加 the",
      color: "#8E44AD",
      examples: [
        { en: "Amy plays ==the piano== and ==the violin== very well.", zh: "艾咪鋼琴和小提琴都彈拉得很好。" },
        { en: "After school, we play ==basketball== and ==badminton==.", zh: "放學後我們打籃球和羽球。" }
      ],
      note: "play + the + 樂器；play + 球類運動／棋類（不加 the）"
    },
    {
      title: "零冠詞：三餐・學科・語言・交通",
      color: "#E67E22",
      examples: [
        { en: "We had ==breakfast== early and went to school ==by bus==.", zh: "我們很早吃早餐，然後搭公車上學。" },
        { en: "My favorite subjects are ==English== and ==history==.", zh: "我最喜歡的科目是英文和歷史。" }
      ],
      note: "have breakfast/lunch/dinner、by MRT/train、學科語言不加冠詞"
    },
    {
      title: "加 the 與不加 the 意思不同",
      color: "#16A085",
      examples: [
        { en: "Jason is ==in hospital== because he broke his leg.", zh: "傑森因為摔斷腿住院了。" },
        { en: "We went to ==the hospital== to visit Jason.", zh: "我們去醫院探望傑森。" }
      ],
      note: "go to school/bed/church 表「做該場所的活動」；加 the 表「去那個建築物」"
    }
  ],
  mistake: {
    wrong: "He is an university student who plays piano well.",
    right: "He is a university student who plays the piano well.",
    why: "university 開頭發 /j/ 子音所以用 a；樂器 piano 前面必須加 the。"
  },
  remember: "a/an 看發音不看字，樂器加 the 球類免，三餐學科交通零冠詞。",
  examTip: "段考陷阱 Top 3：==an hour / an honest boy==（h 不發音）、==a university / a useful tool==（u 發 /ju/）、==play the guitar vs play baseball==。"
};

window.TW_MINDMAP_DATA['TW-05'] = {
  title: "形容詞：位置・順序・-ed 與 -ing",
  center: "Adjectives &\nOrder",
  core: "形容詞用來修飾名詞，放於==名詞前==或==be／連綴動詞後==；多個形容詞連用有固定順序；情緒形容詞則以 ==-ed（人感到）== 與 ==-ing（事物令人）== 區分。",
  branches: [
    {
      title: "位置一：名詞前 vs 連綴動詞後",
      color: "#D9534F",
      examples: [
        { en: "We watched a ==touching== movie last night.", zh: "我們昨晚看了一部感人的電影。" },
        { en: "Your new haircut ==looks great==!", zh: "你的新髮型看起來很棒！" }
      ],
      note: "連綴動詞（be / look / sound / smell / taste / feel / become / get）+ 形容詞"
    },
    {
      title: "位置二：複合不定代名詞後",
      color: "#2980B9",
      examples: [
        { en: "Is there ==anything special== at the night market?", zh: "夜市裡有什麼特別的東西嗎？" },
        { en: "I want to drink ==something cold== right now.", zh: "我現在想喝點冰的東西。" }
      ],
      note: "something / anything / nothing / someone + 形容詞（形容詞要放後面！）"
    },
    {
      title: "多個形容詞的排列順序",
      color: "#27AE60",
      examples: [
        { en: "She bought a ==cute small white== puppy.", zh: "她買了一隻可愛的白色小狗。" },
        { en: "Grandma has an ==old round wooden== table.", zh: "阿嬤有一張老舊的圓形木桌。" }
      ],
      note: "口訣 OSASCOMP：主觀評價→大小→新舊→形狀→顏色→國籍→材質→名詞"
    },
    {
      title: "情緒形容詞：-ed（人感到…）",
      color: "#8E44AD",
      examples: [
        { en: "All the students are ==excited== about the graduation trip.", zh: "所有學生都對畢業旅行感到很興奮。" },
        { en: "I felt ==tired== and ==bored== after the three-hour lecture.", zh: "聽完三小時的演講後我覺得又累又無聊。" }
      ],
      note: "主詞是「人」：be interested in / be excited about / be bored with / be surprised at"
    },
    {
      title: "情緒形容詞：-ing（令人…的）",
      color: "#E67E22",
      examples: [
        { en: "The roller coaster ride was ==exciting==!", zh: "雲霄飛車之旅真令人興奮！" },
        { en: "Mr. Chen is an ==interesting== teacher, so nobody sleeps in class.", zh: "陳老師是一位有趣的老師，所以沒人在課堂上睡覺。" }
      ],
      note: "描述事物（或「令人感到某特質的人」），常搭配 to + 人"
    },
    {
      title: "複合形容詞（連字號不加 s）",
      color: "#16A085",
      examples: [
        { en: "We have a ==ten-minute== break between classes.", zh: "我們下課有十分鐘的休息時間。" },
        { en: "My cousin is a ==fifteen-year-old== high school student.", zh: "我表弟是一名十五歲的高中生。" }
      ],
      note: "數字-單數名詞 組成複合形容詞放名詞前，中間名詞絕不加 s"
    }
  ],
  mistake: {
    wrong: "The comic book is very interested, and I want to buy something new book.",
    right: "The comic book is very interesting, and I want to buy something new.",
    why: "書是「令人感興趣的」要用 interesting；something 本身已包含「東西」，後面直接加形容詞即可。"
  },
  remember: "人感 -ed 物令 -ing，something 形容放後面，連字號複合詞不加 s。",
  examTip: "看到 ==something / anything / nothing==，形容詞立刻放後面；看到 ==a 5-day trip==，中間名詞絕不加 s！"
};

window.TW_MINDMAP_DATA['TW-06'] = {
  title: "副詞：種類・位置・頻率副詞",
  center: "Adverbs &\nFrequency",
  core: "副詞用來修飾==動詞、形容詞、其他副詞或整句==；其中==頻率副詞==的位置（be／助動詞後、一般動詞前）是國中段考與會考最常考的重點。",
  branches: [
    {
      title: "情狀副詞（形容詞 + ly）",
      color: "#D9534F",
      examples: [
        { en: "Please listen ==carefully== when the teacher explains the rules.", zh: "老師講解規則時請仔細聽。" },
        { en: "She smiled ==happily== when she saw her test grade.", zh: "她看到考試成績時開心地笑了。" }
      ],
      note: "一般加 -ly；子音+y 去 y 加 -ily（happy→happily）；常放動詞或受詞之後"
    },
    {
      title: "形副同形與不規則變化",
      color: "#2980B9",
      examples: [
        { en: "He runs ==fast== and gets up ==early== every morning.", zh: "他跑得很快，而且每天早上都很早起。" },
        { en: "We studied ==hard== for the mock exam.", zh: "我們為了模擬考非常努力讀書。" }
      ],
      note: "fast / early / late / hard 形副同形；good→well（注意 hardly＝幾乎不，不是努力地！）"
    },
    {
      title: "頻率副詞光譜（100% → 0%）",
      color: "#27AE60",
      examples: [
        { en: "I ==always== drink soy milk for breakfast, and I ==never== drink coffee.", zh: "我早餐總是喝豆漿，而且從不喝咖啡。" },
        { en: "He ==seldom== plays video games on school nights.", zh: "他上學日的晚上很少打電動。" }
      ],
      note: "always (100%) > usually > often > sometimes > seldom / rarely > never (0%)"
    },
    {
      title: "頻率副詞的位置口訣",
      color: "#8E44AD",
      examples: [
        { en: "Emma ==is always== polite to her teachers.", zh: "艾瑪對老師總是很禮貌。" },
        { en: "We ==often go== to the library, and we ==can usually== find a seat.", zh: "我們常去圖書館，而且通常能找到位子。" }
      ],
      note: "口訣：be 動詞與助動詞「後」，一般動詞「前」（簡答句例外：Yes, I always am.）"
    },
    {
      title: "程度副詞與時間／地點副詞",
      color: "#E67E22",
      examples: [
        { en: "This iced mango shaved ice is ==so== delicious!", zh: "這碗芒果冰真的太好吃了！" },
        { en: "They practiced dancing ==at school yesterday==.", zh: "他們昨天在學校練舞。" }
      ],
      note: "程度副詞放形／副前（very / quite / too）；句尾順序為「地點＋時間」（小單位在前）"
    },
    {
      title: "似副詞實為形容詞的陷阱",
      color: "#16A085",
      examples: [
        { en: "Our homeroom teacher is very ==friendly==.", zh: "我們班導非常親切。" },
        { en: "The old man felt ==lonely== on the rainy night.", zh: "老先生在雨夜裡感到孤單。" }
      ],
      note: "friendly / lovely / lonely / lively 雖以 -ly 結尾，卻是「形容詞」（名詞 + ly = 形容詞）"
    }
  ],
  mistake: {
    wrong: "He always is late for school, and he studies hardly.",
    right: "He is always late for school, and he studies hard.",
    why: "頻率副詞要放在 be 動詞之後；hardly 意思是「幾乎不」，努力讀書要用 hard。"
  },
  remember: "頻率副詞「be助後、動前」；hardly 是幾乎不，friendly 是形容詞！",
  examTip: "簡答句大魔王：問句 Are you often late? → 簡答必須寫 ==Yes, I often am.==（頻率副詞要移到 be 動詞前，不可放句尾）。"
};

window.TW_MINDMAP_DATA['TW-07'] = {
  title: "介系詞（時間）in / on / at…",
  center: "Time\nPrepositions",
  core: "時間介系詞依照範圍大小記憶：==at（點）< on（日）< in（長時段）==；並注意 for / during / since / until 的用法區別。",
  branches: [
    {
      title: "at：精確時間點與時刻",
      color: "#D9534F",
      examples: [
        { en: "The English class starts ==at 8:10== a.m.", zh: "英文課在早上八點十分開始。" },
        { en: "Don't drink too much tea ==at night== or ==at noon==.", zh: "晚上或中午別喝太多茶。" }
      ],
      note: "at + 幾點幾分 / noon / night / midnight / the moment"
    },
    {
      title: "on：特定日子・星期・日期",
      color: "#2980B9",
      examples: [
        { en: "Our school fair is ==on Saturday==, ==on May 12th==.", zh: "我們園遊會在五月十二日星期六。" },
        { en: "We stayed home ==on a rainy morning==.", zh: "我們在一個下雨的早晨待在家裡。" }
      ],
      note: "只要出現星期、日期、特定節日（on Christmas Day）或被修飾的早午晚，一律用 on"
    },
    {
      title: "in：年・月・季節・早午晚・多久後",
      color: "#27AE60",
      examples: [
        { en: "Typhoons often hit Taiwan ==in summer== and ==in August==.", zh: "颱風常在夏天和八月襲擊台灣。" },
        { en: "The train will arrive ==in ten minutes==.", zh: "火車十分鐘後就會進站。" }
      ],
      note: "in + 年/月/季節/世紀/the morning；「in + 一段時間」配未來式表「多久之後」"
    },
    {
      title: "不加介系詞的時間詞",
      color: "#8E44AD",
      examples: [
        { en: "We have a math quiz ==this Friday== and a field trip ==next week==.", zh: "我們這週五有數學小考，下週有校外教學。" },
        { en: "I saw him ==yesterday morning==.", zh: "我昨天早上看到他。" }
      ],
      note: "this / that / next / last / every / yesterday / today / tomorrow 前絕不加 in/on/at"
    },
    {
      title: "for vs during vs since",
      color: "#E67E22",
      examples: [
        { en: "She has lived in Tainan ==for ten years==, ==since 2016==.", zh: "她從 2016 年起就在台南住了十年。" },
        { en: "Nobody spoke ==during the exam==.", zh: "考試期間沒有人說話。" }
      ],
      note: "for + 一段時間；during + 事件名詞；since + 過去時間點（配現在完成式）"
    },
    {
      title: "by（不遲於）vs until（直到）",
      color: "#16A085",
      examples: [
        { en: "Please hand in your report ==by Friday==.", zh: "請在週五之前（含週五）交出報告。" },
        { en: "I studied ==until midnight== for the final exam.", zh: "我為了期末考讀書讀到半夜。" }
      ],
      note: "by 強調「截止期限前完成」；until 強調「動作持續到某時間點為止」"
    }
  ],
  mistake: {
    wrong: "We will have a barbecue in Friday night.",
    right: "We will have a barbecue on Friday night.",
    why: "雖然晚上平常用 at night，但前面加上星期或日期變成「特定某天的晚上」時，必須改用 on！"
  },
  remember: "at 點、on 日、in 長段；this / next / last / every 前不加介系詞。",
  examTip: "會考必考對比：==in the morning==（一般早上）vs ==on Sunday morning==（特定早上）；==by 5:00==（五點前完成）vs ==until 5:00==（持續到五點）。"
};

window.TW_MINDMAP_DATA['TW-08'] = {
  title: "介系詞（地點與方向）",
  center: "Place &\nDirection",
  core: "地點介系詞以空間維度區分：==at（點／小地點）==、==on（表面／樓層／街道）==、==in（內部／大城市國家）==；方向介系詞則掌握「穿過、沿著、朝向」的畫面感。",
  branches: [
    {
      title: "at / on / in 的空間大小",
      color: "#D9534F",
      examples: [
        { en: "Meet me ==at the MRT station== ==on Zhongxiao Road== ==in Taipei==.", zh: "在台北忠孝路上的捷運站跟我碰面。" },
        { en: "The bookstore is ==on the third floor==.", zh: "書店在三樓。" }
      ],
      note: "at + 門牌號/車站/小地標；on + 路名/樓層/表面；in + 城市/國家/封閉空間"
    },
    {
      title: "上下左右：on / over / under / next to",
      color: "#2980B9",
      examples: [
        { en: "There is a lamp ==over== the desk and a cat ==under== the chair.", zh: "書桌正上方有一盞燈，椅子下面有一隻貓。" },
        { en: "My seat is ==next to== the window, ==in front of== Kevin.", zh: "我的座位在窗戶旁邊、凱文前面。" }
      ],
      note: "on 接觸表面；over/above 在上方不接觸；under/below 在下方"
    },
    {
      title: "between（兩者）vs among（三者以上）",
      color: "#27AE60",
      examples: [
        { en: "The bakery is ==between== the bank ==and== the post office.", zh: "麵包店在銀行和郵局之間。" },
        { en: "Bubble tea is very popular ==among== Taiwanese teenagers.", zh: "珍珠奶茶在台灣青少年之間非常受歡迎。" }
      ],
      note: "between A and B（兩者之間）；among + 複數名詞（三者以上之中）"
    },
    {
      title: "across（表面橫越）vs through（內部穿過）",
      color: "#8E44AD",
      examples: [
        { en: "Look both ways before walking ==across== the street.", zh: "過馬路前要左右看。" },
        { en: "The train went ==through== the long tunnel to Hualien.", zh: "火車穿過長長的隧道開往花蓮。" }
      ],
      note: "across 是平面跨越（馬路／橋）；through 是立體內部穿越（隧道／森林／窗戶）"
    },
    {
      title: "in front of vs in the front of",
      color: "#E67E22",
      examples: [
        { en: "A yellow taxi stopped ==in front of== the school gate.", zh: "一輛黃色計程車停在校門口前面。" },
        { en: "The teacher is standing ==in the front of== the classroom.", zh: "老師正站在教室裡的前方。" }
      ],
      note: "in front of 在（某物外部）前面；in the front of 在（空間內部）前段"
    },
    {
      title: "交通工具：on vs in vs by",
      color: "#16A085",
      examples: [
        { en: "I usually go to school ==by MRT==, or ==on the bus==.", zh: "我通常搭捷運或搭公車上學。" },
        { en: "Dad drove us to school ==in his car== this morning.", zh: "爸爸今天早上開他的車載我們上學。" }
      ],
      note: "by + 交通工具（無冠詞）；能站起來走的用 on (bus/train/MRT/plane)，需彎腰坐進去的用 in (car/taxi)"
    }
  ],
  mistake: {
    wrong: "He walked through the crosswalk and got in the bus.",
    right: "He walked across the crosswalk and got on the bus.",
    why: "過斑馬線是平面橫越用 across；公車是大型可站立的大眾運輸工具，上車用 get on。"
  },
  remember: "at 點、on 面、in 裡面；平面 across、立體 through；大車 on、小車 in。",
  examTip: "看清楚 ==across（介系詞）== 與 ==cross（動詞）== 的差別：walk ==across== the road = ==cross== the road，不可寫成 cross across！"
};

window.TW_MINDMAP_DATA['TW-09'] = {
  title: "12 種時態一張看懂",
  center: "12 English\nTenses",
  core: "英文時態＝==3 個時間（現在・過去・未來）× 4 種狀態（簡單・進行・完成・完成進行）==，先抓句中的「時間副詞」，再決定動詞變化形。",
  branches: [
    {
      title: "簡單式（事實・習慣・已發生）",
      color: "#D9534F",
      examples: [
        { en: "She ==walks== to school every day, but yesterday she ==took== the bus.", zh: "她每天走路去上學，但昨天她搭了公車。" },
        { en: "Tomorrow she ==will ride== her bike to school.", zh: "明天她將會騎腳踏車去上學。" }
      ],
      note: "現在 V/V-s｜過去 V-ed｜未來 will + V"
    },
    {
      title: "進行式（某時間點正在做）",
      color: "#2980B9",
      examples: [
        { en: "Look! They ==are practicing== basketball on the court now.", zh: "看！他們現在正在球場上練籃球。" },
        { en: "At 8 p.m. last night, I ==was reviewing== English notes.", zh: "昨晚八點時，我正在複習英文筆記。" }
      ],
      note: "核心公式：be + V-ing（am/is/are、was/were、will be）"
    },
    {
      title: "現在完成式（過去至今的關聯）",
      color: "#27AE60",
      examples: [
        { en: "I ==have already finished== my science report.", zh: "我已經完成我的自然報告了。" },
        { en: "We ==have known== each other since elementary school.", zh: "我們從國小就認識彼此了。" }
      ],
      note: "have / has + p.p.；表經驗、已完成或持續至今的狀態"
    },
    {
      title: "過去完成式（過去的過去）",
      color: "#8E44AD",
      examples: [
        { en: "The train ==had already left== when we arrived at the station.", zh: "我們到達車站時，火車早就開走了。" },
        { en: "She told me she ==had never eaten== stinky tofu before.", zh: "她告訴我她以前從沒吃過臭豆腐。" }
      ],
      note: "had + p.p.；必須有另一個過去事件作基準，較早發生用 had + p.p."
    },
    {
      title: "完成進行式（強調持續不斷）",
      color: "#E67E22",
      examples: [
        { en: "It ==has been raining== nonstop for three hours.", zh: "雨已經連續下了三個小時了。" },
        { en: "He was exhausted because he ==had been studying== all night.", zh: "他累壞了，因為他整晚都在讀書。" }
      ],
      note: "have/has/had + been + V-ing；強調動作「一直進行中」的過程"
    },
    {
      title: "未來完成式（高中學測進階）",
      color: "#16A085",
      examples: [
        { en: "By next June, we ==will have graduated== from junior high school.", zh: "到明年六月時，我們就已經國中畢業了。" },
        { en: "By 10 p.m., she ==will have been reading== for four hours.", zh: "到晚上十點時，她就將持續閱讀滿四小時了。" }
      ],
      note: "看到「by + 未來時間」立刻聯想 will have + p.p."
    }
  ],
  table: {
    title: "3×4 英文 12 時態核心公式表",
    headers: ["狀態 \\ 時間", "現在 (Present)", "過去 (Past)", "未來 (Future)"],
    rows: [
      ["簡單式 Simple", "V / V-s", "V-ed", "will + V"],
      ["進行式 Continuous", "am/is/are + V-ing", "was/were + V-ing", "will be + V-ing"],
      ["完成式 Perfect", "have/has + p.p.", "had + p.p.", "will have + p.p."],
      ["完成進行 Perf. Cont.", "have/has been + V-ing", "had been + V-ing", "will have been + V-ing"]
    ]
  },
  mistake: {
    wrong: "When I got home, Mom already cooked dinner.",
    right: "When I got home, Mom had already cooked dinner.",
    why: "「媽媽煮好晚餐」發生在「我到家（過去式）」之前，屬於「過去的過去」，需用過去完成式 had + p.p.。"
  },
  remember: "進行必有 be+V-ing，完成必有 have+p.p.，未來必帶 will！",
  examTip: "考題解題第一步永遠是==圈出時間關鍵字==：every day（現在簡）、yesterday（過去簡）、since/for（完成式）、by+未來（未來完成）。"
};

window.TW_MINDMAP_DATA['TW-10'] = {
  title: "現在簡單式 vs 現在進行式",
  center: "Present Simple\nvs Continuous",
  core: "==現在簡單式==表「習慣、事實、真理」；==現在進行式==表「此刻正在進行或近期暫時的動作」，但==狀態動詞==（know/like/have表擁有）通常不用進行式。",
  branches: [
    {
      title: "現在簡單式：習慣與頻率",
      color: "#D9534F",
      examples: [
        { en: "My dad ==drinks== black coffee every morning.", zh: "我爸爸每天早上都喝黑咖啡。" },
        { en: "The night market ==opens== at 5 p.m. on weekends.", zh: "夜市在週末下午五點開張。" }
      ],
      note: "第三人稱單數（he/she/it）動詞要加 -s / -es；常配 every day / usually / often"
    },
    {
      title: "現在簡單式：不變真理與時刻表",
      color: "#2980B9",
      examples: [
        { en: "Water ==boils== at 100 degrees Celsius.", zh: "水在攝氏一百度沸騰。" },
        { en: "The High Speed Rail ==leaves== Taipei at 7:30 a.m. tomorrow.", zh: "高鐵明天早上七點半從台北發車。" }
      ],
      note: "自然真理、格言、班機／火車時刻表皆用現在簡單式"
    },
    {
      title: "現在進行式：此刻正在發生",
      color: "#27AE60",
      examples: [
        { en: "Listen! Someone ==is singing== in the classroom.", zh: "聽！有人正在教室裡唱歌。" },
        { en: "Mom ==is cooking== braised pork rice in the kitchen right now.", zh: "媽媽現在正在廚房煮滷肉飯。" }
      ],
      note: "關鍵提示字：now / right now / at the moment / Look! / Listen!"
    },
    {
      title: "現在進行式：這陣子暫時的狀態",
      color: "#8E44AD",
      examples: [
        { en: "I ==am preparing== for the high school entrance exam this month.", zh: "我這個月正在準備高中會考。" },
        { en: "My brother ==is staying== with our grandparents these days.", zh: "我哥這幾天暫時住在阿公阿嬤家。" }
      ],
      note: "不一定說話當下在做，但「這段期間內」正在進行（this week / these days）"
    },
    {
      title: "不用進行式的「狀態動詞」",
      color: "#E67E22",
      examples: [
        { en: "I ==know== the answer, and I ==believe== you.", zh: "我知道答案，而且我相信你。" },
        { en: "She ==loves== strawberry shaved ice.", zh: "她很愛草莓雪花冰。" }
      ],
      note: "情感（love/hate/want）、認知（know/believe/understand）、擁有（own/belong）不用進行式"
    },
    {
      title: "同字異義：狀態 vs 動作",
      color: "#16A085",
      examples: [
        { en: "He ==has== two bikes, and right now he ==is having== lunch.", zh: "他有兩台腳踏車，而現在他正在吃午餐。" },
        { en: "I ==think== it's great, and I ==am thinking== about joining the club.", zh: "我覺得很棒，我正在考慮加入社團。" }
      ],
      note: "have 表「擁有」不可進行，表「吃／玩」可用進行；think 表「認為」不可進行，表「思考」可進行"
    }
  ],
  mistake: {
    wrong: "Look! The bus comes, and I am knowing the driver.",
    right: "Look! The bus is coming, and I know the driver.",
    why: "看到 Look! 要用現在進行式 is coming；know 是認知狀態動詞，不可用進行式。"
  },
  remember: "習慣真理現在簡，Look/Listen/now 進行式；狀態動詞不進行！",
  examTip: "段考常考「==Look! / Listen! / Be quiet!==」開頭提示此刻正在發生，後面立刻選 ==am/is/are + V-ing==；但遇到 ==have（擁有）/ know / want== 仍選現在簡單式。"
};

window.TW_MINDMAP_DATA['TW-11'] = {
  title: "過去簡單式 vs 過去進行式",
  center: "Past Simple\nvs Continuous",
  core: "==過去簡單式==表過去某時「發生並結束的動作」；==過去進行式==表過去某時間點「正在進行的背景動作」，常用 ==when / while== 連結長短動作。",
  branches: [
    {
      title: "過去簡單式：過去已完成事實",
      color: "#D9534F",
      examples: [
        { en: "We ==visited== Kenting ==last summer==.", zh: "我們去年夏天去墾丁玩了。" },
        { en: "She ==didn't bring== her umbrella ==yesterday==.", zh: "她昨天沒有帶雨傘。" }
      ],
      note: "關鍵字：yesterday / last... / ...ago / in 2020；疑問否定用 did + 原形動詞"
    },
    {
      title: "過去進行式：過去某時刻正在做",
      color: "#2980B9",
      examples: [
        { en: "At 9 p.m. last night, I ==was doing== my math homework.", zh: "昨晚九點時，我正在寫數學作業。" },
        { en: "What ==were you doing== at this time yesterday?", zh: "昨天這個時候你正在做什麼？" }
      ],
      note: "公式：was / were + V-ing；常搭配「at + 過去具體時間點」"
    },
    {
      title: "長動作被短動作打斷（when）",
      color: "#27AE60",
      examples: [
        { en: "I ==was taking== a shower ==when== the earthquake ==hit==.", zh: "地震發生時，我正在洗澡。" },
        { en: "==When== the teacher ==walked== in, the students ==were chatting==.", zh: "老師走進來時，學生們正在聊天。" }
      ],
      note: "背景長動作（過去進行）+ when + 突然短動作（過去簡單）"
    },
    {
      title: "兩個過去長動作同時進行（while）",
      color: "#8E44AD",
      examples: [
        { en: "Mom ==was cooking== ==while== Dad ==was washing== the dishes.", zh: "爸爸洗碗的時候，媽媽正在煮飯。" },
        { en: "==While== we ==were waiting== for the bus, it ==started== to pour.", zh: "我們正在等公車時，突然下起傾盆大雨。" }
      ],
      note: "while 後面幾乎必接「過去進行式」（表一段持續的時間）"
    },
    {
      title: "過去連續發生的動作（全用過去簡）",
      color: "#E67E22",
      examples: [
        { en: "He ==opened== the door, ==dropped== his bag, and ==sat== on the sofa.", zh: "他打開門、放下書包，然後坐上沙發。" },
        { en: "I ==woke up== late, ==missed== the bus, and ==ran== to school.", zh: "我睡過頭、錯過公車，然後跑步去學校。" }
      ],
      note: "依時間順序接連發生的一連串動作，全部用過去簡單式"
    },
    {
      title: "過去習慣：used to + V",
      color: "#16A085",
      examples: [
        { en: "There ==used to be== a small bookstore near our school.", zh: "我們學校附近以前曾有一間小書店。" },
        { en: "I ==used to play== the recorder in elementary school.", zh: "我國小以前常吹直笛。" }
      ],
      note: "used to + 原形動詞＝過去曾如此但現在不了（注意不要和 be used to + V-ing 混淆）"
    }
  ],
  mistake: {
    wrong: "While I studied in my room, my phone was ringing.",
    right: "While I was studying in my room, my phone rang.",
    why: "while 後接背景長動作要用過去進行式 was studying；電話突然響起是短動作，用過去簡單式 rang。"
  },
  remember: "過去某點正在做用 was/were + V-ing；長背景配短打斷，while 後必接進行式！",
  examTip: "會考看到 ==at 7:00 last night==（精確時間點）選 ==was/were + V-ing==；只寫 ==last night==（整段過去）選 ==V-ed==。"
};

window.TW_MINDMAP_DATA['TW-12'] = {
  title: "現在完成式 vs 過去簡單式",
  center: "Present Perfect\nvs Past Simple",
  core: "==過去簡單式==只談「過去某明確時間」且與現在無關；==現在完成式（have/has + p.p.）==強調「從過去延續到現在」或「對現在造成的結果」，==絕不可與明確過去時間連用==。",
  branches: [
    {
      title: "用法一：持續至今（since / for）",
      color: "#D9534F",
      examples: [
        { en: "We ==have lived== in Taichung ==for eight years==.", zh: "我們在台中已經住了八年了（現在還住著）。" },
        { en: "Emily ==has played== the violin ==since she was six==.", zh: "艾蜜莉從六歲起就一直拉小提琴。" }
      ],
      note: "for + 一段時間；since + 過去時間點／過去式子句（since 子句本身用過去簡單式！）"
    },
    {
      title: "用法二：人生經驗（ever / never / times）",
      color: "#2980B9",
      examples: [
        { en: "==Have you ever been== to Taroko Gorge?", zh: "你曾經去過太魯閣嗎？" },
        { en: "I ==have seen== that anime ==three times==, but I ==have never read== the novel.", zh: "那部動畫我看過三次，但從沒看過小說。" }
      ],
      note: "問「曾經」用 ever；答「從未」用 never；搭配 once / twice / before"
    },
    {
      title: "用法三：已完成與現在結果",
      color: "#27AE60",
      examples: [
        { en: "I ==have already eaten== dinner, so I'm full now.", zh: "我已經吃過晚餐了，所以我現在很飽。" },
        { en: "Oh no! I ==have lost== my EasyCard. I can't take the MRT!", zh: "慘了！我的悠遊卡弄丟了。我沒辦法搭捷運！" }
      ],
      note: "肯定用 already / just；否定與疑問用 yet（放句尾）"
    },
    {
      title: "超級考點：have been to vs have gone to",
      color: "#8E44AD",
      examples: [
        { en: "My sister ==has been to== Japan twice.", zh: "我姊姊去過日本兩次（人現在回來了）。" },
        { en: "Where is Leo? He ==has gone to== the convenience store.", zh: "里歐在哪裡？他去便利商店了（人還沒回來）。" }
      ],
      note: "been to＝去過已回；gone to＝去了不在現場（主詞不能是 I / you）；been in＝待在某地多久"
    },
    {
      title: "不可與明確過去時間連用",
      color: "#E67E22",
      examples: [
        { en: "I ==bought== this backpack ==last week==.", zh: "我上週買了這個後背包（有 last week 用過去式）。" },
        { en: "I ==have had== this backpack ==for a week==.", zh: "我擁有這個後背包已經一週了（持續動作改用 have）。" }
      ],
      note: "看到 yesterday / last... / ...ago / When...? 一律用過去簡單式！"
    },
    {
      title: "瞬間動詞不能接 for + 一段時間",
      color: "#16A085",
      examples: [
        { en: "My grandpa ==has been dead== for five years.", zh: "我爺爺已經過世五年了（不可寫 has died for...）。" },
        { en: "They ==have been married== since 2018.", zh: "他們自 2018 年就結婚至今（不可寫 have married since...）。" }
      ],
      note: "die→be dead、buy→have、borrow→keep、leave→be away 才能搭配 for/since"
    }
  ],
  mistake: {
    wrong: "I have visited Alishan two years ago, and my brother has gone to Japan twice.",
    right: "I visited Alishan two years ago, and my brother has been to Japan twice.",
    why: "two years ago 是明確過去時間，只能用過去式 visited；表「去過幾次」要用 have/has been to。"
  },
  remember: "明確過去用過簡，since/for/ever 用現完；been 去過已回，gone 去了未歸！",
  examTip: "會考經典組合：==主句（現在完成式）+ since + 子句（過去簡單式）==，例如 He ==has changed== a lot since he ==entered== high school."
};

window.TW_MINDMAP_DATA['TW-13'] = {
  title: "完成進行式（現在・過去）",
  center: "Perfect\nContinuous",
  core: "==完成進行式（have/has/had + been + V-ing）==強調動作從過去一路「持續進行中」的過程、辛苦或時間長度，而非只看完成次數。",
  branches: [
    {
      title: "現在完成進行式：公式與意義",
      color: "#D9534F",
      examples: [
        { en: "I ==have been waiting== for the bus for twenty minutes!", zh: "我已經等公車等了二十分鐘了（現在還在等）！" },
        { en: "She ==has been learning== Japanese since seventh grade.", zh: "她從七年級起就一直在學日文。" }
      ],
      note: "have / has + been + V-ing；強調「到現在還在做」的持續感"
    },
    {
      title: "剛停下來的明顯跡象（看結果推過程）",
      color: "#2980B9",
      examples: [
        { en: "Your hands are dirty. ==Have you been fixing== your bike?", zh: "你的手髒髒的。你剛剛一直在修腳踏車嗎？" },
        { en: "The ground is wet because it ==has been raining== all morning.", zh: "地上濕濕的，因為整個早上都在下雨。" }
      ],
      note: "即使動作剛停，但現場留有明顯痕跡（流汗、手髒、地濕），常用現在完成進行式"
    },
    {
      title: "現在完成式 vs 現在完成進行式",
      color: "#27AE60",
      examples: [
        { en: "I ==have read== three chapters today.", zh: "我今天已經讀完三個章節了（強調完成數量）。" },
        { en: "I ==have been reading== this novel all afternoon.", zh: "我整個下午都在讀這本小說（強調持續時間）。" }
      ],
      note: "問「幾次／多少（How many）」用完成式；問「多久（How long）」常用完成進行式"
    },
    {
      title: "過去完成進行式：公式與意義",
      color: "#8E44AD",
      examples: [
        { en: "He ==had been running== for an hour before he finally took a break.", zh: "他在終於休息前，已經連續跑了一小時。" },
        { en: "When the bus arrived, we ==had been standing== in the rain for 30 minutes.", zh: "公車來時，我們已經在雨中站了三十分鐘。" }
      ],
      note: "had + been + V-ing；表「過去某時間點之前」一直持續進行的動作"
    },
    {
      title: "常見時間標記詞",
      color: "#E67E22",
      examples: [
        { en: "They ==have been practicing== the dance ==all day long==.", zh: "他們一整天都在練習這支舞。" },
        { en: "How long ==have you been studying== English?", zh: "你學英文學了多久了？" }
      ],
      note: "常見搭檔：all morning / all day / recently / for + 時間 / since + 起點"
    },
    {
      title: "狀態動詞不可用完成進行式",
      color: "#16A085",
      examples: [
        { en: "I ==have known== Kevin for five years.", zh: "我認識凱文五年了（不可寫 have been knowing）。" },
        { en: "She ==has owned== that scooter since 2022.", zh: "她從 2022 年就擁有那台機車了。" }
      ],
      note: "know / like / believe / own / be 等狀態動詞，一律只用完成式（have + p.p.）"
    }
  ],
  mistake: {
    wrong: "I have been knowing my best friend since kindergarten.",
    right: "I have known my best friend since kindergarten.",
    why: "know 是狀態動詞沒有進行式，即使持續很久，也只能用現在完成式 have known。"
  },
  remember: "強調「一直在做」用 been + V-ing；強調「次數結果」或狀態動詞，回歸 have + p.p.。",
  examTip: "學測克漏字秒殺法：看到 ==all morning / for hours== 且語氣強調疲累或久等，優先考慮 ==have/had been + V-ing==。"
};

window.TW_MINDMAP_DATA['TW-14'] = {
  title: "未來式：will・be going to・現在進行表未來",
  center: "Future\nForms",
  core: "表達未來不只一種寫法：==will== 表臨時決定或預測、==be going to== 表早有計畫或眼前跡象、==現在進行式==表已排定行程；且==時間／條件副詞子句中須用現在式代替未來式==。",
  branches: [
    {
      title: "will + V：臨時決定・承諾・純預測",
      color: "#D9534F",
      examples: [
        { en: "Those boxes look heavy. I ==will help== you carry them!", zh: "那些箱子看起來很重。我來幫你搬！" },
        { en: "I think our team ==will win== the game tomorrow.", zh: "我覺得我們隊明天會贏得比賽。" }
      ],
      note: "說話當下臨時起意、答應幫忙、客觀預測（常配 I think / maybe / probably）"
    },
    {
      title: "be going to + V：早有計畫或明顯跡象",
      color: "#2980B9",
      examples: [
        { en: "We ==are going to visit== Sun Moon Lake next weekend.", zh: "我們下週末打算去日月潭玩。" },
        { en: "Look at those dark clouds! It ==is going to rain==.", zh: "看那些烏雲！快要下雨了。" }
      ],
      note: "事先想好的意圖計畫，或「眼前已有明顯證據」即將發生"
    },
    {
      title: "現在進行式表近期已排定行程",
      color: "#27AE60",
      examples: [
        { en: "My aunt ==is flying== back from Tokyo tonight.", zh: "我阿姨今晚要從東京飛回來。" },
        { en: "We ==are meeting== at Taipei Main Station at 9 a.m. tomorrow.", zh: "我們明天早上九點約在台北車站見面。" }
      ],
      note: "來去動詞（go/come/leave/arrive/fly）或已敲定的約會，可用 be + V-ing + 未來時間"
    },
    {
      title: "現在簡單式表固定時刻表",
      color: "#8E44AD",
      examples: [
        { en: "The final exam ==begins== next Monday morning.", zh: "期末考下週一早上開始。" },
        { en: "The last MRT train ==leaves== at 12:00 a.m.", zh: "末班捷運午夜十二點發車。" }
      ],
      note: "課表、車次、航班、電影場次等「公開固定時間表」用現在簡單式"
    },
    {
      title: "段考必殺：現在式代替未來式",
      color: "#E67E22",
      examples: [
        { en: "If it ==rains== tomorrow, we ==will stay== home.", zh: "如果明天下雨，我們就會待在家。" },
        { en: "Call me as soon as you ==arrive== at the station.", zh: "你一到車站就打給我。" }
      ],
      note: "在 if / when / before / after / until / as soon as 引導的副詞子句中，絕不用 will！"
    },
    {
      title: "There will be / There is going to be",
      color: "#16A085",
      examples: [
        { en: "==There will be== a firework show at Dadaocheng tonight.", zh: "今晚大稻埕將會有一場煙火秀。" },
        { en: "==There are going to be== two English quizzes next week.", zh: "下週將會有兩次英文小考。" }
      ],
      note: "「將會有…」只能用 There will be（絕不可寫 There will have！）"
    }
  ],
  mistake: {
    wrong: "If it will rain tomorrow, there will have no baseball game.",
    right: "If it rains tomorrow, there will be no baseball game.",
    why: "if 條件子句要用現在式 rains 代替未來式；「將會有」必須寫 There will be，不能用 have。"
  },
  remember: "will 臨時決定，be going to 早計畫；if/when 子句絕不放 will，將會有是 There will be！",
  examTip: "會考陷阱辨析：==if 表「如果」（副詞子句）==用現在式代未來；==if 表「是否」（名詞子句）==則==可以==用 will（I don't know if he ==will come== tomorrow）。"
};

window.TW_MINDMAP_DATA['TW-15'] = {
  title: "不規則動詞三態（分組記憶法）",
  center: "Irregular\nVerbs Groups",
  core: "不規則動詞三態（原形 V / 過去式 V-ed / 過去分詞 p.p.）不必死背，依照母音與字尾規律分成 ==AAA / ABB / ABC / ABA 四大族群==，記憶速度翻倍！",
  branches: [
    {
      title: "AAA 型（三態完全相同）",
      color: "#D9534F",
      examples: [
        { en: "She ==put== her phone away and ==read== two chapters yesterday.", zh: "她昨天收起手機讀了兩個章節。" },
        { en: "This comic book ==cost== me NT$150.", zh: "這本漫畫花了我 150 元。" }
      ],
      note: "cut/put/let/set/hit/hurt/cost/shut/read（注意 read 過去式與 p.p. 發音唸 /rɛd/）"
    },
    {
      title: "ABB 型：-ought / -aught 族群",
      color: "#2980B9",
      examples: [
        { en: "Mom ==bought== fresh mangoes and ==brought== them home.", zh: "媽媽買了新鮮芒果並帶回家。" },
        { en: "Mr. Wang ==taught== us how to solve the equation.", zh: "王老師教我們怎麼解這個方程式。" }
      ],
      note: "buy→bought、bring→brought、think→thought、catch→caught、teach→taught"
    },
    {
      title: "ABB 型：母音縮短或改 -t/-d",
      color: "#27AE60",
      examples: [
        { en: "I ==kept== the receipt and ==sent== a message to the seller.", zh: "我保留了收據並傳訊息給賣家。" },
        { en: "She ==slept== early because she ==felt== tired.", zh: "她因為覺得累所以很早就睡了。" }
      ],
      note: "keep→kept、sleep→slept、feel→felt、spend→spent、send→sent、lend→lent"
    },
    {
      title: "ABC 型：i → a → u 母音變奏",
      color: "#8E44AD",
      examples: [
        { en: "The bell ==rang== right after I ==drank== my last sip of tea.", zh: "我剛喝完最後一口茶，鐘聲就響了。" },
        { en: "She has ==sung== this song and ==swum== 1,000 meters today.", zh: "她今天已經唱過這首歌，也游了一千公尺。" }
      ],
      note: "sing-sang-sung / drink-drank-drunk / swim-swam-swum / ring-rang-rung / begin-began-begun"
    },
    {
      title: "ABC 型：-en / -n 結尾過去分詞",
      color: "#E67E22",
      examples: [
        { en: "Someone has ==eaten== my pudding and ==broken== the spoon!", zh: "有人吃了我的布丁，還弄斷了湯匙！" },
        { en: "Have you ==written== the letter or ==taken== the photo yet?", zh: "你寫好信或拍好照了嗎？" }
      ],
      note: "eat-ate-eaten / write-wrote-written / take-took-taken / break-broke-broken / speak-spoke-spoken"
    },
    {
      title: "ABA 型與最易混淆組（lie / lay）",
      color: "#16A085",
      examples: [
        { en: "He ==ran== to the store and ==came== back in five minutes.", zh: "他跑到商店並在五分鐘內回來了。" },
        { en: "The cat ==lay== on the sofa after I ==laid== the blanket down.", zh: "我把毯子鋪好後，貓咪就躺在沙發上。" }
      ],
      note: "ABA：come-came-come / run-ran-run；陷阱：lie(躺)-lay-lain vs lay(放/下蛋)-laid-laid vs lie(說謊)-lied-lied"
    }
  ],
  table: {
    title: "段考高頻不規則動詞五大分組速記",
    headers: ["分組類型", "變化規則", "高頻代表動詞（原形 → 過去式 → 過去分詞）"],
    rows: [
      ["AAA 型", "三態同形", "cut-cut-cut / put-put-put / cost-cost-cost / read-read-read"],
      ["ABB 型", "過去式＝p.p.", "buy-bought-bought / teach-taught-taught / feel-felt-felt"],
      ["ABA 型", "原形＝p.p.", "come-came-come / become-became-become / run-ran-run"],
      ["ABC (i-a-u)", "母音變奏", "begin-began-begun / drink-drank-drunk / swim-swam-swum"],
      ["ABC (-en/-n)", "p.p. 加 -en/-n", "eat-ate-eaten / write-wrote-written / give-gave-given / see-saw-seen"]
    ]
  },
  mistake: {
    wrong: "He has already went home and buyed some snacks.",
    right: "He has already gone home and bought some snacks.",
    why: "have/has 後面必須接過去分詞（p.p.）gone，不能接過去式 went；buy 的過去分詞是不規則的 bought。"
  },
  remember: "三態分組背：AAA 不動、i-a-u 變奏、p.p. 常見 -en；完成式與被動式一律用第三態！",
  examTip: "學測必考大魔王：==lie（躺）lay / lain==、==lay（放置）laid / laid==、==find（找到）found / found== vs ==found（創立）founded / founded==。"
};

window.TW_MINDMAP_DATA['TW-16'] = {
  title: "情態助動詞 can / may / must / should / have to",
  center: "Modal\nVerbs",
  core: "情態助動詞（==can / could / may / might / must / should==）用來表達能力、許可、義務與推測，後面==一律接原形動詞==，且不隨主詞加 s，也不可兩個連用。",
  branches: [
    {
      title: "can / could（能力・請求・可能性）",
      color: "#D9534F",
      examples: [
        { en: "She ==can speak== both Mandarin and Taiwanese fluently.", zh: "她國語和台語都能說得很流利。" },
        { en: "==Could== you please turn down the volume?", zh: "可以請你把音量調小一點嗎？（比 can 更禮貌）" }
      ],
      note: "can 表現在能力或許可；could 表過去能力，或用在現在的「委婉禮貌請求」"
    },
    {
      title: "may / might（許可・較低機率推測）",
      color: "#2980B9",
      examples: [
        { en: "==May I== go to the restroom, Teacher?", zh: "老師，我可以去洗手間嗎？" },
        { en: "Bring an umbrella; it ==might rain== this afternoon.", zh: "帶把傘吧，今天下午可能會下雨。" }
      ],
      note: "問許可：May I...? 肯定答 Yes, you may. 否定答 No, you may not / mustn't."
    },
    {
      title: "must vs have to（必須）",
      color: "#27AE60",
      examples: [
        { en: "Students ==must wear== uniforms on Mondays.", zh: "學生星期一必須穿制服。" },
        { en: "My bike broke down, so I ==had to== take the bus.", zh: "我的腳踏車壞了，所以我只好搭公車。" }
      ],
      note: "must 無過去式與未來式，要表過去／未來必須改用 had to / will have to"
    },
    {
      title: "超級考點：mustn't vs don't have to",
      color: "#8E44AD",
      examples: [
        { en: "You ==mustn't eat== or drink on the Taipei MRT.", zh: "你在台北捷運上「絕對禁止」飲食。" },
        { en: "Tomorrow is Sunday, so we ==don't have to== wake up early.", zh: "明天是星期天，所以我們「不需要」早起。" }
      ],
      note: "must not＝嚴格禁止；don't have to (= needn't)＝不必、不需要（段考必考！）"
    },
    {
      title: "should / ought to（應該・建議）",
      color: "#E67E22",
      examples: [
        { en: "You ==should get== enough sleep before the big exam.", zh: "大考前你應該要有充足的睡眠。" },
        { en: "We ==shouldn't waste== food at the school cafeteria.", zh: "我們不應該在學校餐廳浪費食物。" }
      ],
      note: "語氣比 must 溫和，用於忠告與建議；ought to + V 與 should 同義"
    },
    {
      title: "推測強弱與對過去的推測（高中進階）",
      color: "#16A085",
      examples: [
        { en: "The light is on; he ==must be== in the classroom. He ==can't be== home.", zh: "燈亮著，他一定在教室。他不可能在家。" },
        { en: "You ==should have told== me earlier!", zh: "你早該告訴我的！（當時該做卻沒做）" }
      ],
      note: "肯定推測「一定」用 must，否定推測「不可能」用 can't（不可用 mustn't）；情態動詞 + have + p.p. 表對過去推測或懊悔"
    }
  ],
  mistake: {
    wrong: "You mustn't bring your textbook tomorrow; we will just watch a movie.",
    right: "You don't have to bring your textbook tomorrow; we will just watch a movie.",
    why: "「不需要帶課本」要用 don't have to；mustn't 是「絕對禁止」，語意完全不同！"
  },
  remember: "情態助動詞後接原形不加 s；mustn't 是禁止，don't have to 是不必；肯定推測 must，否定推測 can't！",
  examTip: "問句 ==Must I finish it today?== 若要否定回答，切記回答 ==No, you don't have to.==（或 No, you needn't.），千萬別答 No, you mustn't！"
};

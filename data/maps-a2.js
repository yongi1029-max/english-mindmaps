/**
 * A2 基礎 — 心智圖詳細資料（持續擴充區）
 */
window.MINDMAP_DATA = window.MINDMAP_DATA || {};

window.MINDMAP_DATA['A2-14'] = {
  title: '情態動詞：must、have to、don\'t have to',
  center: "must · have to\n· don't have to",
  core: "must 和 have to 都有「必須」的意思，但否定形 mustn't（禁止）與 don't have to（不必）的意思完全不同！",
  branches: [
    {
      title: 'must = 我覺得必須（主觀）',
      color: '#D9534F',
      examples: [
        { en: 'I must call my mum tonight.', zh: '我今晚一定要打給媽媽。（自己決定的）' },
        { en: 'You must try this cake!', zh: '你一定要試試這塊蛋糕！（強烈推薦）' }
      ],
      note: 'must 後面直接接原形動詞，沒有三單變化（沒有 musts）。'
    },
    {
      title: 'have to = 外在規定（客觀）',
      color: '#2980B9',
      examples: [
        { en: 'I have to wear a uniform at work.', zh: '我上班必須穿制服。（公司規定）' },
        { en: 'She has to get up at five on Mondays.', zh: '她每週一都得五點起床。' }
      ],
      note: 'he / she / it 要用 has to，過去式用 had to。'
    },
    {
      title: "mustn't = 嚴格禁止",
      color: '#27AE60',
      examples: [
        { en: "You mustn't park here.", zh: '這裡不准停車。' },
        { en: "Passengers mustn't smoke on the plane.", zh: '乘客在飛機上嚴禁吸菸。' }
      ],
      note: "mustn't 不是「不必」，而是「絕對不可以」！口語也常用 can't。"
    },
    {
      title: "don't have to = 不必（可做可不做）",
      color: '#8E44AD',
      examples: [
        { en: "You don't have to pay — it's free.", zh: '你不用付錢——這是免費的。' },
        { en: "Tom doesn't have to work on Saturdays.", zh: 'Tom 星期六不必上班。' }
      ],
      note: "沒有義務、不勉強，等同於 don't need to。"
    },
    {
      title: '問句：用 Do / Does ... have to',
      color: '#E67E22',
      examples: [
        { en: 'Do I have to fill in this form?', zh: '我需要填這張表單嗎？' },
        { en: 'What time do we have to leave?', zh: '我們幾點得出發？' }
      ],
      note: '日常問「必須…嗎？」幾乎都用 have to，很少用 Must I ...?。'
    },
    {
      title: '過去與未來只能用 have to',
      color: '#16A085',
      examples: [
        { en: 'I had to wait for an hour yesterday.', zh: '我昨天不得不等了一個小時。' },
        { en: "You'll have to show your passport.", zh: '到時候你必須出示護照。' }
      ],
      note: 'must 沒有過去式也沒有未來式，要表達過去或未來一律改用 had to / will have to。'
    }
  ],
  mistake: {
    wrong: 'You must to wear a helmet on a scooter.',
    right: 'You must wear a helmet on a scooter. / You have to wear a helmet.',
    why: '情態動詞 must 後面直接接原形動詞，絕不加 to；此外騎機車戴安全帽是法律規定，用 have to 更自然。'
  },
  remember: "mustn't ＝ 不准；don't have to ＝ 不必。must 後面不加 to，過去未來全靠 have to。"
};

window.MINDMAP_DATA['A2-28'] = {
  title: '容易混淆的字（二）：孤單、無聊、花時間',
  center: 'Confusing\nWords 2',
  core: '這六組高頻單字是台灣學生最常互換誤用的陷阱：孤單與獨自、無聊與令人無聊、忘記與提醒、花時間的兩種主詞。',
  branches: [
    {
      title: 'alone 獨自 vs. lonely 孤單',
      color: '#D9534F',
      examples: [
        { en: 'My grandma lives alone in Tainan.', zh: '我阿嬤獨自住在台南。（客觀狀態，不代表難過）' },
        { en: 'I felt lonely in my first week abroad.', zh: '出國第一週我覺得很孤單。（寂寞的情緒）' }
      ],
      note: 'alone 是「一個人」；lonely 才有「寂寞、孤單」的負面感受。'
    },
    {
      title: 'bored 感到無聊 vs. boring 令人無聊',
      color: '#E67E22',
      examples: [
        { en: "I'm bored — there's nothing to do here.", zh: '我好無聊——這裡沒事可做。（人的感受）' },
        { en: 'This TV show is so boring.', zh: '這部影集好無聊。（事物的特質）' }
      ],
      note: '-ed 描述「人感到…」；-ing 描述「事物令人…」（interested / interesting 同理）。'
    },
    {
      title: 'lose 弄丟 vs. miss 錯過／想念',
      color: '#27AE60',
      examples: [
        { en: 'I lost my umbrella on the MRT.', zh: '我在捷運上弄丟了雨傘。（遺失物品）' },
        { en: 'We missed the last train home.', zh: '我們錯過了回家的末班車。（錯過班次或機會）' }
      ],
      note: 'lose 也是「輸掉比賽」；miss 還有「想念某人」的意思。'
    },
    {
      title: 'take vs. spend（花費時間）',
      color: '#2980B9',
      examples: [
        { en: 'It takes twenty minutes to walk to the station.', zh: '走到車站需要二十分鐘。（It / 事情 + takes + 時間 + to V）' },
        { en: 'I spend an hour on the bus every day.', zh: '我每天花一小時搭公車。（人 + spend + 時間 + on N / V-ing）' }
      ],
      note: '主詞是「人」用 spend；主詞是「It 或事情」用 take。'
    },
    {
      title: 'remember 記得 vs. remind 提醒',
      color: '#8E44AD',
      examples: [
        { en: "I can't remember her phone number.", zh: '我想不起她的電話號碼。（自己記得）' },
        { en: 'Can you remind me to buy milk later?', zh: '等一下可以提醒我買牛奶嗎？（提醒別人）' }
      ],
      note: 'remind sb to V（提醒某人做某事）／ remind sb of sth（讓某人想起某事）。'
    },
    {
      title: 'arrive / reach / get to（到達）',
      color: '#16A085',
      examples: [
        { en: 'We arrived in Tainan at noon.', zh: '我們中午抵達台南。（大城市用 in，小地點用 at）' },
        { en: 'They reached the hotel at midnight.', zh: '他們半夜抵達飯店。（reach 直接接地點，不加介系詞）' },
        { en: 'How do I get to the night market?', zh: '請問夜市怎麼去？（口語最常用 get to）' }
      ],
      note: 'arrive + in/at｜reach + 地點｜get to + 地點（home / here / there 前皆不加 to）。'
    }
  ],
  mistake: {
    wrong: "I'm so boring today — let's go out!",
    right: "I'm so bored today — let's go out!",
    why: "說 I'm boring 會變成「我是個很無趣的人」；表達「我覺得無聊」一定要用過去分詞 bored。"
  },
  remember: '人感受用 -ed，事物特質用 -ing；花時間看主詞：It takes...，人 spend...。'
};


window.MINDMAP_DATA['A2-01'] = {
  title: '過去簡單式：be 動詞（was / were）',
  center: 'Past Simple:\nwas / were',
  core: '描述過去的狀態、位置或身分時，把現在式的 am / is 換成 was，把 are 換成 were。',
  branches: [
    {
      title: '單數主詞配 was（I / he / she / it）',
      color: '#D9534F',
      examples: [
        { en: 'I was tired after the exam.', zh: '考完試後我很累。' },
        { en: 'The night market was crowded last night.', zh: '昨晚夜市人山人海。' }
      ],
      note: 'I 和第三人稱單數（he / she / it）過去式 be 動詞都用 was。'
    },
    {
      title: '複數與 you 配 were（you / we / they）',
      color: '#2980B9',
      examples: [
        { en: 'You were late for class this morning.', zh: '你今天早上上課遲到了。' },
        { en: 'They were in Hualien last weekend.', zh: '他們上週末在花蓮。' }
      ],
      note: '不管 you 指一個人還是很多人，一律配 were。'
    },
    {
      title: "否定句：wasn't / weren't",
      color: '#27AE60',
      examples: [
        { en: "He wasn't at home yesterday afternoon.", zh: '他昨天下午不在家。' },
        { en: "The tickets weren't expensive at all.", zh: '門票一點都不貴。' }
      ],
      note: "直接在 was / were 後面加 not，口語常縮寫為 wasn't / weren't。"
    },
    {
      title: '疑問句：把 Was / Were 移到句首',
      color: '#8E44AD',
      examples: [
        { en: 'Were you busy yesterday?', zh: '你昨天很忙嗎？' },
        { en: 'Where was she born?', zh: '她是在哪裡出生的？' }
      ],
      note: 'be 動詞自己就可以移到主詞前面造問句，絕對不需要加 did。'
    },
    {
      title: 'There was / There were（過去有…）',
      color: '#E67E22',
      examples: [
        { en: 'There was a big typhoon last month.', zh: '上個月有一個大颱風。' },
        { en: 'There were many tourists on the street.', zh: '街上當時有很多觀光客。' }
      ],
      note: '單數或不可數名詞用 There was；複數名詞用 There were。'
    },
    {
      title: '常見過去時間副詞',
      color: '#16A085',
      examples: [
        { en: 'We were classmates ten years ago.', zh: '我們十年前是同學。' },
        { en: 'It was very cold last winter.', zh: '去年冬天非常冷。' }
      ],
      note: '常搭配 yesterday、last night / week、... ago、in 2020 等明確過去時間。'
    }
  ],
  mistake: {
    wrong: 'Did you were at school yesterday?',
    right: 'Were you at school yesterday?',
    why: 'was / were 本身就是 be 動詞，造否定句和問句時直接用 was / were，不能和 did 混用。'
  },
  remember: 'am / is 變 was，are 變 were；be 動詞自帶否定與問句，絕不借用 did。'
};

window.MINDMAP_DATA['A2-02'] = {
  title: '過去簡單式：規則與不規則動詞',
  center: 'Past Simple:\nRegular & Irregular',
  core: '敘述過去已經發生並結束的動作，動詞要改為過去式（規則加 -ed，不規則需個別記憶）。',
  branches: [
    {
      title: '一般規則動詞：直接加 -ed',
      color: '#D9534F',
      examples: [
        { en: 'We watched a great movie last night.', zh: '我們昨晚看了一部很棒的電影。' },
        { en: 'She walked to the MRT station.', zh: '她走路去捷運站。' }
      ],
      note: '大多數規則動詞在字尾直接加 -ed（work → worked、play → played）。'
    },
    {
      title: '拼字變化規則（-e / -y / 短母音）',
      color: '#2980B9',
      examples: [
        { en: 'He studied hard for the test.', zh: '他為了考試很努力讀書。' },
        { en: 'The bus stopped in front of the store.', zh: '公車停在商店前面。' }
      ],
      note: '字尾 e 加 -d（lived）；子音＋y 去 y 加 -ied（studied）；重音短母音＋單子音重複字尾（stopped）。'
    },
    {
      title: '超高頻不規則動詞（一）',
      color: '#27AE60',
      examples: [
        { en: 'I went to Tainan with my family.', zh: '我和家人去了台南。' },
        { en: 'She bought a new jacket online.', zh: '她在網路上買了一件新外套。' }
      ],
      note: 'go → went、eat → ate、see → saw、buy → bought、take → took 每天都用得到。'
    },
    {
      title: '超高頻不規則動詞（二）',
      color: '#8E44AD',
      examples: [
        { en: 'He made breakfast for everyone.', zh: '他幫大家做了早餐。' },
        { en: 'We had a great time at the party.', zh: '我們在派對上玩得很開心。' }
      ],
      note: 'have → had、do → did、make → made、give → gave、get → got、come → came。'
    },
    {
      title: '原形與過去式同形（A-A 型）',
      color: '#E67E22',
      examples: [
        { en: 'I put my keys on the table.', zh: '我把鑰匙放在桌上了。' },
        { en: 'She read two books last week.', zh: '她上週讀了兩本書。' }
      ],
      note: 'cut、put、hit、let、cost 拼法不變；read 拼法不變，但過去式唸 /red/。'
    },
    {
      title: '所有主詞共用同一個過去式',
      color: '#16A085',
      examples: [
        { en: 'I liked it, and she liked it too.', zh: '我喜歡它，她也很喜歡。' },
        { en: 'Tom went home early yesterday.', zh: 'Tom 昨天提早回家了。' }
      ],
      note: '一般動詞的過去式不分人稱單複數，第三人稱單數不用再加 s！'
    }
  ],
  mistake: {
    wrong: 'I goed to the convenience store and buyed some snacks.',
    right: 'I went to the convenience store and bought some snacks.',
    why: 'go 和 buy 都是不規則動詞，不能直接加 -ed，過去式分別是 went 與 bought。'
  },
  remember: '規則動詞加 -ed，高頻不規則用句型背；過去式人人平等，三單不加 s。'
};

window.MINDMAP_DATA['A2-03'] = {
  title: '過去簡單式：否定與疑問（did）',
  center: "Past Simple:\ndid / didn't",
  core: "一般動詞的過去式否定與疑問句，一律請助動詞 did / didn't 幫忙，後面的動詞務必打回原形！",
  branches: [
    {
      title: "否定句：主詞 + didn't + 原形動詞",
      color: '#D9534F',
      examples: [
        { en: "I didn't sleep well last night.", zh: '我昨晚沒睡好。' },
        { en: "She didn't go to work yesterday.", zh: '她昨天沒去上班。' }
      ],
      note: "didn't 是 did not 的縮寫，後面一定要接原形動詞（sleep / go）。"
    },
    {
      title: 'Yes / No 問句：Did + 主詞 + 原形動詞？',
      color: '#2980B9',
      examples: [
        { en: 'Did you finish your homework?', zh: '你寫完功課了嗎？' },
        { en: 'Did he call you back?', zh: '他有回你電話嗎？' }
      ],
      note: '不分主詞單複數，過去式助動詞全部都用 Did。'
    },
    {
      title: '簡答：用 did / didn\'t 回覆',
      color: '#27AE60',
      examples: [
        { en: 'Did you enjoy the trip? — Yes, I did.', zh: '你喜歡這趟旅行嗎？——是的，我很喜歡。' },
        { en: "Did they win the game? — No, they didn't.", zh: '他們贏了比賽嗎？——沒有，他們沒贏。' }
      ],
      note: '簡答時用 did / didn\'t 取代原動詞即可，簡潔又自然。'
    },
    {
      title: 'Wh- 疑問句：Wh- + did + 主詞 + 原形？',
      color: '#8E44AD',
      examples: [
        { en: 'What did you have for lunch?', zh: '你午餐吃了什麼？' },
        { en: 'Where did you buy those shoes?', zh: '你那雙鞋在哪裡買的？' }
      ],
      note: '疑問詞放最前面，後面接著標準的 did + 主詞 + 原形動詞結構。'
    },
    {
      title: 'Wh- 詞當主詞時不用 did',
      color: '#E67E22',
      examples: [
        { en: 'Who broke the window?', zh: '是誰打破窗戶的？' },
        { en: 'What happened to your phone?', zh: '你的手機怎麼了？' }
      ],
      note: '當 Who / What 本身就是做動作的主詞，直接接過去式動詞，不加 did。'
    },
    {
      title: 'did 當一般動詞（做）的用法',
      color: '#16A085',
      examples: [
        { en: 'What did you do last weekend?', zh: '你上週末做了什麼？' },
        { en: "I didn't do anything special.", zh: '我沒做什麼特別的事。' }
      ],
      note: '第一個 did 是助動詞（表過去），後面的 do 是一般動詞（做），兩個同時出現完全正確！'
    }
  ],
  mistake: {
    wrong: "I didn't went to the party because I was busy.",
    right: "I didn't go to the party because I was busy.",
    why: "助動詞 didn't 已經表達「過去式」了，後面的動詞必須還原成原形 go，不能重複過去式。"
  },
  remember: "did 就像照妖鏡，只要 did / didn't 一出現，後面動詞立刻變原形！"
};

window.MINDMAP_DATA['A2-04'] = {
  title: '過去進行式：was / were + V-ing',
  center: 'Past Continuous\nwas / were + V-ing',
  core: '表達過去某個特定時間點「當時正在進行中」的動作，或描繪故事的背景畫面。',
  branches: [
    {
      title: '基本句型：was / were + V-ing',
      color: '#D9534F',
      examples: [
        { en: 'I was studying at nine last night.', zh: '昨晚九點的時候我正在讀書。' },
        { en: 'They were playing basketball in the park.', zh: '他們當時正在公園打籃球。' }
      ],
      note: 'I / he / she / it 用 was + V-ing；you / we / they 用 were + V-ing。'
    },
    {
      title: '過去某一刻正在進行',
      color: '#2980B9',
      examples: [
        { en: 'What were you doing at 7 p.m. yesterday?', zh: '你昨天晚上七點在做什麼？' },
        { en: 'At midnight, I was still working.', zh: '午夜時，我還在工作。' }
      ],
      note: '常搭配精確的過去時間點（at 8 o\'clock、at that moment、this time yesterday）。'
    },
    {
      title: '兩個動作同時進行（while）',
      color: '#27AE60',
      examples: [
        { en: 'I was cooking while he was washing the dishes.', zh: '我在煮飯的時候，他在洗碗。' },
        { en: 'She was listening to music while she was running.', zh: '她一邊跑步一邊聽音樂。' }
      ],
      note: '兩個持續性的動作同時發生，兩邊都可以用過去進行式，中間用 while 連接。'
    },
    {
      title: '描繪故事的背景情境',
      color: '#8E44AD',
      examples: [
        { en: 'The sun was shining and the birds were singing.', zh: '當時陽光普照，鳥兒在歌唱。' },
        { en: 'People were waiting in line outside the shop.', zh: '人們當時正在店外排隊。' }
      ],
      note: '說故事開場時常用過去進行式交代環境與氣氛，再帶出主要事件。'
    },
    {
      title: '否定與疑問句',
      color: '#E67E22',
      examples: [
        { en: "He wasn't paying attention during the meeting.", zh: '他開會時沒有在專心聽。' },
        { en: 'Were you sleeping when I called?', zh: '我打電話的時候你在睡覺嗎？' }
      ],
      note: '直接用 wasn\'t / weren\'t 表否定，把 Was / Were 移到句首造問句。'
    },
    {
      title: '狀態動詞通常不用進行式',
      color: '#16A085',
      examples: [
        { en: 'I knew the answer at that time.', zh: '我當時知道答案。（不說 was knowing）' },
        { en: 'She wanted a cup of hot tea.', zh: '她當時想要一杯熱茶。（不說 was wanting）' }
      ],
      note: 'know、like、love、want、need、believe 等狀態動詞，過去直接用過去簡單式。'
    }
  ],
  mistake: {
    wrong: 'At 8 p.m. yesterday, I watched TV.',
    right: 'At 8 p.m. yesterday, I was watching TV.',
    why: '強調「過去某個精確時間點正在做的事」，要用過去進行式 was watching，才不會聽起來像八點整才開始看。'
  },
  remember: '過去某一點正在做，就用 was / were + V-ing；背景畫面與同時進行也靠它。'
};

window.MINDMAP_DATA['A2-05'] = {
  title: '過去簡單式 vs. 過去進行式（when / while）',
  center: 'Past Simple vs.\nPast Continuous',
  core: '長動作（進行中的背景）用過去進行式，突然打斷它的短動作（關鍵事件）用過去簡單式。',
  branches: [
    {
      title: '長動作被短動作打斷',
      color: '#D9534F',
      examples: [
        { en: 'I was taking a shower when the phone rang.', zh: '我正在洗澡時，電話響了。' },
        { en: 'She was walking home when it started to rain.', zh: '她正走回家時，突然下起雨來。' }
      ],
      note: '持續進行的動作（was taking / was walking）當背景，突然發生的動作（rang / started）用過去簡單式。'
    },
    {
      title: 'when 後面常接短動作（過去簡單式）',
      color: '#2980B9',
      examples: [
        { en: 'When I arrived, they were having dinner.', zh: '我到的時候，他們正在吃晚餐。' },
        { en: 'He was reading a book when the lights went out.', zh: '停電的時候，他正在看書。' }
      ],
      note: 'when 就像「在…那一刻」，後面最常接過去簡單式（但也可接進行式）。'
    },
    {
      title: 'while 後面必接長動作（過去進行式）',
      color: '#27AE60',
      examples: [
        { en: 'While I was waiting for the bus, I saw an old friend.', zh: '我在等公車的時候，看到一位老朋友。' },
        { en: 'He hurt his knee while he was playing soccer.', zh: '他在踢足球的時候傷了膝蓋。' }
      ],
      note: 'while 強調「在…這段期間內」，後面通常接過去進行式。'
    },
    {
      title: '連續發生的動作：兩邊都用過去簡單式',
      color: '#8E44AD',
      examples: [
        { en: 'When the bell rang, the students left the room.', zh: '鐘聲一響，學生就離開了教室。' },
        { en: 'I got home, took off my shoes, and turned on the AC.', zh: '我回到家、脫掉鞋子，然後打開冷氣。' }
      ],
      note: '如果是一件事接一件事依序發生（先 A 後 B），全部用過去簡單式，不用進行式。'
    },
    {
      title: '逗號位置規則',
      color: '#E67E22',
      examples: [
        { en: 'While we were eating, the power went out.', zh: '我們正在吃飯時，突然停電了。' },
        { en: 'The power went out while we were eating.', zh: '我們正在吃飯時突然停電了。' }
      ],
      note: 'when / while 子句放句首時，中間要加逗號；放句中時不需要逗號。'
    },
    {
      title: '一句話比較語意差異',
      color: '#16A085',
      examples: [
        { en: 'When she arrived, we made dinner.', zh: '她到了之後，我們才開始做晚餐。（先到、後做）' },
        { en: 'When she arrived, we were making dinner.', zh: '她到的時候，我們正在做晚餐。（已經在做）' }
      ],
      note: '時態不同會改變時間先後順序，閱讀測驗與會考非常愛考這個差別！'
    }
  ],
  mistake: {
    wrong: 'While I walked to school, I was meeting my teacher.',
    right: 'While I was walking to school, I met my teacher.',
    why: '走路是持續的長動作（was walking），遇到老師是瞬間發生的短動作（met），剛好寫反了！'
  },
  remember: '長背景用 was/were V-ing，短插曲用過去簡單式；while 偏愛進行式，when 常配短動作。'
};

window.MINDMAP_DATA['A2-06'] = {
  title: '未來式：will vs. be going to',
  center: 'will vs.\nbe going to',
  core: '兩者都談論未來，但臨時決定、承諾與主觀猜測用 will；事先計畫好或眼前有明顯跡象用 be going to。',
  branches: [
    {
      title: 'will：當下臨時決定',
      color: '#D9534F',
      examples: [
        { en: "It's hot in here. I'll open the window.", zh: '這裡好熱，我來開窗吧。' },
        { en: "I'll have an iced latte, please.", zh: '我要一杯冰拿鐵，謝謝。' }
      ],
      note: '說話當下才冒出來的決定（例如點餐、順手幫忙），一律用 will（縮寫 \'ll）。'
    },
    {
      title: 'will：承諾、主動幫忙與請求',
      color: '#2980B9',
      examples: [
        { en: "Don't worry, I'll help you carry that.", zh: '別擔心，我幫你提那個。' },
        { en: "I won't tell anyone your secret.", zh: '我不會把你的秘密告訴任何人。' }
      ],
      note: "will not 縮寫為 won't，千萬別唸成 want！"
    },
    {
      title: 'be going to：事先已經計畫好的事',
      color: '#27AE60',
      examples: [
        { en: "I'm going to visit Japan next summer.", zh: '我明年夏天打算去日本玩。' },
        { en: "She's going to study medicine at college.", zh: '她打算大學念醫學系。' }
      ],
      note: '說話前就已經決定、有明確意圖的計畫，用 be going to + 原形動詞。'
    },
    {
      title: 'be going to：眼見為憑的預測',
      color: '#8E44AD',
      examples: [
        { en: "Look at those dark clouds! It's going to rain.", zh: '你看那些烏雲！快要下雨了。' },
        { en: "Watch out! You're going to drop your phone.", zh: '小心！你的手機快掉了。' }
      ],
      note: '眼前已經看到明顯線索或徵兆，即將發生時用 be going to。'
    },
    {
      title: 'will：個人想法與推測（I think / probably）',
      color: '#E67E22',
      examples: [
        { en: "I think our team will win tonight.", zh: '我覺得我們隊今晚會贏。' },
        { en: "It will probably be sunny tomorrow.", zh: '明天大概會是晴天。' }
      ],
      note: '搭配 I think、I hope、probably、maybe 等主觀推測時，最常使用 will。'
    },
    {
      title: '口語縮讀與疑問句',
      color: '#16A085',
      examples: [
        { en: 'Are you going to watch the game tonight?', zh: '你今晚打算看比賽嗎？' },
        { en: 'Will you be free this Friday?', zh: '你這週五有空嗎？' }
      ],
      note: '口語中 going to 常連唸成 gonna，但正式書寫仍要寫完整的 going to。'
    }
  ],
  mistake: {
    wrong: "Look at the sky! It will rain in a minute.",
    right: "Look at the sky! It's going to rain in a minute.",
    why: '看到烏雲密布這種「眼前的明確跡象」，英文母語者會用 be going to，而不是純猜測的 will。'
  },
  remember: '臨時決定、承諾用 will；早有計畫、眼見快發生用 be going to。'
};

window.MINDMAP_DATA['A2-07'] = {
  title: '用現在進行式表確定的未來計畫',
  center: 'Present Continuous\nfor Future',
  core: '如果未來行程已經敲定（買好票、約好人、寫進行事曆），英文最自然是用「現在進行式 + 未來時間」。',
  branches: [
    {
      title: '已敲定的約會與聚餐',
      color: '#D9534F',
      examples: [
        { en: "I'm meeting Sarah for dinner tonight.", zh: '我今晚約了 Sarah 吃晚餐。' },
        { en: "We're having a team lunch on Friday.", zh: '我們週五有團隊聚餐。' }
      ],
      note: '雙方已經講好時間地點的社交行程，用 be + V-ing 比 will 自然得多。'
    },
    {
      title: '買好票、訂好房的旅遊行程',
      color: '#2980B9',
      examples: [
        { en: "They're flying to Tokyo next Monday.", zh: '他們下週一要飛去東京。' },
        { en: "We're staying at a hotel near the beach.", zh: '我們要住在海邊附近的飯店。' }
      ],
      note: 'leave、arrive、fly、stay、go 等移動／行程動詞最常這樣用。'
    },
    {
      title: '一定要搭配未來時間詞',
      color: '#27AE60',
      examples: [
        { en: "I'm seeing the dentist tomorrow afternoon.", zh: '我明天下午要看牙醫。' },
        { en: "What are you doing this weekend?", zh: '你這週末有什麼安排？' }
      ],
      note: '加上 tonight、tomorrow、this weekend、next week，才不會被誤會成「現在正在做」。'
    },
    {
      title: '跟 be going to 的細微差別',
      color: '#8E44AD',
      examples: [
        { en: "I'm going to learn French someday.", zh: '我有一天打算學法文。（心裡有想法）' },
        { en: "I'm starting a French class next Tuesday.", zh: '我下週二要開始上法文課。（已經報名確定）' }
      ],
      note: 'be going to 偏重「個人打算」；現在進行式偏重「具體安排已落實」。'
    },
    {
      title: '無法控制的事件不能用現在進行式',
      color: '#E67E22',
      examples: [
        { en: "It's going to rain tomorrow.", zh: '明天會下雨。（正確）' },
        { en: "The exam will be difficult.", zh: '考試會很難。（正確）' }
      ],
      note: '天氣、考試難度等不是「人類安排的行程」，不能說 It is raining tomorrow。'
    },
    {
      title: '避免重複：go / come 直接用進行式',
      color: '#16A085',
      examples: [
        { en: "I'm going to Taipei tomorrow.", zh: '我明天要去台北。（比 going to go 簡潔）' },
        { en: "Is Kevin coming to the party tonight?", zh: 'Kevin 今晚會來派對嗎？' }
      ],
      note: '母語者很少說 going to go，直接說 I\'m going to + 地點最道地。'
    }
  ],
  mistake: {
    wrong: "What do you do tonight? Let's hang out.",
    right: "What are you doing tonight? Let's hang out.",
    why: '問別人「今晚有什麼安排」要使用現在進行式 What are you doing；What do you do? 是問「你的職業是什麼」。'
  },
  remember: '行事曆上寫好的未來行程，直接用「be + V-ing + 未來時間」最自然！'
};

window.MINDMAP_DATA['A2-08'] = {
  title: '現在完成式：經驗與剛完成（ever / never / just）',
  center: 'Present Perfect\nhave / has + p.p.',
  core: '現在完成式（have / has + 過去分詞 p.p.）把「過去發生的事」跟「現在的狀態或經驗」連在一起。',
  branches: [
    {
      title: '句型結構：have / has + p.p.',
      color: '#D9534F',
      examples: [
        { en: 'I have seen this movie twice.', zh: '這部電影我看過兩次了。' },
        { en: 'She has finished her report.', zh: '她已經完成報告了。' }
      ],
      note: 'I / you / we / they 用 have；he / she / it 用 has，後面一律接過去分詞（p.p.）。'
    },
    {
      title: 'ever（曾經）：用於問句問經驗',
      color: '#2980B9',
      examples: [
        { en: 'Have you ever been to Taitung?', zh: '你曾經去過台東嗎？' },
        { en: 'Has he ever tried stinky tofu?', zh: '他曾吃過臭豆腐嗎？' }
      ],
      note: 'ever 放在主詞後面、p.p. 前面，用來問「這輩子到目前為止有沒有過…」。'
    },
    {
      title: 'never（從未）：表沒有經驗',
      color: '#27AE60',
      examples: [
        { en: "I've never seen snow in real life.", zh: '我現實生活中從沒看過雪。' },
        { en: 'She has never ridden a scooter.', zh: '她從來沒騎過機車。' }
      ],
      note: 'never 本身就是否定字，前面不能再加 not（不要寫 haven\'t never）。'
    },
    {
      title: 'just（剛剛）與 already（已經）',
      color: '#8E44AD',
      examples: [
        { en: "I've just had lunch, thanks.", zh: '我剛吃過午餐，謝謝。' },
        { en: 'We have already booked the hotel.', zh: '我們已經訂好飯店了。' }
      ],
      note: 'just 與 already 通常放在 have / has 和 p.p. 中間。'
    },
    {
      title: 'yet（還沒／已經了嗎？）：放句尾',
      color: '#E67E22',
      examples: [
        { en: 'Have you eaten dinner yet?', zh: '你吃過晚餐了嗎？' },
        { en: "I haven't replied to his message yet.", zh: '我還沒回覆他的訊息。' }
      ],
      note: 'yet 用在否定句和疑問句，固定放在句尾。'
    },
    {
      title: 'been to（去過已回）vs. gone to（去了未回）',
      color: '#16A085',
      examples: [
        { en: 'She has been to Korea three times.', zh: '她去過韓國三次。（人現在不在韓國）' },
        { en: 'She has gone to Korea on business.', zh: '她去韓國出差了。（人現在在韓國或路上）' }
      ],
      note: '談「去過某地的經驗」一定要用 have been to，不能用 have gone to。'
    }
  ],
  mistake: {
    wrong: 'I have gone to Japan twice.',
    right: 'I have been to Japan twice.',
    why: '說 I have gone to Japan 表示「我去了日本還沒回來」，但說話的人明明就在這裡！表達去過的經驗要用 been to。'
  },
  remember: 'ever 問曾經、never 表從未、just 剛完成、yet 放句尾；去過已回用 been to。'
};

window.MINDMAP_DATA['A2-09'] = {
  title: '現在完成式：for 與 since',
  center: 'Present Perfect:\nfor vs. since',
  core: '表達從過去一直持續到現在的狀態或動作，用「一段時間」配 for，用「起始時間點」配 since。',
  branches: [
    {
      title: 'for + 一段時間（多久）',
      color: '#D9534F',
      examples: [
        { en: 'I have lived in Taichung for five years.', zh: '我已經在台中住了五年。' },
        { en: 'We have known each other for a long time.', zh: '我們認識彼此很久了。' }
      ],
      note: 'for 後面接長度：for two hours、for three days、for ten years、for ages。'
    },
    {
      title: 'since + 過去起始點（自從…）',
      color: '#2980B9',
      examples: [
        { en: 'She has worked here since 2021.', zh: '她從 2021 年起就在這裡工作。' },
        { en: "I haven't seen him since last month.", zh: '我從上個月起就沒見過他了。' }
      ],
      note: 'since 後面接一個時間點：since Monday、since 9 a.m.、since 2019、since yesterday。'
    },
    {
      title: 'since + 過去簡單式子句',
      color: '#27AE60',
      examples: [
        { en: 'He has loved music since he was a child.', zh: '他從小就熱愛音樂。' },
        { en: "We've been friends since we met in high school.", zh: '我們從高中認識以來一直是朋友。' }
      ],
      note: 'since 當連接詞時，後面的子句動詞固定用「過去簡單式」。'
    },
    {
      title: '問持續多久：How long have you ...?',
      color: '#8E44AD',
      examples: [
        { en: 'How long have you had this car?', zh: '這台車你開多久了？' },
        { en: 'How long has Amy been a teacher?', zh: 'Amy 當老師多久了？' }
      ],
      note: '問「已經持續多久」用 How long + have / has + 主詞 + p.p.，不要用現在簡單式。'
    },
    {
      title: 'for 與 since 的互換練習',
      color: '#E67E22',
      examples: [
        { en: 'It has rained for three hours.', zh: '雨已經下了三個小時。' },
        { en: 'It has rained since two o\'clock.', zh: '雨從兩點開始下到現在。' }
      ],
      note: '看到數字＋時間單位（3 hours / 5 years）想 for；看到明確起點（2 o\'clock / 2020）想 since。'
    },
    {
      title: '瞬間動詞不可直接配 for / since 持續',
      color: '#16A085',
      examples: [
        { en: 'I have had this phone for two years.', zh: '這支手機我用了兩年。（不說 have bought for）' },
        { en: 'They have been married since 2018.', zh: '他們從 2018 年結婚到現在。（用 be married）' }
      ],
      note: 'buy、marry、die 等瞬間動作無法持續多年，要改用 have、be married、be dead 等狀態表達。'
    }
  ],
  mistake: {
    wrong: 'I learn English since three years ago.',
    right: 'I have learned English for three years. / since three years ago.',
    why: '從過去持續到現在的動作不能用現在簡單式，要改用現在完成式；此外「三年」是一段時間，直接用 for three years 更簡潔自然。'
  },
  remember: 'for 接一段時間（多久），since 接起始點（從何時）或過去式子句；持續到現在必用完成式！'
};

window.MINDMAP_DATA['A2-10'] = {
  title: '現在完成式 vs. 過去簡單式',
  center: 'Present Perfect vs.\nPast Simple',
  core: '有明確「已經結束的過去時間」一律用過去簡單式；重點在「經驗、對現在的影響或尚未結束」才用現在完成式。',
  branches: [
    {
      title: '過去簡單式：時間明確且已結束',
      color: '#D9534F',
      examples: [
        { en: 'I visited Kyoto in 2023.', zh: '我 2023 年去過京都。' },
        { en: 'She lost her wallet yesterday.', zh: '她昨天弄丟了錢包。' }
      ],
      note: '只要句中出現 yesterday、last week、in 2020、two days ago，就絕對只能用過去簡單式！'
    },
    {
      title: '現在完成式：不強調時間，重視結果',
      color: '#2980B9',
      examples: [
        { en: "I've visited Kyoto before.", zh: '我以前去過京都。（強調有這個經驗）' },
        { en: "She's lost her wallet — she can't pay now.", zh: '她弄丟了錢包——現在沒辦法付錢。（影響現在）' }
      ],
      note: '什麼時候發生不重要，重要的是「現在的結果或累積的經驗」。'
    },
    {
      title: '時間段結束了嗎？（today / this week）',
      color: '#27AE60',
      examples: [
        { en: "I've drunk three cups of coffee today.", zh: '我今天已經喝了三杯咖啡。（今天還沒結束）' },
        { en: 'I drank three cups of coffee yesterday.', zh: '我昨天喝了三杯咖啡。（昨天已經結束）' }
      ],
      note: 'today、this week、this year 還沒結束，所以常配現在完成式。'
    },
    {
      title: '對話常見切換：先完成式，再過去式',
      color: '#8E44AD',
      examples: [
        { en: 'A: Have you ever been to London?', zh: 'A：你去過倫敦嗎？（先用完成式開話題）' },
        { en: 'B: Yes! I went there in 2022 and loved it.', zh: 'B：去過！我 2022 年去的，超愛那裡。（講細節改過去式）' }
      ],
      note: '聊經驗時，開頭問「有沒有過」用完成式，接著追問「何時、跟誰、好玩嗎」就切回過去簡單式。'
    },
    {
      title: 'When 問句一律用過去簡單式',
      color: '#E67E22',
      examples: [
        { en: 'When did you buy this laptop?', zh: '你這台筆電是什麼時候買的？' },
        { en: 'What time did the train arrive?', zh: '火車幾點到的？' }
      ],
      note: 'When / What time 就是在問明確的過去時間點，不能配現在完成式（不說 When have you bought）。'
    },
    {
      title: '關鍵提示詞速查表',
      color: '#16A085',
      examples: [
        { en: 'Past Simple: yesterday / ago / last ... / in 2019', zh: '過去簡單式：明確已結束的過去時間' },
        { en: 'Present Perfect: ever / never / just / already / yet / since', zh: '現在完成式：經驗、剛完成、持續至今' }
      ],
      note: '先看句尾有沒有「釘死在過去的時間詞」，一秒就能選對時態！'
    }
  ],
  mistake: {
    wrong: 'I have seen that movie last night.',
    right: 'I saw that movie last night.',
    why: 'last night 是已經結束的明確過去時間，不能與現在完成式連用，必須用過去簡單式 saw。'
  },
  remember: '有明確過去時間（yesterday / ago / last）必用過去式；談經驗、結果、持續至今用完成式。'
};

window.MINDMAP_DATA['A2-11'] = {
  title: '形容詞比較級：-er / more ... than',
  center: 'Comparatives\n-er / more ... than',
  core: '比較兩個人或兩件事物時，短形容詞字尾加 -er，長形容詞前面加 more，後面搭配 than。',
  branches: [
    {
      title: '短形容詞（單音節）：字尾加 -er',
      color: '#D9534F',
      examples: [
        { en: 'My brother is taller than me.', zh: '我哥哥比我高。' },
        { en: 'Today is colder than yesterday.', zh: '今天比昨天冷。' }
      ],
      note: '字尾 e 直接加 -r（nicer）；短母音＋單子音重複字尾（bigger、hotter）。'
    },
    {
      title: '字尾 -y 的雙音節字：去 y 加 -ier',
      color: '#2980B9',
      examples: [
        { en: 'This app is easier to use than the old one.', zh: '這個 App 比舊的好用多了。' },
        { en: 'She looks happier now.', zh: '她現在看起來開心多了。' }
      ],
      note: 'happy → happier、busy → busier、heavy → heavier、funny → funnier。'
    },
    {
      title: '長形容詞（兩音節以上）：more + 原級',
      color: '#27AE60',
      examples: [
        { en: 'Taipei is more expensive than Kaohsiung.', zh: '台北比高雄貴。' },
        { en: 'This book is more interesting than the movie.', zh: '這本書比電影有趣。' }
      ],
      note: '長形容詞前面加 more（或 less 表「較不…」），字尾絕不再加 -er。'
    },
    {
      title: '必背不規則比較級',
      color: '#8E44AD',
      examples: [
        { en: 'Your English is much better than before!', zh: '你的英文比以前好多了！' },
        { en: 'The traffic today is worse than usual.', zh: '今天的交通比平常更糟。' }
      ],
      note: 'good → better、bad → worse、far → farther / further、little → less、many / much → more。'
    },
    {
      title: '修飾比較級的程度副詞（much / a bit）',
      color: '#E67E22',
      examples: [
        { en: 'The HSR is much faster than the bus.', zh: '高鐵比公車快得多。' },
        { en: 'Could you speak a little slower?', zh: '你可以說稍微慢一點嗎？' }
      ],
      note: '強調「…得多」用 much / a lot / far；強調「稍微…」用 a bit / a little（絕對不用 very！）。'
    },
    {
      title: '比較對象要對等',
      color: '#16A085',
      examples: [
        { en: 'The weather in Tainan is warmer than in Taipei.', zh: '台南的天氣比台北暖和。' },
        { en: 'My bag is heavier than yours.', zh: '我的包包比你的重。' }
      ],
      note: '要比就要「包包比包包（yours）」、「天氣比天氣」，避免拿包包直接跟「你」比。'
    }
  ],
  mistake: {
    wrong: 'This restaurant is more cheaper and very better than that one.',
    right: 'This restaurant is cheaper and much better than that one.',
    why: 'cheap 已經是短字加 -er，不能重複加 more；修飾比較級 better 要用 much / a lot，不能用 very。'
  },
  remember: '短字 -er、長字 more、y 變 -ier；不規則 good/bad 變 better/worse；修飾比較級用 much 不用 very。'
};

window.MINDMAP_DATA['A2-12'] = {
  title: '形容詞最高級：the -est / the most',
  center: 'Superlatives\nthe -est / the most',
  core: '在三個或以上的人事物之中挑出「最…」的那一個，短字用 the -est，長字用 the most。',
  branches: [
    {
      title: '短形容詞：the + 字尾 -est',
      color: '#D9534F',
      examples: [
        { en: 'Yushan is the highest mountain in Taiwan.', zh: '玉山是台灣最高的山。' },
        { en: 'August is usually the hottest month here.', zh: '八月通常是這裡最熱的月份。' }
      ],
      note: '拼字規則同比較級：tallest、nicest、biggest、hottest，前面記得加 the。'
    },
    {
      title: '字尾 -y：the + 去 y 加 -iest',
      color: '#2980B9',
      examples: [
        { en: 'Friday is the busiest day of the week.', zh: '星期五是一週裡最忙的一天。' },
        { en: 'That was the funniest video I saw today.', zh: '那是我今天看過最好笑的影片。' }
      ],
      note: 'easy → the easiest、happy → the happiest、heavy → the heaviest。'
    },
    {
      title: '長形容詞：the most + 原級',
      color: '#27AE60',
      examples: [
        { en: 'Health is the most important thing in life.', zh: '健康是人生最重要的事。' },
        { en: 'This is the most comfortable chair in the shop.', zh: '這是店裡最舒服的椅子。' }
      ],
      note: '表達「最不…」則用 the least + 形容詞（the least expensive 最不貴的）。'
    },
    {
      title: '必背不規則最高級',
      color: '#8E44AD',
      examples: [
        { en: 'This is the best bubble tea in town!', zh: '這是鎮上最好喝的珍珠奶茶！' },
        { en: 'That was the worst flight of my life.', zh: '那是我人生中最糟的一次搭機經驗。' }
      ],
      note: 'good → the best、bad → the worst、far → the farthest / furthest。'
    },
    {
      title: '範圍介系詞：in（地點／團體）vs. of（同類複數）',
      color: '#E67E22',
      examples: [
        { en: 'She is the smartest student in our class.', zh: '她是我們班上最聰明的學生。' },
        { en: 'He is the tallest of the three brothers.', zh: '他是三兄弟之中最高的。' }
      ],
      note: '單數地點或團體用 in（in the world / in the class）；複數同類或時間範圍用 of（of all / of the three）。'
    },
    {
      title: '最高級＋現在完成式（有史以來最…）',
      color: '#16A085',
      examples: [
        { en: "It's the best movie I've ever seen.", zh: '這是我看過最好看的電影。' },
        { en: "She's the kindest person I've ever met.", zh: '她是我遇過最善良的人。' }
      ],
      note: '前面已有所有格（my / his）時，最高級前不用再加 the：my best friend（不是 my the best friend）。'
    }
  ],
  mistake: {
    wrong: 'He is tallest boy of our class.',
    right: 'He is the tallest boy in our class.',
    why: '最高級前面別忘了加定冠詞 the；而且 class 是單數團體，前面介系詞要用 in，不用 of。'
  },
  remember: '三者以上比「最」，the -est / the most 別漏 the；地點團體用 in，複數同類用 of。'
};

window.MINDMAP_DATA['A2-13'] = {
  title: '同等比較：as ... as / not as ... as',
  center: 'Equal Comparisons\nas ... as',
  core: '用 as + 原級 + as 表達「和…一樣…」，用 not as + 原級 + as 表達「不如…那麼…」。',
  branches: [
    {
      title: '肯定：as + 形容詞／副詞原級 + as',
      color: '#D9534F',
      examples: [
        { en: 'My sister is as tall as my mom now.', zh: '我妹妹現在跟媽媽一樣高了。' },
        { en: 'He runs as fast as a professional athlete.', zh: '他跑得跟職業運動員一樣快。' }
      ],
      note: '兩個 as 中間一定要放「原級」，千萬不能放比較級（-er / more）！'
    },
    {
      title: '否定：not as ... as（不如…）',
      color: '#2980B9',
      examples: [
        { en: "This test isn't as hard as I thought.", zh: '這次考試沒有我想的那麼難。' },
        { en: "The train isn't as fast as the HSR.", zh: '火車沒有高鐵那麼快。' }
      ],
      note: 'not as ... as 語氣比「比較級 + than」更委婉，非常實用。'
    },
    {
      title: '搭配數量：as much / as many ... as',
      color: '#27AE60',
      examples: [
        { en: 'Drink as much water as you can.', zh: '盡可能多喝水。' },
        { en: "I don't have as many books as Tom.", zh: '我的書沒有 Tom 那麼多。' }
      ],
      note: '不可數名詞用 as much + N + as；複數可數名詞用 as many + N + as。'
    },
    {
      title: '盡可能：as ... as possible',
      color: '#8E44AD',
      examples: [
        { en: 'Please reply as soon as possible.', zh: '請盡快回覆。（縮寫 ASAP）' },
        { en: 'Try to speak as clearly as possible.', zh: '盡量說得越清楚越好。' }
      ],
      note: 'as ... as possible 等同於 as ... as you can，是日常與職場超高頻句型。'
    },
    {
      title: '倍數表達：twice / three times as ... as',
      color: '#E67E22',
      examples: [
        { en: 'This room is twice as big as mine.', zh: '這間房間是我的兩倍大。' },
        { en: 'That bag costs three times as much as this one.', zh: '那個包包的價錢是這個的三倍。' }
      ],
      note: '倍數詞（half / twice / three times）要放在第一個 as 的前面。'
    },
    {
      title: 'the same ... as（和…相同）',
      color: '#16A085',
      examples: [
        { en: 'We are the same age.', zh: '我們同年紀。' },
        { en: 'She bought the same phone as me.', zh: '她買了跟我一樣的手機。' }
      ],
      note: 'the same 後面接名詞再加 as（不要說 the same like）。'
    }
  ],
  mistake: {
    wrong: 'My phone is not as newer as yours.',
    right: 'My phone is not as new as yours.',
    why: 'as ... as 中間只能放形容詞或副詞的「原級」，不能放比較級 newer。'
  },
  remember: 'as ... as 中間只放原級；not as ... as 表「不如…」；倍數詞一律放第一個 as 前面。'
};


window.MINDMAP_DATA['A2-15'] = {
  title: "情態動詞：should / shouldn't 給建議",
  center: "should /\nshouldn't",
  core: "should 用來提出溫和的建議、勸告或表達「應該做的事」，語氣比 must 柔和許多。",
  branches: [
    {
      title: '肯定建議：should + 原形動詞',
      color: '#D9534F',
      examples: [
        { en: 'You should get some rest if you have a cold.', zh: '如果你感冒了，應該休息一下。' },
        { en: 'We should leave early to avoid traffic.', zh: '我們應該早點出門避開塞車。' }
      ],
      note: 'should 後面接原形動詞，所有主詞都用 should，不加 to 也不加 s。'
    },
    {
      title: "否定建議：shouldn't + 原形動詞",
      color: '#2980B9',
      examples: [
        { en: "You shouldn't drink too much coffee at night.", zh: '你晚上不應該喝太多咖啡。' },
        { en: "He shouldn't spend so much time on his phone.", zh: '他不應該花那麼多時間滑手機。' }
      ],
      note: "shouldn't 表示「不建議、最好別…」，比 mustn't（嚴格禁止）語氣輕鬆。"
    },
    {
      title: '問別人意見：Should I ...?',
      color: '#27AE60',
      examples: [
        { en: 'Should I take an umbrella today?', zh: '我今天該帶傘嗎？' },
        { en: 'What should we buy for her birthday?', zh: '我們該買什麼當她的生日禮物？' }
      ],
      note: '直接把 Should 移到句首就能禮貌詢問建議。'
    },
    {
      title: '更客氣的建議：I think you should ...',
      color: '#8E44AD',
      examples: [
        { en: 'I think you should talk to your manager.', zh: '我覺得你應該跟主管談談。' },
        { en: "I don't think you should buy that expensive jacket.", zh: '我覺得你不應該買那件很貴的外套。' }
      ],
      note: "中文常說「我覺得你不應該…」，英文習慣把否定放在前面：I don't think you should...。"
    },
    {
      title: '表合理的預期（按理說應該…）',
      color: '#E67E22',
      examples: [
        { en: 'The package should arrive tomorrow morning.', zh: '包裹應該明天早上就會到。' },
        { en: 'She studied hard, so she should pass the test.', zh: '她很努力讀書，應該會通過考試。' }
      ],
      note: 'should 除了給建議，也能表達「照常理推斷應該會…」。'
    },
    {
      title: '語氣強度比較：should vs. must',
      color: '#16A085',
      examples: [
        { en: 'You should eat more vegetables.', zh: '你應該多吃蔬菜。（好心建議）' },
        { en: 'You must wear a seatbelt in the car.', zh: '坐車一定要繫安全帶。（硬性規定）' }
      ],
      note: '給朋友意見用 should；談強制規定或非常強烈的必要才用 must / have to。'
    }
  ],
  mistake: {
    wrong: 'You should to see a doctor right away.',
    right: 'You should see a doctor right away.',
    why: 'should 是情態動詞，後面直接接原形動詞 see，不需要加 to（加 to 的是 ought to）。'
  },
  remember: "should ＝ 建議應該；shouldn't ＝ 建議別做；後面接原形動詞，絕不加 to。"
};

window.MINDMAP_DATA['A2-16'] = {
  title: '情態動詞：could / may / might 表可能與禮貌',
  center: 'could · may\n· might',
  core: 'could、may、might 後面都接原形動詞，主要用來表達「不確定的可能性」或「禮貌的請求與許可」。',
  branches: [
    {
      title: '表可能性：may / might / could（也許會…）',
      color: '#D9534F',
      examples: [
        { en: 'It might rain later, so bring a jacket.', zh: '等一下可能會下雨，帶件外套吧。' },
        { en: 'She may be at the library right now.', zh: '她現在可能在圖書館。' }
      ],
      note: '三者都能表「說不定、有可能」，語氣大致為 may 略高於 might / could，但日常常互換。'
    },
    {
      title: '否定推測：may not / might not',
      color: '#2980B9',
      examples: [
        { en: 'I might not have time to join dinner tonight.', zh: '我今晚可能沒時間參加晚餐。' },
        { en: 'The store may not be open on Sundays.', zh: '那家店星期日可能沒開。' }
      ],
      note: "注意：couldn't 表「絕不可能」，和 may not / might not（可能不）意思不同！"
    },
    {
      title: '禮貌請求別人幫忙：Could you ...?',
      color: '#27AE60',
      examples: [
        { en: 'Could you speak a little more slowly?', zh: '請問你可以說慢一點嗎？' },
        { en: 'Could you pass me the salt, please?', zh: '麻煩把鹽遞給我好嗎？' }
      ],
      note: '這裡的 could 不是過去式，而是比 Can you...? 更客氣有禮貌的現在請求。'
    },
    {
      title: '禮貌請求許可：May I ...? / Could I ...?',
      color: '#8E44AD',
      examples: [
        { en: 'May I sit here?', zh: '請問我可以坐這裡嗎？' },
        { en: 'Could I borrow your charger for a minute?', zh: '我可以借你的充電器用一下嗎？' }
      ],
      note: 'May I...? 最正式禮貌（常用在餐廳、辦公室）；Could I...? 親切又客氣。'
    },
    {
      title: 'could 表過去的能力（can 的過去式）',
      color: '#E67E22',
      examples: [
        { en: 'I could swim when I was five.', zh: '我五歲的時候就會游泳了。' },
        { en: "He couldn't find his keys this morning.", zh: '他今天早上找不到鑰匙。' }
      ],
      note: '談過去「會不會、能不能」時，could / couldn\'t 就是 can / can\'t 的過去式。'
    },
    {
      title: '溫和提議：We could ...',
      color: '#16A085',
      examples: [
        { en: 'We could go to the night market after work.', zh: '我們下班後可以去逛夜市。' },
        { en: 'You could try restarting your computer.', zh: '你可以試試重開電腦。' }
      ],
      note: '用 could 提點子聽起來開放、沒有壓迫感。'
    }
  ],
  mistake: {
    wrong: 'Maybe it will might rain this afternoon.',
    right: 'It might rain this afternoon. / Maybe it will rain this afternoon.',
    why: 'will 和 might 都是情態動詞，不能連用在一起；而且用了 might 就不需要前面再加 Maybe。'
  },
  remember: '表可能用 may / might / could；問客氣請求用 Could you / May I；情態動詞絕不疊加！'
};

window.MINDMAP_DATA['A2-17'] = {
  title: '第一類條件句（If + 現在式, will ...）',
  center: 'First Conditional\nIf + 現在式, will',
  core: '用來談論未來「很有可能發生」的條件與結果：如果 A 發生，B 就會發生。',
  branches: [
    {
      title: '黃金公式：If + 現在簡單式, will + 原形',
      color: '#D9534F',
      examples: [
        { en: "If it rains tomorrow, we'll stay home.", zh: '如果明天下雨，我們就待在家。' },
        { en: 'If you study hard, you will pass the exam.', zh: '如果你努力讀書，就會通過考試。' }
      ],
      note: '最大重點：If 子句即使講的是明天或未來，動詞一律用「現在簡單式」，絕不加 will！'
    },
    {
      title: '前後子句可以對調（逗號規則）',
      color: '#2980B9',
      examples: [
        { en: "We'll stay home if it rains tomorrow.", zh: '如果明天下雨，我們就待在家。' },
        { en: 'I will call you if I finish work early.', zh: '如果我提早下班，我會打給你。' }
      ],
      note: 'If 子句放句首，中間要加逗號；放後面時，不需要逗號。'
    },
    {
      title: '主要子句也可用 can / may / might / 祈使句',
      color: '#27AE60',
      examples: [
        { en: 'If you feel tired, take a short break.', zh: '如果你覺得累，就休息一下吧。（祈使句）' },
        { en: 'If we hurry, we can catch the 8:00 train.', zh: '如果我們趕一點，就能趕上八點的火車。' }
      ],
      note: '結果不一定只能用 will，視語氣可換成 can（能夠）、might（可能）、should（應該）或祈使句。'
    },
    {
      title: 'unless ＝ if ... not（除非）',
      color: '#8E44AD',
      examples: [
        { en: "You'll miss the bus unless you leave now.", zh: '除非你現在出門，否則你會錯過公車。' },
        { en: "I won't go unless he invites me.", zh: '除非他邀請我，否則我不會去。' }
      ],
      note: 'unless 本身就含否定意思，後面子句一樣用現在簡單式（不加 will，也不要重複否定）。'
    },
    {
      title: '時間子句同規則：when / as soon as / before',
      color: '#E67E22',
      examples: [
        { en: "I'll text you as soon as I arrive.", zh: '我一到就傳訊息給你。' },
        { en: 'Call me when you get home.', zh: '你回到家時打給我。' }
      ],
      note: '英文有個「現在代未來」大原則：條件句（if）和時間子句（when / before / after）裡都用現在式表未來。'
    },
    {
      title: '第三人稱單數別漏 s',
      color: '#16A085',
      examples: [
        { en: "If she doesn't hurry, she'll be late.", zh: '如果她不快點，她會遲到。' },
        { en: 'If the shop closes at nine, we need to go now.', zh: '如果那家店九點關門，我們現在就得去。' }
      ],
      note: 'If 子句是現在簡單式，遇到 he / she / it 時記得動詞加 s 或用 doesn\'t。'
    }
  ],
  mistake: {
    wrong: 'If it will rain tomorrow, I will cancel the picnic.',
    right: 'If it rains tomorrow, I will cancel the picnic.',
    why: '中文習慣說「如果明天會下雨」，但英文 If 條件子句內絕對不放 will，必須用現在簡單式 rains。'
  },
  remember: 'If 子句「現」代未，主要子句才用 will；If 放句首加逗號，放中間不加逗號。'
};

window.MINDMAP_DATA['A2-18'] = {
  title: '零類條件句（科學事實與習慣）',
  center: 'Zero Conditional\nIf + 現在式, 現在式',
  core: '用來表達「只要 A 發生，B 必然發生」的科學真理、自然定律、規則或固定習慣，前後兩邊都用現在簡單式。',
  branches: [
    {
      title: '公式：If + 現在簡單式, 現在簡單式',
      color: '#D9534F',
      examples: [
        { en: 'If you heat ice, it melts.', zh: '如果你加熱冰塊，它就會融化。' },
        { en: 'If you mix blue and yellow, you get green.', zh: '如果你把藍色和黃色混在一起，會得到綠色。' }
      ],
      note: '因為是永遠成立的事實，兩邊都不需要用 will。'
    },
    {
      title: '自然法則與科學常識',
      color: '#2980B9',
      examples: [
        { en: 'Water boils if you heat it to 100°C.', zh: '把水加熱到攝氏 100 度就會沸騰。' },
        { en: "Plants die if they don't get enough water.", zh: '植物如果沒有足夠的水就會枯死。' }
      ],
      note: '教科書、科普說明與日常常識最常用零類條件句。'
    },
    {
      title: '個人固定習慣與身體反應',
      color: '#27AE60',
      examples: [
        { en: "If I drink coffee at night, I can't sleep.", zh: '我只要晚上喝咖啡就睡不著。' },
        { en: 'My dog barks if someone rings the doorbell.', zh: '只要有人按門鈴，我的狗就會叫。' }
      ],
      note: '每次都一樣的反應或習慣，也能用零類條件句表達。'
    },
    {
      title: 'If 常可換成 When（意思幾乎相同）',
      color: '#8E44AD',
      examples: [
        { en: 'When the sun goes down, it gets dark.', zh: '太陽下山時，天就會變暗。' },
        { en: 'When I feel stressed, I go for a walk.', zh: '當我覺得壓力大時，我會去散步。' }
      ],
      note: '在零類條件句裡，if 和 when 常常可以互換，都表示「每當…的時候」。'
    },
    {
      title: '說明書與操作指示（If + 現在式, 祈使句）',
      color: '#E67E22',
      examples: [
        { en: 'If the red light flashes, charge the battery.', zh: '如果紅燈閃爍，請幫電池充電。' },
        { en: 'Press this button if you need help.', zh: '如果你需要協助，請按這個按鈕。' }
      ],
      note: '操作指南、安全標示常搭配祈使句，簡潔明確。'
    },
    {
      title: '零類 vs. 第一類條件句對比',
      color: '#16A085',
      examples: [
        { en: 'If I eat peanuts, I get sick.', zh: '我只要吃花生就會不舒服。（永遠如此：零類）' },
        { en: "If I eat that old cake, I'll get sick.", zh: '我如果吃了那塊過期蛋糕會生病。（特定未來一次：第一類）' }
      ],
      note: '永遠成立的通則用零類（現＋現）；針對未來某一次的事件用第一類（現＋will）。'
    }
  ],
  mistake: {
    wrong: 'If you will freeze water, it turns into ice.',
    right: 'If you freeze water, it turns into ice.',
    why: '水結冰是永遠成立的科學事實，而且 If 子句不能加 will，兩邊都應使用現在簡單式。'
  },
  remember: '真理、常識、固定習慣用零類條件句：「If + 現在式, 現在式」，完全不用 will。'
};

window.MINDMAP_DATA['A2-19'] = {
  title: 'used to：過去曾經習慣',
  center: 'used to\n+ 原形動詞',
  core: 'used to + 原形動詞用來表達「過去曾經習慣做某事、或過去曾是某種狀態，但現在已經不是了」。',
  branches: [
    {
      title: '肯定句：主詞 + used to + 原形動詞',
      color: '#D9534F',
      examples: [
        { en: 'I used to drink milk tea every day.', zh: '我以前每天都喝奶茶。（現在不喝了）' },
        { en: 'There used to be a bookstore on this corner.', zh: '這個轉角以前有一家書店。（現在沒了）' }
      ],
      note: '不只動作，過去的狀態（used to live / used to be）也可以用 used to。'
    },
    {
      title: "否定句：didn't use to + 原形（注意去 d！）",
      color: '#2980B9',
      examples: [
        { en: "I didn't use to like spicy food.", zh: '我以前不喜歡吃辣。（現在喜歡了）' },
        { en: "She didn't use to wear glasses.", zh: '她以前不戴眼鏡的。' }
      ],
      note: "因為前面已經有助動詞 didn't，used 要打回原形 use（不要寫 didn't used to）！"
    },
    {
      title: '疑問句：Did + 主詞 + use to + 原形？',
      color: '#27AE60',
      examples: [
        { en: 'Did you use to play video games a lot?', zh: '你以前常打電動嗎？' },
        { en: 'Where did you use to live?', zh: '你以前住在哪裡？' }
      ],
      note: '疑問句一樣因為有 Did，所以用原形 use to。'
    },
    {
      title: '強烈的「今昔對比」含義',
      color: '#8E44AD',
      examples: [
        { en: 'He used to have long hair, but now it is short.', zh: '他以前留長髮，但現在是短髮。' },
        { en: 'We used to meet every week, but we are busy now.', zh: '我們以前每週都見面，但現在都很忙。' }
      ],
      note: '只要說出 used to，聽話者就會立刻知道「那是過去，現在已經改變」。'
    },
    {
      title: '過去只發生一次的事，不能用 used to',
      color: '#E67E22',
      examples: [
        { en: 'I went to Japan last year.', zh: '我去年去了日本。（單次事件用過去簡單式）' },
        { en: 'I used to go to Japan every winter.', zh: '我以前每年冬天都去日本。（重複習慣才用 used to）' }
      ],
      note: '只發生一次的動作（如昨天買了一件衣服）請用一般過去式，不可用 used to。'
    },
    {
      title: '別搞混：現在習慣不用 use to，用 usually',
      color: '#16A085',
      examples: [
        { en: 'I usually wake up at seven.', zh: '我現在通常七點起床。（正確）' },
        { en: 'I used to wake up at six.', zh: '我以前都六點起床。（過去習慣）' }
      ],
      note: 'used to 沒有現在式！想表達「現在習慣…」要改用 usually + 現在簡單式。'
    }
  ],
  mistake: {
    wrong: "I didn't used to eat vegetables when I was a kid.",
    right: "I didn't use to eat vegetables when I was a kid.",
    why: "助動詞 didn't 後面動詞要還原，所以是 didn't use to，不能保留 d。"
  },
  remember: "肯定 used to 表「以前曾…（現在沒了）」；否定問句有 did 就還原成 use to！"
};

window.MINDMAP_DATA['A2-20'] = {
  title: '不定詞 to V vs. 動名詞 V-ing 基礎',
  center: 'to V vs.\nV-ing',
  core: '一個句子出現兩個動詞時，第二個動詞要變成不定詞（to V）或動名詞（V-ing），取決於前面的主要動詞。',
  branches: [
    {
      title: '只能接 to V 的高頻動詞（計畫／意願）',
      color: '#D9534F',
      examples: [
        { en: 'I want to learn Japanese next year.', zh: '我明年想學日文。' },
        { en: 'She decided to change her job.', zh: '她決定換工作。' }
      ],
      note: 'want、need、hope、plan、decide、promise、agree、learn、would like 背後多帶「未來方向」，接 to V。'
    },
    {
      title: '只能接 V-ing 的高頻動詞（享受／完成／避免）',
      color: '#2980B9',
      examples: [
        { en: 'I enjoy cooking on weekends.', zh: '我喜歡在週末下廚。' },
        { en: 'Have you finished reading that book?', zh: '你看完那本書了嗎？' }
      ],
      note: 'enjoy、finish、mind、keep、avoid、practice、suggest 習慣接 V-ing（不說 enjoy to cook）。'
    },
    {
      title: '兩者皆可且意思幾乎相同',
      color: '#27AE60',
      examples: [
        { en: 'It started raining / to rain at noon.', zh: '中午開始下雨了。' },
        { en: 'I love listening / to listen to podcasts.', zh: '我超愛聽 Podcast。' }
      ],
      note: 'like、love、hate、start、begin、continue 後面接 to V 或 V-ing 都可以（但 would like 只能接 to V）。'
    },
    {
      title: '介系詞後面一律接 V-ing',
      color: '#8E44AD',
      examples: [
        { en: 'Thank you for helping me.', zh: '謝謝你幫我。' },
        { en: "She's good at drawing cartoons.", zh: '她很擅長畫漫畫。' }
      ],
      note: 'in、on、at、for、of、about、without、before、after 等介系詞後面遇到動詞，通通變 V-ing！'
    },
    {
      title: 'V-ing 當主詞（做某件事…）',
      color: '#E67E22',
      examples: [
        { en: 'Swimming is great exercise.', zh: '游泳是很棒的運動。' },
        { en: 'Getting up early is hard in winter.', zh: '冬天早起真的很難。' }
      ],
      note: '動名詞當主詞時視為單數，後面 be 動詞配 is。'
    },
    {
      title: 'to V 表「目的」（為了…）',
      color: '#16A085',
      examples: [
        { en: 'I went to the store to buy some milk.', zh: '我去商店買牛奶。' },
        { en: 'She studies hard to get a good score.', zh: '她努力讀書是為了拿高分。' }
      ],
      note: '中文說「去做某事（表目的）」，英文用 to + 原形動詞，不要說 for buy。'
    }
  ],
  mistake: {
    wrong: 'I enjoy to listen to music while working.',
    right: 'I enjoy listening to music while working.',
    why: 'enjoy 是經典的「只接動名詞 V-ing」動詞，後面不能接 to V。'
  },
  remember: '未來意願多用 to V（want / plan / decide）；享受結束與介系詞後必用 V-ing（enjoy / finish / for）。'
};

window.MINDMAP_DATA['A2-21'] = {
  title: '數量詞：much、many、a lot of、a few、a little',
  center: 'Quantifiers\nmuch · many · few · little',
  core: '選對數量詞的第一步，就是先判斷後面的名詞是「可數複數」還是「不可數名詞」。',
  branches: [
    {
      title: 'many + 複數可數名詞',
      color: '#D9534F',
      examples: [
        { en: 'How many emails do you get every day?', zh: '你每天收到幾封電子郵件？' },
        { en: "There aren't many seats left.", zh: '剩下的座位不多了。' }
      ],
      note: 'many 常用在否定句、疑問句（How many...?）以及 too many / so many。'
    },
    {
      title: 'much + 不可數名詞',
      color: '#2980B9',
      examples: [
        { en: "I don't have much time today.", zh: '我今天沒有太多時間。' },
        { en: 'How much money do we need?', zh: '我們需要多少錢？' }
      ],
      note: '肯定句裡很少單獨用 much（不說 I have much money），通常改用 a lot of。'
    },
    {
      title: 'a lot of / lots of（百搭萬用王）',
      color: '#27AE60',
      examples: [
        { en: 'She has a lot of friends in Taipei.', zh: '她在台北有很多朋友。（可數）' },
        { en: 'We drank a lot of water after hiking.', zh: '爬完山我們喝了很多水。（不可數）' }
      ],
      note: '可數、不可數通吃，肯定句表達「很多」用 a lot of 最自然不踩雷！'
    },
    {
      title: 'a few（幾個，可數）vs. a little（一點點，不可數）',
      color: '#8E44AD',
      examples: [
        { en: 'I have a few questions to ask you.', zh: '我有幾個問題想問你。' },
        { en: 'Could I have a little sugar in my tea?', zh: '我的茶可以加一點點糖嗎？' }
      ],
      note: '前面有 a 代表「雖然不多，但還有一些（偏正面）」。'
    },
    {
      title: 'few / little（幾乎沒有，偏負面）',
      color: '#E67E22',
      examples: [
        { en: 'Few people know about this quiet café.', zh: '幾乎沒什麼人知道這家安靜的咖啡廳。' },
        { en: 'Hurry up! We have very little time left.', zh: '快點！我們剩下的時間幾乎沒了。' }
      ],
      note: '少了 a，語氣立刻變負面：「少到幾乎沒有」。'
    },
    {
      title: '常見不可數名詞地雷',
      color: '#16A085',
      examples: [
        { en: 'He gave me a lot of good advice.', zh: '他給了我很多好建議。（不可數，不加 s）' },
        { en: "There isn't much traffic this morning.", zh: '今天早上車流量不多。（traffic 不可數）' }
      ],
      note: 'information、advice、homework、furniture、luggage、traffic、news 都是不可數，用 much / a little / a lot of。'
    }
  ],
  mistake: {
    wrong: 'I have much homeworks and a little friends here.',
    right: 'I have a lot of homework and a few friends here.',
    why: 'homework 不可數且不加 s，肯定句宜用 a lot of；friends 是可數複數，要用 a few 而不是 a little。'
  },
  remember: '可數配 many / a few，不可數配 much / a little；肯定句「很多」直接用 a lot of 最萬用！'
};

window.MINDMAP_DATA['A2-22'] = {
  title: 'too 與 enough 的用法',
  center: 'too &\nenough',
  core: 'too 表示「太過頭了（帶負面結果）」，放形容詞前面；enough 表示「足夠」，放形容詞後面、名詞前面！',
  branches: [
    {
      title: 'too + 形容詞／副詞（太…了）',
      color: '#D9534F',
      examples: [
        { en: 'This coffee is too hot to drink.', zh: '這杯咖啡太燙了沒辦法喝。' },
        { en: 'He speaks too fast for me to follow.', zh: '他說得太快，我跟不上。' }
      ],
      note: 'too 不是「很（very）」！too 永遠帶有「超過標準、不好」的負面意思。'
    },
    {
      title: 'too much / too many + 名詞',
      color: '#2980B9',
      examples: [
        { en: 'There are too many people on the MRT.', zh: '捷運上人太多了。（可數複數）' },
        { en: 'You put too much salt in the soup.', zh: '你湯裡放太多鹽了。（不可數）' }
      ],
      note: '修飾名詞時不能只寫 too，要搭配 too many（可數）或 too much（不可數）。'
    },
    {
      title: '形容詞／副詞 + enough（夠…）',
      color: '#27AE60',
      examples: [
        { en: 'Is the room warm enough for you?', zh: '這間房間對你來說夠暖和嗎？' },
        { en: "She's old enough to drive a car.", zh: '她的年紀夠大，可以開車了。' }
      ],
      note: '核心考點：enough 修飾形容詞或副詞時，要放在「後面」（warm enough，不是 enough warm）！'
    },
    {
      title: 'enough + 名詞（足夠的…）',
      color: '#8E44AD',
      examples: [
        { en: "We don't have enough time to finish.", zh: '我們沒有足夠的時間完成。' },
        { en: 'Did you bring enough money?', zh: '你帶的錢夠嗎？' }
      ],
      note: 'enough 修飾名詞時，要放在名詞「前面」（enough time / enough chairs）。'
    },
    {
      title: 'too ... to V（太…而不能…）',
      color: '#E67E22',
      examples: [
        { en: "I'm too tired to cook tonight.", zh: '我今晚累到不想煮飯了。' },
        { en: 'This box is too heavy for me to lift.', zh: '這個箱子太重了，我搬不動。' }
      ],
      note: 'too ... to V 本身就帶否定結果，後面不要再加 not！'
    },
    {
      title: 'not + 形容詞 + enough + to V（不夠…而無法…）',
      color: '#16A085',
      examples: [
        { en: "The water isn't clean enough to drink.", zh: '這水不夠乾淨，不能喝。' },
        { en: "He didn't run fast enough to win the race.", zh: '他跑得不夠快，沒能贏得比賽。' }
      ],
      note: '常可與 too ... to V 互換改寫：too dirty to drink ＝ not clean enough to drink。'
    }
  ],
  mistake: {
    wrong: 'This apartment is enough big for my family.',
    right: 'This apartment is big enough for my family.',
    why: 'enough 的位置口訣是「形副之後、名詞之前」，所以要說 big enough，而不是 enough big。'
  },
  remember: 'too 放形副前（太過頭）；enough 放「形副後面、名詞前面」——big enough、enough time！'
};

window.MINDMAP_DATA['A2-23'] = {
  title: '不定代名詞：something / anyone / nobody',
  center: 'Indefinite Pronouns\nsome- · any- · no- · every-',
  core: '把 some / any / no / every 跟 -one / -body / -thing / -where 組合起來，就能精準指稱不特定的人、事、物與地點。',
  branches: [
    {
      title: 'some- 系列：肯定句與客氣提議',
      color: '#D9534F',
      examples: [
        { en: 'Someone left an umbrella in the classroom.', zh: '有人把雨傘忘在教室了。' },
        { en: 'Would you like something to drink?', zh: '你想喝點什麼嗎？（客氣提議用 some-）' }
      ],
      note: 'someone / somebody（某人）、something（某物）、somewhere（某處）。'
    },
    {
      title: 'any- 系列：否定句與一般問句',
      color: '#2980B9',
      examples: [
        { en: "I didn't see anyone at the office.", zh: '我在辦公室沒看到任何人。' },
        { en: 'Did you buy anything at the night market?', zh: '你在夜市有買什麼東西嗎？' }
      ],
      note: 'anyone / anybody、anything、anywhere；用在肯定句時則表示「任何…都行」（Call me anytime!）。'
    },
    {
      title: 'no- 系列：本身表否定，配肯定動詞',
      color: '#27AE60',
      examples: [
        { en: 'Nobody knows the exact answer.', zh: '沒有人知道確切的答案。' },
        { en: 'There is nothing in the fridge.', zh: '冰箱裡什麼都沒有。' }
      ],
      note: "no- 系列已經含否定意思，不能和 not 連用（不說 I didn't see nobody，要說 didn't see anybody）。"
    },
    {
      title: 'every- 系列：每一個／全部',
      color: '#8E44AD',
      examples: [
        { en: 'Everyone is ready for the trip.', zh: '每個人都準備好去旅行了。' },
        { en: 'I looked everywhere for my glasses.', zh: '我到處都找過我的眼鏡了。' }
      ],
      note: 'everyone / everybody、everything、everywhere。'
    },
    {
      title: '最大文法規則：一律視為「單數」主詞！',
      color: '#E67E22',
      examples: [
        { en: 'Everybody likes good food.', zh: '每個人都喜歡美食。（動詞加 s）' },
        { en: 'Is anyone home?', zh: '有人在家嗎？（用 Is 不用 Are）' }
      ],
      note: '雖然 everyone / everybody 感覺很多人，但文法上 100% 是單數，動詞一定要用 is / was / likes。'
    },
    {
      title: '形容詞要放在不定代名詞「後面」',
      color: '#16A085',
      examples: [
        { en: "Let's eat something hot tonight.", zh: '我們今晚吃點熱的東西吧。' },
        { en: 'Did you meet anyone interesting at the party?', zh: '你在派對上認識了什麼有趣的人嗎？' }
      ],
      note: '記得是 something special / nothing wrong，絕不是 special something！'
    }
  ],
  mistake: {
    wrong: 'Everyone are happy, and I want to buy special something.',
    right: 'Everyone is happy, and I want to buy something special.',
    why: 'everyone 文法上是單數，be 動詞配 is；形容詞修飾 something 要放在後面（something special）。'
  },
  remember: '不定代名詞一律當「單數」；形容詞放後面（something new）；no- 系列不與 not 疊用。'
};

window.MINDMAP_DATA['A2-24'] = {
  title: '關係代名詞基礎：who、which、that',
  center: 'Relative Clauses\nwho · which · that',
  core: '用 who、which、that 把兩個句子合而為一，放在名詞後面補充說明「哪一個人」或「哪一個東西」。',
  branches: [
    {
      title: 'who：指「人」',
      color: '#D9534F',
      examples: [
        { en: 'The woman who lives next door is a nurse.', zh: '住在隔壁的那位女士是護理師。' },
        { en: 'I have a friend who speaks four languages.', zh: '我有一個會說四種語言的朋友。' }
      ],
      note: '先行詞是人時用 who（口語也常換成 that）。'
    },
    {
      title: 'which：指「事物或動物」',
      color: '#2980B9',
      examples: [
        { en: 'This is the phone which I bought yesterday.', zh: '這就是我昨天買的手機。' },
        { en: 'I like restaurants which serve fresh seafood.', zh: '我喜歡供應新鮮海鮮的餐廳。' }
      ],
      note: '先行詞是物品、地方、概念或動物時用 which（口語也常換成 that）。'
    },
    {
      title: 'that：人、物通吃的萬用關代',
      color: '#27AE60',
      examples: [
        { en: 'The guy that helped me was very kind.', zh: '幫我的那個男生非常親切。' },
        { en: 'The cake that she made tastes amazing.', zh: '她做的蛋糕超好吃。' }
      ],
      note: '在沒有逗號的限定子句裡，that 可以代替 who 或 which，口語超級常用。'
    },
    {
      title: '關代當「受詞」時可以省略',
      color: '#8E44AD',
      examples: [
        { en: 'The movie (that) we watched was hilarious.', zh: '我們看的那部電影超好笑。' },
        { en: 'Is that the girl (who) you met in Japan?', zh: '那就是你在日本認識的女生嗎？' }
      ],
      note: '判斷速訣：如果關代後面緊接著「主詞＋動詞（we watched）」，關代就可以省略！'
    },
    {
      title: '關代當「主詞」時不可省略，且動詞配合先行詞',
      color: '#E67E22',
      examples: [
        { en: 'A doctor is a person who helps sick people.', zh: '醫生是幫助病人的人。（person 單數 → helps）' },
        { en: 'People who exercise regularly sleep better.', zh: '規律運動的人睡得比較好。（People 複數 → sleep）' }
      ],
      note: '關代後面直接接動詞時，不能省略關代，且動詞單複數看前面的先行詞。'
    },
    {
      title: '避免多餘代名詞（不重複 it / him）',
      color: '#16A085',
      examples: [
        { en: 'The book that I lent you is mine.', zh: '我借你的那本書是我的。（正確）' },
        { en: 'The man who I saw at the station is my uncle.', zh: '我在車站看到的那位男士是我叔叔。（正確）' }
      ],
      note: 'that / who 已經代表那本書或那個人，子句裡千萬別再多寫一次 it 或 him！'
    }
  ],
  mistake: {
    wrong: 'The coffee shop which I visited it yesterday was great.',
    right: 'The coffee shop which I visited yesterday was great.',
    why: '關係代名詞 which 已經代替了 coffee shop 當作 visited 的受詞，後面不可以再重複寫 it。'
  },
  remember: '人用 who、物用 which、that 兩者通吃；關代後接「主＋動」可省，且絕不重複 it / him！'
};

window.MINDMAP_DATA['A2-25'] = {
  title: '情態副詞（carefully、fast、well）',
  center: 'Adverbs of Manner\ncarefully · fast · well',
  core: '情態副詞用來描述動作「做得怎麼樣」，多半由形容詞加 -ly 變來，但有幾個必背的不規則例外！',
  branches: [
    {
      title: '規則變化：形容詞 + -ly',
      color: '#D9534F',
      examples: [
        { en: 'Please drive carefully in the rain.', zh: '雨天請小心開車。' },
        { en: 'She spoke quietly so she would not wake the baby.', zh: '她輕聲說話，以免吵醒寶寶。' }
      ],
      note: 'quick → quickly、slow → slowly、careful → carefully、loud → loudly。'
    },
    {
      title: '拼字微調：-y 變 -ily / -le 變 -ly',
      color: '#2980B9',
      examples: [
        { en: 'He passed the driving test easily.', zh: '他輕鬆通過了駕照考試。' },
        { en: 'The kids were playing happily in the yard.', zh: '孩子們在院子裡開心地玩耍。' }
      ],
      note: 'easy → easily、happy → happily、angry → angrily；simple → simply、gentle → gently。'
    },
    {
      title: '重要不規則：good → well',
      color: '#27AE60',
      examples: [
        { en: 'She speaks English very well.', zh: '她英文說得非常好。（不說 speaks good）' },
        { en: 'Did you sleep well last night?', zh: '你昨晚睡得好嗎？' }
      ],
      note: 'good 是形容詞（a good singer）；修飾動作「做／說／唱得好」一定要用副詞 well！'
    },
    {
      title: '形容詞與副詞同形：fast / hard / late / early',
      color: '#8E44AD',
      examples: [
        { en: 'He runs very fast.', zh: '他跑得非常快。（沒有 fastly！）' },
        { en: 'She works hard every day.', zh: '她每天都很努力工作。（hardly 是「幾乎不」！）' }
      ],
      note: 'fast、hard、late、early 當副詞時都不加 -ly；加了 -ly 的 hardly（幾乎不）與 lately（最近）意思完全變了！'
    },
    {
      title: '情態副詞的位置',
      color: '#E67E22',
      examples: [
        { en: 'He answered the question politely.', zh: '他有禮貌地回答了問題。（放受詞後）' },
        { en: 'She carefully checked every detail.', zh: '她仔細檢查了每個細節。（也可放動詞前）' }
      ],
      note: '切記不要把副詞硬插在「動詞和受詞中間」（不說 answered politely the question）。'
    },
    {
      title: '感官連綴動詞後面配形容詞，不配副詞',
      color: '#16A085',
      examples: [
        { en: 'This soup tastes delicious.', zh: '這碗湯喝起來很美味。（不說 deliciously）' },
        { en: 'You look tired today.', zh: '你今天看起來很累。' }
      ],
      note: 'look、sound、smell、taste、feel 後面接的是「形容詞」，因為它們描述主詞的狀態。'
    }
  ],
  mistake: {
    wrong: 'He plays basketball very good and runs fastly.',
    right: 'He plays basketball very well and runs fast.',
    why: '修飾動詞 plays 要用副詞 well（不用 good）；fast 的副詞就是 fast，英文裡沒有 fastly 這個字。'
  },
  remember: '多數副詞加 -ly；good 變 well；fast / hard / late / early 不變形，副詞別卡在動詞和受詞中間！'
};

window.MINDMAP_DATA['A2-26'] = {
  title: '反身代名詞：myself / yourself / themselves',
  center: 'Reflexive Pronouns\n-self / -selves',
  core: '當句子的「主詞」和「受詞」是同一個人（自己對自己做某事），或想強調「親自／獨自」時，就用反身代名詞。',
  branches: [
    {
      title: '單數 -self vs. 複數 -selves 全表',
      color: '#D9534F',
      examples: [
        { en: 'I → myself / you → yourself / he → himself / she → herself / it → itself', zh: '單數全部以 -self 結尾' },
        { en: 'we → ourselves / you (你們) → yourselves / they → themselves', zh: '複數全部以 -selves 結尾' }
      ],
      note: '特別注意拼字：himself（不是 hisself）、themselves（不是 theirselves）。'
    },
    {
      title: '主詞與受詞是同一人',
      color: '#2980B9',
      examples: [
        { en: 'Be careful! You might cut yourself.', zh: '小心！你可能會割傷自己。' },
        { en: 'He taught himself how to play the guitar.', zh: '他自學彈吉他。' }
      ],
      note: '對別人用 me / him / them；對自己一定要改用 myself / himself / themselves。'
    },
    {
      title: 'by + 反身代名詞 ＝ 獨自一人／靠自己',
      color: '#27AE60',
      examples: [
        { en: 'She lives by herself in Taipei.', zh: '她一個人在台北獨居。' },
        { en: 'I fixed the chair by myself.', zh: '我自己一個人把椅子修好了。' }
      ],
      note: 'by myself ＝ alone / without help，是生活口說必背搭配。'
    },
    {
      title: '強調「親自」（放句尾或主詞後）',
      color: '#8E44AD',
      examples: [
        { en: 'I baked this cake myself!', zh: '這個蛋糕是我親手烤的！' },
        { en: 'The manager herself called to apologize.', zh: '經理親自打電話來道歉。' }
      ],
      note: '這時拿掉反身代名詞句子依然完整，加上去是為了強調「本人親自」。'
    },
    {
      title: '超常用社交慣用語',
      color: '#E67E22',
      examples: [
        { en: 'Help yourself to some fruit!', zh: '水果請自己拿，別客氣！' },
        { en: 'Make yourself at home. / Enjoy yourself!', zh: '請當作自己家。／玩得開心點！' }
      ],
      note: 'take care of yourself（好好照顧自己）、behave yourself（乖一點）也超實用。'
    },
    {
      title: '區分「彼此」each other vs. 「自己」themselves',
      color: '#16A085',
      examples: [
        { en: 'They looked at themselves in the mirror.', zh: '他們看著鏡子裡的自己。' },
        { en: 'They looked at each other and smiled.', zh: '他們互看彼此並笑了。' }
      ],
      note: '互相對對方做某事要用 each other，不要用 themselves！'
    }
  ],
  mistake: {
    wrong: 'They enjoyed theirselves at the party and talked to themselves all night.',
    right: 'They enjoyed themselves at the party and talked to each other all night.',
    why: '沒有 theirselves 這個字，正確拼法是 themselves；此外「互相聊天」是 talk to each other，talk to themselves 會變成「各自自言自語」。'
  },
  remember: '單數 -self、複數 -selves；by oneself ＝ 獨自／靠自己；互相做某事用 each other。'
};

window.MINDMAP_DATA['A2-27'] = {
  title: '移動介系詞：into、out of、through、across',
  center: 'Prepositions of\nMovement',
  core: '移動介系詞描述「從哪裡往哪裡移動的路線與方向」，搭配畫面感來記最不容易搞混！',
  branches: [
    {
      title: 'into（進入內部）vs. out of（離開內部）',
      color: '#D9534F',
      examples: [
        { en: 'She walked into the café and ordered a latte.', zh: '她走進咖啡廳點了一杯拿鐵。' },
        { en: 'He took his phone out of his pocket.', zh: '他從口袋裡拿出手機。' }
      ],
      note: 'in 表靜態位置「在裡面」；into 表動態動作「從外面進到裡面」。'
    },
    {
      title: 'across（橫越平面）vs. through（穿過立體空間）',
      color: '#2980B9',
      examples: [
        { en: 'Look both ways before walking across the street.', zh: '過馬路前要先看左右兩邊。（平面）' },
        { en: 'The train went through a long tunnel.', zh: '火車穿過一條長長的隧道。（立體包圍）' }
      ],
      note: '馬路、橋、河面用 across；隧道、森林、人群、窗戶等「四周被包住」用 through。'
    },
    {
      title: 'along（沿著…）vs. past（經過…）',
      color: '#27AE60',
      examples: [
        { en: 'We took a walk along the riverside.', zh: '我們沿著河岸散步。' },
        { en: 'Walk past the bank and turn left.', zh: '走過銀行之後左轉。' }
      ],
      note: 'along 是順著一條線（路、河、海岸）走；past 是從某建築旁路過不停留。'
    },
    {
      title: 'up（往上）vs. down（往下）',
      color: '#8E44AD',
      examples: [
        { en: 'Let\'s walk up the stairs for some exercise.', zh: '我們走樓梯上去運動一下吧。' },
        { en: 'He ran down the hill toward the beach.', zh: '他跑下山坡往海灘去。' }
      ],
      note: '在城市指路時，go down the street 也常表示「沿著這條街往前走」。'
    },
    {
      title: 'over（越過上方）vs. under（穿過下方）',
      color: '#E67E22',
      examples: [
        { en: 'The cat jumped over the fence.', zh: '貓跳過了圍牆。' },
        { en: 'The boat sailed under the bridge.', zh: '船從橋下航行過去。' }
      ],
      note: 'over 是從上方跨過去；under 是從正下方穿過去。'
    },
    {
      title: 'toward / towards（朝向…）與 around（繞過…）',
      color: '#16A085',
      examples: [
        { en: 'She smiled and walked toward me.', zh: '她微笑著朝我走過來。' },
        { en: 'We drove around the lake to enjoy the view.', zh: '我們開車繞湖欣賞風景。' }
      ],
      note: 'toward（美式）與 towards（英式）意思相同，只表方向，不一定有抵達。'
    }
  ],
  mistake: {
    wrong: 'The bus went across the tunnel and I walked through the street.',
    right: 'The bus went through the tunnel and I walked across the street.',
    why: '隧道是四周包圍的立體空間，要用 through；馬路是平面，橫越馬路要用 across。'
  },
  remember: '平面橫越用 across，立體穿越用 through；進門 into、出來 out of，路過建築用 past。'
};


window.MINDMAP_DATA['A2-29'] = {
  title: 'make 還是 do？超常用搭配總整理',
  center: 'make vs.\ndo',
  core: '中文都翻成「做」，但英文分得很清楚：創造出新東西、決定、飲食或聲響用 make；例行工作、家事與任務用 do。',
  branches: [
    {
      title: 'make：飲食與動手製作',
      color: '#D9534F',
      examples: [
        { en: 'I usually make coffee before checking emails.', zh: '我通常會在看信前先泡咖啡。' },
        { en: 'My dad made dinner for the whole family.', zh: '我爸幫全家人做了晚餐。' }
      ],
      note: 'make breakfast / lunch / dinner / tea / a sandwich / a cake（從無到有做出食物）。'
    },
    {
      title: 'make：決定、計畫與預約',
      color: '#2980B9',
      examples: [
        { en: 'Have you made a decision yet?', zh: '你做決定了嗎？' },
        { en: 'I need to make an appointment with the dentist.', zh: '我需要跟牙醫預約。' }
      ],
      note: 'make a decision、make a plan、make a reservation（訂位）、make a choice、make a promise。'
    },
    {
      title: 'make：犯錯、金錢、進步與噪音',
      color: '#27AE60',
      examples: [
        { en: "Don't be afraid to make mistakes.", zh: '別害怕犯錯。' },
        { en: 'She has made great progress in English.', zh: '她的英文有了很大的進步。' }
      ],
      note: 'make a mistake、make money、make friends、make a noise、make a phone call、make a bed（鋪床）。'
    },
    {
      title: 'do：日常家事與雜務',
      color: '#8E44AD',
      examples: [
        { en: 'I do the laundry every Sunday morning.', zh: '我每個星期天早上洗衣服。' },
        { en: "It's your turn to do the dishes tonight.", zh: '今晚輪到你洗碗了。' }
      ],
      note: 'do the housework、do the dishes、do the laundry、do the shopping、do the cleaning。'
    },
    {
      title: 'do：工作、功課與運動',
      color: '#E67E22',
      examples: [
        { en: 'He always does his homework after dinner.', zh: '他總是晚餐後寫功課。' },
        { en: 'I try to do some exercise three times a week.', zh: '我盡量每週運動三次。' }
      ],
      note: 'do homework、do business、do a job、do research、do exercise / yoga。'
    },
    {
      title: 'do：抽象表現與幫忙',
      color: '#16A085',
      examples: [
        { en: 'Could you do me a favor?', zh: '你可以幫我一個忙嗎？' },
        { en: 'Just do your best — that is all that matters.', zh: '盡力就好——這才是最重要的。' }
      ],
      note: 'do someone a favor、do your best、do well / badly、do nothing / something / everything。'
    }
  ],
  mistake: {
    wrong: 'I need to do a decision and make my homework first.',
    right: 'I need to make a decision and do my homework first.',
    why: '決定是「產生一個決定」用 make a decision；寫功課是「完成任務」用 do homework，兩者常被台灣學生反過來用。'
  },
  remember: '產出飲食、決定、犯錯、賺錢用 make；家事、功課、工作、盡力用 do！'
};

window.MINDMAP_DATA['A2-30'] = {
  title: 'get 的六大核心意思',
  center: '6 Core Uses\nof get',
  core: 'get 是英文口說最強的萬用動詞！只要看後面搭配什麼詞性（名詞、形容詞、地點），就能立刻判斷它的意思。',
  branches: [
    {
      title: '1. get + 名詞 ＝ 收到／得到／買到',
      color: '#D9534F',
      examples: [
        { en: 'Did you get my text message?', zh: '你有收到我的簡訊嗎？（＝ receive）' },
        { en: 'I got this jacket on sale yesterday.', zh: '我昨天特價時買到這件外套。（＝ buy）' }
      ],
      note: 'get a gift（收到禮物）、get a job（找到工作）、get a ticket（買票）。'
    },
    {
      title: '2. get + 形容詞 ＝ 變得…（狀態改變）',
      color: '#2980B9',
      examples: [
        { en: "It's getting dark — let's head home.", zh: '天漸漸暗了——我們回家吧。（＝ become）' },
        { en: "I'm getting hungry. Want to grab some food?", zh: '我開始餓了，要去吃點東西嗎？' }
      ],
      note: 'get tired（變累）、get angry（生氣）、get cold（變冷）、get better（變好）、get married（結婚）。'
    },
    {
      title: '3. get to + 地點 ＝ 到達某地',
      color: '#27AE60',
      examples: [
        { en: 'What time did you get to the airport?', zh: '你幾點到機場的？（＝ arrive at）' },
        { en: 'I usually get home around seven.', zh: '我通常七點左右到家。（home 前不加 to）' }
      ],
      note: 'get to Taipei / get to work；遇到 home / here / there 直接接，不加 to。'
    },
    {
      title: '4. get + 交通工具 ＝ 搭乘（＝ take）',
      color: '#8E44AD',
      examples: [
        { en: 'Let\'s get a taxi — it\'s pouring outside.', zh: '我們搭計程車吧——外面下大雨。' },
        { en: 'I got the 8:30 train to Taichung.', zh: '我搭了八點半往台中的火車。' }
      ],
      note: '口語常說 get the bus / get the MRT / get a cab。'
    },
    {
      title: '5. get ＝ 理解、聽懂（＝ understand）',
      color: '#E67E22',
      examples: [
        { en: "Oh, I get it now! Thanks for explaining.", zh: '喔，我現在懂了！謝謝你的解釋。' },
        { en: "Sorry, I didn't get that. Could you repeat it?", zh: '抱歉我沒聽懂，你可以再說一次嗎？' }
      ],
      note: 'Got it!（知道了／收到！）是職場與日常最道地的簡短回應。'
    },
    {
      title: '6. get ＝ 去拿來／幫人拿（＝ fetch）',
      color: '#16A085',
      examples: [
        { en: 'Wait here, I\'ll go get my umbrella.', zh: '在這裡等一下，我去拿我的雨傘。' },
        { en: 'Can I get you a cup of water?', zh: '要我幫你拿杯水嗎？' }
      ],
      note: 'get someone something（幫某人拿／買某物）非常親切自然。'
    }
  ],
  mistake: {
    wrong: 'I will call you when I get to home.',
    right: 'I will call you when I get home.',
    why: 'home 在這裡是地方副詞，前面不加介系詞 to（同理：get here / get there 都不加 to）。'
  },
  remember: 'get 接名詞＝得到買到；接形容詞＝變得；get to＝到達；Got it!＝懂了！'
};

window.MINDMAP_DATA['A2-31'] = {
  title: 'take 與 bring、come 與 go 的方向感',
  center: 'take / bring\ncome / go',
  core: '這兩組動詞的關鍵全在「相對於說話者或聽話者的方向」：朝向這裡來用 bring / come，離開這裡去用 take / go。',
  branches: [
    {
      title: 'bring：帶過來（朝向「這裡」或聽話者）',
      color: '#D9534F',
      examples: [
        { en: 'Can you bring me a glass of water?', zh: '你可以幫我帶一杯水過來嗎？' },
        { en: "Don't forget to bring your passport when you come here.", zh: '你來這裡時別忘了帶護照。' }
      ],
      note: '東西移動的終點是「說話者這裡」或「對方的所在地」，就用 bring。'
    },
    {
      title: 'take：帶過去／帶走（離開「這裡」）',
      color: '#2980B9',
      examples: [
        { en: 'Take an umbrella with you — it looks like rain.', zh: '出門帶把傘吧——看起來要下雨了。' },
        { en: 'Please take these documents to the second floor.', zh: '請把這些文件拿去二樓。' }
      ],
      note: '東西從說話者身邊「帶離、帶去別處」，就用 take。'
    },
    {
      title: 'come：朝向說話者或聽話者移動',
      color: '#27AE60',
      examples: [
        { en: 'Are you coming to my party this Saturday?', zh: '這週六你會來參加我的派對嗎？' },
        { en: "Wait a second, I'm coming!", zh: '等一下，我這就過去！（朝聽話者方向也用 come！）' }
      ],
      note: '中文常說「我過去找你」，但英文站在對方角度，走向聽話者一定要說 I\'m coming to see you！'
    },
    {
      title: 'go：從這裡前往另一個地方',
      color: '#8E44AD',
      examples: [
        { en: "I'm going to the supermarket. Need anything?", zh: '我要去超市，需要買什麼嗎？' },
        { en: 'We went to Kenting last summer.', zh: '我們去年夏天去了墾丁。' }
      ],
      note: '目的地既不是說話者現在的位置，也不是聽話者的位置，就用 go。'
    },
    {
      title: '去別人家作客：bring（不是 take）',
      color: '#E67E22',
      examples: [
        { en: 'Should I bring some wine to your dinner party?', zh: '我去你家聚餐要帶點酒嗎？' },
        { en: "Sure, bring a friend if you'd like!", zh: '當然，想帶朋友一起來也可以！' }
      ],
      note: '因為聽話者（主人）就在派對現場，所以「帶東西去對方那裡」用 bring。'
    },
    {
      title: '外帶與帶回去：take out / take home',
      color: '#16A085',
      examples: [
        { en: 'Is this for here or to go / take away?', zh: '請問內用還是外帶？' },
        { en: 'Can I take the leftovers home?', zh: '我可以打包剩菜帶回家嗎？' }
      ],
      note: '從店裡「帶離開」自然搭配 take（take away / take home）。'
    }
  ],
  mistake: {
    wrong: 'Wait for me! I am going to your house right now.',
    right: 'Wait for me! I am coming to your house right now.',
    why: '跟對方講電話時，往「對方所在的位置」移動，英文必須用 come（coming），而不是照中文直譯成 going。'
  },
  remember: '朝「我這裡」或「你那裡」用 come / bring；去「第三地」或離開這裡用 go / take！'
};

window.MINDMAP_DATA['A2-32'] = {
  title: '情緒與感受形容詞（-ed vs. -ing）',
  center: 'Feelings:\n-ed vs. -ing',
  core: '英文情緒形容詞成對出現：-ed 描述「人的內心感受」，-ing 描述「人事物帶給別人的感覺」。',
  branches: [
    {
      title: '-ed ＝ 人感到…（被引發的情緒）',
      color: '#D9534F',
      examples: [
        { en: "I'm really excited about our trip to Japan!", zh: '我對我們的日本之旅感到超興奮！' },
        { en: 'She felt disappointed when the concert was canceled.', zh: '演唱會取消時她覺得很失望。' }
      ],
      note: '主詞通常是人（或動物）：I am interested / tired / surprised / worried / confused。'
    },
    {
      title: '-ing ＝ 令人…（事物的特質）',
      color: '#2980B9',
      examples: [
        { en: 'That documentary was really interesting.', zh: '那部紀錄片真的很有趣。' },
        { en: 'Working ten hours straight is exhausting.', zh: '連續工作十小時讓人筋疲力盡。' }
      ],
      note: '修飾事件、電影、工作、消息等：an exciting game、a confusing rule、surprising news。'
    },
    {
      title: '人也可以用 -ing（表示「這個人很令人…」）',
      color: '#27AE60',
      examples: [
        { en: 'My history teacher is so interesting!', zh: '我的歷史老師超有趣的！（他讓學生覺得有趣）' },
        { en: "He's annoying because he never stops talking.", zh: '他很煩人，因為他一直講個不停。' }
      ],
      note: '所以別說錯！I am boring ＝「我是個無趣的人」；I am bored ＝「我覺得好無聊」。'
    },
    {
      title: '高頻正面情緒配對',
      color: '#8E44AD',
      examples: [
        { en: 'excited / exciting · amazed / amazing · relaxed / relaxing', zh: '興奮的、驚豔的、放鬆的' },
        { en: 'satisfied / satisfying · interested / interesting', zh: '滿意的、感興趣的' }
      ],
      note: 'A relaxing weekend（令人放鬆的週末）會讓 I feel relaxed（我感到很放鬆）。'
    },
    {
      title: '高頻負面情緒配對',
      color: '#E67E22',
      examples: [
        { en: 'tired / tiring · bored / boring · confused / confusing', zh: '累的、無聊的、困惑的' },
        { en: 'embarrassed / embarrassing · frustrated / frustrating', zh: '尷尬的、挫折的' }
      ],
      note: 'An embarrassing moment（令人尷尬的一刻）會讓 I felt embarrassed（我感到很尷尬）。'
    },
    {
      title: '常搭配的固定介系詞',
      color: '#16A085',
      examples: [
        { en: "I'm interested in photography and excited about the show.", zh: '我對攝影有興趣，也很期待這場展覽。' },
        { en: "She's worried about the exam and tired of studying.", zh: '她很擔心考試，也念書念膩了。' }
      ],
      note: 'interested in、excited about、worried about、surprised at / by、tired of、bored with。'
    }
  ],
  mistake: {
    wrong: 'I am very exciting to see you tomorrow!',
    right: 'I am very excited to see you tomorrow!',
    why: '表達「我感到很興奮」要使用過去分詞 excited；exciting 只能用來形容「令人興奮的（事或人）」。'
  },
  remember: '「我感到…」用 -ed（excited / bored / tired）；「它令人…」用 -ing（exciting / boring / tiring）。'
};

window.MINDMAP_DATA['A2-33'] = {
  title: '機場、搭機與出入境英文',
  center: 'Airport &\nFlying',
  core: '從報到托運行李、安檢登機到抵達通關，掌握這六組核心單字與實用句，自由行完全不緊張！',
  branches: [
    {
      title: '報到與托運行李（Check-in）',
      color: '#D9534F',
      examples: [
        { en: "I'd like to check in for flight BR198 to Tokyo.", zh: '我要辦理飛往東京 BR198 班機的報到。' },
        { en: 'Could I have a window seat / an aisle seat, please?', zh: '請問可以給我靠窗位／走道位嗎？' }
      ],
      note: 'boarding pass（登機證）、checked baggage（托運行李）、carry-on（手提行李）。'
    },
    {
      title: '安全檢查（Security Check）',
      color: '#2980B9',
      examples: [
        { en: 'Please take out your laptop and liquids.', zh: '請把筆電和液體拿出來。' },
        { en: 'Put your bag and keys in the tray.', zh: '請把包包和鑰匙放進托盤裡。' }
      ],
      note: 'metal detector（金屬探測門）、power bank（行動電源，必須手提不能托運）。'
    },
    {
      title: '登機門與航班狀態（Boarding）',
      color: '#27AE60',
      examples: [
        { en: 'Our flight is boarding at Gate B5.', zh: '我們的班機正在 B5 登機門登機。' },
        { en: 'The flight has been delayed by an hour.', zh: '這班飛機延誤了一個小時。' }
      ],
      note: 'on time（準點）、delayed（延誤）、canceled（取消）、final call（最後登機廣播）。'
    },
    {
      title: '機艙內常用對話（In-flight）',
      color: '#8E44AD',
      examples: [
        { en: 'Please fasten your seatbelt during takeoff and landing.', zh: '起飛與降落時請繫好安全帶。' },
        { en: 'Could I have a blanket and some hot tea, please?', zh: '請問可以給我一條毛毯和熱茶嗎？' }
      ],
      note: 'flight attendant（空服員）、overhead bin（上方置物櫃）、turbulence（亂流）。'
    },
    {
      title: '入境海關問答（Immigration & Customs）',
      color: '#E67E22',
      examples: [
        { en: 'What is the purpose of your visit? — Sightseeing / Business.', zh: '你此行的目的是什麼？——觀光／商務。' },
        { en: 'How long will you be staying? — For five days.', zh: '你預計停留多久？——五天。' }
      ],
      note: 'passport control（證照查驗）、return ticket（回程機票）、customs（海關申報）。'
    },
    {
      title: '領取行李與轉機（Baggage Claim & Transfer）',
      color: '#16A085',
      examples: [
        { en: 'Which belt is for the flight from Taipei?', zh: '請問台北來的班機在幾號行李轉盤？' },
        { en: 'Excuse me, where do I go for connecting flights?', zh: '不好意思，請問轉機要往哪裡走？' }
      ],
      note: 'baggage claim（行李提領處）、lost baggage（行李遺失）、layover（轉機停留）。'
    }
  ],
  mistake: {
    wrong: 'Where is my boarding card? I want to sit near the road.',
    right: 'Where is my boarding pass? I want an aisle seat.',
    why: '登機證固定說 boarding pass；飛機上的「走道座位」叫 aisle seat（aisle 唸 /aɪl/，s 不發音），不是 road。'
  },
  remember: '報到 check in、登機證 boarding pass、靠窗 window / 走道 aisle、延誤 delayed、海關 customs。'
};

window.MINDMAP_DATA['A2-34'] = {
  title: '飯店訂房、入住與退房',
  center: 'Hotel &\nAccommodation',
  core: '出國住飯店必備的六大情境：從挑房型訂房、櫃檯辦理入住、反映房間問題到退房寄放行李一次搞定。',
  branches: [
    {
      title: '預訂房間與房型（Booking & Room Types）',
      color: '#D9534F',
      examples: [
        { en: "I'd like to book a double room for three nights.", zh: '我想預訂一間雙人房住三晚。' },
        { en: 'Is breakfast included in the room rate?', zh: '房價有包含早餐嗎？' }
      ],
      note: 'single room（單人房）、double room（一大床雙人房）、twin room（兩小床雙人房）。'
    },
    {
      title: '辦理入住（Checking In）',
      color: '#2980B9',
      examples: [
        { en: 'Hi, I have a reservation under the name Chen.', zh: '你好，我有訂房，登記姓名是陳。' },
        { en: 'Here is my passport and credit card for the deposit.', zh: '這是我的護照和刷押金用的信用卡。' }
      ],
      note: 'front desk / reception（櫃檯）、key card（房卡）、deposit（押金）。'
    },
    {
      title: '詢問飯店設施與服務（Facilities）',
      color: '#27AE60',
      examples: [
        { en: 'What is the Wi-Fi password, and what time is breakfast?', zh: '請問 Wi-Fi 密碼是什麼？早餐幾點開始？' },
        { en: 'Does the hotel have a gym or coin laundry?', zh: '請問飯店有健身房或投幣洗衣機嗎？' }
      ],
      note: 'elevator / lift（電梯）、room service（客房服務）、free Wi-Fi（免費無線網路）。'
    },
    {
      title: '客房需求與反映問題（Requests & Problems）',
      color: '#8E44AD',
      examples: [
        { en: 'Could we have two extra towels, please?', zh: '請問可以多給我們兩條毛巾嗎？' },
        { en: "The air conditioner in room 502 isn't working.", zh: '502 號房的冷氣壞掉了。' }
      ],
      note: 'housekeeping（房務部）、no hot water（沒有熱水）、too noisy（太吵了）。'
    },
    {
      title: '辦理退房與延遲退房（Checking Out）',
      color: '#E67E22',
      examples: [
        { en: "I'd like to check out, please. Here is my key card.", zh: '我要辦理退房，這是我的房卡。' },
        { en: 'Is it possible to have a late check-out?', zh: '請問可以申請延遲退房嗎？' }
      ],
      note: 'check-in time（入住時間）、check-out time（退房時間）、receipt（收據）。'
    },
    {
      title: '寄放行李與叫車（Luggage & Taxi）',
      color: '#16A085',
      examples: [
        { en: 'Can I leave my luggage here until 5 p.m.?', zh: '我可以先把行李寄放在這裡到下午五點嗎？' },
        { en: 'Could you call a taxi to the airport for me?', zh: '可以幫我叫一台去機場的計程車嗎？' }
      ],
      note: 'luggage storage（行李寄放處）、shuttle bus（接駁車）。'
    }
  ],
  mistake: {
    wrong: 'I want to live in this hotel for two nights.',
    right: 'I want to stay at this hotel for two nights.',
    why: 'live 指的是「長期居住（如住家）」；旅遊短期住飯店、民宿一律用 stay（stay at a hotel）。'
  },
  remember: '住飯店用 stay 不用 live；一大床 double、兩小床 twin；訂房大名用 under the name...。'
};

window.MINDMAP_DATA['A2-35'] = {
  title: '看醫生、藥局與常見症狀',
  center: 'At the Doctor\n& Pharmacy',
  core: '身體不舒服時，學會用 have a ... 描述症狀、聽懂醫師指示，以及在藥局買成藥與確認服藥方式。',
  branches: [
    {
      title: '常見疼痛：have a + 部位-ache',
      color: '#D9534F',
      examples: [
        { en: 'I have a terrible headache and a stomachache.', zh: '我頭痛得要命，而且胃痛。' },
        { en: 'My lower back hurts when I sit for too long.', zh: '我坐太久下背就會痛。' }
      ],
      note: 'headache（頭痛）、toothache（牙痛）、backache（背痛）、sore throat（喉嚨痛）。'
    },
    {
      title: '感冒與過敏症狀（Cold & Flu）',
      color: '#2980B9',
      examples: [
        { en: 'I have a fever, a cough, and a runny nose.', zh: '我發燒、咳嗽，還流鼻水。' },
        { en: 'I feel dizzy and really tired today.', zh: '我今天覺得頭暈又非常累。' }
      ],
      note: 'stuffy nose（鼻塞）、sneeze（打噴嚏）、allergy（過敏）、catch a cold（感冒）。'
    },
    {
      title: '掛號與看診對話（At the Clinic）',
      color: '#27AE60',
      examples: [
        { en: 'How long have you had these symptoms?', zh: '這些症狀持續多久了？' },
        { en: 'It started two days ago, and it gets worse at night.', zh: '兩天前開始的，到了晚上會更嚴重。' }
      ],
      note: 'appointment（預約掛號）、symptom（症狀）、take your temperature（量體溫）。'
    },
    {
      title: '藥局買藥與處方箋（At the Pharmacy）',
      color: '#8E44AD',
      examples: [
        { en: 'Do you have anything for a sore throat?', zh: '請問你們有治喉嚨痛的藥嗎？' },
        { en: 'I need to pick up a prescription from my doctor.', zh: '我要領醫師開的處方藥。' }
      ],
      note: 'painkiller（止痛藥）、cough syrup（咳嗽糖漿）、Band-Aid（OK 繃）、over-the-counter（成藥）。'
    },
    {
      title: '服藥方式與醫囑（Instructions）',
      color: '#E67E22',
      examples: [
        { en: 'Take two pills three times a day after meals.', zh: '每天三次、飯後吃兩顆藥。' },
        { en: 'This medicine might make you drowsy.', zh: '這個藥可能會讓你嗜睡。' }
      ],
      note: '英文「吃藥」固定說 take medicine（絕不說 eat medicine！）。'
    },
    {
      title: '緊急求助與過敏提醒（Emergencies）',
      color: '#16A085',
      examples: [
        { en: "I'm allergic to penicillin / seafood.", zh: '我對盤尼西林／海鮮過敏。' },
        { en: 'Please call an ambulance! He fell and hurt his leg.', zh: '請叫救護車！他跌倒傷到腿了。' }
      ],
      note: 'emergency room / ER（急診室）、first aid（急救）、get well soon（祝早日康復）。'
    }
  ],
  mistake: {
    wrong: 'Remember to eat your medicine after dinner.',
    right: 'Remember to take your medicine after dinner.',
    why: '中文說「吃藥」，但英文固定搭配是 take medicine（服用藥物），說 eat medicine 非常不自然。'
  },
  remember: '吃藥用 take medicine；症狀用 have a fever / cough / sore throat；對…過敏用 allergic to。'
};

window.MINDMAP_DATA['A2-36'] = {
  title: '手機、網路與日常科技',
  center: 'Technology &\nInternet',
  core: '現代人離不開手機、Wi-Fi 與電腦，把充電、當機、下載、帳號密碼等日常科技英文學起來最實用！',
  branches: [
    {
      title: '手機與電量（Phone & Battery）',
      color: '#D9534F',
      examples: [
        { en: 'My phone battery is almost dead — can I borrow a charger?', zh: '我手機快沒電了——可以借個充電器嗎？' },
        { en: 'I forgot to put my phone on silent during the meeting.', zh: '我開會時忘了把手機調靜音。' }
      ],
      note: 'charge your phone（幫手機充電）、low battery（電量低）、screen（螢幕）、power bank（行動電源）。'
    },
    {
      title: '網路與連線問題（Internet & Wi-Fi）',
      color: '#2980B9',
      examples: [
        { en: "The Wi-Fi is really slow today — I can't load the page.", zh: '今天 Wi-Fi 超慢——網頁都跑不出來。' },
        { en: 'I have no signal in the basement.', zh: '我在地下室完全沒有訊號。' }
      ],
      note: 'connect to Wi-Fi（連上 Wi-Fi）、offline（離線）、online（線上）、hotspot（熱點）。'
    },
    {
      title: '帳號、密碼與資安（Accounts & Security）',
      color: '#27AE60',
      examples: [
        { en: 'I forgot my password and need to reset it.', zh: '我忘記密碼了，需要重設。' },
        { en: 'Log in with your email, and log out on public computers.', zh: '用你的信箱登入，在公用電腦記得登出。' }
      ],
      note: 'sign up（註冊）、log in / sign in（登入）、username（使用者名稱）、scam（詐騙）。'
    },
    {
      title: '檔案與 App 操作（Files & Apps）',
      color: '#8E44AD',
      examples: [
        { en: 'You can download the app for free from the store.', zh: '你可以從商店免費下載這個 App。' },
        { en: 'Please upload the photos and share the link with me.', zh: '請上傳照片並把連結分享給我。' }
      ],
      note: 'install（安裝）、update（更新）、delete（刪除）、back up（備份）、screenshot（截圖）。'
    },
    {
      title: '電腦當機與排除故障（Troubleshooting）',
      color: '#E67E22',
      examples: [
        { en: 'My laptop froze, so I had to restart it.', zh: '我的筆電當機畫面卡住了，只好重新開機。' },
        { en: 'Try turning it off and on again.', zh: '試試看關掉再重開。' }
      ],
      note: 'crash（程式閃退／當機）、freeze（畫面卡死）、glitch / bug（系統小毛病）。'
    },
    {
      title: '社群與訊息常用動詞（Social Media）',
      color: '#16A085',
      examples: [
        { en: 'She posted a photo and got hundreds of likes.', zh: '她發了一張照片，獲得好幾百個讚。' },
        { en: "I'll text you the address later.", zh: '我等一下傳簡訊／訊息把地址發給你。' }
      ],
      note: 'follow（追蹤）、subscribe（訂閱）、comment（留言）、mute（靜音）、scroll（滑手機）。'
    }
  ],
  mistake: {
    wrong: 'My phone has no electricity, so I need to open the Wi-Fi later.',
    right: 'My phone is out of battery, so I need to turn on Wi-Fi later.',
    why: '手機沒電說 out of battery / dead（不說 no electricity）；開啟功能或電器要用 turn on（不說 open）。'
  },
  remember: '沒電 out of battery、開關用 turn on / off、登入 log in、當機 crash / freeze、重開 restart。'
};

window.MINDMAP_DATA['A2-37'] = {
  title: '學校生活、科目與考試',
  center: 'School &\nExams',
  core: '聊求學經驗、校園生活、修課與準備考試時，這六組搭配詞能讓你說出最道地的校園英文。',
  branches: [
    {
      title: '學校階段與人物（School & People）',
      color: '#D9534F',
      examples: [
        { en: 'She is in her final year of high school.', zh: '她現在高三（高中最後一年）。' },
        { en: 'My homeroom teacher is strict but very helpful.', zh: '我的班導師很嚴格，但非常樂於助人。' }
      ],
      note: 'elementary school（國小）、junior high（國中）、senior high（高中）、college / university（大學）。'
    },
    {
      title: '常見學科（School Subjects）',
      color: '#2980B9',
      examples: [
        { en: 'My favorite subjects are math and biology.', zh: '我最喜歡的科目是數學和生物。' },
        { en: 'We have PE and art on Thursday afternoons.', zh: '我們星期四下午有體育課和美術課。' }
      ],
      note: 'history（歷史）、geography（地理）、physics（物理）、chemistry（化學）、PE（體育）。'
    },
    {
      title: '上課與日常學習（Classes & Study）',
      color: '#27AE60',
      examples: [
        { en: 'Remember to take notes during the lecture.', zh: '上課時記得要做筆記。' },
        { en: 'I have to hand in my essay by Friday.', zh: '我星期五以前必須繳交作文。' }
      ],
      note: 'attend class（去上課）、skip class（翹課）、hand in（繳交）、group project（分組報告）。'
    },
    {
      title: '考試與成績（Exams & Grades）',
      color: '#8E44AD',
      examples: [
        { en: 'I have to take a math exam next Monday.', zh: '我下週一要考數學。' },
        { en: 'Good news — I passed the test with a high score!', zh: '好消息——我高分通過考試了！' }
      ],
      note: 'take an exam（參加考試）、pass（及格／通過）、fail（不及格／被當）、get good grades（拿好成績）。'
    },
    {
      title: '複習與準備考試（Preparing for Tests）',
      color: '#E67E22',
      examples: [
        { en: "I'm reviewing my notes for the midterm exam.", zh: '我正在複習期中考的筆記。' },
        { en: "Don't stay up all night cramming for the test.", zh: '別熬夜臨時抱佛腳準備考試。' }
      ],
      note: 'review（複習）、quiz（小考）、midterm（期中考）、final exam（期末考）、cram school（補習班）。'
    },
    {
      title: '畢業與主修（Graduation & Majors）',
      color: '#16A085',
      examples: [
        { en: 'He graduated from college last June.', zh: '他去年六月從大學畢業。' },
        { en: 'She is majoring in computer science.', zh: '她的主修是資訊工程。' }
      ],
      note: 'graduate from + 學校（從某校畢業）、major in + 科系（主修…）、scholarship（獎學金）。'
    }
  ],
  mistake: {
    wrong: 'I will join an English exam tomorrow, and I hope I can win it.',
    right: 'I will take an English exam tomorrow, and I hope I can pass it.',
    why: '「參加考試」固定用 take an exam（不用 join）；「考過」用 pass（不用 win，win 是贏比賽）。'
  },
  remember: '考試用 take、通過用 pass、不及格 fail、交作業 hand in、做筆記 take notes、從某校畢業 graduate from。'
};

window.MINDMAP_DATA['A2-38'] = {
  title: '金錢、銀行與線上付款',
  center: 'Money &\nBanking',
  core: '生活理財、逛街結帳、銀行提款到手機行動支付，掌握這六組高頻金錢動詞與名詞就夠用！',
  branches: [
    {
      title: '付款方式（Ways to Pay）',
      color: '#D9534F',
      examples: [
        { en: 'Can I pay by credit card or Apple Pay?', zh: '請問可以刷信用卡或用 Apple Pay 嗎？' },
        { en: 'Sorry, this food stall only accepts cash.', zh: '抱歉，這個攤位只收現金。' }
      ],
      note: 'pay in cash（付現）、pay by card（刷卡）、mobile payment（行動支付）、contactless（感應付款）。'
    },
    {
      title: '賺錢、存錢與花錢（Earn / Save / Spend）',
      color: '#2980B9',
      examples: [
        { en: "I'm saving up for a trip to Europe.", zh: '我正在存錢準備去歐洲旅行。' },
        { en: 'He spends too much money on coffee.', zh: '他在咖啡上花太多錢了。' }
      ],
      note: 'earn money（賺錢）、save money（存錢）、waste money（浪費錢）、afford（負擔得起）。'
    },
    {
      title: '銀行與提款機（Bank & ATM）',
      color: '#27AE60',
      examples: [
        { en: 'I need to withdraw some cash from the ATM.', zh: '我需要去提款機領一點現金。' },
        { en: 'I opened a new bank account yesterday.', zh: '我昨天開了一個新的銀行帳戶。' }
      ],
      note: 'deposit（存錢入帳戶）、withdraw（提款）、transfer money（轉帳）、exchange rate（匯率）。'
    },
    {
      title: '帳單、收據與找零（Bills & Receipts）',
      color: '#8E44AD',
      examples: [
        { en: 'Could I have the receipt, please?', zh: '請問可以給我收據／發票嗎？' },
        { en: 'Keep the change!', zh: '不用找了！' }
      ],
      note: 'bill（帳單）、receipt（收據／發票）、change（零錢／找零）、tax-free（免稅）。'
    },
    {
      title: '折扣、特價與退款（Discounts & Refunds）',
      color: '#E67E22',
      examples: [
        { en: 'These sneakers are 30% off this weekend.', zh: '這雙球鞋這週末打七折。' },
        { en: 'Can I get a refund if it does not fit?', zh: '如果尺寸不合可以退款嗎？' }
      ],
      note: '注意！英文 30% off 是「扣掉 30%＝台灣說的打七折」，不是打三折！'
    },
    {
      title: '借錢與還錢（Borrow / Lend / Owe）',
      color: '#16A085',
      examples: [
        { en: 'Can you lend me 500 dollars? I\'ll pay you back tomorrow.', zh: '可以借我五百塊嗎？我明天還你。' },
        { en: 'Let\'s split the bill.', zh: '我們平分帳單（AA 制）吧。' }
      ],
      note: 'borrow（借入）、lend（借出）、owe（欠錢）、pay back（還錢）、split the bill（均分）。'
    }
  ],
  mistake: {
    wrong: 'This shirt is 20% off — wow, that is so cheap (打二折)!',
    right: 'This shirt is 20% off — that means 80% of the price (打八折).',
    why: '英文 X% off 是指「減去 X%」，所以 20% off 是打八折，80% off 才是打二折，購物時千萬別算錯！'
  },
  remember: '付現 in cash、刷卡 by card、領錢 withdraw、還錢 pay back；X% off 是「減去 X%」！'
};

window.MINDMAP_DATA['A2-39'] = {
  title: '電影、音樂與串流娛樂',
  center: 'Entertainment\n& Media',
  core: '跟外國朋友聊天最容易破冰的主題就是追劇、看電影和聽音樂！學會用道地單字推薦你喜歡的作品。',
  branches: [
    {
      title: '電影類型（Movie Genres）',
      color: '#D9534F',
      examples: [
        { en: 'I love action movies and sci-fi, but not horror.', zh: '我愛動作片和科幻片，但不愛恐怖片。' },
        { en: 'We watched a funny romantic comedy last night.', zh: '我們昨晚看了一部好笑的愛情喜劇。' }
      ],
      note: 'comedy（喜劇）、thriller（驚悚片）、documentary（紀錄片）、animation（動畫片）。'
    },
    {
      title: '追劇與串流平台（Streaming & Series）',
      color: '#2980B9',
      examples: [
        { en: "I binge-watched the whole season over the weekend.", zh: '我週末一口氣把整季追完了。' },
        { en: 'I usually watch English shows with subtitles.', zh: '我看英文影集通常會開字幕。' }
      ],
      note: 'episode（一集）、season（一季）、subtitles（字幕）、trailer（預告片）、spoiler（劇透）。'
    },
    {
      title: '評論電影好不好看（Reviews）',
      color: '#27AE60',
      examples: [
        { en: 'The acting was amazing, and the ending surprised me.', zh: '演技超棒，而且結局讓我很驚訝。' },
        { en: 'The plot was a bit slow, so I fell asleep.', zh: '劇情有點慢，所以我睡著了。' }
      ],
      note: 'plot / story（劇情）、cast（卡司）、director（導演）、soundtrack（原聲帶）、worth watching（值得一看）。'
    },
    {
      title: '音樂類型與聆聽（Music）',
      color: '#8E44AD',
      examples: [
        { en: 'What kind of music are you into?', zh: '你平常喜歡聽哪種音樂？' },
        { en: 'This song is so catchy — I cannot get it out of my head!', zh: '這首歌超洗腦——我腦袋裡一直重複！' }
      ],
      note: 'pop（流行）、rock（搖滾）、jazz（爵士）、hip-hop（嘻哈）、playlist（播放清單）、lyrics（歌詞）。'
    },
    {
      title: '演唱會與現場表演（Live Shows）',
      color: '#E67E22',
      examples: [
        { en: 'Tickets for the concert sold out in five minutes!', zh: '演唱會門票五分鐘內就賣光了！' },
        { en: 'She is an incredible live performer.', zh: '她是位超棒的現場表演者。' }
      ],
      note: 'sold out（完售）、front row（第一排）、audience（觀眾）、stage（舞台）。'
    },
    {
      title: '聊聊最愛作品的萬用句',
      color: '#16A085',
      examples: [
        { en: "I'm a big fan of Korean dramas.", zh: '我是韓劇的大粉絲。' },
        { en: 'Have you seen anything good lately?', zh: '你最近有看什麼好看的嗎？' }
      ],
      note: "be into ...（迷上…）、be a big fan of ...（是…的忠實粉絲）是聊天超實用的破冰句。"
    }
  ],
  mistake: {
    wrong: 'I saw a new TV drama on Netflix yesterday.',
    right: 'I watched a new TV show / series on Netflix yesterday.',
    why: '看電視、影集、影片這種專心持續觀看的動作，固定用 watch（去電影院看電影則可說 see a movie 或 watch a movie）。'
  },
  remember: '專心看影集用 watch、一集 episode、字幕 subtitles、洗腦歌 catchy、一口氣追完 binge-watch！'
};

window.MINDMAP_DATA['A2-40'] = {
  title: '自然景觀與環境保護基礎',
  center: 'Nature &\nEnvironment',
  core: '介紹台灣的山海風景，或是聊垃圾分類、減塑與節能減碳，這六組自然與環保字彙一定要會！',
  branches: [
    {
      title: '山海與地形景觀（Landscapes）',
      color: '#D9534F',
      examples: [
        { en: 'Taiwan is famous for its high mountains and beautiful coastline.', zh: '台灣以高山和美麗的海岸線聞名。' },
        { en: 'We hiked through the forest to see a waterfall.', zh: '我們徒步穿過森林去看瀑布。' }
      ],
      note: 'valley（山谷）、island（島嶼）、lake（湖泊）、river（河流）、cliff（懸崖）、beach（海灘）。'
    },
    {
      title: '動植物與生態（Wildlife & Plants）',
      color: '#2980B9',
      examples: [
        { en: 'We saw wild monkeys in the national park.', zh: '我們在國家公園看到了野生猴子。' },
        { en: 'Many sea animals are in danger because of plastic.', zh: '許多海洋動物因為塑膠而面臨危險。' }
      ],
      note: 'wildlife（野生動植物）、species（物種）、endangered（瀕危的）、habitat（棲息地）。'
    },
    {
      title: '氣候與自然災害（Climate & Disasters）',
      color: '#27AE60',
      examples: [
        { en: 'Taiwan often has typhoons in summer and earthquakes.', zh: '台灣夏天常有颱風，也常有地震。' },
        { en: 'Climate change is causing hotter summers worldwide.', zh: '氣候變遷正導致全球夏天越來越熱。' }
      ],
      note: 'global warming（全球暖化）、flood（洪水）、drought（乾旱）、air pollution（空氣污染）。'
    },
    {
      title: '減塑與資源回收（Reduce, Reuse, Recycle）',
      color: '#8E44AD',
      examples: [
        { en: 'I always bring my own reusable cup and shopping bag.', zh: '我總是自備環保杯和購物袋。' },
        { en: 'Please sort your trash and recycle plastic bottles.', zh: '請做好垃圾分類並回收塑膠瓶。' }
      ],
      note: 'reusable（可重複使用的）、single-use plastic（一次性塑膠）、trash / garbage（垃圾）。'
    },
    {
      title: '節能減碳日常行動（Saving Energy）',
      color: '#E67E22',
      examples: [
        { en: 'Turn off the lights when you leave the room.', zh: '離開房間時請隨手關燈。' },
        { en: 'Taking public transport helps reduce air pollution.', zh: '搭大眾運輸有助於減少空氣污染。' }
      ],
      note: 'save water / electricity（省水／省電）、solar energy（太陽能）、eco-friendly（環保的）。'
    },
    {
      title: '保護環境的常用動詞（Protect & Care）',
      color: '#16A085',
      examples: [
        { en: 'Everyone should do their part to protect the planet.', zh: '每個人都該盡一份力保護地球。' },
        { en: "Don't litter on the beach — take your trash with you.", zh: '別在海灘亂丟垃圾——把垃圾帶走。' }
      ],
      note: 'protect the environment（保護環境）、litter（亂丟垃圾）、plant trees（種樹）。'
    }
  ],
  mistake: {
    wrong: 'We should protect the nature and stop throwing trashes.',
    right: 'We should protect nature and stop littering / throwing away trash.',
    why: 'nature 表「大自然」時前面通常不加 the；trash / garbage 是不可數名詞，絕不加 s！'
  },
  remember: '大自然 nature 不加 the、垃圾 trash 不可數；環保三寶：reduce 減量、reuse 重用、recycle 回收！'
};

window.MINDMAP_DATA['A2-41'] = {
  title: '個性與人際關係形容詞',
  center: 'Personality\nTraits',
  core: '別只會用 good / bad / nice 形容別人！學會用精準的個性形容詞與反義配對，描述朋友同事立刻生動十倍。',
  branches: [
    {
      title: '外向 vs. 內向（Social Style）',
      color: '#D9534F',
      examples: [
        { en: 'My sister is very outgoing and makes friends easily.', zh: '我妹妹很外向，很容易交朋友。' },
        { en: 'He seems shy at first, but he is fun once you know him.', zh: '他一開始看起來很害羞，但熟了之後很好玩。' }
      ],
      note: 'outgoing / sociable（外向的）↔ shy / quiet / introverted（害羞／安靜／內向的）。'
    },
    {
      title: '待人接物（Kindness & Manners）',
      color: '#2980B9',
      examples: [
        { en: 'Our neighbors are friendly and generous.', zh: '我們的鄰居很友善又大方。' },
        { en: "It's rude to interrupt people while they are speaking.", zh: '在別人講話時插嘴很不禮貌。' }
      ],
      note: 'polite（有禮貌的）↔ rude（沒禮貌的）；generous（大方的）↔ stingy / selfish（小氣／自私的）。'
    },
    {
      title: '工作與學習態度（Work Ethic）',
      color: '#27AE60',
      examples: [
        { en: 'She is hardworking and always meets her deadlines.', zh: '她很勤奮，總是準時完成期限內的工作。' },
        { en: 'You can count on Ben — he is very reliable.', zh: '你可以信賴 Ben——他非常可靠。' }
      ],
      note: 'hardworking（勤奮的）↔ lazy（懶惰的）；reliable（可靠的）、organized（有條理的）。'
    },
    {
      title: '情緒與脾氣（Temperament）',
      color: '#8E44AD',
      examples: [
        { en: 'Teachers need to be patient with young kids.', zh: '老師對年幼的孩子需要有耐心。' },
        { en: 'He is easygoing and rarely gets angry.', zh: '他很隨和，很少生氣。' }
      ],
      note: 'patient（有耐心的）↔ impatient（沒耐心的）；calm（冷靜的）、cheerful（開朗的）。'
    },
    {
      title: '誠實與自信（Character）',
      color: '#E67E22',
      examples: [
        { en: 'I appreciate how honest you are with me.', zh: '我很欣賞你對我這麼誠實。' },
        { en: 'She is confident when speaking in front of a crowd.', zh: '她在群眾面前演講時很有自信。' }
      ],
      note: 'honest（誠實的，h 不發音！）、confident（自信的）、humble（謙虛的）、brave（勇敢的）。'
    },
    {
      title: '問個性的正確句型：What is he like?',
      color: '#16A085',
      examples: [
        { en: 'What is your new boss like? — She is warm and fair.', zh: '你的新主管人怎麼樣？——她很溫暖又公正。' },
        { en: 'What does he look like? — He is tall with glasses.', zh: '他長什麼樣子？——他高高的、戴眼鏡。' }
      ],
      note: '問個性用 What is sb like?；問外貌才用 What does sb look like?，兩者超常考！'
    }
  ],
  mistake: {
    wrong: 'What does your new classmate like? — He is very friendly.',
    right: 'What is your new classmate like? — He is very friendly.',
    why: 'What does he like? 是問「他喜歡什麼（興趣／食物）」；問一個人的個性與為人要用 be 動詞：What is he like?。'
  },
  remember: '問個性用 What is sb like?；問外貌用 look like；用反義配對（polite ↔ rude）背個性字最快！'
};


window.MINDMAP_DATA['A2-42'] = {
  title: '廚房烹飪與口味描述',
  center: 'Cooking &\nTastes',
  core: '介紹台灣小吃、看懂英文菜單或分享下廚步驟時，學會烹調方式、味覺與口感形容詞超好用！',
  branches: [
    {
      title: '基本五味（Five Basic Tastes）',
      color: '#D9534F',
      examples: [
        { en: 'This mango is super sweet and juicy.', zh: '這顆芒果超甜又多汁。' },
        { en: 'The soup is a bit too salty, and the lemon tea is sour.', zh: '這碗湯有點太鹹，檸檬茶偏酸。' }
      ],
      note: 'sweet（甜）、sour（酸）、bitter（苦）、spicy / hot（辣）、salty（鹹）、bland（清淡無味）。'
    },
    {
      title: '口感描述（Textures）',
      color: '#2980B9',
      examples: [
        { en: 'Taiwanese fried chicken is crispy on the outside and tender inside.', zh: '台灣炸雞外酥內嫩。' },
        { en: 'The tapioca pearls in bubble tea are nice and chewy.', zh: '珍奶裡的珍珠吃起來很 Q 彈。' }
      ],
      note: 'crispy / crunchy（酥脆）、chewy（有嚼勁／Q 彈）、tender（軟嫩）、creamy（濃郁滑順）、oily / greasy（油膩）。'
    },
    {
      title: '常見烹調方式（Cooking Methods）',
      color: '#27AE60',
      examples: [
        { en: 'We steamed the dumplings and stir-fried the vegetables.', zh: '我們蒸了餃子，還炒了青菜。' },
        { en: 'Boil the water first, then add the noodles.', zh: '先把水煮滾，再放麵條。' }
      ],
      note: 'boil（水煮）、steam（蒸）、fry / stir-fry（煎炸／快炒）、bake（烘焙）、roast（烘烤）、grill（炭烤）。'
    },
    {
      title: '備料動作（Prep Verbs）',
      color: '#8E44AD',
      examples: [
        { en: 'Peel the potatoes and chop the onions.', zh: '把馬鈴薯削皮，再把洋蔥切碎。' },
        { en: 'Mix the eggs and milk together in a bowl.', zh: '把蛋和牛奶在碗裡拌勻。' }
      ],
      note: 'wash（洗）、peel（削皮）、slice（切片）、chop（切丁／切碎）、mix（混合）、pour（倒）。'
    },
    {
      title: '廚房用具與調味料（Tools & Seasonings）',
      color: '#E67E22',
      examples: [
        { en: 'Heat a little oil in the frying pan.', zh: '在平底鍋裡熱一點油。' },
        { en: 'Add a pinch of salt and some soy sauce.', zh: '加一小撮鹽和一點醬油。' }
      ],
      note: 'pot（湯鍋）、pan（平底鍋）、cutting board（砧板）、soy sauce（醬油）、garlic（大蒜）、pepper（胡椒）。'
    },
    {
      title: '稱讚食物好吃（不只用 delicious!）',
      color: '#16A085',
      examples: [
        { en: 'This beef noodle soup tastes amazing!', zh: '這碗牛肉麵太好吃了！' },
        { en: "It's fresh, flavorful, and not too greasy.", zh: '它很新鮮、夠味，而且不會太油膩。' }
      ],
      note: 'tasty（美味的）、yummy（好吃的，口語）、flavorful（風味十足的）、mouthwatering（令人垂涎的）。'
    }
  ],
  mistake: {
    wrong: 'This fried chicken is very Q and very smell good.',
    right: 'This fried chicken is very chewy / crispy and smells really good.',
    why: '英文裡沒有「Q」這個形容詞，表 Q 彈有嚼勁要用 chewy；聞起來很香要說 smells good（smell 是連綴動詞，不用 very smell）。'
  },
  remember: 'Q 彈用 chewy、酥脆用 crispy、快炒 stir-fry、蒸 steam、醬油 soy sauce；形容味道用 taste / smell + 形容詞！'
};

window.MINDMAP_DATA['A2-43'] = {
  title: '日常必備片語動詞：wake up、turn on、put on',
  center: 'Daily Phrasal\nVerbs',
  core: '片語動詞（動詞＋副詞／介系詞）是母語者每天脫口而出的表達，從早起開燈到穿衣整理一次記牢！',
  branches: [
    {
      title: '起床與就寢：wake up / get up / stay up',
      color: '#D9534F',
      examples: [
        { en: 'I woke up at seven, but I did not get up until 7:30.', zh: '我七點就醒了，但直到七點半才下床。' },
        { en: "Don't stay up too late on a weeknight.", zh: '平日晚上別熬夜太晚。' }
      ],
      note: 'wake up ＝ 睜眼醒來；get up ＝ 起身離開床鋪；stay up ＝ 熬夜不睡。'
    },
    {
      title: '電器開關與音量：turn on / off / up / down',
      color: '#2980B9',
      examples: [
        { en: 'Could you turn on the air conditioner?', zh: '你可以開一下冷氣嗎？（不說 open the AC）' },
        { en: 'Please turn down the music — I am on the phone.', zh: '請把音樂轉小聲一點——我在講電話。' }
      ],
      note: '開／關電器一律用 turn on / turn off；調大聲 turn up、調小聲 turn down。'
    },
    {
      title: '穿脫衣物：put on / take off / try on',
      color: '#27AE60',
      examples: [
        { en: "Put on your coat — it's chilly outside.", zh: '穿上外套吧——外面有點涼。' },
        { en: 'Please take off your shoes before coming in.', zh: '進門前請先脫鞋。' }
      ],
      note: 'put on 強調「穿上去的動作」（wear 才是穿著的狀態）；試穿衣服用 try on。'
    },
    {
      title: '整理與丟棄：clean up / tidy up / throw away',
      color: '#8E44AD',
      examples: [
        { en: 'We need to clean up the kitchen after dinner.', zh: '晚餐後我們得整理廚房。' },
        { en: 'Should I throw away these old receipts?', zh: '這些舊發票我應該丟掉嗎？' }
      ],
      note: 'put away（把東西收好歸位）、take out the trash（倒垃圾）。'
    },
    {
      title: '寫下來與填表：write down / fill out',
      color: '#E67E22',
      examples: [
        { en: 'Let me write down your phone number.', zh: '讓我把你的電話號碼寫下來。' },
        { en: 'Please fill out this form and sign at the bottom.', zh: '請填寫這張表格並在最下方簽名。' }
      ],
      note: 'fill out（美式）與 fill in（英式）都表示「填寫表格」。'
    },
    {
      title: '代名詞（it / them）必須夾在中間！',
      color: '#16A085',
      examples: [
        { en: 'Turn off the TV. ＝ Turn the TV off. ＝ Turn it off.', zh: '把電視關掉。（it 一定要放中間！）' },
        { en: 'Put on your shoes. ＝ Put them on.', zh: '穿上你的鞋子。（絕不說 Put on them！）' }
      ],
      note: '可分片語動詞遇到代名詞（it / them / me / him），代名詞 100% 要夾在動詞和副詞中間。'
    }
  ],
  mistake: {
    wrong: 'The light is too bright. Please close it / turn off it.',
    right: 'The light is too bright. Please turn it off.',
    why: '關電燈、電器要用 turn off（不用 close）；而且受詞是代名詞 it 時，必須放在中間：turn it off。'
  },
  remember: '電器開關用 turn on / off，穿脫用 put on / take off；遇到代名詞 it / them 必夾中間（turn it off）！'
};

window.MINDMAP_DATA['A2-44'] = {
  title: '出門與移動片語動詞：get on、get off、pick up',
  center: 'Travel Phrasal\nVerbs',
  core: '搭捷運、搭公車、搭計程車、接送朋友與出門旅行，用對這六組移動片語動詞，口說立刻變道地！',
  branches: [
    {
      title: '上下大眾運輸：get on / get off',
      color: '#D9534F',
      examples: [
        { en: 'We got on the MRT at Taipei Main Station.', zh: '我們在台北車站搭上捷運。' },
        { en: 'Remember to get off at the next stop.', zh: '記得要在下一站下車。' }
      ],
      note: '公車、火車、捷運、飛機、船（裡面可以站起來走動）及機車腳踏車，上下車用 get on / get off。'
    },
    {
      title: '進出小型轎車：get in / get out of',
      color: '#2980B9',
      examples: [
        { en: 'Get in the car — we are going to be late!', zh: '快上車——我們要遲到了！' },
        { en: 'She got out of the taxi and paid the driver.', zh: '她下了計程車並付錢給司機。' }
      ],
      note: '計程車、私家轎車（彎腰坐進去的空間），上下車用 get in / get out of。'
    },
    {
      title: '接人與順路拿東西：pick up / drop off',
      color: '#27AE60',
      examples: [
        { en: 'Can you pick me up at the station at six?', zh: '你六點可以來車站接我嗎？' },
        { en: 'He dropped me off right in front of my office.', zh: '他載我直接在我辦公室門口下車。' }
      ],
      note: 'pick up 除了「開車接某人」，也可指「順路取貨／買東西」（pick up some coffee）。'
    },
    {
      title: '出發、離開與回來：set off / go out / come back',
      color: '#8E44AD',
      examples: [
        { en: 'We set off early in the morning to beat the traffic.', zh: '我們一大早就出發以避開塞車。' },
        { en: 'What time will you get back tonight?', zh: '你今晚幾點會回來？' }
      ],
      note: 'go out（出門玩／外出）、get back / come back（回來）、head out（出發）。'
    },
    {
      title: '搭機與住宿：take off / check in / check out',
      color: '#E67E22',
      examples: [
        { en: 'Our plane took off twenty minutes late.', zh: '我們的飛機晚了二十分鐘起飛。' },
        { en: 'We checked into the hotel around 3 p.m.', zh: '我們大約下午三點辦理飯店入住。' }
      ],
      note: 'take off ＝ 飛機起飛（也指脫衣服）；land ＝ 降落。'
    },
    {
      title: '送行與順路拜訪：see off / drop by',
      color: '#16A085',
      examples: [
        { en: 'My parents came to the airport to see me off.', zh: '我爸媽來機場幫我送機。' },
        { en: 'Feel free to drop by my place anytime!', zh: '隨時歡迎順路來我家坐坐！' }
      ],
      note: 'see someone off（幫某人送行）、hurry up（快點）、slow down（放慢速度）。'
    }
  ],
  mistake: {
    wrong: 'I got off the taxi and got in the bus.',
    right: 'I got out of the taxi and got on the bus.',
    why: '轎車和計程車用 get in / get out of；公車、捷運、火車、飛機用 get on / get off，兩組別用反了！'
  },
  remember: '大眾運輸（公車捷運飛機）用 get on / off；轎車計程車用 get in / out of；接人用 pick up！'
};

window.MINDMAP_DATA['A2-45'] = {
  title: 'look 家族片語動詞：look for、look after、look up',
  center: 'Phrasal Verbs\nwith look',
  core: '一個簡單的 look 換掉後面的小字，意思立刻大不同！把這六個超高頻 look 片語動詞一次收服。',
  branches: [
    {
      title: 'look for ＝ 尋找（強調「找的過程」）',
      color: '#D9534F',
      examples: [
        { en: "I'm looking for my keys — have you seen them?", zh: '我正在找我的鑰匙——你有看到嗎？' },
        { en: 'She is looking for a new apartment near the MRT.', zh: '她正在找捷運站附近的新公寓。' }
      ],
      note: 'look for 是「尋找」；find 才是「找到（結果）」。'
    },
    {
      title: 'look after ＝ 照顧（＝ take care of）',
      color: '#2980B9',
      examples: [
        { en: 'Could you look after my cat while I am away?', zh: '我不在的時候可以幫我照顧我的貓嗎？' },
        { en: 'You need to look after yourself and get enough sleep.', zh: '你要好好照顧自己，睡眠要充足。' }
      ],
      note: '照顧人、寵物、植物或物品都可以用 look after。'
    },
    {
      title: 'look up ＝ 查閱資料／查單字',
      color: '#27AE60',
      examples: [
        { en: "If you don't know the word, look it up in the dictionary.", zh: '如果你不認識這個字，就去查字典吧。' },
        { en: "Let me look up the restaurant's opening hours online.", zh: '我上網查一下那家餐廳的營業時間。' }
      ],
      note: '查單字、查電話、查地址都用 look up（代名詞放中間：look it up）。'
    },
    {
      title: 'look forward to + V-ing / N ＝ 期待…',
      color: '#8E44AD',
      examples: [
        { en: "I'm really looking forward to seeing you soon!", zh: '我非常期待很快見到你！' },
        { en: 'We look forward to the summer vacation.', zh: '我們很期待暑假。' }
      ],
      note: '必考陷阱！這裡的 to 是「介系詞」，後面遇到動詞一定要加 -ing（seeing，不是 see）！'
    },
    {
      title: 'look out ＝ 小心！（＝ watch out）',
      color: '#E67E22',
      examples: [
        { en: 'Look out! There is a scooter coming!', zh: '小心！有機車過來了！' },
        { en: 'Look out for wet floors after cleaning.', zh: '打掃後要小心濕滑的地板。' }
      ],
      note: '緊急提醒別人注意危險時，大喊 Look out! 或 Watch out!。'
    },
    {
      title: 'look around ＝ 四處逛逛／環顧四周',
      color: '#16A085',
      examples: [
        { en: "Thanks, I'm just looking around.", zh: '謝謝，我只是隨便看看。（逛街萬用句！）' },
        { en: 'We spent the afternoon looking around the old street.', zh: '我們花了一整個下午逛老街。' }
      ],
      note: '店員問 Can I help you? 時，回 "I\'m just looking (around), thanks." 最自然有禮貌。'
    }
  ],
  mistake: {
    wrong: 'I am looking forward to meet you next week.',
    right: 'I am looking forward to meeting you next week.',
    why: 'look forward to 裡的 to 是介系詞，後面必須接動名詞 V-ing 或名詞，不能接原形動詞 meet。'
  },
  remember: 'look for 找、look after 照顧、look up 查資料、look out 小心；look forward to 後必接 V-ing！'
};

window.MINDMAP_DATA['A2-46'] = {
  title: '打電話與留訊息常用句',
  center: 'Phone Calls\n& Messages',
  core: '英文講電話跟面對面說話用語不太一樣！例如自我介紹要用 This is ... 而不是 I am ...，六大情境一次學會。',
  branches: [
    {
      title: '接電話與自我介紹（Answering & Intro）',
      color: '#D9534F',
      examples: [
        { en: 'Hello, this is Amy speaking.', zh: '喂，你好，我是 Amy。' },
        { en: 'Hi, is this David? / Speaking.', zh: '嗨，請問是 David 嗎？／我就是。' }
      ],
      note: '電話中介紹自己固定用 This is ...（英式常用 ... speaking），不說 I am Amy。'
    },
    {
      title: '找人與請對方稍等（Asking & Holding）',
      color: '#2980B9',
      examples: [
        { en: 'Could I speak to Mr. Lin, please?', zh: '請問可以找林先生說話嗎？' },
        { en: 'Hold on a second, please. I will put you through.', zh: '請稍等一下，我幫您轉接。' }
      ],
      note: 'hold on / hang on（稍等一下）、put someone through（轉接電話）。'
    },
    {
      title: '對方不在與留話（Taking a Message）',
      color: '#27AE60',
      examples: [
        { en: "I'm sorry, he's not available right now. Can I take a message?", zh: '抱歉，他現在不方便接聽，需要幫您留話嗎？' },
        { en: 'Could you ask him to call me back when he is free?', zh: '可以請他有空時回我電話嗎？' }
      ],
      note: 'leave a message（留話）、take a message（幫別人記下留言）、call back（回電）。'
    },
    {
      title: '收訊不好與請重複（Bad Connection）',
      color: '#8E44AD',
      examples: [
        { en: "Sorry, you're breaking up. Could you say that again?", zh: '抱歉，你的聲音斷斷續續的，可以再說一次嗎？' },
        { en: 'The signal is really bad here. Let me call you back.', zh: '這裡訊號很差，我等一下再打給你。' }
      ],
      note: 'break up（電話訊號斷斷續續）、cut off（突然斷線）、speak up（講大聲一點）。'
    },
    {
      title: '留語音信箱（Voicemail）',
      color: '#E67E22',
      examples: [
        { en: "Hi Kevin, it's Lisa. I'm calling about Friday's dinner.", zh: '嗨 Kevin，我是 Lisa，我打來是為了週五晚餐的事。' },
        { en: 'Please give me a call back at 0912-345-678. Thanks!', zh: '請回電給我，號碼是 0912-345-678，謝謝！' }
      ],
      note: '留語音四步驟：說自己是誰 → 說為何打來 → 留電話號碼 → 道謝結束。'
    },
    {
      title: '禮貌結束通話（Ending a Call）',
      color: '#16A085',
      examples: [
        { en: 'Thanks for calling. Talk to you soon!', zh: '謝謝你打來，回頭再聊！' },
        { en: 'I have to go now — I will text you later. Bye!', zh: '我現在得掛了——晚點傳訊息給你，掰掰！' }
      ],
      note: 'hang up（掛斷電話）、pick up / answer the phone（接電話）、missed call（未接來電）。'
    }
  ],
  mistake: {
    wrong: 'Hello, I am Tom. Who are you?',
    right: 'Hello, this is Tom speaking. May I ask who is calling?',
    why: '電話中說 Who are you? 聽起來非常沒禮貌像在審問！禮貌問法是 May I ask who is calling?，介紹自己用 This is ...。'
  },
  remember: '電話自介用 This is...、找人用 Could I speak to...、訊號斷續叫 breaking up、回電 call back！'
};

window.MINDMAP_DATA['A2-47'] = {
  title: '約時間、改期與取消行程',
  center: 'Making Plans &\nAppointments',
  core: '跟朋友約吃飯、跟牙醫掛號或臨時需要改期取消，這六組句型讓你既清楚又有禮貌！',
  branches: [
    {
      title: '詢問對方何時有空（Checking Availability）',
      color: '#D9534F',
      examples: [
        { en: 'Are you free this Saturday afternoon?', zh: '你這週六下午有空嗎？' },
        { en: 'When works best for you next week?', zh: '下週什麼時間對你最方便？' }
      ],
      note: 'work for someone（對某人來說方便／可行）是母語者約時間最愛用的句型！'
    },
    {
      title: '提議時間與地點（Suggesting Time & Place）',
      color: '#2980B9',
      examples: [
        { en: 'How about meeting at 6:30 near Exit 2?', zh: '六點半在二號出口附近碰面怎麼樣？' },
        { en: 'Does Thursday morning work for you?', zh: '星期四早上你方便嗎？' }
      ],
      note: 'How about + V-ing / 時間？｜Shall we meet at ...?｜Let\'s meet at ...。'
    },
    {
      title: '確認行程細節（Confirming Plans）',
      color: '#27AE60',
      examples: [
        { en: 'Sounds great! See you at 7 p.m. on Friday.', zh: '聽起來很棒！週五晚上七點見。' },
        { en: 'Just confirming our appointment for tomorrow at 10 a.m.', zh: '跟你確認一下我們明天早上十點的預約。' }
      ],
      note: 'It\'s a deal / Sounds good / That works for me（那時間我可以）。'
    },
    {
      title: '需要改期（Rescheduling）',
      color: '#8E44AD',
      examples: [
        { en: 'Something came up — could we reschedule for next Tuesday?', zh: '臨時有點事——我們可以改到下週二嗎？' },
        { en: 'Would it be possible to move our meeting to 3 p.m.?', zh: '請問可以把會議改到下午三點嗎？' }
      ],
      note: 'Something came up（臨時有事）是超自然又得體的改期理由；reschedule ＝ 改期。'
    },
    {
      title: '委婉取消行程（Canceling Politely）',
      color: '#E67E22',
      examples: [
        { en: "I'm really sorry, but I won't be able to make it tonight.", zh: '真抱歉，我今晚沒辦法去了。' },
        { en: 'Can we take a rain check and meet next week instead?', zh: '我們可以改天再約下週見嗎？' }
      ],
      note: "can't make it ＝ 無法赴約；take a rain check ＝ 這次先改期、下次再約。"
    },
    {
      title: '通知遲到（Running Late）',
      color: '#16A085',
      examples: [
        { en: "Sorry, I'm running about ten minutes late because of traffic.", zh: '抱歉，因為塞車我會晚到大概十分鐘。' },
        { en: "I'm on my way! I'll be there in five minutes.", zh: '我在路上了！五分鐘後到。' }
      ],
      note: 'be running late（快遲到了／會晚一點到）、on my way（在路上了）。'
    }
  ],
  mistake: {
    wrong: 'Are you convenient this Friday? Sorry I cannot go.',
    right: 'Are you free this Friday? / Does Friday work for you? Sorry, I can\'t make it.',
    why: 'convenient 不能用來形容「人」（不說 Are you convenient?），只能形容「時間或事物」（Is Friday convenient for you?）。'
  },
  remember: '問方便用 Does ... work for you?（不說 Are you convenient?）；臨時有事 Something came up；無法赴約 can\'t make it！'
};

window.MINDMAP_DATA['A2-48'] = {
  title: '提出邀請、接受與委婉拒絕',
  center: 'Invitations &\nDeclining',
  core: '邀約別人時用對語氣，答應時展現熱情，無法去時「先感謝＋再抱歉說明＋留後路」，人際關係最加分！',
  branches: [
    {
      title: '親切邀請朋友（Casual Invitations）',
      color: '#D9534F',
      examples: [
        { en: 'Do you want to grab coffee after work?', zh: '下班後要不要去喝杯咖啡？' },
        { en: 'Would you like to join us for hot pot tonight?', zh: '今晚要不要跟我們一起吃火鍋？' }
      ],
      note: 'Would you like to + 原形動詞？（比 Do you want to 更客氣有禮貌）。'
    },
    {
      title: '詢問意願的進階邀約句型',
      color: '#2980B9',
      examples: [
        { en: 'How about going to a movie this weekend?', zh: '這週末去看場電影怎麼樣？' },
        { en: 'Are you up for some ramen tonight?', zh: '今晚有興致吃拉麵嗎？' }
      ],
      note: 'How about / What about 後面接 V-ing；be up for + N（有興趣／想不想…）。'
    },
    {
      title: '開心接受邀請（Accepting Warmly）',
      color: '#27AE60',
      examples: [
        { en: "I'd love to! Thanks for inviting me.", zh: '我很樂意！謝謝你的邀請。' },
        { en: 'That sounds awesome! Count me in.', zh: '聽起來超棒！算我一份。' }
      ],
      note: "I'd love to!（別漏掉 to！）｜Sure, why not?｜Count me in!（算我一份）。"
    },
    {
      title: '委婉拒絕三步公式（Declining Politely）',
      color: '#8E44AD',
      examples: [
        { en: "Thanks for asking, but I'm afraid I already have plans.", zh: '謝謝你問我，但恐怕我已經有約了。' },
        { en: "I'd love to, but I have to work late tonight. Maybe next time!", zh: '我很想去，但今晚得加班，下次吧！' }
      ],
      note: '不要只回一個冷冰冰的 No! 用「感謝／表達想去 ＋ but ＋ 簡短理由 ＋ 下次再約」最得體。'
    },
    {
      title: '還不確定、需要先確認（Maybe / Checking）',
      color: '#E67E22',
      examples: [
        { en: 'Let me check my schedule and get back to you tonight.', zh: '讓我確認一下行程，今晚再回覆你。' },
        { en: "I'm not sure yet — I'll let you know by Friday.", zh: '我還不確定——星期五前再告訴你。' }
      ],
      note: 'get back to someone（晚點回覆某人）、check my schedule（確認行事曆）。'
    },
    {
      title: '詢問要不要帶東西（Being a Good Guest）',
      color: '#16A085',
      examples: [
        { en: 'Should I bring anything — maybe some drinks or dessert?', zh: '我需要帶什麼嗎——飲料或甜點之類的？' },
        { en: 'Just bring yourself!', zh: '人來就好！' }
      ],
      note: '被邀請到別人家作客時問這句超加分；主人通常會笑著回 Just bring yourself!。'
    }
  ],
  mistake: {
    wrong: 'A: Would you like to come to my party? B: Yes, I would like.',
    right: "A: Would you like to come to my party? B: Yes, I'd love to!",
    why: "接受 Would you like to...? 的邀請時，簡答要保留不定詞 to，說 Yes, I'd love to!（而不是只停在 I would like）。"
  },
  remember: "邀約用 Would you like to...?；答應用 I'd love to!；拒絕用「I'd love to, but... Maybe next time!」。"
};

window.MINDMAP_DATA['A2-49'] = {
  title: '表達同意、不同意與偏好',
  center: 'Agreeing &\nPreferences',
  core: '聊天討論去哪吃飯或發表意見時，別只會說 Yes / No！學會禮貌表達贊成、不同意與個人偏好。',
  branches: [
    {
      title: '完全同意（Strong Agreement）',
      color: '#D9534F',
      examples: [
        { en: 'I totally agree with you!', zh: '我完全同意你！' },
        { en: 'Exactly! / You are right about that.', zh: '沒錯！／你這點說得對。' }
      ],
      note: '注意！agree 是「動詞」，不是形容詞，所以說 I agree（絕不說 I am agree！）。'
    },
    {
      title: '我也一樣：Me too vs. Me neither',
      color: '#2980B9',
      examples: [
        { en: 'A: I love spicy food. — B: Me too! / So do I.', zh: 'A：我愛吃辣。——B：我也是！' },
        { en: "A: I don't like waking up early. — B: Me neither!", zh: 'A：我不喜歡早起。——B：我也不喜歡！' }
      ],
      note: '附和「肯定句」用 Me too；附和「否定句」一定要用 Me neither（不用 Me too）！'
    },
    {
      title: '部分同意（Partial Agreement）',
      color: '#27AE60',
      examples: [
        { en: 'I see your point, but I think it is too expensive.', zh: '我懂你的意思，但我覺得太貴了。' },
        { en: "That's true, although we don't have much time.", zh: '那倒是真的，不過我們時間不多。' }
      ],
      note: '先肯定對方一部分（I see your point / That\'s true），再接 but，語氣瞬間變溫和。'
    },
    {
      title: '禮貌表達不同意（Polite Disagreement）',
      color: '#8E44AD',
      examples: [
        { en: "I'm not sure I agree with that.", zh: '我不太確定我同意那個看法。' },
        { en: 'Actually, I prefer to look at it another way.', zh: '其實我比較傾向從另一個角度看。' }
      ],
      note: '直接說 You are wrong! 太衝了，改用 I\'m not sure about that / I don\'t really think so 更得體。'
    },
    {
      title: '表達偏好：prefer A to B（寧願 A 不要 B）',
      color: '#E67E22',
      examples: [
        { en: 'I prefer tea to coffee.', zh: '比起咖啡，我更喜歡茶。' },
        { en: 'She prefers staying home to going out.', zh: '比起出門，她更喜歡待在家。' }
      ],
      note: 'prefer 搭配介系詞 to（不說 prefer tea than coffee！），前後詞性要一致（N to N / V-ing to V-ing）。'
    },
    {
      title: '當下選擇：would rather + 原形動詞',
      color: '#16A085',
      examples: [
        { en: "I'd rather eat Japanese food tonight.", zh: '我今晚比較想吃日本料理。' },
        { en: "I'd rather walk than take the crowded bus.", zh: '我寧願走路也不要搭擠爆的公車。' }
      ],
      note: 'would rather 後面直接接「原形動詞」，比較對象用 than（would rather A than B）。'
    }
  ],
  mistake: {
    wrong: 'I am agree with you, and I prefer coffee than tea.',
    right: 'I agree with you, and I prefer coffee to tea.',
    why: 'agree 是動詞，前面絕不加 am；prefer 比較兩者時固定搭配介系詞 to（prefer A to B），不用 than。'
  },
  remember: '說 I agree（不加 am）；否定附和用 Me neither；prefer A to B；would rather 後接原形動詞！'
};

window.MINDMAP_DATA['A2-50'] = {
  title: '寫給朋友的簡短訊息與 Email',
  center: 'Informal Emails\n& Texts',
  core: '寫信或傳訊息給外國朋友不需要背艱深商業句型！掌握開頭問候、切入主題、常用縮寫與親切結尾就超自然。',
  branches: [
    {
      title: '親切開頭與寒暄（Greetings & Opening）',
      color: '#D9534F',
      examples: [
        { en: "Hi Mia, How's it going? Hope you're doing well!", zh: '嗨 Mia，最近好嗎？希望你一切都好！' },
        { en: 'Hey Tom! Long time no see — how have you been?', zh: '嘿 Tom！好久不見——你最近過得怎麼樣？' }
      ],
      note: '給朋友用 Hi / Hey + 名字，不用寫太正式的 Dear Mr. / Ms.。'
    },
    {
      title: '切入寫信目的（Giving the Reason）',
      color: '#2980B9',
      examples: [
        { en: "I'm writing to tell you some great news!", zh: '我寫信是想告訴你一個好消息！' },
        { en: 'Just wanted to check if you are free next weekend.', zh: '只是想問一下你下週末有沒有空。' }
      ],
      note: '非正式訊息常省略主詞 I：Just wanted to... / Thanks for your message!。'
    },
    {
      title: '分享近況與提問（Sharing & Asking）',
      color: '#27AE60',
      examples: [
        { en: 'Guess what? I got the job I applied for!', zh: '你猜怎麼著？我錄取我應徵的那份工作了！' },
        { en: 'By the way, how is your new apartment?', zh: '對了，你的新公寓住得還習慣嗎？' }
      ],
      note: 'Guess what?（你猜怎麼了？）、By the way（順帶一提）能讓訊息很有聊天感。'
    },
    {
      title: '常見聊天縮寫（Texting Abbreviations）',
      color: '#8E44AD',
      examples: [
        { en: 'BTW = by the way / ASAP = as soon as possible / OMG = oh my god', zh: '順帶一提／盡快／天啊' },
        { en: 'LMK = let me know / TYSM = thank you so much / LOL = laughing out loud', zh: '跟我說一聲／非常感謝／哈哈大笑' }
      ],
      note: '傳簡訊或 LINE / WhatsApp 常用這些縮寫，但正式工作信件請寫全拼。'
    },
    {
      title: '親切結尾句（Closing Lines）',
      color: '#E67E22',
      examples: [
        { en: 'Write back soon! / Let me know what you think.', zh: '快回信喔！／跟我說你覺得怎麼樣。' },
        { en: "Can't wait to catch up with you!", zh: '等不及跟你敘舊聊天了！' }
      ],
      note: 'catch up（敘舊、聊聊近況）是久未聯絡的朋友間最溫暖的用語。'
    },
    {
      title: '自然署名（Sign-offs）',
      color: '#16A085',
      examples: [
        { en: 'Best, / Take care, / Cheers, / Talk soon,', zh: '祝好／保重／謝啦／回頭聊' },
        { en: 'Love, / Hugs, (for close friends and family)', zh: '愛你／抱抱（給親近親友）' }
      ],
      note: '結尾署名後面記得加逗號，換行再寫自己的名字（如 Take care, \\n Kevin）。'
    }
  ],
  mistake: {
    wrong: 'Dear Tom, I am writing to inform you that I want to eat dinner with you. Yours faithfully, Amy',
    right: "Hey Tom! Are you free for dinner this Friday? Let me know! Cheers, Amy",
    why: '寫給朋友的訊息用 inform you 與 Yours faithfully 太過正式僵硬，像在發官方公文；放輕鬆使用縮寫與日常口語才自然！'
  },
  remember: '給朋友寫信三原則：Hi + 名字開場、多用縮寫與日常語氣（Guess what / BTW）、用 Take care / Talk soon 收尾！'
};

window.MINDMAP_DATA['A2-51'] = {
  title: '描述過去發生的一件事（時間順序詞）',
  center: 'Telling a\nShort Story',
  core: '說一件過去發生的趣事或經驗時，只要用對「時間順序詞」串起四個階段，聽眾立刻就能聽懂你的故事！',
  branches: [
    {
      title: '1. 交代時間與背景（Setting the Scene）',
      color: '#D9534F',
      examples: [
        { en: 'Last weekend, I went hiking in Yangmingshan with my friends.', zh: '上週末我和朋友去陽明山爬山。' },
        { en: 'A few days ago, something funny happened on the MRT.', zh: '幾天前，在捷運上發生了一件很好笑的事。' }
      ],
      note: '開頭先給時間點（Last week / One day / Yesterday）與場景，故事立刻有畫面。'
    },
    {
      title: '2. 事情的起頭：First / At first',
      color: '#2980B9',
      examples: [
        { en: 'First, we bought some snacks at the convenience store.', zh: '首先，我們在超商買了一些零食。' },
        { en: 'At first, the weather was sunny and warm.', zh: '一開始，天氣晴朗又溫暖。' }
      ],
      note: 'First 表步驟一；At first（起初）常暗示「後來情況改變了」。'
    },
    {
      title: '3. 接著發展：Then / Next / After that',
      color: '#27AE60',
      examples: [
        { en: 'Then, we took the bus up to the trailhead.', zh: '接著，我們搭公車上到登山口。' },
        { en: 'After that, we walked for about an hour.', zh: '在那之後，我們走了大約一個小時。' }
      ],
      note: '不要整篇都只用 and then... and then...，交替使用 Next / After that / Later 更流暢！'
    },
    {
      title: '4. 轉折與突發狀況：Suddenly / Luckily / Unfortunately',
      color: '#8E44AD',
      examples: [
        { en: 'Suddenly, it started pouring rain!', zh: '突然之間，下起了傾盆大雨！' },
        { en: 'Luckily, we found a small café to stay dry.', zh: '幸運的是，我們找到一家小咖啡廳躲雨。' }
      ],
      note: '加上情緒副詞（Suddenly 突然、Luckily 幸好、Unfortunately 不幸地），故事馬上變生動！'
    },
    {
      title: '5. 結尾收尾：Finally / In the end',
      color: '#E67E22',
      examples: [
        { en: 'Finally, the rain stopped and we saw a huge rainbow.', zh: '最後，雨停了，我們看到一道大彩虹。' },
        { en: 'In the end, we had an unforgettable day.', zh: '到頭來，我們度過了難忘的一天。' }
      ],
      note: 'Finally 表「經歷一番折騰後終於…」；In the end 表「最終的結果」。'
    },
    {
      title: '時態一致性：全程保持過去式',
      color: '#16A085',
      examples: [
        { en: 'We were drinking hot tea when the sun came out.', zh: '我們正在喝熱茶時，太陽出來了。' },
        { en: 'I felt tired, but I was really happy.', zh: '我覺得很累，但非常開心。' }
      ],
      note: '講過去的故事時，動作全程用過去簡單式，背景或同時進行用過去進行式，別突然跳回現在式！'
    }
  ],
  mistake: {
    wrong: 'First I get up late, and then I miss the bus, and then I am late for work.',
    right: 'First, I got up late. Then, I missed the bus. In the end, I was late for work.',
    why: '講過去發生的事要全程維持過去式（got / missed / was），並善用 First → Then → In the end 讓段落有層次。'
  },
  remember: '說故事四步曲：First / At first（起頭）→ Then / After that（發展）→ Suddenly / Luckily（轉折）→ Finally / In the end（結尾）！'
};

window.MINDMAP_DATA['A2-52'] = {
  title: '過去式字尾 -ed 的三種發音（/t/ /d/ /ɪd/）',
  center: '-ed Endings\n/t/ · /d/ · /ɪd/',
  core: '規則動詞加 -ed 絕對不是通通唸成「欸的」！看原本字尾的最後一個「發音」，決定唸 /t/、/d/ 還是多一音節 /ɪd/。',
  branches: [
    {
      title: '只有 t / d 結尾才唸 /ɪd/（多一個音節）',
      color: '#D9534F',
      examples: [
        { en: 'wanted /ˈwɒntɪd/ · needed /ˈniːdɪd/', zh: 'want、need 字尾是 /t/ /d/ → 唸 /ɪd/' },
        { en: 'started · decided · waited · visited', zh: '這些字加 -ed 都會多出一個清楚音節' }
      ],
      note: '這是最簡單的一組：先看字尾發音是不是 /t/ 或 /d/，是的話就唸 /ɪd/！'
    },
    {
      title: '無聲子音結尾 → 唸輕輕的 /t/',
      color: '#2980B9',
      examples: [
        { en: 'worked /wɜːrkt/ · washed /wɒʃt/ · watched /wɒtʃt/', zh: '字尾 /k/ /ʃ/ /tʃ/ 聲帶不震動 → 唸 /t/' },
        { en: 'stopped · laughed (/f/) · kissed (/s/) · helped (/p/)', zh: '絕不唸成 work-id 或 watch-id！' }
      ],
      note: '無聲子音包括 /p/ /k/ /f/ /s/ /ʃ/ /tʃ/（手摸喉嚨發這些音時，聲帶不會震動）。'
    },
    {
      title: '有聲子音與母音結尾 → 唸輕輕的 /d/',
      color: '#27AE60',
      examples: [
        { en: 'played /pleɪd/ · cleaned /kliːnd/ · lived /lɪvd/', zh: '母音與有聲子音聲帶會震動 → 唸 /d/' },
        { en: 'called · loved · opened · studied · enjoyed', zh: '一樣不增加音節，直接輕收 /d/ 音' }
      ],
      note: '所有母音加上 /b/ /g/ /v/ /z/ /m/ /n/ /l/ /r/ 等有聲子音，一律配 /d/。'
    },
    {
      title: '看「最後一個發音」，不是看拼字！',
      color: '#8E44AD',
      examples: [
        { en: 'liked /laɪkt/ · hoped /hoʊpt/', zh: '字尾 e 不發音，最後的音是 /k/ /p/（無聲）→ 唸 /t/' },
        { en: 'laughed /læft/ · used /juːzd/', zh: 'gh 唸 /f/（無聲→/t/）；s 唸 /z/（有聲→/d/）' }
      ],
      note: '千萬別被不發音的字尾 e 騙了，永遠以「耳朵聽到的最後一個音」為準。'
    },
    {
      title: '不要隨便多唸一個音節！',
      color: '#E67E22',
      examples: [
        { en: 'walked（1 音節 /wɔːkt/，不是 walk-ed）', zh: '一音節輕收 /t/，乾淨俐落' },
        { en: 'cooked / looked / talked / asked（皆為 1 音節）', zh: '台灣人最常不小心多唸一拍的高頻字' }
      ],
      note: '只有 t / d 結尾的字加 -ed 才會變長多一拍，其他兩組音節數完全不變。'
    },
    {
      title: '三秒喉嚨檢測法',
      color: '#16A085',
      examples: [
        { en: '步驟 1：字尾是 /t/ 或 /d/？ → 唸 /ɪd/', zh: 'wanted、needed、decided' },
        { en: '步驟 2：手摸喉嚨，震動唸 /d/，不震動唸 /t/！', zh: 'clean（震→/d/）、wash（不震→/t/）' }
      ],
      note: '靠「聲帶順口原則」就能自然唸對：無聲配無聲（/t/），有聲配有聲（/d/）。'
    }
  ],
  mistake: {
    wrong: '把 worked 唸成 /ˈwɜːrkɪd/（兩個音節），把 played 唸成 /ˈpleɪɪd/。',
    right: 'worked 唸單音節 /wɜːrkt/，played 唸單音節 /pleɪd/。',
    why: '只有字尾發音為 /t/ 或 /d/ 的字（如 wanted / needed）才會把 -ed 唸成多一拍的 /ɪd/。'
  },
  remember: 't / d 結尾唸 /ɪd/ 多一拍；無聲配無聲唸 /t/（worked）；有聲與母音唸 /d/（played）！'
};

window.MINDMAP_DATA['A2-53'] = {
  title: '常見連音：子音＋母音（check it out）',
  center: 'Basic Linking\n子音 + 母音',
  core: '為什麼老外講英文聽起來都黏在一起？最核心的秘密就是「前面字尾的子音，直接連到後面字首的母音」！',
  branches: [
    {
      title: '黃金連音公式：子音 ＋ 母音',
      color: '#D9534F',
      examples: [
        { en: 'check it out → che-ki-tout', zh: '快來看看！（k 連 i，t 連 out）' },
        { en: 'pick it up → pi-ki-tup', zh: '把它撿起來！（k 連 i，t 連 up）' }
      ],
      note: '念的時候不要每個字停頓切開，把前一個字的尾音順勢滑進下一個字的母音。'
    },
    {
      title: '日常超高頻問候連音',
      color: '#2980B9',
      examples: [
        { en: 'How is it going? → How-zi-going?', zh: '最近過得怎麼樣？' },
        { en: 'Not at all. → No-ta-tall.', zh: '一點也不／別客氣。' }
      ],
      note: '把常說的片語當成「一整個長單字」來唸，流暢度立刻大幅提升。'
    },
    {
      title: '冠詞 an + 母音名詞',
      color: '#27AE60',
      examples: [
        { en: 'an apple → a-napple / an hour → a-nour', zh: '一顆蘋果／一小時（n 直接黏到後面母音）' },
        { en: 'in an office → i-na-noffice', zh: '在辦公室裡' }
      ],
      note: '因為 hour 的 h 不發音，所以 an hour 聽起來就像 a-nour。'
    },
    {
      title: '片語動詞的連音（動詞＋in / on / up / out）',
      color: '#8E44AD',
      examples: [
        { en: 'turn it off → tur-ni-toff', zh: '把它關掉' },
        { en: 'wake up → wa-kup / get out → ge-tout', zh: '醒來／出去' }
      ],
      note: '片語動詞後面的副詞多半是母音開頭（up / on / off / out / in），幾乎百分之百都會連音！'
    },
    {
      title: '字尾不發音 e 依然是「子音結尾」',
      color: '#E67E22',
      examples: [
        { en: 'take it → ta-kit / make up → ma-kup', zh: 'e 不發音，實際尾音是 /k/ → 直接連後面母音' },
        { en: 'come in → cu-min / give up → gi-vup', zh: '進來／放棄' }
      ],
      note: '連音看的是「發音」而不是字母，只要聽起來是子音結尾＋母音開頭就能連。'
    },
    {
      title: '聽力實戰：拆解「黏在一起的聲音」',
      color: '#16A085',
      examples: [
        { en: 'Wait a minute → wai-ta-minute', zh: '等一下（聽起來像一個字）' },
        { en: 'a lot of → a lo-tof / a lo-da', zh: '很多（聽力測驗超常考的連音組合）' }
      ],
      note: '自己開口練習連音，大腦就會記住這個聲波，下次聽老外講話就能一秒聽懂！'
    }
  ],
  mistake: {
    wrong: '一字一字用力切斷唸成：Check. It. Out. 或 Turn. It. Off.',
    right: '順勢滑過去唸成：che-ki-tout / tur-ni-toff。',
    why: '中文每個字獨立一拍，但英文講求語流連貫；把字尾子音當成下一個母音的起音，聽起來最自然也最省力。'
  },
  remember: '前字子音＋後字母音＝直接牽手連起來！像 check it out（che-ki-tout）、turn it off（tur-ni-toff）。'
};

window.MINDMAP_DATA['A2-54'] = {
  title: '弱讀字：to、for、of、and 怎麼唸才自然',
  center: 'Weak Forms\nto · for · of · and',
  core: '英文不是每個字都用力唸！介系詞、冠詞、連接詞等「功能字」平常要輕輕弱讀成 /ə/，句子才會有母語者的節奏感。',
  branches: [
    {
      title: 'to：弱讀成 /tə/（不唸成重重的 too）',
      color: '#D9534F',
      examples: [
        { en: 'I want to go to bed. → I wanna go /tə/ bed.', zh: '我想去睡覺了。' },
        { en: 'Nice to meet you. → Nice /tə/ meet you.', zh: '很高興認識你。' }
      ],
      note: 'to 在句子中間幾乎都輕輕帶過唸 /tə/，只有放在句尾或特別強調時才唸 /tuː/。'
    },
    {
      title: 'for：弱讀成 /fər/（不是數字 four！）',
      color: '#2980B9',
      examples: [
        { en: 'This is for you. → This is /fər/ you.', zh: '這是給你的。' },
        { en: 'Wait for me! → Wait /fər/ me!', zh: '等等我！' }
      ],
      note: '平常講話不會把 for 唸得像數字 4 那麼飽滿，而是快速輕滑成 /fər/。'
    },
    {
      title: 'of：弱讀成 /əv/ 或 /ə/（不是 off！）',
      color: '#27AE60',
      examples: [
        { en: 'a cup of coffee → a cup /əv/ coffee (cuppa coffee)', zh: '一杯咖啡' },
        { en: 'kind of tired → kind /ə/ tired (kinda tired)', zh: '有點累' }
      ],
      note: 'of 的 f 唸有聲 /v/，弱讀時更常輕輕滑成 /ə/，千萬別唸成無聲重音的 off！'
    },
    {
      title: 'and：弱讀成 /ən/ 或 /n/（魚與薯條 fish n chips）',
      color: '#8E44AD',
      examples: [
        { en: 'salt and pepper → salt /ən/ pepper', zh: '鹽和胡椒' },
        { en: 'black and white → black /n/ white', zh: '黑白的' }
      ],
      note: '口語中 and 的 d 幾乎不發音，像 Rock \'n\' Roll 就是最好的例子！'
    },
    {
      title: 'can：肯定句弱讀 /kən/ vs. 否定句重讀 can\'t',
      color: '#E67E22',
      examples: [
        { en: 'I can swim. → I /kən/ SWIM.（重音在動詞）', zh: '我會游泳。（can 輕輕帶過）' },
        { en: "I can't swim. → I CAN'T swim.（重音在 can't）", zh: '我不會游泳。（否定一定要清楚重讀！）' }
      ],
      note: '老外分辨 can 和 can\'t，靠的不是聽字尾 t，而是聽「有沒有重讀」和母音長短！'
    },
    {
      title: '重讀實詞、弱讀虛詞（英文節奏秘密）',
      color: '#16A085',
      examples: [
        { en: '重讀（大聲清楚）：名詞、主要動詞、形容詞、副詞、否定詞', zh: '傳達核心資訊的「實詞」' },
        { en: '弱讀（輕快帶過）：a / the / to / for / of / and / at / in', zh: '負責連接文法的「虛詞」' }
      ],
      note: '有輕有重，你的英文聽起來就會像唱歌一樣有高低起伏，不再像機器人！'
    }
  ],
  mistake: {
    wrong: '每個字都一樣用力唸成：I WANT TO BUY A CUP OF COFFEE FOR YOU.',
    right: '重音落在關鍵字：I wanna BUY a cuppa COFFEE for you.',
    why: '英文是重音計時語言，把 to / a / of / for 弱讀輕帶過去，聽者反而更容易抓住關鍵字（BUY / COFFEE）！'
  },
  remember: '關鍵字（名詞動詞）唸清楚，小字（to / for / of / and）輕滑成 /ə/，英文立刻變道地！'
};

window.MINDMAP_DATA['A2-55'] = {
  title: '動詞加 -ing 與 -ed 的拼字規則',
  center: 'Spelling Rules:\n-ing / -ed',
  core: '寫作與考試最怕拼錯字！只要記住「去 e、重複字尾、y 變 i」這三大口訣，動詞加 -ing 和 -ed 幾乎零失誤。',
  branches: [
    {
      title: '規則 1：一般動詞直接加 -ing / -ed',
      color: '#D9534F',
      examples: [
        { en: 'work → working / worked · play → playing / played', zh: '大多數動詞直接加字尾即可' },
        { en: 'watch → watching / watched · clean → cleaning / cleaned', zh: '字尾兩個子音或雙母音都不需重複字尾' }
      ],
      note: '像 rain（兩個母音 ai）、help（兩個子音 lp）都不重複字尾：raining / helped。'
    },
    {
      title: '規則 2：字尾不發音 e → 去 e 加 -ing / 加 -d',
      color: '#2980B9',
      examples: [
        { en: 'make → making · write → writing · come → coming', zh: '去 e 再加 -ing（不是 makeing！）' },
        { en: 'live → lived · love → loved · dance → danced', zh: '原本已有 e，過去式只要加 -d' }
      ],
      note: '例外：字尾 -ee（see → seeing、agree → agreeing）不去 e！'
    },
    {
      title: '規則 3：短母音＋單子音（CVC）→ 重複字尾',
      color: '#27AE60',
      examples: [
        { en: 'stop → stopping / stopped · plan → planning / planned', zh: '單音節短母音＋單子音 → 重複字尾再加' },
        { en: 'sit → sitting · run → running · swim → swimming', zh: '重複字尾是為了保護前面母音維持「短音」' }
      ],
      note: '字尾是 w / x / y 絕不重複（snowing、fixing、playing）。'
    },
    {
      title: '規則 4：雙音節字看「重音位置」',
      color: '#8E44AD',
      examples: [
        { en: '重音在後：begin → beginning · prefer → preferred', zh: '重音落在最後一個音節 → 要重複字尾！' },
        { en: '重音在前：open → opening / opened · visit → visited', zh: '重音在前面音節 → 不重複字尾（不寫 openned！）' }
      ],
      note: 'happen → happened、listen → listened 因為重音在第一音節，都不重複 n！'
    },
    {
      title: '規則 5：子音＋y → -ed 改 ied，-ing 保留 y！',
      color: '#E67E22',
      examples: [
        { en: 'study → studied / studying · cry → cried / crying', zh: '加 -ed 去 y 變 -ied；加 -ing 直接加！' },
        { en: 'play → played / playing · enjoy → enjoyed / enjoying', zh: '母音＋y（ay / oy / ey）一律不變 y' }
      ],
      note: '千萬記住：加 -ing 永遠不把 y 變 i（絕沒有 studiing！），只有加 -ed 才變 -ied。'
    },
    {
      title: '規則 6：字尾 -ie → 去 ie 改 y 再加 -ing',
      color: '#16A085',
      examples: [
        { en: 'lie → lying · die → dying · tie → tying', zh: '躺／說謊、死亡、綁 → 改 y 加 -ing' },
        { en: 'die → died · lie → lied (說謊) · tie → tied', zh: '加 -ed 時原本有 e，直接加 -d 就好' }
      ],
      note: '這三個字（lie / die / tie）是會考與多益拼字題的經典常客！'
    }
  ],
  mistake: {
    wrong: 'He stoped runing and openned the door while studiing.',
    right: 'He stopped running and opened the door while studying.',
    why: 'stop / run 是單音節 CVC 要重複字尾（stopped / running）；open 重音在前不重複（opened）；加 -ing 永遠保留 y（studying）。'
  },
  remember: '去 e 加 -ing；重音短母音＋單子音重複字尾（stop → stopped）；加 -ing 永留 y，ie 變 ying（lying / dying）！'
};
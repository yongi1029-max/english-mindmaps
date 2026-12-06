/**
 * B2 中高級 — 心智圖詳細資料（持續擴充區）
 */
window.MINDMAP_DATA = window.MINDMAP_DATA || {};

window.MINDMAP_DATA['B2-01'] = {
  title: '第三類條件句（Third Conditional）',
  center: 'Third\nConditional',
  core: '第三類條件句用來想像「過去如果當時不一樣，結果會怎樣」——事情已經發生且無法改變，常用來表達懊悔或慶幸。',
  branches: [
    {
      title: '基本句型',
      color: '#D9534F',
      examples: [
        { en: "If I'd known, I would have told you.", zh: '如果我當時知道，我就會告訴你了。' },
        { en: "If we had left earlier, we wouldn't have missed it.", zh: '要是我們早點出發，就不會錯過了。' }
      ],
      note: 'If + had + 過去分詞 (p.p.), 主詞 + would have + p.p.。'
    },
    {
      title: '表達懊悔',
      color: '#2980B9',
      examples: [
        { en: "If I'd studied harder, I'd have passed.", zh: '要是當時更用功，我就會及格了。' },
        { en: "If she hadn't been so rude, I'd have stayed.", zh: '要是她當時沒那麼沒禮貌，我就會留下來了。' }
      ],
      note: '口語常把 would have 弱讀成 /ˈwʊdəv/，但寫作不可寫成 would of。'
    },
    {
      title: '慶幸沒發生',
      color: '#27AE60',
      examples: [
        { en: "If the driver hadn't braked, he'd have hit us.", zh: '要是司機沒踩煞車，他就會撞上我們了。' },
        { en: "If you hadn't reminded me, I'd have forgotten.", zh: '要不是你提醒我，我早就忘了。' }
      ],
      note: '用否定條件（hadn\'t + p.p.）表達「幸好當時有…」。'
    },
    {
      title: '換用 could / might have',
      color: '#8E44AD',
      examples: [
        { en: "If you'd asked, I could have helped.", zh: '你當時要是開口問，我本來可以幫你的。' },
        { en: "If we'd taken a taxi, we might have made it.", zh: '要是當時搭計程車，我們說不定就趕上了。' }
      ],
      note: 'could have 表「本來有能力」；might have 表「本來有可能」。'
    },
    {
      title: "縮寫 'd 要小心區分",
      color: '#E67E22',
      examples: [
        { en: "If I'd (= had) seen it, I'd (= would) have said.", zh: '如果我當時有看到，我就會說了。' },
        { en: "If he'd phoned, I'd have picked him up.", zh: '要是他當時有打電話來，我就會去接他了。' }
      ],
      note: "在 If 子句裡的 'd 一定是 had；主句裡的 'd 一定是 would。"
    },
    {
      title: '正式倒裝（省略 if）',
      color: '#16A085',
      examples: [
        { en: 'Had I known, I would have come.', zh: '早知道的話，我就會來了。' },
        { en: 'Had they checked, they would have seen the error.', zh: '他們當時若是有檢查，就會發現那個錯誤。' }
      ],
      note: '把 had 搬到主詞前面即可省略 if，多益閱讀與正式商務寫作高頻出現！'
    }
  ],
  mistake: {
    wrong: 'If I knew it was your birthday, I would bring a cake.',
    right: 'If I had known it was your birthday, I would have brought a cake.',
    why: '中文「早知道就…」沒有時態變化，很多台灣人會誤用第二類條件句；只要是「過去已經結束的事」，兩邊都要退到 had + p.p. 與 would have + p.p.。'
  },
  remember: '過去的假設兩邊都帶完成式：If 那句 had + p.p.，主要子句 would have + p.p.。'
};

window.MINDMAP_DATA['B2-21'] = {
  title: '英式英文與美式英文',
  center: 'British vs.\nAmerican\nEnglish',
  core: '英式英文和美式英文互通無礙，但拼字、日常用字、文法與日期寫法都有規律差異，職場與旅遊一看就能辨識。',
  branches: [
    {
      title: '居家與飲食',
      color: '#D9534F',
      examples: [
        { en: 'We live in a flat on the third floor.', zh: '英式 flat ＝ 美式 apartment（公寓）' },
        { en: 'Can you take the rubbish out?', zh: '英式 rubbish ＝ 美式 trash / garbage（垃圾）' },
        { en: 'Would you like some crisps or biscuits?', zh: '英式 crisps / biscuits ＝ 美式 chips / cookies' }
      ],
      note: '英式 chips 指「薯條」（美式 French fries），點餐別搞混！'
    },
    {
      title: '交通與排隊',
      color: '#2980B9',
      examples: [
        { en: 'A lorry broke down on the motorway.', zh: '英式 lorry / motorway ＝ 美式 truck / highway' },
        { en: "There's a long queue at the ticket office.", zh: '英式 queue ＝ 美式 line（排隊）' },
        { en: "It's quicker to take the underground.", zh: '英式 underground / tube ＝ 美式 subway（地鐵）' }
      ],
      note: '加油站：英式 petrol station ＝ 美式 gas station；停車場：car park ＝ parking lot。'
    },
    {
      title: '拼字規律',
      color: '#27AE60',
      examples: [
        { en: "What's your favourite colour?", zh: '英式 -our（colour / honour）＝ 美式 -or（color / honor）' },
        { en: "Let's meet in the town centre.", zh: '英式 -re（centre / theatre）＝ 美式 -er（center / theater）' },
        { en: "Who's organising the party?", zh: '英式常用 -ise（organise）＝ 美式 -ize（organize）' }
      ],
      note: '同一份履歷或報告請保持拼字風格一致，不要英美混拼。'
    },
    {
      title: '文法細節',
      color: '#8E44AD',
      examples: [
        { en: 'Have you got a minute?', zh: '英式愛用 have got ＝ 美式多用 Do you have...?' },
        { en: "I've already had lunch, thanks.", zh: '英式常配現在完成式；美式口語常直接用過去式 I already had...' },
        { en: 'The team are playing really well.', zh: '英式集合名詞可用複數動詞；美式幾乎一律單數 The team is...' }
      ],
      note: '過去分詞：英式 got / learnt；美式 gotten / learned。'
    },
    {
      title: '時間與日期格式',
      color: '#E67E22',
      examples: [
        { en: 'What are you doing at the weekend?', zh: '英式 at the weekend ＝ 美式 on the weekend' },
        { en: 'The meeting is on 04/07.', zh: '英式日/月（7 月 4 日）≠ 美式月/日（4 月 7 日）！' }
      ],
      note: '跨國 Email 寫日期建議把月份拼出來（如 4 July / July 4），徹底避免誤會。'
    },
    {
      title: '樓層與日常說法',
      color: '#16A085',
      examples: [
        { en: 'Take the lift to the ground floor.', zh: '英式 lift（電梯）＝ 美式 elevator' },
        { en: "I'm going on holiday next week.", zh: '英式 holiday（度假）＝ 美式 vacation' },
        { en: 'Could we have the bill, please?', zh: '英式 bill（帳單）＝ 美式 check' }
      ],
      note: '英國的 ground floor ＝ 台灣與美國的 1 樓；英國的 first floor ＝ 台灣的 2 樓。'
    }
  ],
  mistake: {
    wrong: 'My flat in London is on the first floor, so there are no stairs.',
    right: 'My flat in London is on the ground floor, so there are no stairs.',
    why: '台灣跟美式一樣稱地面層為「一樓（first floor）」，但英式英文地面層是 ground floor，first floor 其實是「二樓」。'
  },
  remember: '台灣學美式居多，但國際職場兩套都會遇到：拼字選一套保持一致，日期拼出月份最安全。'
};


window.MINDMAP_DATA['B2-02'] = {
  title: '混合條件句（過去影響現在／現在影響過去）',
  center: 'Mixed\nConditionals',
  core: '混合條件句把第二類與第三類條件句混搭，用來連結「過去的選擇與現在的結果」或「現在的狀態與過去的結果」。',
  branches: [
    {
      title: '過去條件 → 現在結果',
      color: '#D9534F',
      examples: [
        { en: "If I had taken that job, I would live in Tokyo now.", zh: '如果我當初接了那份工作，我現在就住在東京了。' },
        { en: "If we hadn't missed the flight, we'd be on the beach right now.", zh: '要是我們當時沒錯過班機，現在就在沙灘上了。' }
      ],
      note: 'If + had + p.p. (第三類), 主詞 + would + 原形動詞 (第二類)，常配 now / today。'
    },
    {
      title: '現在狀態 → 過去結果',
      color: '#2980B9',
      examples: [
        { en: "If I spoke Japanese, I would have applied for that role.", zh: '如果我會說日文（現在能力），當時就會去應徵那個職位了。' },
        { en: "If he weren't so stubborn, he would have apologized yesterday.", zh: '要不是他個性這麼固執，他昨天早就道歉了。' }
      ],
      note: 'If + 過去簡單式 (第二類), 主詞 + would have + p.p. (第三類)，描述長期特質影響過去。'
    },
    {
      title: '過去沒做 → 現在持續後悔',
      color: '#27AE60',
      examples: [
        { en: "If she had saved more money, she wouldn't be in debt now.", zh: '要是她以前多存點錢，現在就不會負債了。' },
        { en: "If I had slept earlier last night, I wouldn't feel so tired today.", zh: '如果我昨晚早點睡，今天就不至於這麼累。' }
      ],
      note: '最常用於職場與日常檢討：過去的一個動作，造成此刻的狀態。'
    },
    {
      title: '替換 could / might 調整語氣',
      color: '#8E44AD',
      examples: [
        { en: "If you had listened to me, you could be relaxing right now.", zh: '你當時要是聽我的，現在就能輕鬆休息了。' },
        { en: "If I weren't afraid of heights, I might have tried skydiving.", zh: '要不是我怕高，我當時說不定就去跳傘了。' }
      ],
      note: 'would 表「一定會」、could 表「本來能夠」、might 表「說不定會」。'
    },
    {
      title: '時間副詞是關鍵線索',
      color: '#E67E22',
      examples: [
        { en: "If he had graduated in 2020, he would be a senior manager today.", zh: '如果他 2020 年畢業，今天已經是資深經理了。' },
        { en: "If I were richer, I would have bought that house last year.", zh: '如果我更有錢，我去年就買下那棟房子了。' }
      ],
      note: '多益與學測題目常靠 now / today / yesterday / last year 判斷是否該用混合條件句。'
    },
    {
      title: '正式倒裝寫法',
      color: '#16A085',
      examples: [
        { en: "Had we invested earlier, we would own a bigger market share now.", zh: '我們當初若提早投資，現在就能擁有更大的市占率。' },
        { en: "Were she more organized, she wouldn't have lost the contract.", zh: '她若平時更有條理，就不會弄丟那份合約了。' }
      ],
      note: '省略 if 時，把 Had 或 Were 移至主詞前，常見於商業分析與報告。'
    }
  ],
  mistake: {
    wrong: "If I had studied medicine, I would have been a doctor now.",
    right: "If I had studied medicine, I would be a doctor now.",
    why: '句尾有 now 表示結果發生在「現在」，主句應該用 would + 原形動詞（would be），而不是表過去結果的 would have been。'
  },
  remember: '看時間點配對：條件看當時（had + p.p.）或現在特質（過去式），結果看現在（would + V）或過去（would have + p.p.）。'
};

window.MINDMAP_DATA['B2-03'] = {
  title: '未來完成式與未來進行式',
  center: 'Future Perfect\n& Continuous',
  core: '未來進行式（will be + V-ing）強調未來某刻「正在進行中」；未來完成式（will have + p.p.）強調未來某期限前「已經完成」。',
  branches: [
    {
      title: '未來進行式：某刻正在做',
      color: '#D9534F',
      examples: [
        { en: "This time tomorrow, I'll be flying to London.", zh: '明天這個時候，我正搭飛機前往倫敦。' },
        { en: "Don't call at 8 p.m.; we'll be having dinner.", zh: '晚上八點別打來，我們那時候正在吃晚餐。' }
      ],
      note: '句型：will be + V-ing，常搭配 at this time tomorrow / at 3 p.m. next Monday。'
    },
    {
      title: '未來進行式：禮貌詢問計畫',
      color: '#2980B9',
      examples: [
        { en: "Will you be using the conference room this afternoon?", zh: '你今天下午會用到會議室嗎？' },
        { en: "Will you be passing by the post office on your way home?", zh: '你回家路上會經過郵局嗎？' }
      ],
      note: '比 Will you use...? 更客氣、沒有催促感，職場借物或確認行程超好用。'
    },
    {
      title: '未來完成式：期限前已完成',
      color: '#27AE60',
      examples: [
        { en: "By Friday, we will have finished the quarterly report.", zh: '到週五以前，我們就會完成季報了。' },
        { en: "By the time you arrive, the meeting will have started.", zh: '等你抵達的時候，會議就已經開始了。' }
      ],
      note: '句型：will have + p.p.，必備線索詞是 by + 未來時間 / by the time + 現在式。'
    },
    {
      title: '未來完成進行式：累積滿多久',
      color: '#8E44AD',
      examples: [
        { en: "Next month, I will have been working here for five years.", zh: '下個月我就滿在這裡工作五年了。' },
        { en: "By 6 p.m., they will have been negotiating for four hours.", zh: '到傍晚六點，他們就已經連續談判四小時了。' }
      ],
      note: '強調動作持續到未來某個時間點「已經進行了多久」，常配 for + 一段時間。'
    },
    {
      title: '兩者對比：進行 vs. 完成',
      color: '#E67E22',
      examples: [
        { en: "At 10 a.m., I'll be writing the proposal.", zh: '上午十點時，我正在寫提案（進行中）。' },
        { en: "By 10 a.m., I'll have written the proposal.", zh: '上午十點前，我就會寫完提案（已完成）。' }
      ],
      note: '看介系詞分辨：at + 時間點多用進行式；by + 截止時間多用完成式。'
    },
    {
      title: '時間子句不能用 will',
      color: '#16A085',
      examples: [
        { en: "By the time the client calls, we will have fixed the bug.", zh: '在客戶打來之前，我們就會修好這個錯誤。' },
        { en: "When you get home, I'll be cooking pasta.", zh: '你回到家的時候，我應該正在煮義大利麵。' }
      ],
      note: 'by the time / when / before 引導的時間子句，一律用現在簡單式代替未來式。'
    }
  ],
  mistake: {
    wrong: "By next June, I will finish my master's degree.",
    right: "By next June, I will have finished my master's degree.",
    why: '看到「By + 未來時間（在……之前就已經完成）」，英文習慣用未來完成式 will have + p.p. 來強調完成狀態。'
  },
  remember: '未來某刻正在做用 will be + V-ing；看到 by 截止時間就用 will have + p.p.。'
};

window.MINDMAP_DATA['B2-04'] = {
  title: '過去完成進行式（had been + V-ing）',
  center: 'Past Perfect\nContinuous',
  core: '過去完成進行式用來描述「在過去某個時間點之前，已經持續進行了一段時間」的動作，強調過程、持續性或造成過去某狀態的原因。',
  branches: [
    {
      title: '基本結構',
      color: '#D9534F',
      examples: [
        { en: "I had been waiting for an hour before the bus arrived.", zh: '公車來之前，我已經等了一個小時。' },
        { en: "She hadn't been sleeping well before the exam.", zh: '考試前她一直都沒睡好。' }
      ],
      note: '所有主詞一律用 had been + V-ing；疑問句把 Had 移到句首。'
    },
    {
      title: '強調過去動作的持續時間',
      color: '#2980B9',
      examples: [
        { en: "They had been negotiating for weeks before signing the deal.", zh: '在簽約之前，他們已經談判了好幾週。' },
        { en: "How long had you been living in Taipei before you moved?", zh: '你搬家之前在台北住了多久？' }
      ],
      note: '常搭配 for + 一段時間、since + 過去時間點、before / when + 過去式。'
    },
    {
      title: '解釋過去某個結果的原因',
      color: '#27AE60',
      examples: [
        { en: "His eyes were red because he had been staring at the screen all day.", zh: '他眼睛紅紅的，因為他整天都在盯著螢幕。' },
        { en: "The streets were wet; it had been raining all night.", zh: '街道濕漉漉的，因為下了一整晚的雨。' }
      ],
      note: '當下結果是過去式（were red / were wet），背後持續的原因就用 had been + V-ing。'
    },
    {
      title: '對比：過去完成式 vs. 進行式',
      color: '#8E44AD',
      examples: [
        { en: "She had written three reports by noon.", zh: '中午前她已經寫完三份報告（強調數量與結果）。' },
        { en: "She had been writing reports all morning.", zh: '她整個早上都在寫報告（強調持續過程）。' }
      ],
      note: '提到「幾次、幾份」等明確次數或數量時，用過去完成式 had + p.p.，不用進行式。'
    },
    {
      title: '對比：過去進行式 vs. 完成進行式',
      color: '#E67E22',
      examples: [
        { en: "When I called, he was jogging in the park.", zh: '我打給他時，他正在公園慢跑（只講當時瞬間）。' },
        { en: "When I called, he had been jogging for 40 minutes.", zh: '我打給他時，他已經跑了 40 分鐘（強調累積時間）。' }
      ],
      note: '一出現「已經做了多久（for 40 minutes）」，就要從 was + V-ing 升級成 had been + V-ing。'
    },
    {
      title: '狀態動詞不放進行式',
      color: '#16A085',
      examples: [
        { en: "We had known each other for ten years before starting the company.", zh: '創業前我們已經認識十年了。' },
        { en: "She had owned that car since 2015.", zh: '她從 2015 年起就擁有那輛車了。' }
      ],
      note: 'know、own、believe、like 等靜態動詞沒有進行式，改用過去完成式 had + p.p.。'
    }
  ],
  mistake: {
    wrong: "When the manager arrived, we were waiting for two hours.",
    right: "When the manager arrived, we had been waiting for two hours.",
    why: '因為後面有 for two hours 表示「在經理抵達前已經持續等了兩小時」，必須用過去完成進行式，不能只用過去進行式。'
  },
  remember: '過去某件事發生前「已經持續做了一陣子」，就用 had been + V-ing。'
};

window.MINDMAP_DATA['B2-05'] = {
  title: '過去推測情態動詞（must have / can\'t have / might have）',
  center: 'Past Modals\nof Deduction',
  core: '用「情態動詞 + have + p.p.」對過去已經發生的事做邏輯推理，從幾乎確定（must have）到不可能（can\'t have）都有精準語氣。',
  branches: [
    {
      title: 'must have + p.p.（當時一定…）',
      color: '#D9534F',
      examples: [
        { en: "She didn't reply; she must have been in a meeting.", zh: '她沒回覆，當時一定在開會。' },
        { en: "You must have worked really hard to finish on time.", zh: '你當時一定非常努力才準時完成的。' }
      ],
      note: '根據現有證據做出「90% 以上肯定」的合理推測。'
    },
    {
      title: "can't / couldn't have + p.p.（當時不可能…）",
      color: '#2980B9',
      examples: [
        { en: "He can't have stolen the file; he wasn't even in the office.", zh: '他不可能偷了檔案，他那天根本不在辦公室。' },
        { en: "You couldn't have seen Tom yesterday—he's in Japan.", zh: '你昨天不可能看到湯姆，他在日本。' }
      ],
      note: '表達「邏輯上絕不可能」，切記不可用 mustn\'t have！'
    },
    {
      title: 'might / may / could have + p.p.（當時也許…）',
      color: '#27AE60',
      examples: [
        { en: "I can't find my keys; I might have left them at work.", zh: '我找不到鑰匙，也許忘在公司了。' },
        { en: "The package could have been delayed by the typhoon.", zh: '包裹可能是因為颱風而延誤了。' }
      ],
      note: '表示「約 30–50% 的可能性」，不確定但合理。'
    },
    {
      title: 'might not / may not have + p.p.（也許沒有…）',
      color: '#8E44AD',
      examples: [
        { en: "They may not have received our updated quote yet.", zh: '他們也許還沒收到我們更新後的報價單。' },
        { en: "He might not have noticed the typo in the email.", zh: '他可能沒有注意到信裡的錯字。' }
      ],
      note: '否定推測「也許沒做」用 might not / may not have；couldn\'t have 則是「絕不可能」。'
    },
    {
      title: '推測當時正在進行（have been + V-ing）',
      color: '#E67E22',
      examples: [
        { en: "He didn't hear the doorbell; he must have been wearing headphones.", zh: '他沒聽到門鈴，當時一定正戴著耳機。' },
        { en: "She might have been driving when you called.", zh: '你打電話時她可能正在開車。' }
      ],
      note: '想強調過去那個瞬間「正處於進行狀態」，就用 modal + have been + V-ing。'
    },
    {
      title: '區分：should have（後悔）vs. must have（推測）',
      color: '#16A085',
      examples: [
        { en: "I should have backed up the data before updating.", zh: '我更新前早該備份資料的（遺憾／責備）。' },
        { en: "Someone must have deleted the folder by accident.", zh: '一定是有人不小心刪除了資料夾（推測）。' }
      ],
      note: '兩者結構很像，但 must/can\'t/might have 是「推理真相」，should have 是「馬後炮／責怪」。'
    }
  ],
  mistake: {
    wrong: "He mustn't have forgotten the meeting; it's on his calendar.",
    right: "He can't have forgotten the meeting; it's on his calendar.",
    why: 'must 的否定推測不是 mustn\'t！要表達「當時不可能」，英文一律用 can\'t have + p.p. 或 couldn\'t have + p.p.。'
  },
  remember: '推測過去四個等級：must have（一定）、might/could have（也許）、may not have（也許沒）、can\'t have（絕不可能）。'
};

window.MINDMAP_DATA['B2-06'] = {
  title: '被動語態進階（It is said that / be believed to）',
  center: 'Advanced\nPassive\nStructures',
  core: '新聞報導、商業分析與學術寫作常用「非人稱被動」來客觀引述外界看法，不需點出消息來源，語氣更專業中立。',
  branches: [
    {
      title: '句型一：It is + p.p. + that 子句',
      color: '#D9534F',
      examples: [
        { en: "It is widely believed that remote work boosts productivity.", zh: '外界普遍認為遠距工作能提升生產力。' },
        { en: "It was reported that the merger had been postponed.", zh: '據報導，這起併購案已經延期。' }
      ],
      note: '最安全的萬用結構，常見動詞：say、believe、think、report、expect、estimate。'
    },
    {
      title: '句型二：主詞 + be + p.p. + to V（現在／未來）',
      color: '#2980B9',
      examples: [
        { en: "The new chip is expected to launch next quarter.", zh: '這款新晶片預計將於下一季推出。' },
        { en: "She is considered to be the best candidate for the job.", zh: '她被認為是這份工作的最佳人選。' }
      ],
      note: '把真正的主角拉到句首，後面直接接 to + 原形動詞，句子更精煉。'
    },
    {
      title: '表過去事件：to have + p.p.',
      color: '#27AE60',
      examples: [
        { en: "The company is said to have lost millions last year.", zh: '據說該公司去年虧損了數百萬。' },
        { en: "He is believed to have left the country two days ago.", zh: '外界相信他兩天前就已經離境了。' }
      ],
      note: '當動作發生在「報導／認為之前」，不定詞必須改用完成式 to have + p.p.。'
    },
    {
      title: '表正在進行：to be + V-ing',
      color: '#8E44AD',
      examples: [
        { en: "The CEO is rumored to be planning a major restructuring.", zh: '傳聞執行長正在籌劃大規模重組。' },
        { en: "The suspects are thought to be hiding near the border.", zh: '嫌犯據信正躲藏在邊境附近。' }
      ],
      note: '強調外界推測某人「此刻正在做某事」，用 to be + V-ing。'
    },
    {
      title: '被動搭配被動：to be + p.p.',
      color: '#E67E22',
      examples: [
        { en: "The policy is expected to be approved by Friday.", zh: '這項政策預計在週五前獲得批准。' },
        { en: "The painting is believed to have been stolen in 1998.", zh: '這幅畫據信是在 1998 年遭竊的。' }
      ],
      note: '主詞若同時是動作的承受者，不定詞裡面也要用被動（to be p.p. / to have been p.p.）。'
    },
    {
      title: '多益與新聞高頻動詞清單',
      color: '#16A085',
      examples: [
        { en: "Costs are estimated to rise by 8% this year.", zh: '成本估計今年將上漲 8%。' },
        { en: "The suspect is alleged to have forged the documents.", zh: '嫌犯被指控偽造了這些文件。' }
      ],
      note: 'be alleged to（被指控）、be rumored to（傳聞）、be estimated to（估計）常考。'
    }
  ],
  mistake: {
    wrong: "He is said that he speaks five languages.",
    right: "It is said that he speaks five languages. / He is said to speak five languages.",
    why: 'It is said 才能接 that 子句；一旦把「人（He）」當主詞，後面就要改成 to + 原形動詞，不能再接 that。'
  },
  remember: '虛主詞 It 配 that 子句；真人當主詞配 to V（過去事件配 to have + p.p.）。'
};

window.MINDMAP_DATA['B2-07'] = {
  title: 'have / get something done（請人做某事）',
  center: 'have / get\nsomething done',
  core: '當你不是自己動手，而是「花錢請專業人士處理」或「遭遇某件倒楣事」時，英文用 have / get + 受詞 + 過去分詞（p.p.）。',
  branches: [
    {
      title: '請專人服務（最核心用法）',
      color: '#D9534F',
      examples: [
        { en: "I need to have my laptop repaired before the trip.", zh: '我出差前得拿筆電去給人修。' },
        { en: "She had her hair cut at a new salon yesterday.", zh: '她昨天去一家新髮廊剪了頭髮。' }
      ],
      note: '受詞（laptop / hair）是「被修理／被剪」，所以後面一定要放過去分詞（p.p.）。'
    },
    {
      title: 'get something done（較口語／強調辦妥）',
      color: '#2980B9',
      examples: [
        { en: "We should get the contract reviewed by legal.", zh: '我們應該請法務審一下這份合約。' },
        { en: "I finally got my air conditioner fixed.", zh: '我終於把冷氣找人修好了。' }
      ],
      note: 'get 比 have 口語自然，也常帶有一種「費了一番功夫終於搞定」的語氣。'
    },
    {
      title: '搭配各種時態與助動詞',
      color: '#27AE60',
      examples: [
        { en: "We're having our office renovated this month.", zh: '我們這個月正在裝修辦公室。' },
        { en: "You should have your eyes checked once a year.", zh: '你應該每年去檢查一次眼睛。' }
      ],
      note: '時態完全由 have / get 來變化，後面的 p.p. 永遠不動。'
    },
    {
      title: '表示「遭遇不幸或意外」',
      color: '#8E44AD',
      examples: [
        { en: "He had his wallet stolen on the subway.", zh: '他在地鐵上被偷了皮夾。' },
        { en: "We had our flight canceled due to the storm.", zh: '我們的班機因為暴風雨被取消了。' }
      ],
      note: '這時不是「花錢請人偷」，而是表示主詞「經歷了某件不想要的被動事件」。'
    },
    {
      title: '親自做 vs. 請人做的差別',
      color: '#E67E22',
      examples: [
        { en: "I washed my car this morning.", zh: '我今天早上自己洗了車。' },
        { en: "I had my car washed this morning.", zh: '我今天早上送車去給別人洗了。' }
      ],
      note: '台灣學習者常說 I cut my hair（聽起來像自己拿剪刀剪），正確應說 I had my hair cut。'
    },
    {
      title: '對比：have sb do vs. have sth done',
      color: '#16A085',
      examples: [
        { en: "I'll have my assistant send you the slides.", zh: '我會請我助理把簡報寄給你（受詞是人 → 原形 V）。' },
        { en: "I'll have the slides sent to you by noon.", zh: '我會在中午前請人把簡報寄給你（受詞是物 → p.p.）。' }
      ],
      note: '看受詞是「主動做的人」還是「被處理的事物」，就能秒選原形動詞或 p.p.。'
    }
  ],
  mistake: {
    wrong: "I need to repair my teeth at the dentist tomorrow.",
    right: "I need to have my teeth checked / fixed at the dentist tomorrow.",
    why: '看牙醫、剪頭髮、修車都不是自己動手，直接用動詞會變成「自己幫自己修牙齒」，應改用 have / get + 物 + p.p.。'
  },
  remember: '請人代勞就套公式：have / get + 東西 + p.p.，語序千萬別寫成 have done something。'
};

window.MINDMAP_DATA['B2-08'] = {
  title: '假設語氣建議動詞（suggest / insist / recommend + (should) V）',
  center: 'Subjunctive\nMood',
  core: '當主句動詞或形容詞表達「建議、要求、堅持、必要」時，後面的 that 子句一律使用「(should) + 原形動詞」，不分人稱與時態！',
  branches: [
    {
      title: '核心句型與原形動詞',
      color: '#D9534F',
      examples: [
        { en: "I suggest that he review the budget before Friday.", zh: '我建議他在週五前重新檢視預算。' },
        { en: "The doctor recommended that she take a week off.", zh: '醫生建議她請假休息一週。' }
      ],
      note: '注意 he review、she take 都不能加 s，也不能變過去式，因為前面省略了 should！'
    },
    {
      title: '常見「建議／要求」動詞',
      color: '#2980B9',
      examples: [
        { en: "The client insisted that we sign the NDA immediately.", zh: '客戶堅持我們立刻簽署保密協議。' },
        { en: "Management demanded that every department cut costs.", zh: '管理層要求每個部門削減開支。' }
      ],
      note: '高頻動詞：suggest、recommend、insist、demand、propose、request、advise、urge。'
    },
    {
      title: '常見「重要／必要」形容詞',
      color: '#27AE60',
      examples: [
        { en: "It is essential that everyone arrive on time.", zh: '每個人務必準時抵達，這非常關鍵。' },
        { en: "It is vital that the password be changed regularly.", zh: '定期更換密碼是至關重要的。' }
      ],
      note: '高頻形容詞：essential、important、vital、necessary、urgent、imperative、advisable。'
    },
    {
      title: '否定與被動怎麼變？',
      color: '#8E44AD',
      examples: [
        { en: "She requested that he not be informed yet.", zh: '她要求先不要通知他。' },
        { en: "We recommend that the software be updated tonight.", zh: '我們建議今晚就更新這套軟體。' }
      ],
      note: '否定直接在原形動詞前加 not（不加 don\'t / doesn\'t）；被動一律用 be + p.p.。'
    },
    {
      title: '美式 vs. 英式風格差異',
      color: '#E67E22',
      examples: [
        { en: "I suggest that she apply for the grant.", zh: '美式商務與多益最愛省略 should，直接用原形。' },
        { en: "I suggest that she should apply for the grant.", zh: '英式較常保留 should，文法同樣完全正確。' }
      ],
      note: '看到題目選項出現原形 be 或不加 s 的第三人稱動詞，往往就是考假設語氣！'
    },
    {
      title: '小心 suggest 不能接 sb to V',
      color: '#16A085',
      examples: [
        { en: "I suggest taking the high-speed rail.", zh: '我建議搭高鐵（suggest + V-ing）。' },
        { en: "I suggest that you take the high-speed rail.", zh: '我建議你搭高鐵（suggest + that 子句）。' }
      ],
      note: 'advise / ask 可接 sb to V，但 suggest / recommend 絕對不能說 suggest you to go。'
    }
  ],
  mistake: {
    wrong: "The manager insisted that John attends the meeting and doesn't leave early.",
    right: "The manager insisted that John attend the meeting and not leave early.",
    why: 'insist 後面的 that 子句屬於假設語氣，必須用原形動詞（attend），否定用 not + 原形（not leave），不可加 s 或 doesn\'t。'
  },
  remember: '「建議要求有必要」的 that 子句，心中默念省略了 should：一律原形、否定直接加 not、被動用 be + p.p.。'
};

window.MINDMAP_DATA['B2-09'] = {
  title: "it's high time / would rather 的過去式假設",
  center: "would rather\n& It's time",
  core: '英文用「退一步的過去式」來表達委婉偏好（would rather）或催促該行動了（It\'s high time）——雖然講的是現在或未來，動詞卻用過去式！',
  branches: [
    {
      title: "It's (high / about) time + 過去式",
      color: '#D9534F',
      examples: [
        { en: "It's high time we updated our website.", zh: '我們早就該更新網站了！' },
        { en: "It's about time he took responsibility for his mistakes.", zh: '他也差不多該為自己的錯誤負責了。' }
      ],
      note: '加上 high 或 about 帶有「已經拖太久、早該做了」的催促或微抱怨語氣。'
    },
    {
      title: "區分：It's time to V（單純該做了）",
      color: '#2980B9',
      examples: [
        { en: "It's time to leave for the airport.", zh: '該出發去機場了（中性提醒）。' },
        { en: "It's time for us to wrap up the session.", zh: '我們該結束這場會議了。' }
      ],
      note: 'It\'s time (for sb) to V 語氣中性；接主詞＋過去式則更有「早就該做而還沒做」的感覺。'
    },
    {
      title: 'would rather + 原形（同一主詞）',
      color: '#27AE60',
      examples: [
        { en: "I'd rather work from home today.", zh: '我今天寧願在家工作。' },
        { en: "I'd rather not discuss this over email.", zh: '我寧願不要在 Email 裡討論這件事。' }
      ],
      note: '當主詞是同一個人時，would rather 後直接接原形動詞；否定是 would rather not + V。'
    },
    {
      title: 'would rather + 別人 + 過去式（現在／未來）',
      color: '#8E44AD',
      examples: [
        { en: "I'd rather you didn't share this draft yet.", zh: '我希望你先不要分享這份草稿。' },
        { en: "Would you rather we met on Thursday instead?", zh: '你會比較希望我們改約週四見面嗎？' }
      ],
      note: '希望「別人」做或不做某事（現在／未來），子句動詞退成過去簡單式，語氣委婉有禮。'
    },
    {
      title: 'would rather + 別人 + had + p.p.（過去）',
      color: '#E67E22',
      examples: [
        { en: "I'd rather you had told me the truth yesterday.", zh: '我寧願你昨天就告訴我實話。' },
        { en: "She'd rather they hadn't canceled the event.", zh: '她真希望他們當時沒有取消活動。' }
      ],
      note: '對「已經發生的過去」表示早知道不希望那樣，子句動詞退到過去完成式 had + p.p.。'
    },
    {
      title: '表達偏好對比：would rather A than B',
      color: '#16A085',
      examples: [
        { en: "I'd rather take the train than drive in heavy traffic.", zh: '我寧願搭火車，也不想在塞車時開車。' },
        { en: "He'd rather spend less than compromise on quality.", zh: '他寧可多花時間找方案，也不願在品質上妥協。' }
      ],
      note: 'than 前後結構需對稱（兩邊都用原形動詞），不可接 to V。'
    }
  ],
  mistake: {
    wrong: "I'd rather you don't smoke in the office.",
    right: "I'd rather you didn't smoke in the office.",
    why: 'would rather 後面接「另一個主詞（you）」表現在或未來的希望時，必須用過去式假設（didn\'t smoke），不是現在式 don\'t。'
  },
  remember: "It's high time 和 would rather 接「別人」時，講現在用過去式、講過去用 had + p.p.。"
};

window.MINDMAP_DATA['B2-10'] = {
  title: '條件句替代詞：unless、provided that、as long as、in case',
  center: 'Conditionals\nwithout if',
  core: 'B2 寫作與職場溝通不只會用 if！善用 unless、provided that、as long as、in case 能讓條件關係更精準專業。',
  branches: [
    {
      title: 'unless（除非＝if ... not）',
      color: '#D9534F',
      examples: [
        { en: "We'll launch on Monday unless we find a major bug.", zh: '除非發現重大錯誤，否則我們週一就會上線。' },
        { en: "You won't improve unless you practice regularly.", zh: '除非你規律練習，否則不會進步。' }
      ],
      note: 'unless 本身已含否定意味，子句裡不要再重複加 not！'
    },
    {
      title: 'provided (that) / providing（前提是）',
      color: '#2980B9',
      examples: [
        { en: "We can offer a 10% discount, provided that you order 500 units.", zh: '前提是你們訂購 500 組，我們就能提供九折優惠。' },
        { en: "Providing the weather holds, the outdoor event will go ahead.", zh: '只要天氣維持穩定，戶外活動就會如期舉行。' }
      ],
      note: '語氣正式，特別適合合約條款、商務談判與多益閱讀。'
    },
    {
      title: 'as long as / so long as（只要）',
      color: '#27AE60',
      examples: [
        { en: "You can work remotely as long as you meet your deadlines.", zh: '只要你準時交件，就可以遠距工作。' },
        { en: "I don't mind where we eat, as long as it's nearby.", zh: '我不介意吃哪裡，只要在附近就好。' }
      ],
      note: '口語與書面都超自然，強調「唯一需要滿足的底線條件」。'
    },
    {
      title: 'in case（以防萬一）',
      color: '#8E44AD',
      examples: [
        { en: "Save a backup copy in case the system crashes.", zh: '存一份備份，以防系統當機。' },
        { en: "Take my number in case you need any help.", zh: '留一下我的號碼，以防你需要幫忙。' }
      ],
      note: 'in case 表「提前預防」，與 if 不同：不是等當機才存，而是「先存起來以防當機」。'
    },
    {
      title: 'on condition that（以…為條件）',
      color: '#E67E22',
      examples: [
        { en: "He agreed to invest on condition that he gets a board seat.", zh: '他同意投資，條件是獲得一個董事席次。' },
        { en: "We'll waive the fee on condition that payment arrives today.", zh: '只要今天付款，我們就免收這筆手續費。' }
      ],
      note: '比 provided that 更正式嚴謹，常見於法律與正式協議。'
    },
    {
      title: 'suppose / assuming (that)（假設）',
      color: '#16A085',
      examples: [
        { en: "Suppose the client rejects our offer—what's Plan B?", zh: '假設客戶拒絕我們的報價，備案是什麼？' },
        { en: "Assuming that sales stay steady, we'll break even by Q4.", zh: '假設銷售維持穩定，我們第四季就能損益兩平。' }
      ],
      note: '和 if 一樣，這些條件替代詞引導未來條件時，子句動詞都用現在簡單式（不加 will）。'
    }
  ],
  mistake: {
    wrong: "Take an umbrella if it rains. / Don't call me unless you don't need help.",
    right: "Take an umbrella in case it rains. / Don't call me unless you need help.",
    why: '「預先帶傘以防下雨」要用 in case（用 if 會變成等下雨了才帶）；unless 已含否定，後面不能再加 don\'t。'
  },
  remember: 'unless＝除非（不重複否定）；as long as／provided that＝只要前提滿足；in case＝提前防範以防萬一。'
};

window.MINDMAP_DATA['B2-11'] = {
  title: '分詞構句進階（Having + p.p. 與獨立分詞）',
  center: 'Advanced\nParticiple\nClauses',
  core: '進階分詞構句能把冗長的子句濃縮成俐落句型：用 Having + p.p. 強調先後順序，用獨立分詞處理前後主詞不同的情況。',
  branches: [
    {
      title: 'Having + p.p.（做完 A 之後，接著 B）',
      color: '#D9534F',
      examples: [
        { en: "Having finished the report, she left the office early.", zh: '寫完報告後，她就提早離開辦公室了。' },
        { en: "Having lived in Taipei for years, I know the MRT well.", zh: '在台北住了好幾年，我對捷運非常熟。' }
      ],
      note: '當分詞動作「明顯早於」主句動作完成，就用完成分詞 Having + p.p.。'
    },
    {
      title: 'Having been + p.p.（被…之後）',
      color: '#2980B9',
      examples: [
        { en: "Having been warned twice, he finally arrived on time.", zh: '被警告過兩次之後，他終於準時到了。' },
        { en: "Having been rejected once, the proposal was revised.", zh: '提案先前被退回一次後，已經重新修訂。' }
      ],
      note: '表示「已經被動完成某事」，語氣精煉，常見於商業新聞與報告。'
    },
    {
      title: '否定分詞（Not 放最前面）',
      color: '#27AE60',
      examples: [
        { en: "Not knowing the client's name, I checked the email thread.", zh: '因為不知道客戶名字，我查了一下往來信件。' },
        { en: "Not having received a reply, we sent a follow-up.", zh: '因為還沒收到回覆，我們寄了一封追蹤信。' }
      ],
      note: '否定一律把 Not 直接放在分詞或 Having 的最前面。'
    },
    {
      title: '獨立分詞構句（前後主詞不同）',
      color: '#8E44AD',
      examples: [
        { en: "Weather permitting, we'll hold the picnic outdoors.", zh: '如果天氣允許，我們就在戶外野餐。' },
        { en: "The meeting having ended, everyone returned to their desks.", zh: '會議結束後，大家各自回到座位。' }
      ],
      note: '前後主詞不同時，不可省略分詞的主詞（如 Weather / The meeting），要保留在前面。'
    },
    {
      title: '固定獨立分詞慣用語',
      color: '#E67E22',
      examples: [
        { en: "Generally speaking, B2 learners read news comfortably.", zh: '一般來說，B2 學習者能順暢閱讀新聞。' },
        { en: "Judging from the data, demand will peak in December.", zh: '從數據判斷，需求會在十二月達到高峰。' }
      ],
      note: 'Frankly speaking、Strictly speaking、Considering... 都是不需跟主詞一致的固定片語。'
    },
    {
      title: '避免懸垂分詞（主詞必須對得上）',
      color: '#16A085',
      examples: [
        { en: "Walking down the street, I noticed a new café.", zh: '走在街上時，我注意到一家新咖啡廳（正確：主詞是 I）。' },
        { en: "Built in 1920, the building is now a museum.", zh: '建於 1920 年，這棟建築現在是一座博物館（正確：主詞是 building）。' }
      ],
      note: '逗號後面緊接的主詞，必須就是執行（或承受）前面分詞動作的那個對象！'
    }
  ],
  mistake: {
    wrong: "Having finished the presentation, the audience applauded loudly.",
    right: "Having finished the presentation, the speaker received loud applause.",
    why: '「做完簡報」的是講者，不是觀眾！逗號後若放 the audience，會變成「觀眾做完簡報後鼓掌」，造成懸垂修飾語錯誤。'
  },
  remember: '先發生用 Having + p.p.，否定 Not 放句首，逗號後主詞一定要跟分詞對得上！'
};

window.MINDMAP_DATA['B2-12'] = {
  title: '強調助動詞 do / does / did 與反身強調',
  center: 'Emphatic\ndo / does / did',
  core: '在肯定句裡故意加上 do / does / did，或在名詞後加反身代名詞（myself / itself），能自然加重語氣、反駁誤解或展現誠意。',
  branches: [
    {
      title: '肯定句加 do / does / did 強調',
      color: '#D9534F',
      examples: [
        { en: "I do appreciate your help on this project.", zh: '我真的很感謝你在這個專案上的幫忙。' },
        { en: "She does know how to handle difficult clients.", zh: '她確實很懂得應付難搞的客戶。' }
      ],
      note: '加上助動詞後，後面的主要動詞一定要還原成原形（does know / did send）。'
    },
    {
      title: '反駁對方誤解（真的有！）',
      color: '#2980B9',
      examples: [
        { en: "A: You didn't send the file. B: I did send it—check your spam folder!", zh: 'A：你沒寄檔案。B：我真的有寄！你看一下垃圾信箱！' },
        { en: "We did test the feature before releasing it.", zh: '我們上線前確實有測試過這項功能。' }
      ],
      note: '口說時要把重音放在 do / does / did 上，語氣立刻有「其實真的有」的對比力道。'
    },
    {
      title: '祈使句加 Do 表熱情邀請或懇求',
      color: '#27AE60',
      examples: [
        { en: "Do come in and take a seat!", zh: '快請進來坐吧！' },
        { en: "Do let me know if you need anything else.", zh: '如果還需要任何協助，請務必告訴我。' }
      ],
      note: '商務 Email 結尾用 Do let me know... 既禮貌又展現積極度。'
    },
    {
      title: '反身代名詞強調「本人／親自」',
      color: '#8E44AD',
      examples: [
        { en: "The CEO himself attended the product launch.", zh: '執行長本人親自出席了產品發表會。' },
        { en: "I checked every single figure myself.", zh: '每一個數字都是我親自核對的。' }
      ],
      note: '反身代名詞可緊接在名詞後面，或放在句尾，拿掉後句子文法依然完整。'
    },
    {
      title: '強調事物本身（itself）',
      color: '#E67E22',
      examples: [
        { en: "The proposal itself is solid, but the timeline is too tight.", zh: '提案本身很紮實，但時程太趕了。' },
        { en: "The city itself is quiet, though the suburbs are busy.", zh: '市區本身很安靜，雖然郊區很熱鬧。' }
      ],
      note: '常用來做「雖然本身不錯，但是…」的對比轉折，在會議評論時非常好用。'
    },
    {
      title: '注意：be 動詞與情態動詞不加 do',
      color: '#16A085',
      examples: [
        { en: "It IS a great idea, honestly.", zh: '這真的是一個很棒的主意（直接重讀 IS）。' },
        { en: "I CAN finish it by five.", zh: '我真的能在五點前完成（直接重讀 CAN）。' }
      ],
      note: '強調助動詞 do / does / did 只用於一般動詞；遇到 be 動詞或 can/will 時，直接靠重音或 really 強調。'
    }
  ],
  mistake: {
    wrong: "He did went to the conference last week.",
    right: "He did go to the conference last week.",
    why: 'did 已經承擔了過去式，後面的動詞必須改回原形 go，不能再寫成過去式 went。'
  },
  remember: '一般動詞肯定句加 do / does / did + 原形表「真的、確實」；反身代名詞放名詞後或句尾表「親自／本身」。'
};


window.MINDMAP_DATA['B2-13'] = {
  title: '名詞子句當主詞與受詞（What / Whether / That）',
  center: 'Noun\nClauses',
  core: '名詞子句把整個句子包裝成「一個大名詞」，用來當主詞、受詞或補語，重點是「直述句語序」與「當主詞時動詞用單數」。',
  branches: [
    {
      title: 'What 子句（…的事情／東西）',
      color: '#D9534F',
      examples: [
        { en: "What we need right now is a clear timeline.", zh: '我們現在需要的是一份清楚的時程表。' },
        { en: "I couldn't believe what he said during the meeting.", zh: '我不敢相信他在會議上說的話。' }
      ],
      note: 'what ＝ the thing(s) that，本身已包含先行詞，前面不可再加名詞。'
    },
    {
      title: 'Whether 子句（是否）',
      color: '#2980B9',
      examples: [
        { en: "Whether the budget gets approved depends on Q3 sales.", zh: '預算是否獲批取決於第三季業績。' },
        { en: "We haven't decided whether to expand overseas or not.", zh: '我們還沒決定要不要拓展海外市場。' }
      ],
      note: '當主詞、放在介系詞後、或緊接 or not / to V 時，一律用 whether，不能換成 if。'
    },
    {
      title: 'That 子句與虛主詞 It',
      color: '#27AE60',
      examples: [
        { en: "That she won the bid surprised everyone.", zh: '她贏得標案這件事讓大家很驚訝（較正式）。' },
        { en: "It is clear that we need more staff.", zh: '很明顯我們需要更多人手（用 It 避免頭重腳輕）。' }
      ],
      note: 'that 當主詞子句開頭時「不可省略」；當受詞子句開頭時口語常可省略。'
    },
    {
      title: 'Wh- 名詞子句用直述語序',
      color: '#8E44AD',
      examples: [
        { en: "No one knows why the server crashed.", zh: '沒有人知道伺服器為什麼當機。' },
        { en: "Please tell me where the client is staying.", zh: '請告訴我客戶住在哪裡。' }
      ],
      note: '語序固定是「疑問詞 + 主詞 + 動詞」，絕不可倒裝成 why did the server crash。'
    },
    {
      title: '名詞子句當主詞 → 單數動詞',
      color: '#E67E22',
      examples: [
        { en: "How we handle complaints makes a huge difference.", zh: '我們如何處理客訴會造成很大的差別。' },
        { en: "What matters most is customer trust.", zh: '最重要的是顧客的信任。' }
      ],
      note: '整個名詞子句視為「一件事」，後面接的動詞預設用單數（makes / is）。'
    },
    {
      title: '同位語 that 子句（解釋抽象名詞）',
      color: '#16A085',
      examples: [
        { en: "The fact that costs are rising worries investors.", zh: '成本正在上升這個事實讓投資人擔憂。' },
        { en: "There is a good chance that the flight will be delayed.", zh: '班機很有可能會延誤。' }
      ],
      note: 'fact、idea、news、chance、belief 後面常接 that 完整子句來說明內容。'
    }
  ],
  mistake: {
    wrong: "If we will launch on time depends on the test results.",
    right: "Whether we will launch on time depends on the test results.",
    why: '「是否…」放在句首當主詞時，不能用 if，必須用 whether。'
  },
  remember: '名詞子句三鐵律：直述語序不倒裝、當主詞動詞用單數、句首「是否」只用 whether。'
};

window.MINDMAP_DATA['B2-14'] = {
  title: '比較級進階（the more ..., the more ... / by far）',
  center: 'Advanced\nComparisons',
  core: '除了基本的 -er / more than，B2 進階比較句能精準表達「越…越…」、「越來越多」與「壓倒性領先（by far）」。',
  branches: [
    {
      title: '越…就越…（The + 比較級, the + 比較級）',
      color: '#D9534F',
      examples: [
        { en: "The earlier we start, the sooner we'll finish.", zh: '我們越早開始，就越早結束。' },
        { en: "The more data you gather, the better decisions you'll make.", zh: '你收集的資料越多，做出的決策就越好。' }
      ],
      note: '兩邊開頭都要有 The + 比較級；常見精簡口語：The sooner, the better（越快越好）。'
    },
    {
      title: '越來越…（比較級 and 比較級）',
      color: '#2980B9',
      examples: [
        { en: "The market is becoming more and more competitive.", zh: '市場正變得越來越競爭。' },
        { en: "Electric cars are getting cheaper and cheaper.", zh: '電動車正變得越來越便宜。' }
      ],
      note: '短字用 -er and -er；長字用 more and more + 原級形容詞／副詞。'
    },
    {
      title: '強調差距極大（far / much / a lot）',
      color: '#27AE60',
      examples: [
        { en: "This version is far more reliable than the old one.", zh: '這個版本比舊版可靠得多。' },
        { en: "Sales were significantly higher than we expected.", zh: '業績比我們預期的明顯高出許多。' }
      ],
      note: '修飾比較級可用 much / far / a lot / significantly，千萬不可用 very 修飾比較級！'
    },
    {
      title: '強調差距微小（slightly / a bit）',
      color: '#8E44AD',
      examples: [
        { en: "Our quote is slightly lower than our competitor's.", zh: '我們的報價比競爭對手略低一點。' },
        { en: "This laptop is marginally lighter than last year's model.", zh: '這台筆電比去年機種稍微輕一點點。' }
      ],
      note: '商業簡報形容微幅差距超常用：slightly、a little、marginally。'
    },
    {
      title: '最高級最強修飾：by far',
      color: '#E67E22',
      examples: [
        { en: "She is by far the most experienced engineer on the team.", zh: '她是團隊裡迄今經驗最豐富的工程師。' },
        { en: "That was easily the best presentation of the day.", zh: '那無疑是今天最棒的一場簡報。' }
      ],
      note: 'by far / easily 放在 the + 最高級前面，強調「遙遙領先、毫無疑問第一」。'
    },
    {
      title: '倍數比較（twice as ... as）',
      color: '#16A085',
      examples: [
        { en: "The new server is three times as fast as the old one.", zh: '新伺服器的速度是舊的三倍。' },
        { en: "This office has half as much space as our previous one.", zh: '這間辦公室的空間只有上一間的一半。' }
      ],
      note: '結構：倍數（half / twice / three times）+ as + 原級 + as。'
    }
  ],
  mistake: {
    wrong: "This new software is very faster than the old version.",
    right: "This new software is much / far faster than the old version.",
    why: 'very 只能修飾原級形容詞（very fast），不能修飾比較級；要說「快得多」必須用 much、far 或 a lot。'
  },
  remember: '越…越…兩邊都要 the + 比較級；修飾比較級用 much/far 不用 very；修飾最高級用 by far。'
};

window.MINDMAP_DATA['B2-15'] = {
  title: '間接引述動詞（warn / advise / deny / accuse）',
  center: 'Reporting\nVerbs',
  core: '轉述別人說的話時，別只會用 said 和 told！換成 warn、advise、deny、accuse 等精準動詞，能直接傳達對方的態度與意圖。',
  branches: [
    {
      title: '動詞 + to V（承諾／拒絕／提議）',
      color: '#D9534F',
      examples: [
        { en: "He promised to send the revised contract by noon.", zh: '他承諾中午前會寄出修訂版合約。' },
        { en: "The supplier refused to lower the unit price.", zh: '供應商拒絕降低單價。' }
      ],
      note: '同類動詞：agree、offer、promise、refuse、threaten、claim（主詞自己做）。'
    },
    {
      title: '動詞 + 人 + to V（建議／警告／催促）',
      color: '#2980B9',
      examples: [
        { en: "The lawyer advised us to read the fine print carefully.", zh: '律師建議我們仔細閱讀條款細則。' },
        { en: "She warned him not to miss the deadline.", zh: '她警告他別錯過截止日。' }
      ],
      note: '同類動詞：advise、ask、encourage、persuade、remind、warn、urge（要別人做）。'
    },
    {
      title: '動詞 + V-ing（否認／承認／建議）',
      color: '#27AE60',
      examples: [
        { en: "He denied leaking the confidential figures.", zh: '他否認洩露了機密數據。' },
        { en: "She admitted making a mistake in the invoice.", zh: '她承認發票上出了錯。' }
      ],
      note: '同類動詞：admit、deny、suggest、recommend、regret（後面直接接 V-ing）。'
    },
    {
      title: '動詞 + 介系詞 + V-ing（道歉／堅持）',
      color: '#8E44AD',
      examples: [
        { en: "They apologized for delaying the shipment.", zh: '他們為延遲出貨道歉。' },
        { en: "The client insisted on seeing the prototype first.", zh: '客戶堅持要先看到原型機。' }
      ],
      note: '搭配固定介系詞：apologize for、insist on、boast about、object to。'
    },
    {
      title: '動詞 + 人 + 介系詞 + V-ing（指控／歸咎／祝賀）',
      color: '#E67E22',
      examples: [
        { en: "The media accused the firm of hiding safety issues.", zh: '媒體指控該公司隱瞞安全問題。' },
        { en: "We congratulated her on winning the award.", zh: '我們祝賀她獲得這個獎項。' }
      ],
      note: '高頻搭配：accuse sb of、blame sb for、thank sb for、congratulate sb on。'
    },
    {
      title: '動詞 + (that) 子句（解釋／保證／宣稱）',
      color: '#16A085',
      examples: [
        { en: "She explained that the delay was due to customs.", zh: '她解釋延誤是因為海關作業。' },
        { en: "He assured us that the issue had been resolved.", zh: '他向我們保證問題已經解決了。' }
      ],
      note: 'explain 不能直接接「人」（不可說 explain me），要說 explain to me that...。'
    }
  ],
  mistake: {
    wrong: "He suggested me to double-check the numbers. / She accused him for stealing.",
    right: "He suggested double-checking the numbers. / She accused him of stealing.",
    why: 'suggest 後面接 V-ing 或 that 子句（不接 sb to V）；accuse 的固定介系詞是 of（blame 才配 for）。'
  },
  remember: '轉述動詞先記句型家族：advise/warn + 人 to V；deny/admit + V-ing；accuse sb of / blame sb for。'
};

window.MINDMAP_DATA['B2-16'] = {
  title: 'as 與 like 的精準區分',
  center: 'as vs. like',
  core: 'like 表「像……一樣（比喻／相似）」；as 表「身為……（真實身分／功能）」或當連接詞接完整子句，在職場與多益非常容易考！',
  branches: [
    {
      title: 'as + 職業／身分（真正是）',
      color: '#D9534F',
      examples: [
        { en: "She works as a project manager at a tech firm.", zh: '她在一家科技公司擔任專案經理。' },
        { en: "As your team lead, I need to approve the schedule.", zh: '身為你的組長，我需要核准這份排程。' }
      ],
      note: '談真實職位、角色或物品的實際用途時，一律用 as。'
    },
    {
      title: 'like + 名詞（只是像）',
      color: '#2980B9',
      examples: [
        { en: "He talks like a CEO, even though he's an intern.", zh: '雖然他只是實習生，講話卻像個執行長。' },
        { en: "This fabric feels like silk.", zh: '這塊布料摸起來像絲綢（其實不是真絲）。' }
      ],
      note: 'like 是介系詞，後面加名詞或代名詞，做比喻或形容外觀、聲音、感覺。'
    },
    {
      title: '真實身分 vs. 比喻對照',
      color: '#27AE60',
      examples: [
        { en: "Use this box as a table.", zh: '把這個箱子當作桌子用（實際充當功能）。' },
        { en: "He works like a horse.", zh: '他工作起來像匹馬一樣拼命（比喻）。' }
      ],
      note: '比較：As a teacher（我真的是老師）vs. Like a teacher（我不是老師，但表現得像）。'
    },
    {
      title: 'as 當連接詞（接主詞＋動詞）',
      color: '#8E44AD',
      examples: [
        { en: "As I mentioned earlier, the launch is set for May.", zh: '如同我剛才提到的，上市定在五月。' },
        { en: "Do it just as we practiced yesterday.", zh: '就照我們昨天練習的方式去做。' }
      ],
      note: '正式書面與多益文法中，後面接「主詞＋動詞」要用 as，避免用 like。'
    },
    {
      title: '舉例時：such as vs. like',
      color: '#E67E22',
      examples: [
        { en: "We use tools such as Slack, Notion, and Figma.", zh: '我們使用像是 Slack、Notion 與 Figma 等工具（正式）。' },
        { en: "Apps like Uber have changed city travel.", zh: '像 Uber 這樣的 App 改變了城市交通（口語自然）。' }
      ],
      note: '正式報告與論文優先用 such as；日常口說用 like 非常自然。'
    },
    {
      title: '固定動詞搭配 + as',
      color: '#16A085',
      examples: [
        { en: "He is widely regarded as an industry pioneer.", zh: '他被公認為業界先驅。' },
        { en: "The product is known as the best in its class.", zh: '這項產品被譽為同級最佳。' }
      ],
      note: 'regard / see / view / describe / treat / know ... as 是必背固定搭配。'
    }
  ],
  mistake: {
    wrong: "She has been working like a nurse for ten years.",
    right: "She has been working as a nurse for ten years.",
    why: '說「她當了十年護理師」是真實職業，必須用 work as a nurse；work like a nurse 會變成「她不是護理師，但工作起來像護理師」。'
  },
  remember: '真實身分、功能與接子句用 as；單純「像…」的比喻接名詞用 like。'
};

window.MINDMAP_DATA['B2-17'] = {
  title: 'what、whatever、whoever、however 讓步子句',
  center: '-ever\nClauses',
  core: '加上 -ever 的字（whatever、whoever、however 等）能同時表達「無論……都……」的讓步語氣，也能當名詞子句表示「任何……的人事物」。',
  branches: [
    {
      title: 'whatever（無論什麼＝no matter what）',
      color: '#D9534F',
      examples: [
        { en: "Whatever happens, we'll stick to our core values.", zh: '無論發生什麼事，我們都會堅守核心價值。' },
        { en: "You can choose whatever design fits the brand best.", zh: '你可以挑選任何最符合品牌的設計。' }
      ],
      note: '既可引導讓步副詞子句（無論…），也可當名詞子句（任何…的事物）。'
    },
    {
      title: 'whoever（無論是誰／任何…的人）',
      color: '#2980B9',
      examples: [
        { en: "Whoever finishes first will present the summary.", zh: '無論誰先完成，就由誰來報告摘要。' },
        { en: "Whoever calls, tell them I'm in a meeting until three.", zh: '不管是誰打來，都說我開會到三點。' }
      ],
      note: 'whoever 當主詞子句開頭時（Whoever finishes...），後面動詞用單數；不可換成 no matter who。'
    },
    {
      title: 'however + 形容詞／副詞（無論多麼…）',
      color: '#27AE60',
      examples: [
        { en: "However busy you are, please reply by Friday.", zh: '無論你有多忙，請在週五前抽空回覆。' },
        { en: "However hard he tried, he couldn't open the file.", zh: '無論他怎麼努力，就是打不開那個檔案。' }
      ],
      note: '黃金語序：However + 形容詞／副詞 + 主詞 + 動詞！千萬別把形容詞留在後面。'
    },
    {
      title: 'whichever（無論哪一個：有範圍）',
      color: '#8E44AD',
      examples: [
        { en: "Whichever option you pick, the cost is the same.", zh: '這幾個方案無論你選哪一個，費用都一樣。' },
        { en: "Take whichever seat you prefer.", zh: '這幾個位子你想坐哪個就坐哪個。' }
      ],
      note: '選項有明確範圍（二選一或幾選一）時，用 whichever 比 whatever 更精準。'
    },
    {
      title: 'wherever / whenever（無論哪裡／何時）',
      color: '#E67E22',
      examples: [
        { en: "Wherever you work, stable Wi-Fi is essential.", zh: '無論你在哪裡工作，穩定的網路都不可或缺。' },
        { en: "Feel free to reach out whenever you have questions.", zh: '無論什麼時候有問題，都歡迎隨時聯繫我。' }
      ],
      note: '表地點用 wherever，表時間用 whenever，後面一律用現在式表未來。'
    },
    {
      title: '比較：-ever vs. no matter + Wh-',
      color: '#16A085',
      examples: [
        { en: "No matter how difficult it is, we won't give up.", zh: '無論有多困難，我們都不會放棄（讓步子句可互換）。' },
        { en: "Give the ticket to whoever wants to go.", zh: '把票給任何想去的人（名詞子句只能用 whoever）。' }
      ],
      note: '只有「讓步子句（副詞子句）」能換成 no matter + Wh-；當主詞或受詞的名詞子句只能用 -ever！'
    }
  ],
  mistake: {
    wrong: "However it is expensive, I will buy it. / No matter who breaks it must pay.",
    right: "However expensive it is, I will buy it. / Whoever breaks it must pay.",
    why: 'however 表「無論多麼」時，形容詞（expensive）必須緊跟在 however 後面；當主詞時只能用 Whoever，不能用 No matter who。'
  },
  remember: 'However 後面緊貼形容詞／副詞；當主詞或受詞一律用 -ever，不用 no matter。'
};

window.MINDMAP_DATA['B2-18'] = {
  title: '冠詞進階：抽象名詞、機構與地理專有名詞',
  center: 'Advanced\nArticles',
  core: '進階冠詞考驗的是「特指還是泛指」：抽象名詞泛指不加 the、機構看你是去辦事還是探訪、地理名詞則有固定加 the 規律。',
  branches: [
    {
      title: '抽象與不可數名詞：泛指不用 the',
      color: '#D9534F',
      examples: [
        { en: "Trust is the foundation of teamwork.", zh: '信任是團隊合作的基石（泛指不加 the）。' },
        { en: "The trust we built over the years paid off.", zh: '我們多年來建立的信任有了回報（特定範圍加 the）。' }
      ],
      note: 'information、advice、research、life、education 泛指概念時一律零冠詞。'
    },
    {
      title: '機構場所：去履行功能 vs. 單純去建築物',
      color: '#2980B9',
      examples: [
        { en: "He is in hospital after the surgery.", zh: '他術後住院中（英式；美式常說 in the hospital）。' },
        { en: "She went to the school to meet the principal.", zh: '她去學校見校長（不是去上課，而是去那棟建築 → 加 the）。' }
      ],
      note: 'go to school / prison / church / bed 不加 the 表「去上學／坐牢／做禮拜／睡覺」。'
    },
    {
      title: 'the + 形容詞＝「某一群人」',
      color: '#27AE60',
      examples: [
        { en: "The new policy aims to support the elderly.", zh: '新政策旨在支援年長者族群。' },
        { en: "The unemployed need better job training.", zh: '失業者需要更好的職業訓練。' }
      ],
      note: 'the rich、the poor、the young、the disabled 都是複數概念，後面配複數動詞！'
    },
    {
      title: '國家與地區：什麼時候加 the？',
      color: '#8E44AD',
      examples: [
        { en: "She has lived in Taiwan, Japan, and France.", zh: '單一國家名稱通常不加 the。' },
        { en: "We have offices in the US, the UK, and the Netherlands.", zh: '含共和國／聯合／王國或複數國名必須加 the！' }
      ],
      note: 'the United States、the Philippines、the UAE 都有聯合或複數結構，所以加 the。'
    },
    {
      title: '自然地理：水域與山脈要加 the',
      color: '#E67E22',
      examples: [
        { en: "The Pacific Ocean and the Nile River are massive.", zh: '海洋、河流、運河、沙漠（the Sahara）一律加 the。' },
        { en: "Mount Jade is taller than Mount Fuji, while the Alps are a range.", zh: '單座山、單個湖（Lake Sun Moon）不加 the；山脈複數（the Alps）要加 the！' }
      ],
      note: '記法：連綿一片或流動的水域（海、河、山脈、群島）加 the；單一山峰或湖泊不加 the。'
    },
    {
      title: '樂器、媒體與交通方式',
      color: '#16A085',
      examples: [
        { en: "She plays the violin, and he plays basketball.", zh: '樂器加 the（play the piano）；運動不加 the（play tennis）。' },
        { en: "I commute by train, not on the bus.", zh: 'by + 交通工具（by MRT / by air）不加冠詞；換成 on/in 就要加 the/a。' }
      ],
      note: '固定搭配：on the internet、on the radio，但看電視是 watch TV（不加 the）。'
    }
  ],
  mistake: {
    wrong: "The technology has changed the society, and the young needs more opportunities.",
    right: "Technology has changed society, and the young need more opportunities.",
    why: '泛指「科技」和「社會」不加 the；而 the young 指「年輕族群（複數）」，動詞要用複數 need。'
  },
  remember: '泛指抽象不加 the、複數國名水域山脈要加 the、the + 形容詞指一群人配複數動詞。'
};

window.MINDMAP_DATA['B2-19'] = {
  title: '未來時間子句（as soon as / by the time / until）',
  center: 'Future Time\nClauses',
  core: '英文裡只要遇到「未來時間副詞子句」，即使整句都在講未來，時間子句裡的動詞也必須用「現在式」或「現在完成式」，絕不能放 will！',
  branches: [
    {
      title: '黃金鐵律：時間子句用現在式代未來',
      color: '#D9534F',
      examples: [
        { en: "I'll call you as soon as I land in Taipei.", zh: '我一降落台北就會打給你。' },
        { en: "When the report is ready, please email it to me.", zh: '報告一準備好，請寄 Email 給我。' }
      ],
      note: 'when、as soon as、before、after、until、once 後面都不可接 will！'
    },
    {
      title: '用現在完成式強調「徹底做完後」',
      color: '#2980B9',
      examples: [
        { en: "Once we have signed the contract, we'll start onboarding.", zh: '一旦我們簽完合約，就會開始導入流程。' },
        { en: "You can leave as soon as you've finished your tasks.", zh: '你一做完工作就可以離開了。' }
      ],
      note: '想強調 A 動作必須「完全結束」才會發生 B，用現在完成式（have + p.p.）更精準。'
    },
    {
      title: 'by the time（到…的時候已經…）',
      color: '#27AE60',
      examples: [
        { en: "By the time we arrive, the keynote will have begun.", zh: '等我們到的時候，主題演講就已經開始了。' },
        { en: "By the time you read this, I'll be on the plane.", zh: '等你讀到這封信時，我人就在飛機上了。' }
      ],
      note: 'by the time + 現在式，主句常搭配未來完成式（will have + p.p.）或未來進行式。'
    },
    {
      title: 'until / till（直到…為止）',
      color: '#8E44AD',
      examples: [
        { en: "Let's wait until everyone arrives.", zh: '我們等到大家都到齊吧。' },
        { en: "We won't release the update until all tests pass.", zh: '在所有測試通過之前，我們不會發布更新。' }
      ],
      note: 'not ... until ... 翻成「直到……才……」，在專案排程溝通非常實用。'
    },
    {
      title: 'as soon as / the moment（一…就…）',
      color: '#E67E22',
      examples: [
        { en: "The moment the doors open, customers will rush in.", zh: '門一打開，顧客就會湧進來。' },
        { en: "I'll let you know the minute I hear back from HR.", zh: '我一收到人資回覆，馬上就通知你。' }
      ],
      note: 'the moment / the minute / immediately 都可以取代 as soon as，口氣更緊湊生動。'
    },
    {
      title: '小心區分：名詞子句的 when 可以用 will',
      color: '#16A085',
      examples: [
        { en: "I don't know when he will arrive.", zh: '我不知道他什麼時候會到（名詞子句 → 可用 will）。' },
        { en: "Let me know when he arrives.", zh: '他到的時候通知我（時間副詞子句 → 用現在式）。' }
      ],
      note: '翻成「什麼時候」是名詞子句，可以用 will；翻成「當……的時候」是時間子句，不能用 will！'
    }
  ],
  mistake: {
    wrong: "Please send me the invoice as soon as you will receive the payment.",
    right: "Please send me the invoice as soon as you receive the payment.",
    why: 'as soon as 引導的是未來時間副詞子句，英文規定必須用現在簡單式（receive）或現在完成式（have received），不能加 will。'
  },
  remember: '只要是「當／一…就／直到／在…前」的未來時間子句，把 will 拿掉改現在式就對了！'
};

window.MINDMAP_DATA['B2-20'] = {
  title: 'be supposed to / be bound to / be likely to',
  center: 'Expectation &\nProbability',
  core: '除了 should 和 will，這組「be + 形容詞 + to V」句型能細膩區分「應該／照規定」、「必然會」與「很可能會」，讓職場表達更有層次。',
  branches: [
    {
      title: 'be supposed to（照規定／原本應該）',
      color: '#D9534F',
      examples: [
        { en: "We're supposed to submit expenses by the 5th.", zh: '照規定我們應該在五號前報帳。' },
        { en: "The train was supposed to arrive at 9:00, but it's late.", zh: '火車原本九點該到的，但誤點了。' }
      ],
      note: '過去式 was/were supposed to 常暗指「原本計畫如此，但後來沒做到」。'
    },
    {
      title: 'be not supposed to（不准／不應該）',
      color: '#2980B9',
      examples: [
        { en: "You're not supposed to share your login credentials.", zh: '你不可以分享你的登入帳號密碼。' },
        { en: "We aren't supposed to eat inside the lab.", zh: '我們不應該在實驗室裡面吃東西。' }
      ],
      note: '比 must not 語氣更委婉自然，常用來提醒公司規範或潛規則。'
    },
    {
      title: 'be bound to（必然會／一定會）',
      color: '#27AE60',
      examples: [
        { en: "With such strong demand, prices are bound to rise.", zh: '需求這麼強勁，價格勢必會上漲。' },
        { en: "You're bound to make mistakes when learning a new tool.", zh: '學新工具時難免一定會犯錯。' }
      ],
      note: '表達「根據邏輯幾乎 100% 必然發生」，簡報預測趨勢時非常有說服力。'
    },
    {
      title: 'be likely / unlikely to（很可能／不太可能）',
      color: '#8E44AD',
      examples: [
        { en: "The board is likely to approve the merger next week.", zh: '董事會下週很可能會核准這起併購。' },
        { en: "Sales are unlikely to recover before Q4.", zh: '業績在第四季之前不太可能回溫。' }
      ],
      note: '可加程度副詞：highly likely（極可能）、more likely than not（多半會）。'
    },
    {
      title: 'be due to（預定將於某時發生）',
      color: '#E67E22',
      examples: [
        { en: "The keynote speaker is due to arrive at 2 p.m.", zh: '主題講者預定在下午兩點抵達。' },
        { en: "The project is due to be completed in October.", zh: '這項專案預定於十月完工。' }
      ],
      note: '專指「排程表或時刻表上定好的時間」（注意區分 due to + 名詞＝因為）。'
    },
    {
      title: 'be meant to（原本用意是／聽說）',
      color: '#16A085',
      examples: [
        { en: "This feature is meant to save users time.", zh: '這項功能的設計初衷是幫使用者省時間。' },
        { en: "That new restaurant is meant to be amazing.", zh: '聽說那家新餐廳超讚的。' }
      ],
      note: 'be meant to 強調設計目的或外界口碑，和 be supposed to 用法相近但更偏「初衷」。'
    }
  ],
  mistake: {
    wrong: "He is likely that he will get promoted. / We supposed to finish it today.",
    right: "He is likely to get promoted. / We are supposed to finish it today.",
    why: '人當主詞時，likely 後面接 to V（It is likely that... 才接子句）；be supposed to 絕不能漏掉前面的 be 動詞！'
  },
  remember: '照規定／原定用 be supposed to；必然會用 be bound to；很可能用 be likely to；別漏掉 be 動詞！'
};

window.MINDMAP_DATA['B2-22'] = {
  title: '商務與多益高頻字：預算、合約與專案',
  center: 'Business &\nContracts',
  core: '多益高分與跨國職場的核心字彙集中在「預算控制、合約條款、專案推進」三大場景，記住搭配動詞就能立刻開口用。',
  branches: [
    {
      title: '預算與成本（Budget & Cost）',
      color: '#D9534F',
      examples: [
        { en: "We need to allocate more budget to R&D this year.", zh: '我們今年需要分配更多預算給研發部門。' },
        { en: "The event went slightly over budget, so we'll trim travel costs.", zh: '活動稍微超支了，所以我們會縮減差旅費。' }
      ],
      note: '高頻搭配：allocate a budget（編列／分配預算）、stay within budget、go over budget。'
    },
    {
      title: '報價與請款（Quotes & Invoices）',
      color: '#2980B9',
      examples: [
        { en: "Could you send us an itemized quote by Thursday?", zh: '你可以在週四前寄一份明細報價單給我們嗎？' },
        { en: "All travel expenses will be reimbursed within 14 days.", zh: '所有差旅費用會在 14 天內核銷撥款。' }
      ],
      note: 'quote（報價單）、invoice（請款單／發票）、reimburse（報帳核銷）是多益常客。'
    },
    {
      title: '合約條款（Contract Terms）',
      color: '#27AE60',
      examples: [
        { en: "Please review the confidentiality clause before signing.", zh: '簽署前請先審閱保密條款。' },
        { en: "The contract is legally binding once both parties sign.", zh: '雙方簽署後，這份合約即具法律約束力。' }
      ],
      note: 'clause（條款）、renew a contract（續約）、terminate（終止）、breach（違約）。'
    },
    {
      title: '專案排程（Project Milestones）',
      color: '#8E44AD',
      examples: [
        { en: "We hit every major milestone ahead of schedule.", zh: '我們提前達成了每一個重要里程碑。' },
        { en: "The client requested a two-week extension on the deadline.", zh: '客戶要求將截止日展延兩週。' }
      ],
      note: 'ahead of / on / behind schedule（超前／如期／落後進度）；deliverable（交付成果）。'
    },
    {
      title: '採購與供應鏈（Procurement）',
      color: '#E67E22',
      examples: [
        { en: "We're evaluating three vendors for the cloud migration.", zh: '我們正在評估三家雲端搬遷的供應商。' },
        { en: "Bulk orders qualify for a 15% discount.", zh: '大量訂購符合八五折優惠資格。' }
      ],
      note: 'vendor / supplier（供應商）、bid / tender（投標）、inventory（庫存）。'
    },
    {
      title: '利害關係人與核准（Approval）',
      color: '#16A085',
      examples: [
        { en: "We need final sign-off from all key stakeholders.", zh: '我們需要所有關鍵利害關係人的最終簽核。' },
        { en: "The proposal is still pending executive approval.", zh: '這份提案目前仍在等待高層核准。' }
      ],
      note: 'stakeholder（利害關係人）、sign-off（簽核批准）、pending（待處理／審核中）。'
    }
  ],
  mistake: {
    wrong: "Please give me the bill before we start the project.",
    right: "Please send us a quote / an estimate before we start the project.",
    why: '專案開始前要看的是「報價單（quote / estimate）」，不是事後付款用的帳單（bill）或請款單（invoice）。'
  },
  remember: '商務字別死背中文，綁著動詞一起記：allocate budget、reimburse expenses、renew a contract、hit a milestone。'
};

window.MINDMAP_DATA['B2-23'] = {
  title: '行銷、品牌與顧客體驗字彙',
  center: 'Marketing &\nBranding',
  core: '討論行銷活動、品牌定位與顧客轉換率時，用對 campaign、target audience、retention 等專業詞彙，立刻展現職場即戰力。',
  branches: [
    {
      title: '目標受眾與定位（Target Audience）',
      color: '#D9534F',
      examples: [
        { en: "Our target audience is urban professionals aged 25 to 40.", zh: '我們的目標客群是 25 到 40 歲的都會上班族。' },
        { en: "We carved out a profitable niche in eco-friendly packaging.", zh: '我們在環保包裝領域開拓出獲利的利基市場。' }
      ],
      note: 'demographics（人口統計特徵）、niche market（利基市場）、positioning（品牌定位）。'
    },
    {
      title: '行銷活動與曝光（Campaigns & Reach）',
      color: '#2980B9',
      examples: [
        { en: "The holiday campaign boosted brand awareness by 35%.", zh: '這檔節慶行銷活動讓品牌知名度提升了 35%。' },
        { en: "Word of mouth remains our strongest acquisition channel.", zh: '口碑推薦依然是我們最強的獲客管道。' }
      ],
      note: 'launch a campaign（推出行銷活動）、brand awareness（品牌知名度）、organic reach（自然觸及）。'
    },
    {
      title: '轉換與留存（Conversion & Retention）',
      color: '#27AE60',
      examples: [
        { en: "Simplifying checkout doubled our conversion rate.", zh: '簡化結帳流程讓我們的轉換率翻倍。' },
        { en: "Customer retention is far cheaper than acquiring new users.", zh: '留住舊客遠比開發新客便宜得多。' }
      ],
      note: 'lead（潛在客戶）、conversion rate（轉換率）、churn rate（流失率）、retention（留存）。'
    },
    {
      title: '品牌忠誠與口碑（Loyalty & Advocacy）',
      color: '#8E44AD',
      examples: [
        { en: "Our loyalty program rewards repeat customers with perks.", zh: '我們的會員忠誠計畫為回購顧客提供專屬福利。' },
        { en: "Consistent quality builds long-term brand equity.", zh: '穩定的品質能累積長期的品牌資產。' }
      ],
      note: 'repeat customer（回頭客）、testimonial（顧客見證）、brand loyalty（品牌忠誠度）。'
    },
    {
      title: '產品賣點（Value Proposition）',
      color: '#E67E22',
      examples: [
        { en: "What is our unique selling point compared to rivals?", zh: '和競爭對手相比，我們獨特的賣點是什麼？' },
        { en: "Highlight the core benefits rather than just technical specs.", zh: '強調核心好處，而不只是羅列技術規格。' }
      ],
      note: 'USP（獨特賣點）、value proposition（價值主張）、differentiate（做出差異化）。'
    },
    {
      title: '顧客體驗（Customer Experience）',
      color: '#16A085',
      examples: [
        { en: "We mapped out the entire customer journey to remove pain points.", zh: '我們繪製了完整顧客旅程，以消除痛點。' },
        { en: "Seamless onboarding leads to higher satisfaction scores.", zh: '順暢的新手引導能帶來更高的滿意度分數。' }
      ],
      note: 'pain point（痛點）、touchpoint（接觸點）、seamless（無縫順暢的）。'
    }
  ],
  mistake: {
    wrong: "We want to do a big marketing activity next month.",
    right: "We want to launch a major marketing campaign next month.",
    why: '中文「做行銷活動」直譯成 do a marketing activity 很不道地；英文固定說 launch / run a marketing campaign。'
  },
  remember: '行銷漏斗一路記：brand awareness（曝光）→ lead（潛客）→ conversion（轉換）→ retention（留存）。'
};

window.MINDMAP_DATA['B2-24'] = {
  title: '財務、營收與趨勢動詞（surge、plummet、stabilize）',
  center: 'Finance &\nTrends',
  core: '讀財報、看股價或報告業績時，別只會用 go up 和 go down！換上 surge、plummet、fluctuate、stabilize 立刻精準傳達幅度與力道。',
  branches: [
    {
      title: '大幅飆升（Surge / Soar / Skyrocket）',
      color: '#D9534F',
      examples: [
        { en: "Quarterly revenue surged by 28% after the product launch.", zh: '產品發表後，季度營收飆升了 28%。' },
        { en: "Energy prices soared to a five-year high.", zh: '能源價格飆漲至五年新高。' }
      ],
      note: 'soar / surge 表快速大漲；skyrocket 語氣更誇張，像火箭般暴衝。'
    },
    {
      title: '溫和上升（Climb / Edge up / Grow steadily）',
      color: '#2980B9',
      examples: [
        { en: "Operating margins edged up from 12% to 13.5%.", zh: '營業利益率從 12% 微幅上升至 13.5%。' },
        { en: "Subscriber numbers climbed steadily throughout Q2.", zh: '第二季訂閱人數穩定攀升。' }
      ],
      note: 'edge up / creep up 表「小幅微升」，適合描述 1–2% 的溫和成長。'
    },
    {
      title: '暴跌重挫（Plummet / Plunge / Tumble）',
      color: '#27AE60',
      examples: [
        { en: "Shares plummeted 15% following the earnings miss.", zh: '財報不如預期後，股價重挫了 15%。' },
        { en: "Demand plunged during the off-season.", zh: '淡季期間需求大幅下滑。' }
      ],
      note: 'plummet / plunge 都是瞬間急墜；溫和下降則用 decline / dip / drop slightly。'
    },
    {
      title: '波動與持平（Fluctuate / Stabilize / Level off）',
      color: '#8E44AD',
      examples: [
        { en: "Exchange rates fluctuated wildly all month.", zh: '這個月匯率劇烈波動。' },
        { en: "After a rapid rise, growth finally leveled off in Q4.", zh: '快速成長之後，第四季終於趨於平緩。' }
      ],
      note: 'fluctuate（上下波動）、stabilize（趨於穩定）、plateau / level off（進入高原期持平）。'
    },
    {
      title: '觸頂與反彈（Peak / Bottom out / Rebound）',
      color: '#E67E22',
      examples: [
        { en: "Traffic peaked at 50,000 visitors on Friday night.", zh: '流量在週五晚間達到五萬人次的最高峰。' },
        { en: "Sales bottomed out in March and rebounded in April.", zh: '業績在三月觸底，四月開始反彈。' }
      ],
      note: 'peak at + 數字（在…觸頂）；rebound / bounce back（反彈回升）。'
    },
    {
      title: '核心財務名詞（Revenue vs. Profit）',
      color: '#16A085',
      examples: [
        { en: "Revenue grew, but net profit shrank due to higher overhead.", zh: '營收成長了，但因為管銷費用增加，淨利反而縮水。' },
        { en: "We expect to break even by the end of next year.", zh: '我們預計明年底達成損益兩平。' }
      ],
      note: 'revenue（總營收）、profit / net income（淨利）、margin（毛利／利潤率）、overhead（固定管銷成本）。'
    }
  ],
  mistake: {
    wrong: "Our sales increased to 20% this quarter.",
    right: "Our sales increased by 20% this quarter.",
    why: '表示「上升／下降的幅度」要用介系詞 by（increased by 20%）；用 to 則是「上升到某個最終數字（increased to \$2M）」。'
  },
  remember: '大漲 surge/soar、大跌 plummet/plunge、波動 fluctuate、持平 level off；記住幅度配 by、終點配 to！'
};


window.MINDMAP_DATA['B2-25'] = {
  title: '科技、AI 與數位轉型字彙',
  center: 'Tech & Digital\nTransformation',
  core: '現代職場幾乎離不開 AI、雲端與自動化，掌握 streamline、automate、deploy、scalable 等字，開科技與產品會議零障礙。',
  branches: [
    {
      title: '數位轉型與自動化',
      color: '#D9534F',
      examples: [
        { en: "We automated repetitive billing tasks to save ten hours a week.", zh: '我們將重複性的帳務工作自動化，每週省下十小時。' },
        { en: "The new ERP system helped streamline our approval workflow.", zh: '新 ERP 系統幫我們精簡了簽核流程。' }
      ],
      note: 'automate（自動化）、streamline（簡化／優化流程）、digitize（數位化）。'
    },
    {
      title: 'AI 與資料分析',
      color: '#2980B9',
      examples: [
        { en: "The model was trained on millions of anonymized records.", zh: '這個模型是用數百萬筆去識別化資料訓練出來的。' },
        { en: "AI tools can generate drafts, but human oversight is still vital.", zh: 'AI 工具能生成草稿，但人工把關依然至關重要。' }
      ],
      note: 'algorithm（演算法）、prompt（提示詞）、hallucination（AI 幻覺）、oversight（監督把關）。'
    },
    {
      title: '系統部署與擴充性',
      color: '#27AE60',
      examples: [
        { en: "We'll deploy the security patch at midnight to avoid downtime.", zh: '我們會在午夜部署安全修補程式，避免服務中斷。' },
        { en: "We need a scalable cloud architecture for global users.", zh: '我們需要具擴充性的雲端架構來服務全球用戶。' }
      ],
      note: 'deploy（部署上線）、downtime（停機時間）、scalable（可擴充的）、migrate（搬遷轉移）。'
    },
    {
      title: '資安與隱私（Cybersecurity）',
      color: '#8E44AD',
      examples: [
        { en: "A data breach could severely damage customer trust.", zh: '資料外洩可能會嚴重損害顧客信任。' },
        { en: "All sensitive files are encrypted before being stored in the cloud.", zh: '所有敏感檔案在存入雲端前都會加密。' }
      ],
      note: 'data breach（資料外洩）、encrypt（加密）、phishing（釣魚詐騙）、two-factor authentication（雙重驗證）。'
    },
    {
      title: '軟體介面與使用體驗',
      color: '#E67E22',
      examples: [
        { en: "The dashboard has an intuitive interface for non-tech staff.", zh: '這個儀表板有直覺的介面，非技術人員也好上手。' },
        { en: "We fixed a minor glitch that caused the app to freeze.", zh: '我們修好了一個導致 App 當機的小故障。' }
      ],
      note: 'intuitive（直覺易用的）、glitch / bug（故障／錯誤）、compatible（相容的）。'
    },
    {
      title: '創新與淘汰（Disruption）',
      color: '#16A085',
      examples: [
        { en: "Our legacy software is becoming obsolete and hard to maintain.", zh: '我們的舊系統正逐漸過時且難以維護。' },
        { en: "Generative AI is a cutting-edge technology disrupting many fields.", zh: '生成式 AI 是正在顛覆許多領域的尖端科技。' }
      ],
      note: 'cutting-edge / state-of-the-art（最尖端的）、legacy system（舊有系統）、obsolete（過時淘汰的）。'
    }
  ],
  mistake: {
    wrong: "Our company wants to do digital transform to make the system more convenience.",
    right: "Our company is undergoing digital transformation to make the system more user-friendly.",
    why: '「數位轉型」是名詞片語 digital transformation（動詞搭 undergo / drive）；形容系統好用說 user-friendly 或 intuitive，不說 convenience（那是名詞）。'
  },
  remember: '科技職場四強動詞：streamline（精簡流程）、automate（自動化）、deploy（部署）、migrate（轉移系統）。'
};

window.MINDMAP_DATA['B2-26'] = {
  title: '名詞＋介系詞高頻搭配（demand for / impact on）',
  center: 'Noun +\nPreposition',
  core: '多益與寫作最容易失分的細節就是「名詞後面接哪個介系詞」！把 demand for、impact on、solution to 成對背起來，文法題直接秒殺。',
  branches: [
    {
      title: '名詞 + for（需求／原因／偏好）',
      color: '#D9534F',
      examples: [
        { en: "There is a growing demand for bilingual engineers.", zh: '市場對雙語工程師的需求日益增加。' },
        { en: "What was the reason for the sudden price hike?", zh: '價格突然調漲的原因是什麼？' }
      ],
      note: '固定搭 for：demand for、need for、reason for、preference for、reputation for。'
    },
    {
      title: '名詞 + on（影響／聚焦／限制）',
      color: '#2980B9',
      examples: [
        { en: "AI will have a profound impact on entry-level jobs.", zh: 'AI 將對基層工作產生深遠影響。' },
        { en: "We placed a strict limit on overtime hours.", zh: '我們對加班時數設了嚴格上限。' }
      ],
      note: '固定搭 on：impact / effect / influence on、emphasis on、ban on、tax on。'
    },
    {
      title: '名詞 + to（解決／回應／存取／態度）',
      color: '#27AE60',
      examples: [
        { en: "We finally found a practical solution to the bottleneck.", zh: '我們終於找到解決這個瓶頸的務實方案。' },
        { en: "Only authorized staff have access to the server room.", zh: '只有經授權的人員才能進出伺服器機房。' }
      ],
      note: '固定搭 to：solution to、answer to、key to、access to、response to、attitude to/toward。'
    },
    {
      title: '名詞 + in（增減／變化／參與）',
      color: '#8E44AD',
      examples: [
        { en: "We saw a sharp increase in online orders last month.", zh: '我們上個月看到線上訂單大幅成長。' },
        { en: "There has been a noticeable shift in consumer habits.", zh: '消費習慣出現了明顯的轉變。' }
      ],
      note: '固定搭 in：increase / rise / drop / decline in（後接項目）；表幅度才用 of（an increase of 10%）。'
    },
    {
      title: '名詞 + of（意識／缺乏／優勢）',
      color: '#E67E22',
      examples: [
        { en: "A lack of clear communication caused the delay.", zh: '缺乏清楚溝通導致了延誤。' },
        { en: "What is the main cause of the system outage?", zh: '系統中斷的主要原因是什麼？' }
      ],
      note: '記住對比：reason FOR（理由）vs. cause OF（起因）；advantage of、risk of、lack of。'
    },
    {
      title: '名詞 + with / between（關係／比較）',
      color: '#16A085',
      examples: [
        { en: "We maintain a close relationship with our local partners.", zh: '我們與在地夥伴維持緊密合作關係。' },
        { en: "There is a clear link between sleep and focus.", zh: '睡眠與專注力之間有明確的關聯。' }
      ],
      note: '一個對象搭 with（relationship with X）；兩個對象搭 between（difference / link between A and B）。'
    }
  ],
  mistake: {
    wrong: "We need a better solution for this problem, which has a big impact to our sales.",
    right: "We need a better solution to this problem, which has a big impact on our sales.",
    why: '台灣人常受中文「對…的影響」干擾而用 impact to，或把 solution 配 for；英文固定是 solution to 與 impact / effect on。'
  },
  remember: '四大黃金配對先背牢：demand FOR、impact ON、solution/access TO、increase IN。'
};

window.MINDMAP_DATA['B2-27'] = {
  title: '高頻同義詞辨析（decline / refuse / reject）',
  center: 'decline · refuse\nreject',
  core: '中文都翻成「拒絕」，但英文語氣從客氣婉拒（decline）、堅定不願（refuse）到正式駁回（reject）差異很大，用錯會顯得太衝或太弱！',
  branches: [
    {
      title: 'decline（禮貌婉拒：邀請／提議）',
      color: '#D9534F',
      examples: [
        { en: "She politely declined the job offer due to the commute.", zh: '因為通勤問題，她禮貌地婉拒了這份錄取通知。' },
        { en: "The spokesperson declined to comment on the rumor.", zh: '發言人婉拒對這項傳聞發表評論。' }
      ],
      note: '最正式且有禮貌的拒絕，後面可接名詞或 to V（decline to comment）。'
    },
    {
      title: 'refuse（堅定拒絕：不願意配合）',
      color: '#2980B9',
      examples: [
        { en: "The vendor refused to lower the price any further.", zh: '供應商堅決拒絕再降價。' },
        { en: "He refused my offer of help because he wanted to do it himself.", zh: '他拒絕了我的幫忙，因為他想自己完成。' }
      ],
      note: '語氣比 decline 強硬，強調「主觀不願意答應或配合」；後面常接 to V。'
    },
    {
      title: 'reject（正式駁回／否決：申請／提案）',
      color: '#27AE60',
      examples: [
        { en: "The board rejected our proposal because the ROI was unclear.", zh: '董事會駁回了我們的提案，因為投資報酬率不明確。' },
        { en: "My credit card was rejected at the checkout.", zh: '我的信用卡結帳時被拒刷了（也常用 declined）。' }
      ],
      note: '對象通常是「提案、申請、稿件、想法」，強調「審核後不予採納」，不可接 to V！'
    },
    {
      title: 'turn down（口語婉拒：最自然常用）',
      color: '#8E44AD',
      examples: [
        { en: "I had to turn down their invitation because of a prior meeting.", zh: '因為早有會議安排，我只好推掉他們的邀請。' },
        { en: "They turned down our request for a deadline extension.", zh: '他們回絕了我們延後截止日的要求。' }
      ],
      note: '片語動詞 turn down 語氣比 refuse 緩和、比 decline 口語，日常與職場對話最萬用。'
    },
    {
      title: 'deny（否認事實／不給予權利）',
      color: '#E67E22',
      examples: [
        { en: "The company denied any involvement in the data leak.", zh: '該公司否認涉入這起資料外洩事件。' },
        { en: "Access was denied because my password had expired.", zh: '因為密碼過期，存取權限遭到拒絕。' }
      ],
      note: '別把 deny 和 refuse 搞混！deny 是「否認做過某事」或「不核准權限（visa / access）」。'
    },
    {
      title: '語法結構速查表',
      color: '#16A085',
      examples: [
        { en: "He refused to sign / declined to sign the form.", zh: 'refuse / decline 可接 to V（拒絕做某事）。' },
        { en: "They rejected the draft / denied stealing the code.", zh: 'reject 只接名詞；deny 接名詞或 V-ing！' }
      ],
      note: '多益常考句型陷阱：看到後面有 to V，只能選 refuse 或 decline，絕不能選 reject 或 deny。'
    }
  ],
  mistake: {
    wrong: "He rejected to attend the dinner because he was sick.",
    right: "He declined to attend the dinner because he was sick.",
    why: 'reject 不能接 to V，且對晚宴邀請用 reject 語氣太像「審查駁回」；禮貌婉拒邀請應說 decline to attend 或 turn down the invitation。'
  },
  remember: '禮貌婉拒用 decline、堅決不肯用 refuse、審查駁回用 reject（不接 to V）、否認事實用 deny。'
};

window.MINDMAP_DATA['B2-28'] = {
  title: '高頻同義詞辨析（persuade / convince / assure）',
  center: 'persuade · convince\nassure',
  core: '這三個字都和「讓別人相信或答應」有關：persuade 強調說服去「行動」、convince 強調讓對方心裡「信服」、assure 則是讓對方「安心」。',
  branches: [
    {
      title: 'persuade（說服某人去做某事）',
      color: '#D9534F',
      examples: [
        { en: "We persuaded the client to extend the contract for another year.", zh: '我們說服客戶將合約再續約一年。' },
        { en: "She persuaded him not to quit before getting a new offer.", zh: '她說服他在拿到新錄取通知前別離職。' }
      ],
      note: '核心是「改變行為」！最常用句型：persuade sb to V / persuade sb into V-ing。'
    },
    {
      title: 'convince（使某人深信某個觀點）',
      color: '#2980B9',
      examples: [
        { en: "The survey data convinced management that the market is shifting.", zh: '調查數據讓管理層確信市場正在轉變。' },
        { en: "I'm not fully convinced of the plan's feasibility.", zh: '我對這個計畫的可行性還沒有完全信服。' }
      ],
      note: '核心是「改變想法」！常用句型：convince sb that... / convince sb of + 名詞 / be convinced that。'
    },
    {
      title: 'assure（向某人保證以消除疑慮）',
      color: '#27AE60',
      examples: [
        { en: "I can assure you that your data is completely safe.", zh: '我可以向你保證，你的資料絕對安全。' },
        { en: "She assured the team of her full support.", zh: '她向團隊保證會全力支持。' }
      ],
      note: 'assure 後面「一定要接人（assure sb that...）」，用來安撫擔心或展現承諾。'
    },
    {
      title: 'reassure（再次安撫、打消焦慮）',
      color: '#8E44AD',
      examples: [
        { en: "The CEO reassured investors that layoffs were not planned.", zh: '執行長安撫投資人，表示目前沒有裁員計畫。' },
        { en: "It's reassuring to know we have a solid backup plan.", zh: '知道我們有紮實的備案讓人放心多了。' }
      ],
      note: '比 assure 多了一層「對方原本很焦慮，你特別安撫他」的情感溫度。'
    },
    {
      title: '順便區分：ensure（確保某事發生）',
      color: '#E67E22',
      examples: [
        { en: "Please ensure that all doors are locked before leaving.", zh: '離開前請確保所有門都已上鎖。' },
        { en: "Double-checking ensures accuracy in financial reports.", zh: '再次核對能確保財報的準確性。' }
      ],
      note: 'ensure 後面直接接「事情或 that 子句」，絕不能接人（不可說 ensure you that...）！'
    },
    {
      title: '多益必考：四字受詞一眼分辨',
      color: '#16A085',
      examples: [
        { en: "Assure / Convince / Persuade + 人（sb）", zh: '這三個動詞後面都要先接「人」當受詞！' },
        { en: "Ensure + 事 / that 子句（不接人）", zh: '確保某事發生用 ensure，別和 assure 混用。' }
      ],
      note: '考題空格後面若直接是 that 子句沒有人，秒選 ensure；若有 you / the client，看語意選 assure 或 convince。'
    }
  ],
  mistake: {
    wrong: "I ensure you that the package will arrive on time. / He assured that it was safe.",
    right: "I assure you that the package will arrive on time. / He ensured that it was safe.",
    why: 'assure 後面一定要接「人（assure you）」；ensure 後面不能接人，只能接「事情或 that 子句」。'
  },
  remember: '說服行動 persuade sb to V、使之心服 convince sb that、安撫保證 assure sb that、確保某事 ensure that！'
};

window.MINDMAP_DATA['B2-29'] = {
  title: '複合形容詞（time-consuming、well-known、cost-effective）',
  center: 'Compound\nAdjectives',
  core: '複合形容詞用連字號（-）把兩個字黏成一個精準形容詞，讓商業寫作與簡報濃縮俐落，重點在於「放名詞前加連字號」與「數字名詞不加 s」。',
  branches: [
    {
      title: '名詞 + V-ing（主動進行性質）',
      color: '#D9534F',
      examples: [
        { en: "Manual data entry is a time-consuming process.", zh: '手動輸入資料是個很耗時的過程。' },
        { en: "This is a groundbreaking innovation in battery tech.", zh: '這是電池技術的一項開創性創新。' }
      ],
      note: '常見字：time-consuming（耗時的）、thought-provoking（發人深省的）、record-breaking（破紀錄的）。'
    },
    {
      title: '副詞／名詞 + p.p.（被動完成性質）',
      color: '#2980B9',
      examples: [
        { en: "We need a well-structured plan before pitching.", zh: '提案前我們需要一份架構完善的計畫。' },
        { en: "Our decisions should be data-driven, not based on guesses.", zh: '我們的決策應該以數據為導向，而不是靠猜測。' }
      ],
      note: '高頻商務字：well-known、highly-skilled、data-driven、tailor-made（量身打造的）。'
    },
    {
      title: '名詞 + 形容詞（職場高頻評價字）',
      color: '#27AE60',
      examples: [
        { en: "Switching to cloud storage proved very cost-effective.", zh: '改用雲端儲存證明非常具成本效益。' },
        { en: "The app has a user-friendly design and eco-friendly packaging.", zh: '這款 App 設計親民，而且採用環保包裝。' }
      ],
      note: 'cost-effective（高性價比／具成本效益）、user-friendly（好上手的）、risk-free（無風險的）。'
    },
    {
      title: '數字 + 單數名詞（絕不加 s！）',
      color: '#8E44AD',
      examples: [
        { en: "We scheduled a two-hour workshop for new hires.", zh: '我們為新人安排了一場兩小時的工作坊。' },
        { en: "She signed a three-year contract with a five-star hotel.", zh: '她與一家五星級飯店簽了三年合約。' }
      ],
      note: '放在名詞前當形容詞時，連字號裡的名詞一律保持單數：a ten-minute break（不可寫 ten-minutes）！'
    },
    {
      title: '形容詞 + 名詞-ed（描述特質與外觀）',
      color: '#E67E22',
      examples: [
        { en: "Good leaders stay open-minded during brainstorming.", zh: '優秀的領導者在腦力激盪時會保持開放心態。' },
        { en: "We need a long-term, clear-headed strategy.", zh: '我們需要一個長期且頭腦清醒的策略。' }
      ],
      note: 'open-minded（心胸開放的）、short-sighted（短視近利的）、old-fashioned（過時的）。'
    },
    {
      title: '連字號（Hyphen）何時加、何時省略？',
      color: '#16A085',
      examples: [
        { en: "It's an up-to-date report. → The report is up to date.", zh: '放在名詞「前面」要加連字號；放在 be 動詞「後面」通常不加！' },
        { en: "She is a well-known author. → The author is well known.", zh: '注意：ly 副詞開頭（如 highly qualified staff）通常不加連字號。' }
      ],
      note: '掌握名詞前加連字號的原則，英文履歷和商業書信立刻顯得專業細心。'
    }
  ],
  mistake: {
    wrong: "We had a three-hours meeting and took a ten-minutes break.",
    right: "We had a three-hour meeting and took a ten-minute break.",
    why: '複合形容詞放在名詞前修飾時，裡面的單位名詞（hour / minute / year / dollar）永遠是單數，絕不加 s！'
  },
  remember: '名詞前加連字號變超精準形容詞；遇到「數字-名詞」結構，名詞永遠不加 s！'
};

window.MINDMAP_DATA['B2-30'] = {
  title: '職場常用縮寫與術語（FYI、ASAP、KPI、ETA）',
  center: 'Workplace\nAcronyms',
  core: '外商 Email、Slack 訊息和跨國會議充滿英文縮寫，懂這些術語不只秒懂同事意思，更能避免誤判急迫性或搞錯截止時間！',
  branches: [
    {
      title: '時間與急迫度（ASAP / EOD / ETA / TBD）',
      color: '#D9534F',
      examples: [
        { en: "Please send the updated deck by EOD Friday.", zh: '請在週五下班前（End of Day）寄出更新版簡報。' },
        { en: "What's the ETA on the bug fix? The launch date is still TBD.", zh: '修好錯誤的預計時間（Estimated Time of Arrival）是什麼時候？上線日目前待定（To Be Determined）。' }
      ],
      note: 'ASAP（儘快）語氣偏急，對主管或客戶建議改說 at your earliest convenience。'
    },
    {
      title: 'Email 與協作（FYI / CC / BCC / OOO）',
      color: '#2980B9',
      examples: [
        { en: "FYI, the client moved the call to 3 p.m.", zh: '供你參考（For Your Information），客戶把通話改到下午三點了。' },
        { en: "I'll be OOO next week; please CC my colleague for urgent issues.", zh: '我下週休假不在辦公室（Out of Office），急事請副本抄送（CC）我同事。' }
      ],
      note: 'CC（副本抄送，大家看得到）、BCC（密件副本，收件人彼此看不到）。'
    },
    {
      title: '績效與商業指標（KPI / ROI / OKR）',
      color: '#27AE60',
      examples: [
        { en: "We exceeded our Q3 KPIs by 12%.", zh: '我們第三季的關鍵績效指標（KPI）超標了 12%。' },
        { en: "Management wants to see a clear ROI before approving the ad spend.", zh: '管理層核准廣告費前，想先看到明確的投資報酬率（Return on Investment）。' }
      ],
      note: 'KPI（關鍵績效指標）、ROI（投資報酬率）、OKR（目標與關鍵結果）、B2B / B2C（企業對企業／消費者）。'
    },
    {
      title: '會議與專案術語（MoM / POC / SLA）',
      color: '#8E44AD',
      examples: [
        { en: "I'll share the MoM right after today's sync.", zh: '今天的同步會議結束後我馬上分享會議紀錄（Minutes of Meeting）。' },
        { en: "Sarah is our main POC for the Taipei account.", zh: 'Sarah 是我們台北客戶的主要聯絡窗口（Point of Contact）。' }
      ],
      note: 'MoM（會議紀錄，財務上也指月增率 Month-over-Month）、POC（聯絡窗口或概念驗證 Proof of Concept）。'
    },
    {
      title: '法務與人事縮寫（NDA / HR / PTO / WFH）',
      color: '#E67E22',
      examples: [
        { en: "Both parties must sign an NDA before sharing source code.", zh: '分享原始碼前，雙方必須簽署保密協議（Non-Disclosure Agreement）。' },
        { en: "I'm taking two days of PTO next week, then WFH on Friday.", zh: '我下週請兩天帶薪假（Paid Time Off），週五在家工作（Work From Home）。' }
      ],
      note: 'PTO（帶薪休假）、WFH（在家上班）、NDA（保密協議）是外商日日必看字。'
    },
    {
      title: '常見誤用提醒（RSVP / P.S. / FAQ）',
      color: '#16A085',
      examples: [
        { en: "Please RSVP by Wednesday so we can book catering.", zh: '請在週三前確認是否出席（源自法文，本身已含「請回覆」）。' },
        { en: "Check the FAQ page before submitting a support ticket.", zh: '提交客服單前，請先查看常見問題（Frequently Asked Questions）。' }
      ],
      note: '縮寫當名詞用時注意冠詞發音：an NDA（/ɛn/ 母音開頭）、an FAQ、a KPI（/keɪ/ 子音開頭）。'
    }
  ],
  mistake: {
    wrong: "Please finish this report ASAP! (寫給剛認識的客戶) / We signed a NDA.",
    right: "Could you please share this at your earliest convenience? / We signed an NDA.",
    why: '對客戶或長官直接丟 ASAP 顯得太催促失禮；此外 NDA 唸成 /ɛn-di-eɪ/ 是母音開頭，前面冠詞要配 an！'
  },
  remember: '縮寫冠詞看「發音」不看字母（an NDA / an FAQ / a KPI）；對外少用命令式的 ASAP，改用 by EOD 或具體日期更專業。'
};

window.MINDMAP_DATA['B2-31'] = {
  title: '強語氣形容詞（boiling、exhausted、hilarious）',
  center: 'Extreme\nAdjectives',
  core: '老是講 very hot、very tired、very funny 聽起來很平淡！換成 boiling、exhausted、hilarious 等極端形容詞，語氣立刻生動道地，而且搭配副詞也有專屬規則。',
  branches: [
    {
      title: '感覺與狀態（tired → exhausted）',
      color: '#D9534F',
      examples: [
        { en: "After three back-to-back flights, I'm completely exhausted.", zh: '連搭三班飛機後，我整個人精疲力竭。' },
        { en: "Let's grab lunch—I'm absolutely starving!", zh: '我們去吃午餐吧，我快餓扁了！' }
      ],
      note: 'very tired → exhausted；very hungry → starving；very angry → furious；very scared → terrified。'
    },
    {
      title: '溫度與天氣（hot → boiling / cold → freezing）',
      color: '#2980B9',
      examples: [
        { en: "Taipei summers are boiling, especially in July.", zh: '台北的夏天熱到像在煮開水，尤其是七月。' },
        { en: "Turn up the heater—it's freezing in this conference room.", zh: '暖氣調高一點，這間會議室冷得要命。' }
      ],
      note: 'very hot → boiling / scorching；very cold → freezing。'
    },
    {
      title: '大小與數量（big → enormous / small → tiny）',
      color: '#27AE60',
      examples: [
        { en: "That single bug caused an enormous loss in revenue.", zh: '光是那一個錯誤就造成龐大的營收損失。' },
        { en: "The font on this slide is tiny; nobody in the back can read it.", zh: '這張簡報的字體小到不行，後面根本沒人看得到。' }
      ],
      note: 'very big → huge / enormous / massive；very small → tiny / microscopic。'
    },
    {
      title: '評價與感受（good → outstanding / funny → hilarious）',
      color: '#8E44AD',
      examples: [
        { en: "Her keynote speech was truly brilliant.", zh: '她的主題演講真的精彩絕倫。' },
        { en: "The ad campaign was hilarious and went viral overnight.", zh: '那支廣告超爆笑，一夜之間就爆紅了。' }
      ],
      note: 'very good → brilliant / outstanding / superb；very bad → awful / dreadful；very funny → hilarious。'
    },
    {
      title: '核心規則：不能配 very！改配 absolutely',
      color: '#E67E22',
      examples: [
        { en: "I was absolutely furious when the shipment vanished.", zh: '貨品憑空消失時，我簡直氣炸了。' },
        { en: "The view from the summit was totally breathtaking.", zh: '山頂的景色簡直美到令人屏息。' }
      ],
      note: '極端形容詞本身已經含「very」，不可加 very 或 a bit；要加強語氣請用 absolutely、completely、totally、utterly！'
    },
    {
      title: '萬用通吃副詞：really',
      color: '#16A085',
      examples: [
        { en: "I'm really tired. / I'm really exhausted.", zh: '口語裡 really 既可以修飾普通形容詞，也可以修飾極端形容詞！' },
        { en: "The presentation was really good. / really brilliant.", zh: '不確定能不能加 very 時，用 really 最安全自然。' }
      ],
      note: '一般形容詞（very / quite / fairly）；極端形容詞（absolutely / completely / totally）；兩邊都通（really）。'
    }
  ],
  mistake: {
    wrong: "I was very exhausted after the conference, and the room was very freezing.",
    right: "I was completely / absolutely exhausted after the conference, and the room was freezing.",
    why: 'exhausted（＝very tired）和 freezing（＝very cold）已經包含「非常」的意思，不能再加 very，要改用 absolutely / completely / really。'
  },
  remember: '用極端形容詞取代 very + 普通詞；加強語氣絕不用 very，一律換成 absolutely / completely / really！'
};

window.MINDMAP_DATA['B2-32'] = {
  title: '常見中式直譯誤區（open the light、very like）',
  center: 'Chinglish\nTraps 1',
  core: '許多台灣人講英文文法沒錯，卻讓外國人一頭霧水，往往是因為「直接把中文逐字翻成英文」！換掉這六大高頻中式直譯，道地度瞬間大升級。',
  branches: [
    {
      title: '開關電器：別說 open / close！',
      color: '#D9534F',
      examples: [
        { en: "Could you turn on the lights and turn off the AC?", zh: '你可以開一下燈、關一下冷氣嗎？' },
        { en: "Please switch off your phone during the briefing.", zh: '簡報期間請將手機關機。' }
      ],
      note: '門窗、書本、檔案用 open / close；燈、冷氣、電腦、水龍頭一律用 turn on / turn off（或 switch on/off）。'
    },
    {
      title: '「很喜歡」不能說 very like！',
      color: '#2980B9',
      examples: [
        { en: "I really like your design concept.", zh: '我很喜歡你的設計概念。' },
        { en: "I like this proposal very much.", zh: '我非常喜歡這份提案（very much 放句尾）。' }
      ],
      note: 'very 不能直接修飾動詞！修飾動詞要用 really（放動詞前）或 very much（放句尾）。'
    },
    {
      title: '「吃藥／喝湯」動詞搭配不同',
      color: '#27AE60',
      examples: [
        { en: "Remember to take your medicine after meals.", zh: '記得飯後要吃藥（絕不說 eat medicine）。' },
        { en: "Would you like to have some soup?", zh: '你要喝點湯嗎？（英文說 eat / have soup，不說 drink soup）。' }
      ],
      note: '吃藥用 take medicine；湯通常用湯匙喝，英文多說 eat / have soup；抽菸說 smoke，不說 eat cigarettes。'
    },
    {
      title: '價格高低 vs. 物品貴賤',
      color: '#8E44AD',
      examples: [
        { en: "The price is too high. / This laptop is too expensive.", zh: '價格太高（high / low）；東西太貴（expensive / cheap）。' },
        { en: "Housing prices in Taipei are very high.", zh: '台北的房價很高（不說 prices are expensive）。' }
      ],
      note: 'price 是數字概念，只能用 high / low 形容；商品本身才用 expensive / cheap。'
    },
    {
      title: '「接電話／塞車」別照字面翻',
      color: '#E67E22',
      examples: [
        { en: "Sorry I missed your call—I couldn't answer the phone.", zh: '抱歉漏接電話，我當時沒辦法接（answer / pick up，不說 receive the phone）。' },
        { en: "I was stuck in heavy traffic this morning.", zh: '我今天早上遇到大塞車（heavy traffic，不說 crowded / big traffic）。' }
      ],
      note: '大雨也是 heavy rain（不是 big rain）；大風是 strong wind（不是 big wind）。'
    },
    {
      title: '「學習知識／打電腦」道地說法',
      color: '#16A085',
      examples: [
        { en: "I gained a lot of valuable knowledge from the workshop.", zh: '我從工作坊學到很多寶貴知識（gain / acquire knowledge，不說 learn knowledge）。' },
        { en: "He spent all night playing video games.", zh: '他整晚都在打電動（不說 play computer）。' }
      ],
      note: '動詞＋名詞的固定搭配（Collocation）比單字量更決定你聽起來像不像母語者。'
    }
  ],
  mistake: {
    wrong: "I very like this café, even though the price is a bit expensive.",
    right: "I really like this café, even though the prices are a bit high.",
    why: 'very 不能修飾動詞 like（改用 really like）；price 只能配 high / low，不能配 expensive。'
  },
  remember: '避開中式直譯口訣：電器 turn on/off、動詞配 really、價格論 high/low、吃藥用 take、雨大車多用 heavy！'
};

window.MINDMAP_DATA['B2-33'] = {
  title: '會議與溝通片語動詞（bring up、follow up、wrap up）',
  center: 'Meeting\nPhrasal Verbs',
  core: '外商開會最常聽見的不是艱深長字，而是 bring up、follow up、wrap up 這些精簡片語動詞！學會這六組，主持和參與英文會議立刻游刃有餘。',
  branches: [
    {
      title: 'bring up（提出某個議題）',
      color: '#D9534F',
      examples: [
        { en: "I'd like to bring up a concern about the budget.", zh: '我想提出一個關於預算的疑慮。' },
        { en: "Thanks for bringing that up—let's add it to the agenda.", zh: '謝謝你提出這點，我們把它加入議程吧。' }
      ],
      note: '把某話題「端上檯面討論」，代名詞（it / that）必須放中間：bring it up。'
    },
    {
      title: 'go over / run through（快速檢視／過一遍）',
      color: '#2980B9',
      examples: [
        { en: "Let's quickly go over the action items from last week.", zh: '我們快速過一遍上週的待辦事項。' },
        { en: "I'll run through the key numbers in five minutes.", zh: '我花五分鐘帶大家看過關鍵數字。' }
      ],
      note: 'go over 偏「仔細檢查複習」；run through 偏「快速瀏覽一遍」。'
    },
    {
      title: 'follow up (on / with)（後續追蹤）',
      color: '#27AE60',
      examples: [
        { en: "I'll follow up with the vendor tomorrow morning.", zh: '我明天早上會再跟供應商追蹤進度。' },
        { en: "Can you follow up on the client's shipping request?", zh: '你能追蹤一下客戶的出貨需求嗎？' }
      ],
      note: '追蹤「人」搭 with（follow up with sb）；追蹤「事」搭 on（follow up on sth）。'
    },
    {
      title: 'point out / spell out（指出／講清楚細節）',
      color: '#8E44AD',
      examples: [
        { en: "She pointed out a calculation error on slide six.", zh: '她指出了第六頁簡報上的一個計算錯誤。' },
        { en: "Could you spell out the exact terms of the warranty?", zh: '你可以把保固的確切條款講清楚嗎？' }
      ],
      note: 'point out（點出重點或錯誤）；spell out（把細節攤開說明白）。'
    },
    {
      title: 'wrap up（收尾／結束會議）',
      color: '#E67E22',
      examples: [
        { en: "We only have five minutes left, so let's wrap up.", zh: '我們只剩五分鐘，那我們準備收尾吧。' },
        { en: "To wrap things up, I'll summarize our next steps.", zh: '為了做個總結，我來摘要一下我們的下一步。' }
      ],
      note: '會議快超時的神句：Let\'s wrap up here and continue via email。'
    },
    {
      title: 'circle back / touch base（稍後再回來談／簡短聯繫）',
      color: '#16A085',
      examples: [
        { en: "Let's circle back to pricing once we have more data.", zh: '等我們有更多數據後，再回頭討論定價。' },
        { en: "I'll touch base with you on Thursday to check progress.", zh: '我週四再跟你簡短對一下進度。' }
      ],
      note: '外商會議超高頻慣用語：circle back（改天／稍後再回頭談）、touch base（簡短聯繫同步）。'
    }
  ],
  mistake: {
    wrong: "I will follow up the client about the quotation tomorrow.",
    right: "I will follow up with the client on the quotation tomorrow.",
    why: 'follow up 是不及物片語動詞，後面不能直接接人或事；追蹤人要加 with，追蹤事情要加 on。'
  },
  remember: '開會一條龍：go over（過議程）→ bring up（提議題）→ point out（指問題）→ wrap up（收尾）→ follow up with/on（會後追蹤）。'
};

window.MINDMAP_DATA['B2-34'] = {
  title: '專案管理片語動詞（carry out、fall behind、push back）',
  center: 'Project\nPhrasal Verbs',
  core: '管理專案進度時，從啟動執行（carry out）、進度落後（fall behind）、排程延後（push back）到排除障礙（iron out），這六組片語動詞天天用得到。',
  branches: [
    {
      title: 'carry out（執行計畫／調查）',
      color: '#D9534F',
      examples: [
        { en: "The QA team carried out extensive stress tests.", zh: '品保團隊執行了大規模的壓力測試。' },
        { en: "We need to carry out a market survey before launching.", zh: '上市前我們需要執行一次市場調查。' }
      ],
      note: '比 do 更正式專業，常搭配 plan、survey、research、test、audit。'
    },
    {
      title: 'fall behind (on / with)（進度落後）',
      color: '#2980B9',
      examples: [
        { en: "We fell behind schedule due to a shortage of parts.", zh: '因為零件短缺，我們進度落後了。' },
        { en: "Don't fall behind on your weekly reports.", zh: '別讓你的週報進度落後了。' }
      ],
      note: '反義是 catch up (on)（趕上進度）或 stay ahead of schedule（保持超前）。'
    },
    {
      title: 'push back / bring forward（延後／提前排程）',
      color: '#27AE60',
      examples: [
        { en: "We had to push back the launch by two weeks.", zh: '我們只好把上市日期往後延兩週。' },
        { en: "Could we bring the deadline forward to Wednesday?", zh: '我們可以把截止日提前到週三嗎？' }
      ],
      note: 'push back 也可指「反對／擋下不合理需求」（push back on unrealistic deadlines）。'
    },
    {
      title: 'roll out / phase out（分批推出／逐步淘汰）',
      color: '#8E44AD',
      examples: [
        { en: "We're rolling out the new app update across Asia this week.", zh: '我們本週正在全亞洲陸續推出新版 App 更新。' },
        { en: "The company plans to phase out paper invoices by next year.", zh: '公司計畫在明年之前逐步淘汰紙本發票。' }
      ],
      note: 'roll out（正式推行／上線）與 phase out（漸進退場）是產品經理必備對照組。'
    },
    {
      title: 'iron out / sort out（解決小問題／理清）',
      color: '#E67E22',
      examples: [
        { en: "We just need to iron out a few minor details before signing.", zh: '簽約前我們只需要把幾個小細節敲定處理好。' },
        { en: "IT is working to sort out the login issue.", zh: '資訊部門正在處理登入異常的問題。' }
      ],
      note: 'iron out 像「把皺摺燙平」，專指把最後剩下的小卡關或細節修順。'
    },
    {
      title: 'call off / put off（取消 vs. 延期）',
      color: '#16A085',
      examples: [
        { en: "They called off the outdoor launch due to the typhoon.", zh: '因為颱風，他們取消了戶外發表會（徹底取消）。' },
        { en: "Let's not put off this decision any longer.", zh: '我們別再把這個決定一拖再拖了（延期／拖延）。' }
      ],
      note: '多益超高頻混淆題：call off＝cancel（取消不辦）；put off＝postpone（延後再辦）。'
    }
  ],
  mistake: {
    wrong: "Because the manager was sick, we called off the meeting to next Monday.",
    right: "Because the manager was sick, we put off / pushed back the meeting to next Monday.",
    why: 'call off 是「徹底取消」，後面不會接「改到下週一」；延後到另一個時間點要用 put off、postpone 或 push back。'
  },
  remember: '取消 call off、延期 put off / push back、執行 carry out、推出 roll out、排雷修順 iron out！'
};

window.MINDMAP_DATA['B2-35'] = {
  title: '三字片語動詞（come up with、live up to、catch up with）',
  center: 'Three-word\nPhrasal Verbs',
  core: '三字片語動詞由「動詞 + 副詞 + 介系詞」組成，結構固定「不可拆開」，受詞永遠放在最後面，在 B2 閱讀與口說出現頻率極高！',
  branches: [
    {
      title: 'come up with（想出點子／方案）',
      color: '#D9534F',
      examples: [
        { en: "Our team came up with a clever way to cut shipping costs.", zh: '我們團隊想出了一個降低運費的巧妙方法。' },
        { en: "We need to come up with a Plan B before tomorrow's pitch.", zh: '明天提案前我們得想出一個備案。' }
      ],
      note: '常搭配 an idea、a solution、a plan、a proposal，開會腦力激盪必備！'
    },
    {
      title: 'live up to（達到期望／符合標準）',
      color: '#2980B9',
      examples: [
        { en: "The new model really lived up to all the hype.", zh: '這款新機真的不負眾望。' },
        { en: "Sadly, the hotel didn't live up to our expectations.", zh: '可惜這家飯店沒有達到我們的期待。' }
      ],
      note: '高頻搭配：live up to expectations（符合期待）、live up to its reputation（名副其實）。'
    },
    {
      title: 'catch up with / keep up with（追上／跟上）',
      color: '#27AE60',
      examples: [
        { en: "It's hard to keep up with the rapid pace of AI.", zh: '很難跟上 AI 飛快的發展步調。' },
        { en: "Let's grab coffee next week to catch up with each other.", zh: '下週喝杯咖啡敘敘舊、更新近況吧。' }
      ],
      note: 'keep up with（持續跟上不落隊）；catch up with（從落後追上，或和老友敘舊）。'
    },
    {
      title: 'put up with（忍受／容忍）',
      color: '#8E44AD',
      examples: [
        { en: "I can't put up with this slow Wi-Fi any longer.", zh: '我再也受不了這麼慢的 Wi-Fi 了。' },
        { en: "Customers won't put up with poor after-sales service.", zh: '顧客不會容忍糟糕的售後服務。' }
      ],
      note: '等同於 tolerate，但口語自然得多，常以否定或疑問句出現。'
    },
    {
      title: 'run out of / cut down on（用完／減少）',
      color: '#E67E22',
      examples: [
        { en: "We're running out of time, so let's skip the intro.", zh: '我們時間快不夠了，直接跳過開場吧。' },
        { en: "The firm is cutting down on unnecessary travel expenses.", zh: '公司正在削減不必要的差旅開支。' }
      ],
      note: 'run out of（耗盡時間／資源／庫存）；cut down on（減少攝取、花費或用量）。'
    },
    {
      title: 'look forward to / get away with（期待／僥倖逃過）',
      color: '#16A085',
      examples: [
        { en: "We look forward to hearing from you soon.", zh: '我們期待很快收到您的回覆（to 是介系詞，接 V-ing！）。' },
        { en: "You can't get away with ignoring safety protocols.", zh: '你不能無視安全規範還想僥倖過關。' }
      ],
      note: '所有三字片語動詞的最後一個字都是「介系詞」，後面若接動詞一律改 V-ing！'
    }
  ],
  mistake: {
    wrong: "I look forward to meet you next week. / We need to come up a solution with.",
    right: "I look forward to meeting you next week. / We need to come up with a solution.",
    why: 'look forward to 的 to 是介系詞，後面必須用 V-ing（meeting）；三字片語動詞不可拆開，受詞一律放最後面。'
  },
  remember: '三字片語動詞兩大鐵律：絕不拆開（受詞放最後）、後面遇動詞一律變 V-ing！'
};


window.MINDMAP_DATA['B2-36'] = {
  title: 'cut 與 set 家族片語動詞',
  center: 'Phrasal Verbs:\ncut & set',
  core: 'cut（切斷／縮減）與 set（建立／出發／擱置）在職場、生活與多益題庫中極度高頻，記住介系詞的空間畫面就能一次記牢！',
  branches: [
    {
      title: 'cut back (on) / cut down (on)（縮減開支或用量）',
      color: '#D9534F',
      examples: [
        { en: "We had to cut back on marketing spend this quarter.", zh: '我們這一季不得不縮減行銷預算。' },
        { en: "I'm trying to cut down on caffeine after 2 p.m.", zh: '我正在試著下午兩點後減少攝取咖啡因。' }
      ],
      note: 'cut back on 常指企業「縮減預算／人力」；cut down on 生活與職場都通用。'
    },
    {
      title: 'cut off（切斷／中斷通話）',
      color: '#2980B9',
      examples: [
        { en: "Sorry, my signal dropped and we got cut off.", zh: '抱歉，我訊號斷了，我們剛才通話斷線了。' },
        { en: "Power was cut off during the storm.", zh: '暴風雨期間電力中斷了。' }
      ],
      note: '也可指講話被打斷（Don\'t cut me off!）或開車突然插隊切進來。'
    },
    {
      title: 'cut out (for)（刪除／天生適合）',
      color: '#27AE60',
      examples: [
        { en: "Let's cut out the jargon so clients understand us.", zh: '我們把專業術語刪掉，好讓客戶聽得懂。' },
        { en: "She is really cut out for leadership.", zh: '她天生就適合當領導者。' }
      ],
      note: 'be cut out for + 名詞／V-ing＝「天生適合做某種工作或角色」。'
    },
    {
      title: 'set up（建立／安排會議／安裝）',
      color: '#8E44AD',
      examples: [
        { en: "I'll set up a Zoom call for tomorrow at ten.", zh: '我來安排明天十點的 Zoom 視訊會議。' },
        { en: "They set up a regional office in Singapore last year.", zh: '他們去年在新加坡設立了區域辦公室。' }
      ],
      note: '職場萬用神字：set up a meeting（約會議）、set up an account（建立帳號）、set up a company（創業）。'
    },
    {
      title: 'set aside / set back（預留／拖延阻礙）',
      color: '#E67E22',
      examples: [
        { en: "We set aside 10% of the budget for emergencies.", zh: '我們預留了 10% 的預算以備不時之需。' },
        { en: "The factory fire set the project back by three weeks.", zh: '工廠失火讓專案進度倒退了三週。' }
      ],
      note: 'set aside（挪出時間或金錢預留）；setback 連寫當名詞就是「挫折／阻礙」。'
    },
    {
      title: 'set off / set out（出發／著手進行）',
      color: '#16A085',
      examples: [
        { en: "We set off at 6 a.m. to beat the morning traffic.", zh: '我們早上六點就出發，以避開上班尖峰車潮。' },
        { en: "She set out to build an affordable language app.", zh: '她著手打造一款平價的語言學習 App。' }
      ],
      note: 'set off（出發，也可指觸發警報 set off the alarm）；set out to V（懷抱目標著手展開）。'
    }
  ],
  mistake: {
    wrong: "Let's set up for a meeting next Tuesday. / We got cut down on the phone.",
    right: "Let's set up a meeting next Tuesday. / We got cut off on the phone.",
    why: 'set up 是及物片語動詞，直接接 a meeting（不加 for）；電話斷線固定用 cut off，不是 cut down。'
  },
  remember: 'cut 看縮減與切斷（cut back / cut off）；set 看安排、預留與出發（set up / set aside / set out）。'
};

window.MINDMAP_DATA['B2-37'] = {
  title: 'work 與 figure 家族片語動詞',
  center: 'Phrasal Verbs:\nwork & figure',
  core: '遇到難題想辦法解決、評估計畫行不行得通、算出成本數字，母語者幾乎天天都在用 work out 和 figure out！',
  branches: [
    {
      title: 'work out（解決／順利進展／運動）',
      color: '#D9534F',
      examples: [
        { en: "Don't worry—I'm sure everything will work out fine.", zh: '別擔心，我相信一切最後都會順利解決的。' },
        { en: "We need to work out the logistics before Friday.", zh: '我們得在週五前把後勤細節規劃出來。' }
      ],
      note: 'work out 有三大義：① 擬出／算出答案 ② 事情順利發展 ③ 健身運動（I work out three times a week）。'
    },
    {
      title: 'work on（致力於／持續改進）',
      color: '#2980B9',
      examples: [
        { en: "I'm currently working on the Q4 sales forecast.", zh: '我目前正在做第四季的銷售預測。' },
        { en: "He's working on improving his public speaking skills.", zh: '他正努力精進自己的公開演說技巧。' }
      ],
      note: '別人問你最近忙什麼，回 I\'m working on + 專案名，最自然道地！'
    },
    {
      title: 'work around / work through（繞過障礙／逐步處理）',
      color: '#27AE60',
      examples: [
        { en: "We found a way to work around the software limitation.", zh: '我們找到了繞過這個軟體限制的變通方法。' },
        { en: "Let's work through these customer tickets one by one.", zh: '我們把這些客服單一件一件處理完吧。' }
      ],
      note: '名詞 workaround 在科技與職場超常用，指「臨時變通解法」。'
    },
    {
      title: 'figure out（想通／弄明白／找出解法）',
      color: '#8E44AD',
      examples: [
        { en: "I can't figure out why the spreadsheet formula broke.", zh: '我想不透為什麼試算表公式壞掉了。' },
        { en: "We'll figure it out together after lunch.", zh: '我們午飯後一起把它搞定。' }
      ],
      note: '常接 Wh- 子句（figure out how / why / what...）或受詞，代名詞放中間：figure it out。'
    },
    {
      title: 'figure in / figure on（把…算進去／預料指望）',
      color: '#E67E22',
      examples: [
        { en: "Did you figure in shipping and customs fees?", zh: '你有把運費和關稅算進去嗎？' },
        { en: "We hadn't figured on the project taking this long.", zh: '我們原本沒料到這個專案會花這麼久。' }
      ],
      note: '報價與估算時用 figure in（納入計算）超專業！'
    },
    {
      title: '對比：work out vs. figure out',
      color: '#16A085',
      examples: [
        { en: "Can you figure out what caused the crash?", zh: '偏重「動腦理解原因或真相」。' },
        { en: "Let's work out a fair payment schedule.", zh: '偏重「一步步討論、設計或協商出具體方案」。' }
      ],
      note: '在「解決問題／算出數字」的語境下，兩者常可互換，都很道地。'
    }
  ],
  mistake: {
    wrong: "I am working the new project right now, and I can't figure out that why it failed.",
    right: "I am working on the new project right now, and I can't figure out why it failed.",
    why: '「進行某項專案」必須加介系詞 on（work on）；figure out 後面直接接 why 子句，不要多加 that。'
  },
  remember: '手頭在忙 work on、順利搞定 work out、想通原因 figure out、把成本算進去 figure in！'
};

window.MINDMAP_DATA['B2-38'] = {
  title: '主持與參與英文會議常用句',
  center: 'Running & Joining\nMeetings',
  core: '英文開會不靠臨場硬翻！把「開場定議程、請人發言、拉回主題、確認分工與收尾」這套黃金流程句背起來，立刻像資深外商主管一樣穩健。',
  branches: [
    {
      title: '開場與說明議程（Opening）',
      color: '#D9534F',
      examples: [
        { en: "Thanks everyone for joining. Let's get started.", zh: '謝謝大家加入，我們開始吧。' },
        { en: "Today's goal is to finalize our Q3 launch plan.", zh: '今天的目標是敲定我們第三季的上市計畫。' }
      ],
      note: '開場三步：感謝出席 → 確認議程（agenda）→ 點出本次會議目標（goal）。'
    },
    {
      title: '邀請發言與移交麥克風',
      color: '#2980B9',
      examples: [
        { en: "Alex, could you walk us through the latest sales numbers?", zh: 'Alex，可以帶我們看一下最新的業績數字嗎？' },
        { en: "Let's hear from the design team. Over to you, Mia.", zh: '我們來聽聽設計團隊的看法。交給你了，Mia。' }
      ],
      note: 'walk us through（帶我們走一遍）、Over to you（麥克風交給你）在視訊會議超好用。'
    },
    {
      title: '聚焦與拉回主題（Staying on Track）',
      color: '#27AE60',
      examples: [
        { en: "That's a great point, but let's stay focused on today's agenda.", zh: '這點很棒，不過我們先聚焦在今天的議程上。' },
        { en: "Let's take that offline so we don't run over time.", zh: '我們會後再私下討論那件事，免得會議超時。' }
      ],
      note: 'take it offline（會後另行討論）和 park that idea（先把這點子放一旁稍後談）非常禮貌專業。'
    },
    {
      title: '視訊會議突發狀況救場句',
      color: '#8E44AD',
      examples: [
        { en: "Sorry, you're on mute—we can't hear you.", zh: '不好意思，你開到靜音了，我們聽不到聲音。' },
        { en: "You're breaking up a bit. Could you repeat that last part?", zh: '你的聲音有點斷斷續續，可以重複最後那段嗎？' }
      ],
      note: 'share my screen（分享螢幕）、frozen（畫面卡住）、breaking up（聲音斷續）。'
    },
    {
      title: '確認共識與指派任務（Action Items）',
      color: '#E67E22',
      examples: [
        { en: "Just to confirm, are we all on the same page?", zh: '確認一下，我們大家對這件事的認知都一致嗎？' },
        { en: "Who will take the lead on updating the client?", zh: '誰來主導向客戶更新進度這件事？' }
      ],
      note: 'on the same page（有共識）、action item（待辦事項）、by EOD（今天下班前）。'
    },
    {
      title: '總結與收尾（Wrapping Up）',
      color: '#16A085',
      examples: [
        { en: "Before we wrap up, does anyone have any final questions?", zh: '在我們結束前，還有人有最後的問題嗎？' },
        { en: "I'll send out the meeting notes shortly. Thanks, everyone!", zh: '我待會就寄出會議紀錄。謝謝大家！' }
      ],
      note: '收尾一定要重申「誰、做什麼、何時交（Who / What / When）」，會議才算有效。'
    }
  ],
  mistake: {
    wrong: "Don't talk about this now, we have no time. / Your microphone is closed.",
    right: "Let's take this offline so we stay on schedule. / You're on mute.",
    why: '直接說 Don\'t talk about this 太生硬不禮貌，用 take this offline 更顯專業；麥克風靜音說 on mute，不說 closed。'
  },
  remember: '會議主持五步驟：get started（開場）→ walk through（報告）→ take offline（控時）→ on the same page（對焦）→ wrap up（收尾）。'
};

window.MINDMAP_DATA['B2-39'] = {
  title: '上台簡報架構：開場、轉場、引導圖表與 Q&A',
  center: 'Giving\nPresentations',
  core: '一場好聽的英文簡報不在於用多難的單字，而在於清楚的「路標語言（Signposting）」，讓台下隨時知道你現在講到哪、重點是什麼！',
  branches: [
    {
      title: '吸睛開場與大綱（Opening & Outline）',
      color: '#D9534F',
      examples: [
        { en: "Good morning, everyone. Today I'm going to walk you through our Q4 strategy.", zh: '各位早安，今天我要帶大家了解我們的第四季策略。' },
        { en: "I've divided my talk into three parts: background, solution, and next steps.", zh: '我把今天的簡報分為三部分：背景、解法與下一步。' }
      ],
      note: '一開始就告知「共幾段」和「何時開放發問」，能立刻建立專業信任感。'
    },
    {
      title: '自然轉場（Transitions）',
      color: '#2980B9',
      examples: [
        { en: "That brings me to my next point: how we reduce costs.", zh: '這正好帶出我的下一個重點：我們如何降低成本。' },
        { en: "Now, let's shift gears and look at the customer feedback.", zh: '現在我們換個方向，來看看顧客的回饋。' }
      ],
      note: '換頁別只說 Next slide! 改用 Moving on to... / Let\'s turn now to... 順暢度倍增。'
    },
    {
      title: '引導視線看圖表（Visuals & Data）',
      color: '#27AE60',
      examples: [
        { en: "As you can see from this chart, mobile traffic doubled in Q2.", zh: '從這張圖表可以看到，第二季行動端流量翻倍了。' },
        { en: "I'd like to draw your attention to the figure in the top right.", zh: '請大家把注意力放到右上角的這個數字。' }
      ],
      note: '先給結論，再指引聽眾看特定顏色或區域（the blue line / the bottom row），別把投影片唸完。'
    },
    {
      title: '強調核心訊息（Emphasizing）',
      color: '#8E44AD',
      examples: [
        { en: "The key takeaway here is that speed matters more than price.", zh: '這裡最關鍵的重點是：速度比價格更重要。' },
        { en: "What I really want to highlight is our 98% retention rate.", zh: '我真正想強調的是我們高達 98% 的留存率。' }
      ],
      note: 'key takeaway（核心收穫）、bottom line（最關鍵的結論）是外商簡報最愛用的字。'
    },
    {
      title: '有力總結（Conclusion）',
      color: '#E67E22',
      examples: [
        { en: "To sum up, investing in automation will pay for itself within a year.", zh: '總結來說，投資自動化一年內就能回本。' },
        { en: "Thank you for your attention. I'd be happy to take any questions.", zh: '謝謝各位的聆聽，我很樂意回答大家的問題。' }
      ],
      note: '切忌最後只說 That\'s all, thank you! 要用一句話重申核心呼籲（Call to Action）。'
    },
    {
      title: '從容應對 Q&A（Handling Questions）',
      color: '#16A085',
      examples: [
        { en: "That's a great question. Let me break it down into two parts.", zh: '這個問題問得很好，讓我分兩部分來說明。' },
        { en: "I don't have the exact figure on hand, so I'll follow up by email today.", zh: '我手邊沒有確切數字，今天我會用 Email 補給您。' }
      ],
      note: '不會答千萬別亂編！坦誠說 don\'t have it on hand 並承諾會後追蹤，反而更顯專業。'
    }
  ],
  mistake: {
    wrong: "Today I want to introduce our product. Next page! ... Okay, that's all.",
    right: "Today I'd like to walk you through our product. Moving on to the next slide... To sum up, thank you for your time.",
    why: '中文習慣說「介紹（introduce）」、「下一頁（next page）」、「就這樣（that\'s all）」，在英文簡報裡聽起來太生硬簡略，換成路標句立刻變專業。'
  },
  remember: '英文簡報靠路標：walk you through（開場）→ moving on to（轉場）→ draw your attention to（看圖）→ key takeaway（亮點）→ happy to take questions（Q&A）。'
};

window.MINDMAP_DATA['B2-40'] = {
  title: '商務談判、讓步與尋求雙贏',
  center: 'Negotiation\nPhrases',
  core: '好的英文談判不是硬碰硬，而是用「條件交換（If you..., we can...）」與委婉語氣守住底線、同時替雙方創造雙贏空間。',
  branches: [
    {
      title: '提出立場與條件（Opening Position）',
      color: '#D9534F',
      examples: [
        { en: "Our top priority is guaranteed delivery before November.", zh: '我們最優先考量的是保證十一月前交貨。' },
        { en: "We're looking for a long-term partnership rather than a one-off deal.", zh: '我們尋求的是長期合作，而非一次性交易。' }
      ],
      note: '先講共同目標（win-win / long-term partnership），能大幅降低對立氣氛。'
    },
    {
      title: '條件式讓步（Making Concessions）',
      color: '#2980B9',
      examples: [
        { en: "If you can commit to 1,000 units, we could offer a 12% discount.", zh: '如果你們能承諾訂購一千組，我們可以提供八八折優惠。' },
        { en: "We'd be willing to waive the setup fee, provided you sign a two-year term.", zh: '只要你們簽兩年約，我們願意免除建置費。' }
      ],
      note: '談判鐵律：絕不無條件讓步！善用 If / provided that / on condition that 換取對等回報。'
    },
    {
      title: '委婉拒絕與反提案（Counter-offers）',
      color: '#27AE60',
      examples: [
        { en: "I'm afraid that price is outside our budget. Could we meet halfway?", zh: '恐怕這個價格超出我們預算。我們可以各退一步折衷嗎？' },
        { en: "That might be tricky for us, so how about splitting the shipping cost?", zh: '那對我們來說有點困難，不如我們平分運費如何？' }
      ],
      note: '用 I\'m afraid / That might be tricky 緩衝拒絕，接著立刻丟出折衷方案（meet halfway / compromise）。'
    },
    {
      title: '堅守底線（Holding Your Ground）',
      color: '#8E44AD',
      examples: [
        { en: "Unfortunately, our hands are tied on the warranty period.", zh: '很遺憾，在保固期限上我們沒有裁量空間。' },
        { en: "I'm afraid $50 per unit is our absolute bottom line.", zh: '恐怕單價 50 美元已經是我們的最終底線了。' }
      ],
      note: 'our hands are tied（公司規定／我們無權更動）比 I can\'t 更不傷和氣。'
    },
    {
      title: '爭取時間與澄清細節',
      color: '#E67E22',
      examples: [
        { en: "Before we proceed, could you clarify what's included in the fee?", zh: '在繼續之前，可以釐清這筆費用包含哪些項目嗎？' },
        { en: "Let me run this by my director and get back to you by Thursday.", zh: '讓我向主管報告確認一下，週四前給您答覆。' }
      ],
      note: 'run sth by sb（先拿給某人過目確認）是現場爭取思考空間的絕佳藉口。'
    },
    {
      title: '達成協議與敲定（Closing the Deal）',
      color: '#16A085',
      examples: [
        { en: "It sounds like we have a deal! I'll draft the agreement today.", zh: '聽起來我們達成協議了！我今天來擬合約草稿。' },
        { en: "Let's summarize the key terms we've agreed on so far.", zh: '我們來總結一下目前雙方達成共識的關鍵條款。' }
      ],
      note: '口頭達成後務必說 I\'ll put it in writing（我會寫成書面確認），避免日後爭議。'
    }
  ],
  mistake: {
    wrong: "Your price is too expensive. You must give us a 20% discount.",
    right: "That's a bit above our budget. Would you be able to offer a 20% discount if we double the order?",
    why: '直接用 must 或 too expensive 容易讓談判破局；換成假設語氣（Would you be able to...）搭配條件交換，成功率高得多！'
  },
  remember: '談判多用假設語氣（would / could）軟化立場：用 If 換條件、用 meet halfway 找折衷、用 bottom line 守底線。'
};

window.MINDMAP_DATA['B2-41'] = {
  title: '專業商務 Email：催件、確認、道歉與附檔',
  center: 'Business\nEmails',
  core: '寫英文商務信掌握三大原則：開門見山說明目的、語氣禮貌但不卑微、結尾給明確行動與期限（CTA），外國客戶一看就覺得你很專業！',
  branches: [
    {
      title: '開門見山寫目的（Opening）',
      color: '#D9534F',
      examples: [
        { en: "I'm writing to follow up on the proposal we sent last week.", zh: '我寫這封信是想追蹤我們上週寄出的提案。' },
        { en: "Thank you for your prompt reply regarding the delivery schedule.", zh: '感謝您針對交貨排程的迅速回覆。' }
      ],
      note: '現代商務信少用過時的 Dear Sir/Madam；改用 Hi [Name], / Dear [Name], 加上一句直切主題。'
    },
    {
      title: '禮貌催件（Polite Reminders）',
      color: '#2980B9',
      examples: [
        { en: "Just a gentle reminder that the feedback is due this Friday.", zh: '溫馨提醒一下，回饋意見的截止日是這週五。' },
        { en: "I'm checking in to see if you've had a chance to review the draft.", zh: '跟您確認一下，不曉得您是否有機會審閱草稿了？' }
      ],
      note: 'gentle reminder / friendly nudge / checking in 都能有效催進度又不顯得咄咄逼人。'
    },
    {
      title: '附上檔案（Attachments）',
      color: '#27AE60',
      examples: [
        { en: "Please find attached the revised invoice for your records.", zh: '隨信附上修訂後的請款單供您留存（正式）。' },
        { en: "I've attached the slides we discussed earlier.", zh: '我已經附上我們稍早討論的簡報（自然俐落）。' }
      ],
      note: '切記寄出前檢查真的有附檔！也可用 Attached is...（隨信附上的是……）。'
    },
    {
      title: '確認與請求協助（Requests）',
      color: '#8E44AD',
      examples: [
        { en: "Could you please confirm whether Thursday at 2 p.m. works for you?", zh: '請您確認週四下午兩點是否方便？' },
        { en: "I'd appreciate it if you could send the files by EOD tomorrow.", zh: '如果您能在明天傍晚前寄出檔案，我會非常感激。' }
      ],
      note: 'I\'d appreciate it if you could... 一定要加那個虛受詞 it！'
    },
    {
      title: '專業道歉與補救（Apologizing）',
      color: '#E67E22',
      examples: [
        { en: "Apologies for the delay in getting back to you.", zh: '很抱歉這麼晚才回覆您。' },
        { en: "We apologize for the inconvenience and have already fixed the issue.", zh: '造成您的不便我們深表歉意，目前已修復這個問題。' }
      ],
      note: '道歉後直接給「解決方案或補償」，比一直說 I am very sorry 專業十倍！'
    },
    {
      title: '俐落結尾與署名（Closing）',
      color: '#16A085',
      examples: [
        { en: "Please let me know if you have any questions.", zh: '若有任何問題，請隨時告訴我。' },
        { en: "Best regards, / Kind regards, / Thanks again,", zh: '萬用結尾敬語：正式用 Best regards，熟識同事用 Thanks 或 Best。' }
      ],
      note: '不要把 Best regards 縮寫成 BR（對外部客戶略顯敷衍），完整寫出來最體面。'
    }
  ],
  mistake: {
    wrong: "I would appreciate if you reply me ASAP. Please see the attach file.",
    right: "I would appreciate it if you could reply by Friday. Please see the attached file.",
    why: 'appreciate 後面要先加 it 再接 if；reply 是不及物動詞（要說 reply to me）；「附上的檔案」要用過去分詞 attached file。'
  },
  remember: '商務信四大必殺技：gentle reminder（溫柔催件）、I\'ve attached（附檔）、appreciate it if（禮貌請求）、apologize + 解法（專業道歉）。'
};

window.MINDMAP_DATA['B2-42'] = {
  title: '英文履歷（CV）動詞與求職信（Cover Letter）',
  center: 'Resume &\nCover Letter',
  core: '英文履歷忌諱平淡的「I was responsible for...」！改用強而有力的動作動詞（Action Verbs）加上「量化成果」，人資掃描 6 秒就會留下深刻印象。',
  branches: [
    {
      title: '領導與推動動詞（Leadership）',
      color: '#D9534F',
      examples: [
        { en: "Spearheaded a cross-functional team of 8 to launch the new app.", zh: '主導 8 人跨部門團隊推出新款 App。' },
        { en: "Led the migration to cloud infrastructure ahead of schedule.", zh: '帶領團隊提前完成雲端基礎架構搬遷。' }
      ],
      note: '高階動詞：Led、Spearheaded（主導）、Directed、Mentored（指導）、Coordinated（協調）。'
    },
    {
      title: '業績與成長動詞（Achievement）',
      color: '#2980B9',
      examples: [
        { en: "Boosted online conversion rates by 32% within six months.", zh: '在六個月內將線上轉換率提升了 32%。' },
        { en: "Exceeded annual sales targets by 15% for two consecutive years.", zh: '連續兩年超越年度銷售目標 15%。' }
      ],
      note: '履歷黃金公式：過去式強力動詞 + 做了什麼 + 具體數字成果（%、金額、省下時數）！'
    },
    {
      title: '優化與省成本動詞（Optimization）',
      color: '#27AE60',
      examples: [
        { en: "Streamlined onboarding workflows, cutting training time by 40%.", zh: '簡化新人導入流程，縮短了 40% 訓練時間。' },
        { en: "Reduced annual vendor costs by $50K through renegotiation.", zh: '透過重新議價，每年省下五萬美元供應商成本。' }
      ],
      note: '高頻動詞：Streamlined（精簡）、Optimized（優化）、Automated（自動化）、Reduced（削減）。'
    },
    {
      title: '履歷格式與時態規則',
      color: '#8E44AD',
      examples: [
        { en: "Manage a portfolio of 20 enterprise clients. (現職用現在式)", zh: '管理 20 家企業客戶的業務組合（省略主詞 I）。' },
        { en: "Designed and implemented automated test suites. (前職用過去式)", zh: '設計並導入自動化測試套件。' }
      ],
      note: '英文履歷條列式不寫主詞 I！現職工作用現在式原形動詞，過去經歷一律用過去式。'
    },
    {
      title: '求職信開場：直指職缺與亮點',
      color: '#E67E22',
      examples: [
        { en: "I am writing to apply for the Senior Product Manager role at Acme.", zh: '我寫信應徵貴公司資深產品經理一職。' },
        { en: "With five years of experience in B2B SaaS, I am excited to contribute...", zh: '憑藉五年 B2B 軟體服務經驗，我很期待能為貴團隊貢獻……' }
      ],
      note: 'Cover Letter 絕不是把履歷重抄一遍，而是講「為什麼我適合這家公司與這個職位」。'
    },
    {
      title: '求職信結尾：自信邀約面試',
      color: '#16A085',
      examples: [
        { en: "I would welcome the opportunity to discuss how my skills align with your goals.", zh: '我非常期待有機會與您討論我的專長如何契合貴公司目標。' },
        { en: "Thank you for your time and consideration. I look forward to hearing from you.", zh: '感謝您的時間與審閱，期待您的回覆。' }
      ],
      note: '保持專業自信，避免寫 I hope you can give me a chance 這種過度卑微的句子。'
    }
  ],
  mistake: {
    wrong: "I was responsible for doing customer service and helped the company get more money.",
    right: "Resolved 50+ client inquiries daily and boosted upsell revenue by 18%.",
    why: '履歷不寫 I，也少用空泛的 responsible for / get more money；改用強力動詞（Resolved / Boosted）搭配量化數字，專業度立刻跳級！'
  },
  remember: '履歷條列三原則：省略 I、現職現在式／前職過去式、強力動詞＋具體量化數字！'
};

window.MINDMAP_DATA['B2-43'] = {
  title: '英文面試高頻題與 STAR 回答法',
  center: 'Job Interviews\n(STAR)',
  core: '外商面試最怕「講了一堆卻沒重點」！用 STAR 架構（情境、任務、行動、結果）回答行為面試題，邏輯清楚又有說服力。',
  branches: [
    {
      title: '自我介紹（Tell me about yourself）',
      color: '#D9534F',
      examples: [
        { en: "I'm a marketing specialist with 4 years of experience in e-commerce.", zh: '我是擁有四年電商經驗的行銷專員（現在）。' },
        { en: "Previously, I led campaigns at X, and now I'm looking to grow in a global team.", zh: '先前我在 X 主導行銷活動，現在希望在跨國團隊進一步成長（過去 → 未來）。' }
      ],
      note: '控制在 60–90 秒，照「現況 → 過去亮點 → 為什麼想來貴公司」三段式最穩。'
    },
    {
      title: 'S & T：交代背景與任務（Situation & Task）',
      color: '#2980B9',
      examples: [
        { en: "In my previous role, our biggest client threatened to cancel right before Q4.", zh: '在前一份工作中，我們最大的客戶在第四季前揚言解約（Situation）。' },
        { en: "My task was to identify the root cause and retain the account within two weeks.", zh: '我的任務是在兩週內找出根本原因並留住該客戶（Task）。' }
      ],
      note: 'S 與 T 合計佔回答的 20–30% 即可，精簡鋪陳，別把時間都花在講故事背景。'
    },
    {
      title: 'A：詳述你的具體行動（Action）',
      color: '#27AE60',
      examples: [
        { en: "First, I interviewed their support team to pinpoint the delivery bottlenecks.", zh: '首先，我訪談了他們的支援團隊以找出交貨瓶頸。' },
        { en: "Then, I redesigned our weekly reporting dashboard and set up weekly check-ins.", zh: '接著，我重新設計週報儀表板並建立每週例行對焦。' }
      ],
      note: 'Action 是面試官最想聽的核心（佔 50%），多用「I」（你個人做了什麼），不要只說「We」！'
    },
    {
      title: 'R：亮出量化成果（Result）',
      color: '#8E44AD',
      examples: [
        { en: "As a result, the client renewed for two years, saving $200K in annual revenue.", zh: '結果客戶續約了兩年，保住了每年二十萬美元的營收。' },
        { en: "That experience taught me the value of proactive communication.", zh: '那次經驗讓我深刻體會到主動溝通的價值。' }
      ],
      note: '加上數字結果＋一句你學到的收穫，就是滿分的 STAR 收尾！'
    },
    {
      title: '回答缺點題（What is your weakness?）',
      color: '#E67E22',
      examples: [
        { en: "I used to spend too much time perfecting minor details before delegating.", zh: '我以前常在委派任務前，花太多時間把小細節做到完美。' },
        { en: "To improve, I now use clear checklists and focus on high-impact milestones.", zh: '為了改善，我現在會用明確的檢查清單並聚焦高影響力里程碑。' }
      ],
      note: '別講「我太完美主義」這種老套藉口！挑一個真實但非致命的小缺點，重點放在「你如何改善」。'
    },
    {
      title: '反問面試官（Do you have any questions?）',
      color: '#16A085',
      examples: [
        { en: "What would success look like in the first 90 days of this role?", zh: '在這個職位上，前 90 天達到什麼樣的成果會被視為成功？' },
        { en: "What are the biggest challenges the team is currently facing?", zh: '團隊目前面臨最大的挑戰是什麼？' }
      ],
      note: '千萬別說 No questions! 問出有深度的問題能展現你對這份工作的熱情與思考高度。'
    }
  ],
  mistake: {
    wrong: "My biggest weakness is I work too hard. / We solved the problem together.",
    right: "I used to struggle with saying no to extra tasks, so I started prioritizing with a weekly tracker. / I took the lead on...",
    why: '面試官聽膩了「太努力」這類假缺點；講團隊專案時如果全程只說 We，面試官會不知道「你本人」的貢獻在哪裡。'
  },
  remember: '行為題一律套 STAR：情境任務（20%）→ 我做了什麼 Action（50%）→ 量化成果 Result（30%）。'
};

window.MINDMAP_DATA['B2-44'] = {
  title: '禮貌打斷、澄清與反對同事意見',
  center: 'Polite\nDisagreement',
  core: '在英文職場中，敢表達不同意見是專業表現，但關鍵在於「先肯定、再轉折、給理由」，才不會聽起來像在針對人！',
  branches: [
    {
      title: '禮貌插話打斷（Interrupting Politely）',
      color: '#D9534F',
      examples: [
        { en: "Sorry to jump in, but could I add one quick point here?", zh: '抱歉插一下話，我可以在這裡快速補充一點嗎？' },
        { en: "Excuse me for interrupting—just before we move on, what about QA?", zh: '不好意思打斷一下，在我們進入下一題前，品保這邊怎麼處理？' }
      ],
      note: 'jump in（插話）比直接說 Stop! 或 Wait! 禮貌太多，視訊會議特別常用。'
    },
    {
      title: '先肯定再反對（Softening Disagreement）',
      color: '#2980B9',
      examples: [
        { en: "I see where you're coming from, though I have a slight concern about cost.", zh: '我理解你的出發點，不過我對成本有一點疑慮。' },
        { en: "That's a valid point, but from a user's perspective, it might feel slow.", zh: '這很有道理，但從使用者角度來看，可能會覺得太慢。' }
      ],
      note: '黃金公式：「肯定對方立場 + but / though / however + 提出客觀考量」。'
    },
    {
      title: '用「對事不對人」表達異議',
      color: '#27AE60',
      examples: [
        { en: "I'm not sure that approach will scale well in Asia.", zh: '我不確定這個做法在亞洲市場是否能順利擴展。' },
        { en: "I see it a bit differently—what if we test it with a smaller group first?", zh: '我的看法有點不同——如果我們先用小群組測試看看如何？' }
      ],
      note: '把主詞從「You are wrong」換成「I\'m not sure / that approach」，立刻消除火藥味。'
    },
    {
      title: '沒聽懂時禮貌請求澄清',
      color: '#8E44AD',
      examples: [
        { en: "Could you clarify what you mean by 'phase two'?", zh: '可以釐清一下你說的「第二階段」是指什麼嗎？' },
        { en: "Just to make sure I'm following, are you saying we should delay launch?", zh: '確認一下我有跟上，你的意思是我們應該延後上市嗎？' }
      ],
      note: '用自己的話複述確認（So if I understand correctly...），是跨文化溝通防誤解神器。'
    },
    {
      title: '被誤解時溫和修正自己意思',
      color: '#E67E22',
      examples: [
        { en: "Sorry, let me rephrase that—I didn't mean we should cut the whole feature.", zh: '抱歉，讓我換個方式說——我並不是指要把整個功能砍掉。' },
        { en: "What I meant to say is that we need two extra days for testing.", zh: '我原本想表達的是，我們需要多兩天時間做測試。' }
      ],
      note: '說 let me rephrase that（把責任溫和攬在表達上），比說 You misunderstood me 更有高情商。'
    },
    {
      title: '折衷收尾（Finding Middle Ground）',
      color: '#16A085',
      examples: [
        { en: "Perhaps we can combine both ideas into a hybrid solution.", zh: '也許我們可以把兩個點子結合成折衷方案。' },
        { en: "Let's agree to test Option A for two weeks and review the data.", zh: '我們先同意測試 A 方案兩週，再一起看數據決定吧。' }
      ],
      note: '把爭論導向「用數據驗證（review the data）」，最容易讓大家心服口服。'
    }
  ],
  mistake: {
    wrong: "I disagree with you. Your idea won't work because it's too expensive.",
    right: "I see your point, though I'm concerned that the cost might exceed our budget.",
    why: '在英語職場直接說 I disagree with you / Your idea won\'t work 顯得過於尖銳；先肯定（I see your point）再點出客觀擔憂，對方才聽得進去。'
  },
  remember: '高情商反對三步曲：先理解（I see where you\'re coming from）→ 委婉轉折（though I\'m not sure...）→ 提替代解法！'
};

window.MINDMAP_DATA['B2-45'] = {
  title: '閒聊（Small Talk）與跨文化破冰',
  center: 'Small Talk &\nNetworking',
  core: '歐美職場非常重視會議前與酒會上的 Small Talk——這不是廢話，而是建立信任的潤滑劑！掌握安全話題、延續對話與優雅離場，跨文化社交零尷尬。',
  branches: [
    {
      title: '會議前的自然破冰句',
      color: '#D9534F',
      examples: [
        { en: "How's your week going so far?", zh: '你這週目前過得怎麼樣？' },
        { en: "Did you do anything fun over the weekend?", zh: '週末有做什麼好玩的事嗎？' }
      ],
      note: '問開放式問題（How / What），比問 Are you busy? 更容易打開話匣子。'
    },
    {
      title: '活動與商展的開場白（Networking）',
      color: '#2980B9',
      examples: [
        { en: "How are you finding the conference so far?", zh: '你覺得這場研討會目前為止怎麼樣？' },
        { en: "What brought you to today's event?", zh: '是什麼契機讓你來參加今天的活動？' }
      ],
      note: '從「當下共同體驗」（演講、場地、咖啡、天氣）切入，永遠最自然不突兀。'
    },
    {
      title: '回應與延續對話（FORD 話題法）',
      color: '#27AE60',
      examples: [
        { en: "Oh, you're from Seattle? I've heard the coffee scene there is amazing.", zh: '喔，你從西雅圖來嗎？我聽說那裡的咖啡文化超棒。' },
        { en: "That sounds fascinating! How did you get into AI design?", zh: '聽起來超有趣的！你當初是怎麼踏入 AI 設計領域的？' }
      ],
      note: '安全話題 FORD：Family（輕鬆聊）、Occupation（工作）、Recreation（興趣旅遊）、Dreams（計畫目標）。'
    },
    {
      title: '跨文化地雷話題（Avoid!）',
      color: '#8E44AD',
      examples: [
        { en: "Avoid asking: How old are you? / Are you married? / How much do you make?", zh: '歐美社交切忌問年齡、婚姻、薪資、體重與敏感政治宗教！' },
        { en: "Safe alternative: What do you like to do outside of work?", zh: '安全替代句：你下班之後平常喜歡做什麼？' }
      ],
      note: '台灣親切的「你幾歲／結婚沒／怎麼變瘦了」在跨文化場合容易被視為侵犯隱私。'
    },
    {
      title: '切回正題的順暢過渡',
      color: '#E67E22',
      examples: [
        { en: "Well, it looks like everyone's here—shall we dive into the agenda?", zh: '看來大家都到齊了，那我們直接切入議程吧？' },
        { en: "Speaking of travel, let's check our Q3 client visit schedule.", zh: '說到旅遊，我們來確認一下第三季拜訪客戶的排程。' }
      ],
      note: '閒聊 2–3 分鐘即可，用 Shall we dive in? 俐落把節奏帶回正事。'
    },
    {
      title: '優雅結束閒聊並換名片',
      color: '#16A085',
      examples: [
        { en: "It was great chatting with you! Let's connect on LinkedIn.", zh: '跟你聊得很愉快！我們在 LinkedIn 上加個聯絡吧。' },
        { en: "I should go grab a coffee before the next talk—hope to see you around!", zh: '下一場演講前我去拿杯咖啡，希望待會再見！' }
      ],
      note: '離場先肯定這段對話（great chatting with you）＋給一個自然理由＋留聯絡方式。'
    }
  ],
  mistake: {
    wrong: "Have you eaten yet? You look a bit tired today. How old are you?",
    right: "How's your day going? Did you have a smooth flight in?",
    why: '中文打招呼「吃飽沒」、「你看起來好累」、「你幾歲」直譯成英文會讓外國同事以為你在約吃飯、嫌他氣色差或打探隱私。'
  },
  remember: 'Small Talk 避開年齡薪資外貌，多聊週末、活動體驗與興趣；用開放問句接球，聊完加 LinkedIn 優雅收尾！'
};


window.MINDMAP_DATA['B2-46'] = {
  title: '報告與提案摘要寫作技巧',
  center: 'Report &\nProposal Writing',
  core: '英文商業報告與提案講究「結論先行（BLUF）」、標題清楚、用字客觀精簡——主管只花一分鐘掃描摘要，就能決定要不要核准！',
  branches: [
    {
      title: '執行摘要：結論先行（Executive Summary）',
      color: '#D9534F',
      examples: [
        { en: "This report evaluates two CRM vendors and recommends Vendor A.", zh: '本報告評估了兩家 CRM 供應商，並建議採用 A 廠商。' },
        { en: "The purpose of this proposal is to cut onboarding costs by 25%.", zh: '本提案旨在將新人導入成本降低 25%。' }
      ],
      note: '第一段就直接寫出目的（purpose）與核心建議（recommendation），別把結論藏在最後一頁！'
    },
    {
      title: '客觀呈現發現（Findings）',
      color: '#2980B9',
      examples: [
        { en: "Based on our Q2 survey, 68% of users cited speed as their top issue.", zh: '根據第二季調查，68% 的用戶將速度列為首要問題。' },
        { en: "The data indicates a clear gap between desktop and mobile retention.", zh: '數據顯示桌機版與行動版的留存率存在明顯落差。' }
      ],
      note: '少用 I think / I feel，改用 The data indicates / According to / Findings suggest 展現客觀度。'
    },
    {
      title: '提出建議（Recommendations）',
      color: '#27AE60',
      examples: [
        { en: "We strongly recommend piloting the new workflow in Taipei first.", zh: '我們強烈建議先在台北試行這套新流程。' },
        { en: "It would be advisable to allocate an additional $10K for QA.", zh: '建議額外編列一萬美元用於品保測試。' }
      ],
      note: '正式建議句型：We recommend + V-ing / It is recommended that + 主詞 + 原形動詞。'
    },
    {
      title: '條列結構與平行語法（Bullet Points）',
      color: '#8E44AD',
      examples: [
        { en: "Key benefits: faster checkout, lower support costs, higher retention.", zh: '主要效益：更快的結帳、更低的客服成本、更高的留存率。' },
        { en: "Action plan: 1) Audit current tools; 2) Train staff; 3) Monitor KPIs.", zh: '行動計畫：1) 盤點現有工具；2) 培訓員工；3) 追蹤 KPI。' }
      ],
      note: '同組條列項目開頭詞性要一致（全用動詞原形或全用名詞片語），版面才專業好讀。'
    },
    {
      title: '評估風險與緩解方案（Risks & Mitigation）',
      color: '#E67E22',
      examples: [
        { en: "While upfront costs are higher, long-term savings outweigh the risk.", zh: '雖然初期成本較高，但長期省下的費用遠大於風險。' },
        { en: "To mitigate potential downtime, we will schedule the switch on Sunday.", zh: '為降低潛在停機風險，我們將把切換作業排在週日。' }
      ],
      note: '主動寫出風險與備案（mitigate risks），反而會讓主管更放心批准你的提案！'
    },
    {
      title: '明確下一步（Next Steps & Timeline）',
      color: '#16A085',
      examples: [
        { en: "Upon approval, Phase 1 will commence on May 1 and run for four weeks.", zh: '獲准後，第一階段將於五月一日啟動並為期四週。' },
        { en: "Please review and provide sign-off by Friday, April 20.", zh: '請於四月二十日週五前審閱並簽核。' }
      ],
      note: '結尾務必附上「核准後的起跑日期」與「需要主管回覆的期限」。'
    }
  ],
  mistake: {
    wrong: "In this report, I think we should buy the new tool because it is very good for us.",
    right: "This report recommends adopting the new tool to reduce manual workload by 30%.",
    why: '商業報告應避免主觀的 I think 與空泛的 very good；改用客觀主詞（This report recommends...）搭配具體量化效益。'
  },
  remember: '英文報告黃金架構：摘要結論先行 → 數據發現 → 風險與對策 → 具體建議與下一步！'
};

window.MINDMAP_DATA['B2-47'] = {
  title: '轉折與承接語（furthermore、nevertheless、meanwhile）',
  center: 'Linking &\nDiscourse Markers',
  core: '文章讀起來順不順，關鍵在於「連接副詞」！用對 furthermore、nevertheless、consequently、meanwhile，不只讓邏輯清晰，更要注意它們的「標點規則」。',
  branches: [
    {
      title: '補充遞進（Furthermore / Moreover / In addition）',
      color: '#D9534F',
      examples: [
        { en: "The software is affordable. Furthermore, it requires minimal training.", zh: '這套軟體價格實惠；此外，它只需要極少的訓練。' },
        { en: "Moreover, the vendor offers 24/7 technical support.", zh: '再者，該供應商提供全天候技術支援。' }
      ],
      note: '比 and / also 更正式有力，適合在報告與論說文裡疊加論點。'
    },
    {
      title: '語氣轉折（However / Nevertheless / Nonetheless）',
      color: '#2980B9',
      examples: [
        { en: "The timeline was tight; nevertheless, the team delivered on time.", zh: '時程很緊湊；儘管如此，團隊依然準時交件。' },
        { en: "Costs rose by 5%. However, overall profit still grew.", zh: '成本上升了 5%。然而，整體利潤依然成長。' }
      ],
      note: 'nevertheless / nonetheless ＝ 儘管如此（語氣比 however 更強調「克服前面阻礙」）。'
    },
    {
      title: '因果推論（Therefore / Consequently / As a result）',
      color: '#27AE60',
      examples: [
        { en: "Raw material prices spiked; consequently, we adjusted our retail price.", zh: '原物料價格飆漲；因此，我們調整了零售價。' },
        { en: "The server crashed. As a result, checkout was down for an hour.", zh: '伺服器當機了，結果結帳系統停擺了一小時。' }
      ],
      note: 'consequently 特別強調「某事件直接引發的後果」，常見於新聞與商業分析。'
    },
    {
      title: '同時與對比（Meanwhile / In contrast / On the other hand）',
      color: '#8E44AD',
      examples: [
        { en: "Sales in Japan surged. Meanwhile, European revenue remained flat.", zh: '日本業績大漲；與此同時，歐洲營收維持持平。' },
        { en: "Option A is fast; in contrast, Option B is cheaper but slower.", zh: 'A 方案速度快；相比之下，B 方案較便宜但較慢。' }
      ],
      note: 'meanwhile（與此同時）；in contrast / conversely（相反地、形成對比）。'
    },
    {
      title: '舉例與總結（For instance / In short / Overall）',
      color: '#E67E22',
      examples: [
        { en: "Several markets grew rapidly—for instance, Vietnam and Thailand.", zh: '幾個市場成長迅速——例如越南與泰國。' },
        { en: "Overall, the campaign exceeded our initial expectations.", zh: '整體而言，這波行銷活動超出了我們原先的預期。' }
      ],
      note: 'for instance 可與 for example 互換；總結用 Overall / In summary / To sum up。'
    },
    {
      title: '最重要規則：連接副詞不是連接詞！',
      color: '#16A085',
      examples: [
        { en: "We were tired; however, we finished the deck. (正確：分號＋逗號)", zh: '兩個完整句子中間放 however 時，前面要用句點（.）或分號（;），後面加逗號！' },
        { en: "We were tired, but we finished the deck. (正確：but 是連接詞)", zh: '只有 and / but / so 等對等連接詞才能只用逗號接兩句！' }
      ],
      note: '多益與托福寫作第一大標點殺手：絕不能寫「..., however, ...」把兩句硬黏在一起！'
    }
  ],
  mistake: {
    wrong: "The budget was cut, however, we still launched on schedule.",
    right: "The budget was cut; however, we still launched on schedule. / The budget was cut. However, we still launched on schedule.",
    why: 'however 是「副詞」不是連接詞，不能只靠逗號連接兩個獨立子句（這叫逗號拼接錯誤 Comma Splice）；前面必須改成分號或句點！'
  },
  remember: 'however / therefore / nevertheless 都是「副詞」：前面要配句點或分號，後面配逗號！'
};

window.MINDMAP_DATA['B2-48'] = {
  title: '精準描述趨勢與比較數據',
  center: 'Data & Chart\nCommentary',
  core: '看圖說故事不是把每個數字念出來！學會「名詞＋形容詞 vs. 動詞＋副詞」句型互換、精準介系詞與比例說法，簡報與雅思圖表題輕鬆拿高分。',
  branches: [
    {
      title: '雙句型互換（避免重複單調）',
      color: '#D9534F',
      examples: [
        { en: "Online sales rose sharply in 2025. (動詞 + 副詞)", zh: '2025 年線上銷售急劇上升。' },
        { en: "There was a sharp rise in online sales in 2025. (There was + 形容詞 + 名詞)", zh: '2025 年線上銷售出現了急劇上升。' }
      ],
      note: '交替使用「主詞 + 趨勢動詞 + 副詞」和「There was a / X saw a + 形容詞 + 趨勢名詞」，文采瞬間升級！'
    },
    {
      title: '精準介系詞：by / to / of / at',
      color: '#2980B9',
      examples: [
        { en: "Revenue grew from $2M to $3M—an increase of 50%.", zh: '營收從兩百萬成長到三百萬——增幅達 50%。' },
        { en: "Traffic rose by 20% and peaked at 80,000 daily visits.", zh: '流量上升了 20%，並在每日八萬人次觸頂。' }
      ],
      note: '動詞＋by（幅度）vs. 名詞＋of（幅度）；起點 from、終點 to、維持／觸頂用 at！'
    },
    {
      title: '描述比例與占比（Account for / Make up）',
      color: '#27AE60',
      examples: [
        { en: "Mobile users accounted for nearly 70% of total traffic.", zh: '行動端用戶佔了總流量的近 70%。' },
        { en: "Asia-Pacific made up roughly a third of our global revenue.", zh: '亞太區約佔我們全球營收的三分之一。' }
      ],
      note: 'account for / make up / represent 都表示「佔了多少比例」，圓餅圖必背！'
    },
    {
      title: '倍數與分數表達（Twice / A quarter）',
      color: '#8E44AD',
      examples: [
        { en: "Q4 revenue was almost double that of Q1.", zh: '第四季營收幾乎是第一季的兩倍。' },
        { en: "Just over a quarter of respondents preferred remote work.", zh: '略多於四分之一的受訪者偏好遠距工作。' }
      ],
      note: '把 26% 說成 just over a quarter、49% 說成 nearly half，聽眾比看死數字更有畫面感。'
    },
    {
      title: '比較兩組數據（Whereas / While / Outperform）',
      color: '#E67E22',
      examples: [
        { en: "Product A grew steadily, whereas Product B declined after June.", zh: 'A 產品穩定成長，而 B 產品在六月後下滑。' },
        { en: "Our Taipei branch outperformed all other regional offices.", zh: '我們的台北分公司表現超越所有其他區域辦公室。' }
      ],
      note: 'outperform（表現超越）、outpace（成長速度超越）、lag behind（落後於）。'
    },
    {
      title: '修飾幅度與速度（Dramatically vs. Marginally）',
      color: '#16A085',
      examples: [
        { en: "Costs fell dramatically after switching suppliers.", zh: '更換供應商後，成本大幅下降。' },
        { en: "Churn rate dipped marginally from 4.2% to 4.0%.", zh: '流失率從 4.2% 微幅下滑到 4.0%。' }
      ],
      note: '大變化：dramatically / sharply / substantially；小變化：slightly / marginally / modestly；穩定：steadily / gradually。'
    }
  ],
  mistake: {
    wrong: "There was a sharp rise by 15% of online sales, and mobile occupied 60% of the chart.",
    right: "There was a sharp rise of 15% in online sales, and mobile accounted for 60% of the total.",
    why: '名詞 rise 後面表幅度用 of（of 15%）、表項目用 in（in online sales）；表「佔比」用 account for / make up，不要用中式直譯 occupy！'
  },
  remember: '動詞變動搭 by、名詞變動搭 of + in、觸頂穩定搭 at、圓餅佔比用 account for！'
};

window.MINDMAP_DATA['B2-49'] = {
  title: '多音節字尾重音規則（-tion、-ic、-ity）',
  center: 'Suffix Stress\nRules',
  core: '遇到長單字總是唸錯重音？其實英文多音節字有超強「字尾重音規律」——只要看最後兩三個字母，九成以上的重音位置都能直接算出來！',
  branches: [
    {
      title: '-tion / -sion：重音在倒數第二音節',
      color: '#D9534F',
      examples: [
        { en: "infor-MA-tion / presen-TA-tion / de-CI-sion", zh: '不管字多長，重音永遠落在 -tion / -sion 的「正前一個音節」！' },
        { en: "edu-CA-tion / communi-CA-tion / dis-CUS-sion", zh: '例：in-form → in-for-MA-tion（重音自動右移）。' }
      ],
      note: '這是最穩的黃金規則，幾乎沒有例外！看到 -tion / -sion 就往左數一格重讀。'
    },
    {
      title: '-ic / -ical：重音在字尾前一個音節',
      color: '#2980B9',
      examples: [
        { en: "eco-NO-mic / dra-MA-tic / spe-CI-fic / fan-TAS-tic", zh: '重音永遠落在 -ic 前面那一格！' },
        { en: "eco-NO-my → eco-NO-mic；PHO-to-graph → photo-GRA-phic", zh: '加上 -ic 後重音常會移位，台灣人最常唸錯的是 spe-CI-fic 和 eco-NO-mic。' }
      ],
      note: '極少數例外：PO-litics（但 po-LI-tical 依然守規則！）、A-rabic、CA-tholic。'
    },
    {
      title: '-ity / -ety：重音在倒數第三音節',
      color: '#27AE60',
      examples: [
        { en: "ac-TI-vi-ty / op-por-TU-ni-ty / pro-duc-TI-vi-ty", zh: '重音固定落在 -ity 前面那一格（即倒數第三音節）！' },
        { en: "A-ble → a-BI-li-ty；POS-si-ble → pos-si-BI-li-ty", zh: '注意：UNI-ver-si-ty → u-ni-VER-si-ty（重音在 VER，不在 u！）。' }
      ],
      note: '同類倒數第三音節字尾還有 -phy（pho-TO-graphy）、-gy（tech-NO-logy）、-cy（de-MO-cracy）。'
    },
    {
      title: '自己搶重音的字尾（-ee / -eer / -ese）',
      color: '#8E44AD',
      examples: [
        { en: "em-ploy-EE / train-EE / in-ter-view-EE", zh: '-ee 結尾多半重音就在最後的 EE 上！' },
        { en: "en-gi-NEER / vo-lun-TEER / Tai-wa-NESE / Ja-pa-NESE", zh: '-eer 與國籍 -ese 結尾，重音也落在最後一音節。' }
      ],
      note: '記法：這些字尾源自法文，法文習慣把重音擺在最後一音節（少數例外：COF-fee、com-MIT-tee）。'
    },
    {
      title: '不影響重音的中性字尾（-ment / -ness / -ful）',
      color: '#E67E22',
      examples: [
        { en: "de-VE-lop → de-VE-lop-ment / MA-nage → MA-nage-ment", zh: '加上 -ment、-ness、-ful、-less、-ly、-able 時，原本字根的重音不移動！' },
        { en: "HAP-py → HAP-pi-ness / COM-fort → COM-fort-a-ble", zh: '注意 comfortable 唸成 /ˈkʌmftərbəl/（三音節），重音仍在最前面 COM！' }
      ],
      note: '分辨「會拉動重音（-tion/-ic/-ity）」與「不拉動重音（-ment/-ful/-ly）」兩大陣營。'
    },
    {
      title: '職場超高頻易唸錯長字',
      color: '#16A085',
      examples: [
        { en: "de-VE-lop-ment（不是 DE-ve-lop-ment）/ col-LEAGUE（CO-league）", zh: '台灣人常把重音放太前面或太後面，多聽字典音標校正最有效。' },
        { en: "in-DUS-try（重音在 IN：IN-dus-try）/ ca-TE-gory（重音在 CA：CA-te-go-ry）", zh: '特別留意：IN-dus-try、CA-te-go-ry、COM-pa-ra-ble 重音都在第一音節！' }
      ],
      note: '英文重音就是「高音＋拉長＋清楚」，非重音音節則輕輕弱讀帶過。'
    }
  ],
  mistake: {
    wrong: "把 university 唸成 YOU-ni-ver-si-ty，或把 opportunity 唸成 OP-por-tu-ni-ty。",
    right: "u-ni-VER-si-ty / op-por-TU-ni-ty（重音都在 -ity 前那一格）。",
    why: '中文是聲調語言，容易把每個音節唸得一樣重；英文長字只要抓準主重音（高且長），外國人立刻就聽得懂！'
  },
  remember: '字尾重音三大鐵律：-tion/-ic 重讀前一格、-ity/-logy 重讀倒數第三格、-ee/-eer/-ese 重讀最後一格！'
};

window.MINDMAP_DATA['B2-50'] = {
  title: '母音弱化（Schwa /ə/）讓口說更流暢',
  center: 'The Schwa\nSound /ə/',
  core: '母音弱化 /ə/（類似輕輕放空的「呃」）是英文出現頻率最高的音！把非重音音節弱化成 /ə/，你的英文才不會像機器人一樣一字一頓。',
  branches: [
    {
      title: '什麼是 Schwa /ə/？',
      color: '#D9534F',
      examples: [
        { en: "a-BOUT (/əˈbaʊt/) · ba-NA-na (/bəˈnænə/)", zh: '嘴巴完全放鬆微張、舌頭放平、極短極輕地發出一聲「呃」。' },
        { en: "SO-fa (/ˈsoʊfə/) · CA-me-ra (/ˈkæmrə/)", zh: '任何母音字母（a, e, i, o, u）只要不在重音上，都可能變成 /ə/！' }
      ],
      note: '英文不是每個母音都唸飽滿：只有「重音音節」唸飽滿，其他大多縮成 /ə/。'
    },
    {
      title: '五大母音都會變 /ə/',
      color: '#2980B9',
      examples: [
        { en: "a: a-GREE · e: pro-BLEM · i: fam-i-ly", zh: 'agree 的 a、problem 的 e、family 的 i 全部輕輕帶過。' },
        { en: "o: to-DAY · u: sup-PORT", zh: 'today 不是「土-day」，而是輕輕的 /təˈdeɪ/；support 是 /səˈpɔːrt/！' }
      ],
      note: '台灣人常把 support 唸成「蘇-port」、company 唸成「康-怕-尼」，其實非重音都要弱化成 /ə/。'
    },
    {
      title: '功能字在句子裡的弱讀',
      color: '#27AE60',
      examples: [
        { en: "a cup of tea → /ə kʌp əv tiː/", zh: '冠詞 a、介系詞 of 在句中幾乎聽不見原母音，全部弱化成 /ə/。' },
        { en: "I have to go to work → /aɪ hæf tə goʊ tə wɜːrk/", zh: 'to 弱讀成 /tə/，for 弱讀成 /fər/，at 弱讀成 /ət/。' }
      ],
      note: '內容字（名詞、動詞、形容詞）重讀；功能字（介系詞、冠詞、助動詞）全部弱讀！'
    },
    {
      title: '職場高頻字弱讀校正',
      color: '#8E44AD',
      examples: [
        { en: "COM-pa-ny (/ˈkʌmpəni/) · PRO-duct (/ˈprɑːdəkt/)", zh: 'product 後面不是「達克特」，而是輕輕的 /dəkt/。' },
        { en: "CO-mmu-ni-CA-tion (/kəˌmjuːnəˈkeɪʃən/)", zh: '一個長字裡常有好幾個 /ə/，只有 CA 那一格拉高拉長！' }
      ],
      note: '學會弱讀不只能讓口說變流利，更會讓你「聽力暴衝」，因為母語者正是這樣吞音的！'
    },
    {
      title: '音節直接消失（省略 /ə/）',
      color: '#E67E22',
      examples: [
        { en: "CHOC-o-late → /ˈtʃɑːklət/ · DIFF-er-ent → /ˈdɪfrənt/", zh: '中間的 /ə/ 弱到最後常直接被吞掉，從三音節變兩音節！' },
        { en: "BUS-i-ness → /ˈbɪznəs/ · EV-er-y → /ˈevri/", zh: 'business 絕對不是「比-西-尼-斯」，而是兩音節 /ˈbɪznəs/！' }
      ],
      note: '同類常見縮音字：camera、vegetable、comfortable、interesting、restaurant。'
    },
    {
      title: '練習秘訣：用節奏代替逐字唸',
      color: '#16A085',
      examples: [
        { en: "Can you SEND it to ME? → /kən jə SEND ɪt tə miː/", zh: '把重音像打鼓一樣敲在 SEND 和 ME，中間全部輕輕滑過去。' },
        { en: "I'd LIKE to TALK to you aBOUT the PLAN.", zh: '強弱對比越明顯，你的英文節奏聽起來就越像母語者！' }
      ],
      note: '把非重音想像成「只花重音三分之一的時間」，語速自然變快又不糊。'
    }
  ],
  mistake: {
    wrong: "把 today 唸成「土-day」、support 唸成「蘇-port」、business 唸成「比-西-尼-斯」。",
    right: "today (/təˈdeɪ/)、support (/səˈpɔːrt/)、business (/ˈbɪznəs/)。",
    why: '中文習慣每個字都發音飽滿且等長，但英文靠「重音飽滿＋非重音弱化 /ə/」創造節奏；每個母音都唸滿反而讓外國人難抓重點。'
  },
  remember: '英文口說流暢密碼：重音音節唸飽滿、非重音與介系詞全部放鬆輕唸成 /ə/！'
};

window.MINDMAP_DATA['B2-51'] = {
  title: '同化與省音（did you → /dɪdʒu/、next week）',
  center: 'Assimilation\n& Elision',
  core: '多益聽力和外商開會常覺得外國人講超快聽不懂？其實不是字難，而是相鄰子音發生了「同化變音（Assimilation）」和「省音（Elision）」！',
  branches: [
    {
      title: '同化變音：t / d + y 變成 /tʃ/ /dʒ/',
      color: '#D9534F',
      examples: [
        { en: "Did you see it? → /ˈdɪdʒu siː ɪt/", zh: 'd + y 連在一起自然變成「ㄐ」音（did you → did-ju）。' },
        { en: "Nice to meet you. / Don't you know? → /miːtʃu/ · /doʊntʃu/", zh: 't + y 連在一起自然變成「ㄑ」音（meet you → mee-chu）。' }
      ],
      note: '同理：could you → /ˈkʊdʒu/、would you → /ˈwʊdʒu/、what you → /ˈwʌtʃu/。'
    },
    {
      title: '同化變音：s / z + y 變成 /ʃ/ /ʒ/',
      color: '#2980B9',
      examples: [
        { en: "I'll miss you. → /ˈmɪʃu/", zh: 's + y 連讀聽起來像「須」的音。' },
        { en: "As usual / How's your week? → /æʒ ˈjuːʒuəl/", zh: 'z + y 連讀時會自然帶出柔和的 /ʒ/ 音。' }
      ],
      note: '這是口腔發音部位為了省力而自然發生的變化，不是懶惰，而是標準母語語流！'
    },
    {
      title: '子音群省音：中間的 /t/ 與 /d/ 消失',
      color: '#27AE60',
      examples: [
        { en: "next week → /neks wiːk/ · last month → /læs mʌnθ/", zh: '當 /t/ 或 /d/ 夾在兩個子音中間時，母語者幾乎會直接省掉不發音！' },
        { en: "old friend → /oʊl frend/ · send me → /sen miː/", zh: '別硬唸成「next-tuh week」，輕輕省掉 /t/ 才自然流暢。' }
      ],
      note: '超常見省音組：first time、best practice、most people、cold weather。'
    },
    {
      title: '雙子音合併（Gemination）',
      color: '#8E44AD',
      examples: [
        { en: "black coffee → /blæˈkɔːfi/ · good day → /gʊˈdeɪ/", zh: '前字尾與後字首是相同子音時，不唸兩次，而是停頓半拍合唸一次！' },
        { en: "take care · social life · bus stop", zh: '不要唸成「take-kuh care」，氣流稍微蓄力直接接下一個字。' }
      ],
      note: '相似發音部位（如 p/b、t/d、k/g）相鄰時，前一個塞音也只做口型不爆破（stop by、big deal）。'
    },
    {
      title: '字首 /h/ 的弱讀省略',
      color: '#E67E22',
      examples: [
        { en: "Tell him → /ˈtel ɪm/ · Ask her → /ˈæsk ər/", zh: '代名詞 him、her、his、have 在句子中間非重音時，字首 /h/ 常消失並連音！' },
        { en: "Did he call? → /ˈdɪdi kɔːl/", zh: '聽力常把 Did he 聽成「底迪」，就是因為 h 省略後 d 直接連上 i！' }
      ],
      note: '只有當你刻意強調「是『他』不是別人」時，才會把 him / her 的 /h/ 唸出來。'
    },
    {
      title: '職場聽力高頻連讀實戰',
      color: '#16A085',
      examples: [
        { en: "I've got to go → /aɪv ˈgɑːdə goʊ/ (gotta)", zh: '口語裡 got to → gotta、going to → gonna、want to → wanna。' },
        { en: "Kind of busy → /ˈkaɪndə ˈbɪzi/ · Out of office → /ˈaʊdəv ˈɔːfɪs/", zh: '聽懂這些連讀規則後，多益聽力 Part 2 與 Part 3 瞬間清晰許多！' }
      ],
      note: '正式簡報可不必唸成 gonna，但一定要「聽得懂」母語同事這樣講。'
    }
  ],
  mistake: {
    wrong: "把 next week 硬唸成「next-tuh week」，或聽不懂 /dɪdʒu/ 其實就是 Did you。",
    right: "自然省略夾心子音 /neks wiːk/，並熟悉 d+y=/dʒ/、t+y=/tʃ/ 的語流變化。",
    why: '如果聽力只背「單字獨立發音」，遇到自然語速就會斷片；理解省音與同化規則，聽力和口說會同步大幅進步。'
  },
  remember: '聽懂自然語速三關鍵：t/d + y 變 /tʃ/ /dʒ/、夾心 t/d 常省略、句中 him/her 的 h 會消失！'
};

window.MINDMAP_DATA['B2-52'] = {
  title: '對比重音（改變重音就改變句意）',
  center: 'Contrastive\nStress',
  core: '同一句英文，只要把重音換到不同的字上，弦外之音就會完全改變！掌握對比重音（Contrastive Stress），就能精準糾正誤解與強調重點。',
  branches: [
    {
      title: '同一句話，重音在哪重點就在哪',
      color: '#D9534F',
      examples: [
        { en: "WE didn't approve the budget. (不是我們，是別部門批的)", zh: '重讀主詞 WE，強調「動作的人不同」。' },
        { en: "We didn't approve the BUDGET. (不是預算，我們批的是別的)", zh: '重讀受詞 BUDGET，強調「對象不同」。' }
      ],
      note: '重音靠「提高音高＋拉長母音＋稍微加重音量」三合一達成，不只是大聲喊。'
    },
    {
      title: '糾正時間、數字與細節誤會',
      color: '#2980B9',
      examples: [
        { en: "The meeting is on THURSday, not Tuesday.", zh: '會議是在「週四」，不是週二。' },
        { en: "I said FIFteen percent, not FIFty!", zh: '我說的是「十五」趴，不是五十趴（重音特意往前移到 FIF 做對比）。' }
      ],
      note: '核對多益聽力、訂房或報價數字時，對比重音是最常用的防錯工具！'
    },
    {
      title: '對比「新資訊」與「已知資訊」',
      color: '#27AE60',
      examples: [
        { en: "A: Did you send the draft? B: No, I sent the FI-nal version.", zh: '因為 version 是已知概念，重音落在新資訊 FI-nal 上。' },
        { en: "We don't just NEED speed; we need re-li-a-BI-li-ty.", zh: '對比兩個概念時，兩個被比較的關鍵字都要明顯拉高重讀。' }
      ],
      note: '英文習慣把句子的最大重音放在「第一次出現的新重點」上。'
    },
    {
      title: '重讀助動詞表強烈確認或反駁',
      color: '#8E44AD',
      examples: [
        { en: "A: You didn't call him. B: I DID call him twice!", zh: '重讀 DID，語氣立刻變成「我真的有打！」。' },
        { en: "She IS coming to the dinner, right?", zh: '重讀 IS，強調確認「她真的會來對吧？」。' }
      ],
      note: '平常助動詞（is / did / have / can）都是弱讀的，一重讀就有強烈反駁或強調效果！'
    },
    {
      title: '職場簡報的說服力秘訣',
      color: '#E67E22',
      examples: [
        { en: "Our goal isn't to work HARDer—it's to work SMARter.", zh: '我們的目標不是更拼命工作，而是更聰明地工作。' },
        { en: "This isn't a COST; it's an in-VEST-ment.", zh: '這不是一筆花費，而是一項投資。' }
      ],
      note: '演講金句幾乎都靠「否定舊觀念＋對比重讀新觀念」來抓住全場注意力！'
    },
    {
      title: '小心：意外重讀會讓人誤會語氣',
      color: '#16A085',
      examples: [
        { en: "I asked YOU to send it. (語氣像在指責：是叫你寄，不是叫別人)", zh: '若不小心把重音放在 you 上，聽起來會有點怪罪對方的感覺。' },
        { en: "Could you SEND it by Friday? (重音放動作與時間，語氣中性禮貌)", zh: '中性請求時，重音放核心動詞或截止時間，不要重讀 you！' }
      ],
      note: '說話前先想「這句話最重要的一個字是哪個」，把聲音焦點只給它。'
    }
  ],
  mistake: {
    wrong: "整句用平平的語調唸完：The flight is at 3 p.m., not 3 a.m.（沒有突出 p.m. 與 a.m.）。",
    right: "刻意拉高並拉長對比字：The flight is at 3 P.M., not 3 A.M.",
    why: '中文習慣用加字（「是下午不是上午」）來強調，但英文高度依賴「聲音重音」來標記對比，少了重音對方很容易漏聽關鍵差異！'
  },
  remember: '想強調哪個字，就把那個字的音高拉高、母音拉長；對比兩件事時，兩個對照字都要重讀！'
};

window.MINDMAP_DATA['B2-53'] = {
  title: '英式與美式發音核心差異（r 音、t 音、母音）',
  center: 'UK vs. US\nPronunciation',
  core: '多益聽力四大口音（美、加、英、澳）最常卡關的就是英美發音差異！掌握 r 音、t 音、母音與重音四大關鍵，聽英音再也不霧煞煞。',
  branches: [
    {
      title: '捲舌 /r/ 音（Rhotic vs. Non-rhotic）',
      color: '#D9534F',
      examples: [
        { en: "car · park · hard · water · better", zh: '美式遇到 r 就捲舌；英式（RP）在母音後面或字尾的 r 通常「不捲舌」，改成拉長母音！' },
        { en: "car：美式 /kɑːr/ vs. 英式 /kɑː/", zh: '例：mother 在英式聽起來像 /ˈmʌðə/，park 像 /pɑːk/。' }
      ],
      note: '但當字尾 r 後面緊接「母音開頭的下個字」時（如 far away），英式會把 r 唸出來做連音！'
    },
    {
      title: '字母 t 的唸法（美式彈舌 vs. 英式清晰）',
      color: '#2980B9',
      examples: [
        { en: "water · better · city · meeting · bottle", zh: '美式夾在兩母音間的 t 唸成輕彈舌音 /ɾ/（像輕 d）；英式標準音則清楚唸出 /t/！' },
        { en: "twenty · internet · interview", zh: '美式口語常把 n 後面的 t 省略（innernet / twenny）；英式多保留 /t/。' }
      ],
      note: '多益聽力聽到清楚的「wa-ter / be-tter」通常是英澳口音；聽到「wa-der」是美加口音。'
    },
    {
      title: '字母 a 的關鍵差異（/æ/ vs. /ɑː/）',
      color: '#27AE60',
      examples: [
        { en: "can't · ask · fast · glass · dance · chance", zh: '美式唸扁嘴 /æ/（像蝴蝶音）；英式南部標準音唸長「啊」/ɑː/！' },
        { en: "can't：美式 /kænt/ vs. 英式 /kɑːnt/", zh: '在聽力中特別注意：英式 can\'t（/kɑːnt/）和 can（/kæn/）靠母音就能秒分辨！' }
      ],
      note: '記住這組高頻字：bath、path、class、staff、half、example，英音都是長 /ɑː/。'
    },
    {
      title: '短 o 與圓唇差異（hot / job / stop）',
      color: '#8E44AD',
      examples: [
        { en: "hot · job · coffee · office · project", zh: '美式唸張大嘴不圓唇的 /ɑː/（像「哈特」）；英式唸圓唇短促的 /ɒ/（像「霍特」）！' },
        { en: "no · go · home · phone", zh: '長 o 在美式是 /oʊ/；英式起音較靠中，聽起來像 /əʊ/。' }
      ],
      note: '多益常考字 office、contract、project、box，聽英音時要習慣圓唇 /ɒ/。'
    },
    {
      title: '字母 u 與 /j/ 音（new / Tuesday / schedule）',
      color: '#E67E22',
      examples: [
        { en: "new · Tuesday · tune · student", zh: '美式常省掉 /j/（new 唸 /nuː/）；英式保留 /j/（new 唸 /njuː/、Tuesday 唸 /ˈtjuːzdeɪ/）。' },
        { en: "schedule：美式 /ˈskedʒuːl/ vs. 英式 /ˈʃedjuːl/", zh: '超經典多益必考字：美式開頭「sk-」，英式開頭「sh-」！' }
      ],
      note: '同類名差字：advertisement（美式 ad-ver-TISE-ment vs. 英式 ad-VER-tise-ment）。'
    },
    {
      title: '重音與法文借字差異',
      color: '#16A085',
      examples: [
        { en: "garage · brochure · cafe · adult", zh: '美式常把法文借字重音放後面（ga-RAGE）；英式常放前面（GA-rage）。' },
        { en: "laboratory · secretary · dictionary", zh: '美式把 -ary / -ory 唸得很清楚（四音節）；英式常壓縮成三音節（SE-cre-tri）。' }
      ],
      note: '口說選自己習慣的一套保持一致即可；聽力則要兩邊都熟，開跨國會議才不漏聽！'
    }
  ],
  mistake: {
    wrong: "在多益聽力聽到 /ˈʃedjuːl/（英式 schedule）或 /kɑːnt/（英式 can't）時完全反應不過來。",
    right: "提前熟悉英式四大特徵：字尾 r 不捲、t 音清晰、can't/ask 唸 /ɑː/、schedule 唸 /ˈʃedjuːl/。",
    why: '台灣學校教材以美式發音為主，沒練過英式發音規律時，明明背過的簡單字在聽力裡也會聽成陌生字。'
  },
  remember: '英美發音四大分辨點：美捲 r 英不捲、美彈 t 英清 t、美 /æ/ 英 /ɑː/（can\'t）、美 sk- 英 sh-（schedule）！'
};

window.MINDMAP_DATA['B2-54'] = {
  title: '易拼錯的高頻商務字（definitely、accommodate）',
  center: 'Tricky Business\nSpelling',
  core: '寫英文 Email 或履歷時，就算內容再專業，拼錯 definitely 或 accommodate 也會瞬間扣分！用「字根＋記憶口訣」一次搞定職場最容易拼錯的字。',
  branches: [
    {
      title: '雙寫字母陷阱（accommodate / recommend）',
      color: '#D9534F',
      examples: [
        { en: "accommodate（兩個 c、兩個 m）· recommend（一個 c、兩個 m）", zh: '記法：accommodate 有「兩張床 c c、兩個房間 m m」才夠容納客人！' },
        { en: "necessary（一個 c、兩個 s）· committee（兩個 m、兩個 t、兩個 e）", zh: '記法：一件襯衫（a shirt）有 1 個領子（c）和 2 個袖子（s s）→ necessary！' }
      ],
      note: '高頻雙寫字：embarrass（rr + ss）、occurrence（cc + rr）、millennium（ll + nn）。'
    },
    {
      title: 'i 和 e 的順序（receive / achieve / colleague）',
      color: '#2980B9',
      examples: [
        { en: "receive · perceive · ceiling（c 後面寫 ei）", zh: '口訣：「i before e, except after c」（一般先 i 後 e，但在 c 後面要寫 ei）！' },
        { en: "achieve · believe · brief · piece · colleague", zh: '注意 colleague（同事）尾端是 -eague，不是 -ege！' }
      ],
      note: '少數例外：weird、seize、foreign、height、leisure，單獨記下來。'
    },
    {
      title: '母音常寫錯的魔王字（definitely / separate）',
      color: '#27AE60',
      examples: [
        { en: "definitely（不是 definately！）· separate（不是 seperate！）", zh: '記法：definitely 裡面藏著 finite（有限的）；separate 中間藏著「一隻老鼠 a rat」！' },
        { en: "calendar（-ar）· grammar（-ar）· category（-e-）", zh: '行事曆 calendar 和文法 grammar 結尾都是 -ar，不是 -er！' }
      ],
      note: 'definitely 是全球英文母語者與學習者共同的第一名拼錯字！'
    },
    {
      title: '不發音字母陷阱（business / schedule / receipt）',
      color: '#8E44AD',
      examples: [
        { en: "business（busy 變 i + ness）· receipt（藏著不發音的 p！）", zh: '收據 receipt 和債務 debt、疑問 doubt 都有不發音的字母。' },
        { en: "environment（藏著 n）· government（藏著 n）· February（藏著 r）", zh: '口語常漏唸中間的 n 或 r，但拼字絕不能漏寫！' }
      ],
      note: 'maintenance（維護）不是 maintainance，中間的 ai 會縮成 e！'
    },
    {
      title: '-ance vs. -ence / -able vs. -ible',
      color: '#E67E22',
      examples: [
        { en: "independent · reference · convenience · experience（-ence）", zh: '這組職場超高頻字全部都是 -ence 結尾。' },
        { en: "performance · attendance · insurance · maintenance（-ance）", zh: '相關形容詞也跟著變：independent / convenient vs. relevant / important。' }
      ],
      note: '不確定時別硬猜，養成用拼字檢查工具（Spell Check）核對每封重要信件的習慣。'
    },
    {
      title: '拼錯就會變另一個字（同音異義陷阱）',
      color: '#16A085',
      examples: [
        { en: "principal（校長／主要的）vs. principle（原則）", zh: '記法：原則（principle）跟規則（rule）一樣是 -le 結尾！' },
        { en: "stationery（文具）vs. stationary（靜止的）；compliment（讚美）vs. complement（互補）", zh: 'Spell Check 抓不出這類錯字，因為拼法本身是對的，寄信前一定要肉眼檢查！' }
      ],
      note: '另外留意：lose（失去）vs. loose（鬆的）；affect（動詞影響）vs. effect（名詞結果）。'
    }
  ],
  mistake: {
    wrong: "We will definately accomodate your request and send the reciept on Febuary 5.",
    right: "We will definitely accommodate your request and send the receipt on February 5.",
    why: '一句話裡藏了四個超高頻拼錯字：definitely（含 finite）、accommodate（雙 c 雙 m）、receipt（c 後 ei + 不發音 p）、February（第一個 r 不能漏）。'
  },
  remember: '魔王拼字口訣：definitely 藏 finite、separate 藏 a rat、necessary 一領兩袖（1c2s）、accommodate 兩床兩房（2c2m）！'
};

window.MINDMAP_DATA['B2-55'] = {
  title: '標點符號實戰：逗號、分號與破折號',
  center: 'Punctuation\nin Writing',
  core: '中文可以「一逗到底」，但英文標點是有嚴格文法功能的！搞懂逗號、分號、冒號與破折號的用法，你的商業書信與英文作文立刻脫胎換骨。',
  branches: [
    {
      title: '逗號（,）三大正確用法',
      color: '#D9534F',
      examples: [
        { en: "After reviewing the quote, we decided to proceed.", zh: '① 句首副詞子句／片語後面要加逗號。' },
        { en: "We offer design, development, and support. / The team worked hard, so we won.", zh: '② 列舉三項以上加逗號（最後一個稱牛津逗號）；③ 配對等連接詞（and/but/so）連接兩個完整句子。' }
      ],
      note: '切記：不能只用一個逗號把兩個獨立完整句連起來（Comma Splice 逗號拼接錯誤）！'
    },
    {
      title: '逗號插入語（非限定補充）',
      color: '#2980B9',
      examples: [
        { en: "Mr. Lin, our regional director, will join the call.", zh: '補充說明的同位語或非限定子句，前後要「成對」用逗號夾起來！' },
        { en: "The new model, which launches in May, costs 20% less.", zh: '拿掉逗號中間的內容後，原本的句子依然文法完整。' }
      ],
      note: '千萬別只打前面一個逗號卻忘了關門逗號！'
    },
    {
      title: '分號（;）：串連兩句緊密相關的完整句',
      color: '#27AE60',
      examples: [
        { en: "The deadline was moved up; we need to start immediately.", zh: '前後兩邊都必須是「完整獨立句」，用分號取代句點，展現緊密關聯！' },
        { en: "Costs dropped; however, revenue remained flat.", zh: '搭配 however / therefore / nevertheless 等連接副詞時，前面用分號、後面用逗號！' }
      ],
      note: '分號還有第二功能：當列舉項目本身已含逗號時（如 Taipei, Taiwan; Tokyo, Japan; Seoul, Korea），用分號區隔大項。'
    },
    {
      title: '冒號（:）：引出清單、解釋或結論',
      color: '#8E44AD',
      examples: [
        { en: "We have three priorities this quarter: speed, quality, and retention.", zh: '冒號前面必須是一個「完整句子」，後面引出清單、舉例或進一步解釋！' },
        { en: "There is only one problem: we ran out of budget.", zh: '用冒號製造「揭曉重點」的俐落節奏，商業報告超好用。' }
      ],
      note: '錯誤寫法：Our goals are: speed and quality.（動詞 are 後面不完整，不可加冒號！）。'
    },
    {
      title: '破折號（—）：強調補充與語氣轉折',
      color: '#E67E22',
      examples: [
        { en: "Only one team—the Taipei engineering group—hit the target.", zh: '成對破折號像「加強版括號」，比逗號更醒目地強調插入資訊。' },
        { en: "We tested five prototypes—and every single one failed.", zh: '單一破折號放句尾，用來帶出出人意料的結論或強烈補充。' }
      ],
      note: '注意區分長度：連字號 hyphen（-，黏複合字）、長破折號 em dash（—，句子強調與插敘）。'
    },
    {
      title: '中英文標點致命差異提醒',
      color: '#16A085',
      examples: [
        { en: "We need apples, bananas, and oranges. (英文沒有頓號「、」！)", zh: '英文一律用半形逗號（,）列舉，並記得標點後面空一格（前面不空格）。' },
        { en: "He said, \"Let's launch on Monday.\" (美式句點放引號內)", zh: '美式英文句點與逗號習慣放在雙引號裡面；英式則常放外面。' }
      ],
      note: '商業 Email 裡少用多個驚嘆號（!!!）或刪節號（...），容易顯得不專業或猶豫不決。'
    }
  ],
  mistake: {
    wrong: "The server crashed yesterday, we lost two hours of data. Our goals are: growth and profit.",
    right: "The server crashed yesterday; we lost two hours of data. Our goals are growth and profit.",
    why: '兩個完整句子不能只靠逗號連接（改用分號、句點或加 so）；冒號前面必須是完整子句，不能把動詞 are 和受詞硬切開。'
  },
  remember: '英文標點四黃金規則：絕不一逗到底、分號兩邊都完整、冒號前面要完整、破折號用來強力吸睛！'
};

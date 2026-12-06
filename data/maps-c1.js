/**
 * C1 高級 — 心智圖詳細資料（持續擴充區）
 */
window.MINDMAP_DATA = window.MINDMAP_DATA || {};

window.MINDMAP_DATA['C1-03'] = {
  title: '分裂句（Cleft Sentences）',
  center: 'Cleft\nSentences',
  core: '用 It 分裂句和 What 分裂句，可以把最想強調的資訊拆出來放上舞台，就像中文的「是…的」、「我最…的是…」。',
  branches: [
    {
      title: 'It is / was ... who / that',
      color: '#D9534F',
      examples: [
        { en: 'It was Priya who spotted the error, not me.', zh: '是 Priya 發現錯誤的，不是我。' },
        { en: "It's the tone of the email that bothers me.", zh: '讓我覺得不舒服的是這封 email 的語氣。（不是內容）' }
      ],
      note: '強調「人」用 who / that；強調「事物」用 that。'
    },
    {
      title: 'It ... that + 時間／地點',
      color: '#2980B9',
      examples: [
        { en: 'It was only in March that we got the funding.', zh: '我們直到三月才拿到資金。' },
        { en: 'It was in this very room that the treaty was signed.', zh: '條約就是在這個房間裡簽署的。' }
      ],
      note: '即使強調時間或地點，連接詞仍要用 that（不是 when / where）。'
    },
    {
      title: 'What 分裂句（最自然常用）',
      color: '#27AE60',
      examples: [
        { en: 'What we need is a clear timeline.', zh: '我們需要的是一份清楚的時程表。' },
        { en: 'What annoys me is the lack of feedback.', zh: '讓我火大的是完全沒有回饋。' }
      ],
      note: 'What 放在句首等於 The thing that，後面接複數名詞時 be 動詞可用 are：What we need are fresh ideas.'
    },
    {
      title: 'What ... do is + 動詞',
      color: '#8E44AD',
      examples: [
        { en: 'What she did was resign on the spot.', zh: '她做了什麼？當場辭職。' },
        { en: "What I'd do is ring them first thing tomorrow.", zh: '要是我的話，明天一早就打給他們。' }
      ],
      note: '用來強調「某個具體行動」，is 後面可直接接原形動詞（或 to V）。'
    },
    {
      title: 'All / The reason / The thing',
      color: '#E67E22',
      examples: [
        { en: 'All I want is a quiet weekend.', zh: '我只想要一個安靜的週末。' },
        { en: 'The reason I left was the endless commute.', zh: '我離職的原因是通勤時間太長。' },
        { en: 'The thing that surprised me was his honesty.', zh: '讓我驚訝的是他的坦白。' }
      ],
      note: '比單純用 What 更具語氣變化，演講與寫作都極有說服力。'
    },
    {
      title: '對話中的對比焦點',
      color: '#16A085',
      examples: [
        { en: "It isn't the money I'm worried about — it's the time.", zh: '我擔心的不是錢，是時間。' },
        { en: 'What really matters here is trust.', zh: '這裡真正重要的是信任。' }
      ],
      note: '先用 It isn\'t A 排除誤解，再用 it\'s B 點出核心，非常適合會議與辯論。'
    }
  ],
  mistake: {
    wrong: 'The reason I quit is because my boss never listened.',
    right: 'The reason I quit is that my boss never listened.',
    why: '中文常說「原因是因為…」，但英文 the reason is 後面不可接 because（語意重複），要改用 the reason is that...，或直接寫 I quit because...。'
  },
  remember: '想強調哪個部分，就把它搬進 It was ... that 或 What ... is 的聚光燈下；The reason is 配 that 不配 because。'
};

window.MINDMAP_DATA['C1-16'] = {
  title: '搭配詞：動詞＋名詞（Collocations）',
  center: 'Verb + Noun\nCollocations',
  core: '英文母語者習慣用固定的動詞配特定名詞；用中文字面翻譯常顯得生硬，背整組搭配詞才能自然說出高階英文。',
  branches: [
    {
      title: 'raise 家族',
      color: '#D9534F',
      examples: [
        { en: 'The campaign raises awareness of ocean plastic.', zh: 'raise awareness：提高意識' },
        { en: 'Staff raised concerns about safety.', zh: 'raise concerns：提出疑慮' },
        { en: 'They raised funds for the new clinic.', zh: 'raise funds：籌募資金' }
      ],
      note: '常搭配：raise awareness / concerns / funds / a question / standards。'
    },
    {
      title: 'reach & meet 家族',
      color: '#2980B9',
      examples: [
        { en: 'We finally reached a consensus.', zh: 'reach a consensus：達成共識' },
        { en: 'We met the deadline with a day to spare.', zh: 'meet a deadline：趕上截止期限' },
        { en: "The results didn't meet expectations.", zh: 'meet expectations：符合期待' }
      ],
      note: '達成協議／共識用 reach；符合期限／標準／需求用 meet。'
    },
    {
      title: 'pose · address · tackle',
      color: '#27AE60',
      examples: [
        { en: 'Rising seas pose a threat to the coast.', zh: 'pose a threat：構成威脅' },
        { en: 'The report addresses the issue of cost.', zh: 'address an issue：處理／正視問題' },
        { en: 'The council is tackling the litter problem.', zh: 'tackle a problem：著手解決難題' }
      ],
      note: '比 solve a problem 更正式道地，雅思／托福與商務簡報必背。'
    },
    {
      title: 'draw & pay 家族',
      color: '#8E44AD',
      examples: [
        { en: "It's too early to draw a conclusion.", zh: 'draw a conclusion：得出結論' },
        { en: 'Pay close attention to the small print.', zh: 'pay attention：密切注意' },
        { en: 'He paid her a lovely compliment.', zh: 'pay a compliment：稱讚某人' }
      ],
      note: '注意是 draw a conclusion（不是 make a conclusion），pay a compliment（不是 give）。'
    },
    {
      title: 'take & make 家族',
      color: '#E67E22',
      examples: [
        { en: 'The party took a firm stance on tax.', zh: 'take a stance：表明立場' },
        { en: 'Both sides made concessions.', zh: 'make concessions：做出讓步' },
        { en: 'Safety takes precedence over speed.', zh: 'take precedence：優先於…' }
      ],
      note: 'make progress / an effort / a compromise｜take action / initiative / priority。'
    },
    {
      title: 'exert · bear · run',
      color: '#16A085',
      examples: [
        { en: 'Lobbyists exerted pressure on MPs.', zh: 'exert pressure：施加壓力' },
        { en: 'Who bears responsibility for this?', zh: 'bear responsibility：承擔責任' },
        { en: 'You run the risk of losing your deposit.', zh: 'run a risk：冒著…的風險' }
      ],
      note: '用來取代重複使用 give / have / take，文章立刻升級到 C1 水準。'
    }
  ],
  mistake: {
    wrong: 'University is a great place to learn knowledge and make friends.',
    right: 'University is a great place to gain knowledge and make friends.',
    why: '中文說「學知識」，但英文不說 learn knowledge，道地的動詞搭配是 gain / acquire knowledge（獲得知識）。'
  },
  remember: '記單字要連前面的動詞一起打包背：gain knowledge、raise a concern、meet a deadline、draw a conclusion。'
};


window.MINDMAP_DATA['C1-01'] = {
  title: '倒裝句（一）：否定副詞放句首（Never have I...）',
  center: 'Negative\nInversion',
  core: '把否定或限制副詞拉到句首時，主詞與助動詞要像疑問句一樣倒裝，能大幅提升語氣張力與正式感。',
  branches: [
    {
      title: 'Never / Rarely / Seldom',
      color: '#D9534F',
      examples: [
        { en: "Never have I seen such a chaotic launch.", zh: "我從沒見過如此混亂的發表會。" },
        { en: "Rarely does the committee approve a budget so quickly.", zh: "委員會很少這麼快就核准預算。" }
      ],
      note: '原句沒有助動詞（如現在簡單式／過去簡單式），倒裝時要補上 do / does / did。'
    },
    {
      title: 'Not only ... but also',
      color: '#2980B9',
      examples: [
        { en: "Not only did they miss the deadline, but they also lost the files.", zh: "他們不僅錯過期限，還弄丟了檔案。" },
        { en: "Not only is the software faster, it is also easier to maintain.", zh: "這套軟體不只更快，也更容易維護。" }
      ],
      note: '只有 Not only 所在的「前半子句」需要倒裝，後半子句維持正常語序。'
    },
    {
      title: 'No sooner ... than / Hardly ... when',
      color: '#27AE60',
      examples: [
        { en: "No sooner had we landed than the storm hit.", zh: "我們一降落，暴風雨就來了。" },
        { en: "Hardly had she sat down when the phone rang.", zh: "她剛坐下，電話就響了。" }
      ],
      note: '固定搭配：No sooner 配 than；Hardly / Scarcely 配 when，前面多用過去完成式 had + p.p.。'
    },
    {
      title: 'Little / Under no circumstances',
      color: '#8E44AD',
      examples: [
        { en: "Little did he know that the meeting had been moved.", zh: "他完全不知道會議已經改期了。" },
        { en: "Under no circumstances should you share your password.", zh: "無論在任何情況下，你都不該分享密碼。" }
      ],
      note: '類似片語還有 In no way / At no time / On no account，常用於規章與警告。'
    },
    {
      title: 'Only + 時間／條件放句首',
      color: '#E67E22',
      examples: [
        { en: "Only after the audit did we notice the discrepancy.", zh: "直到稽核結束後，我們才發現落差。" },
        { en: "Only when everyone signs can the contract take effect.", zh: "唯有所有人都簽名，合約才能生效。" }
      ],
      note: 'Only 後接副詞子句時，倒裝發生在「主要子句」，不是在 Only 的子句裡。'
    },
    {
      title: 'Not until 的倒裝位置',
      color: '#16A085',
      examples: [
        { en: "Not until midnight did the server come back online.", zh: "直到午夜，伺服器才恢復上線。" },
        { en: "Not until I read the contract twice did I spot the clause.", zh: "直到我把合約讀了兩遍，才發現那條款。" }
      ],
      note: '與 Only when 相同：Not until 後面的時間子句不倒裝，倒裝在主要子句。'
    }
  ],
  mistake: {
    wrong: "Not only he speaks English, but also he speaks Japanese.",
    right: "Not only does he speak English, but he also speaks Japanese.",
    why: "Not only 放在句首時，前半句必須進行助動詞倒裝（does he speak），不可直接接主詞加動詞。"
  },
  remember: '否定副詞搬句首，助動詞先走主詞後；Only / Not until 帶子句，倒裝留給主句做。'
};

window.MINDMAP_DATA['C1-02'] = {
  title: '倒裝句（二）：條件句倒裝（Had I / Were I / Should you）',
  center: 'Conditional\nInversion',
  core: '在正式書信、合約與學術寫作中，可以省略 if，並把 Should / Were / Had 移到主詞前面來表達假設。',
  branches: [
    {
      title: '第一類條件：Should + S + V',
      color: '#D9534F',
      examples: [
        { en: "Should you need further assistance, please contact HR.", zh: "若您需要進一步協助，請聯繫人資部門。" },
        { en: "Should the flight be delayed, we will rebook your hotel.", zh: "萬一班機延誤，我們會幫您重訂飯店。" }
      ],
      note: '等同於 If you should need...，語氣比 If you need 更禮貌正式，商務 Email 超高頻。'
    },
    {
      title: '第二類條件：Were + S + ...',
      color: '#2980B9',
      examples: [
        { en: "Were I in your position, I would accept the offer.", zh: "如果我是你，我會接受這份錄取通知。" },
        { en: "Were the budget larger, we could hire two engineers.", zh: "要是預算更充裕，我們就能聘兩位工程師。" }
      ],
      note: '只適用於原句動詞是 were（不論人稱一律用 were），不可把 was 搬到句首。'
    },
    {
      title: '第二類條件：Were + S + to V',
      color: '#27AE60',
      examples: [
        { en: "Were they to withdraw now, the project would collapse.", zh: "萬一他們現在退出，整個專案就會瓦解。" },
        { en: "Were we to launch early, bugs might hurt our brand.", zh: "如果我們提前上線，臭蟲可能會傷害品牌。" }
      ],
      note: '原本是一般動詞的第二類條件句，倒裝時要改寫成 Were + 主詞 + to V。'
    },
    {
      title: '第三類條件：Had + S + p.p.',
      color: '#8E44AD',
      examples: [
        { en: "Had I known about the traffic, I would have left earlier.", zh: "早知道會塞車，我就早點出門了。" },
        { en: "Had the team tested the backup, no data would have been lost.", zh: "當初團隊若有測試備份，就不會遺失資料。" }
      ],
      note: '等同於 If I had known...，專門用來表達對過去事實的懊悔或事後分析。'
    },
    {
      title: '否定條件倒裝（不縮寫）',
      color: '#E67E22',
      examples: [
        { en: "Had it not been for your help, we would have failed.", zh: "要不是有你的幫忙，我們早就失敗了。" },
        { en: "Were it not for the grant, the lab could not operate.", zh: "如果不是因為這筆補助，實驗室無法運作。" }
      ],
      note: '否定倒裝時，not 必須放在主詞後面，絕對不可縮寫成 Hadn\'t it / Weren\'t it！'
    },
    {
      title: '混合條件句倒裝',
      color: '#16A085',
      examples: [
        { en: "Had she taken that job, she would be living in Tokyo now.", zh: "當初她若接下那份工作，現在就住在東京了。" },
        { en: "Were he more careful, he would not have made that mistake.", zh: "要是他平時更細心，當時就不會犯那種錯。" }
      ],
      note: '條件子句可獨立倒裝，主要子句依時間選用 would V（現在）或 would have p.p.（過去）。'
    }
  ],
  mistake: {
    wrong: "Hadn't I missed the train, I would have arrived on time.",
    right: "Had I not missed the train, I would have arrived on time.",
    why: "條件句倒裝的否定形式不可把 not 與助動詞縮寫放在句首，not 一定要留在主詞之後。"
  },
  remember: '去 If 倒裝三巨頭：未來萬一 Should、現在假設 Were (to)、過去懊悔 Had；否定千萬別縮寫。'
};

window.MINDMAP_DATA['C1-04'] = {
  title: '假設語氣與正式虛擬式（Be that as it may / Lest）',
  center: 'Formal\nSubjunctive',
  core: '正式英文會用「原形動詞」或固定虛擬句型來表達建議、必要、擔憂與讓步，常見於法律、政策與高階評論。',
  branches: [
    {
      title: '建議與要求動詞 + that + S + V',
      color: '#D9534F',
      examples: [
        { en: "The board recommended that the CEO step down.", zh: "董事會建議執行長下台。" },
        { en: "They insisted that every applicant submit original documents.", zh: "他們堅持每位申請人都要繳交正本文件。" }
      ],
      note: '常見動詞：suggest / recommend / insist / demand / propose / urge，子句用原形動詞（不加 s）。'
    },
    {
      title: 'It is essential / vital that + S + V',
      color: '#2980B9',
      examples: [
        { en: "It is vital that the patient be monitored overnight.", zh: "讓病患整夜接受監測至關重要。" },
        { en: "It is imperative that no confidential data be leaked.", zh: "絕不可外洩任何機密資料，這非常重要。" }
      ],
      note: '被動語態時直接用 be + p.p.，否定則在原形動詞前直接加 not（不加 do/does）。'
    },
    {
      title: 'Lest + S + (should) + V（唯恐）',
      color: '#27AE60',
      examples: [
        { en: "She spoke softly lest she wake the baby.", zh: "她輕聲說話，唯恐吵醒寶寶。" },
        { en: "Backup copies are stored offsite lest a fire destroy the server.", zh: "備份存放在異地，以免火災摧毀伺服器。" }
      ],
      note: 'lest 本身就含有否定意思「以免、唯恐」，後面不可再加 not。'
    },
    {
      title: 'Be that as it may（儘管如此）',
      color: '#8E44AD',
      examples: [
        { en: "The plan looks risky. Be that as it may, it is our best option.", zh: "這計畫看似有風險。儘管如此，仍是我們最好的選擇。" },
        { en: "He apologized sincerely; be that as it may, trust takes time to rebuild.", zh: "他誠懇道歉了；話雖如此，信任仍需時間重建。" }
      ],
      note: '固定讓步慣用語，意思是「就算真是那樣」，用來轉折到自己的核心觀點。'
    },
    {
      title: '其他高階固定虛擬片語',
      color: '#E67E22',
      examples: [
        { en: "Suffice it to say, the merger did not go smoothly.", zh: "只需說一句就夠了，這場併購並不順利。" },
        { en: "Come what may, we will launch on schedule.", zh: "無論發生什麼事，我們都會如期上線。" },
        { en: "Far be it from me to criticize your work, but this figure seems off.", zh: "我無意批評你的工作，但這數字似乎有誤。" }
      ],
      note: '這些片語都保留古英文虛擬式原形，直接整組背誦最道地。'
    },
    {
      title: 'If need be / So be it',
      color: '#16A085',
      examples: [
        { en: "We can work through the weekend, if need be.", zh: "如果有必要，我們可以週末加班。" },
        { en: "If they refuse to compromise, then so be it.", zh: "如果他們拒絕妥協，那就這樣吧。" }
      ],
      note: 'if need be = if it is necessary；so be it = 既然如此就接受吧，簡潔又有力。'
    }
  ],
  mistake: {
    wrong: "The manager demanded that he doesn't leave before five.",
    right: "The manager demanded that he not leave before five.",
    why: "正式虛擬式的否定只需在原形動詞前加 not，不可加上 doesn't 或 don't。"
  },
  remember: '正式虛擬用原形，三單不加 s、被動直接 be、否定只加 not 不加 do。'
};

window.MINDMAP_DATA['C1-05'] = {
  title: '進階讓步句型（Much as / Try as I might / Albeit）',
  center: 'Advanced\nConcession',
  core: '除了 although 和 despite，C1 等級會用倒裝讓步與精簡片語來展現細膩的轉折與客觀語氣。',
  branches: [
    {
      title: 'Much as + S + V（雖然非常…）',
      color: '#D9534F',
      examples: [
        { en: "Much as I admire her talent, I disagree with her approach.", zh: "雖然我很欣賞她的才華，但我不認同她的做法。" },
        { en: "Much as we would like to help, our hands are tied.", zh: "儘管我們很想幫忙，但實在無能為力。" }
      ],
      note: '常搭配表喜好、欣賞、希望的動詞（like / admire / respect / want），委婉轉折超好用。'
    },
    {
      title: '形容詞／副詞 + as / though + S + V',
      color: '#2980B9',
      examples: [
        { en: "Exhausted as she was, she finished reviewing every slide.", zh: "儘管她已經精疲力竭，還是審完了每一張簡報。" },
        { en: "Strange though it may sound, the simplest method worked best.", zh: "這聽起來或許奇怪，但最簡單的方法最有效。" }
      ],
      note: '把形容詞、副詞或無冠詞名詞移到句首再接 as / though，比 although 更具文學與說服力。'
    },
    {
      title: 'Try as + S + might / may',
      color: '#27AE60',
      examples: [
        { en: "Try as I might, I could not remember his name.", zh: "無論我怎麼努力想，就是記不起他的名字。" },
        { en: "Try as they may, competitors cannot easily copy this ecosystem.", zh: "不管競爭對手怎麼嘗試，都很難複製這個生態系。" }
      ],
      note: '動詞原形放句首＋as＋主詞＋might / may，強調「再怎麼努力依然無法…」。'
    },
    {
      title: 'Albeit + 形容詞／副詞／片語',
      color: '#8E44AD',
      examples: [
        { en: "The economy is recovering, albeit slowly.", zh: "經濟正在復甦，儘管速度緩慢。" },
        { en: "He made a valuable, albeit brief, contribution to the project.", zh: "他對專案做出了寶貴但短暫的貢獻。" }
      ],
      note: 'albeit 意為「儘管」，後面「不接完整子句」，只接形容詞、副詞或介系詞片語。'
    },
    {
      title: 'Notwithstanding / For all',
      color: '#E67E22',
      examples: [
        { en: "For all his wealth, he lives a remarkably simple life.", zh: "儘管他很富有，生活卻非常簡樸。" },
        { en: "Notwithstanding the initial setbacks, the mission succeeded.", zh: "儘管初期遭遇挫折，任務最終仍成功了。" }
      ],
      note: 'For all + 名詞 = 儘管擁有…（略帶對比感）；Notwithstanding 極正式，常見於法律與報告。'
    },
    {
      title: 'Granted (that) / Even so',
      color: '#16A085',
      examples: [
        { en: "Granted, the upfront cost is high, yet the long-term savings are huge.", zh: "誠然前期成本較高，但長期省下的費用非常可觀。" },
        { en: "The sample size was small. Even so, the trend is unmistakable.", zh: "樣本數偏小。即便如此，趨勢仍相當明顯。" }
      ],
      note: '先用 Granted 承認對方論點的部分合理性，再翻轉強調自己的主論點。'
    }
  ],
  mistake: {
    wrong: "The hotel was comfortable, albeit it was a bit far from the station.",
    right: "The hotel was comfortable, albeit a bit far from the station.",
    why: "albeit 後面不能接「主詞＋動詞」的完整子句，必須省略 it was，直接接形容詞片語。"
  },
  remember: 'Albeit 不接完整句；形容詞前置接 as/though；委婉轉折用 Much as I admire...。'
};

window.MINDMAP_DATA['C1-06'] = {
  title: '名詞化（Nominalisation）：讓學術與商業寫作更正式',
  center: 'Nominalisation\n名詞化',
  core: '把動詞或形容詞轉換成名詞片語，能濃縮資訊、減少口語人稱（I / we / they），讓文章顯得客觀、精煉且專業。',
  branches: [
    {
      title: '動詞 → 名詞（動作變概念）',
      color: '#D9534F',
      examples: [
        { en: "We analyzed the data carefully. → Careful analysis of the data revealed a gap.", zh: "我們仔細分析資料 → 對資料的仔細分析揭示了落差。" },
        { en: "Prices rose sharply. → The sharp rise in prices hurt consumers.", zh: "物價大漲 → 物價的大幅上漲傷害了消費者。" }
      ],
      note: '將整個事件濃縮成名詞片語當主詞，接著就能直接連接因果動詞（revealed / caused / led to）。'
    },
    {
      title: '形容詞 → 名詞（狀態變主體）',
      color: '#2980B9',
      examples: [
        { en: "The system is complex. → The complexity of the system slowed training.", zh: "系統很複雜 → 系統的複雜度拖慢了訓練。" },
        { en: "Clean water is scarce. → Water scarcity threatens local agriculture.", zh: "乾淨水源稀缺 → 水資源短缺威脅當地農業。" }
      ],
      note: '常見字尾：-ity (complexity)、-ness (effectiveness)、-ance/-ence (significance)。'
    },
    {
      title: '串聯前後句（凝聚力核心）',
      color: '#27AE60',
      examples: [
        { en: "The factory closed in 2022. This closure left 400 people unemployed.", zh: "工廠在 2022 年關閉。這場關廠讓四百人失業。" },
        { en: "Users complained frequently. These complaints prompted a redesign.", zh: "用戶頻繁抱怨。這些投訴促使團隊重新設計。" }
      ],
      note: '用「This / These + 名詞化字詞」承接前一句的動詞事件，是學術論文最常用的銜接技巧。'
    },
    {
      title: '去除主觀人稱，提高客觀度',
      color: '#8E44AD',
      examples: [
        { en: "People fail to recycle because... → The failure to recycle stems from...", zh: "人們沒做好回收是因為 → 回收失敗源於…" },
        { en: "We decided to expand early. → The decision to expand early paid off.", zh: "我們決定提早擴張 → 提早擴張的決定獲得回報。" }
      ],
      note: '商務報告與論文避免一直寫 We / People，名詞化能把焦點放在「事件本身」。'
    },
    {
      title: '常見名詞化字尾速查',
      color: '#E67E22',
      examples: [
        { en: "implement → implementation / expand → expansion", zh: "實施／擴張" },
        { en: "assess → assessment / fail → failure / grow → growth", zh: "評估／失敗／成長" }
      ],
      note: '留意動詞轉名詞後的介系詞搭配：an increase in / a solution to / the impact on。'
    },
    {
      title: '避免過度名詞化（官僚腔）',
      color: '#16A085',
      examples: [
        { en: "Weak: We conducted an investigation into the matter.", zh: "偏囉嗦：我們對該事進行了調查。" },
        { en: "Better: We investigated the matter.", zh: "較俐落：我們調查了這件事。" }
      ],
      note: '名詞化是用來「濃縮主詞或表達因果」，若整句塞滿空洞動詞（make a decision / do an analysis）反而顯得冗長。'
    }
  ],
  mistake: {
    wrong: "Because the population grew fast, it caused housing prices to rise.",
    right: "Rapid population growth drove up housing prices.",
    why: "過度依賴 Because... it caused... 顯得口語冗長；把動詞 grew 名詞化成 Rapid population growth，一句就能俐落表達因果。"
  },
  remember: '動詞形容詞轉名詞，打包事件當主詞；用 This + 名詞化承接上句，但別濫用成官僚腔。'
};

window.MINDMAP_DATA['C1-07'] = {
  title: '省略與替代（Ellipsis & Substitution：so / not / do so）',
  center: 'Ellipsis &\nSubstitution',
  core: '母語者極力避免重複說過的字詞，透過精準省略（Ellipsis）或用 so / one / do so 替代，讓句子簡潔流暢。',
  branches: [
    {
      title: 'do so / did so（替代整組動作）',
      color: '#D9534F',
      examples: [
        { en: "She asked me to review the draft, and I did so immediately.", zh: "她請我審閱草稿，我立刻照辦了。" },
        { en: "Anyone wishing to opt out may do so before Friday.", zh: "任何想退出的人可在週五前辦理。" }
      ],
      note: 'do so 正式且俐落，可替代前面提過的「動詞＋受詞」整組動作（注意時態跟著變 did so / doing so）。'
    },
    {
      title: 'so / not 替代整個 that 子句',
      color: '#2980B9',
      examples: [
        { en: "Will the deal close this week? — I certainly hope so.", zh: "這筆交易這週會成交嗎？——我當然希望如此。" },
        { en: "Is the server down again? — I'm afraid not.", zh: "伺服器又當機了嗎？——恐怕沒有（或：恐怕是的→ I'm afraid so）。" }
      ],
      note: 'hope / expect / suppose / guess / be afraid 後可用 not；但 think / believe 較常用 I don\'t think so。'
    },
    {
      title: 'if so / if not（條件子句替代）',
      color: '#27AE60',
      examples: [
        { en: "Have you received the invoice? If so, please confirm.", zh: "你收到發票了嗎？如果收到了，請確認。" },
        { en: "We hope to finish by noon. If not, we will resume tomorrow.", zh: "我們希望中午前完成。如果不行，明天再繼續。" }
      ],
      note: '商務書信與規則說明必備，直接取代冗長的 If you have received it / If we don\'t finish。'
    },
    {
      title: '不定詞只留 to（省略重複動詞）',
      color: '#8E44AD',
      examples: [
        { en: "I didn't attend the gala, though I had intended to.", zh: "我沒去參加晚宴，儘管我原本打算去的。" },
        { en: "You don't have to sign today if you don't want to.", zh: "如果你不想今天簽，可以不用簽。" }
      ],
      note: 'to 後面的原形動詞若前文已提過可直接省略，但若動詞是 be，通常要保留 to be（I\'m not as patient as I used to be）。'
    },
    {
      title: 'one / ones 與 that / those（名詞替代）',
      color: '#E67E22',
      examples: [
        { en: "This policy is stricter than the previous one.", zh: "這項政策比前一個更嚴格。" },
        { en: "The climate in Taipei is more humid than that of Los Angeles.", zh: "台北的氣候比洛杉磯更潮濕。" }
      ],
      note: '比較句中替代「不可數名詞或單數特定名詞」用 that，複數用 those（不是 it / them）。'
    },
    {
      title: '並列句省略重複主詞與動詞',
      color: '#16A085',
      examples: [
        { en: "Tom ordered the steak, and Sarah the salmon.", zh: "湯姆點了牛排，莎拉點了鮭魚。" },
        { en: "Some regions saw rapid growth; others, a steep decline.", zh: "部分地區出現快速成長；其他地區則急劇下滑。" }
      ],
      note: '平行結構中可省略重複動詞（有時用逗號標示省略位置），讓寫作極具節奏感。'
    }
  ],
  mistake: {
    wrong: "The population of Tokyo is larger than Taipei.",
    right: "The population of Tokyo is larger than that of Taipei.",
    why: "比較對象必須對等（人口對人口），不可拿「東京的人口」直接比「台北這座城市」，要用 that 替代 population。"
  },
  remember: '動作重覆用 do so，子句重覆用 so / not，比較名詞用 that / those，不定詞只留 to。'
};

window.MINDMAP_DATA['C1-08'] = {
  title: '前置語（Fronting）與焦點轉移技巧',
  center: 'Fronting\n前置語強調',
  core: '把原本在句尾的受詞、補語或介系詞片語移到句首，可以製造戲劇對比、緊密銜接上句，並精準控制讀者的注意力。',
  branches: [
    {
      title: '形容詞／補語前置（戲劇強調）',
      color: '#D9534F',
      examples: [
        { en: "Far more worrying is the sudden drop in user retention.", zh: "更令人擔憂的是用戶留存率的驟降。" },
        { en: "Gone are the days when one skill lasted a lifetime.", zh: "靠一技之長吃一輩子的時代已經過去了。" }
      ],
      note: '結構為「形容詞／分詞 + be 動詞 + 主詞」，常把較長的新資訊主詞留在句尾製造張力。'
    },
    {
      title: '地點／方向片語前置（場景描寫）',
      color: '#2980B9',
      examples: [
        { en: "At the heart of the dispute lies a disagreement over royalties.", zh: "這場爭議的核心在於權利金的分歧。" },
        { en: "Outside the courthouse stood dozens of reporters.", zh: "法院外頭站著數十名記者。" }
      ],
      note: '主詞是「名詞」時主詞與動詞倒裝；但主詞若是「代名詞」（如 he / they），則不倒裝：Away they ran。'
    },
    {
      title: '受詞前置（強烈對比）',
      color: '#27AE60',
      examples: [
        { en: "Some of these rules I can accept; others I simply cannot.", zh: "這些規定有些我能接受；其他的我完全無法。" },
        { en: "That kind of arrogance I will never tolerate.", zh: "那種傲慢我絕不容忍。" }
      ],
      note: '受詞移到句首時「不倒裝」，維持「受詞 + 主詞 + 動詞」，口語與辯論中非常有氣勢。'
    },
    {
      title: 'So / Such 放句首（極度強調）',
      color: '#8E44AD',
      examples: [
        { en: "So severe was the outage that trading had to be halted.", zh: "這場當機嚴重到交易被迫暫停。" },
        { en: "Such was her conviction that everyone backed the proposal.", zh: "她的信念如此堅定，所有人都支持這項提案。" }
      ],
      note: 'So + 形容詞／副詞 + 倒裝... that...；Such + be + 名詞 + that...，高階寫作必殺技。'
    },
    {
      title: '舊資訊在前，新資訊在後',
      color: '#E67E22',
      examples: [
        { en: "We tested three prototypes. Among these, the lightest proved most durable.", zh: "我們測試了三款原型。其中，最輕的那款反而最耐用。" },
        { en: "The city faces rising rents. Adding to this pressure is stagnant wage growth.", zh: "這座城市面臨租金上漲。雪上加霜的是薪資停滯。" }
      ],
      note: '把承接前句的舊資訊（Among these / Adding to this pressure）前置，段落閱讀起來會異常滑順。'
    },
    {
      title: '動詞前置（口語強調對比）',
      color: '#16A085',
      examples: [
        { en: "He promised he would deliver on time, and deliver he did.", zh: "他承諾會準時交件，而他也真的做到了。" },
        { en: "She said she'd fight back, and fight back she certainly has.", zh: "她說她會反擊，而她確實這麼做了。" }
      ],
      note: '把動詞原形搬到前面＋主詞＋助動詞，營造「說到做到」或強烈的戲劇轉折。'
    }
  ],
  mistake: {
    wrong: "Here comes he with the final report.",
    right: "Here he comes with the final report.",
    why: "地點或方向副詞前置時，若主詞是名詞可倒裝（Here comes the bus），但主詞是人稱代名詞（he / she / it / they）時絕對不可倒裝。"
  },
  remember: '想把舊資訊接前句、或把長主詞留句尾壓軸，就用前置語；主詞是代名詞時切記不倒裝。'
};

window.MINDMAP_DATA['C1-09'] = {
  title: '介系詞＋關係代名詞（in which / by whom / whereof）',
  center: 'Formal Relative\nClauses',
  core: '把介系詞移到關係代名詞（which / whom）前面，能避免口語句尾懸空介系詞，讓書面語、合約與論文更精準正式。',
  branches: [
    {
      title: 'in which / at which / on which',
      color: '#D9534F',
      examples: [
        { en: "The manner in which the survey was conducted drew criticism.", zh: "這份調查的執行方式引發了批評。" },
        { en: "That was the exact point at which negotiations broke down.", zh: "那就是談判破裂的確切時間點。" }
      ],
      note: 'in which 常取代 where（特別配抽象名詞如 way / manner / context / process）。'
    },
    {
      title: 'by whom / to whom / with whom',
      color: '#2980B9',
      examples: [
        { en: "The mentor to whom I owe my career retired last month.", zh: "我職涯最感激的那位導師上個月退休了。" },
        { en: "She is a colleague with whom it is a pleasure to collaborate.", zh: "她是一位合作起來非常愉快的同事。" }
      ],
      note: '介系詞後面指「人」時，一定要用受格 whom，絕對不能用 who 或 that。'
    },
    {
      title: '數量詞 + of whom / of which',
      color: '#27AE60',
      examples: [
        { en: "We interviewed 30 candidates, most of whom had overseas experience.", zh: "我們面試了三十位候選人，其中多數有海外經驗。" },
        { en: "The firm owns five patents, two of which expire next year.", zh: "這家公司擁有五項專利，其中兩項明年到期。" }
      ],
      note: '兩句之間只有逗號，後面必須用關係代名詞（whom / which），不可寫成 most of them（會變逗號拼接錯誤）。'
    },
    {
      title: '名詞 + of which（替代無生命所有格）',
      color: '#8E44AD',
      examples: [
        { en: "They launched a policy, the impact of which remains unclear.", zh: "他們推出一項政策，其影響目前仍不明朗。" },
        { en: "It is a rare alloy, the properties of which fascinate physicists.", zh: "這是一種罕見合金，其特性令物理學家著迷。" }
      ],
      note: 'the + 名詞 + of which 等同於 whose + 名詞，在學術與法律文件中更常見。'
    },
    {
      title: '介系詞 + which + 名詞（精準定語）',
      color: '#E67E22',
      examples: [
        { en: "The trial lasted six months, during which time costs doubled.", zh: "審判持續了六個月，在這段期間費用翻倍。" },
        { en: "He may resign, in which case the deputy will take over.", zh: "他可能會辭職，若是那樣，副手就會接任。" }
      ],
      note: '固定高頻句型：in which case（若是如此）、by which time（到那時候）、to which end（為此目的）。'
    },
    {
      title: 'whereby / wherein / whereof',
      color: '#16A085',
      examples: [
        { en: "We established a system whereby customers can track orders live.", zh: "我們建立了一套機制，讓顧客能即時追蹤訂單。" },
        { en: "The clause wherein liability is limited needs legal review.", zh: "那條限制責任的條款需要法務審閱。" }
      ],
      note: 'whereby（藉此、憑藉）在商業與科技寫作極常見；wherein / whereof 偏法律與古雅用法，看得懂即可。'
    }
  ],
  mistake: {
    wrong: "The company hired ten interns, half of them came from engineering.",
    right: "The company hired ten interns, half of whom came from engineering.",
    why: "逗號不能直接連接兩個完整句子；要把 them 改成關係代名詞 whom，或把逗號改成句號／分號。"
  },
  remember: '介系詞後指人用 whom、指物用 which，絕不配 that；逗號後接數量詞配 of whom / of which。'
};

window.MINDMAP_DATA['C1-10'] = {
  title: '進階分詞與獨立結構（With + O + V-ing / p.p.）',
  center: 'Absolute\nConstructions',
  core: '當副詞子句的主詞和主要子句不同，或是想描寫伴隨狀態與背景原因時，可用獨立分詞或 With 複合結構，讓句子緊湊優雅。',
  branches: [
    {
      title: 'With + 受詞 + V-ing（主動進行）',
      color: '#D9534F',
      examples: [
        { en: "With inflation rising rapidly, consumers are cutting back.", zh: "隨著通膨快速攀升，消費者正在縮減開支。" },
        { en: "She presented calmly, with everyone listening intently.", zh: "她冷靜地簡報，所有人都全神貫注地聆聽。" }
      ],
      note: '受詞與動作是「主動」關係時用 V-ing，可放句首表原因背景，或放句尾表伴隨畫面。'
    },
    {
      title: 'With + 受詞 + p.p.（被動完成）',
      color: '#2980B9',
      examples: [
        { en: "With the contract signed, both teams celebrated.", zh: "合約簽署完成後，雙方團隊一起慶祝。" },
        { en: "He sat quietly with his arms crossed.", zh: "他雙臂交叉，安靜地坐著。" }
      ],
      note: '受詞與動作是「被動」或「已完成狀態」時用過去分詞 p.p.。'
    },
    {
      title: 'With + 受詞 + 形容詞／介系詞／to V',
      color: '#27AE60',
      examples: [
        { en: "With three deadlines to meet, I can't take Friday off.", zh: "手上有三個截止日要趕，我週五沒辦法請假。" },
        { en: "Don't sleep with the window wide open.", zh: "別開著大窗戶睡覺。" }
      ],
      note: 'With + O + to V 表示「還有某事待完成」；形容詞或介系詞片語則表當下狀態。'
    },
    {
      title: '獨立分詞構句（不同主詞保留）',
      color: '#8E44AD',
      examples: [
        { en: "Weather permitting, the ceremony will be held outdoors.", zh: "如果天氣允許，典禮將在戶外舉行。" },
        { en: "The meeting having ended early, we grabbed lunch together.", zh: "會議提早結束後，我們一起去吃了午餐。" }
      ],
      note: '前後子句主詞不同時，不可省略分詞的主詞，直接保留「名詞 + V-ing / p.p.」即可。'
    },
    {
      title: '高頻固定獨立分詞片語',
      color: '#E67E22',
      examples: [
        { en: "All things considered, the rollout went remarkably well.", zh: "綜合所有因素來看，這次上線非常順利。" },
        { en: "Strictly speaking, tomatoes are fruits rather than vegetables.", zh: "嚴格來說，番茄是水果而不是蔬菜。" },
        { en: "Judging from the data, demand will peak in Q4.", zh: "從數據判斷，需求將在第四季達到高峰。" }
      ],
      note: '這些片語已成為固定慣用語，不受「前後主詞必須一致」的限制。'
    },
    {
      title: '完成式分詞（Having + p.p. / Having been + p.p.）',
      color: '#16A085',
      examples: [
        { en: "Having secured Series B funding, the startup expanded to Europe.", zh: "取得 B 輪融資後，這家新創進軍歐洲。" },
        { en: "Having been warned twice, he finally updated his security settings.", zh: "被警告兩次後，他終於更新了安全設定。" }
      ],
      note: '強調分詞動作發生在主要動詞「之前」，主動用 Having + p.p.，被動用 Having been + p.p.。'
    }
  ],
  mistake: {
    wrong: "With all the tickets selling out, we had to watch the game at home.",
    right: "With all the tickets sold out, we had to watch the game at home.",
    why: "票是被賣光的（被動完成狀態），應該用過去分詞 sold out，而不是主動進行的 selling out。"
  },
  remember: 'With + O 看關係：主動 V-ing、被動 p.p.、待辦 to V；前後主詞不同時，別忘保留分詞主詞。'
};

window.MINDMAP_DATA['C1-11'] = {
  title: "進階情態語氣（needn't have vs. didn't need to）",
  center: 'Modal\nNuances',
  core: '高階英文的情態動詞不只是「可以／必須」，更能精細區分「做了但白做」vs.「根本沒做」，以及委婉責備與合理推斷。',
  branches: [
    {
      title: "needn't have p.p. vs. didn't need to",
      color: '#D9534F',
      examples: [
        { en: "You needn't have brought a gift! (You brought one, though it wasn't necessary.)", zh: "你其實不必帶禮物的！（你帶了，但我覺得太客氣）" },
        { en: "I didn't need to print the slides, so I saved paper.", zh: "我不需要印簡報，所以省了紙。（沒印）" }
      ],
      note: "needn't have + p.p. 表示「已經做了，事後發現多此一舉」；didn't need to 通常表示「沒必要所以沒做」。"
    },
    {
      title: 'might have / could have 表委婉責備',
      color: '#2980B9',
      examples: [
        { en: "You might have told me the client cancelled!", zh: "客戶取消了，你起碼也該告訴我一聲吧！" },
        { en: "You could have at least checked the numbers first.", zh: "你至少可以先核對一下數字吧。" }
      ],
      note: '在重音落在 might / could 時，不是表推測，而是帶有不滿的「你當時明明可以…卻沒做」。'
    },
    {
      title: 'would have thought（反問驚訝）',
      color: '#27AE60',
      examples: [
        { en: "Who would have thought the tiny startup would go public?", zh: "誰想得到這家小新創竟然會上市？" },
        { en: "I would have thought you'd be thrilled about the transfer.", zh: "我還以為你會對這次調職感到很興奮呢。" }
      ],
      note: '用來表達現實與預期落差很大，語氣自然且帶點驚訝或委婉質疑。'
    },
    {
      title: 'should / ought to 表「照理說應該」',
      color: '#8E44AD',
      examples: [
        { en: "The parcel should have arrived by now.", zh: "包裹照理說現在應該已經到了。" },
        { en: "With this team, the migration ought to go smoothly.", zh: "有這個團隊，系統遷移理應會很順利。" }
      ],
      note: '除了給建議，should / ought to 也常用來表達基於常理與經驗的「高度預期」。'
    },
    {
      title: 'will / would 表習慣或固執',
      color: '#E67E22',
      examples: [
        { en: "The printer won't connect to the Wi-Fi again.", zh: "這台印表機又死活連不上 Wi-Fi 了。" },
        { en: "He will keep interrupting whenever someone else speaks.", zh: "每次別人講話，他老是愛插嘴。" }
      ],
      note: '無生命主詞 + won\'t 表「故障不聽使喚」；重讀 will 表「某人改不掉的討厭習慣」。'
    },
    {
      title: 'may / might well 與 may as well',
      color: '#16A085',
      examples: [
        { en: "The policy may well trigger a wave of resignations.", zh: "這項政策極有可能引發一波離職潮。" },
        { en: "Since the train is delayed an hour, we may as well grab coffee.", zh: "既然火車誤點一小時，我們不如去買杯咖啡吧。" }
      ],
      note: 'may well = 很有可能（機率提高）；may / might as well = 不如就…吧（反正也沒別的選擇）。'
    }
  ],
  mistake: {
    wrong: "It was a holiday, so I needn't have gone to the office and stayed home.",
    right: "It was a holiday, so I didn't need to go to the office and stayed home.",
    why: "既然待在家沒去辦公室，就不能用 needn't have gone（那代表你白跑了一趟辦公室），應改用 didn't need to go。"
  },
  remember: "做了但白做用 needn't have p.p.，沒必要沒做用 didn't need to；may well 很有可能，may as well 不如就。"
};

window.MINDMAP_DATA['C1-12'] = {
  title: '表因果的正式結構（stem from / give rise to / owing to）',
  center: 'Cause & Effect\nStructures',
  core: '高階寫作不該只靠 because 和 so；善用動詞、介系詞片語與分詞來精準表達因果方向與程度，論述更有說服力。',
  branches: [
    {
      title: '「因 → 果」動詞（導致／引發）',
      color: '#D9534F',
      examples: [
        { en: "Poor communication gave rise to costly misunderstandings.", zh: "溝通不良引發了代價高昂的誤會。" },
        { en: "The policy change triggered a surge in applications.", zh: "政策調整引發了申請件數激增。" },
        { en: "Chronic stress can bring about serious health issues.", zh: "長期壓力可能導致嚴重的健康問題。" }
      ],
      note: '其他高頻動詞：lead to / result in / prompt / spark / contribute to（促成部分原因）。'
    },
    {
      title: '「果 → 因」動詞（源於／歸因於）',
      color: '#2980B9',
      examples: [
        { en: "The delay stems from a shortage of semiconductor parts.", zh: "這起延誤源於半導體零件短缺。" },
        { en: "Most of the errors resulted from outdated documentation.", zh: "多數錯誤都源自過時的文件。" }
      ],
      note: '切記區分：result IN + 結果（導致）；result FROM + 原因（源自）。'
    },
    {
      title: 'attribute A to B（把結果歸因於）',
      color: '#27AE60',
      examples: [
        { en: "Analysts attribute the rebound to strong export demand.", zh: "分析師將這波反彈歸因於強勁的出口需求。" },
        { en: "The outage was attributed to a faulty firmware update.", zh: "這場當機被歸咎於有缺陷的韌體更新。" }
      ],
      note: '主動：attribute [果] to [因]；被動：[果] be attributed to [因]，報導與論文必備。'
    },
    {
      title: '正式介系詞片語（owing to / due to）',
      color: '#8E44AD',
      examples: [
        { en: "Owing to severe weather, the summit has been postponed.", zh: "由於天候惡劣，峰會已延期。" },
        { en: "The flight cancellation was due to a technical fault.", zh: "班機取消是因為技術故障。" }
      ],
      note: '傳統嚴格用法：due to 放在 be 動詞後修飾名詞；owing to / on account of 可修飾整句動作。'
    },
    {
      title: '連接副詞表結果（consequently / hence）',
      color: '#E67E22',
      examples: [
        { en: "Funding was slashed; consequently, two labs had to close.", zh: "經費遭到大砍；因此，兩座實驗室被迫關閉。" },
        { en: "The region lacks rainfall, hence the reliance on desalination.", zh: "該地區缺乏降雨，因此依賴海水淡化。" }
      ],
      note: 'consequently / therefore / thus 後接完整句（前面用句號或分號）；hence 常直接接名詞片語。'
    },
    {
      title: 'thereby + V-ing（從而造成…）',
      color: '#16A085',
      examples: [
        { en: "We automated the billing process, thereby cutting errors by 60%.", zh: "我們將帳務流程自動化，從而減少了六成錯誤。" },
        { en: "The treaty lowered tariffs, thereby boosting regional trade.", zh: "這項條約降低了關稅，進而促進區域貿易。" }
      ],
      note: '「完整子句, thereby + V-ing」是 C1/C2 寫作極受歡迎的精簡因果句型。'
    }
  ],
  mistake: {
    wrong: "The traffic jam resulted from a two-hour delay.",
    right: "The traffic jam resulted in a two-hour delay.",
    why: "塞車是「因」、延誤兩小時是「果」，因果方向要用 result in（導致），若用 result from 意思會顛倒成「塞車是由延誤造成的」。"
  },
  remember: '因到果用 result in / give rise to / thereby V-ing；果到因用 stem from / result from / attribute A to B。'
};

window.MINDMAP_DATA['C1-13'] = {
  title: '平行結構（Parallelism）與句子平衡感',
  center: 'Parallelism\n平行結構',
  core: '當句子並列兩個以上的詞彙、片語或子句時，維持相同的詞性與文法結構，能讓英文讀起來節奏明快、邏輯清晰。',
  branches: [
    {
      title: '對等連接詞（and / but / or）詞性一致',
      color: '#D9534F',
      examples: [
        { en: "The role requires strategic thinking, clear writing, and strong leadership.", zh: "這份職務需要策略思維、清晰寫作與強大領導力。" },
        { en: "We aim to reduce waste, lower costs, and improve safety.", zh: "我們的目標是減少浪費、降低成本並提升安全。" }
      ],
      note: '名詞配名詞、動名詞配動名詞、原形動詞配原形動詞，切忌最後一項突然切換詞性。'
    },
    {
      title: '成對連接詞（Correlative）左右對稱',
      color: '#2980B9',
      examples: [
        { en: "The proposal is both financially viable and environmentally sound.", zh: "這項提案在財務上可行，對環境也無害。" },
        { en: "Not only did the app crash, but it also corrupted user files.", zh: "這支 App 不只當機，還毀損了用戶檔案。" }
      ],
      note: 'both A and B / either A or B / neither A nor B / not only A but also B：A 與 B 必須結構完全對稱。'
    },
    {
      title: '比較句中的結構平行（than / as）',
      color: '#27AE60',
      examples: [
        { en: "Preventing a crisis is far cheaper than resolving one.", zh: "預防危機遠比解決危機便宜得多。" },
        { en: "She is as skilled at negotiating as she is at coding.", zh: "她在談判上跟寫程式一樣拿手。" }
      ],
      note: 'than 或 as 前後比較的項目，文法形式必須對齊（如 V-ing 對 V-ing，介系詞片語對介系詞片語）。'
    },
    {
      title: '條列與簡報（Bullet Points）平行',
      color: '#8E44AD',
      examples: [
        { en: "Key goals: • Streamline onboarding • Expand B2B sales • Cut churn by 15%", zh: "核心目標：簡化入職流程、拓展 B2B 銷售、降低 15% 流失率。" },
        { en: "CV bullets: Designed APIs, mentored juniors, and launched v2.0.", zh: "履歷條列：設計 API、指導菜鳥、推出 2.0 版。" }
      ],
      note: '履歷、簡報與報告的條列項，開頭全部統一用過去式動詞、原形動詞或名詞，專業度立刻提升。'
    },
    {
      title: '介系詞與冠詞的共享或重複原則',
      color: '#E67E22',
      examples: [
        { en: "We must invest in schools, in hospitals, and in public transit.", zh: "我們必須投資學校、醫院與大眾運輸。（重複 in 加強氣勢）" },
        { en: "She has worked in Taipei, Tokyo, and Seoul.", zh: "她在台北、東京與首爾工作過。（共享一個 in）" }
      ],
      note: '規則是「全部共享一個」或「每項都重複」；切忌前兩項加 in，最後一項漏掉，或只重複其中兩項。'
    },
    {
      title: '修辭排比（演講與結論金句）',
      color: '#16A085',
      examples: [
        { en: "We came to listen, we stayed to learn, and we left to act.", zh: "我們前來傾聽、留下學習，並帶著行動離開。" },
        { en: "Success is measured not by what we promise, but by what we deliver.", zh: "成功不是靠我們承諾了什麼來衡量，而是靠我們交付了什麼。" }
      ],
      note: '三段式平行（Rule of Three）與 not by... but by... 對照，是最有感染力的演講收尾手法。'
    }
  ],
  mistake: {
    wrong: "Her responsibilities include managing the budget, hiring staff, and to liaise with clients.",
    right: "Her responsibilities include managing the budget, hiring staff, and liaising with clients.",
    why: "前兩項都是動名詞（managing、hiring），第三項突然改成不定詞 to liaise 會破壞平行結構，應統一改成 liaising。"
  },
  remember: '並列、成對、比較與條列，詞性結構要整齊對齊；要嘛全共享介系詞，要嘛每項都重複。'
};


window.MINDMAP_DATA['C1-14'] = {
  title: '懸垂修飾語（Dangling Modifiers）避坑指南',
  center: 'Dangling\nModifiers',
  core: '當句首的分詞片語或修飾語沒有明確對應到主要子句的主詞，句子就會產生荒謬的語意錯置；主詞對齊是避坑關鍵。',
  branches: [
    {
      title: '什麼是懸垂分詞（V-ing）？',
      color: '#D9534F',
      examples: [
        { en: "Wrong: Walking down the street, the skyline looked stunning.", zh: "錯：走在街上時，天際線看起來很美。（天際線不會走路！）" },
        { en: "Right: Walking down the street, I admired the stunning skyline.", zh: "對：走在街上時，我欣賞著迷人的天際線。" }
      ],
      note: '句首 V-ing 片語的「邏輯執行者」必須就是逗號後主要子句的主詞。'
    },
    {
      title: '過去分詞（p.p.）的被動對象錯置',
      color: '#2980B9',
      examples: [
        { en: "Wrong: Exhausted after the flight, the hotel bed felt heavenly.", zh: "錯：搭完飛機筋疲力盡，飯店的床覺得像天堂。（床不會累！）" },
        { en: "Right: Exhausted after the flight, she collapsed onto the hotel bed.", zh: "對：搭完飛機筋疲力盡，她倒在飯店床上。" }
      ],
      note: '看到逗號後的名詞，問自己：「是它感到 Exhausted 嗎？」如果不是，馬上換主詞。'
    },
    {
      title: '不定詞（To + V）與介系詞片語懸垂',
      color: '#27AE60',
      examples: [
        { en: "Wrong: To improve accuracy, the sensor must be calibrated daily.", zh: "錯（嚴格書面）：為了提升準確度，感測器必須每天校正。" },
        { en: "Right: To improve accuracy, engineers must calibrate the sensor daily.", zh: "對：為了提升準確度，工程師必須每天校正感測器。" }
      ],
      note: 'After reviewing the resume, the interview was scheduled（錯）→ After reviewing..., HR scheduled the interview（對）。'
    },
    {
      title: '修復方法一：把真正主詞放進主要子句',
      color: '#8E44AD',
      examples: [
        { en: "Wrong: Having finished the audit, several errors were discovered.", zh: "錯：完成稽核後，幾個錯誤被發現了。" },
        { en: "Right: Having finished the audit, the team discovered several errors.", zh: "對：完成稽核後，團隊發現了幾個錯誤。" }
      ],
      note: '這是最俐落的改法：把主要子句從被動改回主動，讓動作執行者直接當主詞。'
    },
    {
      title: '修復方法二：把句首片語還原成完整子句',
      color: '#E67E22',
      examples: [
        { en: "Wrong: At the age of six, my father taught me to play chess.", zh: "錯：六歲的時候，我爸爸教我下西洋棋。（變成爸爸六歲！）" },
        { en: "Right: When I was six, my father taught me to play chess.", zh: "對：我六歲的時候，爸爸教我下西洋棋。" }
      ],
      note: '當主要子句的主詞不適合更動時，直接把句首片語補上主詞與動詞，變成副詞子句。'
    },
    {
      title: '合法例外：固定慣用修飾語',
      color: '#16A085',
      examples: [
        { en: "Generally speaking, urban transit is more efficient than driving.", zh: "一般來說，都市大眾運輸比開車更有效率。" },
        { en: "Considering the budget, the outcome is impressive.", zh: "考量到預算，這成果令人印象深刻。" }
      ],
      note: 'Generally speaking / Frankly speaking / Judging by / Considering / Assuming 等已視為固定介系詞或評註片語，不算懸垂。'
    }
  ],
  mistake: {
    wrong: "Having read the contract carefully, several loopholes caught my eye.",
    right: "Having read the contract carefully, I spotted several loopholes.",
    why: "「仔細讀合約」的人是我（I），不是「幾個漏洞」（several loopholes），逗號後的主詞必須對齊動作執行者。"
  },
  remember: '句首分詞或片語，逗號之後緊接「誰在做」；找不到人對齊，就改主動或還原成完整子句。'
};

window.MINDMAP_DATA['C1-15'] = {
  title: '複雜句與長難句拆解策略',
  center: 'Complex Sentence\nArchitecture',
  core: '讀懂與寫出高階長難句的祕訣，在於「先抓主幹（主詞＋主要動詞）」，再逐層剝開插入語、關係子句與分詞修飾。',
  branches: [
    {
      title: '第一步：鎖定主詞與真正的主要動詞',
      color: '#D9534F',
      examples: [
        { en: "The proposal [submitted by the regional office last spring] has finally been approved.", zh: "（由區域辦公室去年春天提交的）那項提案終於獲准了。" },
        { en: "What the survey [covering twelve industries] reveals is a growing skills gap.", zh: "（涵蓋十二個產業的）這份調查所揭示的，是日益擴大的技能落差。" }
      ],
      note: '看到長句先括號隔離介系詞片語、分詞與關係子句，剩下的核心就是真正的 S + V。'
    },
    {
      title: '辨識插入語（雙逗號／雙破折號）',
      color: '#2980B9',
      examples: [
        { en: "The policy, though well-intentioned at the outset, alienated small vendors.", zh: "這項政策（儘管一開始出於善意）疏遠了小型攤商。" },
        { en: "Her findings — widely disputed when first published — are now textbook material.", zh: "她的研究發現（剛發表時備受爭議）如今已是教科書內容。" }
      ],
      note: '遇到成對逗號、破折號或括號，先跳過去讀前後主幹，理解大意後再回來補讀細節。'
    },
    {
      title: '區分「過去式動詞」與「過去分詞 p.p.」',
      color: '#27AE60',
      examples: [
        { en: "The data collected over five years confirmed the hypothesis.", zh: "五年來「被蒐集的」資料證實了這項假說。" },
        { en: "Policies designed to curb inflation often slow growth.", zh: "「旨在」抑制通膨的政策往往會減緩成長。" }
      ],
      note: '如果後面還有另一個明顯的動詞（confirmed / slow），前面那個 -ed 多半是被動過去分詞修飾語。'
    },
    {
      title: '多層從屬子句的邏輯路標',
      color: '#8E44AD',
      examples: [
        { en: "While early adopters embraced the tool, mainstream users hesitated until pricing dropped.", zh: "雖然早期採用者擁抱這工具，但主流用戶一直觀望，直到價格下降。" },
        { en: "Given that energy costs remain volatile, firms that hedge early gain an edge.", zh: "鑑於能源成本仍波動劇烈，提早避險的企業能取得優勢。" }
      ],
      note: '圈出連接詞路標：While（讓步）、Given that（前提）、until（時間），瞬間看清句子層次。'
    },
    {
      title: '避免「名詞頭重腳輕」（End-weight 原則）',
      color: '#E67E22',
      examples: [
        { en: "Heavy: That the committee ignored the warning signs shocked investors.", zh: "頭重腳輕：委員會忽視警訊這件事震驚了投資人。" },
        { en: "Smooth: It shocked investors that the committee ignored the warning signs.", zh: "流暢自然：令投資人震驚的是，委員會竟然忽視了警訊。" }
      ],
      note: '英文偏好「輕主詞、重句尾」：主詞子句太長時，善用虛主詞 It 把長子句移到句尾。'
    },
    {
      title: '長短句交錯（寫作節奏感）',
      color: '#16A085',
      examples: [
        { en: "Although the prototype passed every lab test under ideal conditions, field trials told a different story. It overheated in minutes.", zh: "儘管原型在理想實驗室條件下通過所有測試，實地試驗卻是另一回事。它幾分鐘就過熱了。" },
        { en: "Complex clauses carry nuance; short sentences deliver impact.", zh: "複雜子句承載細膩邏輯；短句則帶來震撼力。" }
      ],
      note: 'C1 寫作不是每句都要寫 40 字；長句分析背景後，接一句 5 字短句總結，張力最強。'
    }
  ],
  mistake: {
    wrong: "The report which written by the consultants who hired last year was rejected.",
    right: "The report written by the consultants hired last year was rejected.",
    why: "簡化被動關係子句時，必須「同時省略 which/who 和 be 動詞」，不能只留 which 卻漏掉 was/were。"
  },
  remember: '讀長句先去插入語、抓主幹 S+V；寫長句遵守輕頭重尾，並用短句收尾製造節奏。'
};

window.MINDMAP_DATA['C1-17'] = {
  title: '搭配詞：副詞＋形容詞（deeply concerned / bitterly cold）',
  center: 'Adverb + Adj\nCollocations',
  core: '母語者不會什麼形容詞都只配 very；用精準的強化副詞搭配特定形容詞，能瞬間讓語氣更道地、畫面更鮮明。',
  branches: [
    {
      title: 'deeply（深切的情感與嚴肅態度）',
      color: '#D9534F',
      examples: [
        { en: "We are deeply concerned about the privacy implications.", zh: "我們對隱私方面的影響深感憂慮。" },
        { en: "She was deeply offended by the dismissive remark.", zh: "她對那句輕蔑的評論深感冒犯。" }
      ],
      note: '固定搭配：deeply concerned / moved / regretful / divided / rooted / flawed。'
    },
    {
      title: 'bitterly（嚴寒、失望與敵意）',
      color: '#2980B9',
      examples: [
        { en: "Fans were bitterly disappointed by the cancellation.", zh: "粉絲對活動取消感到極度失望。" },
        { en: "It was bitterly cold waiting outside the stadium.", zh: "在體育場外等候時寒風刺骨。" }
      ],
      note: '固定搭配：bitterly cold / disappointed / opposed / resentful / contested（激烈競爭）。'
    },
    {
      title: 'highly（程度極高：評價、機率、專業）',
      color: '#27AE60',
      examples: [
        { en: "A sudden rate hike is highly unlikely this quarter.", zh: "本季突然升息的可能性微乎其微。" },
        { en: "This is a highly competitive and lucrative market.", zh: "這是一個競爭極度激烈且獲利豐厚的市場。" }
      ],
      note: '固定搭配：highly likely / unlikely / effective / skilled / controversial / recommended。'
    },
    {
      title: 'utterly / completely（徹底的極端形容詞）',
      color: '#8E44AD',
      examples: [
        { en: "The instructions were utterly incomprehensible.", zh: "這份說明書簡直完全看不懂。" },
        { en: "That claim is utterly ridiculous and baseless.", zh: "那種說法荒謬透頂且毫無根據。" }
      ],
      note: '極端形容詞（exhausted / impossible / ridiculous）不可配 very，要配 utterly / completely / absolutely。'
    },
    {
      title: 'readily / widely / fiercely',
      color: '#E67E22',
      examples: [
        { en: "Clean drinking water is not readily available everywhere.", zh: "乾淨的飲用水並非隨處可得。" },
        { en: "The proposal was fiercely debated in parliament.", zh: "這項提案在國會引發激烈辯論。" },
        { en: "This method is widely accepted across the industry.", zh: "這種方法在業界廣受認可。" }
      ],
      note: 'readily available（輕易取得）、widely recognized（廣獲公認）、fiercely independent（極度獨立）。'
    },
    {
      title: 'blissfully / painfully / acutely',
      color: '#16A085',
      examples: [
        { en: "He was blissfully unaware of the looming deadline.", zh: "他對迫在眉睫的截止日渾然不覺（還很樂天）。" },
        { en: "We are acutely aware of the budget constraints.", zh: "我們非常清楚預算上的限制。" },
        { en: "The rollout was painfully slow in rural areas.", zh: "偏鄉地區的推動速度慢得令人煎熬。" }
      ],
      note: 'blissfully unaware / ignorant、acutely aware / sensitive、painfully slow / obvious 都是 C1 必背組合。'
    }
  ],
  mistake: {
    wrong: "I was very devastated when the project was cancelled.",
    right: "I was utterly devastated when the project was cancelled.",
    why: "devastated（崩潰的）本身已是極端形容詞，英文不與 very 搭配，要改用 utterly / completely / absolutely。"
  },
  remember: '普通形容詞換精準副詞（deeply concerned / bitterly cold），極端形容詞絕不配 very，改配 utterly / absolutely。'
};

window.MINDMAP_DATA['C1-18'] = {
  title: '用精準動詞取代 get 和 make',
  center: 'Upgrading\nget & make',
  core: '口語常萬用 get 和 make，但在正式簡報、Email 與論文中，換成具體精準的動詞能立刻展現 C1 的專業度與語彙深度。',
  branches: [
    {
      title: '取代 get（獲得／取得）',
      color: '#D9534F',
      examples: [
        { en: "get information / permission → obtain / acquire", zh: "We obtained regulatory approval in May." },
        { en: "get funding / a contract → secure", zh: "The startup secured $10M in seed funding." }
      ],
      note: 'obtain（正式取得文件／許可）、acquire（習得技能／收購）、secure（費力爭取到資金／名額）。'
    },
    {
      title: '取代 get（理解／收到／到達）',
      color: '#2980B9',
      examples: [
        { en: "get the concept → grasp / comprehend", zh: "It took time to grasp the full scope of the issue." },
        { en: "get an email / feedback → receive", zh: "We have received your updated proposal." }
      ],
      note: 'get better → improve / recover；get worse → deteriorate / worsen；get there → arrive at / reach。'
    },
    {
      title: '取代 make（創造／產生／引起）',
      color: '#27AE60',
      examples: [
        { en: "make revenue / leads / energy → generate", zh: "The campaign generated record web traffic." },
        { en: "make a problem / delay → cause / trigger", zh: "The software glitch triggered widespread delays." }
      ],
      note: 'make a system / rule → establish / formulate；make a prototype → develop / construct。'
    },
    {
      title: '取代 make（促使／強迫／使變得）',
      color: '#8E44AD',
      examples: [
        { en: "make sb do sth → compel / prompt / enable", zh: "Rising costs prompted firms to automate." },
        { en: "make sure → ensure", zh: "Please ensure all attachments are encrypted." }
      ],
      note: 'make easier → facilitate；make stronger → strengthen / reinforce；make clearer → clarify。'
    },
    {
      title: '把「make + 名詞」直接濃縮成單一動詞',
      color: '#E67E22',
      examples: [
        { en: "make a decision → decide / determine", zh: "The committee will determine the winner on Friday." },
        { en: "make a comparison / complaint → compare / complain", zh: "Several residents complained about noise levels." }
      ],
      note: 'make an improvement → improve；make an adjustment → adjust，字數變少但力道更強。'
    },
    {
      title: '何時反而該保留 get / make？',
      color: '#16A085',
      examples: [
        { en: "Let's get straight to the point.", zh: "我們直接切入重點吧。（自然慣用語）" },
        { en: "That doesn't make sense to me.", zh: "這對我來說說不通。（固定搭配）" }
      ],
      note: '升級用字是為了精準，不是為了炫耀難字；日常對話與固定慣用語（make sense / get along）保留最自然。'
    }
  ],
  mistake: {
    wrong: "This new feature will make the checkout process faster and help us get more trust.",
    right: "This new feature will streamline the checkout process and help us earn greater trust.",
    why: "在商業提案中，make faster 改成 streamline / accelerate，get trust 改成 earn / build trust，說服力高出一個檔次。"
  },
  remember: '拿到資金用 secure、確保用 ensure、引起用 trigger、讓流程更順用 facilitate / streamline。'
};

window.MINDMAP_DATA['C1-19'] = {
  title: '用精準形容詞取代 good、bad、very、big',
  center: 'Upgrading Basic\nAdjectives',
  core: 'good、bad、big、very 是最偷懶的萬用字；依語境替換成精確形容詞，能讓評論、報告與簡報瞬間生動有力。',
  branches: [
    {
      title: '取代 good（表現／方案／影響）',
      color: '#D9534F',
      examples: [
        { en: "good performance → outstanding / exemplary", zh: "She delivered an outstanding presentation." },
        { en: "good solution / effect → viable / beneficial", zh: "Solar power is a viable alternative for the region." }
      ],
      note: '人品好：reputable / conscientious；設計好：intuitive / robust；回報好：lucrative / rewarding。'
    },
    {
      title: '取代 bad（嚴重／有害／劣質）',
      color: '#2980B9',
      examples: [
        { en: "bad effect → detrimental / adverse", zh: "Prolonged sleep deprivation has detrimental effects." },
        { en: "bad decision / design → flawed / ill-advised", zh: "Cutting safety checks was a deeply flawed decision." }
      ],
      note: '情況糟：dire / dismal；品質差：substandard / shoddy；名聲差：notorious。'
    },
    {
      title: '取代 big / large（規模／程度／影響）',
      color: '#27AE60',
      examples: [
        { en: "big impact / change → substantial / profound", zh: "AI has had a profound impact on creative workflows." },
        { en: "big challenge / cost → formidable / hefty", zh: "Expanding into a regulated market is a formidable challenge." }
      ],
      note: '數量大：considerable / vast；空間大：spacious / expansive；差距大：marked / stark。'
    },
    {
      title: '取代 small / little（微幅／有限）',
      color: '#8E44AD',
      examples: [
        { en: "small difference / risk → negligible / marginal", zh: "The price difference between the two plans is negligible." },
        { en: "small improvement → modest / incremental", zh: "We expect modest growth in the first half." }
      ],
      note: 'marginal（邊際微小的）、minimal（最低限度的）、trivial（微不足道的、瑣碎的）。'
    },
    {
      title: '取代 important（關鍵／不可或缺）',
      color: '#E67E22',
      examples: [
        { en: "important role → pivotal / crucial", zh: "Community clinics play a pivotal role in rural care." },
        { en: "important priority → paramount / indispensable", zh: "Data security is of paramount importance." }
      ],
      note: 'vital / critical / essential 皆可輪替，避免整篇文章重複五次 very important。'
    },
    {
      title: '用單一強字消滅「very + 形容詞」',
      color: '#16A085',
      examples: [
        { en: "very clear → transparent / unmistakable", zh: "The link between smoking and lung disease is unmistakable." },
        { en: "very fast → rapid / swift · very careful → meticulous", zh: "Her meticulous editing caught every typo." }
      ],
      note: 'very complicated → intricate；very common → ubiquitous / prevalent；very rare → scarce。'
    }
  ],
  mistake: {
    wrong: "Remote work has a very big good impact on employee morale.",
    right: "Remote work has a substantial positive impact on employee morale.",
    why: "英文不把 big 和 good 直接連用修飾 impact；改用 substantial / profound 搭配 positive / beneficial 才自然專業。"
  },
  remember: '好壞大小看語境：影響深遠 profound、有害 detrimental、微不足道 negligible、至關重要 paramount。'
};

window.MINDMAP_DATA['C1-20'] = {
  title: '正式語氣 vs. 非正式語氣詞彙對照',
  center: 'Formal vs.\nInformal Register',
  core: '高階英文的關鍵不是永遠講最難的字，而是懂得「看場合換衣服」（Register），並在同篇文章中維持一致語域。',
  branches: [
    {
      title: '單字來源：拉丁／法文字 vs. 日耳曼片語動詞',
      color: '#D9534F',
      examples: [
        { en: "find out → ascertain / discover · put off → postpone / defer", zh: "查明／延期" },
        { en: "look into → investigate · come up with → devise / formulate", zh: "調查／想出方案" }
      ],
      note: '口語愛說片語動詞（phrasal verbs）；正式報告、法律與論文偏好單一拉丁字源動詞。'
    },
    {
      title: '轉折與連接詞對照',
      color: '#2980B9',
      examples: [
        { en: "but → however / nevertheless · so → therefore / consequently", zh: "但是／因此" },
        { en: "also / plus → furthermore / moreover · anyway → regardless", zh: "此外／無論如何" }
      ],
      note: '正式寫作盡量避免用 And、But、So 或 Plus 開頭，改用精確的連接副詞。'
    },
    {
      title: '數量與程度副詞對照',
      color: '#27AE60',
      examples: [
        { en: "a lot of / lots of → numerous / a considerable number of", zh: "許多（可數）／大量（不可數用 a substantial amount of）" },
        { en: "a bit / pretty → somewhat / rather · totally → entirely", zh: "有點／相當／完全" }
      ],
      note: '論文與正式簡報切忌出現 lots of、tons of、kind of、sort of、really 等口語字。'
    },
    {
      title: '縮寫、代名詞與語態差異',
      color: '#8E44AD',
      examples: [
        { en: "Informal: You can't ignore the risks.", zh: "非正式：你不能忽視風險。（用縮寫 + 泛指 you）" },
        { en: "Formal: The risks cannot be overlooked.", zh: "正式：這些風險不容忽視。（不縮寫 + 被動客觀）" }
      ],
      note: '正式學術寫作避免縮寫（can\'t → cannot）與泛指第二人稱 you，改用名詞化或被動結構。'
    },
    {
      title: '商務 Email 常見「半正式 → 正式」升級',
      color: '#E67E22',
      examples: [
        { en: "Sorry for the wait → Thank you for your patience.", zh: "久等抱歉 → 感謝您的耐心等候。" },
        { en: "Let me know ASAP → Please advise at your earliest convenience.", zh: "盡快告訴我 → 煩請於方便時儘速告知。" }
      ],
      note: '對外部客戶、高層或陌生合作方使用正式語氣；內部熟識團隊則維持親切俐落的半正式語氣即可。'
    },
    {
      title: '大忌：同一句混搭兩種極端語域',
      color: '#16A085',
      examples: [
        { en: "Awkward: Furthermore, the whole campaign totally bombed.", zh: "怪異：Furthermore 極正式，totally bombed 極口語。" },
        { en: "Consistent: Furthermore, the campaign failed to meet its targets.", zh: "一致：全句維持專業正式語氣。" }
      ],
      note: '語域混搭（Register clash）比用字簡單更扣分，完稿前務必檢查全篇語氣是否統一。'
    }
  ],
  mistake: {
    wrong: "Moreover, lots of companies wanna cut costs by laying off staff.",
    right: "Moreover, numerous companies seek to reduce costs through workforce reductions.",
    why: "Moreover 是正式書面轉折詞，後面卻接極口語的 lots of 與 wanna，造成嚴重語域衝突。"
  },
  remember: '口語片語配縮寫，書面拉丁不縮寫；選對場合更要前後一致，切忌一句裡半文言半白話。'
};

window.MINDMAP_DATA['C1-21'] = {
  title: '學術研究與論文核心詞彙（methodology、empirical）',
  center: 'Academic\nResearch Lexis',
  core: '閱讀期刊論文、撰寫研究計畫或做專業簡報時，掌握研究設計、證據分析與限制討論的標準術語，能大幅提升精準度。',
  branches: [
    {
      title: '研究設計與方法（Methodology）',
      color: '#D9534F',
      examples: [
        { en: "The study adopts a mixed-methods methodology.", zh: "本研究採用混合研究方法論。" },
        { en: "Longitudinal data were collected across five cohorts.", zh: "研究團隊跨五個世代蒐集了縱貫資料。" }
      ],
      note: 'qualitative（質性）、quantitative（量化）、sample size（樣本數）、control group（對照組）。'
    },
    {
      title: '假說與理論架構（Framework）',
      color: '#2980B9',
      examples: [
        { en: "Our hypothesis posits that early feedback boosts retention.", zh: "我們的假說假定早期回饋能提升留存率。" },
        { en: "The findings challenge the prevailing paradigm in economics.", zh: "這項發現挑戰了經濟學界的主流典範。" }
      ],
      note: 'theoretical framework（理論架構）、premise（前提）、assumption（假設）。'
    },
    {
      title: '實證證據與數據分析（Empirical）',
      color: '#27AE60',
      examples: [
        { en: "There is robust empirical evidence supporting this claim.", zh: "有強而有力的實證證據支持此論點。" },
        { en: "A strong correlation does not necessarily imply causation.", zh: "高度相關並不必然代表因果關係。" }
      ],
      note: 'empirical（實證的、基於觀察實驗的）、statistically significant（具統計顯著性）、variable（變項）。'
    },
    {
      title: '結果呈現與驗證動詞',
      color: '#8E44AD',
      examples: [
        { en: "Subsequent trials corroborated the initial findings.", zh: "後續試驗印證了最初的發現。" },
        { en: "New evidence refutes the long-held theory.", zh: "新證據反駁了長期以來的理論。" }
      ],
      note: 'corroborate / substantiate（佐證）、validate（驗證）、contradict / refute（反駁）。'
    },
    {
      title: '研究限制與偏差（Limitations & Bias）',
      color: '#E67E22',
      examples: [
        { en: "Self-reported surveys are prone to response bias.", zh: "自陳式問卷容易受到作答偏差影響。" },
        { en: "One caveat is that the sample only covered urban schools.", zh: "一項但書是樣本僅涵蓋都會區學校。" }
      ],
      note: 'caveat（警示但書）、confounding factor（干擾因素）、generalizability（推論性／普遍性）。'
    },
    {
      title: '影響與後續研究（Implications）',
      color: '#16A085',
      examples: [
        { en: "These results have far-reaching policy implications.", zh: "這些結果具有深遠的政策意涵。" },
        { en: "Further investigation is warranted to assess long-term effects.", zh: "有必要進行進一步研究以評估長期影響。" }
      ],
      note: 'be warranted（有充分理由值得去做）、pave the way for（為…鋪路）、bridge the gap（填補研究缺口）。'
    }
  ],
  mistake: {
    wrong: "This paper proves that coffee definitely causes higher productivity.",
    right: "This paper indicates a positive correlation between coffee intake and productivity.",
    why: "學術寫作極少武斷使用 prove 或 definitely；應依證據類型精準使用 indicates / suggests / demonstrates 與 correlation。"
  },
  remember: '相關不等於因果（correlation ≠ causation）；驗證用 corroborate，但書用 caveat，有必要進一步研究用 warranted。'
};

window.MINDMAP_DATA['C1-22'] = {
  title: '法律、政策與治理核心詞彙',
  center: 'Law, Policy &\nGovernance',
  core: '讀懂國際新聞（如《經濟學人》）、企業合規文件與政策辯論，必須熟悉立法、監管、責任歸屬與司法程序詞彙。',
  branches: [
    {
      title: '立法與法規（Legislation）',
      color: '#D9534F',
      examples: [
        { en: "Parliament enacted stricter data-protection legislation.", zh: "國會頒布了更嚴格的資料保護法規。" },
        { en: "The new regulation comes into force on January 1.", zh: "新法規將於一月一日正式生效。" }
      ],
      note: 'enact / pass a bill（立法通過）、repeal（廢除法律）、amend（修訂條文）、statute（成文法）。'
    },
    {
      title: '合規與執法（Compliance & Enforcement）',
      color: '#2980B9',
      examples: [
        { en: "Non-compliance may result in hefty financial penalties.", zh: "不合規可能導致高額罰款。" },
        { en: "Regulators have tightened oversight of crypto exchanges.", zh: "監管機構已加強對加密貨幣交易所的監管。" }
      ],
      note: 'comply with（遵守）、regulatory oversight（監管監督）、enforce（嚴格執行）、sanction（制裁）。'
    },
    {
      title: '合約條款與法律責任（Liability）',
      color: '#27AE60',
      examples: [
        { en: "The vendor is liable for any breach of confidentiality.", zh: "供應商須對任何違反保密義務的行為負法律責任。" },
        { en: "The agreement is legally binding once signed by both parties.", zh: "協議一經雙方簽署即具法律約束力。" }
      ],
      note: 'breach of contract（違約）、waive（放棄權利）、indemnify（賠償免責）、clause（條款）。'
    },
    {
      title: '司法與爭議解決（Litigation）',
      color: '#8E44AD',
      examples: [
        { en: "Both firms opted for arbitration to avoid lengthy litigation.", zh: "兩家公司選擇仲裁，以避免曠日廢時的訴訟。" },
        { en: "The supreme court overturned the lower court's verdict.", zh: "最高法院推翻了下級法院的判決。" }
      ],
      note: 'plaintiff（原告）、defendant（被告）、appeal（上訴）、precedent（判例）、settlement（和解）。'
    },
    {
      title: '公共治理與問責（Governance）',
      color: '#E67E22',
      examples: [
        { en: "Greater transparency is essential to restore public accountability.", zh: "提高透明度對於恢復公共問責至關重要。" },
        { en: "The subsidy scheme drew bipartisan support.", zh: "這項補助方案獲得跨黨派支持。" }
      ],
      note: 'governance（治理）、bureaucracy（官僚體制）、mandate（授權／強制令）、jurisdiction（管轄權）。'
    },
    {
      title: '政策工具與改革（Policy Instruments）',
      color: '#16A085',
      examples: [
        { en: "The government introduced tax incentives to spur green investment.", zh: "政府推出稅務誘因以刺激綠色投資。" },
        { en: "Critics argue the loophole undermines the entire tax code.", zh: "批評者認為這個漏洞削弱了整套稅法。" }
      ],
      note: 'incentive（誘因）、deterrent（嚇阻措施）、subsidy（補貼）、loophole（法規漏洞）。'
    }
  ],
  mistake: {
    wrong: "The company has to obey to the local environmental laws.",
    right: "The company has to comply with the local environmental laws.",
    why: "obey 是及物動詞不加 to，且在商業與法規語境中，「遵守法規／合規」最道地的固定搭配是 comply with 或 adhere to。"
  },
  remember: '立法 enact、廢法 repeal、合規 comply with、有法律約束力 legally binding、訴訟 litigation、仲裁 arbitration。'
};

window.MINDMAP_DATA['C1-23'] = {
  title: '經濟、金融與市場分析詞彙',
  center: 'Economics &\nMarkets',
  core: '讀懂財報電話會議、市場週報與宏觀經濟評論，需要精準掌握景氣循環、貨幣政策、資本結構與風險控管字彙。',
  branches: [
    {
      title: '總體經濟指標（Macroeconomics）',
      color: '#D9534F',
      examples: [
        { en: "Persistent inflation has eroded household purchasing power.", zh: "持續的通膨侵蝕了家庭的購買力。" },
        { en: "Economists warned of stagflation if growth stalls further.", zh: "經濟學家警告，若成長進一步停滯，恐陷入停滯性通膨。" }
      ],
      note: 'recession（衰退）、stagnation（停滯）、fiscal deficit（財政赤字）、monetary policy（貨幣政策）。'
    },
    {
      title: '市場波動與情緒（Market Volatility）',
      color: '#2980B9',
      examples: [
        { en: "Tech stocks rallied after upbeat quarterly earnings.", zh: "科技股在亮眼的季報公布後強勢反彈。" },
        { en: "Geopolitical tensions triggered heightened market volatility.", zh: "地緣政治緊張引發市場波動加劇。" }
      ],
      note: 'bullish（看漲／樂觀）、bearish（看跌／悲觀）、sell-off（拋售潮）、plunge / slump（重挫）。'
    },
    {
      title: '企業財務與獲利能力',
      color: '#27AE60',
      examples: [
        { en: "Rising component costs squeezed operating margins.", zh: "零組件成本上漲壓縮了營業利潤率。" },
        { en: "The firm maintains strong liquidity to weather downturns.", zh: "該公司維持充裕的流動性以度過景氣低谷。" }
      ],
      note: 'profit margin（利潤率）、cash flow（現金流）、solvency（償債能力）、overhead（經常性營運費用）。'
    },
    {
      title: '投資、估值與併購（M&A）',
      color: '#8E44AD',
      examples: [
        { en: "Investors diversified their portfolios to hedge against currency risk.", zh: "投資人分散投資組合以對沖匯率風險。" },
        { en: "The acquisition was valued at $2.4 billion.", zh: "這起收購案估值達 24 億美元。" }
      ],
      note: 'yield（殖利率／報酬）、equity（股權）、leverage（財務槓桿）、synergy（綜效）。'
    },
    {
      title: '供需與定價策略',
      color: '#E67E22',
      examples: [
        { en: "Supply-chain bottlenecks created an acute chip shortage.", zh: "供應鏈瓶頸造成嚴重的晶片短缺。" },
        { en: "Market saturation forced brands to compete on service.", zh: "市場飽和迫使品牌轉而比拚服務。" }
      ],
      note: 'bottleneck（瓶頸）、glut / surplus（供給過剩）、economies of scale（規模經濟）、pricing power（定價權）。'
    },
    {
      title: '景氣預測與轉折動詞',
      color: '#16A085',
      examples: [
        { en: "Consumer spending is projected to rebound in the second half.", zh: "消費支出預計將在下半年反彈。" },
        { en: "Central banks aim to curb inflation without tipping into recession.", zh: "央行目標是在不陷入衰退的前提下抑制通膨。" }
      ],
      note: 'curb / tame（抑制）、spur / stimulate（刺激）、rebound（反彈）、plateau（進入高原停滯期）。'
    }
  ],
  mistake: {
    wrong: "Our company's revenue increased dramatically, so our margin is very big.",
    right: "Our company's revenue surged, and our profit margins remain healthy / wide.",
    why: "形容利潤率（margin）英文不用 big，常用 healthy / wide / slim / tight，被壓縮則用 squeezed margins。"
  },
  remember: '通膨侵蝕購買力 erode、利潤率受壓縮 squeeze margins、避險 hedge against、反彈 rally / rebound。'
};

window.MINDMAP_DATA['C1-24'] = {
  title: '科學、創新與批判思考詞彙',
  center: 'Science &\nCritical Thinking',
  core: '討論前沿科技、邏輯推論與系統評估時，精準的批判思考詞彙能幫助你清楚區分事實、推論、假設與邏輯盲點。',
  branches: [
    {
      title: '創新與技術演進',
      color: '#D9534F',
      examples: [
        { en: "Generative AI has proved to be a truly disruptive technology.", zh: "生成式 AI 已被證明是真正具顛覆性的科技。" },
        { en: "The prototype still faces major scalability hurdles.", zh: "這套原型仍面臨重大的規模化障礙。" }
      ],
      note: 'cutting-edge（尖端的）、obsolete（過時淘汰的）、scalable（可規模化的）、breakthrough（突破）。'
    },
    {
      title: '批判檢視與質疑（Scrutiny）',
      color: '#2980B9',
      examples: [
        { en: "Every assumption must withstand rigorous scrutiny.", zh: "每一個假設都必須經得起嚴格檢視。" },
        { en: "Readers should remain skeptical of overly simplistic claims.", zh: "讀者對過於簡化的說法應保持懷疑態度。" }
      ],
      note: 'scrutinize（仔細審視）、skeptical（抱持懷疑的）、unverified（未經證實的）、dubious（可疑的）。'
    },
    {
      title: '推論與邏輯判斷',
      color: '#27AE60',
      examples: [
        { en: "From these anomalies, we can infer a calibration error.", zh: "從這些異常值中，我們可以推斷是校正誤差。" },
        { en: "His argument is logically coherent, yet lacks concrete data.", zh: "他的論點邏輯連貫，但缺乏具體數據。" }
      ],
      note: 'infer（推斷）、deduce（演繹推導）、extrapolate（依現有數據外推）、plausible（合情合理的）。'
    },
    {
      title: '邏輯漏洞與謬誤詞彙',
      color: '#8E44AD',
      examples: [
        { en: "Relying on anecdotal evidence can lead to flawed conclusions.", zh: "依賴零星個人軼事作為證據可能導致錯誤結論。" },
        { en: "That reasoning rests on a false dichotomy.", zh: "那種推論建立在錯誤的二分法之上。" }
      ],
      note: 'fallacy（謬誤）、anecdotal（軼事式的／非系統的）、circular reasoning（循環論證）、oversimplification（過度簡化）。'
    },
    {
      title: '權衡利弊與可行性評估',
      color: '#E67E22',
      examples: [
        { en: "Every engineering choice involves a trade-off between speed and accuracy.", zh: "每個工程選擇都涉及速度與準確度之間的權衡。" },
        { en: "A feasibility study is required before building the plant.", zh: "建廠前必須先做可行性研究。" }
      ],
      note: 'trade-off（取捨權衡）、feasible / viable（可行的）、drawback（缺點）、unintended consequence（非預期後果）。'
    },
    {
      title: '因果細膩度與系統思考',
      color: '#16A085',
      examples: [
        { en: "Climate change is a multifaceted crisis with no single silver bullet.", zh: "氣候變遷是多面向的危機，沒有單一萬靈丹。" },
        { en: "These two variables are inextricably linked.", zh: "這兩個變項密不可分。" }
      ],
      note: 'multifaceted（多面向的）、nuanced（細膩有層次的）、catalyze（催化）、systemic（系統性的）。'
    }
  ],
  mistake: {
    wrong: "We can imply from the chart that user engagement is dropping.",
    right: "We can infer from the chart that user engagement is dropping.",
    why: "imply 是「（講者／圖表）暗示」；infer 才是「（聽者／讀者）從證據中推斷出來」，兩者方向完全相反。"
  },
  remember: '圖表暗示用 imply、讀者推斷用 infer；經得起嚴格檢視 withstand scrutiny，權衡取捨叫 trade-off。'
};

window.MINDMAP_DATA['C1-25'] = {
  title: '心理學與行為科學高階詞彙',
  center: 'Psychology &\nBehavior',
  core: '無論是分析消費者決策、團隊文化還是自我覺察，行為科學詞彙能讓你精準點出人類心理機制與認知偏誤。',
  branches: [
    {
      title: '認知偏誤（Cognitive Biases）',
      color: '#D9534F',
      examples: [
        { en: "Confirmation bias makes us favor news that echoes our beliefs.", zh: "確認偏誤會讓我們偏愛附和自身信念的新聞。" },
        { en: "Sunk-cost fallacy keeps people trapped in failing projects.", zh: "沉沒成本謬誤讓人困在失敗的專案中無法抽身。" }
      ],
      note: 'cognitive dissonance（認知失調）、anchoring effect（錨定效應）、herd mentality（從眾心態）。'
    },
    {
      title: '動機與行為誘因',
      color: '#2980B9',
      examples: [
        { en: "Intrinsic motivation often outlasts monetary bonuses.", zh: "內在動機往往比金錢獎金更持久。" },
        { en: "Subtle nudges can encourage healthier eating habits.", zh: "細微的推力設計可以鼓勵更健康的飲食習慣。" }
      ],
      note: 'intrinsic vs. extrinsic（內在 vs. 外在）、incentivize（給予誘因）、reinforcement（行為強化）。'
    },
    {
      title: '情緒調節與心理韌性',
      color: '#27AE60',
      examples: [
        { en: "Resilience is built through coping with setbacks, not avoiding them.", zh: "心理韌性是靠面對挫折建立的，而非逃避挫折。" },
        { en: "Chronic burnout can trigger emotional detachment.", zh: "長期過勞可能引發情緒抽離。" }
      ],
      note: 'resilience（韌性）、coping mechanism（因應機制）、empathy（同理心）、vulnerability（脆弱感）。'
    },
    {
      title: '注意力與心智負荷',
      color: '#8E44AD',
      examples: [
        { en: "Constant notifications increase cognitive load and fragment focus.", zh: "不斷跳出的通知會增加認知負荷並切碎專注力。" },
        { en: "Decision fatigue sets in after hours of back-to-back meetings.", zh: "連續數小時開會後，決策疲勞就會找上門。" }
      ],
      note: 'cognitive load（認知負荷）、decision fatigue（決策疲勞）、attention span（專注時長）、mindfulness（正念）。'
    },
    {
      title: '社會互動與群體動力',
      color: '#E67E22',
      examples: [
        { en: "Psychological safety allows team members to admit mistakes openly.", zh: "心理安全感讓團隊成員能坦然承認錯誤。" },
        { en: "Groupthink silenced dissenting voices before the launch.", zh: "團體迷思在上線前壓制了反對的聲音。" }
      ],
      note: 'groupthink（團體迷思）、conformity（從眾）、peer pressure（同儕壓力）、imposter syndrome（冒牌者症候群）。'
    },
    {
      title: '潛意識與習慣迴路',
      color: '#16A085',
      examples: [
        { en: "Many purchasing choices are driven by subconscious cues.", zh: "許多消費決定其實受潛意識線索驅動。" },
        { en: "Breaking an ingrained habit requires changing environmental triggers.", zh: "改掉根深蒂固的習慣需要改變環境觸發點。" }
      ],
      note: 'subconscious（潛意識的）、ingrained（根深蒂固的）、conditioning（制約反應）、impulse（衝動）。'
    }
  ],
  mistake: {
    wrong: "Many high achievers suffer from fake syndrome at work.",
    right: "Many high achievers suffer from imposter syndrome at work.",
    why: "「冒牌者症候群」的標準英文術語是 imposter syndrome（也可拼成 impostor syndrome），不可直譯成 fake syndrome。"
  },
  remember: '確認偏誤 confirmation bias、團體迷思 groupthink、心理安全感 psychological safety、決策疲勞 decision fatigue。'
};

window.MINDMAP_DATA['C1-26'] = {
  title: '高階易混淆詞（compliment/complement、discreet/discrete）',
  center: 'Advanced\nConfusing Words',
  core: '拼字只差一個字母，意思卻天差地遠；這些高階易混淆詞在商務 Email 與正式寫作中寫錯，連拼字檢查都救不了你。',
  branches: [
    {
      title: 'compliment vs. complement',
      color: '#D9534F',
      examples: [
        { en: "She paid me a sincere compliment on the design.", zh: "compliment（有 i）：讚美、稱讚（記：I like compliments）" },
        { en: "The two founders' skills complement each other well.", zh: "complement（有 e）：互補、相得益彰（記：complete 補齊）" }
      ],
      note: '形容詞也不同：complimentary（免費贈送的／讚美的）vs. complementary（互補的）。'
    },
    {
      title: 'discreet vs. discrete',
      color: '#2980B9',
      examples: [
        { en: "Please be discreet about the upcoming restructuring.", zh: "discreet（ee 連在一起）：謹慎低調、守口如瓶。" },
        { en: "The course is divided into six discrete modules.", zh: "discrete（e 被 t 隔開）：各自獨立的、離散的。" }
      ],
      note: '超好記口訣：discrete 的兩個 e 被 t 「分開」了，所以意思是「各自獨立的」。'
    },
    {
      title: 'elicit vs. illicit',
      color: '#27AE60',
      examples: [
        { en: "The survey was designed to elicit honest feedback.", zh: "elicit（動詞）：引出、誘發（回應／資訊）。" },
        { en: "Authorities cracked down on illicit financial flows.", zh: "illicit（形容詞）：非法的、違禁的（記：illegal）。" }
      ],
      note: '發音幾乎相同，但詞性完全不同：elicit 是動詞，illicit 是形容詞。'
    },
    {
      title: 'principal vs. principle',
      color: '#8E44AD',
      examples: [
        { en: "Our principal concern is user safety. / the school principal", zh: "principal（al）：主要的（形容詞）；校長／本金（名詞）。" },
        { en: "She refused to compromise her core principles.", zh: "principle（le）：原則、原理（只當名詞，記：rule）。" }
      ],
      note: 'principle 跟 rule 一樣都是 -le 結尾，代表「原則／規則」。'
    },
    {
      title: 'stationary vs. stationery',
      color: '#E67E22',
      examples: [
        { en: "Traffic remained stationary for forty minutes.", zh: "stationary（a）：靜止不動的（記：stand 站著不動）。" },
        { en: "We ordered branded stationery for the new office.", zh: "stationery（e）：文具（記：envelope 信封 / pen 筆）。" }
      ],
      note: '注意 stationery 是不可數名詞，不可加 s。'
    },
    {
      title: 'affect/effect 進階 & appraise/apprise',
      color: '#16A085',
      examples: [
        { en: "The new CEO aims to effect sweeping reforms.", zh: "effect 當動詞＝「促成／實現」（不是影響！）。" },
        { en: "We need to appraise the property and apprise the board.", zh: "appraise（評估價值）vs. apprise（正式通知某人）。" }
      ],
      note: '另外留意：disinterested（客觀公正的）≠ uninterested（沒興趣的）。'
    }
  ],
  mistake: {
    wrong: "Her analytical mindset really compliments my creative background.",
    right: "Her analytical mindset really complements my creative background.",
    why: "這裡要表達「互補、相輔相成」，應該用 complement（配 e）；寫成 compliment 會變成「她的分析思維稱讚了我的創意背景」。"
  },
  remember: 'e-t-e 被隔開是 discrete（獨立）；complEment 像 complEte（互補）；principLE 像 ruLE（原則）。'
};


window.MINDMAP_DATA['C1-27'] = {
  title: '拉丁與希臘字根速記法（spec、duct、tract、vert）',
  center: 'Latin & Greek\nRoots',
  core: 'C1 以上的學術與專業詞彙有超過七成源自拉丁與希臘字根；記住核心字根搭配字首方向，就能一次解鎖整串陌生難字。',
  branches: [
    {
      title: 'spec / spic = 看（look / see）',
      color: '#D9534F',
      examples: [
        { en: "In retrospect, expanding too quickly was a mistake.", zh: "retro（往回）+ spect（看）→ 回顧、事後看來。" },
        { en: "Her silence was conspicuous during the heated debate.", zh: "con（完全）+ spic（看）→ 顯眼的、引人注目的。" }
      ],
      note: '同家族：prospect（前景）、introspective（內省的）、circumspect（謹慎周詳的）、speculate（推測）。'
    },
    {
      title: 'duc / duct = 引導（lead）',
      color: '#2980B9',
      examples: [
        { en: "A quiet environment is conducive to deep work.", zh: "con（共同）+ duc（引導）→ 有助於…的。" },
        { en: "We can deduce the cause from the error logs.", zh: "de（往下）+ duc（引導）→ 演繹推論。" }
      ],
      note: '同家族：induce（誘發）、deduct（扣除）、conduct（執行／行為）、abduct（綁架）。'
    },
    {
      title: 'tract = 拉、拖（pull / draw）',
      color: '#27AE60',
      examples: [
        { en: "The newspaper had to retract the inaccurate headline.", zh: "re（往回）+ tract（拉）→ 撤回聲明／收回報導。" },
        { en: "Lengthy legal battles led to a protracted delay.", zh: "pro（往前）+ tract（拉長）→ 拖延很久的。" }
      ],
      note: '同家族：extract（萃取）、distract（分心）、detract from（減損價值）、intractable（棘手難解的）。'
    },
    {
      title: 'vert / vers = 轉向（turn）',
      color: '#8E44AD',
      examples: [
        { en: "Swift diplomatic talks helped avert a trade war.", zh: "a（離開）+ vert（轉）→ 避免、轉移危機。" },
        { en: "He is remarkably versatile and handles both code and design.", zh: "vers（轉）→ 多才多藝的、多用途的。" }
      ],
      note: '同家族：revert（恢復原狀）、subvert（顛覆）、adverse（不利的）、controversy（爭議）。'
    },
    {
      title: 'fer = 攜帶、承載（carry / bear）',
      color: '#E67E22',
      examples: [
        { en: "Let's defer the final vote until next quarter.", zh: "de（推開）+ fer（帶）→ 延後、推遲（另有「順從」defer to）。" },
        { en: "The university conferred an honorary degree on her.", zh: "con（一起）+ fer（帶）→ 授予學位／協商討論。" }
      ],
      note: '同家族：infer（推斷）、proliferate（激增擴散）、indifferent（漠不關心的）。'
    },
    {
      title: '常用希臘字根（chron / path / morph / bio）',
      color: '#16A085',
      examples: [
        { en: "Chronic underfunding crippled the public transit network.", zh: "chron（時間）→ 長期的、慢性的（對比 synchronize 同步）。" },
        { en: "Voter apathy remains a major hurdle for democracy.", zh: "a（無）+ path（感受）→ 冷漠、無感（對比 empathy 同理心）。" }
      ],
      note: '掌握字首方向：re-（回）、de-（下／去）、pro-（前）、sub-（下）、con-（共同），字根拆解事半功倍。'
    }
  ],
  mistake: {
    wrong: "This new policy is very conductive to economic growth.",
    right: "This new policy is very conducive to economic growth.",
    why: "兩字都來自字根 duc（引導），但 conductive 指「導電／導熱的」，表示「有助於…」必須用 conducive to。"
  },
  remember: '拆字三步驟：看字首方向（re/de/pro/con）＋認字根核心（spec看/duct引/tract拉/vert轉）＋看字尾詞性。'
};

window.MINDMAP_DATA['C1-28'] = {
  title: '英文慣用語：職場與決策（ballpark、cut corners）',
  center: 'Workplace\nIdioms',
  core: '歐美職場開會常夾雜大量生動的慣用語；聽懂並適度運用，能讓你瞬間融入跨國團隊討論，不再一頭霧水。',
  branches: [
    {
      title: '估算、範圍與共識',
      color: '#D9534F',
      examples: [
        { en: "Could you give me a ballpark figure for the renovation?", zh: "你能給我一個整修的「大概數字」嗎？" },
        { en: "Let's sync up to make sure we're on the same page.", zh: "我們對一下進度，確保大家「有共識／資訊同步」。" }
      ],
      note: 'in the ballpark（在合理估算範圍內）、touch base（簡短聯繫對一下進度）。'
    },
    {
      title: '偷工減料與效率取捨',
      color: '#2980B9',
      examples: [
        { en: "We cannot afford to cut corners on cybersecurity.", zh: "我們在資安上絕不能「偷工減料／走捷徑」。" },
        { en: "Let's tackle the low-hanging fruit before Q2.", zh: "我們在第二季前先搞定「最容易摘的果實（輕鬆有成效的事）」。" }
      ],
      note: 'go the extra mile（多走一哩路、比預期更用心）、reinvent the wheel（白費力氣重造輪子）。'
    },
    {
      title: '決策權與進度推進',
      color: '#27AE60',
      examples: [
        { en: "We've sent our final offer — the ball is in their court now.", zh: "我們已送出最終報價，現在「決定權在他們那邊」。" },
        { en: "Once legal signs off, we can get the ball rolling.", zh: "法務一核准，我們就能「啟動專案」。" }
      ],
      note: 'call the shots（做最終決定／發號施令）、green-light（亮綠燈核准）。'
    },
    {
      title: '遇到瓶頸與重新開始',
      color: '#8E44AD',
      examples: [
        { en: "The prototype failed testing, so it's back to the drawing board.", zh: "原型測試失敗，只好「打掉重練／回到原點」。" },
        { en: "Let's put this idea on the back burner until hiring finishes.", zh: "先把這點子「暫時擱置」，等招募結束再說。" }
      ],
      note: 'hit a snag / roadblock（遇到小阻礙／瓶頸）、think outside the box（跳脫框架思考）。'
    },
    {
      title: '大局觀與風險評估',
      color: '#E67E22',
      examples: [
        { en: "Don't get bogged down in details; look at the big picture.", zh: "別陷在細節裡，要看「大局」。" },
        { en: "Launching without user testing is a shot in the dark.", zh: "沒做用戶測試就上線簡直是「盲目猜測／碰運氣」。" }
      ],
      note: 'bottom line（底線／最終淨利／核心重點）、at stake（處於風險之中／攸關成敗）。'
    },
    {
      title: '跨國職場使用原則',
      color: '#16A085',
      examples: [
        { en: "We need to pivot — let's change direction before Q3.", zh: "跨國會議若擔心非母語同事不懂慣用語，可順手補一句白話。" },
        { en: "Avoid overly obscure baseball idioms in formal legal contracts.", zh: "正式合約與對外公告應使用精確文字，避免慣用語造成歧義。" }
      ],
      note: '慣用語適合口語會議與內部 Slack；對外正式法律文件或極嚴肅公告則少用。'
    }
  ],
  mistake: {
    wrong: "Let's cut the corners to finish the report before lunch.",
    right: "Let's cut corners... (Wait: cut corners is negative!) → Let's streamline the process to finish before lunch.",
    why: "第一，固定片語不加 the（是 cut corners）；第二，cut corners 是負面貶義（偷工減料、犧牲品質），想說「提高效率」要用 streamline。"
  },
  remember: '大概數字 ballpark figure、偷工減料 cut corners（不加 the）、決定權在你 the ball is in your court、打掉重練 back to the drawing board。'
};

window.MINDMAP_DATA['C1-29'] = {
  title: '英文慣用語：溝通與態度（beat around the bush）',
  center: 'Communication\nIdioms',
  core: '談論溝通風格、人際默契與立場態度時，母語者大量使用生動比喻；學會這些慣用語，對話立刻更有溫度與層次。',
  branches: [
    {
      title: '拐彎抹角 vs. 直言不諱',
      color: '#D9534F',
      examples: [
        { en: "Stop beating around the bush and tell me what went wrong.", zh: "別再「拐彎抹角」了，直接告訴我哪裡出錯。" },
        { en: "She never minces words when reviewing a flawed strategy.", zh: "她檢討有缺陷的策略時從不「客套修飾／拐彎抹角」。" }
      ],
      note: 'get straight to the point（直奔主題）、call a spade a spade（實話實說、不加粉飾）。'
    },
    {
      title: '觸動敏感神經與坦誠相告',
      color: '#2980B9',
      examples: [
        { en: "It's time to address the elephant in the room: our turnover rate.", zh: "該正視「大家心照不宣卻避而不談的大問題」了：我們的離職率。" },
        { en: "His question clearly struck a nerve with the CFO.", zh: "他的問題顯然「踩到痛處／觸動了財務長的敏感神經」。" }
      ],
      note: 'clear the air（消除誤會、化解尷尬）、speak one\'s mind（坦率說出心裡話）。'
    },
    {
      title: '聽懂弦外之音與訊息管道',
      color: '#27AE60',
      examples: [
        { en: "Reading between the lines, I don't think they'll renew the contract.", zh: "「從言外之意判斷」，我覺得他們不會續約了。" },
        { en: "I heard through the grapevine that a merger is coming.", zh: "我透過「小道消息」聽說即將會有併購案。" }
      ],
      note: 'keep someone in the loop（讓某人隨時掌握最新消息）、off the record（私下說、不公開紀錄）。'
    },
    {
      title: '同意、妥協與保留懷疑',
      color: '#8E44AD',
      examples: [
        { en: "We don't always see eye to eye, yet we respect each other.", zh: "我們不總是「看法一致」，但彼此尊重。" },
        { en: "Take online reviews with a grain of salt.", zh: "看網路評論要「持保留態度／打個折扣」。" }
      ],
      note: 'meet someone halfway（各退一步達成妥協）、sit on the fence（保持中立／騎牆觀望）。'
    },
    {
      title: '說錯話與化解冷場',
      color: '#E67E22',
      examples: [
        { en: "I really put my foot in my mouth by asking about her ex.", zh: "我問到她前任真是「說錯話／自討沒趣」。" },
        { en: "A light joke helped break the ice at the client dinner.", zh: "一個輕鬆的笑話幫忙在客戶晚宴上「破冰」。" }
      ],
      note: 'bite one\'s tongue（忍住不說出來）、add fuel to the fire（火上加油）。'
    },
    {
      title: '扮演反方與堅守立場',
      color: '#16A085',
      examples: [
        { en: "Let me play devil's advocate for a moment: what if demand drops?", zh: "讓我暫時「唱反調／扮黑臉」一下：萬一需求下滑怎麼辦？" },
        { en: "She stood her ground despite intense pressure from investors.", zh: "儘管投資人施壓，她依然「堅守立場」。" }
      ],
      note: 'play devil\'s advocate 是在討論中刻意提出反面意見以檢驗方案漏洞，並非真的作對。'
    }
  ],
  mistake: {
    wrong: "Please take his advice with a pinch of salts.",
    right: "Please take his advice with a grain of salt / a pinch of salt.",
    why: "salt 在這裡是不可數名詞，絕不可加 s；美式常用 a grain of salt，英式常用 a pinch of salt。"
  },
  remember: '拐彎抹角 beat around the bush、避談的大問題 elephant in the room、持保留態度 with a grain of salt、唱反調 play devil\'s advocate。'
};

window.MINDMAP_DATA['C1-30'] = {
  title: '二項固定搭配（pros and cons、trial and error）',
  center: 'Binomial\nPairs',
  core: '英文有許多由 and 或 or 連接的「二項固定搭配」（Binomials），順序幾乎不可顛倒，用對能讓口說與寫作充滿地道韻律感。',
  branches: [
    {
      title: '分析與決策類（不可顛倒順序）',
      color: '#D9534F',
      examples: [
        { en: "Let's weigh the pros and cons before signing the lease.", zh: "簽租約前我們先權衡「利弊得失」。" },
        { en: "The formula was perfected through years of trial and error.", zh: "這配方是歷經多年「反覆試錯」才臻於完美。" }
      ],
      note: '注意順序固定：pros and cons（不說 cons and pros）、cause and effect、supply and demand。'
    },
    {
      title: '程度與整體概括類',
      color: '#2980B9',
      examples: [
        { en: "By and large, the new curriculum has been well received.", zh: "「總體而言」，新課綱獲得了不錯的迴響。" },
        { en: "We need to learn the ins and outs of local tax law.", zh: "我們必須摸透當地稅法的「來龍去脈／所有細節」。" }
      ],
      note: 'by and large（大體上）、first and foremost（首要的是）、far and wide（四面八方／廣泛地）。'
    },
    {
      title: '時間與頻率類',
      color: '#27AE60',
      examples: [
        { en: "Sooner or later, legacy systems must be replaced.", zh: "「遲早」有一天，老舊系統都必須汰換。" },
        { en: "He visits the regional branch every now and then.", zh: "他「偶爾／三不五時」會造訪區域分部。" }
      ],
      note: 'now and then / on and off（斷斷續續地）、day in, day out（日復一日）、time and again（屢次）。'
    },
    {
      title: '狀態與安全類',
      color: '#8E44AD',
      examples: [
        { en: "All hikers returned safe and sound before nightfall.", zh: "所有登山客都在天黑前「安然無恙」地回來了。" },
        { en: "After months of stress, she craved some peace and quiet.", zh: "歷經數月壓力後，她渴望一點「清靜」。" }
      ],
      note: 'wear and tear（日常磨損）、sick and tired of（厭煩透頂）、rough and ready（簡陋但堪用）。'
    },
    {
      title: '二選一與讓步類（or 連接）',
      color: '#E67E22',
      examples: [
        { en: "This quarter's launch is a make-or-break moment for the team.", zh: "本季的發表對團隊而言是「成敗在此一舉」的時刻。" },
        { en: "We'll finish the audit by Friday, give or take a few hours.", zh: "我們週五前會完成稽核，「前後大約差」幾小時。" }
      ],
      note: 'take it or leave it（要不要隨你）、more or less（或多或少／差不多）、rain or shine（風雨無阻）。'
    },
    {
      title: '韻腳與頭韻（超好記的音韻規律）',
      color: '#16A085',
      examples: [
        { en: "The city is full of hustle and bustle during Lunar New Year.", zh: "農曆新年期間，這座城市充滿「熙來攘往的熱鬧」。" },
        { en: "There is no room for ifs and buts — safety comes first.", zh: "沒有「藉口或推託」的空間——安全第一。" }
      ],
      note: '頭韻：part and parcel（不可或缺的部分）、short and sweet（簡短有力）；押韻：hustle and bustle、fair and square（光明正大）。'
    }
  ],
  mistake: {
    wrong: "We need to discuss the cons and pros of outsourcing first.",
    right: "We need to discuss the pros and cons of outsourcing first.",
    why: "二項固定搭配（Binomials）的詞序幾乎是鎖死的（正面在前、短音節在前），顛倒說 cons and pros 會讓母語者覺得非常突兀。"
  },
  remember: '二項搭配順序鎖死：pros and cons、trial and error、by and large、ins and outs、safe and sound。'
};

window.MINDMAP_DATA['C1-31'] = {
  title: '高階抽象片語動詞（boil down to、pan out、iron out）',
  center: 'Advanced\nPhrasal Verbs',
  core: '母語者在專業討論與評論中，常把具體動作轉化成抽象片語動詞；這些片語簡短有力，比長串解釋更精準傳神。',
  branches: [
    {
      title: '歸結與核心（boil down to / hinge on）',
      color: '#D9534F',
      examples: [
        { en: "Ultimately, the dispute boils down to a lack of trust.", zh: "歸根究柢，這場爭議「說穿了就是」缺乏信任。" },
        { en: "The entire merger hinges on regulatory approval.", zh: "整起併購案「完全取決於」監管機構是否核准。" }
      ],
      note: 'boil down to（歸結為）後接名詞或 V-ing；hinge on（取決於關鍵一環）。'
    },
    {
      title: '解決細節與推進（iron out / phase out）',
      color: '#2980B9',
      examples: [
        { en: "Both teams met to iron out the remaining technical kinks.", zh: "雙方團隊開會「排除／燙平」剩下的技術小問題。" },
        { en: "The city plans to phase out diesel buses by 2030.", zh: "市政府計畫在 2030 年前「逐步淘汰」柴油公車。" }
      ],
      note: '對應詞：phase in（逐步導入）、roll out（全面推出）、ramp up（加速擴大產能／規模）。'
    },
    {
      title: '結果發展（pan out / pay off / fall through）',
      color: '#27AE60',
      examples: [
        { en: "Let's wait and see how the pilot program pans out.", zh: "我們拭目以待，看看試辦計畫會如何「發展／收場」。" },
        { en: "The acquisition fell through at the eleventh hour.", zh: "這起收購案在最後一刻「告吹了」。" }
      ],
      note: 'pan out（結果發展順利與否，多用於疑問或否定）；pay off（努力獲得回報）。'
    },
    {
      title: '承擔與應付（bear out / stem from / rule out）',
      color: '#8E44AD',
      examples: [
        { en: "Recent sales figures bear out our initial forecast.", zh: "近期銷售數據「證實了」我們最初的預測。" },
        { en: "Police have not ruled out the possibility of arson.", zh: "警方尚未「排除」縱火的可能性。" }
      ],
      note: 'bear out（證實某人的說法或預測）；rule out（正式排除某種可能）。'
    },
    {
      title: '退縮、讓步與堅持（back down / hold out / cave in）',
      color: '#E67E22',
      examples: [
        { en: "Neither union nor management was willing to back down.", zh: "工會和資方都不願意「讓步退縮」。" },
        { en: "Under public pressure, the firm finally caved in.", zh: "在輿論壓力下，公司最後「屈服妥協」了。" }
      ],
      note: 'stick to（堅持原則）、double down on（加倍押注／更堅定執行某策略）。'
    },
    {
      title: '深入剖析與點出（delve into / zero in on）',
      color: '#16A085',
      examples: [
        { en: "This chapter delves into the roots of income inequality.", zh: "本章「深入探討」所得不均的根源。" },
        { en: "The audit zeroed in on three irregular invoices.", zh: "稽核「鎖定聚焦」在三張異常發票上。" }
      ],
      note: 'delve into（深入研究）、zero in on（精準鎖定目標），簡報與分析文章超高頻。'
    }
  ],
  mistake: {
    wrong: "Our negotiations fell down because we couldn't agree on the price.",
    right: "Our negotiations fell through because we couldn't agree on the price.",
    why: "fall down 是物理上的「跌倒、倒塌」；計畫、交易或談判「告吹、破局」必須用 fall through。"
  },
  remember: '歸結為 boil down to、排除細節問題 iron out、結果發展 pan out、交易告吹 fall through、逐步淘汰 phase out。'
};

window.MINDMAP_DATA['C1-32'] = {
  title: '學術與討論片語動詞（account for、draw on、point out）',
  center: 'Academic\nPhrasal Verbs',
  core: '雖然學術寫作偏好單字動詞，但仍有十餘組「學術界公認的正式片語動詞」，專門用來解釋數據、引用經驗與組織論點。',
  branches: [
    {
      title: '解釋比例與原因（account for）',
      color: '#D9534F',
      examples: [
        { en: "Renewable sources now account for 35% of total electricity.", zh: "再生能源目前「佔」總發電量的 35%。" },
        { en: "How do we account for the sudden drop in test scores?", zh: "我們該如何「解釋」測驗成績的驟降？" }
      ],
      note: 'account for 有兩大核心義：① 佔（多少比例）② 解釋（某現象的原因），雅思與論文必備。'
    },
    {
      title: '借鏡與運用資源（draw on / build on）',
      color: '#2980B9',
      examples: [
        { en: "The study draws on interviews with over 200 nurses.", zh: "本研究「借鏡／運用了」超過兩百位護理師的訪談資料。" },
        { en: "Our model builds on earlier findings in behavioral economics.", zh: "我們的模型「建立在」早期行為經濟學的發現之上。" }
      ],
      note: 'draw on（取材於、運用經驗或資料）；build on（在既有基礎上進一步延伸）。'
    },
    {
      title: '提出與指出（point out / put forward / set out）',
      color: '#27AE60',
      examples: [
        { en: "Critics point out that the sample ignores rural households.", zh: "批評者「指出」樣本忽略了偏鄉家庭。" },
        { en: "Smith (2023) puts forward a compelling alternative theory.", zh: "Smith（2023）提出了一個極具說服力的替代理論。" }
      ],
      note: 'set out to V（著手致力於某研究目標）；set out + 名詞（有條理地闡述論點）。'
    },
    {
      title: '執行與驗證（carry out / follow up on）',
      color: '#8E44AD',
      examples: [
        { en: "Researchers carried out a double-blind clinical trial.", zh: "研究人員「執行了」一項雙盲臨床試驗。" },
        { en: "A longitudinal study will follow up on these participants.", zh: "一項縱貫研究將「持續追蹤」這些受試者。" }
      ],
      note: 'carry out = conduct（執行研究／實驗／調查），兩者可交互替換避免重複。'
    },
    {
      title: '省略、排除與考量（leave out / factor in）',
      color: '#E67E22',
      examples: [
        { en: "Early estimates failed to factor in shipping inflation.", zh: "早期估算沒有「將運費通膨納入考量」。" },
        { en: "Outliers were left out of the final regression model.", zh: "極端離群值被「排除」在最終迴歸模型之外。" }
      ],
      note: 'factor in（把…計入變數）、narrow down（縮小研究範圍）、sum up（總結）。'
    },
    {
      title: '演變、產生與呼應（turn out / touch on / tie in with）',
      color: '#16A085',
      examples: [
        { en: "The lecture briefly touched on ethical concerns in AI.", zh: "這場演講簡短「觸及／提及」了 AI 的倫理疑慮。" },
        { en: "These results tie in with earlier studies from Europe.", zh: "這些結果與歐洲早期的研究「相呼應／吻合」。" }
      ],
      note: 'touch on（略為提及，不是深入探討）；tie in with（與…緊密關聯／吻合）。'
    }
  ],
  mistake: {
    wrong: "Services occupy 70% of the country's GDP.",
    right: "Services account for 70% of the country's GDP.",
    why: "中文說「佔 70%」，台灣學習者常直譯成 occupy，但 occupy 多指「佔據空間或時間」；表示數據比例一定要用 account for 或 make up。"
  },
  remember: '佔比例用 account for（不用 occupy）、取材運用 draw on、提出理論 put forward、納入考量 factor in。'
};

window.MINDMAP_DATA['C1-33'] = {
  title: '由片語動詞衍生的複合名詞（breakthrough、drawback、outcome）',
  center: 'Phrasal\nNouns',
  core: '英文常把片語動詞直接合併或反轉變成複合名詞（如 break through → breakthrough），精煉有力，新聞與商務簡報極常用。',
  branches: [
    {
      title: '動詞在前＋副詞（最常見模式）',
      color: '#D9534F',
      examples: [
        { en: "The battery lab announced a major breakthrough.", zh: "電池實驗室宣布了一項重大「突破」（break through）。" },
        { en: "The only drawback of the plan is its high upfront cost.", zh: "這計畫唯一的「缺點」（draw back）是前期成本高。" }
      ],
      note: '同模式：setback（挫折）、rollout（全面推出）、layoff（裁員）、burnout（過勞）、feedback（回饋）。'
    },
    {
      title: '副詞／介系詞在前＋動詞（抽象高頻字）',
      color: '#2980B9',
      examples: [
        { en: "The outcome of the vote surprised political analysts.", zh: "投票「結果」（come out）令政治分析師意外。" },
        { en: "A global economic downturn forced firms to conserve cash.", zh: "全球經濟「下行／衰退」（turn down）迫使企業保留現金。" }
      ],
      note: '同模式：outbreak（爆發）、outlook（前景展望）、upset（爆冷門／不快）、input（投入意見）、intake（攝取／錄取量）。'
    },
    {
      title: '商務與專案必備複合名詞',
      color: '#27AE60',
      examples: [
        { en: "High staff turnover is draining our training budget.", zh: "高員工「流動率」（turn over）正耗盡我們的培訓預算。" },
        { en: "We need a clear breakdown of Q3 marketing expenses.", zh: "我們需要第三季行銷費用的清楚「明細拆解」（break down）。" }
      ],
      note: 'takeover（收購接管）、buyout（收購）、startup（新創公司）、handover（交接）、standby（待命）。'
    },
    {
      title: '重音規則：名詞重音永遠在「前面」',
      color: '#8E44AD',
      examples: [
        { en: "Verb: We need to break DOWN the costs. / Noun: Send me the BREAKdown.", zh: "動詞重音在後面（break DOWN）；名詞重音在前面（BREAKdown）。" },
        { en: "Verb: They will lay OFF staff. / Noun: Rumors of LAYoffs spread.", zh: "動詞 lay OFF vs. 名詞 LAYoffs，念錯重音會影響理解。" }
      ],
      note: '這個重音對比規律幾乎適用所有片語名詞：SETup、BACKup、WORKout、CHECKin。'
    },
    {
      title: '拼字規則：合寫還是加連字號？',
      color: '#E67E22',
      examples: [
        { en: "One word: breakthrough, feedback, outcome, turnover, dropout", zh: "多數高頻字已完全合寫成一個單字。" },
        { en: "Hyphenated: follow-up, build-up, trade-off, runner-up, check-up", zh: "部分字（特別是母音相撞或保留詞組感）常加連字號。" }
      ],
      note: '切記：當「動詞」用時一定要分開寫（Please follow up），當「名詞／形容詞」才合寫或加連字號（a follow-up email）。'
    },
    {
      title: '與同義拉丁字的語氣微差',
      color: '#16A085',
      examples: [
        { en: "drawback (鮮明具體) vs. disadvantage (較平淡)", zh: "drawback 常指好方案裡的「美中不足」。" },
        { en: "fallout (負面餘波) vs. consequence (中性後果)", zh: "The political fallout from the scandal lasted months." }
      ],
      note: 'fallout（負面連鎖餘波）、crackdown（嚴厲打擊取締）、overhaul（徹底檢修改革），新聞標題超愛使用。'
    }
  ],
  mistake: {
    wrong: "Please followup with the client and send them a follow up.",
    right: "Please follow up with the client and send them a follow-up.",
    why: "動詞必須分開寫成兩個字（follow up），名詞或形容詞才合寫或加連字號（follow-up），兩者剛好寫反了。"
  },
  remember: '片語變名詞：重音移前面（BREAKdown / LAYoff），動詞分開寫、名詞合寫或加連字號。'
};

window.MINDMAP_DATA['C1-34'] = {
  title: '委婉保留的說法（Hedging：tend to / arguably / it appears）',
  center: 'Hedging &\nCautious Language',
  core: '高階英文不把話說死；透過 Hedging（謹慎保留語氣）展現客觀、留有餘地，反而讓你的論點在學術與職場更具公信力。',
  branches: [
    {
      title: '情態動詞降低絕對感',
      color: '#D9534F',
      examples: [
        { en: "Too strong: Remote work reduces team creativity.", zh: "太武斷：遠距工作會降低團隊創意。" },
        { en: "Hedged: Remote work may / could reduce spontaneous creativity.", zh: "客觀謹慎：遠距工作「可能會」降低自發性創意。" }
      ],
      note: '常用情態詞：may / might / could / would seem to，避免動不動用 will / must / always。'
    },
    {
      title: '傾向與表象動詞（tend / appear / suggest）',
      color: '#2980B9',
      examples: [
        { en: "Older consumers tend to prioritize reliability over novelty.", zh: "年長消費者「傾向於」重視可靠度勝過新奇感。" },
        { en: "The data suggest that early intervention yields better outcomes.", zh: "數據「顯示／表明」早期介入能帶來較佳結果。" }
      ],
      note: 'It appears that... / It seems likely that... / Evidence indicates that...，論文寫作必備。'
    },
    {
      title: '機率與程度副詞（arguably / largely / somewhat）',
      color: '#27AE60',
      examples: [
        { en: "This is arguably the most ambitious climate bill to date.", zh: "這「可以說是／堪稱」至今最具野心的氣候法案。" },
        { en: "The delay was largely due to customs clearance issues.", zh: "延誤「主要／很大程度上」是因為清關問題。" }
      ],
      note: '其他常用：presumably（據推測）、potentially（潛在地）、to some extent（在某種程度上）、broadly speaking（廣義來說）。'
    },
    {
      title: '限定範圍（in most cases / for the most part）',
      color: '#8E44AD',
      examples: [
        { en: "Too absolute: Everyone benefits from free trade.", zh: "過度概括：每個人都從自由貿易獲益。" },
        { en: "Qualified: In many cases, consumers benefit from lower tariffs.", zh: "精準限定：在許多情況下，消費者受惠於較低關稅。" }
      ],
      note: '把 all / never / everyone 換成 a majority of / rarely / many，就能避開被對手抓語病。'
    },
    {
      title: '非人稱客觀句型（It is generally accepted that...）',
      color: '#E67E22',
      examples: [
        { en: "It is widely believed that early bilingualism aids flexibility.", zh: "一般普遍認為早期雙語學習有助於思維彈性。" },
        { en: "There is some evidence to suggest a link between the two.", zh: "有一些證據顯示兩者之間存在關聯。" }
      ],
      note: '用來引述學界共識或市場看法，既不武斷也不顯得主觀偏頗。'
    },
    {
      title: '注意：別「過度 Hedging」顯得沒自信',
      color: '#16A085',
      examples: [
        { en: "Too weak: It might possibly seem to somewhat suggest a small risk.", zh: "過度保留：整句疊了四層保留詞，聽起來毫無底氣。" },
        { en: "Balanced: The findings suggest a potential risk worth monitoring.", zh: "恰到好處：一層精準保留即可。" }
      ],
      note: '一句話放 1 到 2 個 hedging 元素最理想，疊太多會讓讀者懷疑你根本不確定自己在說什麼。'
    }
  ],
  mistake: {
    wrong: "Social media definitely destroys teenagers' mental health.",
    right: "Excessive social media use appears to have a detrimental impact on teenagers' mental health.",
    why: "definitely destroys 過於武斷且容易被反例推翻；改用 appears to 並限定為 Excessive（過度使用），論點立刻變得嚴謹難攻破。"
  },
  remember: '話不說死更難被反駁：用 may / tend to / arguably / largely 留餘地，但一句最多疊一兩層。'
};

window.MINDMAP_DATA['C1-35'] = {
  title: '英文論說文（Essay）黃金架構：Thesis 到 Conclusion',
  center: 'Academic Essay\nStructure',
  core: '英文論說文講究「直線邏輯」：開頭亮出明確立場（Thesis），中段每段只講一個核心論點配證據，結尾昇華收束。',
  branches: [
    {
      title: '引言段（Introduction）：漏斗式開頭',
      color: '#D9534F',
      examples: [
        { en: "Hook → Context → Thesis Statement (3-part funnel)", zh: "吸睛背景 → 界定爭議範圍 → 明確中心論點（Thesis）。" },
        { en: "While automation displaces routine jobs, this essay argues that targeted retraining can turn it into a net gain.", zh: "（示範 Thesis：先讓步，再清楚亮出立場與方向。）" }
      ],
      note: 'Thesis Statement 通常放在第一段最後一句，必須「有立場、可辯論」，不能只是陳述眾所周知的事實。'
    },
    {
      title: '主體段（Body Paragraphs）：PEEL 結構',
      color: '#2980B9',
      examples: [
        { en: "Point (主題句) → Evidence (證據／數據) → Explanation (分析) → Link (回扣主旨)", zh: "每段開頭一句話點明本段重心，後面只服務這一個重點。" },
        { en: "Topic sentence: First, flexible schedules significantly lower employee attrition.", zh: "主題句要簡潔，不要在主題句裡就塞滿細節與年份。" }
      ],
      note: '一段一論點（One paragraph, one main idea）是英文寫作最核心的鐵律。'
    },
    {
      title: '證據與分析（不只舉例，更要解讀）',
      color: '#27AE60',
      examples: [
        { en: "Evidence: A 2024 Stanford trial found a 33% drop in resignations.", zh: "提出具體研究、數據或實際案例。" },
        { en: "Analysis: This demonstrates that autonomy directly strengthens loyalty.", zh: "接著一定要解釋「這證據如何支持你的論點」，不能丟完數據就換段。" }
      ],
      note: '常犯毛病是只堆砌例子卻沒寫「So what?（這說明了什麼）」。'
    },
    {
      title: '平衡視角：讓步與反駁段',
      color: '#8E44AD',
      examples: [
        { en: "Admittedly, remote teams may struggle with spontaneous mentorship.", zh: "承認反方合理顧慮，展現思考深度。" },
        { en: "However, structured hybrid policies effectively mitigate this drawback.", zh: "隨即反駁或提出解方，把重心拉回己方立場。" }
      ],
      note: '高階論說文（IELTS 7.5+ / TOEFL / 大學報告）幾乎都需要納入反方觀點再加以回應。'
    },
    {
      title: '結論段（Conclusion）：換句話說＋展望',
      color: '#E67E22',
      examples: [
        { en: "Restate thesis (paraphrased) → Synthesize key points → Broader implication", zh: "換詞重申立場 → 綜合核心論點 → 提出建議或未來展望。" },
        { en: "In short, the challenge is not stopping AI, but steering it responsibly.", zh: "用一句有力的收尾句讓讀者留下餘韻。" }
      ],
      note: '結論段大忌：① 原封不動複製引言句 ② 突然塞入全新的論點或新數據。'
    },
    {
      title: '下筆前的 5 分鐘大綱心法',
      color: '#16A085',
      examples: [
        { en: "Thesis + 2 Supporting Reasons + 1 Counterargument & Rebuttal", zh: "寫之前先列四行骨架，確保段落間沒有重複或跑題。" },
        { en: "Check: Does every topic sentence directly prove my thesis?", zh: "檢查所有主題句串起來，是否本身就是一篇完整的邏輯摘要。" }
      ],
      note: '英文評審改作文會先掃視「Thesis + 每段第一句」，這四句清楚就先拿下一大半高分。'
    }
  ],
  mistake: {
    wrong: "In this essay, I will discuss both sides of remote work and see what happens.",
    right: "Although remote work poses coordination challenges, this essay argues that its long-term gains in productivity outweigh its drawbacks.",
    why: "只說「我會討論兩邊」沒有亮出明確立場，這不算是合格的 Thesis Statement；高階論說文開頭就要旗幟鮮明。"
  },
  remember: '引言漏斗亮 Thesis，主體 PEEL 一段一重點，結論換詞重申不加新論點。'
};

window.MINDMAP_DATA['C1-36'] = {
  title: '如何寫出有說服力的反駁與平衡論點',
  center: 'Counterarguments\n& Rebuttals',
  core: '真正有說服力的文章不是自說自話，而是「主動點出反對者的最強論點，再精準拆解其盲點」，展現理性與掌控力。',
  branches: [
    {
      title: '第一步：公正引出反方觀點（不稻草人化）',
      color: '#D9534F',
      examples: [
        { en: "Opponents of the policy contend that it burdens small businesses.", zh: "該政策的反對者主張，它會加重小型企業的負擔。" },
        { en: "A common criticism is that electric vehicles remain unaffordable.", zh: "常見的批評是電動車價格仍然令人卻步。" }
      ],
      note: '常用引出詞：Critics argue that / Skeptics maintain that / It is often claimed that / Proponents of X point out that。'
    },
    {
      title: '第二步：適度承認部分合理性（讓步）',
      color: '#2980B9',
      examples: [
        { en: "While this concern is valid in the short term, ...", zh: "雖然這項顧慮在短期內有其道理，但…" },
        { en: "Admittedly, initial setup costs can be substantial; nevertheless, ...", zh: "誠然初期建置成本可能相當可觀；然而…" }
      ],
      note: '先肯定對方一點點（Granted / Admittedly / To a certain extent），能降低讀者防衛心，顯得你客觀大度。'
    },
    {
      title: '第三步：精準反駁——點出盲點或例外',
      color: '#27AE60',
      examples: [
        { en: "However, this argument overlooks the rapid drop in battery costs.", zh: "然而，這種論點「忽略了」電池成本的快速下滑。" },
        { en: "Yet such a view rests on the flawed assumption that demand is static.", zh: "但這種觀點建立在「需求不變」這個有缺陷的假設上。" }
      ],
      note: '反駁動詞武器庫：overlook（忽略）、fail to account for（未納入考量）、exaggerate（誇大）、underestimate（低估）。'
    },
    {
      title: '權衡輕重法（Outweigh 策略）',
      color: '#8E44AD',
      examples: [
        { en: "Even if transition costs arise, the long-term health savings far outweigh them.", zh: "即使會產生轉型成本，長期的醫療節省也遠大於這些成本。" },
        { en: "These minor inconveniences pale in comparison with the safety gains.", zh: "與安全性的提升相比，這些小不便顯得微不足道。" }
      ],
      note: '當反方論點確實成立、無法直接否定時，用「利大於弊（outweigh）」把焦點拉到更大尺度。'
    },
    {
      title: '範圍限定法（縮小對方論點適用範圍）',
      color: '#E67E22',
      examples: [
        { en: "That may hold true for luxury retail, but it rarely applies to essentials.", zh: "這對精品零售或許成立，但很少適用於民生必需品。" },
        { en: "Such risks are largely confined to unregulated markets.", zh: "這類風險主要侷限於缺乏監管的市場。" }
      ],
      note: '不必全盤推翻對方，只要證明對方論點只適用於「極少數特例」，你的主論點就能站穩。'
    },
    {
      title: '保持專業語氣（對事不對人）',
      color: '#16A085',
      examples: [
        { en: "Too emotional: Critics are completely wrong and short-sighted.", zh: "太情緒化：批評者完全錯了且目光短淺。" },
        { en: "Persuasive: This perspective appears overly narrow in light of recent data.", zh: "專業有力：就近期數據而言，此觀點顯得過於狹隘。" }
      ],
      note: '攻擊「論點／假設／數據」（this view / this premise），永遠不要人身攻擊「提出論點的人」。'
    }
  ],
  mistake: {
    wrong: "Some people say homework is bad. They are totally wrong because homework helps learning.",
    right: "While critics argue that excessive homework increases student stress, well-designed assignments reinforce retention without causing burnout.",
    why: "直接罵對方 totally wrong 缺乏說服力；改用「讓步（While...）＋限定（excessive vs. well-designed）＋證據」才是 C1 級的辯論實力。"
  },
  remember: '反駁三部曲：公正引出反方（Critics contend）→ 適度讓步（While valid...）→ 指出盲點或權衡輕重（overlooks / outweighs）。'
};

window.MINDMAP_DATA['C1-37'] = {
  title: '銜接與連貫（Cohesion & Coherence）進階技巧',
  center: 'Cohesion &\nCoherence',
  core: '高階文章讀起來「行雲流水」不是靠每句開頭塞滿 However 和 Furthermore，而是靠指代回扣、舊帶新與語意鏈自然推進。',
  branches: [
    {
      title: 'Cohesion（文字銜接）vs. Coherence（邏輯連貫）',
      color: '#D9534F',
      examples: [
        { en: "Cohesion = glue between sentences (pronouns, linking words, synonyms).", zh: "Cohesion 是句子間的「膠水」（指代詞、轉折詞、同義替換）。" },
        { en: "Coherence = logical progression of ideas that makes sense as a whole.", zh: "Coherence 是整體想法的「邏輯骨幹」，讓讀者一路順著思路走。" }
      ],
      note: '光塞連接詞沒有邏輯骨架，文章還是會顯得支離破碎；兩者必須同時到位。'
    },
    {
      title: '「This + 總結名詞」（最強跨句銜接武器）',
      color: '#2980B9',
      examples: [
        { en: "Birth rates fell while life expectancy rose. This demographic shift strains pensions.", zh: "出生率下降而壽命延長。「這股人口結構轉變」讓退休金承壓。" },
        { en: "Several clinics shut down overnight. This disruption left rural residents stranded.", zh: "幾家診所一夜關閉。「這場中斷」讓偏鄉居民求助無門。" }
      ],
      note: '比起單獨寫一個模糊的 This，加上精準總結名詞（This trend / This dilemma / This approach）清楚十倍。'
    },
    {
      title: '「舊資訊 → 新資訊」推進法（Given-to-New）',
      color: '#27AE60',
      examples: [
        { en: "Solar panels have grown much cheaper. [Cheaper panels] now enable rural microgrids. [These microgrids] cut power outages by half.", zh: "每句開頭接住前一句尾端的新資訊，再引出下一個新重點（A→B，B→C）。" },
        { en: "Jumping randomly between topics forces the reader to backtrack.", zh: "若主詞每句隨機亂跳，讀者就會覺得文章很「跳痛」。" }
      ],
      note: '這就是英文寫作最隱形卻最強大的連貫法則：句首放舊資訊，句尾放新資訊。'
    },
    {
      title: '詞彙鏈與同義替換（避免死板重複）',
      color: '#8E44AD',
      examples: [
        { en: "remote work → telecommuting → flexible arrangements → distributed teams", zh: "圍繞同一核心概念，依語境靈活替換精準同義詞或上下位詞。" },
        { en: "Don't swap technical terms arbitrarily if exact precision is required.", zh: "注意：專有名詞（如 GDP、mRNA）保持統一即可，別為了換字硬造怪詞。" }
      ],
      note: '適度替換高頻普通字（problem → challenge / bottleneck / hurdle）能提升閱讀愉悅感。'
    },
    {
      title: '把轉折詞移到「句中」（告別機械式開頭）',
      color: '#E67E22',
      examples: [
        { en: "Mechanical: However, the budget was cut. Therefore, we paused hiring.", zh: "機械感：每句都用連接副詞開頭。" },
        { en: "Natural: The budget, however, was cut; we therefore paused hiring.", zh: "自然流暢：把 however / therefore 放進句中，語氣立刻升級。" }
      ],
      note: 'IELTS / TOEFL 評審特別反感「每句開頭都是連接詞」，句中嵌入是極佳的 C1 特徵。'
    },
    {
      title: '段落之間的「橋樑句」（Paragraph Transitions）',
      color: '#16A085',
      examples: [
        { en: "Beyond financial costs, urban sprawl also carries severe ecological consequences.", zh: "「除了財務成本之外」（承接上段），都市蔓延還帶來嚴重的生態後果（開啟本段）。" },
        { en: "Turning from causes to solutions, three policy measures stand out.", zh: "「從原因轉向解方」，有三項政策措施特別突出。" }
      ],
      note: '在下一段開頭用半句話回勾上一段主題，就能讓段落之間無縫接軌。'
    }
  ],
  mistake: {
    wrong: "Housing prices surged while wages stayed flat. This made young people very anxious.",
    right: "Housing prices surged while wages stayed flat. This widening affordability gap has left young people deeply anxious.",
    why: "單獨使用 This 當主詞容易指代模糊（到底是指房價漲、薪水停滯，還是兩者合起來？）；補上總結名詞 This widening affordability gap 立刻精準俐落。"
  },
  remember: '少用孤單的 This，改用「This + 總結名詞」；遵守舊帶新（A→B, B→C），把 however 藏進句中更自然。'
};

window.MINDMAP_DATA['C1-38'] = {
  title: '改寫（Paraphrasing）與摘要（Summarizing）技巧',
  center: 'Paraphrasing &\nSummarizing',
  core: '改寫不只是「查同義詞替換幾個字」，而是徹底消化原意後，透過「改變句型結構＋詞性轉換」用自己的話重新表達，避免抄襲。',
  branches: [
    {
      title: '改寫（Paraphrase）vs. 摘要（Summary）',
      color: '#D9534F',
      examples: [
        { en: "Paraphrase: Same level of detail, roughly similar length, fresh wording.", zh: "改寫：保留原本細節與相近篇幅，但徹底換句話說。" },
        { en: "Summary: Much shorter, captures only the core thesis and main takeaways.", zh: "摘要：大幅濃縮篇幅，只抓核心主旨與關鍵結論，刪去細節例子。" }
      ],
      note: '兩者若引用他人研究或文章，都必須標註出處（Citation），換字不代表變成自己的想法。'
    },
    {
      title: '改寫必殺技一：轉換詞性（動詞 ↔ 名詞）',
      color: '#2980B9',
      examples: [
        { en: "Original: Technology has transformed how people communicate.", zh: "原句：科技改變了人們溝通的方式。" },
        { en: "Paraphrase: Technological advances have brought a profound shift in human communication.", zh: "改寫：把動詞 transformed 轉成名詞 a profound shift，communicate 轉成 communication。" }
      ],
      note: '只換同義詞很容易變成「拼湊式抄襲（Patchwriting）」，轉換詞性才能真正換骨架。'
    },
    {
      title: '改寫必殺技二：轉換語態與資訊順序',
      color: '#27AE60',
      examples: [
        { en: "Original: Severe droughts destroyed nearly half of the region's wheat crop.", zh: "原句（主動，原因在前）：嚴重乾旱摧毀了近半小麥作物。" },
        { en: "Paraphrase: Nearly 50% of the region's wheat harvest was wiped out by prolonged drought.", zh: "改寫（被動，結果在前）：將焦點轉向受害作物。" }
      ],
      note: '把「因→果」改成「果→因」、主動改被動、從屬子句改分詞片語，句子立刻煥然一新。'
    },
    {
      title: '改寫必殺技三：具體 ↔ 概括替換',
      color: '#8E44AD',
      examples: [
        { en: "Original: Smartphones, tablets, and laptops dominate modern classrooms.", zh: "原句列舉三樣設備。" },
        { en: "Paraphrase: Portable digital devices have become ubiquitous in today's schools.", zh: "改寫時用上位詞 Portable digital devices 概括，精簡又高階。" }
      ],
      note: '反過來，若原文太抽象，也可以適度換成同等級的具體表達，但不可曲解原意。'
    },
    {
      title: '高效摘要四步驟（Read → Hide → Write → Check）',
      color: '#E67E22',
      examples: [
        { en: "1. Read & mark core claim  2. Close the source  3. Draft in your own words  4. Verify accuracy", zh: "最防抄襲的做法就是「把原文蓋起來寫」，寫完再打開核對有沒有漏掉重點或扭曲原意。" },
        { en: "Starter: The article contends that... / Key findings reveal that...", zh: "摘要開頭點明作者與核心主張，去除個人評論。" }
      ],
      note: '摘要應保持客觀中立，忠實反映原作者意思，不要偷渡自己的立場。'
    },
    {
      title: '哪些字「不該」硬改？',
      color: '#16A085',
      examples: [
        { en: "Keep exact terms: climate change, inflation, DNA, artificial intelligence", zh: "專有名詞、科學術語、數據與年份直接保留，硬改反而變怪。" },
        { en: "Bad swap: global warming → worldwide heating (unnatural)", zh: "硬查同義詞典把專有名詞亂換成不自然的字，是常見扣分雷區。" }
      ],
      note: '改的是「句型骨架與一般敘述詞」，不是把標準術語亂改一通。'
    }
  ],
  mistake: {
    wrong: "Original: Rapid urbanization puts pressure on housing. → Bad paraphrase: Fast urbanization puts stress on housing.",
    right: "Rapid urban growth has strained the availability of affordable housing.",
    why: "只把 Rapid 換成 Fast、pressure 換成 stress，句子結構完全照抄，在學術上仍會被判定為拼湊抄襲；應同時調整動詞與句型結構。"
  },
  remember: '改寫不靠死換同義詞：蓋上原文、換詞性、換語態、換順序；專有名詞別硬改。'
};


window.MINDMAP_DATA['C1-39'] = {
  title: '外交式職場溝通：如何委婉拒絕與給負面回饋',
  center: 'Diplomatic\nWorkplace English',
  core: '在跨國職場說「不」或指出錯誤時，直說太傷和氣、太繞又讓人誤會；善用緩衝語、過去進行式與建設性聚焦，才能堅定又得體。',
  branches: [
    {
      title: '用「過去式／進行式」軟化語氣',
      color: '#D9534F',
      examples: [
        { en: "Direct: We have a problem with your timeline.", zh: "太衝：你的時程表有問題。" },
        { en: "Diplomatic: I was wondering if we might revisit the timeline slightly.", zh: "外交式：我在想我們是不是可以稍微調整一下時程。" }
      ],
      note: 'I was hoping... / I wanted to flag... / Would it be possible to... 是最萬用的職場語氣緩衝器。'
    },
    {
      title: '用「否定＋正面形容詞」取代負面字眼',
      color: '#2980B9',
      examples: [
        { en: "Harsh: Your draft is confusing and unrealistic.", zh: "太刺耳：你的草稿很混亂又不切實際。" },
        { en: "Diplomatic: A few sections aren't quite as clear as they could be, and the target seems a bit ambitious.", zh: "外交式：有幾段還可以更清楚，而目標看起來稍微樂觀了些。" }
      ],
      note: '把 bad / wrong / impossible 換成 not quite ideal / slightly off / somewhat challenging。'
    },
    {
      title: '委婉拒絕請求（先感謝／同理 → 給界線 → 給替代方案）',
      color: '#27AE60',
      examples: [
        { en: "I'd love to help with the pitch, though my plate is completely full this week. Could we loop in Alex?", zh: "我很想幫忙這場提案，但我這週真的滿檔。我們可以請 Alex 加入嗎？" },
        { en: "While I appreciate the offer, we're not in a position to commit right now.", zh: "雖然很感謝提議，但我們目前無法做出承諾。" }
      ],
      note: '明確拒絕卻不傷關係的關鍵是「提供替代方案或時程」（alternative），展現合作誠意。'
    },
    {
      title: '給負面回饋：對事不對人（去「You」化）',
      color: '#8E44AD',
      examples: [
        { en: "Blaming: You forgot to include the Q3 footnotes again.", zh: "指責感：你又忘了放第三季註腳。" },
        { en: "Objective: It looks like the Q3 footnotes were left out — let's add them before sending.", zh: "客觀對事：第三季註腳似乎漏掉了，我們寄出前補上吧。" }
      ],
      note: '用被動語態或 It seems / We 取代指責性的 You，能讓對方專注解決問題而非啟動防禦模式。'
    },
    {
      title: '反對上司或客戶意見（先肯定再轉折）',
      color: '#E67E22',
      examples: [
        { en: "I see where you're coming from; my only reservation is the rollout risk.", zh: "我理解您的出發點；我唯一的顧慮是上線風險。" },
        { en: "That's a strong angle. Another way to look at it might be...", zh: "這是個很好的切入點。另一個看待的角度或許是…" }
      ],
      note: '避免說 Yes, but...（會讓對方覺得前面都是敷衍），改用 Yes, and... 或點出具體的 reservation（顧慮）。'
    },
    {
      title: '委婉但「絕不模糊」的底線表達',
      color: '#16A085',
      examples: [
        { en: "To be candid, we won't be able to absorb any further cost increases.", zh: "坦白說，我們無法再吸收任何進一步的成本上漲。" },
        { en: "I'm afraid that falls outside the scope of our current agreement.", zh: "恐怕這超出了我們目前合約的範圍。" }
      ],
      note: '外交不等於妥協；用 To be candid / I\'m afraid 禮貌開場，但後面的底線條件必須清楚明確。'
    }
  ],
  mistake: {
    wrong: "You are wrong about the budget; we can't do that.",
    right: "I'm afraid the current budget doesn't leave room for that — perhaps we could scale down Phase 1?",
    why: "在跨國職場直接說 You are wrong 會造成強烈衝突；改把限制歸於「客觀預算」，並提出折衷方案，專業又有效。"
  },
  remember: '職場外交四招：過去進行式緩衝、否定加正面詞、去 You 對事不對人、拒絕時順手給替代方案。'
};

window.MINDMAP_DATA['C1-40'] = {
  title: '高階簡報與說服性演說修辭（三段式、對比、反問）',
  center: 'Persuasive\nSpeaking',
  core: '高階簡報不只傳遞資訊，更要打動人心、促成決策；善用三段式排比、鮮明對比與反問句，能讓聽眾記住你的核心主張。',
  branches: [
    {
      title: '三段式法則（Rule of Three）',
      color: '#D9534F',
      examples: [
        { en: "Our new platform is faster to deploy, cheaper to scale, and safer by design.", zh: "我們的新平台部署更快、擴充更省、設計更安全。" },
        { en: "We have three priorities this year: simplify, automate, and delight.", zh: "我們今年有三大優先事項：簡化、自動化、讓客戶驚豔。" }
      ],
      note: '人類大腦對「三個一組」的資訊最有節奏感與記憶點，常用於開場預告與結尾金句。'
    },
    {
      title: '鮮明對比（Antithesis / Contrast）',
      color: '#2980B9',
      examples: [
        { en: "This isn't a cost center; it's a growth engine.", zh: "這不是成本中心，而是成長引擎。" },
        { en: "Don't ask how much innovation costs — ask what standing still will cost us.", zh: "別問創新要花多少錢——要問原地踏步會讓我們付出什麼代價。" }
      ],
      note: '用「Not A, but B」結構打破聽眾既有框架，一秒製造記憶爆點。'
    },
    {
      title: '修辭反問（Rhetorical Questions）',
      color: '#27AE60',
      examples: [
        { en: "Can we really afford to wait until competitors define the standard?", zh: "我們真的承擔得起等到對手制定標準嗎？" },
        { en: "So what does this shift mean for our customers? Let's look at the numbers.", zh: "那麼這個轉變對顧客意味著什麼？我們來看數據。" }
      ],
      note: '反問不需要聽眾回答，問完刻意「停頓兩秒」，能瞬間把走神的聽眾拉回現場。'
    },
    {
      title: '說故事開場與數據人性化',
      color: '#8E44AD',
      examples: [
        { en: "Before we look at the spreadsheet, let me tell you about one frustrated customer.", zh: "看試算表之前，讓我先講一位感到挫折的顧客的故事。" },
        { en: "A 12-second delay sounds tiny — until you multiply it by two million daily logins.", zh: "12 秒延遲聽起來微不足道——直到你乘以每天兩百萬次登入。" }
      ],
      note: '把冰冷數據翻譯成「聽眾有感的尺度」（規模、時間或真實人物），說服力倍增。'
    },
    {
      title: '清晰路標與掌控節奏（Signposting）',
      color: '#E67E22',
      examples: [
        { en: "That brings us to the heart of the matter: execution.", zh: "這就帶我們來到問題的核心：執行力。" },
        { en: "If you remember only one slide today, make it this one.", zh: "如果今天你只記住一張投影片，就是這一張。" }
      ],
      note: '路標句能讓聽眾隨時知道「現在講到哪、為什麼重要」，不致迷失在細節裡。'
    },
    {
      title: '有力的行動呼籲（Call to Action）',
      color: '#16A085',
      examples: [
        { en: "So here is my ask today: approve the pilot so we can test it by June.", zh: "所以我今天的請求很明確：核准試辦計畫，讓我們在六月前完成測試。" },
        { en: "The tools are ready. The market is ready. Now it's our turn to lead.", zh: "工具就緒、市場就緒，現在輪到我們領航。" }
      ],
      note: '高階簡報絕不用 That\'s all, thank you 草草結束，要以具體的「下一步請求」或金句收尾。'
    }
  ],
  mistake: {
    wrong: "Okay, that's all for my presentation. Any questions?",
    right: "To wrap up, approving this pilot cuts onboarding time in half — I'd love to hear your thoughts and questions.",
    why: "That's all 顯得平淡且錯失最後強調主旨的黃金十秒；收尾應先一句重申核心價值或行動呼籲，再開放提問。"
  },
  remember: '演說修辭三寶：三段排比有節奏、Not A but B 造對比、反問停頓兩秒抓專注，結尾必給行動呼籲。'
};

window.MINDMAP_DATA['C1-41'] = {
  title: '危機處理與對外聲明英文',
  center: 'Crisis\nCommunication',
  core: '面對資安外洩、服務中斷或公關風波時，對外聲明必須兼顧「迅速透明、展現同理、承擔責任、給出解方」四大原則。',
  branches: [
    {
      title: '第一時間確認與致歉（Acknowledge）',
      color: '#D9534F',
      examples: [
        { en: "We are aware of the service disruption and sincerely apologize for the inconvenience.", zh: "我們已知悉這起服務中斷事件，並對造成的不便致上誠摯歉意。" },
        { en: "We deeply regret the distress this incident has caused our customers.", zh: "我們對此次事件帶給顧客的困擾深感遺憾。" }
      ],
      note: '避免用敷衍的「假道歉」（If anyone was offended...），應直接承認事實並展現誠意。'
    },
    {
      title: '清楚交代現況與影響範圍（Transparency）',
      color: '#2980B9',
      examples: [
        { en: "Preliminary findings indicate that unauthorized access was limited to billing emails.", zh: "初步調查顯示，未經授權的存取僅限於帳單電子郵件。" },
        { en: "No payment credentials or passwords were compromised.", zh: "沒有任何付款憑證或密碼遭到外洩／危及。" }
      ],
      note: '只說「已查證的事實」（confirmed / preliminary findings），不確定就說 under investigation，絕不胡亂臆測。'
    },
    {
      title: '說明即時止血措施（Immediate Action）',
      color: '#27AE60',
      examples: [
        { en: "Our engineering team immediately isolated the affected servers and patched the vulnerability.", zh: "我們的工程團隊立即隔離了受影響伺服器並修補漏洞。" },
        { en: "We have engaged independent cybersecurity experts to conduct a full forensic audit.", zh: "我們已委請獨立資安專家進行全面鑑識稽核。" }
      ],
      note: '高頻危機動詞：contain（控制防擴散）、isolate（隔離）、patch（修補）、mitigate（減輕損害）、restore（恢復）。'
    },
    {
      title: '告知受影響者的保護步驟與補償',
      color: '#8E44AD',
      examples: [
        { en: "As a precaution, we advise all users to reset their passwords immediately.", zh: "為審慎起見，我們建議所有用戶立即重設密碼。" },
        { en: "Affected subscribers will automatically receive a full credit for this month.", zh: "受影響的訂閱戶將自動獲得本月全額費用折抵。" }
      ],
      note: '告訴用戶「他們現在該做什麼、能獲得什麼協助」，能大幅降低焦慮與客訴量。'
    },
    {
      title: '承諾長期預防與更新時程（Accountability）',
      color: '#E67E22',
      examples: [
        { en: "We are overhauling our QA protocols to ensure this does not recur.", zh: "我們正全面檢修品管流程，確保此事不再重演。" },
        { en: "We will provide our next status update by 5:00 PM UTC.", zh: "我們將於世界標準時間下午五點提供下一次進度更新。" }
      ],
      note: '給出「明確的下次更新時間」比空泛的 as soon as possible 更能安撫外界。'
    },
    {
      title: '回應媒體與敏感提問（Bridging 技巧）',
      color: '#16A085',
      examples: [
        { en: "I can't speculate on ongoing legal proceedings, but what I can confirm is...", zh: "我無法對進行中的法律程序多作臆測，但我能確認的是…" },
        { en: "Our top priority right now is supporting the families affected.", zh: "我們此刻的首要之務是支援受影響的家庭。" }
      ],
      note: '切忌說冷冰冰的 No comment（聽起來像心虛掩蓋），改用說明為何無法評論＋把話題橋接回核心行動。'
    }
  ],
  mistake: {
    wrong: "We are sorry if you felt inconvenienced by our small server problem.",
    right: "We sincerely apologize for the disruption caused by today's server outage.",
    why: "「if you felt...」聽起來像在推卸責任、怪罪用戶太敏感，而 small problem 則有淡化災情之嫌，容易引發二次公關危機。"
  },
  remember: '危機聲明四步驟：誠懇致歉不卸責 → 說明已查證範圍 → 列出止血與補償 → 給出下次更新時間。'
};

window.MINDMAP_DATA['C1-42'] = {
  title: '文獻回顧與引用句型（According to / X contends that）',
  center: 'Citing Sources &\nLiterature Review',
  core: '學術引用不只是貼上一堆人名年份；透過選擇不同的「引述動詞」，你能精準傳達原作者的立場強度，以及你自己對該文獻的態度。',
  branches: [
    {
      title: '中性客觀引述（陳述研究內容）',
      color: '#D9534F',
      examples: [
        { en: "Chen (2024) examines the link between urban greenery and cooling.", zh: "Chen（2024）檢視了都市綠化與降溫之間的關聯。" },
        { en: "As noted by Patel (2022), baseline measurements vary across regions.", zh: "誠如 Patel（2022）所指出，基準測量值因地區而異。" }
      ],
      note: '中性動詞：observe / note / report / examine / investigate / outline / describe。'
    },
    {
      title: '強力主張引述（作者提出鮮明論點）',
      color: '#2980B9',
      examples: [
        { en: "Krugman contends that austerity measures prolong economic downturns.", zh: "Krugman 主張樽節措施會延長經濟衰退。" },
        { en: "Lee and Wu (2023) demonstrate that early coding aids spatial reasoning.", zh: "Lee 與 Wu（2023）證明／展示了早期程式學習有助於空間推理。" }
      ],
      note: '強力動詞：argue / contend / assert / maintain / demonstrate / establish（demonstrate 代表你認同其證據力）。'
    },
    {
      title: '保留或質疑性引述（作者推測／你持保留）',
      color: '#27AE60',
      examples: [
        { en: "Early papers claimed that multitasking improves efficiency, yet later trials disagreed.", zh: "早期論文「聲稱」多工能提升效率，但後續試驗並不認同。" },
        { en: "The author speculates that cultural norms may explain the gap.", zh: "作者「推測」文化規範或許能解釋這項落差。" }
      ],
      note: 'claim / allege 往往暗示「說法未經完全證實或你打算接下來反駁」；speculate / hypothesize 表推測。'
    },
    {
      title: '綜合多篇文獻：共識與分歧（Synthesis）',
      color: '#8E44AD',
      examples: [
        { en: "There is broad consensus among scholars that early literacy is pivotal (Lin, 2021; Park, 2023).", zh: "學界普遍共識認為早期識字教育至關重要。" },
        { en: "While Kim (2020) emphasizes supply shocks, Lopez (2022) attributes inflation to demand.", zh: "Kim 強調供給衝擊，而 Lopez 則將通膨歸因於需求。" }
      ],
      note: '文獻回顧最忌「流水帳」（A 說… B 說… C 說…），必須把文獻分組比較「誰同意誰、誰反對誰」。'
    },
    {
      title: '指出研究缺口（引出自己的研究價值）',
      color: '#E67E22',
      examples: [
        { en: "However, scant attention has been paid to mid-sized family businesses.", zh: "然而，針對中型家族企業的研究卻極少受到關注。" },
        { en: "Existing literature largely overlooks the long-term psychological toll.", zh: "現有文獻很大程度上忽略了長期的心理代價。" }
      ],
      note: '點出缺口（gap）常用：remains underexplored / little is known about / few studies have addressed...。'
    },
    {
      title: '文內引用時態與格式提醒',
      color: '#16A085',
      examples: [
        { en: "Author-prominent: Tan (2023) argues that... (強調學者本身)", zh: "資訊焦點在「學者」時，人名當主詞（現在簡單式最常見）。" },
        { en: "Info-prominent: Sleep deprivation impairs memory (Tan, 2023). (強調發現本身)", zh: "資訊焦點在「研究內容」時，出處放句尾括號內。" }
      ],
      note: '引述普遍觀點常用現在式（argues / shows）；描述特定實驗過程則用過去式（conducted / surveyed）。'
    }
  ],
  mistake: {
    wrong: "According to Smith (2023), he states that carbon taxes reduce emissions.",
    right: "According to Smith (2023), carbon taxes reduce emissions. / Smith (2023) states that carbon taxes reduce emissions.",
    why: "According to... 和 he states that 語意重複，兩者只能二選一，不可同時寫在同一句裡。"
  },
  remember: 'According to 不配 states that；中性用 note、主張用 contend、打算反駁用 claim，文獻回顧重「綜合對比」而非流水帳。'
};

window.MINDMAP_DATA['C1-43'] = {
  title: '讓句子更簡潔有力：刪除冗字（Conciseness）',
  center: 'Writing\nConcisely',
  core: '好英文不是字數越多越高級，而是「每個字都必須負重」；砍掉空洞墊字、重複語意與冗長片語，句子立刻變得犀利有力。',
  branches: [
    {
      title: '砍掉冗長介系詞片語（換成一個字）',
      color: '#D9534F',
      examples: [
        { en: "due to the fact that → because · in order to → to", zh: "因為／為了（四個字變一個字！）" },
        { en: "at this point in time → now · in the event that → if", zh: "現在／如果" }
      ],
      note: '其他常見冗語：in spite of the fact that → although；for the purpose of → for；a large number of → many。'
    },
    {
      title: '消滅語意重複（Redundancies）',
      color: '#2980B9',
      examples: [
        { en: "past history → history · advance planning → planning", zh: "歷史本來就是過去的；規劃本來就是提前的。" },
        { en: "collaborate together → collaborate · final outcome → outcome", zh: "合作本來就是一起；結果本來就是最終的。" }
      ],
      note: '其他常犯重複：free gift、unexpected surprise、basic fundamentals、completely unanimous、repeat again。'
    },
    {
      title: '拆除「殭屍名詞」（還原成有力動詞）',
      color: '#27AE60',
      examples: [
        { en: "Wordy: The team conducted a thorough review of the budget.", zh: "囉嗦：團隊對預算進行了徹底的審查。" },
        { en: "Concise: The team thoroughly reviewed the budget.", zh: "俐落：團隊徹底審查了預算。" }
      ],
      note: 'make a recommendation → recommend；reach a decision → decide；give consideration to → consider。'
    },
    {
      title: '刪去空洞開頭（There is / It is... that）',
      color: '#8E44AD',
      examples: [
        { en: "Wordy: There are many factors that influence consumer trust.", zh: "鬆散：有許多因素會影響消費者信任。" },
        { en: "Concise: Many factors influence consumer trust.", zh: "緊湊：許多因素會影響消費者信任。" }
      ],
      note: '除非要刻意做分裂句強調，否則能直接讓真正主角當主詞＋動詞，就別用 There is / It is 墊場。'
    },
    {
      title: '把冗長關係子句壓縮成形容詞或分詞',
      color: '#E67E22',
      examples: [
        { en: "Wordy: Employees who are working in the Taipei office need new badges.", zh: "偏長：在台北辦公室工作的員工需要新識別證。" },
        { en: "Concise: Employees in the Taipei office need new badges.", zh: "精簡：直接刪掉 who are working，意思完全不減。" }
      ],
      note: '同理：a report that was published yesterday → a report published yesterday。'
    },
    {
      title: '刪除毫無資訊量的「填充副詞」',
      color: '#16A085',
      examples: [
        { en: "Wordy: Basically, the app actually needs to be quite significantly faster.", zh: "充滿口語雜訊：basically / actually / quite 幾乎毫無意義。" },
        { en: "Concise: The app must run significantly faster.", zh: "乾淨俐落，每個字都有重量。" }
      ],
      note: '完稿潤飾時搜尋並檢視 really、very、actually、basically、literally、in terms of，砍掉八成文章立刻變神清氣爽。'
    }
  ],
  mistake: {
    wrong: "Due to the fact that we need to cooperate together, let's return back to the main point.",
    right: "Because we need to cooperate, let's return to the main point.",
    why: "這句連踩三個冗字雷：due to the fact that（＝because）、cooperate together（重複）、return back（重複）。"
  },
  remember: '修稿四刀：砍冗片語（in order to→to）、刪重複（return back→return）、救回動詞、清掉 There is 與填充副詞。'
};

window.MINDMAP_DATA['C1-44'] = {
  title: '書評、影評與深度評論寫作',
  center: 'Critical\nReviews',
  core: '高階評論（Review）不是劇情流水帳或「超好看／超難看」的個人感想，而是結合簡要背景、多維度分析與精準評價的品味展現。',
  branches: [
    {
      title: '評論黃金四段架構',
      color: '#D9534F',
      examples: [
        { en: "1. Hook & Context → 2. Brief Synopsis (no spoilers!) → 3. Critical Analysis → 4. Verdict", zh: "吸睛開場＋作品背景 → 極簡劇情／主旨（不暴雷）→ 多角度優缺點剖析 → 總評與推薦對象。" },
        { en: "Keep the plot summary under 20% of the entire review.", zh: "劇情簡介絕對不超過全文兩成，重點在你的「觀點與拆解」。" }
      ],
      note: '描述電影或書中情節一律使用「現在簡單式」（Literary Present Tense）：The protagonist discovers...。'
    },
    {
      title: '評價敘事與節奏（Plot & Pacing）',
      color: '#2980B9',
      examples: [
        { en: "The thriller maintains relentless pacing from the opening scene.", zh: "這部驚悚片從開場就維持緊湊得令人喘不過氣的節奏。" },
        { en: "While the premise is gripping, the third act feels rushed and contrived.", zh: "雖然故事前提扣人心弦，但第三幕顯得倉促且刻意做作。" }
      ],
      note: '好評詞：gripping（扣人心弦）、compelling（引人入勝）、nuanced（細膩）；負評詞：predictable（老套）、plodding（拖沓）、contrived（刻意牽強）。'
    },
    {
      title: '評價演技、文筆與視聽美學',
      color: '#27AE60',
      examples: [
        { en: "Her understated performance anchors the entire film.", zh: "她內斂克制的演技撐起了整部電影。" },
        { en: "The author's prose is lucid, witty, and refreshingly free of jargon.", zh: "作者的文筆清晰幽默，且令人耳目一新地沒有堆砌術語。" }
      ],
      note: 'cinematography（攝影美學）、evocative（能喚起畫面與情感的）、thought-provoking（發人深省的）、heavy-handed（說教生硬的）。'
    },
    {
      title: '平衡褒貶（讓評論更有公信力）',
      color: '#8E44AD',
      examples: [
        { en: "For all its visual splendor, the film lacks emotional resonance.", zh: "儘管視覺華麗，這部電影卻缺乏情感共鳴。" },
        { en: "Flawed though it may be, the book sparks an urgent conversation.", zh: "儘管有所瑕疵，這本書仍激發了一場迫切的討論。" }
      ],
      note: '一邊稱讚一邊點出美中不足（或反過來），遠比一面倒吹捧或謾罵更有專業評論家風範。'
    },
    {
      title: '用具體細節佐證評價（Show, don\'t just tell）',
      color: '#E67E22',
      examples: [
        { en: "Weak: The soundtrack was amazing and very emotional.", zh: "空泛：配樂很棒很有感情。" },
        { en: "Strong: The sparse cello score mirrors the protagonist's growing isolation.", zh: "具體有力：稀疏的大提琴配樂映照出主角日益加深的孤立感。" }
      ],
      note: '每個評價詞後面，最好都能跟上一個具體的場景、手法或章節作為證據。'
    },
    {
      title: '結尾總評與推薦對象（Verdict）',
      color: '#16A085',
      examples: [
        { en: "All in all, it is a must-read for anyone intrigued by behavioral economics.", zh: "總而言之，對行為經濟學感興趣的人絕對必讀。" },
        { en: "Viewers seeking fast-paced action may be disappointed, yet fans of slow-burn drama will be rewarded.", zh: "追求快節奏動作片的觀眾可能會失望，但喜愛慢熱劇情片的影迷會大呼過癮。" }
      ],
      note: '點出「適合誰看、不適合誰看」，是最貼心也最成熟的評論收尾。'
    }
  ],
  mistake: {
    wrong: "In the movie, the hero traveled to Mars and found an ancient signal.",
    right: "In the movie, the hero travels to Mars and discovers an ancient signal.",
    why: "寫影評或書評描述作品情節時，英文慣例使用「現在簡單式」（文學現在式），因為每次翻開書或播放電影，情節都在當下發生。"
  },
  remember: '劇情簡介不超過兩成、一律用現在簡單式；評價要褒貶平衡配細節，結尾點名推薦給誰。'
};

window.MINDMAP_DATA['C1-45'] = {
  title: '演講斷句（Chunking）與停頓節奏',
  center: 'Chunking &\nPacing',
  core: '母語者聽起來從容有權威，關鍵不在講得多快，而在於把長句切成有意義的「意群」（Chunks），並在關鍵點刻意停頓。',
  branches: [
    {
      title: '什麼是意群（Thought Groups / Chunks）？',
      color: '#D9534F',
      examples: [
        { en: "If we want to grow sustainably, / we must rethink / how we design our products.", zh: "斜線（/）就是換氣與微小停頓點，一個意群約 3～7 個字。" },
        { en: "Bad chunking: If we want to / grow sustainably we / must rethink how...", zh: "在錯誤的地方亂斷氣，會讓聽眾大腦瞬間卡住。" }
      ],
      note: '意群之間換氣，意群內部則連成一氣（像一個長單字），這就是流暢度（Fluency）的真相。'
    },
    {
      title: '自然斷句的黃金邊界',
      color: '#2980B9',
      examples: [
        { en: "Punctuation & clauses: Although costs rose, / revenue still hit a record.", zh: "標點符號、連接詞（and / but / although / because）前面都是天然斷點。" },
        { en: "Long subjects: The team responsible for Asia-Pacific sales / exceeded every target.", zh: "主詞很長時，在主要動詞前面做一個輕微停頓，聽眾立刻抓到主幹。" }
      ],
      note: '介系詞片語（in the long run / on the other hand）與插入語前後，也應獨立成一個意群。'
    },
    {
      title: '每個意群只給「一個」核心重音（Focus Word）',
      color: '#27AE60',
      examples: [
        { en: "Our MAIN goal / is to cut ERRORS / by FIFTY percent.", zh: "每個意群只突出最關鍵的實詞（名詞、動詞、數字、對比詞）。" },
        { en: "Stressing EVERY word makes NONE of them stand out.", zh: "如果每個字都唸得一樣重，聽眾反而抓不到重點。" }
      ],
      note: '功能詞（the / to / of / is / by）輕快滑過，把音量與音高留給該意群的核心字。'
    },
    {
      title: '刻意停頓的三大威力（Power Pauses）',
      color: '#8E44AD',
      examples: [
        { en: "Before a key number: The result? [pause 1.5s] A 40% jump in retention.", zh: "在關鍵數字或答案「之前」停頓，製造懸念。" },
        { en: "After a big claim: Trust takes years to build — and seconds to lose. [pause 2s]", zh: "在金句「之後」停頓，給聽眾兩秒消化吸收。" }
      ],
      note: '沉默不是冷場，而是自信與權威的展現；停頓同時也能取代尷尬的 um / uh / like。'
    },
    {
      title: '語速變化（快慢交錯製造張力）',
      color: '#E67E22',
      examples: [
        { en: "Background info → slightly brisker pace (穩健略快)", zh: "鋪陳背景與次要細節時，語速可以自然流暢地帶過。" },
        { en: "Core thesis / conclusion → noticeably slower & clearer (放慢加重)", zh: "講到核心結論、數據或行動呼籲時，刻意放慢 20% 並字字清晰。" }
      ],
      note: '像音樂有快板與慢板，固定單一語速唸到底最容易讓聽眾催眠。'
    },
    {
      title: '演講稿標記練習法（實際操作）',
      color: '#16A085',
      examples: [
        { en: "Mark / for short pause, // for long pause, and CAPS for stress words.", zh: "在講稿上畫斜線與大寫重音，上台前大聲朗讀三遍。" },
        { en: "Today, / I want to share ONE shift // that changed how we WORK.", zh: "照著記號練，緊張時也不會失控越講越快。" }
      ],
      note: '人一緊張就會不自覺加速；把停頓點「視覺化」寫進講稿是最有效的防呆機制。'
    }
  ],
  mistake: {
    wrong: "Speaking as fast as possible without pausing to sound fluent.",
    right: "Speaking in clear 3-to-7-word chunks with deliberate pauses at key transitions.",
    why: "許多學習者誤以為「講得越快越像母語者」，其實沒有斷句的連珠炮只會讓聽眾吃力；真正的流暢是「意群內部連貫、意群之間從容停頓」。"
  },
  remember: '3 到 7 字切意群，每群只凸一個重音字；金句前後停兩秒，消滅 um/uh 顯權威。'
};

window.MINDMAP_DATA['C1-46'] = {
  title: '語調傳達態度：禮貌、懷疑與驚訝',
  center: 'Attitudinal\nIntonation',
  core: '在英文裡，同樣一句話換個語調，意思可以從「誠懇讚美」變成「冷嘲熱諷」；聽懂並控制語調起伏，才能精準傳達態度。',
  branches: [
    {
      title: '高降調（High Fall）vs. 低降調（Low Fall）',
      color: '#D9534F',
      examples: [
        { en: "High Fall: \"That's BRILliant!\" ↘ (高音起、大幅下降 → 真誠熱情)", zh: "音域寬、落差大，表達真心興奮、認同與友善。" },
        { en: "Low Fall / Flat: \"That's brilliant.\" → (音調平低 → 敷衍、冷淡甚至反諷)", zh: "音調太扁平，就算用正面字眼也會被聽成「沒興趣」或「酸溜溜」。" }
      ],
      note: '台灣學習者講英文常音域偏平，容易不小心被歐美同事誤以為態度冷淡或不開心。'
    },
    {
      title: '降升調（Fall-Rise ↘↗）：保留、委婉不同意',
      color: '#2980B9',
      examples: [
        { en: "\"It's an INteresting idea...\" ↘↗ (話中有話：點子有趣，但我其實有保留)", zh: "句尾先降再微微上揚，暗示「還沒說完／還有個但是（but...）」。" },
        { en: "\"Well, I THINK so...\" ↘↗ (我不太確定)", zh: "比直接說 No 禮貌得多，英美職場超高頻的委婉訊號。" }
      ],
      note: '聽到母語者用降升調說 Sure... 或 Interesting...，千萬別以為他完全同意，要立刻追問他的顧慮！'
    },
    {
      title: '升調（Rise ↗）：禮貌請求與開放友善',
      color: '#27AE60',
      examples: [
        { en: "\"Could you send that over by FIVE?\" ↗ (親切禮貌請求)", zh: "句尾柔和上揚，讓要求聽起來像商量而非命令。" },
        { en: "\"Excuse ME?\" ↗ (請問／請再說一次？) vs. \"Excuse ME!\" ↘ (你擋路了／你在說什麼鬼！)", zh: "光靠升降調就能把禮貌變成發火。" }
      ],
      note: 'Wh- 疑問句通常用降調，但若想表達特別親切、關懷（What\'s your name? ↗）或請對方重複，會改用升調。'
    },
    {
      title: '附加問句（Question Tags）：真問還是確認？',
      color: '#8E44AD',
      examples: [
        { en: "Rising tag ↗: \"You locked the door, DIDN'T you?\" ↗ (我真的不確定，問你確認)", zh: "尾巴上揚＝真的在發問。" },
        { en: "Falling tag ↘: \"It's freezing today, ISN'T it?\" ↘ (我確定很冷，只是找你附和)", zh: "尾巴下降＝心裡有答案，只是寒暄或強勢確認。" }
      ],
      note: '會議中想拉攏共識用降調 tag；真的沒把握怕出錯用升調 tag。'
    },
    {
      title: '驚訝與難以置信（Echo Questions 回聲問句）',
      color: '#E67E22',
      examples: [
        { en: "\"They cancelled the WHOLE project?!\" ↗ (極高升調 → 震驚不敢相信)", zh: "重複對方的關鍵字並把音高拉到最高，表達驚訝或懷疑。" },
        { en: "\"You paid HOW much for a coffee?!\" ↗", zh: "把疑問詞重讀並拉高，戲劇張力十足。" }
      ],
      note: '日常對話中極常出現，用來即時反應情緒與確認驚人資訊。'
    },
    {
      title: '避開「無意間的句尾上揚」（Uptalk）',
      color: '#16A085',
      examples: [
        { en: "Uncertain: \"So our Q3 revenue grew by 12%↗ and we expanded to Japan↗...\"", zh: "陳述事實時每句尾巴都上揚，會聽起來像在求認可、缺乏自信。" },
        { en: "Confident: \"Our Q3 revenue grew by 12%↘, and we expanded to Japan↘.\"", zh: "簡報宣告結論與數據時，務必用果斷的降調收尾。" }
      ],
      note: '陳述重要結論與決策時，穩穩把尾音「降下來」，專業權威感立刻到位。'
    }
  ],
  mistake: {
    wrong: "Saying \"Thank you\" or \"Great job\" in a flat, monotone pitch.",
    right: "Using a clear high-to-low pitch glide on the stressed syllable (\"GREAT job!\" ↘).",
    why: "英文高度依賴音高起伏傳達真誠度；若用平調唸正面讚美，母語者很容易解讀成敷衍、疲憊或反諷。"
  },
  remember: '高降調表真誠熱情、降升調藏著「但是」、升調表禮貌或真問；簡報下結論尾巴要穩穩降下來。'
};

window.MINDMAP_DATA['C1-47'] = {
  title: '高階易誤讀外來與學術字（epitome、hyperbole、chaos）',
  center: 'Tricky Academic\nPronunciation',
  core: '許多高階英文單字源自希臘文、法文或拉丁文，拼字與發音規則和一般英文大不相同；提前掃雷，上台簡報才不會卡詞尷尬。',
  branches: [
    {
      title: '希臘字源字尾 -e 竟然要發音！',
      color: '#D9534F',
      examples: [
        { en: "epitome /ɪˈpɪt.ə.mi/ (典範、縮影) — 四音節，不是 epi-tome！", zh: "She is the epitome of calm leadership." },
        { en: "hyperbole /haɪˈpɜːr.bə.li/ (誇飾法) — 四音節，不是 hyper-bowl！", zh: "His speech was full of political hyperbole." }
      ],
      note: '同家族：catastrophe /kəˈtæs.trə.fi/（災難）、apostrophe /əˈpɒs.trə.fi/（撇號）、recipe /ˈres.ə.pi/。'
    },
    {
      title: '希臘字源 ch 唸 /k/（不是 /tʃ/）',
      color: '#2980B9',
      examples: [
        { en: "chaos /ˈkeɪ.ɒs/ (混亂) · archive /ˈɑːr.kaɪv/ (檔案庫)", zh: "注意 chaos 重音在第一音節 /keɪ/，不是「超斯」。" },
        { en: "hierarchy /ˈhaɪə.rɑːr.ki/ (階層制度) · paradigm /ˈpær.ə.daɪm/ (典範)", zh: "paradigm 的字尾 g 不發音，唸 /daɪm/！" }
      ],
      note: '同類：anarchy（無政府狀態）、epoch（時代 /ˈep.ək/ 或 /ˈiː.pɒk/）、dichotomy（二分法 /daɪˈkɒt.ə.mi/）。'
    },
    {
      title: '法文借字：字尾子音常不發音',
      color: '#27AE60',
      examples: [
        { en: "rapport /ræˈpɔːr/ (融洽關係) · debut /deɪˈbjuː/ (首次亮相)", zh: "兩字字尾的 t 都不發音！" },
        { en: "faux pas /ˌfoʊ ˈpɑː/ (失禮舉動) · coup /kuː/ (政變／妙舉)", zh: "faux pas 的 x 與 s 都不發音；coup 的 p 不發音。" }
      ],
      note: '商務常見：entrepreneur /ˌɒn.trə.prəˈnɜːr/（企業家）、liaison /liˈeɪ.zɒn/（聯絡人）、cliché /kliːˈʃeɪ/（陳腔濫調）。'
    },
    {
      title: '藏著「隱形不發音字母」的高頻學術字',
      color: '#8E44AD',
      examples: [
        { en: "subtle /ˈsʌt.əl/ (微妙的，b 不發音) · debt /det/ (債務，b 不發音)", zh: "There is a subtle difference between the two clauses." },
        { en: "indict /ɪnˈdaɪt/ (起訴，c 不發音) · gauge /ɡeɪdʒ/ (衡量，u 不發音)", zh: "indict 唸起來跟 in-DITE 一樣；gauge 跟 page 押韻！" }
      ],
      note: '還有：albeit /ɔːlˈbiː.ɪt/（儘管）、colonel /ˈkɜːr.nəl/（上校）、corps /kɔːr/（兵團／機構）。'
    },
    {
      title: '容易唸錯重音或母音的學術／商務字',
      color: '#E67E22',
      examples: [
        { en: "caveat /ˈkæv.i.æt/ (但書、警示) · ubiquitous /juːˈbɪk.wɪ.təs/ (無所不在)", zh: "caveat 重音在第一音節，唸三音節 KAV-ee-at。" },
        { en: "epitomize /ɪˈpɪt.ə.maɪz/ · poignant /ˈpɔɪn.jənt/ (令人心酸的，g 不發音)", zh: "poignant 唸 POY-nyənt，千萬別把 g 唸出來。" }
      ],
      note: '商務必查：niche（美 /nɪtʃ/ 或 /niːʃ/）、cache（/kæʃ/，跟 cash 同音）、status（美 /ˈstæt.əs/ 或 /ˈsteɪ.təs/）。'
    },
    {
      title: '避免「看字唸音」的自救習慣',
      color: '#16A085',
      examples: [
        { en: "Always check audio on Cambridge / Merriam-Webster before presenting.", zh: "簡報前凡是「只在書上看過、從沒聽人唸過」的字，一律先查字典聽發音。" },
        { en: "Watch out for: determine /dɪˈtɜːr.mɪn/ (不是 de-ter-MINE!)", zh: "determine、examine、genuine 結尾都是短音 /ɪn/，不是 /aɪn/。" }
      ],
      note: '越是閱讀量大的高階學習者，越容易「看懂卻唸錯」——養成聽音查字習慣就能完美避坑。'
    }
  ],
  mistake: {
    wrong: "Pronouncing 'epitome' as /ˈep.ɪ.toʊm/ or 'gauge' as /ɡɔːdʒ/.",
    right: "epitome = /ɪˈpɪt.ə.mi/ (eh-PIT-uh-mee); gauge = /ɡeɪdʒ/ (rhymes with page).",
    why: "epitome 源自希臘文，字尾 e 必須發音成 /i/；gauge 的 au 唸長音 /eɪ/，與 page、stage 押韻。"
  },
  remember: '希臘字尾 -e 要唸（epitome / hyperbole）；法文字尾子音常靜音（rapport / debut）；paradigm 沒 g、gauge 押韻 page。'
};

window.MINDMAP_DATA['C1-48'] = {
  title: '連音進階：插入音 /w/ 與 /j/（go_away、see_it）',
  center: 'Intrusion &\nLinking /r/',
  core: '當一個字以母音結尾、下一個字又以母音開頭時，母語者不會生硬斷開，而是順著嘴型自然滑入 /w/、/j/ 或 /r/ 音，聽起來如絲綢般順滑。',
  branches: [
    {
      title: '圓唇母音結尾 → 自然滑入 /w/',
      color: '#D9534F',
      examples: [
        { en: "go_away → /ɡoʊ‿w‿əˈweɪ/ · do_it → /duː‿w‿ɪt/", zh: "前字結尾是 /uː/、/oʊ/、/aʊ/（嘴唇圓嘟嘟），順勢滑出輕微 /w/。" },
        { en: "how_are you → /haʊ‿w‿ɑːr juː/ · too_early → /tuː‿w‿ˈɜːr.li/", zh: "不是刻意唸出重重的 W，而是嘴唇從圓轉開的自然滑音。" }
      ],
      note: '口訣：圓唇接母音，中間滑個輕 /w/（go_on、who_is、now_and then）。'
    },
    {
      title: '扁唇高母音結尾 → 自然滑入 /j/（y 音）',
      color: '#2980B9',
      examples: [
        { en: "see_it → /siː‿j‿ɪt/ · the_end → /ðiː‿j‿end/", zh: "前字結尾是 /iː/、/eɪ/、/aɪ/、/ɔɪ/（嘴角向兩旁微拉），自然滑出輕 /j/。" },
        { en: "I_agree → /aɪ‿j‿əˈɡriː/ · stay_up → /steɪ‿j‿ʌp/", zh: "聽起來像 I-yagree、see-yit，所以連音時聽力才不會以為多了一個字。" }
      ],
      note: '這也是為什麼 the 接母音開頭字要唸 /ðiː/ 並滑出 /j/（the_apple → /ðiː‿j‿ˈæp.əl/）。'
    },
    {
      title: '連音 /r/（Linking /r/）：英澳口音關鍵',
      color: '#27AE60',
      examples: [
        { en: "far_away → /fɑːr‿əˈweɪ/ · for_a while → /fər‿ə waɪl/", zh: "非捲舌口音（英式／澳式）平常字尾 r 不發音，但後面接母音時 r 會復活連起來！" },
        { en: "here_is → /hɪər‿ɪz/ · four_o'clock → /fɔːr‿əˈklɒk/", zh: "美式本來就有捲舌 r，連音時 r 直接充當下一個音節的起頭。" }
      ],
      note: '聽懂英式 Linking /r/ 能大幅提升 IELTS 與 BBC 新聞聽力理解度。'
    },
    {
      title: '插入 /r/（Intrusive /r/）：英澳口音進階現象',
      color: '#8E44AD',
      examples: [
        { en: "law_and order → /lɔː‿r‿ənd ˈɔː.də/ · idea_of → /aɪˈdɪə‿r‿əv/", zh: "就算拼字裡根本沒有 r，某些英澳母語者在 /ə/、/ɔː/、/ɑː/ 接母音時也會自然插入 /r/。" },
        { en: "media_attention → /ˈmiː.di.ə‿r‿əˈten.ʃən/", zh: "學習者不必強迫自己模仿插入 /r/，但一定要「聽得懂」，別誤以為講者多唸了 r 字！" }
      ],
      note: '常見於英式、澳式與紐西蘭英語；美式英語一般不出現 Intrusive /r/。'
    },
    {
      title: '什麼時候「不要」連音？（刻意強調停頓）',
      color: '#E67E22',
      examples: [
        { en: "I said NO | action, not SLOW action.", zh: "需要強烈對比或精準區分字界時，會用微小的喉塞音斷開（glottal stop）。" },
        { en: "an aim vs. a name (靠微弱停頓與送氣區分)", zh: "跨意群（有斜線停頓）的地方不連音，只在「同一意群內」連音。" }
      ],
      note: '連音只發生在「同一意群內部」，切記不要為了連音把該停頓的句界黏成一團。'
    },
    {
      title: '對聽力與口說的雙重紅利',
      color: '#16A085',
      examples: [
        { en: "Why did you go_out? → 聽起來像 go-wout", zh: "懂了插入音，聽母語者高速連講時，大腦能自動還原成兩個字。" },
        { en: "She_always tries to_explain → she-yalways / to-wexplain", zh: "口說加上輕微滑音，氣流不會卡住，唸長句輕鬆很多。" }
      ],
      note: '練習祕訣：用慢速誇張滑過 /w/ 與 /j/ 唸三次，再恢復正常速度，滑音就會自然融入語流。'
    }
  ],
  mistake: {
    wrong: "Inserting a hard stop between every vowel pair: 'go [stop] on', 'see [stop] it', 'I [stop] agree'.",
    right: "Gliding smoothly through the vowel transition: go_w_on, see_j_it, I_j_agree.",
    why: "中文單字多為方塊音節、習慣字字切開；英文同一意群內母音相撞時若字字硬切，聽起來會非常斷裂生硬。"
  },
  remember: '同一意群母音相撞：圓唇滑出輕 /w/（go_on），扁唇滑出輕 /j/（see_it），英式字尾 r 遇母音會復活！'
};

window.MINDMAP_DATA['C1-49'] = {
  title: '高階標點：冒號、破折號與括號的修辭效果',
  center: 'Rhetorical\nPunctuation',
  core: '高階標點不只是文法規則，更是文字的「音量鍵與導演運鏡」：選冒號、破折號還是括號，會直接改變資訊的重量與閱讀節奏。',
  branches: [
    {
      title: '冒號（:）——聚光燈揭曉（揭示／列舉／解釋）',
      color: '#D9534F',
      examples: [
        { en: "One factor explains the entire turnaround: ruthless prioritization.", zh: "一個因素解釋了整場逆轉：毫不留情的優先排序。" },
        { en: "The audit revealed three gaps: weak encryption, outdated logs, and poor training.", zh: "稽核揭露了三個缺口：加密薄弱、紀錄過時與訓練不足。" }
      ],
      note: '鐵律：冒號「前面」必須是一個獨立完整句（不要把冒號直接插在動詞或介系詞後面，如 The gaps are: ...）。'
    },
    {
      title: '分號（;）——天平兩端（緊密平行的兩句）',
      color: '#2980B9',
      examples: [
        { en: "Revenue climbed 18%; profit, however, remained flat.", zh: "營收攀升了 18%；然而，獲利卻持平。" },
        { en: "We visited Tokyo, Japan; Seoul, South Korea; and Taipei, Taiwan.", zh: "當清單項目「內部已有逗號」時，用分號當超級逗號隔開各項。" }
      ],
      note: '分號兩邊都必須是「獨立完整子句」，用來展現緊密的對比或因果呼應，比句號緊密、比逗號正式。'
    },
    {
      title: '長破折號（— Em Dash）——戲劇強調與強烈打斷',
      color: '#27AE60',
      examples: [
        { en: "The redesign took six months — and doubled conversion overnight.", zh: "重新設計花了六個月——而且一夜之間讓轉換率翻倍。" },
        { en: "Three departments — legal, finance, and HR — objected to the schedule.", zh: "成對破折號包住的插入語，比逗號更具「放大強調」效果。" }
      ],
      note: '長破折號（—）很有節奏張力，適合專欄、簡報與評論；但在極嚴肅的學術論文中宜節制使用。'
    },
    {
      title: '括號（()）——低聲耳語（降權重的補充資訊）',
      color: '#8E44AD',
      examples: [
        { en: "The policy (first drafted in 2019) will finally take effect next month.", zh: "這項政策（最早於 2019 年起草）終於將在下個月生效。" },
        { en: "Users reported faster load times (see Table 2 for regional data).", zh: "用來放年份、縮寫、參考圖表或次要備註，告訴讀者「這不影響主幹」。" }
      ],
      note: '若括號內是句中補充，句號放括號「外面」；若整句獨立在括號內，句號放括號「裡面」。'
    },
    {
      title: '同一句話，三種標點的「音量光譜」',
      color: '#E67E22',
      examples: [
        { en: "Low volume: The CEO (a former engineer) rewrote the spec.", zh: "括號：輕輕帶過（次要背景）。" },
        { en: "Mid volume: The CEO, a former engineer, rewrote the spec.", zh: "雙逗號：中性平穩（標準補充）。" },
        { en: "High volume: The CEO — a former engineer — rewrote the spec.", zh: "雙破折號：拉高音量（強調這個身分很關鍵！）。" }
      ],
      note: '學會這條音量光譜，你就能用標點精準控制讀者的眼神停留在哪裡。'
    },
    {
      title: '連字號（-）vs. 短破折號（–）vs. 長破折號（—）',
      color: '#16A085',
      examples: [
        { en: "Hyphen (-): well-known, cost-effective (連接複合詞)", zh: "最短，用來黏合複合形容詞。" },
        { en: "En dash (–): 2020–2025, pages 12–18, Taipei–Tokyo flight (表區間／連結)", zh: "中等長度，表示「到／之間」。" }
      ],
      note: '別把三個橫線混為一談：複合字用 -、時間頁碼區間用 –、句中語氣轉折用 —。'
    }
  ],
  mistake: {
    wrong: "Our top priorities include: speed, security, and scalability.",
    right: "Our top priorities include speed, security, and scalability. / We have three top priorities: speed, security, and scalability.",
    why: "冒號前面必須是語意完整的獨立子句；include 是及物動詞，後面直接接清單就好，不可在動詞和受詞之間硬插冒號。"
  },
  remember: '音量由小到大：括號耳語 → 逗號中性 → 破折號放大；冒號前必是完整句，分號兩邊皆完整句。'
};

window.MINDMAP_DATA['C1-50'] = {
  title: '一字多義與詞性重音變化總整理',
  center: 'Heteronyms &\nStress Shifts',
  core: '英文裡有許多「拼字完全相同，但重音位置不同就變成不同詞性或不同意思」的字；唸錯重音，母語者可能一時完全聽不懂。',
  branches: [
    {
      title: '黃金規律：名詞重音在前，動詞重音在後',
      color: '#D9534F',
      examples: [
        { en: "Noun: a REcord /ˈrek.ərd/ · Verb: to reCORD /rɪˈkɔːrd/", zh: "We broke a REcord when we reCORDed the podcast." },
        { en: "Noun: a PROject /ˈprɒdʒ.ekt/ · Verb: to proJECT /prəˈdʒekt/", zh: "The PROject is proJECTed to finish in May." }
      ],
      note: '超常見雙音節組：PREsent / preSENT、OBject / obJECT、CONtract / conTRACT、IMport / imPORT、EXport / exPORT。'
    },
    {
      title: '商務與學術超高頻重音切換組',
      color: '#2980B9',
      examples: [
        { en: "Noun: an INcrease /ˈɪn.kriːs/ · Verb: to inCREASE /ɪnˈkriːs/", zh: "Sales will inCREASE, resulting in a 10% INcrease." },
        { en: "Noun: a PROgress /ˈprɒɡ.res/ · Verb: to proGRESS /prəˈɡres/", zh: "同理：CONflict / conFLICT、SURvey / surVEY、PERmit / perMIT。" }
      ],
      note: '留意非重音節母音常弱化成 /ə/ 或 /ɪ/，如 PROduce /ˈprɒd.juːs/（農產品）vs. proDUCE /prəˈduːs/（生產）。'
    },
    {
      title: '重音移動連「意思」也大變！',
      color: '#27AE60',
      examples: [
        { en: "CONtent /ˈkɒn.tent/ (內容，名詞) vs. conTENT /kənˈtent/ (滿足的，形容詞)", zh: "She wasn't conTENT with the CONtent of the report." },
        { en: "DESert /ˈdez.ərt/ (沙漠) vs. deSERT /dɪˈzɜːrt/ (遺棄；注意甜點 dessert 也唸 /dɪˈzɜːrt/)", zh: "MINute /ˈmɪn.ɪt/（分鐘）vs. miNUTE /maɪˈnjuːt/（極微小的）。" }
      ],
      note: '其他必背：INvalid（無效的／傷殘者）vs. inVALid（無效的）；ATtribute（屬性）vs. atTRIBute（歸因於）。'
    },
    {
      title: '同拼字但「母音或子音」改變（Heteronyms）',
      color: '#8E44AD',
      examples: [
        { en: "lead /liːd/ (領導，動詞) vs. lead /led/ (鉛，名詞)", zh: "Heavy metals such as lead (/led/) can contaminate water." },
        { en: "tear /tɪər/ (眼淚) vs. tear /teər/ (撕裂) · wind /wɪnd/ (風) vs. wind /waɪnd/ (纏繞／蜿蜒)", zh: "bow /baʊ/（鞠躬）vs. bow /boʊ/（弓／蝴蝶結）；row /roʊ/（排／划船）vs. row /raʊ/（英式：爭吵）。" }
      ],
      note: '這類字靠「上下文詞性」立刻判斷發音，朗讀前要先掃一眼整個句子結構。'
    },
    {
      title: '-ate 結尾字的詞性母音變化',
      color: '#E67E22',
      examples: [
        { en: "Verb /eɪt/: to EStimate /ˈes.tɪ.meɪt/ · Noun /ət/: an EStimate /ˈes.tɪ.mət/", zh: "動詞結尾唸長音 /eɪt/，名詞或形容詞結尾弱化成 /ət/！" },
        { en: "Verb: to SEparate /ˈsep.ə.reɪt/ · Adj: SEparate /ˈsep.ər.ət/", zh: "同規律：graduate、advocate、moderate、appropriate、deliberate。" }
      ],
      note: '把形容詞 appropriate 或 separate 唸成 /eɪt/ 是台灣學習者極常見的小盲點，改成輕音 /ət/ 立刻道地許多！'
    },
    {
      title: '字尾 -s / -se 清濁音切換（名詞 /s/ vs. 動詞 /z/）',
      color: '#16A085',
      examples: [
        { en: "Noun /s/: use /juːs/, close /kloʊs/ (adj.), excuse /ɪkˈskjuːs/", zh: "名詞或形容詞結尾發清音 /s/。" },
        { en: "Verb /z/: use /juːz/, close /kloʊz/, excuse /ɪkˈskjuːz/", zh: "動詞結尾發濁音 /z/（喉嚨震動）。" }
      ],
      note: '同理：house（名詞 /haʊs/ vs. 動詞「容納」/haʊz/）、abuse（名詞 /s/ vs. 動詞 /z/）。'
    }
  ],
  mistake: {
    wrong: "We need to keep these two budgets /ˈsep.ə.reɪt/ (using the verb pronunciation for an adjective).",
    right: "We need to keep these two budgets /ˈsep.ər.ət/ (weak /ət/ for the adjective).",
    why: "separate 當動詞（分開）結尾唸 /eɪt/，但當形容詞（分開的、獨立的）時結尾必須弱化成 /ət/。"
  },
  remember: '雙音節名動同形：名前動後（REcord / reCORD）；-ate 動詞 /eɪt/、名形 /ət/；-se 名詞 /s/、動詞 /z/。'
};

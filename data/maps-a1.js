/**
 * A1 入門 — 心智圖詳細資料（持續擴充區）
 */
window.MINDMAP_DATA = window.MINDMAP_DATA || {};

window.MINDMAP_DATA['A1-01'] = {
  title: 'be 動詞：am、is、are',
  center: 'to be:\nam · is · are',
  core: 'to be 就是「是」或「在」的意思。現在式只有三種形式：am、is、are，口語幾乎都會縮寫，用來表達身分、狀態、地點與年齡。',
  branches: [
    {
      title: '三種形式',
      color: '#D9534F',
      examples: [
        { en: 'I am from Taichung.', zh: '我來自台中。' },
        { en: 'Amy is a nurse.', zh: 'Amy 是護理師。' },
        { en: 'We are in the kitchen.', zh: '我們在廚房裡。' }
      ],
      note: 'I → am｜he / she / it / 單數 → is｜you / we / they / 複數 → are'
    },
    {
      title: '口語縮寫',
      color: '#E67E22',
      examples: [
        { en: "I'm hungry.", zh: '我餓了。（字面是「我是餓的」）' },
        { en: "She's at school today.", zh: '她今天在學校。' },
        { en: "They're my neighbours.", zh: '他們是我的鄰居。' }
      ],
      note: "I'm · he's · she's · it's · you're · we're · they're"
    },
    {
      title: '否定：直接加 not',
      color: '#27AE60',
      examples: [
        { en: "I'm not tired.", zh: '我不累。' },
        { en: "The shop isn't open on Sundays.", zh: '這家店星期天沒開。' },
        { en: "You aren't late.", zh: '你沒有遲到。' }
      ],
      note: "is not = isn't｜are not = aren't｜I am not 只能縮寫成 I'm not"
    },
    {
      title: '問句：be 動詞放最前面',
      color: '#2980B9',
      examples: [
        { en: 'Are you Paul?', zh: '你是 Paul 嗎？' },
        { en: 'Is it cold outside?', zh: '外面冷嗎？' },
        { en: 'Where are my keys?', zh: '我的鑰匙在哪裡？' }
      ],
      note: '不需要加 do / does，直接把 am / is / are 移到主詞前面。'
    },
    {
      title: '簡答規則',
      color: '#8E44AD',
      examples: [
        { en: "Yes, I am. / No, I'm not.", zh: '是。／不是。（肯定簡答不能縮寫成 Yes, I\'m.）' },
        { en: "Is Maria here? — No, she isn't.", zh: 'Maria 在這裡嗎？— 不，她不在。' }
      ],
      note: '肯定簡答一律用完整形式：Yes, I am. / Yes, she is. / Yes, they are.'
    },
    {
      title: '年齡、天氣與感覺都用 be',
      color: '#16A085',
      examples: [
        { en: "I'm twenty-five.", zh: '我二十五歲。' },
        { en: 'Are you thirsty?', zh: '你口渴嗎？' },
        { en: "It's very hot today.", zh: '今天非常熱。' }
      ],
      note: '英文的形容詞前面一定要有 be 動詞，不能直接接在主詞後面。'
    }
  ],
  mistake: {
    wrong: 'My sister very busy this week.',
    right: 'My sister is very busy this week.',
    why: '中文說「我姊這週很忙」不需要「是」，但英文的形容詞（busy、tired、hungry）前一定要補上 am / is / are。'
  },
  remember: '看到身分、地點、年齡或形容詞，先檢查句子裡有沒有 am / is / are；肯定簡答絕不縮寫（Yes, it is.）。'
};

window.MINDMAP_DATA['A1-38'] = {
  title: '容易混淆的字（一）：借、看、聽、認識',
  center: 'Confusing\nWords 1',
  core: '有些英文單字翻成中文是同一個字（借、看、聽、認識、穿），但方向與用法完全不同，一開始搞懂就不容易講錯。',
  branches: [
    {
      title: 'borrow 借入 vs. lend 借出',
      color: '#D9534F',
      examples: [
        { en: 'Can I borrow your class notes?', zh: '我可以跟你借上課筆記嗎？（借進來）' },
        { en: 'Could you lend me your charger?', zh: '你可以借我你的充電器嗎？（借出去）' }
      ],
      note: 'borrow = 借入（常接 from）｜lend = 借出（常接 to 或人）'
    },
    {
      title: 'look · see · watch（看）',
      color: '#E67E22',
      examples: [
        { en: 'Look at the board, please.', zh: '請看黑板。（刻意看某個方向）' },
        { en: 'I can see the mountains from here.', zh: '從這裡我看得到山。（自然看到）' },
        { en: 'We watched a baseball game last night.', zh: '我們昨晚看了一場棒球賽。（專注看動態畫面）' }
      ],
      note: 'look at（注視）｜see（看見結果）｜watch（看電視、比賽、影片）'
    },
    {
      title: 'hear 聽到 vs. listen to 專心聽',
      color: '#27AE60',
      examples: [
        { en: 'Did you hear that noise?', zh: '你有聽到那個聲音嗎？（自然傳進耳朵）' },
        { en: 'I listen to podcasts on the MRT.', zh: '我在捷運上聽 Podcast。（專心聆聽）' }
      ],
      note: 'listen 後面接聽的對象時，一定要加介系詞 to。'
    },
    {
      title: 'know 認識 vs. meet 遇見／初次見面',
      color: '#2980B9',
      examples: [
        { en: 'I met my best friend at school.', zh: '我在學校認識（初次遇見）我最好的朋友。' },
        { en: 'I know her brother very well.', zh: '我跟她哥哥很熟。（已經認識的狀態）' }
      ],
      note: '「很高興認識你」是 Nice to meet you（初次見面），不是 know。'
    },
    {
      title: 'fun 好玩 vs. funny 好笑',
      color: '#8E44AD',
      examples: [
        { en: 'The trip to Kenting was really fun.', zh: '這趟墾丁之旅真的很好玩。（令人愉快）' },
        { en: 'My dad tells funny jokes.', zh: '我爸很會講好笑的笑話。（讓人發笑）' }
      ],
      note: '派對好玩用 fun；如果說某人 funny，意思是滑稽好笑（有時帶點奇怪）。'
    },
    {
      title: 'wear 穿著 vs. put on 穿上',
      color: '#16A085',
      examples: [
        { en: 'She always wears glasses.', zh: '她總是戴著眼鏡。（穿著的狀態）' },
        { en: "Put on your jacket; it's cold.", zh: '把外套穿上，外面很冷。（穿上的動作）' }
      ],
      note: '相反動作是 take off（脫掉）：Take off your shoes, please.'
    }
  ],
  mistake: {
    wrong: 'Can you borrow me your dictionary?',
    right: 'Can you lend me your dictionary? / Can I borrow your dictionary?',
    why: '中文的「借」不分方向，但英文 borrow 只能是「借進來」，請別人「借給你」必須用 lend me。'
  },
  remember: '進來用 borrow，出去用 lend；自然看到／聽到是 see / hear，專心看／聽是 watch / listen to。'
};


window.MINDMAP_DATA['A1-02'] = {
  title: '主詞代名詞與所有格',
  center: 'I / my\nyou / your',
  core: '主詞代名詞站在動詞前面當主角，所有格則放在名詞前面表示「誰的」，兩者位置不同，不能混用。',
  branches: [
    {
      title: '第一、二人稱',
      color: '#D9534F',
      examples: [
        { en: "I love my job.", zh: '我喜歡我的工作。' },
        { en: "You forgot your umbrella.", zh: '你忘了帶你的雨傘。' },
        { en: "We live with our parents.", zh: '我們和父母一起住。' }
      ],
      note: 'I → my（我的）｜you → your（你的／你們的）｜we → our（我們的）'
    },
    {
      title: '第三人稱單數',
      color: '#E67E22',
      examples: [
        { en: "He is washing his scooter.", zh: '他在洗他的機車。' },
        { en: "She brings her lunch every day.", zh: '她每天自己帶午餐。' },
        { en: "The cat is licking its paws.", zh: '這隻貓在舔牠的爪子。' }
      ],
      note: 'he → his｜she → her｜it → its（注意 its 沒有撇號）'
    },
    {
      title: '第三人稱複數',
      color: '#27AE60',
      examples: [
        { en: "They love their new apartment.", zh: '他們很喜歡他們的新公寓。' },
        { en: "Where are their bags?", zh: '他們的包包在哪裡？' }
      ],
      note: 'they → their（他們的／她們的／牠們的／它們的），不論人或物複數都用 they / their。'
    },
    {
      title: '所有格後面一定要接名詞',
      color: '#2980B9',
      examples: [
        { en: "This is my phone.", zh: '這是我的手機。' },
        { en: "Her English is very good.", zh: '她的英文很好。' }
      ],
      note: 'my / your / his / her / its / our / their 不能單獨出現，後面必有名詞。'
    },
    {
      title: '不和 a / the 同時出現',
      color: '#8E44AD',
      examples: [
        { en: "That is my friend Ken.", zh: '那是我的朋友 Ken。（不說 a my friend）' },
        { en: "Open your book, please.", zh: '請打開你的書。（不說 the your book）' }
      ],
      note: '所有格本身已經限定是誰的，前面不再加 a、an 或 the。'
    },
    {
      title: '超容易寫錯的三組同音字',
      color: '#16A085',
      examples: [
        { en: "It's a cute dog. Its name is Mochi.", zh: '牠是隻可愛的狗。牠的名字叫麻糬。' },
        { en: "You're late! Where is your ticket?", zh: '你遲到了！你的票呢？' },
        { en: "They're eating their dinner.", zh: '他們正在吃他們的晚餐。' }
      ],
      note: "it's = it is｜its = 牠的；you're = you are｜your = 你的；they're = they are｜their = 他們的"
    }
  ],
  mistake: {
    wrong: "The dog is eating it's food.",
    right: "The dog is eating its food.",
    why: "it's 是 it is 的縮寫，表示「牠的／它的」所有格是 its，絕對不要加撇號。"
  },
  remember: '動詞前用主詞（I / he / they），名詞前用所有格（my / his / their）；所有格 its 沒撇號。'
};

window.MINDMAP_DATA['A1-03'] = {
  title: '指示代名詞：this / that / these / those',
  center: 'this · that\nthese · those',
  core: '這四個字用「距離遠近」和「單數複數」來區分，就像中文的「這個、那個、這些、那些」。',
  branches: [
    {
      title: 'this：近的單數（這個）',
      color: '#D9534F',
      examples: [
        { en: "This is my water bottle.", zh: '這是我的水壺。' },
        { en: "This coffee tastes great.", zh: '這杯咖啡很好喝。' }
      ],
      note: '配單數名詞與單數動詞 is。'
    },
    {
      title: 'that：遠的單數（那個）',
      color: '#E67E22',
      examples: [
        { en: "That is Taipei 101 over there.", zh: '那邊那個是台北 101。' },
        { en: "That building is really tall.", zh: '那棟大樓真的很高。' }
      ],
      note: '配單數名詞與 is；口語常縮寫成 That\'s。'
    },
    {
      title: 'these：近的複數（這些）',
      color: '#27AE60',
      examples: [
        { en: "These are my sunglasses.", zh: '這些是我的太陽眼鏡。' },
        { en: "These apples are sweet.", zh: '這些蘋果很甜。' }
      ],
      note: '配複數名詞與 are，發音為長音 /ðiːz/。'
    },
    {
      title: 'those：遠的複數（那些）',
      color: '#2980B9',
      examples: [
        { en: "Those are my classmates.", zh: '那些是我的同學。' },
        { en: "Look at those clouds!", zh: '你看那些雲！' }
      ],
      note: '配複數名詞與 are，注意不縮寫成 those\'re。'
    },
    {
      title: '問答搭配（重要！）',
      color: '#8E44AD',
      examples: [
        { en: "What is this? — It's a power bank.", zh: '這是什麼？— 它是行動電源。' },
        { en: "Are those your shoes? — Yes, they are.", zh: '那些是你的鞋子嗎？— 對，是的。' }
      ],
      note: '回答 this / that 問句通常改用 it；回答 these / those 改用 they。'
    },
    {
      title: '電話與介紹人的特殊用法',
      color: '#16A085',
      examples: [
        { en: "Hi, this is Kevin speaking.", zh: '嗨，我是 Kevin。（講電話自我介紹）' },
        { en: "Mom, this is my friend Lisa.", zh: '媽，這位是我的朋友 Lisa。' }
      ],
      note: '介紹身邊的人用 This is...，講電話說「我是…」也用 This is...。'
    }
  ],
  mistake: {
    wrong: "This apples are very fresh.",
    right: "These apples are very fresh.",
    why: 'apples 是複數名詞，前面的指示詞必須跟著用複數的 these（或 those），不能用單數 this。'
  },
  remember: '近用 this / these，遠用 that / those；單數配 is，複數配 are，回答換成 it 或 they。'
};

window.MINDMAP_DATA['A1-04'] = {
  title: '冠詞：a、an、the 與零冠詞',
  center: 'Articles:\na · an · the',
  core: '英文的可數單數名詞幾乎不能「裸奔」，前面要加 a / an（泛指一個）或 the（雙方都知道的特定對象），複數或不可數泛指時則不加冠詞。',
  branches: [
    {
      title: 'a：接「子音發音」開頭',
      color: '#D9534F',
      examples: [
        { en: "I have a dog and a cat.", zh: '我有一隻狗和一隻貓。' },
        { en: "She goes to a university in Tainan.", zh: '她在台南讀一所大學。' }
      ],
      note: '看「發音」不是看字母！university 發音是 /juː/（子音），所以用 a。'
    },
    {
      title: 'an：接「母音發音」開頭',
      color: '#E67E22',
      examples: [
        { en: "I eat an apple every morning.", zh: '我每天早上吃一顆蘋果。' },
        { en: "Wait for an hour, please.", zh: '請等一個小時。' }
      ],
      note: 'hour 的 h 不發音，開頭是母音 /aʊ/，所以用 an hour；honest 也用 an。'
    },
    {
      title: 'the：特定、第二次提到',
      color: '#27AE60',
      examples: [
        { en: "I bought a book. The book is funny.", zh: '我買了一本書。那本書很好笑。' },
        { en: "Please close the door.", zh: '請關門。（雙方都知道哪扇門）' }
      ],
      note: '第一次提到用 a / an，第二次再提到同一個東西就換成 the。'
    },
    {
      title: 'the：獨一無二與樂器',
      color: '#2980B9',
      examples: [
        { en: "The sun is bright today.", zh: '今天太陽很亮。' },
        { en: "He plays the piano very well.", zh: '他鋼琴彈得很好。' }
      ],
      note: 'the sun、the moon、the earth、the internet，以及彈奏樂器 play the guitar。'
    },
    {
      title: '零冠詞：泛指複數與不可數',
      color: '#8E44AD',
      examples: [
        { en: "I like dogs.", zh: '我喜歡狗。（泛指所有狗）' },
        { en: "Milk is good for you.", zh: '牛奶對你有益。' }
      ],
      note: '表達一般喜好或事實時，複數名詞與不可數名詞前面不加 the。'
    },
    {
      title: '零冠詞：三餐、運動與語言',
      color: '#16A085',
      examples: [
        { en: "We have breakfast at seven.", zh: '我們七點吃早餐。' },
        { en: "They play basketball after school.", zh: '他們放學後打籃球。' },
        { en: "She speaks Japanese.", zh: '她會說日文。' }
      ],
      note: 'breakfast / lunch / dinner、球類運動、語言、學科名稱前面通常不加冠詞。'
    }
  ],
  mistake: {
    wrong: "He is good teacher.",
    right: "He is a good teacher.",
    why: 'teacher 是單數可數名詞，即使前面加了形容詞 good，還是必須加上冠詞 a。'
  },
  remember: '單數可數別裸奔：泛指用 a / an（看發音），特定用 the，三餐球類語言零冠詞。'
};

window.MINDMAP_DATA['A1-05'] = {
  title: '名詞單數與複數變化',
  center: 'Singular &\nPlural Nouns',
  core: '英文只要數量是 2 以上，可數名詞就必須變成複數形，多數直接加 -s，少數依字尾拼法變化或不規則改變。',
  branches: [
    {
      title: '一般規則：直接加 -s',
      color: '#D9534F',
      examples: [
        { en: "I have two sisters.", zh: '我有兩個姊妹。' },
        { en: "There are three books on the desk.", zh: '書桌上有三本書。' }
      ],
      note: 'book → books｜cup → cups｜phone → phones'
    },
    {
      title: 's / x / ch / sh / o 結尾加 -es',
      color: '#E67E22',
      examples: [
        { en: "Two buses are coming.", zh: '有兩班公車來了。' },
        { en: "Wash the dishes, please.", zh: '請洗碗盤。' },
        { en: "We need some tomatoes.", zh: '我們需要一些番茄。' }
      ],
      note: 'bus → buses｜box → boxes｜watch → watches｜dish → dishes｜potato → potatoes（但 photo → photos）'
    },
    {
      title: '子音 + y：去 y 加 -ies',
      color: '#27AE60',
      examples: [
        { en: "Taipei and Kaohsiung are big cities.", zh: '台北和高雄是大城市。' },
        { en: "She has two cute babies.", zh: '她有兩個可愛的寶寶。' }
      ],
      note: 'city → cities｜story → stories；若是「母音 + y」則直接加 s：boy → boys、day → days。'
    },
    {
      title: 'f / fe 結尾：改成 -ves',
      color: '#2980B9',
      examples: [
        { en: "Put the knives on the table.", zh: '把刀子放在桌上。' },
        { en: "Autumn leaves are falling.", zh: '秋天的樹葉正在飄落。' }
      ],
      note: 'knife → knives｜leaf → leaves｜wife → wives｜shelf → shelves'
    },
    {
      title: '常見不規則複數',
      color: '#8E44AD',
      examples: [
        { en: "Many children are playing in the park.", zh: '很多小孩在公園玩。' },
        { en: "Brush your teeth twice a day.", zh: '每天刷牙兩次。' },
        { en: "My feet hurt after walking all day.", zh: '走了一整天，我的腳好痛。' }
      ],
      note: 'man → men｜woman → women｜child → children｜person → people｜foot → feet｜tooth → teeth｜mouse → mice'
    },
    {
      title: '單複數同形與恆複數',
      color: '#16A085',
      examples: [
        { en: "I saw three deer in the mountains.", zh: '我在山裡看到三隻鹿。' },
        { en: "My glasses are on the sofa.", zh: '我的眼鏡在沙發上。' }
      ],
      note: 'fish / sheep / deer 單複數同形；glasses、jeans、pants、scissors 恆用複數動詞 are。'
    }
  ],
  mistake: {
    wrong: "There are many peoples in the night market.",
    right: "There are many people in the night market.",
    why: 'people 本身已經是「人們」的複數形，不需要再加 s。'
  },
  remember: '一般加 s，s/x/ch/sh 加 es，子音 y 變 ies，不規則（people / children / feet）直接背起來。'
};

window.MINDMAP_DATA['A1-06'] = {
  title: '可數名詞與不可數名詞',
  center: 'Countable vs.\nUncountable',
  core: '可數名詞能一個一個數、有複數形；不可數名詞多為液體、粉狀或抽象概念，不能加 a/an 也不加 s，永遠配單數動詞。',
  branches: [
    {
      title: '可數名詞的特徵',
      color: '#D9534F',
      examples: [
        { en: "I ate an egg and two bananas.", zh: '我吃了一顆蛋和兩根香蕉。' },
        { en: "How many chairs do we need?", zh: '我們需要幾張椅子？' }
      ],
      note: '可用 a / an、數字（one, two...）及 many 修飾，有單複數變化。'
    },
    {
      title: '不可數：食物與液體',
      color: '#E67E22',
      examples: [
        { en: "I drink water every morning.", zh: '我每天早上喝水。' },
        { en: "Would you like some rice?", zh: '你要吃點飯嗎？' }
      ],
      note: 'water、milk、coffee、tea、juice、rice、bread、meat、cheese、sugar、salt'
    },
    {
      title: '不可數：抽象與集合概念',
      color: '#27AE60',
      examples: [
        { en: "I have a lot of homework tonight.", zh: '我今晚有很多作業。' },
        { en: "She gave me some good advice.", zh: '她給了我一些好建議。' }
      ],
      note: 'homework、information、advice、news、music、money、time、weather、furniture'
    },
    {
      title: '不可數名詞的動詞與量詞',
      color: '#2980B9',
      examples: [
        { en: "The news is very surprising.", zh: '這個消息很令人驚訝。' },
        { en: "How much money do you have?", zh: '你有多少錢？' }
      ],
      note: '不可數名詞永遠接單數動詞（is / was），問數量用 How much。'
    },
    {
      title: '用「容器或單位」來計算不可數',
      color: '#8E44AD',
      examples: [
        { en: "I want a cup of black tea.", zh: '我想要一杯紅茶。' },
        { en: "She ate two slices of bread.", zh: '她吃了兩片麵包。' },
        { en: "Can I have a glass of water?", zh: '我可以要一杯水嗎？' }
      ],
      note: '複數要加在單位上：two cups of coffee、three bottles of water、a piece of advice。'
    },
    {
      title: '中文可數但英文不可數的陷阱',
      color: '#16A085',
      examples: [
        { en: "We need more information.", zh: '我們需要更多資訊。（不加 s）' },
        { en: "Please buy some bread.", zh: '請買一些麵包。（不說 a bread）' }
      ],
      note: 'bread、homework、news、furniture、luggage（行李）在英文都不可數！'
    }
  ],
  mistake: {
    wrong: "I have many homeworks today.",
    right: "I have a lot of homework today.",
    why: 'homework 是不可數名詞，不能加 s，也不能用 many，要改用 much 或 a lot of。'
  },
  remember: '不可數三不原則：不加 a/an、不加 s、不用 many；想數就借用單位（a cup of / a piece of）。'
};

window.MINDMAP_DATA['A1-07'] = {
  title: 'There is / There are：這裡有…',
  center: 'There is /\nThere are',
  core: '表示「某個地方存在著某人或某物」時，英文不用 have，而是用 There is（單數／不可數）或 There are（複數）。',
  branches: [
    {
      title: 'There is：單數與不可數',
      color: '#D9534F',
      examples: [
        { en: "There is a convenience store downstairs.", zh: '樓下有一家便利商店。' },
        { en: "There's some milk in the fridge.", zh: '冰箱裡有一些牛奶。' }
      ],
      note: "There is 常縮寫成 There's，後面接單數可數名詞或不可數名詞。"
    },
    {
      title: 'There are：複數名詞',
      color: '#E67E22',
      examples: [
        { en: "There are two cats on the bed.", zh: '床上有兩隻貓。' },
        { en: "There are many parks in this city.", zh: '這座城市有很多公園。' }
      ],
      note: '後面接複數名詞（two / many / some + 複數），不常縮寫。'
    },
    {
      title: '否定句：isn\'t / aren\'t',
      color: '#27AE60',
      examples: [
        { en: "There isn't any sugar left.", zh: '沒有剩下任何糖了。' },
        { en: "There aren't any seats on the train.", zh: '火車上沒有座位了。' }
      ],
      note: '否定句常用 any，也可用 There is no...（There is no Wi-Fi here.）。'
    },
    {
      title: '疑問句與簡答',
      color: '#2980B9',
      examples: [
        { en: "Is there an ATM near here? — Yes, there is.", zh: '這附近有提款機嗎？— 有。' },
        { en: "Are there any eggs? — No, there aren't.", zh: '有雞蛋嗎？— 沒有。' }
      ],
      note: '把 is / are 移到 there 前面形成問句，簡答也用 there is / there are。'
    },
    {
      title: '多個名詞並排：看最近的那個',
      color: '#8E44AD',
      examples: [
        { en: "There is a pen and two notebooks on the desk.", zh: '書桌有一支筆和兩本筆記本。' },
        { en: "There are two notebooks and a pen on the desk.", zh: '書桌有兩本筆記本和一支筆。' }
      ],
      note: '口語採「就近原則」，緊接在 be 動詞後的第一個名詞決定用 is 還是 are。'
    },
    {
      title: 'There is vs. have 的差別',
      color: '#16A085',
      examples: [
        { en: "There is a gym in my building.", zh: '我住的大樓裡有健身房。（某地存在）' },
        { en: "I have a gym membership.", zh: '我有健身房會員。（人擁有）' }
      ],
      note: '「某地有…」用 There is / are；「某人擁有…」才用 have / has。'
    }
  ],
  mistake: {
    wrong: "There have many people at the station.",
    right: "There are many people at the station.",
    why: '中文「那裡有」容易直譯成 There have，但英文表示「某處有」只能用 There is / There are，絕不加 have。'
  },
  remember: '「某地有」用 There is / are，絕不寫 There have；單數不可數用 is，複數用 are。'
};

window.MINDMAP_DATA['A1-08'] = {
  title: '現在簡單式：肯定句與三單加 s',
  center: 'Present Simple:\n+ s / -es',
  core: '現在簡單式用來描述「日常習慣、不變事實、喜好與固定行程」，只要主詞是第三人稱單數（he / she / it），動詞字尾就要加 s。',
  branches: [
    {
      title: '何時用現在簡單式',
      color: '#D9534F',
      examples: [
        { en: "I wake up at seven every day.", zh: '我每天七點起床。（日常習慣）' },
        { en: "Water boils at 100 degrees.", zh: '水在 100 度沸騰。（客觀事實）' }
      ],
      note: '不是指「正在做」，而是「平常都這樣做」或「一直都是如此」。'
    },
    {
      title: 'I / you / we / they：動詞原形',
      color: '#E67E22',
      examples: [
        { en: "We live in Taoyuan.", zh: '我們住在桃園。' },
        { en: "They take the MRT to work.", zh: '他們搭捷運上班。' }
      ],
      note: '第一、二人稱與所有複數主詞，動詞直接用原形，不加 s。'
    },
    {
      title: 'he / she / it：一般加 -s',
      color: '#27AE60',
      examples: [
        { en: "He drinks coffee every morning.", zh: '他每天早上喝咖啡。' },
        { en: "My mom cooks really well.", zh: '我媽很會做菜。' }
      ],
      note: '任何可代換成 he / she / it 的單數主詞（Tom、my dog、this shop）都要加 s。'
    },
    {
      title: '拼字變化：-es 與 -ies',
      color: '#2980B9',
      examples: [
        { en: "She watches TV after dinner.", zh: '她晚餐後看電視。' },
        { en: "He studies English every night.", zh: '他每天晚上讀英文。' }
      ],
      note: 'o/s/x/ch/sh 結尾加 -es（go → goes, wash → washes）；子音 + y 去 y 加 -ies（study → studies）。'
    },
    {
      title: '特殊三單：have → has',
      color: '#8E44AD',
      examples: [
        { en: "My sister has a cute puppy.", zh: '我妹妹有一隻可愛的小狗。' },
        { en: "The store has great discounts.", zh: '這家店有很棒的折扣。' }
      ],
      note: 'have 的第三人稱單數是 has（不是 haves）；do → does，go → goes。'
    },
    {
      title: '常見搭配時間詞',
      color: '#16A085',
      examples: [
        { en: "He plays tennis on Saturdays.", zh: '他每個星期六打網球。' },
        { en: "The train leaves at 8:30 a.m.", zh: '火車早上八點半發車。' }
      ],
      note: 'every day / every week / on Sundays / in the morning 常與現在簡單式搭配。'
    }
  ],
  mistake: {
    wrong: "She work in a bank near Taipei Main Station.",
    right: "She works in a bank near Taipei Main Station.",
    why: '主詞 She 是第三人稱單數，現在簡單式肯定句的動詞字尾一定要加 s。'
  },
  remember: '說習慣與事實用現在簡單式；看到 he / she / it 當主詞，動詞尾巴別忘了加 s！'
};

window.MINDMAP_DATA['A1-09'] = {
  title: '現在簡單式：否定句與疑問句（do / does）',
  center: 'Present Simple:\nDo / Does',
  core: '一般動詞沒有辦法自己變否定或問句，必須請助動詞 do / does 幫忙，而且助動詞一出現，後面的動詞就要變回原形！',
  branches: [
    {
      title: '否定句：don\'t（I / you / we / they）',
      color: '#D9534F',
      examples: [
        { en: "I don't drink soda.", zh: '我不喝汽水。' },
        { en: "They don't live here anymore.", zh: '他們已經不住在這裡了。' }
      ],
      note: "do not = don't，放在主詞與原形動詞之間。"
    },
    {
      title: '否定句：doesn\'t（he / she / it）',
      color: '#E67E22',
      examples: [
        { en: "He doesn't eat spicy food.", zh: '他不吃辣。' },
        { en: "My phone doesn't work.", zh: '我的手機壞了。' }
      ],
      note: "does not = doesn't；注意後面動詞已經把 s 交給 does 了，要還原成原形（eat / work）。"
    },
    {
      title: 'Yes/No 問句：Do / Does 放句首',
      color: '#27AE60',
      examples: [
        { en: "Do you like bubble tea?", zh: '你喜歡珍珠奶茶嗎？' },
        { en: "Does she speak English?", zh: '她會說英文嗎？' }
      ],
      note: '公式：Do / Does + 主詞 + 原形動詞 ... ?'
    },
    {
      title: '簡答用 do / does 回應',
      color: '#2980B9',
      examples: [
        { en: "Do you live in Taipei? — Yes, I do. / No, I don't.", zh: '你住台北嗎？— 是的。／不是。' },
        { en: "Does he have a car? — Yes, he does. / No, he doesn't.", zh: '他有車嗎？— 有。／沒有。' }
      ],
      note: '用什麼助動詞問，就用什麼助動詞簡答，不要回 Yes, I like.。'
    },
    {
      title: 'Wh- 疑問句結構',
      color: '#8E44AD',
      examples: [
        { en: "Where do you work?", zh: '你在哪裡工作？' },
        { en: "What time does the class start?", zh: '這堂課幾點開始？' }
      ],
      note: '公式：Wh- 疑問詞 + do / does + 主詞 + 原形動詞？'
    },
    {
      title: '別和 be 動詞搞混',
      color: '#16A085',
      examples: [
        { en: "Are you tired? (O) / Do you tired? (X)", zh: '你累嗎？（tired 是形容詞，用 be）' },
        { en: "Do you want tea? (O) / Are you want tea? (X)", zh: '你要茶嗎？（want 是動詞，用 do）' }
      ],
      note: '句子有「動作」找 do / does；只有「狀態、身分、地點」找 am / is / are。'
    }
  ],
  mistake: {
    wrong: "Does he likes coffee?",
    right: "Does he like coffee?",
    why: '助動詞 does 已經把第三人稱單數的 s 吸走了，後面的主要動詞必須恢復原形 like。'
  },
  remember: 'do / does 是照妖鏡：只要助動詞一出現，後面動詞立刻打回原形（不加 s）！'
};

window.MINDMAP_DATA['A1-10'] = {
  title: '頻率副詞：always、usually、never',
  center: 'Adverbs of\nFrequency',
  core: '頻率副詞用來說明某件事「多常發生」（從 100% 到 0%），英文最常考的是它在句子裡的固定位置。',
  branches: [
    {
      title: '高頻率：always · usually · often',
      color: '#D9534F',
      examples: [
        { en: "I always brush my teeth before bed.", zh: '我睡前總是刷牙。（100%）' },
        { en: "She usually takes the bus.", zh: '她通常搭公車。（約 80%）' },
        { en: "We often eat out on Fridays.", zh: '我們星期五常外食。（約 60%）' }
      ],
      note: 'always（總是）> usually（通常）> often（經常）'
    },
    {
      title: '低頻率：sometimes · rarely · never',
      color: '#E67E22',
      examples: [
        { en: "I sometimes work from home.", zh: '我有時候在家工作。（約 40%）' },
        { en: "He rarely drinks coffee at night.", zh: '他很少晚上喝咖啡。（約 10%）' },
        { en: "She never eats beef.", zh: '她從來不吃牛肉。（0%）' }
      ],
      note: 'sometimes（有時）> rarely / seldom（很少）> never（從不）'
    },
    {
      title: '位置規則 1：一般動詞之前',
      color: '#27AE60',
      examples: [
        { en: "My dad always reads the news.", zh: '我爸總是看新聞。' },
        { en: "They never arrive late.", zh: '他們從不遲到。' }
      ],
      note: '口訣「動前」：放在一般動詞的前面（主詞 + 頻率副詞 + 動詞）。'
    },
    {
      title: '位置規則 2：be 動詞與助動詞之後',
      color: '#2980B9',
      examples: [
        { en: "She is always kind to everyone.", zh: '她對每個人總是很好。' },
        { en: "I can never remember his name.", zh: '我總是記不住他的名字。' }
      ],
      note: '口訣「be 後、助後」：am / is / are / can / don\'t + 頻率副詞。'
    },
    {
      title: 'never 本身就是否定',
      color: '#8E44AD',
      examples: [
        { en: "I never smoke.", zh: '我從不抽菸。（不說 I don\'t never smoke）' },
        { en: "He is never late for class.", zh: '他上課從不遲到。' }
      ],
      note: 'never 已經有「不」的意思，絕不再和 don\'t / doesn\'t / isn\'t 一起用。'
    },
    {
      title: '問頻率：How often...?',
      color: '#16A085',
      examples: [
        { en: "How often do you exercise?", zh: '你多久運動一次？' },
        { en: "I go jogging twice a week.", zh: '我一週慢跑兩次。' }
      ],
      note: '特定次數放句尾：once a day（一天一次）、twice a week（一週兩次）、three times a month。'
    }
  ],
  mistake: {
    wrong: "He always is late for work.",
    right: "He is always late for work.",
    why: '頻率副詞要放在 be 動詞（am / is / are）的後面，而不是前面。'
  },
  remember: '位置口訣「be 後、動前、助動間」；never 自帶否定，別再加 not！'
};

window.MINDMAP_DATA['A1-11'] = {
  title: '現在進行式：be + V-ing',
  center: 'Present\nContinuous',
  core: '現在進行式表示「此時此刻正在發生的動作」或「這陣子暫時進行中的事」，結構一定要同時有 be 動詞與 V-ing。',
  branches: [
    {
      title: '肯定句：am / is / are + V-ing',
      color: '#D9534F',
      examples: [
        { en: "I'm cooking dinner right now.", zh: '我現在正在煮晚餐。' },
        { en: "She is talking on the phone.", zh: '她正在講電話。' },
        { en: "They are waiting for the bus.", zh: '他們正在等公車。' }
      ],
      note: '缺一不可：一定要有 be 動詞，而且動詞一定要加 -ing。'
    },
    {
      title: '否定句：be + not + V-ing',
      color: '#E67E22',
      examples: [
        { en: "I'm not working today.", zh: '我今天沒在上班。' },
        { en: "It isn't raining anymore.", zh: '已經沒在下雨了。' }
      ],
      note: '直接在 am / is / are 後面加 not，不用 do / does。'
    },
    {
      title: '疑問句：Be 動詞移到句首',
      color: '#27AE60',
      examples: [
        { en: "Are you listening to me?", zh: '你有在聽我說話嗎？' },
        { en: "What is he doing?", zh: '他正在做什麼？' }
      ],
      note: '簡答：Yes, I am. / No, I\'m not.（用 be 動詞回答）。'
    },
    {
      title: 'V-ing 拼字規則',
      color: '#2980B9',
      examples: [
        { en: "She is writing an email.", zh: '她正在寫電子郵件。（去 e 加 ing）' },
        { en: "He is running in the park.", zh: '他正在公園跑步。（重複字尾加 ing）' }
      ],
      note: '去不發音 e（make → making）；短母音+單子音重複字尾（sit → sitting, swim → swimming）；ie 變 y（lie → lying）。'
    },
    {
      title: '表示「這陣子暫時的狀態」',
      color: '#8E44AD',
      examples: [
        { en: "I'm reading a great novel these days.", zh: '我這陣子在看一本很棒的小說。' },
        { en: "He is staying at his aunt's house this week.", zh: '他這週暫住在阿姨家。' }
      ],
      note: '不一定「這一秒」正在做，而是「這段期間」正在進行的事。'
    },
    {
      title: '常見時間提示詞',
      color: '#16A085',
      examples: [
        { en: "Look! The bus is coming!", zh: '看！公車來了！' },
        { en: "Listen! Someone is singing.", zh: '聽！有人在唱歌。' }
      ],
      note: 'now、right now、at the moment、Look!、Listen! 都是現在進行式的強烈訊號。'
    }
  ],
  mistake: {
    wrong: "She studying English in her room now.",
    right: "She is studying English in her room now.",
    why: 'V-ing 不能單獨當動詞用，前面一定要配對應的 be 動詞（am / is / are）。'
  },
  remember: '正在做用 be + V-ing，兩者缺一不可；看到 Look! / Listen! / right now 馬上切換進行式。'
};

window.MINDMAP_DATA['A1-12'] = {
  title: '現在簡單式 vs. 現在進行式',
  center: 'Simple vs.\nContinuous',
  core: '現在簡單式講「習慣與常態」，現在進行式講「此刻正在做或暫時狀況」；另外，表達情感與想法的狀態動詞通常不用進行式。',
  branches: [
    {
      title: '習慣 vs. 此刻正在做',
      color: '#D9534F',
      examples: [
        { en: "I drink tea every day.", zh: '我每天都喝茶。（習慣）' },
        { en: "Today I'm drinking coffee.", zh: '今天我正在喝咖啡。（此刻／特例）' }
      ],
      note: '問自己：這是「平常一直如此」還是「現在這一刻／暫時如此」？'
    },
    {
      title: '職業常態 vs. 眼前動作',
      color: '#E67E22',
      examples: [
        { en: "What do you do? — I'm a teacher.", zh: '你是做什麼工作的？（問職業）' },
        { en: "What are you doing? — I'm making lunch.", zh: '你正在做什麼？（問當下動作）' }
      ],
      note: 'What do you do? 和 What are you doing? 意思完全不同，超常考！'
    },
    {
      title: '時間關鍵字對照',
      color: '#27AE60',
      examples: [
        { en: "He always wears a suit to work.", zh: '他上班總是穿西裝。（簡單式）' },
        { en: "He is wearing jeans right now.", zh: '他現在正穿著牛仔褲。（進行式）' }
      ],
      note: '簡單式：always / usually / every day｜進行式：now / right now / at the moment / today'
    },
    {
      title: '不常用進行式的「狀態動詞」',
      color: '#2980B9',
      examples: [
        { en: "I know the answer.", zh: '我知道答案。（不說 I\'m knowing）' },
        { en: "She loves chocolate.", zh: '她愛巧克力。（不說 She\'s loving）' },
        { en: "I want some water.", zh: '我想要一點水。（不說 I\'m wanting）' }
      ],
      note: 'like、love、hate、want、need、know、understand、believe、remember 多用現在簡單式。'
    },
    {
      title: 'have 的兩種意義切換',
      color: '#8E44AD',
      examples: [
        { en: "I have two brothers.", zh: '我有兩個哥哥。（擁有狀態 → 簡單式）' },
        { en: "We are having dinner now.", zh: '我們正在吃晚餐。（動作 → 進行式）' }
      ],
      note: 'have 當「擁有」不可用進行式；當「吃、喝、開會、玩樂」則可以用進行式。'
    },
    {
      title: '否定與問句助動詞別混用',
      color: '#16A085',
      examples: [
        { en: "He doesn't drive to work.", zh: '他不開車上班。（簡單式用 doesn\'t）' },
        { en: "He isn't driving right now.", zh: '他現在沒有在開車。（進行式用 isn\'t）' }
      ],
      note: '簡單式配 do / does + 原形；進行式配 am / is / are + V-ing。'
    }
  ],
  mistake: {
    wrong: "I am knowing her very well.",
    right: "I know her very well.",
    why: 'know（認識／知道）屬於狀態動詞，不是一個進行中的動作，因此不用進行式。'
  },
  remember: '常態習慣用簡單式，眼前暫時用進行式；know / want / like / love 等狀態動詞不加 ing。'
};

window.MINDMAP_DATA['A1-13'] = {
  title: 'have / has：擁有與日常動作',
  center: 'have / has',
  core: 'have / has 除了表示「擁有、有」，也是英文最萬用的日常動詞，可以搭配三餐、課程、時間與身體不適。',
  branches: [
    {
      title: '肯定句：have vs. has',
      color: '#D9534F',
      examples: [
        { en: "I have a new bike.", zh: '我有一台新腳踏車。' },
        { en: "She has long black hair.", zh: '她有一頭黑色長髮。' }
      ],
      note: 'I / you / we / they / 複數 → have｜he / she / it / 單數 → has'
    },
    {
      title: '否定與問句（用 do / does）',
      color: '#E67E22',
      examples: [
        { en: "I don't have a car.", zh: '我沒有車。' },
        { en: "Does he have any sisters?", zh: '他有姊妹嗎？' }
      ],
      note: '美式與現代口語最常用 don\'t have / doesn\'t have，問句用 Do / Does ... have?'
    },
    {
      title: '日常搭配 1：吃喝三餐',
      color: '#27AE60',
      examples: [
        { en: "Let's have lunch together.", zh: '我們一起吃午餐吧。' },
        { en: "I usually have coffee at nine.", zh: '我通常九點喝咖啡。' }
      ],
      note: 'have breakfast / lunch / dinner / a snack / a drink（比 eat / drink 更自然）。'
    },
    {
      title: '日常搭配 2：活動、課程與休息',
      color: '#2980B9',
      examples: [
        { en: "We have an English class on Mondays.", zh: '我們星期一有英文課。' },
        { en: "Have a good time!", zh: '祝你玩得開心！' },
        { en: "I'm going to have a shower.", zh: '我要去洗個澡。' }
      ],
      note: 'have a meeting / a class / a rest / a break / a party / a good day'
    },
    {
      title: '表達身體不適',
      color: '#8E44AD',
      examples: [
        { en: "I have a headache.", zh: '我頭痛。' },
        { en: "She has a bad cold.", zh: '她重感冒了。' }
      ],
      note: 'have a cold / a fever / a cough / a stomachache（多數前面要加 a）。'
    },
    {
      title: '英式常見：have got',
      color: '#16A085',
      examples: [
        { en: "I've got two tickets.", zh: '我有兩張票。' },
        { en: "Have you got a minute?", zh: '你有空聊一分鐘嗎？' }
      ],
      note: 'have got = have（表擁有），常見於英式英文；但吃飯、洗澡等動作不用 have got。'
    }
  ],
  mistake: {
    wrong: "He doesn't has enough time.",
    right: "He doesn't have enough time.",
    why: 'doesn\'t 後面必須接原形動詞 have，不能再寫 has。'
  },
  remember: '三單用 has，遇見 do / does 變回 have；吃飯、上課、感冒、祝賀通通都能用 have。'
};


window.MINDMAP_DATA['A1-14'] = {
  title: 'can / can\'t：能力與請求',
  center: "can / can't",
  core: 'can 是最實用的情態助動詞，用來表示「會／能夠、可以請求、允許或可能性」，不分人稱且後面一律接原形動詞。',
  branches: [
    {
      title: '表達能力（會／不會）',
      color: '#D9534F',
      examples: [
        { en: "I can swim, but I can't ski.", zh: '我會游泳，但我不會滑雪。' },
        { en: "She can speak three languages.", zh: '她會說三種語言。' }
      ],
      note: '任何主詞（包含 he / she / it）後面都用 can，絕對不加 s（不說 cans）。'
    },
    {
      title: '永遠接原形動詞（不加 to）',
      color: '#E67E22',
      examples: [
        { en: "He can cook great beef noodles.", zh: '他很會煮牛肉麵。' },
        { en: "We can finish this today.", zh: '我們今天能完成這件事。' }
      ],
      note: '公式：主詞 + can / can\'t + 原形動詞（不加 to、不加 s、不加 ing）。'
    },
    {
      title: '禮貌請求與徵求許可',
      color: '#27AE60',
      examples: [
        { en: "Can I sit here?", zh: '我可以坐這裡嗎？' },
        { en: "Can you help me with this box?", zh: '你可以幫我搬這個箱子嗎？' }
      ],
      note: '想更客氣時，把 Can 換成 Could（Could you open the window, please?）。'
    },
    {
      title: '允許與禁止',
      color: '#2980B9',
      examples: [
        { en: "You can pay by credit card here.", zh: '這裡可以刷信用卡。' },
        { en: "You can't eat or drink on the MRT.", zh: '捷運上不能飲食。' }
      ],
      note: 'can\'t = cannot（正式寫法連在一起寫，不拆成 can not）。'
    },
    {
      title: '問句與簡答',
      color: '#8E44AD',
      examples: [
        { en: "Can you drive? — Yes, I can. / No, I can't.", zh: '你會開車嗎？— 會。／不會。' },
        { en: "What can we do this weekend?", zh: '我們這週末可以做什麼？' }
      ],
      note: '把 can 移到主詞前面就是問句，不需要再加 do / does。'
    },
    {
      title: '聽力小提醒：can vs. can\'t',
      color: '#16A085',
      examples: [
        { en: "I can go. (/kən/)", zh: '我可以去。（肯定句常弱讀得很快）' },
        { en: "I can't go. (/kænt/)", zh: '我不能去。（否定句母音較重且長）' }
      ],
      note: '美式口語聽辨重點：can 常輕讀，can\'t 重音明顯、字尾有停頓感。'
    }
  ],
  mistake: {
    wrong: "She can to play the guitar very well.",
    right: "She can play the guitar very well.",
    why: 'can 是情態助動詞，後面直接接原形動詞 play，不可以加 to，也不用加 s。'
  },
  remember: 'can 三不變：不分人稱不加 s、後面不加 to、問句否定不找 do！'
};

window.MINDMAP_DATA['A1-15'] = {
  title: '祈使句：指令、建議與標示',
  center: 'Imperatives',
  core: '祈使句省略主詞 you，直接用「原形動詞」開頭，用來下指令、給建議、提醒注意事項或寫公共標示。',
  branches: [
    {
      title: '肯定祈使句：原形動詞開頭',
      color: '#D9534F',
      examples: [
        { en: "Open your books to page ten.", zh: '把課本翻到第十頁。' },
        { en: "Turn left at the next corner.", zh: '在下一個路口左轉。' }
      ],
      note: '直接用原形動詞開頭，即使對象是很多人也不加 s。'
    },
    {
      title: '否定祈使句：Don\'t + 原形動詞',
      color: '#E67E22',
      examples: [
        { en: "Don't forget your keys!", zh: '別忘了你的鑰匙！' },
        { en: "Don't touch the wet paint.", zh: '請勿觸碰未乾的油漆。' }
      ],
      note: '一律用 Don\'t（或正式標示 Do not）+ 原形動詞；也可以用 Never + 原形動詞表強烈禁止。'
    },
    {
      title: 'be 動詞開頭的祈使句',
      color: '#27AE60',
      examples: [
        { en: "Be careful! The floor is wet.", zh: '小心！地板很滑。' },
        { en: "Don't be shy. Come on in!", zh: '別害羞，進來吧！' }
      ],
      note: '後面是形容詞（careful、quiet、late、shy）時，一定要補上原形 Be！'
    },
    {
      title: '加 please 讓語氣更禮貌',
      color: '#2980B9',
      examples: [
        { en: "Please wait in line.", zh: '請排隊等候。' },
        { en: "Pass me the salt, please.", zh: '請把鹽遞給我。' }
      ],
      note: 'please 可放句首（不加逗號）或句尾（前面加逗號），立刻柔化命令語氣。'
    },
    {
      title: 'Let\'s：提議「我們一起…」',
      color: '#8E44AD',
      examples: [
        { en: "Let's take a break.", zh: '我們休息一下吧。' },
        { en: "Let's not stay up too late.", zh: '我們別熬夜太晚吧。' }
      ],
      note: "Let's = Let us，後面接原形動詞；否定是 Let's not + 原形動詞。"
    },
    {
      title: '常見生活標示與祝福',
      color: '#16A085',
      examples: [
        { en: "Push / Pull / Keep quiet.", zh: '推／拉／保持安靜。' },
        { en: "Have a nice weekend! / Take care!", zh: '週末愉快！／保重！' }
      ],
      note: '祈使句不只用來命令，也常用於道別祝福與貼心提醒。'
    }
  ],
  mistake: {
    wrong: "Don't late for the meeting!",
    right: "Don't be late for the meeting!",
    why: 'late 是形容詞不是動詞，祈使句一定要有動詞，所以必須加上原形 be。'
  },
  remember: '祈使句省去 you，直接原形開頭；否定加 Don\'t，遇形容詞必加 Be，加 please 更禮貌。'
};

window.MINDMAP_DATA['A1-16'] = {
  title: 'Wh- 疑問詞：what / where / when / who / why',
  center: 'Wh-\nQuestions',
  core: 'Wh- 疑問詞永遠放在問句最前面，用來問具體資訊（什麼、哪裡、何時、誰、為什麼），回答時不能只說 Yes 或 No。',
  branches: [
    {
      title: 'What（什麼）與 Which（哪一個）',
      color: '#D9534F',
      examples: [
        { en: "What is your favorite food?", zh: '你最喜歡的食物是什麼？' },
        { en: "Which color do you prefer, blue or green?", zh: '你比較喜歡哪個顏色，藍色還是綠色？' }
      ],
      note: '開放範圍問「什麼」用 What；有明確選項挑「哪一個」用 Which。'
    },
    {
      title: 'Where（哪裡）與 When（何時）',
      color: '#E67E22',
      examples: [
        { en: "Where is the nearest MRT station?", zh: '最近的捷運站在哪裡？' },
        { en: "When is your birthday?", zh: '你的生日是什麼時候？' }
      ],
      note: '問精確鐘點常用 What time（What time do you get up?）；問日期、年份或大概時間用 When。'
    },
    {
      title: 'Who（誰）與 Whose（誰的）',
      color: '#27AE60',
      examples: [
        { en: "Who is that man over there?", zh: '那邊那個男生是誰？' },
        { en: "Whose umbrella is this?", zh: '這把傘是誰的？' }
      ],
      note: 'Whose 後面常直接接名詞（Whose bag / Whose phone）。'
    },
    {
      title: 'Why（為什麼）→ Because（因為）',
      color: '#2980B9',
      examples: [
        { en: "Why are you learning English?", zh: '你為什麼要學英文？' },
        { en: "Because I want to travel abroad.", zh: '因為我想出國旅遊。' }
      ],
      note: 'Why 問原因，回答通常用 Because 帶出理由。'
    },
    {
      title: '標準語序：Wh- + 助動詞 / be + 主詞',
      color: '#8E44AD',
      examples: [
        { en: "Where do you live?", zh: '你住在哪裡？' },
        { en: "What is she eating?", zh: '她正在吃什麼？' }
      ],
      note: '千萬別照中文順序說 Where you live?，主詞前面一定要有 do / does / am / is / are / can！'
    },
    {
      title: '例外：Who / What 直接當主詞',
      color: '#16A085',
      examples: [
        { en: "Who lives in that house?", zh: '誰住在那棟房子裡？' },
        { en: "What happened here?", zh: '這裡發生了什麼事？' }
      ],
      note: '當 Who / What 本身就是做動作的主角時，後面直接接動詞，不加 do / does。'
    }
  ],
  mistake: {
    wrong: "Where you go on weekends?",
    right: "Where do you go on weekends?",
    why: '一般動詞的疑問句一定要在主詞前面放助動詞 do 或 does，不能直接照中文語序翻譯。'
  },
  remember: 'Wh- 站最前面，後面緊跟 be 動詞或 do / does（除非 Who / What 自己當主詞）。'
};

window.MINDMAP_DATA['A1-17'] = {
  title: 'How 疑問句：how much / how many / how often',
  center: 'How\nQuestions',
  core: 'How 單獨用是問「如何、怎樣」，但只要在後面加上形容詞或副詞，就能精準詢問數量、價錢、頻率、時間長度與年齡。',
  branches: [
    {
      title: 'How：方式、狀態與問候',
      color: '#D9534F',
      examples: [
        { en: "How do you go to school? — By MRT.", zh: '你怎麼去上學？— 搭捷運。' },
        { en: "How are you today? — Pretty good, thanks.", zh: '你今天好嗎？— 很不錯，謝謝。' }
      ],
      note: '問交通方式、做法或近況，都用單獨的 How。'
    },
    {
      title: 'How many：問「可數」數量',
      color: '#E67E22',
      examples: [
        { en: "How many brothers do you have?", zh: '你有幾個兄弟？' },
        { en: "How many people are in your class?", zh: '你們班上有多少人？' }
      ],
      note: 'How many 後面一定要接「複數可數名詞」。'
    },
    {
      title: 'How much：問「不可數」數量與價錢',
      color: '#27AE60',
      examples: [
        { en: "How much is this T-shirt?", zh: '這件 T 恤多少錢？' },
        { en: "How much water do you drink a day?", zh: '你一天喝多少水？' }
      ],
      note: '問單數東西價錢用 How much is...；問複數東西價錢用 How much are...（How much are these shoes?）。'
    },
    {
      title: 'How often：問頻率（多久一次）',
      color: '#2980B9',
      examples: [
        { en: "How often do you go to the gym?", zh: '你多久去一次健身房？' },
        { en: "About three times a week.", zh: '大概一週三次。' }
      ],
      note: '常搭配 once a week、every day、usually 等頻率詞回答。'
    },
    {
      title: 'How long & How far：時間長度與距離',
      color: '#8E44AD',
      examples: [
        { en: "How long does it take to get to Tainan?", zh: '到台南要花多久時間？' },
        { en: "How far is the station from here?", zh: '車站離這裡有多遠？' }
      ],
      note: 'How long 問「多久／多長」；How far 問「多遠」。'
    },
    {
      title: 'How old & How tall：年齡與身高',
      color: '#16A085',
      examples: [
        { en: "How old is your little brother?", zh: '你弟弟幾歲？' },
        { en: "How tall is that building?", zh: '那棟大樓有多高？' }
      ],
      note: 'How + 任何形容詞都可以問程度：How big / How heavy / How fast。'
    }
  ],
  mistake: {
    wrong: "How many money do you need?",
    right: "How much money do you need?",
    why: 'money（錢）在英文裡是不可數名詞，不能用 How many，必須用 How much。'
  },
  remember: '可數用 How many，不可數與問價錢用 How much；問頻率 How often，問花多久 How long。'
};

window.MINDMAP_DATA['A1-18'] = {
  title: '受詞代名詞：me / him / her / us / them',
  center: 'Object\nPronouns',
  core: '當代名詞出現在「動詞」或「介系詞（to / for / with / at）」後面當接受動作的對象時，必須從主格換成受格。',
  branches: [
    {
      title: '主格 → 受格完整對照',
      color: '#D9534F',
      examples: [
        { en: "I → me / you → you / we → us", zh: '我／你（你們）／我們' },
        { en: "he → him / she → her / it → it / they → them", zh: '他／她／它／他們' }
      ],
      note: '只有 you 和 it 主受格長得一樣，其餘五個都要變形。'
    },
    {
      title: '位置 1：放在動詞後面',
      color: '#E67E22',
      examples: [
        { en: "Please call me tonight.", zh: '今晚請打電話給我。' },
        { en: "I know him, and I like her too.", zh: '我認識他，而且我也很喜歡她。' },
        { en: "Can you help us?", zh: '你可以幫我們嗎？' }
      ],
      note: '動作的發出者用主格（動詞前），動作的接受者用受格（動詞後）。'
    },
    {
      title: '位置 2：放在介系詞後面',
      color: '#27AE60',
      examples: [
        { en: "Come with me!", zh: '跟我來！' },
        { en: "This gift is for you.", zh: '這個禮物是給你的。' },
        { en: "Don't be angry at them.", zh: '別生他們的氣。' }
      ],
      note: '看到 with / for / to / at / about / from，後面一律接受詞代名詞！'
    },
    {
      title: '單複數指代要一致',
      color: '#2980B9',
      examples: [
        { en: "I love this song. I listen to it every day.", zh: '我愛這首歌，我每天都聽。（單數 → it）' },
        { en: "Where are my keys? I can't find them.", zh: '我的鑰匙呢？我找不到它們。（複數 → them）' }
      ],
      note: '中文常省略受詞（如「我找不到」），但英文動詞後一定要補上 it 或 them！'
    },
    {
      title: '口語簡答也常用受格',
      color: '#8E44AD',
      examples: [
        { en: "Who wants bubble tea? — Me!", zh: '誰要喝珍奶？— 我！' },
        { en: "I'm tired. — Me too.", zh: '我好累。— 我也是。' }
      ],
      note: '單獨回答或說 Me too / Me neither 時，自然口語用受格 me（不說 I too）。'
    },
    {
      title: 'her 的雙重身分（所有格 vs. 受格）',
      color: '#16A085',
      examples: [
        { en: "I met her yesterday.", zh: '我昨天遇見她。（單獨在動詞後 → 受格）' },
        { en: "I met her sister yesterday.", zh: '我昨天遇見她姊姊。（後面有名詞 → 所有格）' }
      ],
      note: 'her 同時是「她（受格）」也是「她的（所有格）」，看後面有沒有名詞即可分辨。'
    }
  ],
  mistake: {
    wrong: "Can you wait for I?",
    right: "Can you wait for me?",
    why: 'for 是介系詞，介系詞後面必須接受詞代名詞 me，不能用主詞代名詞 I。'
  },
  remember: '動詞前用主格，動詞後與介系詞（to / for / with）後一律用受格（me / him / her / us / them）！'
};

window.MINDMAP_DATA['A1-19'] = {
  title: '所有格 \'s 與 of 的用法',
  center: "Possessive\n's vs. of",
  core: '英文表達「A 的 B」有兩種方式：人與動物通常用「A\'s B」，無生命的物品或抽象概念則多用「the B of A」。',
  branches: [
    {
      title: '單數人名／名詞：直接加 \'s',
      color: '#D9534F',
      examples: [
        { en: "This is Amy's laptop.", zh: '這是 Amy 的筆電。' },
        { en: "My dad's car is white.", zh: '我爸的車是白色的。' }
      ],
      note: '順序與中文相同：「誰的」放前面，東西放後面。'
    },
    {
      title: 's 結尾的複數名詞：只加撇號 \'',
      color: '#E67E22',
      examples: [
        { en: "My parents' house is in Taichung.", zh: '我父母的房子在台中。' },
        { en: "The students' bags are outside.", zh: '學生們的書包在外面。' }
      ],
      note: '已經有複數 s 了，只需在 s 後面加撇號（parents\'），不寫 parents\'s。'
    },
    {
      title: '不規則複數：照樣加 \'s',
      color: '#27AE60',
      examples: [
        { en: "The children's room is upstairs.", zh: '小孩房在樓上。' },
        { en: "Where is the men's restroom?", zh: '男廁在哪裡？' }
      ],
      note: 'children、men、women、people 字尾沒有 s，所以加 \'s。'
    },
    {
      title: '共同擁有 vs. 各自擁有',
      color: '#2980B9',
      examples: [
        { en: "Tom and Jerry's room is clean.", zh: 'Tom 和 Jerry 共用的房間很乾淨。（只在後面加 \'s）' },
        { en: "Tom's and Jerry's phones are new.", zh: 'Tom 的手機和 Jerry 的手機都是新的。（各自加 \'s）' }
      ],
      note: '兩人共有加在最後一個人身上；各自擁有則兩人都加 \'s。'
    },
    {
      title: '無生命物品常用 of（倒裝順序）',
      color: '#8E44AD',
      examples: [
        { en: "What is the name of this street?", zh: '這條街的名字是什麼？' },
        { en: "The color of the wall is light blue.", zh: '牆壁的顏色是淺藍色。' }
      ],
      note: 'of 結構是「the + 屬性 + of + 物品」，中文翻譯要從後面翻回來。'
    },
    {
      title: '時間、地點與店名也可用 \'s',
      color: '#16A085',
      examples: [
        { en: "Did you read today's news?", zh: '你看今天的新聞了嗎？' },
        { en: "Let's meet at Anna's tonight.", zh: '我們今晚在 Anna 家見吧。（省略 house）' }
      ],
      note: 'today\'s weather、tomorrow\'s meeting、at the doctor\'s（診所）都很自然。'
    }
  ],
  mistake: {
    wrong: "The book's cover is blue. / This is the bag of my sister.",
    right: "The cover of the book is blue. / This is my sister's bag.",
    why: '物品屬性（書的封面）較自然用 of；屬於人的物品（我姊的包包）則優先用 \'s。'
  },
  remember: '人與動物用 \'s（複數 s 結尾只加 \'），無生命物品用 the ... of ... 倒著說。'
};

window.MINDMAP_DATA['A1-20'] = {
  title: '時間介系詞：at、on、in',
  center: 'Time:\nat · on · in',
  core: '記憶時間介系詞最好的方式是「由小到大」的倒三角形：at 配精準時間點、on 配特定某一天、in 配長時段。',
  branches: [
    {
      title: 'at：精準時刻（幾點幾分）',
      color: '#D9534F',
      examples: [
        { en: "The movie starts at 7:30 p.m.", zh: '電影晚上七點半開始。' },
        { en: "I usually eat lunch at noon.", zh: '我通常中午十二點吃午餐。' }
      ],
      note: 'at 8 o\'clock、at noon（中午）、at midnight（午夜）、at night（在晚上）。'
    },
    {
      title: 'on：特定某一天（星期、日期）',
      color: '#E67E22',
      examples: [
        { en: "We don't work on Sundays.", zh: '我們星期天不上班。' },
        { en: "My birthday is on May 12th.", zh: '我的生日是五月十二日。' },
        { en: "Let's meet on Friday evening.", zh: '我們星期五晚上見吧。' }
      ],
      note: '只要提到「某一天」（星期、日期、特定節日如 on Christmas Day、某天早中晚），一律用 on！'
    },
    {
      title: 'in：長時段（月、季、年、早午晚）',
      color: '#27AE60',
      examples: [
        { en: "It's very hot in July.", zh: '七月非常熱。' },
        { en: "She was born in 1998.", zh: '她出生於 1998 年。' },
        { en: "I drink coffee in the morning.", zh: '我早上喝咖啡。' }
      ],
      note: 'in the morning / afternoon / evening、in summer、in October、in 2026。'
    },
    {
      title: 'in + 一段時間＝「再過多久以後」',
      color: '#2980B9',
      examples: [
        { en: "The train will arrive in ten minutes.", zh: '火車十分鐘後到站。' },
        { en: "I'll be back in two days.", zh: '我兩天後回來。' }
      ],
      note: '表示「從現在算起多久之後」，用 in（不是 after）。'
    },
    {
      title: '週末的兩種說法',
      color: '#8E44AD',
      examples: [
        { en: "What do you do on weekends?", zh: '你週末都做什麼？（美式常用 on）' },
        { en: "We often hike at the weekend.", zh: '我們週末常去爬山。（英式常用 at）' }
      ],
      note: '美式用 on the weekend / on weekends；英式用 at the weekend，兩者皆正確。'
    },
    {
      title: '不加介系詞的情況（超常考！）',
      color: '#16A085',
      examples: [
        { en: "See you next Monday!", zh: '下星期一見！（不說 on next Monday）' },
        { en: "I went to bed late last night.", zh: '我昨晚很晚睡。（不說 at last night）' }
      ],
      note: '遇到 this / next / last / every（this morning、every day、last week）及 today / tomorrow / yesterday，一律不加 at/on/in！'
    }
  ],
  mistake: {
    wrong: "My English class is in Monday morning.",
    right: "My English class is on Monday morning.",
    why: '雖然 morning 單獨用是 in the morning，但前面只要冠上「特定星期或日期（Monday）」，就必須改用 on。'
  },
  remember: '點用 at、天用 on、長段用 in；遇到 this / next / last / every 一律不加介系詞。'
};

window.MINDMAP_DATA['A1-21'] = {
  title: '地點介系詞：in、on、at、under、next to',
  center: 'Place:\nin · on · at',
  core: '地點介系詞決定物體的空間關係：in 在空間裡面、on 貼在表面上、at 指地圖上的一個定點，再加上相對位置詞就能清楚指路。',
  branches: [
    {
      title: 'in：在空間或區域內部',
      color: '#D9534F',
      examples: [
        { en: "My keys are in my bag.", zh: '我的鑰匙在包包裡。' },
        { en: "She lives in Kaohsiung.", zh: '她住在高雄。' }
      ],
      note: '盒子、房間、建築物內部，以及城市與國家（in Taiwan）都用 in。'
    },
    {
      title: 'on：接觸在表面、樓層與街道上',
      color: '#E67E22',
      examples: [
        { en: "The cup is on the table.", zh: '杯子在桌上。' },
        { en: "My office is on the 5th floor.", zh: '我的辦公室在五樓。' },
        { en: "There's a picture on the wall.", zh: '牆上有一幅畫。' }
      ],
      note: '只要有接觸到平面（桌面、牆壁、地板、幾樓、某條路上）都用 on。'
    },
    {
      title: 'at：特定地點或座標點',
      color: '#27AE60',
      examples: [
        { en: "Wait for me at the bus stop.", zh: '在公車站等我。' },
        { en: "She is at work right now.", zh: '她現在在上班。' }
      ],
      note: '常用固定片語：at home、at school、at work、at the station、at the door。'
    },
    {
      title: '上下位置：under · above · over',
      color: '#2980B9',
      examples: [
        { en: "The cat is hiding under the bed.", zh: '貓躲在床底下。' },
        { en: "There is a clock above the whiteboard.", zh: '白板上方有一個時鐘。' }
      ],
      note: 'under（在正下方）、above（在上方不接觸）、below（在下方）。'
    },
    {
      title: '前後左右：in front of · behind · next to',
      color: '#8E44AD',
      examples: [
        { en: "The bakery is next to the bank.", zh: '麵包店在銀行隔壁。' },
        { en: "There is a park behind my apartment.", zh: '我公寓後面有一個公園。' }
      ],
      note: 'in front of（在…前面）、behind（在…後面）、next to / beside（在…旁邊）。'
    },
    {
      title: '相對位置：between · across from',
      color: '#16A085',
      examples: [
        { en: "The café is between the bookstore and the pharmacy.", zh: '咖啡店在書店和藥局中間。' },
        { en: "The MRT exit is across from the hotel.", zh: '捷運出口在飯店對面。' }
      ],
      note: 'between A and B（在兩者之間）；across from / opposite（在馬路對面）。'
    }
  ],
  mistake: {
    wrong: "I live in the third floor.",
    right: "I live on the third floor.",
    why: '中文說「住在三樓裡」，但英文把樓層視為一層平面，所以幾樓一律用 on the ... floor。'
  },
  remember: '裡面用 in、貼面與樓層用 on、定點用 at（at home / at work / at the station）。'
};

window.MINDMAP_DATA['A1-22'] = {
  title: '基本連接詞：and、but、or、because、so',
  center: 'and · but · or\nbecause · so',
  core: '用這五個基本連接詞把短短的句子接起來，說話就不再斷斷續續，馬上能表達並列、轉折、選擇與因果關係。',
  branches: [
    {
      title: 'and：而且、和（順接並列）',
      color: '#D9534F',
      examples: [
        { en: "I like tea and coffee.", zh: '我喜歡茶和咖啡。' },
        { en: "She woke up early and made breakfast.", zh: '她很早起床並做了早餐。' }
      ],
      note: '連接兩個相同性質的字詞或先後發生的動作。'
    },
    {
      title: 'but：但是（前後轉折）',
      color: '#E67E22',
      examples: [
        { en: "The bag is nice, but it's too expensive.", zh: '這個包包很好看，但太貴了。' },
        { en: "He is tired, but he still finishes his work.", zh: '他很累，但還是把工作做完了。' }
      ],
      note: '前後語氣相反時使用，連接兩個完整句子時 but 前通常加逗號。'
    },
    {
      title: 'or：或者、還是（選擇與否定並列）',
      color: '#27AE60',
      examples: [
        { en: "Would you like hot or iced tea?", zh: '你要熱茶還是冰茶？' },
        { en: "I don't like onions or garlic.", zh: '我不喜歡洋蔥和大蒜。（否定句用 or！）' }
      ],
      note: '重要：肯定句並列用 and，否定句「不喜歡 A 也不喜歡 B」要用 or！'
    },
    {
      title: 'because：因為（後面直接接原因）',
      color: '#2980B9',
      examples: [
        { en: "I stayed home because it was raining.", zh: '我待在家裡，因為在下雨。' },
        { en: "She is happy because she passed the test.", zh: '她很開心，因為她通過考試了。' }
      ],
      note: 'because 後面要接完整子句（主詞 + 動詞）。'
    },
    {
      title: 'so：所以（後面直接接結果）',
      color: '#8E44AD',
      examples: [
        { en: "It was raining, so I stayed home.", zh: '在下雨，所以我待在家裡。' },
        { en: "I was hungry, so I ordered a bento.", zh: '我餓了，所以我點了一個便當。' }
      ],
      note: '原因放前面，逗號加 so 帶出結果。'
    },
    {
      title: '大忌：because 和 so 不能同時用！',
      color: '#16A085',
      examples: [
        { en: "Because I was late, I took a taxi.", zh: '因為我遲到了，我搭了計程車。（不加 so）' },
        { en: "I was late, so I took a taxi.", zh: '我遲到了，所以我搭計程車。（不加 because）' }
      ],
      note: '中文習慣「因為…所以…」，但英文兩個連接詞只能二選一！'
    }
  ],
  mistake: {
    wrong: "Because I am tired, so I want to sleep early.",
    right: "Because I am tired, I want to sleep early. / I am tired, so I want to sleep early.",
    why: '英文一句話裡不能同時出現 because 和 so，只要留其中一個就好。'
  },
  remember: '順接 and、轉折 but、選擇與否定並列用 or；because 與 so 死對頭，一句只能留一個！'
};

window.MINDMAP_DATA['A1-23'] = {
  title: 'like / love / hate + V-ing',
  center: 'like · love\nhate + V-ing',
  core: '英文一句話不能有兩個原形動詞直接相撞！在表達喜好的動詞（like / love / enjoy / hate）後面，想接「做某件事」時，最常把動作加上 -ing 變成動名詞。',
  branches: [
    {
      title: '表達程度的五個動詞',
      color: '#D9534F',
      examples: [
        { en: "I love cooking for my friends.", zh: '我超愛煮飯給朋友吃。' },
        { en: "I hate waiting in long lines.", zh: '我討厭排長隊。' }
      ],
      note: 'love（超愛）> really like（很喜歡）> like / enjoy（喜歡）> don\'t mind（不介意）> hate（討厭）'
    },
    {
      title: '後面接名詞 vs. 接 V-ing',
      color: '#E67E22',
      examples: [
        { en: "She likes music.", zh: '她喜歡音樂。（接名詞）' },
        { en: "She likes listening to music.", zh: '她喜歡聽音樂。（接 V-ing）' }
      ],
      note: '接活動或動作時，把動詞加上 -ing，就等於把它變成名詞使用。'
    },
    {
      title: 'enjoy & don\'t mind 只能接 V-ing',
      color: '#27AE60',
      examples: [
        { en: "I enjoy watching movies at home.", zh: '我享受在家看電影。' },
        { en: "I don't mind walking to the station.", zh: '我不介意走路去車站。' }
      ],
      note: 'enjoy 和 don\'t mind 後面「絕對不能」接 to V，一定要用 V-ing！'
    },
    {
      title: 'like / love / hate 也可接 to V',
      color: '#2980B9',
      examples: [
        { en: "I like swimming. / I like to swim.", zh: '我喜歡游泳。（兩者皆可）' },
        { en: "I like to wake up early on weekdays.", zh: '我平日習慣早起。（偏向個人習慣或選擇）' }
      ],
      note: '談興趣嗜好優先用 V-ing 最自然，談特定習慣也可用 to V。'
    },
    {
      title: '小心：would like + to V（想要）',
      color: '#8E44AD',
      examples: [
        { en: "I like traveling.", zh: '我喜歡旅遊。（長期喜好 → V-ing）' },
        { en: "I'd like to travel to Japan this year.", zh: '我今年想去日本旅遊。（此刻願望 → to V）' }
      ],
      note: "would like（縮寫 'd like）意思是「想要」，後面一定要接 to + 原形動詞！"
    },
    {
      title: '問句與回答句型',
      color: '#16A085',
      examples: [
        { en: "What do you like doing in your free time?", zh: '你空閒時間喜歡做什麼？' },
        { en: "I love hiking and taking photos.", zh: '我喜歡爬山和拍照。' }
      ],
      note: '用 and 連接多個興趣時，兩個動詞都要一起加 -ing（hiking and taking）。'
    }
  ],
  mistake: {
    wrong: "I enjoy listen to podcasts on the bus.",
    right: "I enjoy listening to podcasts on the bus.",
    why: 'enjoy 是動詞，後面不能直接接原形動詞 listen，必須改成動名詞 listening。'
  },
  remember: '談興趣用 like / love / enjoy / hate + V-ing；看到 would like（想要）記得改用 to V！'
};

window.MINDMAP_DATA['A1-24'] = {
  title: 'some 與 any 的基本用法',
  center: 'some vs. any',
  core: 'some 和 any 都表示「一些」，可接複數可數名詞或不可數名詞；最大區別在於：肯定句用 some，否定句與一般問句用 any。',
  branches: [
    {
      title: 'some：用於肯定句',
      color: '#D9534F',
      examples: [
        { en: "I bought some apples at the market.", zh: '我在市場買了一些蘋果。（複數可數）' },
        { en: "There is some juice in the fridge.", zh: '冰箱裡有一些果汁。（不可數）' }
      ],
      note: 'some 後面不可接「單數可數名詞」（不說 some apple）。'
    },
    {
      title: 'any：用於否定句（一點也…沒有）',
      color: '#E67E22',
      examples: [
        { en: "I don't have any cash on me.", zh: '我身上沒有帶任何現金。' },
        { en: "There aren't any eggs left.", zh: '沒有剩任何雞蛋了。' }
      ],
      note: 'not ... any 就是「完全沒有」，語氣比單純否定更明確。'
    },
    {
      title: 'any：用於一般疑問句（有沒有…）',
      color: '#27AE60',
      examples: [
        { en: "Do you have any brothers or sisters?", zh: '你有兄弟姊妹嗎？' },
        { en: "Is there any milk in the kitchen?", zh: '廚房裡有牛奶嗎？' }
      ],
      note: '不確定對方有沒有、純粹詢問事實時，疑問句用 any。'
    },
    {
      title: '重要例外：邀請與請求用 some！',
      color: '#2980B9',
      examples: [
        { en: "Would you like some tea?", zh: '你要喝點茶嗎？（禮貌提供）' },
        { en: "Can I have some water, please?", zh: '可以給我一點水嗎？（禮貌請求）' }
      ],
      note: '當你預期對方會說「好」（提供食物、請求幫忙）時，問句要用 some，聽起來更親切！'
    },
    {
      title: 'any 在肯定句＝「任何一個都行」',
      color: '#8E44AD',
      examples: [
        { en: "You can call me at any time.", zh: '你隨時都可以打給我。' },
        { en: "Any seat is fine for me.", zh: '哪個座位對我來說都可以。' }
      ],
      note: '用在肯定句時，any 意思是「隨便哪一個、任何」，可接單數可數名詞。'
    },
    {
      title: '衍生複合詞規則相同',
      color: '#16A085',
      examples: [
        { en: "Someone is at the door.", zh: '有人在門口。（肯定 → someone）' },
        { en: "I didn't buy anything today.", zh: '我今天什麼都沒買。（否定 → anything）' }
      ],
      note: 'something / someone / somewhere 規則同 some；anything / anyone / anywhere 規則同 any。'
    }
  ],
  mistake: {
    wrong: "I don't have some time today.",
    right: "I don't have any time today.",
    why: '否定句中表示「沒有任何…」，應該用 any 而不是 some。'
  },
  remember: '肯定用 some，否定與一般問句用 any；但「請人喝茶、向人要東西」的問句要用 some！'
};

window.MINDMAP_DATA['A1-25'] = {
  title: '形容詞的位置與常見反義詞',
  center: 'Basic\nAdjectives',
  core: '形容詞用來描述人、事、物的特徵。英文的形容詞沒有單複數變化，且只出現在兩個固定位置：名詞前面，或 be 動詞後面。',
  branches: [
    {
      title: '位置 1：放在名詞前面',
      color: '#D9534F',
      examples: [
        { en: "She has a cute cat.", zh: '她有一隻可愛的貓。' },
        { en: "They live in a quiet neighborhood.", zh: '他們住在安靜的社區。' }
      ],
      note: '冠詞 a / an 要跟著緊接在後面的形容詞發音變：an old house、a big apple。'
    },
    {
      title: '位置 2：放在 be / 感官動詞後面',
      color: '#E67E22',
      examples: [
        { en: "This soup is very hot.", zh: '這碗湯非常燙。' },
        { en: "You look tired today.", zh: '你今天看起來很累。' }
      ],
      note: 'be / look / sound / feel / taste / smell 後面直接接形容詞，不加 -ly。'
    },
    {
      title: '形容詞永遠不加 s',
      color: '#27AE60',
      examples: [
        { en: "These are good ideas.", zh: '這些是好點子。（不說 goods ideas）' },
        { en: "I like cheap restaurants.", zh: '我喜歡便宜的餐廳。' }
      ],
      note: '就算名詞是複數，前面的形容詞也永遠保持原形。'
    },
    {
      title: '常見反義詞（外觀與大小）',
      color: '#2980B9',
      examples: [
        { en: "big ↔ small / tall ↔ short / long ↔ short", zh: '大↔小／高↔矮／長↔短' },
        { en: "new ↔ old / heavy ↔ light / clean ↔ dirty", zh: '新↔舊／重↔輕／乾淨↔髒' }
      ],
      note: '成對背反義詞，單字量直接翻倍，描述東西更精準。'
    },
    {
      title: '常見反義詞（感受與生活）',
      color: '#8E44AD',
      examples: [
        { en: "cheap ↔ expensive / easy ↔ difficult", zh: '便宜↔貴／簡單↔困難' },
        { en: "fast ↔ slow / noisy ↔ quiet / safe ↔ dangerous", zh: '快↔慢／吵鬧↔安靜／安全↔危險' }
      ],
      note: '搭配程度副詞 very / really / quite / a little 更有語氣（really cheap、a little noisy）。'
    },
    {
      title: '小心 -ing vs. -ed 形容詞',
      color: '#16A085',
      examples: [
        { en: "The movie is boring.", zh: '這部電影很無聊。（事物令人覺得…）' },
        { en: "I am bored.", zh: '我覺得很無聊。（人的內心感受）' }
      ],
      note: '令人興奮/有趣：exciting / interesting；人感到興奮/有興趣：excited / interested。'
    }
  ],
  mistake: {
    wrong: "Taipei has many talls buildings.",
    right: "Taipei has many tall buildings.",
    why: '形容詞不論修飾單數還是複數名詞，字尾永遠都不加 s。'
  },
  remember: '形容詞不加 s，只放「名詞前」或「be / look 後」；成對背反義詞最快上手。'
};


window.MINDMAP_DATA['A1-26'] = {
  title: '數字、序數與電話號碼',
  center: 'Numbers &\nOrdinals',
  core: '英文數字除了基本計數（基數），還要分清楚表示排名與日期的「序數」，以及口語唸電話號碼、價錢與門牌的習慣。',
  branches: [
    {
      title: '最容易聽混的 -teen vs. -ty',
      color: '#D9534F',
      examples: [
        { en: "thirteen (13) vs. thirty (30)", zh: '13（重音在後）vs. 30（重音在前）' },
        { en: "fifteen (15) vs. fifty (50)", zh: '15 vs. 50（注意拼字不是 fiveteen）' }
      ],
      note: '-teen 重音在第二音節且拉長；-ty 重音在第一音節且短促。'
    },
    {
      title: '百與千的唸法（hundred / thousand）',
      color: '#E67E22',
      examples: [
        { en: "NT$250 → two hundred and fifty dollars", zh: '台幣兩百五十元' },
        { en: "1,500 → one thousand five hundred", zh: '一千五百（口語也常說 fifteen hundred）' }
      ],
      note: '前面有明確數字時，hundred / thousand 不加 s（two hundred，不說 two hundreds）。'
    },
    {
      title: '序數 1～3（不規則）與一般變化',
      color: '#27AE60',
      examples: [
        { en: "1st first · 2nd second · 3rd third", zh: '第一、第二、第三（不規則必背）' },
        { en: "5th fifth · 9th ninth · 12th twelfth", zh: '第五、第九、第十二（注意拼法小變化）' }
      ],
      note: '4 以上多半加 -th；21st 是 twenty-first，序數前面通常要加 the（the first floor）。'
    },
    {
      title: '序數的三大生活用途',
      color: '#2980B9',
      examples: [
        { en: "My office is on the 8th floor.", zh: '我的辦公室在八樓。（樓層）' },
        { en: "Today is October 10th.", zh: '今天是十月十日。（日期）' },
        { en: "She won first prize!", zh: '她贏得第一名！（名次）' }
      ],
      note: '樓層、日期、排名、幾週年紀念（our fifth anniversary）都要用序數。'
    },
    {
      title: '電話號碼與房號的唸法',
      color: '#8E44AD',
      examples: [
        { en: "0912-345-678 → oh-nine-one-two, three-four-five, six-seven-eight", zh: '電話號碼一個一個唸，0 常唸 oh' },
        { en: "Room 305 → Room three-oh-five", zh: '305 號房（不唸 three hundred and five）' }
      ],
      note: '重複的兩個數字可唸 double（如 88 → double eight）；電話裡的 0 口語多唸 oh 或 zero。'
    },
    {
      title: '中文「萬」的換算（無專字）',
      color: '#16A085',
      examples: [
        { en: "10,000 → ten thousand", zh: '一萬（十個千）' },
        { en: "50,000 → fifty thousand", zh: '五萬（五十個千）' }
      ],
      note: '英文三位一撇（thousand / million），沒有「萬」這個單位，看到一萬先想 ten thousand！'
    }
  ],
  mistake: {
    wrong: "This jacket costs two thousands dollars.",
    right: "This jacket costs two thousand dollars.",
    why: 'hundred、thousand、million 前面只要有具體數字（two / five），字尾一律不加 s。'
  },
  remember: '1st / 2nd / 3rd 不規則，樓層日期用序數；電話號碼單個唸、0 唸 oh，一萬就是 ten thousand。'
};

window.MINDMAP_DATA['A1-27'] = {
  title: '時間、星期、月份與日期',
  center: 'Time &\nDates',
  core: '英文說時間有「直接唸數字」與「幾分過／差幾分」兩種講法；星期與月份字首永遠大寫，說日期時要記得用序數。',
  branches: [
    {
      title: '報時最簡單法：直接唸數字',
      color: '#D9534F',
      examples: [
        { en: "7:00 → seven o'clock", zh: '七點整' },
        { en: "8:15 → eight fifteen / 9:30 → nine thirty", zh: '八點十五分／九點半' },
        { en: "6:05 → six oh five", zh: '六點零五分（個位分鐘中間加 oh）' }
      ],
      note: 'a.m. 是早上（午夜 12 點到中午 12 點前），p.m. 是下午到晚上；不與 o\'clock 連用。'
    },
    {
      title: '進階報時：past（過）與 to（差）',
      color: '#E67E22',
      examples: [
        { en: "7:15 → a quarter past seven", zh: '七點十五分（過一刻）' },
        { en: "7:30 → half past seven", zh: '七點半' },
        { en: "7:45 → a quarter to eight", zh: '差一刻八點（七點四十五）' }
      ],
      note: 'a quarter = 15 分鐘，half = 30 分鐘；聽力很常出現這種講法。'
    },
    {
      title: '星期一到星期日（字首大寫）',
      color: '#27AE60',
      examples: [
        { en: "Mon · Tue · Wed · Thu · Fri (weekdays)", zh: '星期一到五（平日）' },
        { en: "Sat · Sun (weekend)", zh: '星期六、日（週末）' }
      ],
      note: 'Monday / Tuesday / Wednesday（d 不發音）/ Thursday / Friday / Saturday / Sunday，介系詞用 on。'
    },
    {
      title: '十二個月份（字首大寫）',
      color: '#2980B9',
      examples: [
        { en: "Jan · Feb · Mar · Apr · May · Jun", zh: '一月到六月' },
        { en: "Jul · Aug · Sep · Oct · Nov · Dec", zh: '七月到十二月' }
      ],
      note: 'January / February（常拼錯）/ March / April / May / June / July / August / September / October / November / December。'
    },
    {
      title: '日期的寫法與唸法',
      color: '#8E44AD',
      examples: [
        { en: "Written: May 5 / Spoken: May fifth", zh: '美式：月在前、日在後（五月五日）' },
        { en: "Written: 5 May / Spoken: the fifth of May", zh: '英式：日在前、月在後' }
      ],
      note: '寫的時候可省略 th（May 5），但開口唸一定要唸序數（May fifth）！'
    },
    {
      title: '問時間與問日期',
      color: '#16A085',
      examples: [
        { en: "What time is it? — It's ten twenty.", zh: '現在幾點？— 十點二十。' },
        { en: "What day is today? — It's Wednesday.", zh: '今天星期幾？— 星期三。' },
        { en: "What's the date today? — It's June 1st.", zh: '今天幾月幾號？— 六月一日。' }
      ],
      note: 'What day 問星期幾；What\'s the date 問幾月幾號，別問反了！'
    }
  ],
  mistake: {
    wrong: "What day is today? — Today is May 10.",
    right: "What's the date today? — It's May 10th.",
    why: 'What day 問的是星期幾（Monday ~ Sunday）；問幾月幾號要用 What\'s the date，且開頭主詞習慣用 It。'
  },
  remember: '星期月份必大寫；問星期用 What day，問幾號用 What\'s the date，開口唸日期要加序數！'
};

window.MINDMAP_DATA['A1-28'] = {
  title: '家人與親屬稱謂',
  center: 'Family &\nRelatives',
  core: '英文的親屬稱謂比中文精簡得多，不分父系母系、多半也不分長幼，只要在前面加 older / younger 就能表達哥姊弟妹。',
  branches: [
    {
      title: '核心家庭（Immediate Family）',
      color: '#D9534F',
      examples: [
        { en: "parents (father / mother)", zh: '父母（爸爸 dad / 媽媽 mom）' },
        { en: "children (son / daughter)", zh: '子女（兒子／女兒）' },
        { en: "husband / wife", zh: '丈夫／妻子' }
      ],
      note: 'siblings 是「兄弟姊妹」的統稱（Do you have any siblings?）。'
    },
    {
      title: '哥哥姊姊 vs. 弟弟妹妹',
      color: '#E67E22',
      examples: [
        { en: "older brother / older sister", zh: '哥哥／姊姊（也常說 big brother / sister）' },
        { en: "younger brother / younger sister", zh: '弟弟／妹妹（也常說 little brother / sister）' }
      ],
      note: '口語常直接叫兄弟姊妹的名字，介紹時才說 my older brother。'
    },
    {
      title: '祖父母與孫輩',
      color: '#27AE60',
      examples: [
        { en: "grandparents (grandfather / grandmother)", zh: '祖父母／外祖父母（grandpa / grandma）' },
        { en: "grandchildren (grandson / granddaughter)", zh: '孫子／孫女' }
      ],
      note: '英文的 grandpa / grandma 不分爺爺外公、奶奶外婆，需要區分時說 my mom\'s parents。'
    },
    {
      title: '親戚統稱（超省力！）',
      color: '#2980B9',
      examples: [
        { en: "uncle / aunt", zh: '伯父、叔叔、舅舅、姑丈、姨丈／姑姑、阿姨、嬸嬸、舅媽' },
        { en: "cousin", zh: '堂兄弟姊妹、表兄弟姊妹（男女長幼都叫 cousin）' },
        { en: "nephew / niece", zh: '姪子、外甥／姪女、外甥女' }
      ],
      note: '只要是父母的平輩男親戚都是 uncle，女親戚都是 aunt，平輩堂表親全都是 cousin！'
    },
    {
      title: '姻親（-in-law）與婚姻狀態',
      color: '#8E44AD',
      examples: [
        { en: "father-in-law / mother-in-law", zh: '公公、岳父／婆婆、岳母' },
        { en: "brother-in-law / sister-in-law", zh: '姊夫、妹夫、大伯、小叔／大嫂、弟媳、大姑、小姨' }
      ],
      note: 'single（單身）、married（已婚，be married to 某人）、engaged（訂婚）、divorced（離婚）。'
    },
    {
      title: '介紹家庭的萬用句',
      color: '#16A085',
      examples: [
        { en: "There are four people in my family.", zh: '我家有四口人。' },
        { en: "I'm an only child.", zh: '我是獨生子／獨生女。' }
      ],
      note: '切記別說 My family has four people，最自然道地的是 There are ... people in my family。'
    }
  ],
  mistake: {
    wrong: "She is married with a doctor.",
    right: "She is married to a doctor.",
    why: '英文「和某人結婚」的固定介系詞是 be married to（不是 with）。'
  },
  remember: '英文親戚不分父系母系：uncle / aunt / cousin 全包；介紹家庭人數用 There are ... in my family。'
};

window.MINDMAP_DATA['A1-29'] = {
  title: '日常作息與常見動詞',
  center: 'Daily\nRoutines',
  core: '描述你從早到晚的一天，只要把時間順序和這六組高頻日常動詞片語串起來，就能流利講出完整的一段英文。',
  branches: [
    {
      title: '早晨起床流程',
      color: '#D9534F',
      examples: [
        { en: "I wake up at 6:30 and get up at 6:45.", zh: '我六點半醒來，六點四十五分起床。' },
        { en: "Then I brush my teeth and wash my face.", zh: '接著我刷牙洗臉。' }
      ],
      note: 'wake up = 醒來睜眼；get up = 離開床鋪；get dressed = 穿好衣服。'
    },
    {
      title: '通勤上學與上班',
      color: '#E67E22',
      examples: [
        { en: "I leave home at 7:40.", zh: '我七點四十分出門。' },
        { en: "I go to work by MRT / take the MRT to work.", zh: '我搭捷運上班。' }
      ],
      note: 'go to school / go to work / go home（注意 home 前面不加 to！）。'
    },
    {
      title: '白天工作與學習',
      color: '#27AE60',
      examples: [
        { en: "I start work at 9:00 and finish at 6:00.", zh: '我九點開始上班，六點下班。' },
        { en: "I have a quick lunch at noon.", zh: '我中午快速吃個午餐。' }
      ],
      note: 'check emails（收信）、have a meeting（開會）、take a break（休息一下）。'
    },
    {
      title: '下班與家事',
      color: '#2980B9',
      examples: [
        { en: "I get home around 6:30 p.m.", zh: '我大概晚上六點半到家。' },
        { en: "I cook dinner and do the dishes.", zh: '我煮晚餐並洗碗。' }
      ],
      note: 'do the laundry（洗衣服）、clean the room（打掃房間）、take out the trash（倒垃圾）。'
    },
    {
      title: '晚上放鬆與就寢',
      color: '#8E44AD',
      examples: [
        { en: "I take a shower and watch YouTube.", zh: '我洗個澡然後看 YouTube。' },
        { en: "I usually go to bed at 11:30.", zh: '我通常十一點半上床睡覺。' }
      ],
      note: 'go to bed（上床準備睡）vs. fall asleep（真正睡著）；stay up late（熬夜）。'
    },
    {
      title: '串聯整天的順序詞',
      color: '#16A085',
      examples: [
        { en: "First, I make coffee. Then, I check my phone.", zh: '首先我泡咖啡，然後我看手機。' },
        { en: "After dinner, I go for a walk.", zh: '晚餐後，我去散步。' }
      ],
      note: 'First → Then → Next → After that → Finally，讓日常敘述更有條理。'
    }
  ],
  mistake: {
    wrong: "I go to home at seven every evening.",
    right: "I go home at seven every evening.",
    why: 'home 在這裡當副詞「回家」，前面不需要加介系詞 to（get home、arrive home 亦同）。'
  },
  remember: 'wake up 醒來、get up 起床；go to work 要加 to，但 go home / get home 絕不加 to！'
};

window.MINDMAP_DATA['A1-30'] = {
  title: '顏色、衣物與外觀描述',
  center: 'Clothes &\nAppearance',
  core: '形容一個人的穿著與外貌時，記得區分「固定長相用 have / be」與「當下穿著用 be wearing」，並把尺寸、顏色放對順序。',
  branches: [
    {
      title: '常見顏色與深淺',
      color: '#D9534F',
      examples: [
        { en: "light blue / dark green / bright yellow", zh: '淺藍色／深綠色／亮黃色' },
        { en: "red · orange · yellow · green · blue · purple · pink · brown · gray · black · white", zh: '基本色系一覽' }
      ],
      note: '淺色加 light、深色加 dark，立刻讓顏色描述更精準。'
    },
    {
      title: '上衣、外套與洋裝',
      color: '#E67E22',
      examples: [
        { en: "a T-shirt · a shirt · a sweater · a hoodie", zh: 'T 恤、襯衫、毛衣、帽 T' },
        { en: "a jacket · a coat · a dress · a skirt", zh: '夾克外套、大衣、洋裝、裙子' }
      ],
      note: '單件上衣與裙子皆為單數可數名詞，前面記得加 a。'
    },
    {
      title: '成雙成對的衣物（恆複數！）',
      color: '#27AE60',
      examples: [
        { en: "jeans · pants · shorts · sneakers · socks · glasses", zh: '牛仔褲、長褲、短褲、球鞋、襪子、眼鏡' },
        { en: "I bought a pair of white sneakers.", zh: '我買了一雙白球鞋。' }
      ],
      note: '褲子、鞋子、襪子、眼鏡都是複數（配 are），計算「一件／一雙」要用 a pair of。'
    },
    {
      title: '身高體型用 be 動詞',
      color: '#2980B9',
      examples: [
        { en: "He is tall and slim.", zh: '他又高又苗條。' },
        { en: "She is of medium height.", zh: '她中等身高。' }
      ],
      note: 'tall（高）、short（矮）、slim（苗條）、chubby（微胖可愛）；形容人別直接說 fat，較不禮貌。'
    },
    {
      title: '頭髮與眼睛用 have / has',
      color: '#8E44AD',
      examples: [
        { en: "She has long, straight, black hair.", zh: '她有一頭黑色長直髮。' },
        { en: "He has short curly hair and brown eyes.", zh: '他有捲短髮和棕色眼睛。' }
      ],
      note: 'hair 不可數（不加 a 也不加 s）！形容順序：長短 → 捲直 → 顏色 + hair。'
    },
    {
      title: '問長相 vs. 問個性',
      color: '#16A085',
      examples: [
        { en: "What does he look like? — He's tall and wears glasses.", zh: '他長什麼樣子？（問外貌）' },
        { en: "What is he like? — He's very friendly.", zh: '他這個人怎麼樣？（問個性）' }
      ],
      note: 'look like 問外表長相；be like 問個性為人，兩句長很像但意思完全不同。'
    }
  ],
  mistake: {
    wrong: "She has a long black hairs.",
    right: "She has long black hair.",
    why: 'hair 指「一整頭頭髮」時是不可數名詞，前面不加 a，字尾也不加 s。'
  },
  remember: '身高體型用 be，五官頭髮用 have（hair 不可數），褲鞋眼鏡恆複數用 a pair of！'
};

window.MINDMAP_DATA['A1-31'] = {
  title: '房間、家具與居家用品',
  center: 'Home &\nFurniture',
  core: '介紹自己的家或租屋處時，先把「房間名稱」分清楚，再搭配 There is / There are 和地點介系詞描述裡面的家具擺設。',
  branches: [
    {
      title: '家裡的空間與房間',
      color: '#D9534F',
      examples: [
        { en: "living room · bedroom · kitchen · bathroom", zh: '客廳、臥室、廚房、浴室' },
        { en: "dining room · balcony · hallway · garage", zh: '飯廳、陽台、走廊、車庫' }
      ],
      note: '台灣常見住處類型：apartment（公寓／大樓住家）、house（透天厝）、studio（套房）。'
    },
    {
      title: '客廳家具（Living Room）',
      color: '#E67E22',
      examples: [
        { en: "There's a big sofa and a coffee table.", zh: '有一張大沙發和一張茶几。' },
        { en: "The TV is on the wall.", zh: '電視掛在牆上。' }
      ],
      note: 'sofa / couch（沙發）、armchair（扶手椅）、bookshelf（書架）、rug / carpet（地毯）、curtains（窗簾）。'
    },
    {
      title: '臥室用品（Bedroom）',
      color: '#27AE60',
      examples: [
        { en: "My desk is next to the window.", zh: '我的書桌在窗戶旁邊。' },
        { en: "I need a softer pillow and a warm blanket.", zh: '我需要一個更軟的枕頭和一條暖被子。' }
      ],
      note: 'bed（床）、closet / wardrobe（衣櫃）、lamp（檯燈）、mirror（鏡子）、desk（書桌）。'
    },
    {
      title: '廚房與家電（Kitchen）',
      color: '#2980B9',
      examples: [
        { en: "Put the leftover food in the fridge.", zh: '把剩菜放進冰箱。' },
        { en: "We use a microwave to heat up lunch.", zh: '我們用微波爐加熱午餐。' }
      ],
      note: 'fridge / refrigerator（冰箱）、stove（瓦斯爐）、oven（烤箱）、sink（流理台）、rice cooker（電鍋）。'
    },
    {
      title: '浴室用品（Bathroom）',
      color: '#8E44AD',
      examples: [
        { en: "Where are the clean towels?", zh: '乾淨的毛巾在哪裡？' },
        { en: "Don't forget your toothbrush and toothpaste.", zh: '別忘了你的牙刷和牙膏。' }
      ],
      note: 'shower（淋浴）、bathtub（浴缸）、toilet（馬桶）、soap（肥皂）、shampoo（洗髮精）、hair dryer（吹風機）。'
    },
    {
      title: 'furniture 是不可數名詞！',
      color: '#16A085',
      examples: [
        { en: "We bought some new furniture.", zh: '我們買了一些新家具。（不加 s）' },
        { en: "That's a nice piece of furniture.", zh: '那是一件很漂亮的家具。' }
      ],
      note: 'furniture（家具）是集合不可數名詞，永遠不寫 furnitures，單件用 a piece of furniture。'
    }
  ],
  mistake: {
    wrong: "My new apartment has many nice furnitures.",
    right: "My new apartment has a lot of nice furniture.",
    why: 'furniture 是不可數名詞，字尾不能加 s，也不能用 many 修飾。'
  },
  remember: '介紹房間用 There is / are + 家具 + 介系詞；切記 furniture 不可數，永遠不加 s！'
};

window.MINDMAP_DATA['A1-32'] = {
  title: '食物、飲料與三餐',
  center: 'Food &\nDrinks',
  core: '聊飲食是日常生活中最常開的話題，除了記住常見食材與三餐，也要注意食物的可數／不可數以及形容口味的字。',
  branches: [
    {
      title: '三餐與點心',
      color: '#D9534F',
      examples: [
        { en: "breakfast · lunch · dinner · brunch", zh: '早餐、午餐、晚餐、早午餐' },
        { en: "What do you want for lunch?", zh: '你午餐想吃什麼？（for + 三餐）' }
      ],
      note: 'snack（點心零食）、dessert（飯後甜點，注意兩個 s；desert 是一個 s 的沙漠！）。'
    },
    {
      title: '主食與肉類海鮮',
      color: '#E67E22',
      examples: [
        { en: "rice · noodles · bread · pasta · dumplings", zh: '飯、麵、麵包、義大利麵、水餃' },
        { en: "chicken · pork · beef · fish · shrimp · eggs", zh: '雞肉、豬肉、牛肉、魚、蝦、蛋' }
      ],
      note: 'noodles 與 dumplings 常用複數；rice、bread、meat（chicken / pork / beef）多為不可數。'
    },
    {
      title: '蔬菜與水果',
      color: '#27AE60',
      examples: [
        { en: "tomatoes · potatoes · carrots · onions · lettuce", zh: '番茄、馬鈴薯、紅蘿蔔、洋蔥、生菜' },
        { en: "apples · bananas · oranges · strawberries · mangoes", zh: '蘋果、香蕉、柳橙、草莓、芒果' }
      ],
      note: 'fruit 泛指水果常不可數（Eat more fruit.）；vegetables 蔬菜則常用複數。'
    },
    {
      title: '常見飲料與手搖飲說法',
      color: '#2980B9',
      examples: [
        { en: "water · tea · coffee · milk · orange juice · soda", zh: '水、茶、咖啡、牛奶、柳橙汁、汽水' },
        { en: "I'd like a bubble tea, less ice and half sugar.", zh: '我要一杯珍珠奶茶，少冰半糖。' }
      ],
      note: '無糖 sugar-free / no sugar、微糖 30% sugar、去冰 no ice、少冰 less ice、熱的 hot。'
    },
    {
      title: '形容口味與口感',
      color: '#8E44AD',
      examples: [
        { en: "sweet · sour · salty · bitter · spicy", zh: '甜的、酸的、鹹的、苦的、辣的' },
        { en: "The fried chicken is crispy and delicious!", zh: '這炸雞酥脆又美味！' }
      ],
      note: 'fresh（新鮮的）、juicy（多汁的）、yummy / tasty（好吃的）、too oily（太油）。'
    },
    {
      title: '常見烹調方式',
      color: '#16A085',
      examples: [
        { en: "fried rice / boiled eggs / grilled chicken", zh: '炒飯／水煮蛋／烤雞' },
        { en: "steamed buns / roast beef", zh: '包子、饅頭（蒸的）／烤牛肉' }
      ],
      note: '看懂菜單必備：fried（炸／炒）、boiled（水煮）、steamed（清蒸）、grilled / baked（燒烤／烘焙）。'
    }
  ],
  mistake: {
    wrong: "I eat a bread and a milk for breakfast.",
    right: "I have some bread and a glass of milk for breakfast.",
    why: 'bread 和 milk 都是不可數名詞，不能直接加 a，要改用 some 或量詞（a slice of / a glass of）。'
  },
  remember: '「某餐吃什麼」用 for breakfast / lunch / dinner；甜酸苦辣鹹配菜單烹調字最實用！'
};

window.MINDMAP_DATA['A1-33'] = {
  title: '天氣與四季表達',
  center: 'Weather &\nSeasons',
  core: '英文聊天氣幾乎都是用虛主詞 It 開頭！記住「名詞加 -y 變形容詞」的規律，就能輕鬆描述各種天氣。',
  branches: [
    {
      title: '問天氣的三種自然句型',
      color: '#D9534F',
      examples: [
        { en: "How's the weather today?", zh: '今天天氣如何？' },
        { en: "What's the weather like in Taipei?", zh: '台北的天氣怎麼樣？' }
      ],
      note: '注意：How is the weather?（不加 like）；What is the weather like?（要加 like）。'
    },
    {
      title: '名詞 + y ＝ 天氣形容詞',
      color: '#E67E22',
      examples: [
        { en: "sun → sunny / rain → rainy / cloud → cloudy", zh: '晴朗的／下雨的／多雲的' },
        { en: "wind → windy / snow → snowy / fog → foggy", zh: '風大的／下雪的／起霧的' }
      ],
      note: '套用句型：It\'s + 天氣形容詞（It\'s sunny and windy today.）。'
    },
    {
      title: '正在下雨／下雪：動詞用法',
      color: '#27AE60',
      examples: [
        { en: "It's raining heavily outside. Take an umbrella!", zh: '外面正下大雨，帶把傘吧！' },
        { en: "It rarely snows in Taiwan.", zh: '台灣很少下雪。' }
      ],
      note: 'rain 和 snow 本身可以是動詞：It\'s raining.（正在下雨）vs. It\'s rainy.（多雨的天氣）。'
    },
    {
      title: '溫度與體感形容詞',
      color: '#2980B9',
      examples: [
        { en: "hot · warm · cool · chilly · cold · freezing", zh: '熱、溫暖、涼爽、微冷、冷、冷到結冰' },
        { en: "Summer in Taiwan is very hot and humid.", zh: '台灣的夏天又熱又潮濕。' }
      ],
      note: 'humid（潮濕悶熱）、dry（乾燥）、typhoon（颱風）都是台灣人超常用的天氣字。'
    },
    {
      title: '四季與介系詞 in',
      color: '#8E44AD',
      examples: [
        { en: "spring · summer · fall (autumn) · winter", zh: '春、夏、秋、冬' },
        { en: "I love eating hot pot in winter.", zh: '我喜歡在冬天吃火鍋。' }
      ],
      note: '美式常用 fall、英式常用 autumn；四季前面用 in，且字首不大寫。'
    },
    {
      title: '報氣溫（degrees）',
      color: '#16A085',
      examples: [
        { en: "It's 28 degrees today.", zh: '今天 28 度。' },
        { en: "It's minus 5 degrees in Hokkaido.", zh: '北海道現在零下五度。' }
      ],
      note: '攝氏是 Celsius (°C)，華氏是 Fahrenheit (°F)，日常直接說 It\'s 25 degrees 即可。'
    }
  ],
  mistake: {
    wrong: "Today is very hot and raining.",
    right: "It is very hot and raining today.",
    why: '英文描述天氣習慣用虛主詞 It 當主詞，把時間副詞 today 放到句尾最自然。'
  },
  remember: '聊天氣一律 It 開頭！名詞加 y 變形容詞（sunny / rainy / windy），四季配 in 不大寫。'
};

window.MINDMAP_DATA['A1-34'] = {
  title: '常見職業與工作場所',
  center: 'Jobs &\nWorkplaces',
  core: '問別人的職業用 What do you do?，回答時記得「職業名稱是可數單數名詞」，前面一定要加上 a 或 an！',
  branches: [
    {
      title: '問職業與回答句型',
      color: '#D9534F',
      examples: [
        { en: "What do you do? — I'm an engineer.", zh: '你是做什麼的？— 我是工程師。' },
        { en: "Where do you work? — I work at a hospital.", zh: '你在哪裡工作？— 我在醫院工作。' }
      ],
      note: '也常問 What\'s your job?，但 What do you do? 更自然道地。'
    },
    {
      title: '常見醫療與教育職業',
      color: '#E67E22',
      examples: [
        { en: "a doctor · a nurse · a dentist · a pharmacist", zh: '醫生、護理師、牙醫、藥師' },
        { en: "a teacher · a student · a professor", zh: '老師、學生、教授' }
      ],
      note: 'work in a hospital / clinic（醫院／診所）；work at a school / university（學校／大學）。'
    },
    {
      title: '商業、科技與創意職業',
      color: '#27AE60',
      examples: [
        { en: "an office worker · an engineer · a designer", zh: '上班族、工程師、設計師' },
        { en: "an accountant · a manager · a salesperson", zh: '會計師、經理、業務員' }
      ],
      note: '注意母音開頭用 an：an engineer、an accountant、an artist、an actor。'
    },
    {
      title: '服務業與公共安全職業',
      color: '#2980B9',
      examples: [
        { en: "a chef · a waiter / server · a barista", zh: '主廚、服務生、咖啡師' },
        { en: "a police officer · a firefighter · a driver", zh: '警察、消防員、司機' }
      ],
      note: 'work in a restaurant / café / hotel / store。'
    },
    {
      title: 'work for / work in / work as 搭配',
      color: '#8E44AD',
      examples: [
        { en: "He works for a tech company.", zh: '他在一家科技公司上班。（work for + 公司）' },
        { en: "She works as a freelance writer.", zh: '她擔任自由接案作家。（work as + 職稱）' }
      ],
      note: 'work at / in + 地點｜work for + 公司或老闆｜work as + 職業｜work from home（在家工作）。'
    },
    {
      title: '常見字尾規律（-er / -or / -ist）',
      color: '#16A085',
      examples: [
        { en: "teach → teacher / drive → driver / bake → baker", zh: '動詞加 -er 表示做這件事的人' },
        { en: "art → artist / science → scientist / piano → pianist", zh: '專業領域常加 -ist' }
      ],
      note: '記住 -er / -or / -ist 字尾，看到新職業字就能猜出意思！'
    }
  ],
  mistake: {
    wrong: "My brother is engineer in Hsinchu.",
    right: "My brother is an engineer in Hsinchu.",
    why: '單數職業名稱前面一定要加冠詞 a 或 an，engineer 為母音開頭，所以要用 an。'
  },
  remember: '問職業用 What do you do?；答職業必加 a / an；公司用 work for，職稱用 work as！'
};

window.MINDMAP_DATA['A1-35'] = {
  title: '交通工具與城市地點',
  center: 'Transport &\nCity Places',
  core: '表達「搭什麼交通工具」有兩種最常用的方式：句尾用「by + 交通工具（不加冠詞）」，或直接用動詞 take / ride / drive。',
  branches: [
    {
      title: '常見交通工具',
      color: '#D9534F',
      examples: [
        { en: "bus · MRT / subway · train · high-speed rail (HSR)", zh: '公車、捷運／地鐵、火車、高鐵' },
        { en: "car · taxi · scooter · bicycle / bike · plane", zh: '汽車、計程車、機車、腳踏車、飛機' }
      ],
      note: '台灣常騎的速克達機車叫 scooter，重機是 motorcycle。'
    },
    {
      title: '方式 1：by + 交通工具（無冠詞）',
      color: '#E67E22',
      examples: [
        { en: "I go to work by MRT.", zh: '我搭捷運上班。（不說 by the MRT）' },
        { en: "She goes to school on foot.", zh: '她走路去上學。（走路固定用 on foot！）' }
      ],
      note: 'by bus / by train / by car / by bike 中間絕對不加 a / the / my；走路則是 on foot 或直接用 walk。'
    },
    {
      title: '方式 2：動詞 take / ride / drive',
      color: '#27AE60',
      examples: [
        { en: "I take the bus to school.", zh: '我搭公車上學。（大眾運輸用 take）' },
        { en: "He rides a scooter to work.", zh: '他騎機車上班。（兩輪用 ride）' },
        { en: "My dad drives a car.", zh: '我爸開車。（汽車用 drive）' }
      ],
      note: '動詞後面要加冠詞（take a taxi / take the MRT / ride a bike）。'
    },
    {
      title: '上車與下車（超常搞混！）',
      color: '#2980B9',
      examples: [
        { en: "get on / get off the bus (MRT / train / plane)", zh: '上／下公車（能站著走動的大眾運輸用 on / off）' },
        { en: "get in / get out of the car (taxi)", zh: '上／下汽車、計程車（要彎腰坐進去的用 in / out of）' }
      ],
      note: '記法：能在車廂內站起來走動用 get on / off；只能坐著的小車用 get in / out of。'
    },
    {
      title: '城市必備地點（日常辦事）',
      color: '#8E44AD',
      examples: [
        { en: "bank · post office · pharmacy · supermarket", zh: '銀行、郵局、藥局、超市' },
        { en: "convenience store · library · hospital · police station", zh: '便利商店、圖書館、醫院、警察局' }
      ],
      note: 'airport（機場）、bus stop（公車站牌）、train station（火車站）。'
    },
    {
      title: '城市休閒與消費地點',
      color: '#16A085',
      examples: [
        { en: "night market · shopping mall · movie theater", zh: '夜市、購物中心、電影院' },
        { en: "museum · park · bakery · bookstore · gym", zh: '博物館、公園、麵包店、書店、健身房' }
      ],
      note: '逛街用 shopping mall / department store；台灣夜市直接說 night market 最道地。'
    }
  ],
  mistake: {
    wrong: "I usually go to school by foot.",
    right: "I usually go to school on foot. / I usually walk to school.",
    why: '交通工具用 by（by bus / by MRT），但「走路」是固定片語 on foot，不用 by foot。'
  },
  remember: 'by + 交通工具不加冠詞，走路用 on foot；大眾運輸 get on / off，小車 get in / out of！'
};

window.MINDMAP_DATA['A1-36'] = {
  title: '身體部位與基本不適',
  center: 'Body &\nHealth Basics',
  core: '出國旅遊或看醫生時，只要會說基本身體部位，再套用「I have a ...」和「My ... hurts.」兩個萬用句型就能清楚表達哪裡不舒服。',
  branches: [
    {
      title: '頭部與五官',
      color: '#D9534F',
      examples: [
        { en: "head · hair · face · eyes · ears · nose · mouth", zh: '頭、頭髮、臉、眼睛、耳朵、鼻子、嘴巴' },
        { en: "tooth (teeth) · neck · throat", zh: '牙齒、脖子、喉嚨' }
      ],
      note: '注意複數：one tooth → two teeth。'
    },
    {
      title: '身體與四肢',
      color: '#E67E22',
      examples: [
        { en: "shoulder · arm · hand · finger · chest · back", zh: '肩膀、手臂、手、手指、胸口、背' },
        { en: "stomach · leg · knee · foot (feet) · toe", zh: '肚子／胃、腿、膝蓋、腳、腳趾' }
      ],
      note: '注意複數：one foot → two feet；hand 是手掌，arm 是整條手臂。'
    },
    {
      title: '句型 1：I have a + 部位-ache（痛）',
      color: '#27AE60',
      examples: [
        { en: "I have a headache / stomachache.", zh: '我頭痛／胃痛（肚子痛）。' },
        { en: "He has a toothache / backache.", zh: '他牙痛／背痛。' }
      ],
      note: 'ache 發音為 /eɪk/，前面記得加冠詞 a！'
    },
    {
      title: '句型 2：My + 部位 + hurt(s)',
      color: '#2980B9',
      examples: [
        { en: "My back hurts.", zh: '我的背好痛。（單數部位 → hurts）' },
        { en: "My feet hurt after hiking.", zh: '爬完山我的雙腳好痛。（複數部位 → hurt）' }
      ],
      note: '這是最萬用的句型！不知道專有名詞時，直接指著部位說 My ... hurts!。'
    },
    {
      title: '感冒與常見症狀',
      color: '#8E44AD',
      examples: [
        { en: "I have a cold / a fever / a cough.", zh: '我感冒了／發燒了／咳嗽。' },
        { en: "I have a sore throat and a runny nose.", zh: '我喉嚨痛而且流鼻水。' }
      ],
      note: 'I feel dizzy.（我頭暈）、I feel sick.（我覺得不舒服／想吐）。'
    },
    {
      title: '關心與建議的常用句',
      color: '#16A085',
      examples: [
        { en: "What's wrong? / Are you okay?", zh: '怎麼了？／你還好嗎？' },
        { en: "Take some medicine and get some rest.", zh: '吃點藥然後好好休息。' }
      ],
      note: '吃藥用 take medicine（不用 eat medicine！）；祝早日康復：Get well soon!。'
    }
  ],
  mistake: {
    wrong: "You should eat some medicine and rest.",
    right: "You should take some medicine and rest.",
    why: '中文說「吃藥」，但英文的固定搭配是 take medicine（不是 eat medicine）。'
  },
  remember: '哪裡痛就說 My ... hurts!；感冒發燒用 I have a ...；吃藥用 take medicine，不說 eat！'
};

window.MINDMAP_DATA['A1-37'] = {
  title: '興趣、運動與休閒活動',
  center: 'Hobbies &\nFree Time',
  core: '聊興趣是交朋友最快的方式！記住常見休閒活動的英文說法，並學會用 What do you do in your free time? 開啟話題。',
  branches: [
    {
      title: '問興趣與回答句型',
      color: '#D9534F',
      examples: [
        { en: "What do you do in your free time?", zh: '你空閒時間都做什麼？' },
        { en: "I'm into photography and baking.", zh: '我最近很迷攝影和烘焙。' }
      ],
      note: 'I like / love / enjoy + V-ing，或用 be into + 名詞 / V-ing 表示「很迷…」。'
    },
    {
      title: '居家靜態興趣',
      color: '#E67E22',
      examples: [
        { en: "reading books · watching dramas · listening to music", zh: '看書、追劇、聽音樂' },
        { en: "cooking · baking · drawing · playing video games", zh: '做菜、烘焙、畫畫、打電動' }
      ],
      note: '追劇也可說 binge-watching shows；玩桌遊是 playing board games。'
    },
    {
      title: '戶外與旅遊活動',
      color: '#27AE60',
      examples: [
        { en: "hiking · camping · cycling · traveling", zh: '爬山健行、露營、騎單車、旅遊' },
        { en: "taking photos · going to the beach", zh: '拍照、去海邊' }
      ],
      note: '戶外活動常搭配 go + V-ing（go hiking、go camping、go swimming）。'
    },
    {
      title: '常見球類與運動',
      color: '#2980B9',
      examples: [
        { en: "basketball · baseball · badminton · tennis · soccer", zh: '籃球、棒球、羽球、網球、足球' },
        { en: "swimming · jogging · yoga · working out", zh: '游泳、慢跑、瑜珈、重訓健身' }
      ],
      note: '去健身房運動叫 go to the gym 或 work out。'
    },
    {
      title: '音樂與藝術嗜好',
      color: '#8E44AD',
      examples: [
        { en: "playing the guitar / piano", zh: '彈吉他／彈鋼琴（樂器要加 the）' },
        { en: "singing karaoke · going to concerts", zh: '唱 KTV／去聽演唱會' }
      ],
      note: '注意：球類不加 the（play tennis），樂器要加 the（play the piano）。'
    },
    {
      title: '週末放鬆說法',
      color: '#16A085',
      examples: [
        { en: "I like hanging out with friends on weekends.", zh: '我週末喜歡和朋友出去晃晃聚聚。' },
        { en: "Sometimes I just stay home and chill.", zh: '有時候我就待在家耍廢放空。' }
      ],
      note: 'hang out with friends（和朋友聚聚／出去玩）是超級道地的口語片語！'
    }
  ],
  mistake: {
    wrong: "My hobby is play basketball.",
    right: "My hobby is playing basketball. / I like playing basketball.",
    why: 'is 後面不能直接接原形動詞 play，必須把動作加上 -ing（playing）變成動名詞。'
  },
  remember: '聊興趣用 in your free time，搭配 like + V-ing 或 be into；球類無 the、樂器加 the！'
};


window.MINDMAP_DATA['A1-39'] = {
  title: '常見動詞 go / play / do 的搭配',
  center: 'go · play · do',
  core: '講到運動與休閒活動，英文不能全部只用 do 或 play，只要記住「V-ing 用 go、球類遊戲用 play、個人非球類用 do」，九成以上都能秒選正確！',
  branches: [
    {
      title: 'play：球類與競技遊戲',
      color: '#D9534F',
      examples: [
        { en: "We play badminton every Saturday.", zh: '我們每個星期六打羽球。' },
        { en: "Do you play chess or video games?", zh: '你會下西洋棋或打電動嗎？' }
      ],
      note: 'play basketball / baseball / tennis / soccer / volleyball / cards / board games（不加 the）。'
    },
    {
      title: 'play the：樂器演奏',
      color: '#E67E22',
      examples: [
        { en: "She plays the violin in an orchestra.", zh: '她在管弦樂團拉小提琴。' },
        { en: "He is learning to play the guitar.", zh: '他正在學彈吉他。' }
      ],
      note: '樂器前面習慣加 the：play the piano / the drums / the flute。'
    },
    {
      title: 'go + V-ing：戶外與移動型活動',
      color: '#27AE60',
      examples: [
        { en: "Let's go swimming this afternoon.", zh: '我們今天下午去游泳吧。' },
        { en: "They often go hiking in Yangmingshan.", zh: '他們常去陽明山健行。' }
      ],
      note: 'go shopping / jogging / cycling / camping / fishing / skiing / bowling（不加 to！）。'
    },
    {
      title: 'do：非球類的個人運動與武術',
      color: '#2980B9',
      examples: [
        { en: "My mom does yoga every morning.", zh: '我媽每天早上做瑜珈。' },
        { en: "He does karate and weight training.", zh: '他練空手道和重量訓練。' }
      ],
      note: 'do yoga / exercise / pilates / aerobics / judo / kung fu / gymnastics。'
    },
    {
      title: 'do：作業與家事',
      color: '#8E44AD',
      examples: [
        { en: "I need to do my homework first.", zh: '我得先把作業寫完。' },
        { en: "Who does the dishes at your home?", zh: '你們家是誰洗碗？' }
      ],
      note: 'do homework / housework / the laundry / the dishes / the grocery shopping。'
    },
    {
      title: 'go to / go for 常見延伸',
      color: '#16A085',
      examples: [
        { en: "I go to the gym twice a week.", zh: '我一週去健身房兩次。（go to + 地點）' },
        { en: "Let's go for a walk after dinner.", zh: '我們晚餐後去散步吧。（go for + a + 名詞）' }
      ],
      note: 'go for a walk / a run / a coffee / a drink 非常自然常用！'
    }
  ],
  mistake: {
    wrong: "I like to go to shopping on weekends.",
    right: "I like to go shopping on weekends.",
    why: 'go + V-ing（go shopping / go swimming / go hiking）中間直接接 V-ing，不可以多加 to。'
  },
  remember: '球類遊戲用 play，樂器加 the；戶外 -ing 直接 go（不加 to）；瑜珈武術家事用 do！'
};

window.MINDMAP_DATA['A1-40'] = {
  title: '國家、國籍與語言',
  center: 'Countries &\nLanguages',
  core: '英文的國家名、國籍（形容詞）與語言名稱字首全部都要大寫，而且「I am from + 國家」和「I am + 國籍」兩種說法最常交替使用。',
  branches: [
    {
      title: '兩種自我介紹國籍句型',
      color: '#D9534F',
      examples: [
        { en: "I'm from Taiwan. = I'm Taiwanese.", zh: '我來自台灣。＝我是台灣人。' },
        { en: "Where are you from? — I'm from Japan.", zh: '你從哪裡來？— 我來自日本。' }
      ],
      note: 'be from + 國家名｜be + 國籍形容詞（不加 a，除非後面加 person）。'
    },
    {
      title: '亞洲常見國家與國籍',
      color: '#E67E22',
      examples: [
        { en: "Taiwan → Taiwanese / Japan → Japanese", zh: '台灣／日本（-ese 結尾）' },
        { en: "South Korea → Korean / Thailand → Thai / Vietnam → Vietnamese", zh: '韓國／泰國／越南' }
      ],
      note: '字尾 -ese 的國籍（Taiwanese / Japanese / Chinese / Vietnamese）單複數同形，不加 s。'
    },
    {
      title: '歐美與大洋洲常見國家',
      color: '#27AE60',
      examples: [
        { en: "the US (America) → American / the UK (Britain) → British", zh: '美國／英國（注意這兩個國家要加 the！）' },
        { en: "Canada → Canadian / Australia → Australian", zh: '加拿大／澳洲' }
      ],
      note: '縮寫含複數或聯合國概念的國家要加 the：the US、the UK、the Philippines。'
    },
    {
      title: '歐洲常見國家與語言',
      color: '#2980B9',
      examples: [
        { en: "France → French / Germany → German", zh: '法國（法文）／德國（德文）' },
        { en: "Spain → Spanish / Italy → Italian", zh: '西班牙（西文）／義大利（義文）' }
      ],
      note: '很多歐洲國家的「國籍形容詞」和「語言名稱」是同一個字（French、Spanish、Italian）。'
    },
    {
      title: '談論語言：speak + 語言（不加 the）',
      color: '#8E44AD',
      examples: [
        { en: "I speak Mandarin, Taiwanese, and a little English.", zh: '我會說國語、台語和一點點英文。' },
        { en: "Do you speak Japanese?", zh: '你會說日文嗎？' }
      ],
      note: '說語言用動詞 speak（不是 say / talk），而且語言名稱前面不加 the！'
    },
    {
      title: '字首永遠大寫的鐵則',
      color: '#16A085',
      examples: [
        { en: "I love Korean food and French movies.", zh: '我喜歡韓國料理和法國電影。' },
        { en: "She is studying Spanish in Taipei.", zh: '她在台北學西班牙文。' }
      ],
      note: '不論放在句子的哪個位置，國家、國籍、城市、語言的字首「永遠大寫」。'
    }
  ],
  mistake: {
    wrong: "I am come from Taiwan, and I can say English.",
    right: "I come from Taiwan, and I can speak English.",
    why: 'am 和 come 不能同時當動詞（用 I am from 或 I come from 二選一）；「說某種語言」動詞固定用 speak。'
  },
  remember: '國家、國籍、語言永遠大寫；I\'m from + 國家 / I\'m + 國籍；說語言永遠用 speak！'
};

window.MINDMAP_DATA['A1-41'] = {
  title: '打招呼、自我介紹與道別',
  center: 'Greetings &\nIntroductions',
  core: '見面第一句不用緊張！掌握自然打招呼、簡短自我介紹、回應近況與禮貌道別四個步驟，就能輕鬆破冰開啟對話。',
  branches: [
    {
      title: '依時段與熟度打招呼',
      color: '#D9534F',
      examples: [
        { en: "Good morning / Good afternoon / Good evening.", zh: '早安／午安／晚安（正式親切通用）' },
        { en: "Hi! / Hey! / Long time no see!", zh: '嗨！／好久不見！（熟人輕鬆用）' }
      ],
      note: 'Good night 只用來「睡前道晚安或晚上道別」，見面打招呼要用 Good evening！'
    },
    {
      title: '自然回應 How are you?',
      color: '#E67E22',
      examples: [
        { en: "How's it going? — Pretty good, thanks. And you?", zh: '最近如何？— 很不錯，謝謝。你呢？' },
        { en: "Not bad. / I'm doing great!", zh: '還不錯。／我過得很好！' }
      ],
      note: '不用每次都背課本的 I\'m fine, thank you, and you?，講 Pretty good, thanks. 更道地自然！'
    },
    {
      title: '簡短自我介紹三部曲',
      color: '#27AE60',
      examples: [
        { en: "Hi, I'm Amy. / My name is Kevin.", zh: '嗨，我是 Amy。／我的名字是 Kevin。' },
        { en: "I'm from Taiwan, and I'm a college student.", zh: '我來自台灣，是一名大學生。' }
      ],
      note: '套用「名字 + 來自哪裡 + 職業或興趣」，15 秒就能完成漂亮自介！'
    },
    {
      title: '初次見面與介紹他人',
      color: '#2980B9',
      examples: [
        { en: "Nice to meet you! — Nice to meet you, too.", zh: '很高興認識你！— 我也很高興認識你。' },
        { en: "This is my coworker, David.", zh: '這位是我的同事 David。' }
      ],
      note: '初次見面說 Nice to meet you；已經認識再次見面說 Nice to see you again!。'
    },
    {
      title: '道別與祝福',
      color: '#8E44AD',
      examples: [
        { en: "See you later! / See you tomorrow!", zh: '待會見！／明天見！' },
        { en: "Have a great day! / Take care!", zh: '祝你有美好的一天！／保重！' }
      ],
      note: '對方祝你 Have a nice weekend! 時，最自然的回應是 Thanks, you too!（謝謝，你也是！）。'
    },
    {
      title: '聽不懂時的禮貌救場句',
      color: '#16A085',
      examples: [
        { en: "Sorry, could you say that again?", zh: '不好意思，你可以再說一次嗎？' },
        { en: "Could you speak a little slower, please?", zh: '請問可以說慢一點嗎？' }
      ],
      note: '沒聽清名字怎麼拼：How do you spell your name?。'
    }
  ],
  mistake: {
    wrong: "Good night! Nice to meet you at this dinner party.",
    right: "Good evening! Nice to meet you at this dinner party.",
    why: '晚上剛見面打招呼要用 Good evening；Good night 只用於分別道別或準備睡覺時。'
  },
  remember: '見面晚上用 Good evening、道別才用 Good night；回應祝福一句 Thanks, you too! 最萬用。'
};

window.MINDMAP_DATA['A1-42'] = {
  title: '餐廳點餐與買咖啡',
  center: 'Ordering Food\n& Coffee',
  core: '在國外點餐或買咖啡，千萬別直接說 I want...（語氣偏強硬），換成「I\'d like...」或「Can I have...」立刻變得自然又有禮貌。',
  branches: [
    {
      title: '入座與看菜單',
      color: '#D9534F',
      examples: [
        { en: "A table for two, please.", zh: '請問兩位有位子嗎？' },
        { en: "Could I see the menu, please?", zh: '請問可以看一下菜單嗎？' }
      ],
      note: '店員問 Are you ready to order?（準備好點餐了嗎？），還沒就說 Just a minute, please.。'
    },
    {
      title: '最禮貌的點餐萬用句',
      color: '#E67E22',
      examples: [
        { en: "I'd like a chicken sandwich, please.", zh: '我想要一份雞肉三明治，謝謝。' },
        { en: "Can I get a medium iced latte?", zh: '我可以點一杯中杯冰拿鐵嗎？' }
      ],
      note: "I'd like... / Can I have... / Can I get... / I'll have... 都是母語者最常用的點餐句。"
    },
    {
      title: '內用還是外帶？（必考聽力！）',
      color: '#27AE60',
      examples: [
        { en: "For here or to go? — For here, please.", zh: '內用還是外帶？— 內用，謝謝。' },
        { en: "Can I have this to go?", zh: '這個可以幫我外帶嗎？' }
      ],
      note: '美式常用 For here or to go?；英式常用 Eat in or takeaway?。'
    },
    {
      title: '客製化飲料與餐點需求',
      color: '#2980B9',
      examples: [
        { en: "No onions, please. / Less ice, please.", zh: '請不要加洋蔥。／請少冰。' },
        { en: "Could I have oat milk instead?", zh: '請問可以換成燕麥奶嗎？' }
      ],
      note: '尺寸：small / medium / large；過敏或素食：I\'m allergic to peanuts. / I\'m vegetarian.。'
    },
    {
      title: '用餐中的小請求',
      color: '#8E44AD',
      examples: [
        { en: "Excuse me, could we get some water?", zh: '不好意思，可以給我們一些水嗎？' },
        { en: "Do you have any napkins or straws?", zh: '請問有紙巾或吸管嗎？' }
      ],
      note: '叫服務生不要說 Waiter!，舉手輕聲說 Excuse me! 最有禮貌。'
    },
    {
      title: '結帳與分帳',
      color: '#16A085',
      examples: [
        { en: "Check, please. / Can we have the bill?", zh: '麻煩結帳。' },
        { en: "Can we pay separately? / Together, please.", zh: '我們可以分開結嗎？／一起結。' }
      ],
      note: '美式常說 the check，英式常說 the bill；刷卡或現金：By card, please. / Cash, please.。'
    }
  ],
  mistake: {
    wrong: "Give me a hot Americano. I want to take out.",
    right: "Can I get a hot Americano to go, please?",
    why: 'Give me 聽起來像命令，英文點餐用 Can I get / I\'d like 更禮貌；外帶說 to go（不說 take out 當動詞片語結尾）。'
  },
  remember: '點餐三寶：I\'d like / Can I get / For here or to go?；結帳一句 Check, please!。'
};

window.MINDMAP_DATA['A1-43'] = {
  title: '購物詢價、試穿與結帳',
  center: 'Shopping &\nPrices',
  core: '逛街購物其實只需要幾組固定對話：婉拒推銷、詢問價錢與尺寸、請求試穿，以及最後確認折扣與結帳方式。',
  branches: [
    {
      title: '店員招呼與「我先看看」',
      color: '#D9534F',
      examples: [
        { en: "Can I help you? — No thanks, I'm just looking.", zh: '需要幫忙嗎？— 不用謝謝，我先隨便看看。' },
        { en: "I'm looking for a black jacket.", zh: '我在找一件黑色外套。' }
      ],
      note: "I'm just looking / browsing, thanks. 是逛街必背的禮貌防身句！"
    },
    {
      title: '詢問價錢與折扣',
      color: '#E67E22',
      examples: [
        { en: "How much is this bag? — It's $35.", zh: '這個包包多少錢？— 35 美元。' },
        { en: "Is this on sale?", zh: '這個有特價嗎？' }
      ],
      note: '複數商品用 How much are these shoes?；20% off ＝打八折（折掉 20%，不是打兩折！）。'
    },
    {
      title: '詢問尺寸與顏色',
      color: '#27AE60',
      examples: [
        { en: "Do you have this in a medium?", zh: '這件有 M 號嗎？' },
        { en: "Does this come in other colors?", zh: '這款還有其他顏色嗎？' }
      ],
      note: '尺寸說法：small (S)、medium (M)、large (L)、a bigger size（大一號）、a smaller size（小一號）。'
    },
    {
      title: '請求試穿與試穿後反應',
      color: '#2980B9',
      examples: [
        { en: "Can I try this on? Where is the fitting room?", zh: '我可以試穿這件嗎？試衣間在哪裡？' },
        { en: "It's a bit too tight. / It fits perfectly!", zh: '有點太緊了。／剛剛好很合身！' }
      ],
      note: 'try on（試穿）：單數用 try it on，複數鞋褲用 try them on（代名詞要放中間！）。'
    },
    {
      title: '決定購買或再考慮',
      color: '#8E44AD',
      examples: [
        { en: "I'll take this one, please.", zh: '我要買這件，謝謝。' },
        { en: "I'll think about it. Thank you!", zh: '我再考慮看看，謝謝你！' }
      ],
      note: '買東西說 I\'ll take it! 比 I\'ll buy it 更自然道地。'
    },
    {
      title: '結帳、發票與購物袋',
      color: '#16A085',
      examples: [
        { en: "Do you take credit cards / Apple Pay?", zh: '你們收信用卡／Apple Pay 嗎？' },
        { en: "No bag needed, thanks. Can I have a receipt?", zh: '不用袋子謝謝。可以給我收據嗎？' }
      ],
      note: 'receipt（收據）的 p 不發音，唸 /rɪˈsiːt/；退稅：Do you offer tax-free shopping?。'
    }
  ],
  mistake: {
    wrong: "This shirt is 30% off, so I only pay 30%.",
    right: "This shirt is 30% off, so I pay 70%.",
    why: '英文的 off 是「減去、扣掉」的意思，30% off 是減掉 30%（等於台灣的打七折），別算錯錢了！'
  },
  remember: '先看看 I\'m just looking；試穿 try it on；買單 I\'ll take it；off 是扣掉，20% off 等於打八折！'
};

window.MINDMAP_DATA['A1-44'] = {
  title: '問路與指路常用句',
  center: 'Asking for\nDirections',
  core: '問路先用 Excuse me 開場，加上 Where is... 或 How do I get to...；聽指路時只要抓關鍵動詞（go straight / turn left / turn right）就不會迷路。',
  branches: [
    {
      title: '禮貌開場與問路句型',
      color: '#D9534F',
      examples: [
        { en: "Excuse me, where is the nearest MRT station?", zh: '不好意思，請問最近的捷運站在哪裡？' },
        { en: "How do I get to Taipei 101 from here?", zh: '請問從這裡要怎麼去台北 101？' }
      ],
      note: '也可用 Is there a pharmacy near here?（這附近有藥局嗎？）詢問設施。'
    },
    {
      title: '直走與轉彎（最核心指令）',
      color: '#E67E22',
      examples: [
        { en: "Go straight for two blocks.", zh: '直走兩個街區。' },
        { en: "Turn left at the traffic light.", zh: '在紅綠燈路口左轉。' },
        { en: "Turn right at the corner.", zh: '在轉角右轉。' }
      ],
      note: 'block（街區）、corner（轉角）、traffic light（紅綠燈）、crosswalk（斑馬線）。'
    },
    {
      title: '經過與過馬路',
      color: '#27AE60',
      examples: [
        { en: "Walk past the post office.", zh: '走過郵局。' },
        { en: "Cross the street and keep going.", zh: '過馬路然後繼續走。' }
      ],
      note: 'go past / walk past（經過某建築）；cross the street（過馬路）。'
    },
    {
      title: '指出最終位置',
      color: '#2980B9',
      examples: [
        { en: "It's on your left / on your right.", zh: '它就在你的左手邊／右手邊。' },
        { en: "It's across from the park, next to the bank.", zh: '它在公園對面，銀行隔壁。' }
      ],
      note: 'You can\'t miss it!（你絕對不會錯過的！＝非常顯眼好找）。'
    },
    {
      title: '問距離與步行時間',
      color: '#8E44AD',
      examples: [
        { en: "Is it far from here?", zh: '離這裡遠嗎？' },
        { en: "No, it's about a five-minute walk.", zh: '不會，走路大概五分鐘。' }
      ],
      note: 'a five-minute walk（步行五分鐘，注意 minute 單數不加 s！）。'
    },
    {
      title: '自己也不清楚怎麼回答',
      color: '#16A085',
      examples: [
        { en: "Sorry, I'm not from around here.", zh: '不好意思，我不是這附近的人。' },
        { en: "Let me check Google Maps for you.", zh: '我幫你查一下 Google 地圖。' }
      ],
      note: '別人問路不會回答時，微笑說 Sorry, I\'m not sure. 就很禮貌。'
    }
  ],
  mistake: {
    wrong: "Excuse me, how to go to the train station?",
    right: "Excuse me, how do I get to the train station?",
    why: '中文「怎麼去…」容易直譯成 how to go，但英文問路完整且自然的句子是 How do I get to ...?。'
  },
  remember: '問路說 How do I get to...?；指路抓四招：go straight、turn left/right、cross、on your left/right！'
};

window.MINDMAP_DATA['A1-45'] = {
  title: '禮貌請求與道歉感謝',
  center: 'Polite Requests\n& Thanks',
  core: '英文裡有沒有禮貌，關鍵就在於多加「Could you / please / Excuse me / Thank you」。只要掌握這些社交潤滑劑，到哪裡都會很受歡迎。',
  branches: [
    {
      title: '禮貌請求幫忙（Could you...?）',
      color: '#D9534F',
      examples: [
        { en: "Could you take a photo for us, please?", zh: '請問可以幫我們拍張照嗎？' },
        { en: "Could you hold the door, please?", zh: '請問可以幫我扶一下門嗎？' }
      ],
      note: 'Could you ...? 比 Can you ...? 更客氣；句尾加上 please 禮貌度滿分。'
    },
    {
      title: '答應請求的親切回應',
      color: '#E67E22',
      examples: [
        { en: "Sure! / Of course! / No problem!", zh: '當然！／沒問題！' },
        { en: "Happy to help!", zh: '很樂意幫忙！' }
      ],
      note: '千萬別只冷冷回 Yes.，說 Sure! 或 No problem! 友善得多。'
    },
    {
      title: 'Excuse me vs. I\'m sorry（別用反！）',
      color: '#27AE60',
      examples: [
        { en: "Excuse me, may I get past?", zh: '借過一下，不好意思。（事前打擾／引起注意）' },
        { en: "I'm sorry I'm late!", zh: '對不起我遲到了！（事後做錯事道歉）' }
      ],
      note: '借過、發問、打斷別人用 Excuse me；撞到人、遲到、弄壞東西用 I\'m sorry。'
    },
    {
      title: '接受道歉的回應',
      color: '#2980B9',
      examples: [
        { en: "That's okay. / No worries!", zh: '沒關係！／別在意！' },
        { en: "Don't worry about it.", zh: '別放在心上。' }
      ],
      note: 'No worries! 在日常對話中超級自然且萬用。'
    },
    {
      title: '表達感謝（從日常到超感謝）',
      color: '#8E44AD',
      examples: [
        { en: "Thanks a lot! / Thank you so much!", zh: '非常感謝！' },
        { en: "Thanks for your help / waiting for me.", zh: '謝謝你的幫忙／等我。（for 後接名詞或 V-ing）' }
      ],
      note: 'Thank you for + 名詞 / V-ing（Thanks for coming! 謝謝你來！）。'
    },
    {
      title: '回應感謝（不客氣）',
      color: '#16A085',
      examples: [
        { en: "You're welcome! / No problem!", zh: '不客氣！／小事一樁！' },
        { en: "My pleasure! / Anytime!", zh: '我的榮幸！／隨時歡迎！' }
      ],
      note: '熟人之間常用 No problem! 或 Anytime!；正式場合用 You\'re welcome! 或 My pleasure!。'
    }
  ],
  mistake: {
    wrong: "Thank you for help me today.",
    right: "Thank you for helping me today.",
    why: 'for 是介系詞，後面如果接動作（help），動詞一定要加上 -ing 變成 helping。'
  },
  remember: '事前借過用 Excuse me，事後道歉用 Sorry；請求用 Could you...，感謝接 for + V-ing！'
};

window.MINDMAP_DATA['A1-46'] = {
  title: 'th、w、v 的發音',
  center: 'th · w · v\nPronunciation',
  core: '中文裡沒有 th、w、v 這幾個精準的咬舌與唇齒音，台灣學習者最常把 th 唸成 s/z、把 v 唸成 w 或 b。只要把嘴型擺對，發音立刻變道地！',
  branches: [
    {
      title: '無聲 th /θ/：舌尖輕咬送氣',
      color: '#D9534F',
      examples: [
        { en: "thank · think · three · Thursday", zh: '謝謝、想、三、星期四' },
        { en: "mouth · bath · birthday · tooth", zh: '嘴巴、洗澡、生日、牙齒' }
      ],
      note: '舌尖輕輕伸到上下排牙齒中間，吐氣不震動聲帶！不要縮回牙齒後面變成 /s/（think ≠ sink）。'
    },
    {
      title: '有聲 th /ð/：舌尖輕咬＋聲帶震動',
      color: '#E67E22',
      examples: [
        { en: "this · that · these · those · the", zh: '這、那、這些、那些、這個' },
        { en: "mother · father · brother · weather", zh: '媽媽、爸爸、兄弟、天氣' }
      ],
      note: '嘴型跟無聲 th 一模一樣，只是加上聲帶震動（摸喉嚨會震），別唸成 d 或 z！'
    },
    {
      title: 'v /v/：上排牙齒輕咬下嘴唇',
      color: '#27AE60',
      examples: [
        { en: "very · video · visit · vegetable", zh: '非常、影片、拜訪、蔬菜' },
        { en: "love · five · have · movie", zh: '愛、五、有、電影' }
      ],
      note: '上排門牙輕輕碰住下嘴唇內側，送氣並震動聲帶；尤其在字尾（five / love）也要確實咬唇！'
    },
    {
      title: 'w /w/：雙唇嘟圓向前送',
      color: '#2980B9',
      examples: [
        { en: "water · week · window · weather", zh: '水、星期、窗戶、天氣' },
        { en: "work · watch · white · warm", zh: '工作、手錶、白色、溫暖' }
      ],
      note: '像要吹口哨一樣把雙唇嘟成小圓形，完全不碰牙齒，然後快速滑向後面的母音。'
    },
    {
      title: '最容易混音的對比練習（v vs. w）',
      color: '#8E44AD',
      examples: [
        { en: "very (咬唇) vs. wary (嘟嘴)", zh: '非常 vs. 謹慎的' },
        { en: "vest (背心) vs. west (西方) / vine vs. wine", zh: '背心 vs. 西方／藤蔓 vs. 葡萄酒' }
      ],
      note: '唸到 very well 時，第一個字咬下唇（v），第二個字立刻嘟嘴（w），是最好的口肌體操！'
    },
    {
      title: '最容易混音的對比練習（th vs. s / f）',
      color: '#16A085',
      examples: [
        { en: "thank (咬舌) vs. sank (沉沒)", zh: '唸錯就從「謝謝你」變成「沉沒你」' },
        { en: "three (三) vs. tree (樹) vs. free (免費)", zh: '三（咬舌）／樹（捲舌）／免費（咬唇）' }
      ],
      note: '對著鏡子練習，唸 th 時能看到一點點舌尖露出來就對了！'
    }
  ],
  mistake: {
    wrong: "把 thank you 唸成 sank you，或把 very 唸成 wery",
    right: "thank 舌尖輕露牙間 /θ/；very 上牙輕咬下唇 /v/",
    why: '中文沒有咬舌音與濁唇齒音，習慣用相近的 s 或 w 替代，容易造成聽者誤解字義（如 vest / west）。'
  },
  remember: 'th 輕咬舌尖、v 上牙咬下唇、w 雙唇嘟圓；每天唸五遍「Three very warm weeks」就練起來！'
};

window.MINDMAP_DATA['A1-47'] = {
  title: '長母音 vs. 短母音（ship / sheep）',
  center: 'Long vs.\nShort Vowels',
  core: '英文的長短母音不只是「時間長短」不同，更重要的是「口腔肌肉緊繃度與嘴型」不同！唸錯母音常會把原本正常的單字唸成完全不同的字。',
  branches: [
    {
      title: '長 /iː/ vs. 短 /ɪ/（最容易鬧笑話！）',
      color: '#D9534F',
      examples: [
        { en: "sheep (綿羊) vs. ship (船)", zh: '/iː/ 嘴角用力向兩旁拉開微笑；/ɪ/ 嘴唇放鬆短促' },
        { en: "seat (座位) vs. sit (坐) / beach (海灘) vs. bitch", zh: '注意 beach 一定要微笑拉長，免得唸成髒話！' }
      ],
      note: '常見拼法：ee / ea 多為長音 /iː/（eat, see）；單獨 i 多為短音 /ɪ/（big, live）。'
    },
    {
      title: '長 /uː/ vs. 短 /ʊ/',
      color: '#E67E22',
      examples: [
        { en: "food (食物) vs. foot (腳)", zh: '/uː/ 嘴唇緊緊嘟成小圓；/ʊ/ 嘴唇放鬆微開' },
        { en: "pool (泳池) vs. pull (拉) / fool vs. full", zh: 'full（飽的）是放鬆短音，別唸成 fool（笨蛋）！' }
      ],
      note: 'good、book、look、cook 都是放鬆短音 /ʊ/，不要嘟嘴拉太長。'
    },
    {
      title: '蝴蝶音 /æ/ vs. 短 /ɛ/',
      color: '#27AE60',
      examples: [
        { en: "bad (壞的) vs. bed (床)", zh: '/æ/ 嘴巴上下左右張大像要咬大蘋果；/ɛ/ 嘴張一半即可' },
        { en: "man (男人) vs. men (男人們) / bag vs. beg", zh: '單數 man 張大嘴，複數 men 嘴型放鬆小一點' }
      ],
      note: '台灣人常把 /æ/ 和 /ɛ/ 唸成一樣，記住 apple / cat / map 嘴巴一定要張夠大！'
    },
    {
      title: '長 /ɑː/ vs. 短 /ʌ/',
      color: '#2980B9',
      examples: [
        { en: "hot (熱的) vs. hut (小屋)", zh: '/ɑː/ 嘴張大發「啊」；/ʌ/ 像被輕輕打肚子發短促「額」' },
        { en: "lock (鎖) vs. luck (運氣) / cop vs. cup", zh: 'cup、bus、love、sun 都是輕鬆短促的 /ʌ/' }
      ],
      note: '短音 /ʌ/ 口腔完全放鬆、聲音短促有力。'
    },
    {
      title: '神奇字尾 e（Magic E）變長音',
      color: '#8E44AD',
      examples: [
        { en: "hat /æ/ → hate /eɪ/｜cap → cape", zh: '字尾加上不發音的 e，前面母音變回字母本身唸法' },
        { en: "bit /ɪ/ → bite /aɪ/｜not /ɑː/ → note /oʊ/", zh: 'cut → cute / hop → hope' }
      ],
      note: '看到「母音 + 子音 + e」結構，前面的母音幾乎都唸它的字母原音（A E I O U）！'
    },
    {
      title: '快速自測小技巧',
      color: '#16A085',
      examples: [
        { en: "I live in Taipei. (/ɪ/) vs. I leave at six. (/iː/)", zh: '我住台北（短音）vs. 我六點離開（長音）' },
        { en: "Please take a seat and sit down.", zh: '請入座並坐下。（一句同時練長短音）' }
      ],
      note: '長母音＝嘴型誇張緊繃；短母音＝嘴唇放鬆自然。'
    }
  ],
  mistake: {
    wrong: "把 I'm full（我飽了）唸成 I'm fool（我是笨蛋）",
    right: "full /fʊl/ 嘴唇放鬆短促；fool /fuːl/ 雙唇嘟圓拉長",
    why: '中文沒有緊母音與鬆母音的差別，唸 /ɪ/、/ʊ/ 時記得讓嘴唇放鬆、不要刻意拉長。'
  },
  remember: '長母音嘴型緊繃誇張（微笑 /iː/、嘟圓 /uː/），短母音嘴唇放鬆短促；字尾 Magic E 讓母音唸原音！'
};

window.MINDMAP_DATA['A1-48'] = {
  title: '字尾 -s / -es 的三種發音',
  center: 'Final -s\n/s/ · /z/ · /ɪz/',
  core: '名詞複數、第三人稱單數動詞與所有格 \'s 的字尾 -s，並不是全部都唸 /s/！它會跟著前面最後一個音是不是「有聲」而自動變成 /s/、/z/ 或 /ɪz/。',
  branches: [
    {
      title: '第 1 種：/s/（無聲子音後面）',
      color: '#D9534F',
      examples: [
        { en: "books · cups · cats · laughs", zh: '字尾是 /p/ /t/ /k/ /f/ /θ/ 時，-s 唸輕氣的 /s/' },
        { en: "She works and cooks every day.", zh: '她每天工作和做飯。（works /s/、cooks /s/）' }
      ],
      note: '無聲配無聲：前面聲帶沒震動，後面的 s 也不震動，直接吐氣唸 /s/。'
    },
    {
      title: '第 2 種：/z/（有聲子音與母音後面）',
      color: '#E67E22',
      examples: [
        { en: "dogs · bags · pens · cars · plays · days", zh: '聲帶震動的音與所有母音後面，-s 唸有聲 /z/' },
        { en: "He loves movies and runs every morning.", zh: '他愛看電影且每天早上跑步。（都唸 /z/）' }
      ],
      note: '其實英文裡唸 /z/ 的字最多！只要前面是母音或 /b/ /d/ /g/ /v/ /m/ /n/ /l/ /r/，都唸 /z/。'
    },
    {
      title: '第 3 種：/ɪz/（嘶嘶聲後面，多一個音節！）',
      color: '#27AE60',
      examples: [
        { en: "buses · boxes · watches · dishes", zh: '公車、盒子、手錶、碗盤（都多出一個音節 /ɪz/）' },
        { en: "orange → oranges / size → sizes / page → pages", zh: '柳橙、尺寸、頁數' }
      ],
      note: '字尾本來就是 /s/ /z/ /ʃ/ /tʃ/ /dʒ/（s, x, z, sh, ch, ge）時，無法直接接 s，必須多唸一個 /ɪz/！'
    },
    {
      title: '手摸喉嚨測試法（一秒分辨）',
      color: '#2980B9',
      examples: [
        { en: "cat → /t/ 喉嚨不震 → cats /s/", zh: '無聲子音摸喉嚨不會震動' },
        { en: "dog → /g/ 喉嚨會震 → dogs /z/", zh: '有聲子音摸喉嚨明顯震動' }
      ],
      note: '不用死背字母表，唸出最後一個音並輕摸喉結：不震唸 /s/，會震唸 /z/！'
    },
    {
      title: '同樣規則適用三單動詞與所有格 \'s',
      color: '#8E44AD',
      examples: [
        { en: "Mike's (/s/) · Tom's (/z/) · Chris's (/ɪz/)", zh: '所有格 \'s 的發音規則完全一樣！' },
        { en: "eats (/s/) · goes (/z/) · washes (/ɪz/)", zh: '第三人稱單數動詞也完全一樣！' }
      ],
      note: '學會這套規則，名詞複數、動詞三單、所有格三種字尾一次通殺。'
    },
    {
      title: '千萬別漏掉字尾 -s！',
      color: '#16A085',
      examples: [
        { en: "I have two cats and three dogs.", zh: '台灣人常在口語漏唸複數的 s，要刻意唸出來' },
        { en: "She teaches English at a high school.", zh: 'teaches 是兩個音節 /ˈtiːtʃɪz/，別吞掉尾巴' }
      ],
      note: '雖然母語者唸得快，但字尾的 /s/ /z/ /ɪz/ 是辨別單複數與文法正確度的重要訊號。'
    }
  ],
  mistake: {
    wrong: "把 watches 或 boxes 唸成單音節，漏掉 /ɪz/",
    right: "watches /ˈwɑːtʃɪz/、boxes /ˈbɑːksɪz/ 都要清楚唸出兩個音節",
    why: '字尾是 s / x / ch / sh / ge 時，加上 -es 會多出一個音節 /ɪz/，不能擠在一起。'
  },
  remember: '無聲配 /s/（books），有聲配 /z/（dogs / plays），嘶嘶聲多一音節配 /ɪz/（boxes / watches）！'
};

window.MINDMAP_DATA['A1-49'] = {
  title: 'l 與 r、n 與 l 的區別',
  center: 'L vs. R\nN vs. L',
  core: 'L 要「舌尖頂上牙齦」、R 要「舌頭捲起不碰上顎」、N 要「舌尖頂牙齦＋鼻腔共鳴」。把舌頭位置擺清楚，就能告別 light / right 傻傻分不清的困擾。',
  branches: [
    {
      title: '字首 L /l/：舌尖明確頂住上牙齦',
      color: '#D9534F',
      examples: [
        { en: "light · long · look · love · lunch", zh: '光／輕、長、看、愛、午餐' },
        { en: "Please turn left at the library.", zh: '請在圖書館左轉。' }
      ],
      note: '舌尖用力頂住上排門牙後方的牙齦，氣流從舌頭兩側流出，不要捲舌。'
    },
    {
      title: '字首 R /r/：雙唇微嘟、舌頭往後懸空',
      color: '#E67E22',
      examples: [
        { en: "right · red · rain · room · rice", zh: '右邊／對、紅、雨、房間、飯' },
        { en: "The red restaurant is on your right.", zh: '那家紅色餐廳在你的右邊。' }
      ],
      note: '舌尖微微往後上方捲起，重點是「舌尖絕對不能碰到口腔上方」，嘴唇稍微往前嘟圓！'
    },
    {
      title: '超容易搞混的 L vs. R 對比',
      color: '#27AE60',
      examples: [
        { en: "light (光) vs. right (右邊／正確)", zh: '左轉右轉唸錯就走反方向了！' },
        { en: "lice (蝨子) vs. rice (米飯) / glass vs. grass", zh: '我想吃飯要捲舌說 rice，別唸成 lice！' },
        { en: "fly (飛) vs. fry (炸) / play vs. pray", zh: '炸雞是 fried chicken，不是 flied chicken' }
      ],
      note: '對著鏡子看：唸 R 時嘴唇會微嘟，唸 L 時嘴唇自然平放、舌尖會頂到上齒後方。'
    },
    {
      title: '字尾的 Dark L（最常被台灣人唸成「歐」）',
      color: '#2980B9',
      examples: [
        { en: "call · ball · school · email · people", zh: '打電話、球、學校、電子郵件、人們' },
        { en: "I'll call you after school.", zh: '我放學後打給你。' }
      ],
      note: '字尾 L 不要只唸成中文的「喔」，記得最後「舌尖要輕輕頂上去碰上牙齦」收尾！'
    },
    {
      title: 'N /n/ vs. L /l/（鼻音 vs. 口腔兩側）',
      color: '#8E44AD',
      examples: [
        { en: "night (夜晚) vs. light (光線)", zh: '捏住鼻子唸：N 會卡住發不出聲，L 還是發得出來！' },
        { en: "nine (九) vs. line (線) / no vs. low", zh: '九點排隊：nine / line' }
      ],
      note: 'N 和 L 舌尖位置幾乎一樣，差別只在 N 的聲音從「鼻腔」出來，L 從「嘴巴兩側」出來。'
    },
    {
      title: '有趣繞口令練習',
      color: '#16A085',
      examples: [
        { en: "Red lorry, yellow lorry.", zh: '紅卡車，黃卡車。（超經典 L / R 練習）' },
        { en: "Really lovely lemon rice.", zh: '真的很棒的檸檬飯。' }
      ],
      note: '每天慢慢唸清楚 5 遍，比唸得快但糊在一起有效十倍！'
    }
  ],
  mistake: {
    wrong: "把 I'd like fried rice（炒飯）唸成 flied lice",
    right: "fried /fraɪd/、rice /raɪs/ 的 r 都要微嘟嘴、舌頭懸空不碰上顎",
    why: '中文的ㄌ與英文的 l 接近，但 r 需要雙唇微圓且舌尖懸空向後縮，兩者嘴型截然不同。'
  },
  remember: 'L 頂牙齦不捲舌，R 嘟嘴懸空不碰頂；字尾 L 舌尖要頂上去收尾，N 捏鼻子會卡住！'
};

window.MINDMAP_DATA['A1-50'] = {
  title: '常見不發音字母（know、hour、island）',
  center: 'Silent\nLetters',
  core: '英文有很多單字因為歷史演變，拼字保留了古老字母但現代已經「完全不發音」。記住這六大常見組合，不但發音變標準，拼字也不容易漏字！',
  branches: [
    {
      title: '不發音的 K（kn- 開頭）',
      color: '#D9534F',
      examples: [
        { en: "know · knee · knife · knock", zh: '知道、膝蓋、刀子、敲門' },
        { en: "I don't know where my knife is.", zh: '我不知道我的刀子在哪裡。（know 與 no 同音！）' }
      ],
      note: '只要字首是 kn-，前面的 k 一律完全靜音，直接唸 /n/。'
    },
    {
      title: '不發音的 W（wr- 開頭與 who）',
      color: '#E67E22',
      examples: [
        { en: "write · wrong · wrap · wrist", zh: '寫、錯誤、包裝、手腕（直接唸 /r/）' },
        { en: "who · whole · answer · two", zh: '誰、整個、回答、二（w 靜音！）' }
      ],
      note: 'write 和 right 完全同音！answer 的 w 也完全不發音。'
    },
    {
      title: '不發音的 H（hour / honest）',
      color: '#27AE60',
      examples: [
        { en: "hour · honest · honor", zh: '小時、誠實的、榮譽（前面冠詞要用 an！）' },
        { en: "Wait for an hour; he is an honest man.", zh: '等一個小時；他是個誠實的人。' }
      ],
      note: 'hour 和 our 完全同音；另外 what / where / when / why 的 h 也不發音。'
    },
    {
      title: '不發音的 B（-mb 結尾與 debt）',
      color: '#2980B9',
      examples: [
        { en: "climb · comb · thumb · lamb", zh: '爬、梳子、大拇指、小羊（字尾 b 靜音）' },
        { en: "doubt · debt", zh: '懷疑、債務（b 完全不唸！）' }
      ],
      note: 'climb 唸 /klaɪm/，千萬別把最後的 b 唸成「ㄅ」！'
    },
    {
      title: '不發音的 L（-lk / -lf / -lm / could）',
      color: '#8E44AD',
      examples: [
        { en: "walk · talk · half · calm · salmon", zh: '走路、說話、一半、冷靜、鮭魚（l 靜音！）' },
        { en: "would · could · should", zh: '這三個情態動詞的 l 全部都不發音！' }
      ],
      note: '鮭魚 salmon 唸 /ˈsæmən/，很多人會不小心把 l 唸出來，超常考！'
    },
    {
      title: '台灣人最常唸錯的單字大集合',
      color: '#16A085',
      examples: [
        { en: "island (s 不發音) / listen · often · castle (t 不發音)", zh: '島嶼、聽、經常、城堡' },
        { en: "Wednesday (第一個 d 不發音) / receipt (p 不發音)", zh: '星期三、收據' }
      ],
      note: 'island 唸 /ˈaɪlənd/（不唸 is-land）；Wednesday 唸 /ˈwenzdeɪ/；listen 唸 /ˈlɪsən/。'
    }
  ],
  mistake: {
    wrong: "把 island 唸成「is-land」，或把 listen 唸成「lis-ten」",
    right: "island /ˈaɪlənd/（s 靜音）；listen /ˈlɪsən/（t 靜音）",
    why: '看到拼字容易習慣每個字母都唸出來，但英文的靜音字母必須直接跳過，聽起來才會自然。'
  },
  remember: 'kn 不唸 k、wr 不唸 w、-mb 不唸 b；常考靜音王：hour、island、listen、salmon、Wednesday、receipt！'
};

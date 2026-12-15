/**
 * 115學年度（108課綱）國中數學擴充段考精選題庫（七上～九下 共 60 題，涵蓋翰林／康軒／南一）
 */
window.QUESTION_BANK_MATH_EXTRA = [
  // ========== 七上（10 題） ==========
  {
    id: "QME-7A-01", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "7A",
    chapterId: "M7A-1", chapterName: "Ch.1 整數的運算與科學記號", difficulty: "基礎",
    question: "若 |a| = 7，|b| = 4，且 a < 0、b > 0，則 a + b 的值為何？",
    options: ["−3", "11", "−11", "3"], answer: 0,
    formula: "絕對值定義：若 a < 0 且 |a| = 7，則 a = −7",
    solution: "由條件得 a = −7、b = 4，故 a + b = −7 + 4 = −3。",
    trap: "審題要看清 a、b 的正負條件，別直接拿 7 + 4 = 11！", defaultErrorTag: "reading"
  },
  {
    id: "QME-7A-02", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "7A",
    chapterId: "M7A-1", chapterName: "Ch.1 整數的運算與科學記號", difficulty: "基礎",
    question: "計算 (−1)¹⁰⁰ + (−1)⁹⁹ − (−2)⁴ 的值為何？",
    options: ["−16", "16", "−14", "18"], answer: 0,
    formula: "(−1)偶數 = 1；(−1)奇數 = −1；(−2)⁴ = +16",
    solution: "(−1)¹⁰⁰ = 1，(−1)⁹⁹ = −1，(−2)⁴ = 16。\n原式 = 1 + (−1) − 16 = 0 − 16 = −16。",
    trap: "注意前面還有一個減號：−(−2)⁴ = −(+16) = −16，不是負負得正變 +16！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-03", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "7A",
    chapterId: "M7A-1", chapterName: "Ch.1 整數的運算與科學記號", difficulty: "進階",
    question: "計算 (6 × 10⁶) ÷ (1.5 × 10⁻²) 的結果，以科學記號表示為何？",
    options: ["4 × 10⁸", "4 × 10⁴", "9 × 10⁴", "4 × 10⁻⁸"], answer: 0,
    formula: "10ᵐ ÷ 10ⁿ = 10ᵐ⁻ⁿ（減負指數等於加正數！）",
    solution: "數字：6 ÷ 1.5 = 4；指數：10⁶ ÷ 10⁻² = 10⁶⁻⁽⁻²⁾ = 10⁸。\n結果 = 4 × 10⁸。",
    trap: "6 − (−2) = 8，最容易粗心算成 6 − 2 = 4！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-04", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "7A",
    chapterId: "M7A-1", chapterName: "Ch.1 整數的運算與科學記號", difficulty: "進階",
    question: "比較甲 = 3.2 × 10⁻⁵、乙 = 9.8 × 10⁻⁶、丙 = 4.5 × 10⁻⁵ 三數的大小關係為何？",
    options: ["丙 > 甲 > 乙", "乙 > 丙 > 甲", "甲 > 丙 > 乙", "乙 > 甲 > 丙"], answer: 0,
    formula: "科學記號比大小：先比 10 的指數（負指數越接近 0 越大），指數相同再比前面數字",
    solution: "指數 −5 > −6，故甲、丙皆大於乙；又 4.5 > 3.2，故 丙 > 甲 > 乙。",
    trap: "別只看前面的 9.8 就以為乙最大，要先看 10 的次方！", defaultErrorTag: "concept"
  },
  {
    id: "QME-7A-05", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "7A",
    chapterId: "M7A-2", chapterName: "Ch.2 因數分解與分數運算", difficulty: "基礎",
    question: "將 360 寫成標準分解式，下列何者正確？",
    options: ["2³ × 3² × 5", "2² × 3³ × 5", "2⁴ × 3 × 5", "2³ × 3 × 5²"], answer: 0,
    formula: "標準分解式：將合數分解成質因數連乘積（底數必須都是質數）",
    solution: "360 = 36 × 10 = (4 × 9) × (2 × 5) = 2³ × 3² × 5。\n驗算：8 × 9 × 5 = 360。",
    trap: "分解完務必乘回去驗算一次，避免漏掉一個質因數 2 或 3！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-06", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "7A",
    chapterId: "M7A-2", chapterName: "Ch.2 因數分解與分數運算", difficulty: "進階",
    question: "有一張長 48 cm、寬 36 cm 的長方形海報，要剪成數個大小相同的最大正方形且不浪費，最少可以剪成幾個正方形？",
    options: ["12 個", "144 個", "7 個", "24 個"], answer: 0,
    formula: "最大正方形邊長 = (長, 寬) 最大公因數；總個數 = (長÷邊長) × (寬÷邊長)",
    solution: "① 最大公因數 (48, 36) = 12 cm（即正方形邊長）。\n② 長可剪 48÷12 = 4 份，寬可剪 36÷12 = 3 份。\n③ 總數 = 4 × 3 = 12 個。",
    trap: "題目問「幾個正方形」不是問「邊長」，剛好這題都是 12，但切記個數是兩邊份數「相乘」不是相加！", defaultErrorTag: "reading"
  },
  {
    id: "QME-7A-07", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "7A",
    chapterId: "M7A-2", chapterName: "Ch.2 因數分解與分數運算", difficulty: "基礎",
    question: "計算 (−3/4) ÷ (9/8) × (−6/5) 的值為何？",
    options: ["4/5", "−4/5", "27/40", "−27/40"], answer: 0,
    formula: "分數除法＝乘以倒數；負負得正",
    solution: "兩負相乘結果為正：\n原式 = (3/4) × (8/9) × (6/5) = (2/3) × (6/5) = 4/5。",
    trap: "除法變乘法時「只有除數要顛倒」，後面的乘數 (−6/5) 不要跟著顛倒！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-08", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "7A",
    chapterId: "M7A-3", chapterName: "Ch.3 一元一次方程式", difficulty: "基礎",
    question: "化簡代數式 3(2x − 5) − 2(4x − 7) 的結果為何？",
    options: ["−2x − 1", "−2x − 29", "14x − 1", "−2x + 1"], answer: 0,
    formula: "分配律去括號：−2 × (−7) = +14",
    solution: "原式 = (6x − 15) − (8x − 14) = 6x − 15 − 8x + 14 = −2x − 1。",
    trap: "−2(4x − 7) 去括號時，負負得正變 +14，常有人寫成 −14 得 −29！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-09", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "7A",
    chapterId: "M7A-3", chapterName: "Ch.3 一元一次方程式", difficulty: "進階",
    question: "若 x = 3 是一元一次方程式 2(x + k) − 5 = 3x 的解，則 k 的值為何？",
    options: ["4", "2", "−4", "1"], answer: 0,
    formula: "方程式的解代入原式，等號兩邊必相等",
    solution: "將 x = 3 代入原式：\n2(3 + k) − 5 = 3(3)\n⇒ 6 + 2k − 5 = 9 ⇒ 2k + 1 = 9 ⇒ 2k = 8 ⇒ k = 4。",
    trap: "2(3 + k) 展開是 6 + 2k，別忘了 2 也要乘給 k！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7A-10", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "7A",
    chapterId: "M7A-3", chapterName: "Ch.3 一元一次方程式", difficulty: "會考挑戰",
    question: "父子兩人今年年齡和為 52 歲，6 年後父親年齡恰好是兒子年齡的 3 倍。請問兒子今年幾歲？",
    options: ["10 歲", "16 歲", "12 歲", "14 歲"], answer: 0,
    formula: "年齡問題：過 n 年，兩人年齡「同時各加 n 歲」",
    solution: "設兒子今年 x 歲，則父親今年 (52 − x) 歲。\n6 年後：父親 (58 − x) 歲，兒子 (x + 6) 歲。\n列式：58 − x = 3(x + 6) ⇒ 58 − x = 3x + 18 ⇒ 4x = 40 ⇒ x = 10 歲。",
    trap: "6 年後兩人年齡和增加了 12 歲（共 64 歲），別忘了兩人年齡都要 +6！", defaultErrorTag: "reading"
  },

  // ========== 七下（10 題） ==========
  {
    id: "QME-7B-01", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "7B",
    chapterId: "M7B-1", chapterName: "Ch.1 二元一次聯立方程式", difficulty: "進階",
    question: "雞兔同籠共 20 隻，數腳共有 54 隻，請問籠中兔子比雞少幾隻？",
    options: ["6 隻", "7 隻", "13 隻", "4 隻"], answer: 0,
    formula: "設雞 x 隻、兔 y 隻：x + y = 20，2x + 4y = 54",
    solution: "由 2x + 4y = 54 同除 2 得 x + 2y = 27。\n減去 x + y = 20 得 y = 7（兔 7 隻），故 x = 13（雞 13 隻）。\n兔子比雞少 13 − 7 = 6 隻。",
    trap: "最後問的是「兔子比雞少幾隻」，不是問兔子有幾隻！", defaultErrorTag: "reading"
  },
  {
    id: "QME-7B-02", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "7B",
    chapterId: "M7B-1", chapterName: "Ch.1 二元一次聯立方程式", difficulty: "基礎",
    question: "解聯立方程式 { y = 2x − 1 ， 3x + 2y = 12 }，求 x + y 的值為何？",
    options: ["5", "4", "6", "3"], answer: 0,
    formula: "代入消去法：將 y = 2x − 1 整體加括號代入第二式",
    solution: "代入得 3x + 2(2x − 1) = 12 ⇒ 3x + 4x − 2 = 12 ⇒ 7x = 14 ⇒ x = 2。\n代回得 y = 2(2) − 1 = 3。\n故 x + y = 2 + 3 = 5。",
    trap: "代入時記得加括號，2(2x − 1) = 4x − 2！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7B-03", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "7B",
    chapterId: "M7B-2", chapterName: "Ch.2 直角坐標與二元一次方程式的圖形", difficulty: "基礎",
    question: "直線 3x − 4y = 12 與 x 軸、y 軸所圍成的直角三角形面積為何？",
    options: ["6", "12", "24", "7"], answer: 0,
    formula: "與 x 軸交點令 y = 0；與 y 軸交點令 x = 0；面積 = (|x截距| × |y截距|) / 2",
    solution: "① 令 y = 0 ⇒ 3x = 12 ⇒ x = 4（交點 (4, 0)）。\n② 令 x = 0 ⇒ −4y = 12 ⇒ y = −3（交點 (0, −3)）。\n③ 兩股長為 4 與 3，面積 = (4 × 3) ÷ 2 = 6。",
    trap: "面積與邊長必須取正數（絕對值），且別忘了三角形要除以 2！", defaultErrorTag: "graph"
  },
  {
    id: "QME-7B-04", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "7B",
    chapterId: "M7B-2", chapterName: "Ch.2 直角坐標與二元一次方程式的圖形", difficulty: "基礎",
    question: "坐標平面上，點 A(−3, 5) 向右平移 7 單位，再向下平移 9 單位到達點 B，則點 B 位於第幾象限？",
    options: ["第四象限", "第一象限", "第三象限", "第二象限"], answer: 0,
    formula: "右加左減改 x，上加下減改 y；第四象限符號 (+, −)",
    solution: "B 點坐標 = (−3 + 7, 5 − 9) = (4, −4)。\nx > 0 且 y < 0，位於第四象限。",
    trap: "分清左右對應 x 軸、上下對應 y 軸！", defaultErrorTag: "graph"
  },
  {
    id: "QME-7B-05", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "7B",
    chapterId: "M7B-3", chapterName: "Ch.3 比例", difficulty: "基礎",
    question: "若 (2x − 1) : (x + 3) = 3 : 5，則 x 的值為何？",
    options: ["2", "−2", "7/2", "4"], answer: 0,
    formula: "比例式性質：內項乘積 = 外項乘積",
    solution: "5(2x − 1) = 3(x + 3) ⇒ 10x − 5 = 3x + 9 ⇒ 7x = 14 ⇒ x = 2。（驗算：3:5 = 3:5）",
    trap: "展開 5(2x − 1) 時記得兩項都要乘以 5，別只乘前面漏掉 −5！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-7B-06", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "7B",
    chapterId: "M7B-3", chapterName: "Ch.3 比例", difficulty: "進階",
    question: "已知 3x = 4y = 5z（x, y, z 皆不為 0），則連比 x : y : z 為何？",
    options: ["20 : 15 : 12", "3 : 4 : 5", "5 : 4 : 3", "12 : 15 : 20"], answer: 0,
    formula: "令 3x = 4y = 5z = [3,4,5]k = 60k，求各未知數比例",
    solution: "令 3x = 4y = 5z = 60k：\n得 x = 20k、y = 15k、z = 12k ⇒ x : y : z = 20 : 15 : 12。",
    trap: "千萬別直接寫成 3 : 4 : 5，係數越大對應的值其實越小（反比概念）！", defaultErrorTag: "concept"
  },
  {
    id: "QME-7B-07", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "7B",
    chapterId: "M7B-3", chapterName: "Ch.3 比例", difficulty: "基礎",
    question: "地圖的比例尺為 1 : 50000，若地圖上甲、乙兩地距離為 6 公分，則實際距離為多少公里？",
    options: ["3 公里", "30 公里", "0.3 公里", "300 公里"], answer: 0,
    formula: "實際距離 = 圖上距離 × 比例尺分母；1 公里 = 1000 公尺 = 100000 公分",
    solution: "實際距離 = 6 × 50000 = 300000 公分 = 3000 公尺 = 3 公里。",
    trap: "公分換公里要除以 10⁵（去掉 5 個零），別少去或多個零！", defaultErrorTag: "unit"
  },
  {
    id: "QME-7B-08", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "7B",
    chapterId: "M7B-4", chapterName: "Ch.4 一元一次不等式", difficulty: "進階",
    question: "小華帶了 200 元去買每瓶 28 元的飲料，還要留至少 30 元坐公車回家，請問他最多可以買幾瓶飲料？",
    options: ["6 瓶", "7 瓶", "5 瓶", "8 瓶"], answer: 0,
    formula: "28x + 30 ≤ 200，瓶數 x 必為正整數",
    solution: "28x ≤ 170 ⇒ x ≤ 170/28 ≈ 6.07。\n因瓶數必須為整數且不能超支，最多可買 6 瓶（28×6 + 30 = 198 ≤ 200）。",
    trap: "金額上限問題要「無條件捨去」取整數，買 7 瓶加公車費 226 元就超過 200 元了！", defaultErrorTag: "reading"
  },
  {
    id: "QME-7B-09", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "7B",
    chapterId: "M7B-4", chapterName: "Ch.4 一元一次不等式", difficulty: "基礎",
    question: "滿足不等式 −2 < 2x − 4 ≤ 6 的整數 x 共有幾個？",
    options: ["4 個", "5 個", "3 個", "6 個"], answer: 0,
    formula: "三邊同加 4，再同除以正數 2（不等號方向不變）",
    solution: "三邊同加 4：2 < 2x ≤ 10；同除 2：1 < x ≤ 5。\n整數 x 可為 2, 3, 4, 5，共 4 個（不含 1，含 5）。",
    trap: "看清楚哪一邊有等號（≤ 5 包含 5，但 1 < 不包含 1）！", defaultErrorTag: "reading"
  },
  {
    id: "QME-7B-10", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "7B",
    chapterId: "M7B-5", chapterName: "Ch.5 統計圖表與數據分析", difficulty: "進階",
    question: "某班 5 位同學的英文分數平均為 82 分，後來發現其中一位同學的分數 70 分誤登為 90 分，修正後正確的平均分數為何？",
    options: ["78 分", "86 分", "80 分", "76 分"], answer: 0,
    formula: "總分修正量 ÷ 總人數 = 平均數修正量",
    solution: "原本多算了 90 − 70 = 20 分 ⇒ 總分需扣 20 分。\n平均分減少 20 ÷ 5 = 4 分 ⇒ 正確平均 = 82 − 4 = 78 分。",
    trap: "誤登得比實際高（90 > 70），修正後平均分應該要「降低」不是升高！", defaultErrorTag: "concept"
  },

  // ========== 八上（10 題） ==========
  {
    id: "QME-8A-01", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "8A",
    chapterId: "M8A-1", chapterName: "Ch.1 乘法公式與多項式", difficulty: "基礎",
    question: "若多項式 A = 3x² − 2x + 5，B = −x² + 4x − 1，則 A − 2B 的結果為何？",
    options: ["5x² − 10x + 7", "x² − 10x + 7", "5x² + 6x + 3", "5x² − 10x + 3"], answer: 0,
    formula: "同類項合併，減去多項式務必整組變號",
    solution: "2B = −2x² + 8x − 2。\nA − 2B = (3x² − 2x + 5) − (−2x² + 8x − 2) = 5x² − 10x + 7。",
    trap: "減 (−2x²) 變 +2x²、減 (−2) 變 +2，兩處負負得正最易出錯！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-8A-02", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "8A",
    chapterId: "M8A-1", chapterName: "Ch.1 乘法公式與多項式", difficulty: "進階",
    question: "利用乘法公式計算 199² + 2 × 199 + 1 的值為何？",
    options: ["40000", "39601", "40401", "39800"], answer: 0,
    formula: "逆用和平方公式：a² + 2ab + b² = (a + b)²",
    solution: "觀察結構：199² + 2(199)(1) + 1² = (199 + 1)² = 200² = 40000。",
    trap: "善用逆向乘法公式 3 秒秒殺，不要硬乘 199 × 199！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8A-03", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "8A",
    chapterId: "M8A-2", chapterName: "Ch.2 平方根與畢氏定理", difficulty: "基礎",
    question: "下列哪一個數的平方根為 ±6？",
    options: ["36", "6", "√6", "−36"], answer: 0,
    formula: "若 x² = a (a > 0)，則 x = ±√a 稱為 a 的平方根",
    solution: "(±6)² = 36，故 36 的平方根為 ±6。",
    trap: "注意區分「36 的平方根 (= ±6)」與「√36 (= +6，僅取正根)」的文字差異！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8A-04", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "8A",
    chapterId: "M8A-2", chapterName: "Ch.2 平方根與畢氏定理", difficulty: "進階",
    question: "坐標平面上，求兩點 A(−2, 3) 與 B(4, −5) 之間的距離為何？",
    options: ["10", "14", "√28", "8"], answer: 0,
    formula: "兩點距離公式 d = √[(x₁ − x₂)² + (y₁ − y₂)²]",
    solution: "Δx = 4 − (−2) = 6；Δy = −5 − 3 = −8。\nd = √(6² + (−8)²) = √(36 + 64) = √100 = 10。",
    trap: "負數平方是正數：(−8)² = +64，不是 −64！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-8A-05", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "8A",
    chapterId: "M8A-2", chapterName: "Ch.2 平方根與畢氏定理", difficulty: "會考挑戰",
    question: "一支長 250 cm 的梯子斜靠在鉛直牆面上，梯腳距離牆底 70 cm。若梯頂沿牆面下滑 40 cm，則梯腳會向外滑出多少 cm？",
    options: ["80 cm", "40 cm", "150 cm", "70 cm"], answer: 0,
    formula: "梯子長度不變（斜邊恆為 250），兩次套用畢氏定理 (7-24-25 與 3-4-5)",
    solution: "① 原本梯頂高 = √(250² − 70²) = 240 cm（7-24-25 的 10 倍）。\n② 下滑 40 cm 後，新高度 = 240 − 40 = 200 cm。\n③ 新梯腳距牆 = √(250² − 200²) = 150 cm（3-4-5 的 50 倍）。\n④ 向外滑出 = 150 − 70 = 80 cm。",
    trap: "梯頂下滑 40 cm 不代表梯腳只滑出 40 cm！且問的是「滑出多少 (150−70)」，不是距牆總距離 150！", defaultErrorTag: "reading"
  },
  {
    id: "QME-8A-06", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "8A",
    chapterId: "M8A-3", chapterName: "Ch.3 因式分解", difficulty: "基礎",
    question: "將多項式 4x² − 25y² 因式分解，結果為何？",
    options: ["(2x + 5y)(2x − 5y)", "(4x + 5y)(4x − 5y)", "(2x − 5y)²", "(2x + 25y)(2x − y)"], answer: 0,
    formula: "平方差因式分解：a² − b² = (a + b)(a − b)",
    solution: "4x² − 25y² = (2x)² − (5y)² = (2x + 5y)(2x − 5y)。",
    trap: "4x² 是 (2x)² 不是 (4x)²！係數也要一起開根號！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8A-07", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "8A",
    chapterId: "M8A-3", chapterName: "Ch.3 因式分解", difficulty: "進階",
    question: "利用分組分解法因式分解 ax + ay − bx − by，結果為何？",
    options: ["(x + y)(a − b)", "(x − y)(a + b)", "(x + y)(a + b)", "(x − y)(a − b)"], answer: 0,
    formula: "分組提公因式：前兩項提 a、後兩項提 (−b)",
    solution: "ax + ay − bx − by = a(x + y) − b(x + y) = (x + y)(a − b)。",
    trap: "後兩項提負號 −b 時，−by 提出 −b 剩下的是 +y！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-8A-08", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "8A",
    chapterId: "M8A-4", chapterName: "Ch.4 一元二次方程式", difficulty: "基礎",
    question: "解一元二次方程式 x² − 5x − 14 = 0，兩根為何？",
    options: ["x = 7 或 −2", "x = −7 或 2", "x = 7 或 2", "x = 14 或 −1"], answer: 0,
    formula: "十字交乘：(x − 7)(x + 2) = 0 ⇒ x = 7 或 −2",
    solution: "因式分解得 (x − 7)(x + 2) = 0 ⇒ x − 7 = 0 或 x + 2 = 0 ⇒ x = 7 或 −2。",
    trap: "因式分解後求根記得移項變號：(x − 7) = 0 的根是 +7 不是 −7！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-8A-09", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "8A",
    chapterId: "M8A-4", chapterName: "Ch.4 一元二次方程式", difficulty: "進階",
    question: "若一元二次方程式 2x² + 4x + c = 0「無實數解」，則常數 c 的範圍為何？",
    options: ["c > 2", "c < 2", "c ≥ 2", "c > 8"], answer: 0,
    formula: "無實數解 ⇔ 判別式 D = b² − 4ac < 0",
    solution: "D = 4² − 4(2)(c) = 16 − 8c < 0 ⇒ 16 < 8c ⇒ c > 2。",
    trap: "無實數解是「嚴格小於 0」，不可包含等號（c = 2 時為重根）！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8A-10", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "8A",
    chapterId: "M8A-4", chapterName: "Ch.4 一元二次方程式", difficulty: "進階",
    question: "解一元二次方程式 x(x − 4) = 5x，所有實數解為何？",
    options: ["x = 0 或 9", "僅 x = 9", "x = 0 或 1", "x = 4 或 5"], answer: 0,
    formula: "切忌兩邊同除以未知數 x（會遺失 x = 0 的根！），應移項提公因式",
    solution: "移項：x(x − 4) − 5x = 0 ⇒ x(x − 9) = 0 ⇒ x = 0 或 x = 9。",
    trap: "最高頻失分陷阱：兩邊直接消掉 x 變成 x − 4 = 5 只得到 9，漏掉 x = 0 的解！", defaultErrorTag: "concept"
  },

  // ========== 八下（10 題） ==========
  {
    id: "QME-8B-01", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "8B",
    chapterId: "M8B-1", chapterName: "Ch.1 數列與級數", difficulty: "基礎",
    question: "已知三數 2x − 1、13、x + 9 成等差數列，求 x 的值為何？",
    options: ["6", "9", "12", "4"], answer: 0,
    formula: "等差中項：2 × 中間項 = 前項 + 後項",
    solution: "2 × 13 = (2x − 1) + (x + 9) ⇒ 26 = 3x + 8 ⇒ 3x = 18 ⇒ x = 6。",
    trap: "驗算三數為 11, 13, 15，公差為 2，完全正確！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8B-02", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "8B",
    chapterId: "M8B-1", chapterName: "Ch.1 數列與級數", difficulty: "進階",
    question: "等差數列第 3 項為 11，第 8 項為 31，則此數列的第 15 項為何？",
    options: ["59", "55", "63", "47"], answer: 0,
    formula: "公差 d = (aₘ − aₙ) / (m − n)",
    solution: "① 公差 d = (31 − 11) ÷ (8 − 3) = 20 ÷ 5 = 4。\n② a₁₅ = a₈ + (15 − 8)d = 31 + 7 × 4 = 59。",
    trap: "從第 8 項走到第 15 項只需加 7 個公差，不必繞路回算首項！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8B-03", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "8B",
    chapterId: "M8B-2", chapterName: "Ch.2 線型函數與其圖形", difficulty: "基礎",
    question: "若常數函數 f(x) = k 通過點 (3, −7)，則 f(100) + f(−50) 的值為何？",
    options: ["−14", "50", "0", "−7"], answer: 0,
    formula: "常數函數無論輸入任何 x，輸出值永遠等於常數 k",
    solution: "因通過 (3, −7)，故 f(x) = −7。\nf(100) + f(−50) = (−7) + (−7) = −14。",
    trap: "常數函數與 x 完全無關，別把 100 和 −50 代進去加減！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8B-04", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "8B",
    chapterId: "M8B-2", chapterName: "Ch.2 線型函數與其圖形", difficulty: "基礎",
    question: "已知線型函數 y = −3x + 6，當 x 增加 2 單位時，y 的值會如何變化？",
    options: ["減少 6 單位", "增加 6 單位", "減少 3 單位", "增加 3 單位"], answer: 0,
    formula: "一次函數 y = ax + b 中，斜率 a 代表 x 每增加 1 時 y 的變化量",
    solution: "斜率 a = −3 ⇒ x 每增 1，y 減 3；故 x 增 2 時，y 變化量 = (−3) × 2 = −6（減少 6）。",
    trap: "注意係數負號代表「減少」，且常數項 +6 不影響變化量！", defaultErrorTag: "graph"
  },
  {
    id: "QME-8B-05", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "8B",
    chapterId: "M8B-3", chapterName: "Ch.3 三角形的基本性質", difficulty: "基礎",
    question: "一個正八邊形的每一個「內角」度數為何？",
    options: ["135°", "140°", "120°", "45°"], answer: 0,
    formula: "正 n 邊形外角 = 360° / n；內角 = 180° − 外角",
    solution: "妙算：先求每一個外角 = 360° ÷ 8 = 45°。\n故每一個內角 = 180° − 45° = 135°。",
    trap: "用「180° − 360°/n」比背 (n−2)×180°/n 快一倍且絕不會算錯！", defaultErrorTag: "formula"
  },
  {
    id: "QME-8B-06", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "8B",
    chapterId: "M8B-3", chapterName: "Ch.3 三角形的基本性質", difficulty: "進階",
    question: "下列哪一組線段長度「無法」圍成一個三角形？",
    options: ["4 cm、5 cm、9 cm", "5 cm、6 cm、10 cm", "7 cm、7 cm、12 cm", "6 cm、8 cm、10 cm"], answer: 0,
    formula: "三角形三邊關係：任意「兩短邊之和」必須嚴格「大於」最長邊",
    solution: "檢驗 4 + 5 = 9（等於第三邊，壓成一條直線無法圍出面積），故無法圍成三角形。",
    trap: "兩邊之和必須「大於」第三邊，「等於」是不行的！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8B-07", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "8B",
    chapterId: "M8B-3", chapterName: "Ch.3 三角形的基本性質", difficulty: "進階",
    question: "關於三角形的全等性質，下列哪一個條件「不一定」能保證兩個三角形全等？",
    options: ["SSA（兩邊與其中一邊的對角對應相等）", "SAS（兩邊與其夾角對應相等）", "RHS（直角、斜邊與一股對應相等）", "AAS（兩角與其中一角的對邊對應相等）"], answer: 0,
    formula: "五大三角形全等性質：SSS、SAS、ASA、AAS、RHS（不含 AAA 與一般 SSA）",
    solution: "SSA（兩邊及非夾角相等）可能畫出銳角與鈍角兩個不同形狀的三角形，因此不一定全等（僅直角時為 RHS 特例）。",
    trap: "口訣記住：AAA（只能保證相似）與 SSA 都不是全等性質！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8B-08", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "8B",
    chapterId: "M8B-4", chapterName: "Ch.4 平行與四邊形", difficulty: "基礎",
    question: "在平行四邊形 ABCD 中，若 ∠A = (2x + 10)°、∠B = (3x − 30)°，則 ∠C 的度數為何？",
    options: ["90°", "80°", "100°", "70°"], answer: 0,
    formula: "平行四邊形：鄰角互補 (∠A + ∠B = 180°)，對角相等 (∠C = ∠A)",
    solution: "① 鄰角互補：(2x + 10) + (3x − 30) = 180 ⇒ 5x − 20 = 180 ⇒ 5x = 200 ⇒ x = 40。\n② ∠C = ∠A = 2(40) + 10 = 90°。",
    trap: "平行四邊形的鄰角相加是 180°（互補），不是相等！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8B-09", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "8B",
    chapterId: "M8B-4", chapterName: "Ch.4 平行與四邊形", difficulty: "進階",
    question: "關於特殊四邊形的對角線性質，下列敘述何者「錯誤」？",
    options: ["長方形的兩條對角線互相垂直", "正方形的兩條對角線等長且互相垂直平分", "菱形的兩條對角線互相垂直平分", "等腰梯形的兩條對角線等長"], answer: 0,
    formula: "對角線「等長」：長方形、正方形、等腰梯形；對角線「互相垂直」：菱形、正方形、箏形",
    solution: "一般長方形（非正方形）的對角線「等長且互相平分」，但「並不互相垂直」。",
    trap: "把對角線「等長」和「垂直」兩種性質分類記清楚，段考必考選擇題！", defaultErrorTag: "concept"
  },
  {
    id: "QME-8B-10", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "8B",
    chapterId: "M8B-4", chapterName: "Ch.4 平行與四邊形", difficulty: "基礎",
    question: "已知兩平行線 L₁ ∥ L₂，截線 M 截此兩線形成一組同側內角，其度數比為 2 : 3，則較大的角為幾度？",
    options: ["108°", "72°", "120°", "90°"], answer: 0,
    formula: "兩平行線被截：同位角相等、內錯角相等、同側內角互補 (= 180°)",
    solution: "同側內角互補 ⇒ 2k + 3k = 180° ⇒ 5k = 180° ⇒ k = 36°。\n較大角 = 3 × 36° = 108°。",
    trap: "「同側內角」是互補 (= 180°) 不是相等！", defaultErrorTag: "concept"
  },

  // ========== 九上（10 題） ==========
  {
    id: "QME-9A-01", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "9A",
    chapterId: "M9A-1", chapterName: "Ch.1 相似形與三角比", difficulty: "基礎",
    question: "在 △ABC 中，D、E 分別在 AB、AC 上且 DE ∥ BC。若 AD = 4、DB = 6、DE = 6，則 BC 的長度為何？",
    options: ["15", "9", "10", "12"], answer: 0,
    formula: "平行線截比例：AD : AB = DE : BC（求底邊必須用「上 : 全」，不可用上 : 下！）",
    solution: "AB = AD + DB = 4 + 6 = 10。\n由 △ADE ∼ △ABC ⇒ AD : AB = DE : BC ⇒ 4 : 10 = 6 : BC ⇒ BC = 15。",
    trap: "求平行底邊 DE : BC 時，一定要用 AD : AB (= 4 : 10)，最常誤用 AD : DB (= 4 : 6) 算出錯誤的 9！", defaultErrorTag: "graph"
  },
  {
    id: "QME-9A-02", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "9A",
    chapterId: "M9A-1", chapterName: "Ch.1 相似形與三角比", difficulty: "基礎",
    question: "晴天下午，身高 160 cm 的小明影長為 120 cm，同時測得旁邊一棵大樹影長為 450 cm，請問大樹高度為幾公尺？",
    options: ["6 公尺", "600 公尺", "3.375 公尺", "4.5 公尺"], answer: 0,
    formula: "同一時刻太陽光線平行 ⇒ 物高 : 影長 = 定值（AA 相似）",
    solution: "設樹高 h cm：160 : 120 = h : 450 ⇒ 4 : 3 = h : 450 ⇒ h = 600 cm = 6 公尺。",
    trap: "注意題目最後單位問的是「公尺」，600 公分要換算成 6 公尺！", defaultErrorTag: "unit"
  },
  {
    id: "QME-9A-03", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "9A",
    chapterId: "M9A-1", chapterName: "Ch.1 相似形與三角比", difficulty: "進階",
    question: "在直角 △ABC 中，∠C = 90°，已知 sin A = 3/5，且斜邊 AB = 20，求鄰邊 AC 的長度為何？",
    options: ["16", "12", "15", "10"], answer: 0,
    formula: "sin A = 對邊/斜邊；配合 3-4-5 畢氏定理求鄰邊",
    solution: "① 對邊 BC = AB × sin A = 20 × (3/5) = 12。\n② 鄰邊 AC = √(20² − 12²) = 16。",
    trap: "sin A 對應的是「對邊 BC = 12」，題目問的是「鄰邊 AC = 16」，看準邊名！", defaultErrorTag: "reading"
  },
  {
    id: "QME-9A-04", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "9A",
    chapterId: "M9A-2", chapterName: "Ch.2 圓形", difficulty: "基礎",
    question: "已知圓 O 的半徑為 6 cm，直線 L 與圓心 O 的距離為 6 cm，則直線 L 與圓 O 的位置關係為何？",
    options: ["相切（恰有 1 個交點）", "相交於兩點（割線）", "不相交（相離）", "重合"], answer: 0,
    formula: "圓心到直線距離 d：d < r 相交兩點；d = r 相切一點；d > r 不相交",
    solution: "因圓心到直線距離 d = 6 cm 等於半徑 r = 6 cm，故直線 L 為圓 O 的切線，恰相切於一點。",
    trap: "記住切線必與「過切點的半徑互相垂直」！", defaultErrorTag: "concept"
  },
  {
    id: "QME-9A-05", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "9A",
    chapterId: "M9A-2", chapterName: "Ch.2 圓形", difficulty: "進階",
    question: "圓外一點 P 向圓 O 作切線 PA，切點為 A。若圓 O 半徑 OA = 5 cm，PO = 13 cm，則切線段 PA 長為何？",
    options: ["12 cm", "8 cm", "√194 cm", "10 cm"], answer: 0,
    formula: "切線性質：OA ⊥ PA ⇒ △OAP 為直角三角形，PO 為斜邊",
    solution: "因切線垂直過切點半徑，∠OAP = 90°，PO = 13 為斜邊。\n切線段 PA = √(13² − 5²) = 12 cm。",
    trap: "直角在切點 A，因此 PO 才是斜邊，別把 PA 當斜邊！", defaultErrorTag: "graph"
  },
  {
    id: "QME-9A-06", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "9A",
    chapterId: "M9A-2", chapterName: "Ch.2 圓形", difficulty: "基礎",
    question: "AB 為圓 O 的直徑，C 為圓周上異於 A、B 的一點。若 ∠CAB = 35°，則 ∠CBA 為幾度？",
    options: ["55°", "35°", "70°", "90°"], answer: 0,
    formula: "半圓上的圓周角必為直角 (∠ACB = 90°)",
    solution: "因 AB 為直徑，所對圓周角 ∠ACB = 90°。\n故 ∠CBA = 180° − 90° − 35° = 55°。",
    trap: "看到「直徑」就要立刻反應出圓周角 90°！", defaultErrorTag: "graph"
  },
  {
    id: "QME-9A-07", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "9A",
    chapterId: "M9A-2", chapterName: "Ch.2 圓形", difficulty: "進階",
    question: "在圓 O 中，劣弧 AB 的度數為 110°，則所對的「圓心角 ∠AOB」與「圓周角 ∠ACB」分別為幾度？",
    options: ["110° 與 55°", "55° 與 110°", "110° 與 220°", "55° 與 55°"], answer: 0,
    formula: "圓心角 = 所對弧度；圓周角 = 1/2 所對弧度",
    solution: "圓心角 ∠AOB = 弧 AB = 110°；圓周角 ∠ACB = 110° ÷ 2 = 55°。",
    trap: "圓心角大、圓周角小（是一半），別把兩倍關係搞反！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9A-08", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "9A",
    chapterId: "M9A-3", chapterName: "Ch.3 推理證明與三角形的心", difficulty: "基礎",
    question: "若點 O 為銳角 △ABC 的「外心」，且 ∠A = 65°，則 ∠BOC 的度數為何？",
    options: ["130°", "115°", "122.5°", "65°"], answer: 0,
    formula: "銳角三角形外心：∠BOC = 2∠A（圓心角為圓周角兩倍）",
    solution: "外心即外接圓圓心，∠A 為圓周角、∠BOC 為同弧圓心角：\n∠BOC = 2 × 65° = 130°。",
    trap: "切勿與「內心公式 ∠BIC = 90° + ½∠A」混淆！外心是 2∠A（鈍角時為 360° − 2∠A）。", defaultErrorTag: "formula"
  },
  {
    id: "QME-9A-09", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "9A",
    chapterId: "M9A-3", chapterName: "Ch.3 推理證明與三角形的心", difficulty: "進階",
    question: "若點 I 為 △ABC 的「內心」，且 ∠A = 70°，則 ∠BIC 的度數為何？",
    options: ["125°", "140°", "110°", "135°"], answer: 0,
    formula: "內心角度公式：∠BIC = 90° + (1/2)∠A",
    solution: "∠BIC = 90° + (70° ÷ 2) = 90° + 35° = 125°。",
    trap: "內心永遠是 90° + ½∠A，外心才是 2∠A！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9A-10", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "9A",
    chapterId: "M9A-3", chapterName: "Ch.3 推理證明與三角形的心", difficulty: "基礎",
    question: "在 △ABC 中，G 為重心，AD 為 BC 邊上的中線。若 AG = 8 cm，則中線 AD 全長為多少 cm？",
    options: ["12 cm", "16 cm", "4 cm", "10 cm"], answer: 0,
    formula: "重心將中線分成 2 : 1（頂點到重心 : 重心到對邊中點 = 2 : 1）",
    solution: "AG : GD = 2 : 1，已知 AG = 8 ⇒ GD = 4。\n故全長 AD = 8 + 4 = 12 cm。",
    trap: "問的是「全長 AD」不是 GD，記得 8 + 4 = 12！", defaultErrorTag: "reading"
  },

  // ========== 九下（10 題） ==========
  {
    id: "QME-9B-01", publisher: "hanlin", examTerm: "exam1", subject: "math", grade: "9B",
    chapterId: "M9B-1", chapterName: "Ch.1 二次函數", difficulty: "進階",
    question: "將二次函數 y = x² − 6x + 5 配方成頂點式，則其最小值為何？",
    options: ["−4", "5", "−5", "3"], answer: 0,
    formula: "配方法：x² − 6x + 5 = (x − 3)² − 9 + 5 = (x − 3)² − 4",
    solution: "y = (x² − 6x + 9) + 5 − 9 = (x − 3)² − 4。\n開口向上，當 x = 3 時有最小值 −4。",
    trap: "配方加上一次項係數一半的平方 (+9) 後，外面記得要「減回 9」！", defaultErrorTag: "calculation"
  },
  {
    id: "QME-9B-02", publisher: "kanghsuan", examTerm: "exam1", subject: "math", grade: "9B",
    chapterId: "M9B-1", chapterName: "Ch.1 二次函數", difficulty: "基礎",
    question: "二次函數 y = 3(x + 1)² − 5 的圖形與 x 軸共有幾個交點？",
    options: ["2 個", "1 個", "0 個", "3 個"], answer: 0,
    formula: "看頂點位置與開口方向：開口向上且頂點在 x 軸下方 (k < 0) ⇒ 必交 x 軸於 2 點",
    solution: "a = 3 > 0（開口向上），頂點為 (−1, −5) 位於 x 軸下方，\n向上延伸必與 x 軸交於 2 個相異點。",
    trap: "不需要展開算判別式，畫個簡圖看「頂點在上下＋開口朝上下」1 秒判斷交點數！", defaultErrorTag: "graph"
  },
  {
    id: "QME-9B-03", publisher: "nanyi", examTerm: "exam1", subject: "math", grade: "9B",
    chapterId: "M9B-1", chapterName: "Ch.1 二次函數", difficulty: "進階",
    question: "比較四個二次函數 y = 3x²、y = −2x²、y = (1/2)x²、y = −5x² 的圖形，哪一個拋物線的「開口最小（最窄）」？",
    options: ["y = −5x²", "y = 3x²", "y = (1/2)x²", "y = −2x²"], answer: 0,
    formula: "開口大小只看 |a|：|a| 越大，開口越小（越窄）；|a| 越小，開口越大（越寬）",
    solution: "比較 |a|：|−5| = 5 > |3| = 3 > |−2| = 2 > |1/2| = 0.5。\n|−5| 最大，故 y = −5x² 開口最小。",
    trap: "決定開口寬窄是看「絕對值 |a|」，負號只決定開口朝下不影響寬窄！", defaultErrorTag: "concept"
  },
  {
    id: "QME-9B-04", publisher: "hanlin", examTerm: "exam2", subject: "math", grade: "9B",
    chapterId: "M9B-2", chapterName: "Ch.2 統計與機率", difficulty: "基礎",
    question: "已知某班數學段考成績的盒狀圖顯示：最小值 40、Q₁ = 62、Q₂ = 74、Q₃ = 86、最大值 98。則此班成績的「四分位距 (IQR)」為何？",
    options: ["24 分", "58 分", "12 分", "74 分"], answer: 0,
    formula: "四分位距 IQR = Q₃ − Q₁；全距 = 最大值 − 最小值",
    solution: "四分位距 IQR = Q₃ − Q₁ = 86 − 62 = 24 分。（全距才是 98 − 40 = 58 分）",
    trap: "分清楚「四分位距 (Q₃ − Q₁)」與「全距 (Max − Min)」的定義！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9B-05", publisher: "kanghsuan", examTerm: "exam2", subject: "math", grade: "9B",
    chapterId: "M9B-2", chapterName: "Ch.2 統計與機率", difficulty: "基礎",
    question: "袋中有 3 顆紅球、4 顆白球、5 顆黑球，每球被抽中機會均等。隨機抽出一球，抽中「非白球」的機率為何？",
    options: ["2/3", "1/3", "1/4", "5/12"], answer: 0,
    formula: "P(非白球) = 1 − P(白球)",
    solution: "總球數 = 3 + 4 + 5 = 12 顆。\n非白球有 3 + 5 = 8 顆 ⇒ 機率 = 8/12 = 2/3。",
    trap: "看清楚題目是問「非白球」不是白球！", defaultErrorTag: "reading"
  },
  {
    id: "QME-9B-06", publisher: "nanyi", examTerm: "exam2", subject: "math", grade: "9B",
    chapterId: "M9B-2", chapterName: "Ch.2 統計與機率", difficulty: "進階",
    question: "同時投擲三枚公正硬幣一次，出現「恰有兩枚正面、一枚反面」的機率為何？",
    options: ["3/8", "1/4", "1/2", "1/8"], answer: 0,
    formula: "三枚硬幣共有 2³ = 8 種等可能結果",
    solution: "所有結果共 8 種，恰兩正一反有：(正正反)、(正反正)、(反正正) 共 3 種。\n機率 = 3/8。",
    trap: "三枚硬幣不是只有 4 種情況，(正正反) 等不同順序各占 1/8 機會！", defaultErrorTag: "concept"
  },
  {
    id: "QME-9B-07", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "9B",
    chapterId: "M9B-3", chapterName: "Ch.3 立體圖形", difficulty: "基礎",
    question: "一個底面為兩股長 6 cm、8 cm 的直角三角形，柱高為 10 cm 的直三角柱，其「體積」為何？",
    options: ["240 cm³", "480 cm³", "240π cm³", "288 cm³"], answer: 0,
    formula: "所有柱體體積 = 底面積 × 柱高",
    solution: "底面積（直角三角形）= (6 × 8) ÷ 2 = 24 cm²。\n體積 = 24 × 10 = 240 cm³。",
    trap: "三角形底面積要除以 2，別直接 6 × 8 × 10 = 480！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9B-08", publisher: "kanghsuan", examTerm: "exam3", subject: "math", grade: "9B",
    chapterId: "M9B-3", chapterName: "Ch.3 立體圖形", difficulty: "基礎",
    question: "一個底面邊長為 6 cm 的正方形，高為 10 cm 的正四角錐，其「體積」為何？",
    options: ["120 cm³", "360 cm³", "60 cm³", "180 cm³"], answer: 0,
    formula: "錐體體積 = (1/3) × 底面積 × 高",
    solution: "底面積 = 6 × 6 = 36 cm²。\n角錐體積 = (1/3) × 36 × 10 = 120 cm³。",
    trap: "錐體體積一定要乘以 1/3，漏乘就會算出柱體體積 360！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9B-09", publisher: "nanyi", examTerm: "exam3", subject: "math", grade: "9B",
    chapterId: "M9B-3", chapterName: "Ch.3 立體圖形", difficulty: "進階",
    question: "一個正六角柱共有幾個頂點、幾條邊、幾個面？（依序作答）",
    options: ["12 個頂點、18 條邊、8 個面", "6 個頂點、12 條邊、8 個面", "12 個頂點、12 條邊、8 個面", "7 個頂點、12 條邊、7 個面"], answer: 0,
    formula: "n 角柱：頂點 2n、邊 3n、面 n + 2（符合歐拉公式 V − E + F = 2）",
    solution: "代入 n = 6：頂點 = 2×6 = 12；邊 = 3×6 = 18；面 = 6 + 2 = 8。\n驗算歐拉公式：12 − 18 + 8 = 2。",
    trap: "n 角「錐」才是頂點 n+1、邊 2n、面 n+1，別把角柱和角錐混背！", defaultErrorTag: "formula"
  },
  {
    id: "QME-9B-10", publisher: "hanlin", examTerm: "exam3", subject: "math", grade: "9B",
    chapterId: "M9B-3", chapterName: "Ch.3 立體圖形", difficulty: "進階",
    question: "一個底面半徑為 6 cm、高為 10 cm 的直圓錐，其「體積」為何？",
    options: ["120π cm³", "360π cm³", "60π cm³", "240π cm³"], answer: 0,
    formula: "圓錐體積 = (1/3) × π r² × h",
    solution: "體積 = (1/3) × π × 6² × 10 = (1/3) × 360π = 120π cm³。",
    trap: "記得錐體要乘 1/3，且圓面積是 r² 不是 2r！", defaultErrorTag: "formula"
  }
];

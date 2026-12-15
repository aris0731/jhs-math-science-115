/**
 * 115學年度（108課綱）國中數學與理化完整課綱單元、錯因標籤、艾賓浩斯排程與公式速查庫
 */
window.CURRICULUM_115 = {
  academicYear: "115學年度（108課綱）",

  publishers: {
    hanlin: {
      id: "hanlin",
      name: "翰林版",
      icon: "📘",
      color: "#2563eb",
      desc: "邏輯推演與素養情境題型"
    },
    kanghsuan: {
      id: "kanghsuan",
      name: "康軒版",
      icon: "📗",
      color: "#059669",
      desc: "生活實驗探究與圖表判讀"
    },
    nanyi: {
      id: "nanyi",
      name: "南一版",
      icon: "📙",
      color: "#d97706",
      desc: "觀念紮根與段考計算精練"
    },
    common: {
      id: "common",
      name: "三版通用",
      icon: "📚",
      color: "#64748b",
      desc: "108課綱跨版本必考核心題"
    }
  },

  examTerms: {
    exam1: { id: "exam1", label: "第一次段考", short: "一段" },
    exam2: { id: "exam2", label: "第二次段考", short: "二段" },
    exam3: { id: "exam3", label: "第三次段考", short: "三段" }
  },

  // 依 115 學年度多數國中段考進度對應章節預設段考次
  chapterDefaultExamTerm: {
    "M7A-1": "exam1", "M7A-2": "exam2", "M7A-3": "exam3",
    "M7B-1": "exam1", "M7B-2": "exam1", "M7B-3": "exam2", "M7B-4": "exam3", "M7B-5": "exam3",
    "M8A-1": "exam1", "M8A-2": "exam1", "M8A-3": "exam2", "M8A-4": "exam3",
    "M8B-1": "exam1", "M8B-2": "exam1", "M8B-3": "exam2", "M8B-4": "exam3",
    "M9A-1": "exam1", "M9A-2": "exam2", "M9A-3": "exam3",
    "M9B-1": "exam1", "M9B-2": "exam2", "M9B-3": "exam3",
    "S8A-1": "exam1", "S8A-2": "exam1", "S8A-3": "exam2", "S8A-4": "exam2", "S8A-5": "exam3", "S8A-6": "exam3",
    "S8B-1": "exam1", "S8B-2": "exam1", "S8B-3": "exam2", "S8B-4": "exam2", "S8B-5": "exam3", "S8B-6": "exam3",
    "S9A-1": "exam1", "S9A-2": "exam2", "S9A-3": "exam2", "S9A-4": "exam3",
    "S9B-1": "exam1", "S9B-2": "exam2"
  },

  subjects: {
    math: {
      id: "math",
      name: "國中數學",
      shortName: "數學",
      icon: "📐",
      color: "#2563eb",
      grades: [
        {
          id: "7A",
          label: "七上",
          fullName: "七年級上學期（國一上）",
          chapters: [
            { id: "M7A-1", code: "Ch.1", name: "整數的運算與科學記號", topics: ["正負數與絕對值", "整數四則運算", "指數律", "科學記號"] },
            { id: "M7A-2", code: "Ch.2", name: "因數分解與分數運算", topics: ["質因數分解", "最大公因數與最小公倍數", "分數四則運算"] },
            { id: "M7A-3", code: "Ch.3", name: "一元一次方程式", topics: ["以符號列式", "解一元一次方程式", "應用問題"] }
          ]
        },
        {
          id: "7B",
          label: "七下",
          fullName: "七年級下學期（國一下）",
          chapters: [
            { id: "M7B-1", code: "Ch.1", name: "二元一次聯立方程式", topics: ["代入消去法", "加減消去法", "聯立方程式應用題"] },
            { id: "M7B-2", code: "Ch.2", name: "直角坐標與二元一次方程式的圖形", topics: ["象限與點坐標", "直線方程式", "兩直線交點"] },
            { id: "M7B-3", code: "Ch.3", name: "比例", topics: ["比與比值", "連比與比例式", "正比與反比"] },
            { id: "M7B-4", code: "Ch.4", name: "一元一次不等式", topics: ["不等式運算性質", "數線圖示", "不等式應用"] },
            { id: "M7B-5", code: "Ch.5", name: "統計圖表與數據分析", topics: ["平均數", "中位數與眾數", "全距與圖表判讀"] }
          ]
        },
        {
          id: "8A",
          label: "八上",
          fullName: "八年級上學期（國二上）",
          chapters: [
            { id: "M8A-1", code: "Ch.1", name: "乘法公式與多項式", topics: ["和平方／差平方／平方差", "多項式加減乘除", "除法原理"] },
            { id: "M8A-2", code: "Ch.2", name: "平方根與畢氏定理", topics: ["平方根與近似值", "根式化簡與有理化", "畢氏定理與兩點距離"] },
            { id: "M8A-3", code: "Ch.3", name: "因式分解", topics: ["提公因式與分組", "乘法公式因式分解", "十字交乘法"] },
            { id: "M8A-4", code: "Ch.4", name: "一元二次方程式", topics: ["因式分解法", "配方法與公式解", "判別式 b²−4ac"] }
          ]
        },
        {
          id: "8B",
          label: "八下",
          fullName: "八年級下學期（國二下）",
          chapters: [
            { id: "M8B-1", code: "Ch.1", name: "數列與級數", topics: ["等差數列", "等差級數", "等比數列"] },
            { id: "M8B-2", code: "Ch.2", name: "線型函數與其圖形", topics: ["常數函數", "一次函數", "函數圖形判讀"] },
            { id: "M8B-3", code: "Ch.3", name: "三角形的基本性質", topics: ["內角和與外角定理", "全等性質", "中垂線與角平分線", "大角對大邊"] },
            { id: "M8B-4", code: "Ch.4", name: "平行與四邊形", topics: ["平行線截角", "平行四邊形", "特殊四邊形與梯形中線"] }
          ]
        },
        {
          id: "9A",
          label: "九上",
          fullName: "九年級上學期（國三上）",
          chapters: [
            { id: "M9A-1", code: "Ch.1", name: "相似形與三角比", topics: ["比例線段", "相似三角形判別", "sin／cos／tan 銳角三角比"] },
            { id: "M9A-2", code: "Ch.2", name: "圓形", topics: ["切線與弦心距", "圓心角與圓周角", "圓內接四邊形"] },
            { id: "M9A-3", code: "Ch.3", name: "推理證明與三角形的心", topics: ["幾何證明", "外心性質", "內心性質", "重心性質"] }
          ]
        },
        {
          id: "9B",
          label: "九下",
          fullName: "九年級下學期（國三下）",
          chapters: [
            { id: "M9B-1", code: "Ch.1", name: "二次函數", topics: ["頂點式與平移", "開口方向與對稱軸", "最大與最小值"] },
            { id: "M9B-2", code: "Ch.2", name: "統計與機率", topics: ["四分位數與盒狀圖", "古典機率", "樹狀圖與條件列舉"] },
            { id: "M9B-3", code: "Ch.3", name: "立體圖形", topics: ["角柱與圓柱", "角錐與圓錐", "表面積與體積"] }
          ]
        }
      ]
    },

    science: {
      id: "science",
      name: "國中理化",
      shortName: "理化",
      icon: "⚗️",
      color: "#0d9488",
      grades: [
        {
          id: "8A",
          label: "八上",
          fullName: "八年級上學期（理化一）",
          chapters: [
            { id: "S8A-1", code: "Ch.1", name: "基本測量與密度", topics: ["估計值與誤差", "排水法測體積", "天平測量", "密度 D = M/V"] },
            { id: "S8A-2", code: "Ch.2", name: "物質的世界", topics: ["純物質與混合物", "重量百分濃度與溶解度", "空氣組成"] },
            { id: "S8A-3", code: "Ch.3", name: "波動與聲音", topics: ["週期與頻率", "波速 v = fλ", "回聲測距與聲音三要素"] },
            { id: "S8A-4", code: "Ch.4", name: "光與顏色", topics: ["反射定律與平面鏡", "折射定律", "凸透鏡成像", "色光三原色"] },
            { id: "S8A-5", code: "Ch.5", name: "溫度與熱", topics: ["溫標換算", "比熱與熱平衡 H = m·s·ΔT", "熱傳播方式"] },
            { id: "S8A-6", code: "Ch.6", name: "物質的基本結構", topics: ["元素與週期表", "原子結構（質子/中子/電子）", "化學式命名"] }
          ]
        },
        {
          id: "8B",
          label: "八下",
          fullName: "八年級下學期（理化二）",
          chapters: [
            { id: "S8B-1", code: "Ch.1", name: "化學反應與莫耳", topics: ["質量守恆定律", "化學反應式平衡", "分子量與莫耳數計算"] },
            { id: "S8B-2", code: "Ch.2", name: "氧化與還原反應", topics: ["元素活性大小", "氧化劑與還原劑", "高爐煉鐵"] },
            { id: "S8B-3", code: "Ch.3", name: "電解質與酸鹼鹽", topics: ["解離說與電中性", "pH 值與酸鹼指示劑", "酸鹼中和與滴定"] },
            { id: "S8B-4", code: "Ch.4", name: "反應速率與化學平衡", topics: ["影響反應速率因素", "可逆反應", "勒沙特列原理"] },
            { id: "S8B-5", code: "Ch.5", name: "有機化合物", topics: ["烴／醇／有機酸／酯化", "聚合物分類", "營養素與肥皂去汙"] },
            { id: "S8B-6", code: "Ch.6", name: "力與壓力、浮力", topics: ["虎克定律與力的平衡", "靜摩擦與動摩擦", "液壓 P = h·d 與帕斯卡", "浮力與阿基米德原理"] }
          ]
        },
        {
          id: "9A",
          label: "九上",
          fullName: "九年級上學期（理化三）",
          chapters: [
            { id: "S9A-1", code: "Ch.1", name: "直線運動", topics: ["位移與路徑長", "x-t 圖與 v-t 圖判讀", "等加速度與自由落體"] },
            { id: "S9A-2", code: "Ch.2", name: "力與運動（牛頓定律）", topics: ["慣性定律", "F = ma 計算", "作用力與反作用力", "圓周運動與萬有引力"] },
            { id: "S9A-3", code: "Ch.3", name: "功與能、簡單機械", topics: ["作功 W = F·S 與功率", "動能與重力位能", "力學能守恆", "槓桿與滑輪"] },
            { id: "S9A-4", code: "Ch.4", name: "靜電與基本電路", topics: ["靜電感應與庫侖定律", "電流與電壓量測", "歐姆定律 V = IR", "串聯與並聯電路"] }
          ]
        },
        {
          id: "9B",
          label: "九下",
          fullName: "九年級下學期（理化四）",
          chapters: [
            { id: "S9B-1", code: "Ch.1", name: "電的應用與電功率", topics: ["電功率 P = IV = I²R = V²/R", "電能與用電度數 kWh", "居家用電安全與保險絲"] },
            { id: "S9B-2", code: "Ch.2", name: "電與磁", topics: ["電流磁效應與安培右手定則", "載流導線受力（右手開掌）", "電磁感應與發電機"] }
          ]
        }
      ]
    }
  },

  errorTags: [
    { id: "concept", label: "觀念不清", icon: "💡", color: "#7c3aed", tip: "重讀課本核心定義，用自己的話複述一遍原理再做類似題。" },
    { id: "calculation", label: "計算粗心", icon: "🔢", color: "#dc2626", tip: "在草稿紙分步驟工整書寫，特別檢查負號、移項與約分。" },
    { id: "formula", label: "公式忘記", icon: "📜", color: "#d97706", tip: "整理到公式速查卡，從推導邏輯理解公式而非死背。" },
    { id: "reading", label: "審題陷阱", icon: "🔍", color: "#0284c7", tip: "讀題時圈出關鍵字（如「非」、「不可能」、「至少」、「整數」）。" },
    { id: "unit", label: "單位換算", icon: "⚖️", color: "#0d9488", tip: "代入公式前先統一成 SI 制或一致單位（如 cm→m、min→s、g→kg）。" },
    { id: "graph", label: "圖形判讀", icon: "📈", color: "#db2777", tip: "先看清楚坐標軸物理量與單位（x-t 圖斜率是速度，v-t 圖面積是位移）。" }
  ],

  srsLevels: [
    { level: 0, label: "待首刷", days: 0, badgeClass: "srs-0" },
    { level: 1, label: "Lv.1 (1天後)", days: 1, badgeClass: "srs-1" },
    { level: 2, label: "Lv.2 (3天後)", days: 3, badgeClass: "srs-2" },
    { level: 3, label: "Lv.3 (7天後)", days: 7, badgeClass: "srs-3" },
    { level: 4, label: "Lv.4 (14天後)", days: 14, badgeClass: "srs-4" },
    { level: 5, label: "已精熟", days: 30, badgeClass: "srs-5" }
  ],

  quickSymbols: [
    "²", "³", "√", "π", "°", "±", "×", "÷", "≠", "≤", "≥", "∠", "△", "⊥", "∥", "≅", "∼",
    "→", "⇌", "Δ", "λ", "Ω", "μ", "₂", "₃", "₄", "⁺", "⁻"
  ],

  formulas: [
    // ===== 數學核心公式 =====
    {
      id: "F-M-01",
      subject: "math",
      grade: "7A",
      chapter: "Ch.1 整數與科學記號",
      title: "指數律與科學記號",
      formula: "aᵐ × aⁿ = aᵐ⁺ⁿ ， aᵐ ÷ aⁿ = aᵐ⁻ⁿ ， (aᵐ)ⁿ = aᵐⁿ ， a⁰ = 1 (a ≠ 0)",
      details: "科學記號寫法：a × 10ⁿ，其中 1 ≤ a < 10，n 為整數。負指數 a⁻ⁿ = 1 / aⁿ。",
      trap: "注意 (−2)⁴ = +16，但 −2⁴ = −16！沒有括號時，次方只作用在數字 2 上。"
    },
    {
      id: "F-M-02",
      subject: "math",
      grade: "8A",
      chapter: "Ch.1 乘法公式",
      title: "三大必背乘法公式",
      formula: "(a + b)² = a² + 2ab + b²\n(a − b)² = a² − 2ab + b²\n(a + b)(a − b) = a² − b²",
      details: "延伸常用：a² + b² = (a + b)² − 2ab = (a − b)² + 2ab。",
      trap: "切忌把 (a + b)² 寫成 a² + b²，永遠不要漏掉中間項 ±2ab！"
    },
    {
      id: "F-M-03",
      subject: "math",
      grade: "8A",
      chapter: "Ch.2 平方根與畢氏定理",
      title: "畢氏定理與坐標距離公式",
      formula: "a² + b² = c² （c 為斜邊）\n兩點距離 d = √[(x₁ − x₂)² + (y₁ − y₂)²]",
      details: "常見畢氏數：(3,4,5)、(5,12,13)、(7,24,25)、(8,15,17)。等腰直角三角形邊比 1:1:√2；30°-60°-90° 邊比 1:√3:2。",
      trap: "題目沒講哪一邊是斜邊時，最長邊可能是未知數 x，也可能已知最大數就是斜邊，常有「兩組解」！"
    },
    {
      id: "F-M-04",
      subject: "math",
      grade: "8A",
      chapter: "Ch.4 一元二次方程式",
      title: "公式解與判別式 D",
      formula: "ax² + bx + c = 0 (a ≠ 0)\nx = [−b ± √(b² − 4ac)] / 2a\n判別式 D = b² − 4ac",
      details: "D > 0：兩相異實根；D = 0：重根（兩相等實根）；D < 0：無實數解。韋達定理：兩根和 = −b/a，兩根積 = c/a。",
      trap: "使用判別式前，務必先移項化為標準式 = 0，並確認二次項係數 a ≠ 0！"
    },
    {
      id: "F-M-05",
      subject: "math",
      grade: "8B",
      chapter: "Ch.1 數列與級數",
      title: "等差數列與等差級數",
      formula: "第 n 項：aₙ = a₁ + (n − 1)d\n前 n 項和：Sₙ = n(a₁ + aₙ)/2 = n[2a₁ + (n − 1)d]/2",
      details: "等差中項：若 a, b, c 成等差，則 b = (a + c)/2。等比數列：aₙ = a₁ · rⁿ⁻¹。",
      trap: "注意項數 n 的計算：從第 m 項到第 k 項共有 (k − m + 1) 項，別忘了 +1！"
    },
    {
      id: "F-M-06",
      subject: "math",
      grade: "9A",
      chapter: "Ch.1 相似形與三角比",
      title: "相似面積比與銳角三角比",
      formula: "相似三角形邊長比 a:b ⇒ 面積比 a²:b²\nsinθ = 對邊/斜邊 ， cosθ = 鄰邊/斜邊 ， tanθ = 對邊/鄰邊",
      details: "判別相似性質：AA、SAS、SSS。同高三角形面積比 = 底邊長比。",
      trap: "相似形中「周長比 = 對應邊比」，但「面積比 = 邊長平方比」，考題最愛考平方忘記開根號或忘記平方！"
    },
    {
      id: "F-M-07",
      subject: "math",
      grade: "9A",
      chapter: "Ch.2～3 圓與三角形的心",
      title: "圓周角與外心／內心／重心速記",
      formula: "圓周角 = 1/2 所對弧度 = 1/2 圓心角\n外心(中垂線)：到三頂點等距\n內心(角平分線)：到三邊等距，△面積 = (1/2)rs\n重心(中線)：頂點到重心 : 重心到對邊中點 = 2 : 1",
      details: "直角三角形外心在斜邊中點，外接圓半徑 R = 斜邊/2；內切圓半徑 r = (兩股和 − 斜邊)/2。",
      trap: "鈍角三角形的外心落在三角形「外部」；內心與重心則永遠在三角形「內部」。"
    },
    {
      id: "F-M-08",
      subject: "math",
      grade: "9B",
      chapter: "Ch.1 二次函數",
      title: "二次函數頂點式與最值",
      formula: "y = a(x − h)² + k\n頂點 (h, k)，對稱軸 x = h",
      details: "a > 0 開口向上，在 x = h 有最小值 k；a < 0 開口向下，在 x = h 有最大值 k。|a| 越大開口越小。",
      trap: "平移口訣「左加右減、上加下減」：往右移 3 單位是把 x 換成 (x − 3)，不是 (x + 3)！"
    },

    // ===== 理化核心公式 =====
    {
      id: "F-S-01",
      subject: "science",
      grade: "8A",
      chapter: "Ch.1 密度與溶液",
      title: "密度與重量百分濃度",
      formula: "密度 D = M / V  (g/cm³ 或 kg/m³)\n重量百分濃度 P% = [溶質重 / (溶質重 + 溶劑重)] × 100%",
      details: "水在 4°C 密度最大 = 1 g/cm³ = 1000 kg/m³。同種純物質在同溫同壓下密度為定值，與大小無關。",
      trap: "濃度分母是「溶液總重（溶質＋溶劑）」，不是只有溶劑重！飽和溶液若還有未溶解沉澱，沉澱不算溶質。"
    },
    {
      id: "F-S-02",
      subject: "science",
      grade: "8A",
      chapter: "Ch.3 波動與聲音",
      title: "波速公式與聲速",
      formula: "波速 v = f · λ = λ / T  （f = 1 / T）\n空氣聲速 v ≈ 331 + 0.6t (m/s)",
      details: "波速只與「介質種類與狀態（溫度）」有關；頻率只由「波源」決定。回聲測距：距離 d = v · t / 2。",
      trap: "加快甩動繩子只會讓頻率 f 變大、波長 λ 變小，同一條繩子的波速 v 不變！"
    },
    {
      id: "F-S-03",
      subject: "science",
      grade: "8A",
      chapter: "Ch.4 光與透鏡成像",
      title: "凸透鏡成像黃金口訣表",
      formula: "物距 > 2f ⇒ 倒立縮小實像（像在 f~2f）\n物距 = 2f ⇒ 倒立等大實像（像在 2f）\n f < 物距 < 2f ⇒ 倒立放大實像（像 > 2f）\n物距 < f ⇒ 正立放大虛像（同側，放大鏡）",
      details: "凹透鏡無論物體放哪裡，永遠成「正立縮小虛像」（同側焦點內）。口訣：「實像皆倒立、虛像皆正立」。",
      trap: "用不透光黑紙遮住凸透鏡上半部時，像「依然完整」，只是亮度變暗（進光量減半）！"
    },
    {
      id: "F-S-04",
      subject: "science",
      grade: "8A",
      chapter: "Ch.5 溫度與熱",
      title: "熱量與比熱公式",
      formula: "H = m · s · ΔT  (cal)\n熱平衡（無散失）：H吸 = H放",
      details: "1 cal = 4.2 J；水的比熱 s = 1 cal/(g·°C)。攝氏與華氏換算：°F = (9/5)°C + 32。",
      trap: "同一穩定熱源加熱不同液體，相同時間吸收的熱量 H 相同，溫度上升越快代表「m·s（熱容量）」越小！"
    },
    {
      id: "F-S-05",
      subject: "science",
      grade: "8B",
      chapter: "Ch.1 化學計量",
      title: "莫耳數、個數與反應式係數比",
      formula: "莫耳數 n = 質量(g) / 分子量 = 粒子數 / (6 × 10²³)\n反應式係數比 = 分子數比 = 莫耳數比 (≠ 質量比)",
      details: "質量守恆定律：反應前總質量 = 反應後總質量（須在密閉容器避免氣體逸散）。",
      trap: "化學反應式係數比絕對「不是」質量比！要先把質量除以分子量換算成莫耳數，才能用係數比計算。"
    },
    {
      id: "F-S-06",
      subject: "science",
      grade: "8B",
      chapter: "Ch.3 電解質與酸鹼鹽",
      title: "解離電中性、pH 值與莫耳濃度",
      formula: "體積莫耳濃度 M = 溶質莫耳數(mol) / 溶液體積(L)\npH = −log[H⁺] ； 25°C 時 [H⁺][OH⁻] = 10⁻¹⁴",
      details: "酸性 pH < 7（石蕊變紅、酚酞無色）；鹼性 pH > 7（石蕊變藍、酚酞變紅）。酸鹼中和必放熱且生成鹽＋水。",
      trap: "電解質水溶液必呈「電中性」：是「正電荷總數 = 負電荷總數」，而不是正負離子「個數」相等（例如 CaCl₂ 中 Cl⁻ 個數是 Ca²⁺ 的 2 倍）！"
    },
    {
      id: "F-S-07",
      subject: "science",
      grade: "8B",
      chapter: "Ch.6 壓力與浮力",
      title: "固壓、液壓與阿基米德浮力",
      formula: "壓力 P = F / A\n靜止液壓 P = h · d\n浮力 B = W空氣 − W液中 = V排 · D液",
      details: "浮體（漂浮/懸浮）：浮力 B = 物體重量 W（與浸入體積成正比）；沉體：V排 = V物，B = V物 · D液 < W。",
      trap: "浮體從淡水開到海水（液體密度變大），因為仍是浮體，所受「浮力不變」（仍等於船重），只是吃水體積 V排 變小！"
    },
    {
      id: "F-S-08",
      subject: "science",
      grade: "9A",
      chapter: "Ch.1～2 運動與牛頓定律",
      title: "等加速度三大公式與牛頓第二定律",
      formula: "v = v₀ + a·t\nΔx = v₀·t + ½a·t²\nv² = v₀² + 2a·Δx\n合力 F = m · a  (N = kg·m/s²)",
      details: "v-t 圖斜率 = 加速度 a；v-t 圖與時間軸圍成的面積 = 位移 Δx（時間軸上方為正，下方為負）。",
      trap: "作用力與反作用力「大小相等、方向相反」，但作用在「不同物體」上，因此永遠「不能互相抵消」！"
    },
    {
      id: "F-S-09",
      subject: "science",
      grade: "9A",
      chapter: "Ch.3 功與能",
      title: "功、功率與力學能守恆",
      formula: "功 W = F · S · cosθ (J) ， 功率 P = W / t (W)\n動能 Ek = ½mv² ， 重力位能 U = mgh",
      details: "力與位移垂直時作功為 0（例如手提重物水平行走、圓周運動向心力）。光滑無摩擦時：Ek₁ + U₁ = Ek₂ + U₂。",
      trap: "使用任何簡單機械（槓桿、滑輪、斜面）都可以省力或省時，但永遠「不可能省功」（理想狀況下作功相等）！"
    },
    {
      id: "F-S-10",
      subject: "science",
      grade: "9A～9B",
      chapter: "電學與電功率",
      title: "歐姆定律、串並聯與電功率",
      formula: "V = I · R\nP = I · V = I² · R = V² / R  (W)\n電能 E = P · t  ； 1 度電 = 1 kWh = 3.6 × 10⁶ J",
      details: "串聯：I 相等，V總 = V₁ + V₂，R總 = R₁ + R₂，功率比 P ∝ R。\n並聯：V 相等，I總 = I₁ + I₂，1/R總 = 1/R₁ + 1/R₂，功率比 P ∝ 1/R。",
      trap: "比燈泡亮度時先看連接方式！「串聯」看 P = I²R（電阻大的較亮）；「並聯」看 P = V²/R（電阻小的較亮）！"
    }
  ]
};

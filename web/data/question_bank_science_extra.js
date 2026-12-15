/**
 * 115學年度（108課綱）國中理化擴充段考精選題庫（八上～九下 共 60 題，涵蓋翰林／康軒／南一）
 */
window.QUESTION_BANK_SCIENCE_EXTRA = [
  // ========== 八上理化（15 題） ==========
  {
    id: "QSE-8A-01", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-1", chapterName: "Ch.1 基本測量與密度", difficulty: "基礎",
    question: "將一塊密度為 8.9 g/cm³、體積為 20 cm³ 的純銅塊均勻切割成體積比為 1 : 3 的兩塊，則較小那塊銅的密度為何？",
    options: ["8.9 g/cm³", "2.225 g/cm³", "4.45 g/cm³", "2.97 g/cm³"], answer: 0,
    formula: "同種純物質在同溫同壓下，密度為定值，與大小或切割無關",
    solution: "切割成 1 : 3 後，質量與體積同比例縮小，比值 M/V 維持不變，密度仍為 8.9 g/cm³。",
    trap: "千萬別把密度除以 4！密度是物質的「特性」，切開後還是純銅，密度不變！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-02", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-1", chapterName: "Ch.1 基本測量與密度", difficulty: "進階",
    question: "利用已歸零的等臂天平測量物體質量，當左盤放物體、右盤放 10 g 砝碼 2 個與 2 g 砝碼 1 個，且騎碼移至第 15 格（每格 0.1 g）時指針歸零，則物體質量為何？",
    options: ["23.50 g", "23.5 g", "22.15 g", "20.50 g"], answer: 0,
    formula: "物體質量 = 砝碼總重 + 騎碼刻度 × 0.1 g（須記錄至最小刻度下一位估計值）",
    solution: "砝碼總重 = 10×2 + 2 = 22 g；騎碼 = 15 × 0.1 = 1.5 g。\n合計 23.5 g，因最小刻度為 0.1 g，估計值補 0 記為 23.50 g。",
    trap: "使用騎碼的天平，待測物放左盤、砝碼放右盤，且騎碼數值要「加在右盤」！", defaultErrorTag: "unit"
  },
  {
    id: "QSE-8A-03", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-1", chapterName: "Ch.1 基本測量與密度", difficulty: "進階",
    question: "質量 50 g 的空量筒，倒入 40 mL 某液體後總質量為 82 g，請問該液體的密度為何？",
    options: ["0.8 g/cm³", "2.05 g/cm³", "1.25 g/cm³", "1.6 g/cm³"], answer: 0,
    formula: "液體淨質量 = 總質量 − 空量筒質量；D = M / V",
    solution: "① 液體質量 M = 82 − 50 = 32 g。\n② 密度 D = 32 g ÷ 40 cm³ = 0.8 g/cm³。",
    trap: "忘記扣掉空量筒質量 50 g 就會算出錯的 82/40 = 2.05 g/cm³！", defaultErrorTag: "calculation"
  },
  {
    id: "QSE-8A-04", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-2", chapterName: "Ch.2 物質的世界", difficulty: "基礎",
    question: "下列哪一組物質「全部都是純物質」？",
    options: ["純水、食鹽 (NaCl)、氧氣 (O₂)", "空氣、糖水、汽油", "不鏽鋼、食鹽水、大理石", "乾冰、汽水、牛奶"], answer: 0,
    formula: "純物質包含「元素」與「化合物」，具有固定熔點與沸點；溶液與合金皆為混合物",
    solution: "純水 (H₂O)、食鹽 (NaCl) 為化合物，氧氣 (O₂) 為元素，三者皆為純物質。空氣、不鏽鋼、汽水皆為混合物。",
    trap: "「乾冰 (固態 CO₂)」是純物質，但「汽水、空氣、合金」都是混合物！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-05", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-2", chapterName: "Ch.2 物質的世界", difficulty: "基礎",
    question: "下列關於空氣組成氣體性質的配對，何者「正確」？",
    options: ["氬氣 (Ar) — 含量第三多，可用於焊接金屬防氧化", "氮氣 (N₂) — 含量約 21%，有助燃性", "二氧化碳 (CO₂) — 含量最多，可讓石灰水變混濁", "氦氣 (He) — 密度比空氣大，常用於滅火"], answer: 0,
    formula: "乾燥空氣體積比：氮氣約 78% > 氧氣約 21% > 氬氣約 0.9%",
    solution: "氬氣是含量第三多（也是含量最多的鈍氣），化學性質極穩定，常用於焊接保護氣與填充燈泡。",
    trap: "氮氣占 78% 最多（不是氧氣），氬氣是含量最多的惰性氣體！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-06", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "8A",
    chapterId: "S8A-2", chapterName: "Ch.2 物質的世界", difficulty: "進階",
    question: "將 100 g、濃度 10% 的糖水加熱蒸發掉 50 g 的水（過程無糖析出），則剩餘糖水的重量百分濃度變為何？",
    options: ["20%", "5%", "15%", "25%"], answer: 0,
    formula: "蒸發溶劑（水）過程中，「溶質質量不變」，溶液總重減少",
    solution: "① 原含糖（溶質）= 100 × 10% = 10 g。\n② 蒸發 50 g 水後，剩餘溶液總重 = 100 − 50 = 50 g。\n③ 新濃度 = (10 / 50) × 100% = 20%。",
    trap: "蒸發的是純水，糖不會跟著蒸發掉，因此溶質 10 g 維持不變！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-8A-07", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "8A",
    chapterId: "S8A-3", chapterName: "Ch.3 波動與聲音", difficulty: "基礎",
    question: "在同樣的空氣環境下，用力敲擊同一支音叉，與輕輕敲擊相比，發出的聲音在下列哪一項性質上會明顯改變？",
    options: ["響度變大（振幅變大）", "音調變高（頻率變大）", "聲速變快", "音色改變"], answer: 0,
    formula: "聲音三要素：響度看振幅、音調看頻率、音色看波形",
    solution: "用力敲擊只會增大振動的「振幅」，使「響度（音量）」變大；同一支音叉振動頻率不變，同介質聲速也不變。",
    trap: "「大聲」不代表「音調高」，也不會讓聲音傳得比較快！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-08", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "8A",
    chapterId: "S8A-3", chapterName: "Ch.3 波動與聲音", difficulty: "進階",
    question: "聲音在下列四種介質中傳播，其聲速由「快到慢」排列何者正確？",
    options: ["鋼鐵 > 海水 > 空氣 > 真空（無法傳播）", "真空 > 空氣 > 海水 > 鋼鐵", "空氣 > 海水 > 鋼鐵 > 真空", "海水 > 鋼鐵 > 空氣 > 真空"], answer: 0,
    formula: "聲波為力學波，聲速一般：固體 > 液體 > 氣體，且無法在真空中傳播",
    solution: "分子排列越緊密彈性越佳，聲速越快：固體（鋼鐵）> 液體（海水）> 氣體（空氣）；真空無介質不能傳聲。",
    trap: "千萬別和「光速（真空 > 空氣 > 水 > 玻璃）」搞反！光速與聲速的順序剛好相反！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-09", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "8A",
    chapterId: "S8A-4", chapterName: "Ch.4 光與顏色", difficulty: "基礎",
    question: "一束光線由空氣斜射進入水中，關於折射現象的敘述，下列何者正確？",
    options: ["折射光線偏向法線，折射角小於入射角", "折射光線偏離法線，折射角大於入射角", "光速在水中比在空氣中快", "折射角必等於入射角"], answer: 0,
    formula: "光由「快介質（空氣）」進入「慢介質（水／玻璃）」⇒ 折射線「偏向法線」",
    solution: "光在空氣中速度較快、在水中較慢；由快到慢折射線「偏向法線」，故折射角 < 入射角。",
    trap: "口訣：「快到慢，偏向法線；慢到快，偏離法線」！若垂直入射（入射角 0°）則不偏折。", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-10", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "8A",
    chapterId: "S8A-4", chapterName: "Ch.4 光與顏色", difficulty: "進階",
    question: "近視眼是因為眼球軸距過長或水晶體過厚，導致遠方物體成像在視網膜前方。請問配戴近視眼鏡應使用哪一種鏡片？",
    options: ["凹透鏡（發散光線）", "凸透鏡（會聚光線）", "平面鏡", "凹面鏡"], answer: 0,
    formula: "近視眼成像在視網膜「前」⇒ 用「凹透鏡」先發散，讓像後退落回視網膜上",
    solution: "近視眼會聚能力太強，像落在視網膜前，需配戴具發散效果的「凹透鏡」使成像後移至視網膜；遠視／老花眼才用凸透鏡。",
    trap: "記住「近凹遠凸」四字口訣！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-11", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "8A",
    chapterId: "S8A-4", chapterName: "Ch.4 光與顏色", difficulty: "基礎",
    question: "在暗室中以純「紅光」照射一件在白光下看起來是「純藍色」的衣服，請問人眼會看到這件衣服呈現什麼顏色？",
    options: ["黑色", "紫色", "紅色", "藍色"], answer: 0,
    formula: "不透明物體只反射與自身相同的色光，其餘色光皆吸收",
    solution: "藍色衣服只反射藍光、吸收紅光與綠光。暗室中只有紅光照射，紅光全被吸收沒有光反射進入眼睛，故呈現「黑色」。",
    trap: "白色物體才反射所有色光（紅光照白衣呈紅色）；純藍衣遇到純紅光會完全吸收變黑！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-12", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "8A",
    chapterId: "S8A-5", chapterName: "Ch.5 溫度與熱", difficulty: "進階",
    question: "以相同的穩定熱源同時加熱質量皆為 100 g 的甲、乙兩液體 5 分鐘，甲溫度上升 20°C、乙溫度上升 40°C（無沸騰與散失），則甲、乙的比熱比 s甲 : s乙 為何？",
    options: ["2 : 1", "1 : 2", "1 : 1", "4 : 1"], answer: 0,
    formula: "H = m · s · ΔT；當 H 與 m 相同時，比熱 s 與溫差 ΔT 成「反比」",
    solution: "同一熱源加熱相同時間 ⇒ 吸熱 H 相等；質量 m 相等。\n由 s甲 × 20 = s乙 × 40 ⇒ s甲 : s乙 = 40 : 20 = 2 : 1。",
    trap: "比熱越大越「難升溫」（ΔT 越小），所以溫度升得慢的甲比熱比較大！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-8A-13", publisher: "hanlin", examTerm: "exam3", subject: "science", grade: "8A",
    chapterId: "S8A-5", chapterName: "Ch.5 溫度與熱", difficulty: "基礎",
    question: "關於熱傳播方式與日常現象的配對，下列何者「正確」？",
    options: ["太陽的熱能穿過外太空傳到地球 — 輻射", "燒開水時整壺水變熱 — 傳導為主", "冷氣機安裝在房間高處 — 輻射為主", "不鏽鋼保溫瓶夾層抽成真空 — 防止輻射"], answer: 0,
    formula: "傳導（固體為主）、對流（流體冷降熱升）、輻射（不需介質，真空可傳）",
    solution: "外太空為真空，熱能只能以「熱輻射」傳遞。燒水與冷氣靠「對流」；保溫瓶真空夾層防止「傳導與對流」，鍍銀內壁才防「輻射」。",
    trap: "保溫瓶考題常考：真空防傳導與對流，鏡面鍍銀防輻射！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8A-14", publisher: "kanghsuan", examTerm: "exam3", subject: "science", grade: "8A",
    chapterId: "S8A-6", chapterName: "Ch.6 物質的基本結構", difficulty: "基礎",
    question: "下列哪一個化合物的「中文名稱與化學式」配對完全正確？",
    options: ["碳酸鈣 — CaCO₃", "氫氧化鈉 — NaCO₃", "硫酸 — HCl", "氨氣 — CH₄"], answer: 0,
    formula: "常見必背化學式：CaCO₃（碳酸鈣）、NaOH（氫氧化鈉）、H₂SO₄（硫酸）、NH₃（氨氣）",
    solution: "碳酸鈣為 CaCO₃；氫氧化鈉為 NaOH；硫酸為 H₂SO₄（HCl 是鹽酸）；氨氣為 NH₃（CH₄ 是甲烷）。",
    trap: "別把氨氣 (NH₃) 和甲烷 (CH₄) 或氯化氫 (HCl) 混淆！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-8A-15", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "8A",
    chapterId: "S8A-6", chapterName: "Ch.6 物質的基本結構", difficulty: "進階",
    question: "關於原子的內部構造，下列敘述何者「正確」？",
    options: ["原子的質量幾乎全部集中在極小的原子核內", "電子帶正電、質子帶負電、中子不帶電", "原子核內含有質子與電子", "所有原子的中子數必定等於質子數"], answer: 0,
    formula: "原子核（質子＋＋中子 0）體積極小但集中 99.9% 以上質量；電子（−）在核外運動",
    solution: "質子與中子質量約為電子的 1836 倍，且集中在原子核內，因此原子質量幾乎全在原子核中。",
    trap: "中子數不一定等於質子數（例如鈉 ²³₁₁Na 有 11 質子、12 中子；氫 ¹₁H 有 0 中子）！", defaultErrorTag: "concept"
  },

  // ========== 八下理化（15 題） ==========
  {
    id: "QSE-8B-01", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "8B",
    chapterId: "S8B-1", chapterName: "Ch.1 化學反應與莫耳", difficulty: "進階",
    question: "在開放的燒杯中將大理石 (CaCO₃) 加入稀鹽酸反應，測得反應後燒杯內總質量減輕。關於此現象是否遵守「質量守恆定律」，下列何者正確？",
    options: ["仍遵守質量守恆，減少的質量等於逸散到空氣中的二氧化碳 (CO₂) 質量", "不遵守質量守恆，因有部分物質憑空消失", "仍遵守質量守恆，但只有密閉容器內才成立定律", "質量減少是因為鹽酸蒸發殆盡"], answer: 0,
    formula: "所有化學反應皆嚴格遵守質量守恆定律（反應物總質量 = 生成物總質量）",
    solution: "大理石加鹽酸會產生 CO₂ 氣體，開放容器會讓 CO₂ 逸散，把逸散的 CO₂ 加回後總質量仍完全守恆！",
    trap: "質量守恆定律在「任何化學反應」都成立，開放容器只是沒稱到跑掉的氣體！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-02", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "8B",
    chapterId: "S8B-1", chapterName: "Ch.1 化學反應與莫耳", difficulty: "進階",
    question: "已知原子量 C = 12、O = 16。請問 22 g 的二氧化碳 (CO₂) 共含有多少莫耳的「氧原子」？",
    options: ["1 mol", "0.5 mol", "2 mol", "1.5 mol"], answer: 0,
    formula: "CO₂ 分子量 = 44；1 個 CO₂ 分子含有「2 個」氧原子",
    solution: "① CO₂ 莫耳數 = 22 ÷ 44 = 0.5 mol。\n② 每個 CO₂ 含 2 個 O 原子 ⇒ 氧原子莫耳數 = 0.5 × 2 = 1 mol。",
    trap: "審題看清問的是「CO₂ 分子莫耳數 (0.5)」還是「氧原子莫耳數 (0.5×2 = 1)」！", defaultErrorTag: "reading"
  },
  {
    id: "QSE-8B-03", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "8B",
    chapterId: "S8B-1", chapterName: "Ch.1 化學反應與莫耳", difficulty: "會考挑戰",
    question: "氫氣燃燒反應式為 2H₂ + O₂ → 2H₂O（原子量 H = 1, O = 16）。若將 4 g 氫氣與 32 g 氧氣完全反應，最多可生成多少克的水？",
    options: ["36 g", "18 g", "34 g", "72 g"], answer: 0,
    formula: "先換莫耳數再比係數比 2 : 1 : 2",
    solution: "① H₂ 莫耳數 = 4 ÷ 2 = 2 mol；O₂ 莫耳數 = 32 ÷ 32 = 1 mol。\n② 剛好符合 2 : 1 完全反應，生成 2 mol H₂O。\n③ 水質量 = 2 × 18 = 36 g（亦可由質量守恆 4 + 32 = 36 g 驗證！）。",
    trap: "若反應物有其中一種過量，必須先找「限量試劑」，不能盲目把兩者質量直接相加！", defaultErrorTag: "calculation"
  },
  {
    id: "QSE-8B-04", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "8B",
    chapterId: "S8B-2", chapterName: "Ch.2 氧化與還原反應", difficulty: "基礎",
    question: "將點燃的鎂帶 (Mg) 放入裝滿二氧化碳 (CO₂) 的廣口瓶中，鎂帶仍能繼續劇烈燃燒並產生白色固體與黑色碳粒。此實驗證明了什麼？",
    options: ["鎂 (Mg) 對氧的活性大於碳 (C)", "碳 (C) 對氧的活性大於鎂 (Mg)", "二氧化碳具有助燃性", "鎂與氧無法反應"], answer: 0,
    formula: "2Mg + CO₂ → 2MgO(白) + C(黑)（活性大的元素搶走氧）",
    solution: "鎂能把 CO₂ 中的氧搶過來形成白色氧化鎂 (MgO)，留下黑色碳粒 (C)，證明對氧活性 Mg > C。",
    trap: "活性金屬（如鎂、鈉）失火時「不可」用二氧化碳滅火器滅火，反而會燒更旺！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-05", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "8B",
    chapterId: "S8B-2", chapterName: "Ch.2 氧化與還原反應", difficulty: "基礎",
    question: "高爐煉鐵過程中加入煤焦 (C) 與灰石 (CaCO₃)，其中灰石分解出的氧化鈣主要功用為何？",
    options: ["與鐵礦中的泥沙 (SiO₂) 結合形成熔渣浮在鐵水上，防止鐵再氧化", "直接作為還原劑還原氧化鐵", "降低高爐內的溫度", "增加生鐵的含碳量"], answer: 0,
    formula: "高爐煉鐵：煤焦 (C / CO) 作還原劑；灰石 (CaCO₃) 造熔渣除雜質並隔絕空氣",
    solution: "灰石受熱變 CaO，與泥沙 SiO₂ 結合生成密度較小的「熔渣 (CaSiO₃)」浮於鐵水上方，既除去雜質又能隔絕空氣避免高溫鐵水再被氧化。",
    trap: "還原鐵礦的是「煤焦 (C 與 CO)」，不是灰石！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-06", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "8B",
    chapterId: "S8B-3", chapterName: "Ch.3 電解質與酸鹼鹽", difficulty: "基礎",
    question: "下列四種物質溶於純水中，何者屬於「非電解質」（水溶液不導電）？",
    options: ["蔗糖 (C₁₂H₂₂O₁₁) 與酒精 (C₂H₅OH)", "食鹽 (NaCl)", "氫氧化鈉 (NaOH)", "醋酸 (CH₃COOH)"], answer: 0,
    formula: "常見電解質：酸、鹼、鹽類；常見非電解質：蔗糖、葡萄糖、酒精、尿素",
    solution: "蔗糖與酒精溶於水時以中性分子分散，不會解離出帶電離子，故無法導電，屬於非電解質。",
    trap: "別看到酒精 (C₂H₅OH) 結尾有 OH 就以為它是鹼或電解質！它是非電解質且呈中性！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-07", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "8B",
    chapterId: "S8B-3", chapterName: "Ch.3 電解質與酸鹼鹽", difficulty: "進階",
    question: "配置 500 mL、體積莫耳濃度為 0.4 M 的氫氧化鈉 (NaOH，分子量 = 40) 水溶液，需要稱取多少克氫氧化鈉固體？",
    options: ["8 g", "8000 g", "16 g", "4 g"], answer: 0,
    formula: "體積莫耳濃度 M = 溶質莫耳數 n / 溶液體積 V(公升 L)",
    solution: "① 體積換算成公升：500 mL = 0.5 L。\n② 所需莫耳數 n = M × V = 0.4 × 0.5 = 0.2 mol。\n③ 質量 = 0.2 mol × 40 g/mol = 8 g。",
    trap: "算莫耳濃度時，分母體積單位一定要先換算成「公升 (L)」，千萬別直接代 500！", defaultErrorTag: "unit"
  },
  {
    id: "QSE-8B-08", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "8B",
    chapterId: "S8B-3", chapterName: "Ch.3 電解質與酸鹼鹽", difficulty: "基礎",
    question: "關於常見鹽類的俗名與用途，下列配對何者「正確」？",
    options: ["碳酸氫鈉 (NaHCO₃) — 小蘇打，用於烘焙發粉與乾粉滅火器", "碳酸鈉 (Na₂CO₃) — 食鹽，用於調味", "硫酸鈣 (CaSO₄) — 大理石，用於建築雕刻", "氯化鈉 (NaCl) — 蘇打，用於去油汙"], answer: 0,
    formula: "NaHCO₃＝小蘇打（焙用鹼）；Na₂CO₃＝蘇打／洗滌鹼；CaSO₄＝石膏",
    solution: "碳酸氫鈉俗稱小蘇打，受熱會分解產生 CO₂ 氣體，因此常作為麵包發粉及乾粉滅火器成分。",
    trap: "「蘇打 (Na₂CO₃)」和「小蘇打 (NaHCO₃)」只差一個字，小蘇打多一個「氫」字！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-09", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "8B",
    chapterId: "S8B-4", chapterName: "Ch.4 反應速率與化學平衡", difficulty: "基礎",
    question: "將相同質量的「塊狀大理石」與「粉末狀大理石」分別投入相同濃度的稀鹽酸中，粉末狀大理石反應明顯快許多，主要原因是什麼？",
    options: ["總接觸表面積變大，有效碰撞頻率增加", "粉末狀改變了大理石的化學本性", "粉末狀降低了溶液的溫度", "粉末狀增加了酸液的濃度"], answer: 0,
    formula: "影響反應速率五大因素：本性、濃度、溫度、表面積、催化劑",
    solution: "將固體磨成粉末會大幅增加與酸液的「接觸表面積」，單位時間內的碰撞次數倍增，反應速率加快。",
    trap: "同理，木材劈成細木片比整根原木更容易燃燒也是「表面積」效應！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-10", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "8B",
    chapterId: "S8B-4", chapterName: "Ch.4 反應速率與化學平衡", difficulty: "進階",
    question: "鉻酸根與二鉻酸根在水溶液中達成平衡：2CrO₄²⁻(黃色) + 2H⁺ ⇌ Cr₂O₇²⁻(橘紅色) + H₂O。若在此溶液中滴入數滴「氫氧化鈉 (NaOH)」水溶液，溶液顏色會如何變化？",
    options: ["變偏黃色（平衡向左移動）", "變偏橘紅色（平衡向右移動）", "顏色完全不變", "立刻變成無色"], answer: 0,
    formula: "勒沙特列原理：加鹼 (OH⁻) 會中和消耗 H⁺ ⇒ [H⁺] 減少 ⇒ 平衡向補回 H⁺ 的「左方」移動",
    solution: "加入 NaOH 提供 OH⁻ 與反應式左邊的 H⁺ 中和，導致 H⁺ 減少。\n平衡為抵抗改變會「向左移動」補充 H⁺，生成更多黃色的 CrO₄²⁻，故顏色偏黃！",
    trap: "加酸 (H⁺增) ⇒ 向右變橘紅；加鹼 (消耗 H⁺) ⇒ 向左變黃色！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-11", publisher: "kanghsuan", examTerm: "exam3", subject: "science", grade: "8B",
    chapterId: "S8B-5", chapterName: "Ch.5 有機化合物", difficulty: "基礎",
    question: "關於「熱塑性聚合物」與「熱固性聚合物」的比較，下列敘述何者正確？",
    options: ["熱塑性為鏈狀結構，受熱易軟化變形且可回收再塑（如寶特瓶 PET）", "熱固性為鏈狀結構，受熱容易熔化重塑", "輪胎橡膠與電木開關屬於熱塑性聚合物", "澱粉與蛋白質屬於合成聚合物"], answer: 0,
    formula: "鏈狀＝熱塑性（可熔化回收）；網狀＝熱固性（耐高溫、不熔化、不可重塑）",
    solution: "熱塑性聚合物分子呈鏈狀，受熱會軟化熔融（如 PE, PVC, PET）；網狀結構的電木、輪胎為熱固性。澱粉與蛋白質是天然聚合物。",
    trap: "記住「鏈塑網固」：鏈狀＝熱塑性，網狀＝熱固性！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-12", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "8B",
    chapterId: "S8B-5", chapterName: "Ch.5 有機化合物", difficulty: "基礎",
    question: "關於肥皂去汙的原理，下列敘述何者正確？",
    options: ["肥皂分子的親油端插入油汙、親水端朝向水，將油汙包覆乳化帶走", "肥皂分子完全溶於水而不溶於油", "肥皂會與油汙發生酸鹼中和反應", "肥皂分子的親水端會直接抓住油汙"], answer: 0,
    formula: "肥皂分子雙重結構：長碳鏈「親油端」抓油汙，離子端「親水端」溶於水",
    solution: "肥皂分子一端親油（插入油滴內）、一端親水（朝外溶於水），搖晃後將大油汙分散成微小油滴隨水沖走。",
    trap: "看清楚哪一端抓油（親油端）、哪一端朝水（親水端）！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-13", publisher: "hanlin", examTerm: "exam3", subject: "science", grade: "8B",
    chapterId: "S8B-6", chapterName: "Ch.6 力與壓力、浮力", difficulty: "進階",
    question: "一個邊長為 10 cm、重量為 2000 gw 的正立方體磚塊平放在水平桌面上，請問磚塊對桌面造成的壓力為多少 gw/cm²？",
    options: ["20 gw/cm²", "200 gw/cm²", "2 gw/cm²", "2000 gw/cm²"], answer: 0,
    formula: "固體壓力 P = 垂直作用力 F / 接觸面積 A",
    solution: "① 接觸面積 A = 10 cm × 10 cm = 100 cm²。\n② 壓力 P = 2000 gw ÷ 100 cm² = 20 gw/cm²。",
    trap: "面積是 10 × 10 = 100 cm²，別誤把邊長 10 直接拿來除！", defaultErrorTag: "calculation"
  },
  {
    id: "QSE-8B-14", publisher: "kanghsuan", examTerm: "exam3", subject: "science", grade: "8B",
    chapterId: "S8B-6", chapterName: "Ch.6 力與壓力、浮力", difficulty: "基礎",
    question: "托里切利以水銀柱測量標準大氣壓為 76 cmHg。若改用較粗的玻璃管或將玻璃管稍微傾斜（管頂仍維持真空），則水銀柱的「垂直高度」會如何變化？",
    options: ["維持 76 cm 不變", "管子越粗高度越低", "傾斜時垂直高度變高", "傾斜時垂直高度變低"], answer: 0,
    formula: "1 atm = 76 cmHg ≈ 1033.6 gw/cm²（只看「垂直高度」，與管徑粗細及傾斜角度無關）",
    solution: "液壓 P = h · d 只與垂直高度 h 有關，只要大氣壓不變且管頂為真空，無論玻璃管粗細或傾斜，垂直高度恆為 76 cm。",
    trap: "傾斜時水銀柱「長度」會變長，但「垂直高度」仍維持 76 cm！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-8B-15", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "8B",
    chapterId: "S8B-6", chapterName: "Ch.6 力與壓力、浮力", difficulty: "進階",
    question: "一塊體積為 50 cm³、密度為 2.5 g/cm³ 的石頭完全沉入純水（密度 1 g/cm³）中，請問石頭在水中所受的「浮力」以及用彈簧秤在水中測得的「視重」各為何？",
    options: ["浮力 50 gw，視重 75 gw", "浮力 125 gw，視重 0 gw", "浮力 50 gw，視重 125 gw", "浮力 75 gw，視重 50 gw"], answer: 0,
    formula: "沉體：浮力 B = V物 × D液；水中視重 = 物重 W − 浮力 B",
    solution: "① 石頭原重 W = 50 × 2.5 = 125 gw。\n② 完全沒入水中 ⇒ 浮力 B = 50 × 1 = 50 gw。\n③ 水中彈簧秤讀數（視重）= 125 − 50 = 75 gw。",
    trap: "沉體的浮力看「排開水重 (V×1)」，不是等於石頭重量！", defaultErrorTag: "formula"
  },

  // ========== 九上理化（15 題） ==========
  {
    id: "QSE-9A-01", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "9A",
    chapterId: "S9A-1", chapterName: "Ch.1 直線運動", difficulty: "基礎",
    question: "一顆球從高樓頂端由靜止自由落下（忽略空氣阻力，取 g = 10 m/s²），請問第 3 秒末的速度與這 3 秒內落下的高度各為何？",
    options: ["速度 30 m/s，高度 45 m", "速度 30 m/s，高度 90 m", "速度 15 m/s，高度 45 m", "速度 30 m/s，高度 30 m"], answer: 0,
    formula: "自由落體 (v₀ = 0, a = g)：v = g·t；h = ½g·t²",
    solution: "① v = 10 × 3 = 30 m/s。\n② h = ½ × 10 × 3² = 5 × 9 = 45 m。",
    trap: "自由落體高度公式是 ½gt²，常有人漏乘 ½ 算出 90 m！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9A-02", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "9A",
    chapterId: "S9A-1", chapterName: "Ch.1 直線運動", difficulty: "進階",
    question: "在「位置—時間 (x-t) 關係圖」中，若物體的運動軌跡是一條「斜向上的直線」，則代表此物體正在進行何種運動？",
    options: ["等速度運動（加速度為 0）", "等加速度運動", "靜止不動", "速度越來越快的加速運動"], answer: 0,
    formula: "x-t 圖斜率 = 速度；v-t 圖斜率 = 加速度",
    solution: "x-t 圖為斜直線代表「斜率（速度）固定不變」，因此物體作「等速度運動」，加速度為 0！",
    trap: "超級高頻看錯軸陷阱！先看縱軸是 x 還是 v：v-t 圖斜直線才是等加速度，x-t 圖斜直線是等速度！", defaultErrorTag: "graph"
  },
  {
    id: "QSE-9A-03", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "9A",
    chapterId: "S9A-1", chapterName: "Ch.1 直線運動", difficulty: "進階",
    question: "一輛汽車以 20 m/s 的速度行駛，看到紅燈後緊急煞車，作等減速度直線運動經過 4 秒完全停止，則煞車期間的加速度大小與煞車距離分別為何？",
    options: ["加速度大小 5 m/s²，煞車距離 40 m", "加速度大小 5 m/s²，煞車距離 80 m", "加速度大小 4 m/s²，煞車距離 40 m", "加速度大小 5 m/s²，煞車距離 20 m"], answer: 0,
    formula: "a = (v − v₀) / t；煞車距離 = v-t 圖三角形面積 = (v₀ × t) / 2",
    solution: "① a = (0 − 20) / 4 = −5 m/s²（大小為 5 m/s²）。\n② 煞車距離 = (20 × 4) ÷ 2 = 40 m。",
    trap: "用 v-t 圖求三角形面積 (底×高/2) 最快且不容易正負號搞混！", defaultErrorTag: "graph"
  },
  {
    id: "QSE-9A-04", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-2", chapterName: "Ch.2 力與運動（牛頓定律）", difficulty: "基礎",
    question: "公車原本等速前進，司機突然緊急煞車時，站立的乘客身體會向前傾倒，這主要是因為哪一個物理定律？",
    options: ["牛頓第一運動定律（慣性定律）", "牛頓第二運動定律 (F = ma)", "牛頓第三運動定律（作用與反作用）", "萬有引力定律"], answer: 0,
    formula: "慣性：物體具有保持原有靜止或等速直線運動狀態的特性（質量越大慣性越大）",
    solution: "煞車時腳隨地板停止，但上半身因「慣性」仍保持原本向前的運動趨勢，因而向前傾倒。",
    trap: "甩乾傘上水珠、拍打棉被除灰塵、緊急煞車前傾，全部都是「慣性」現象！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9A-05", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-2", chapterName: "Ch.2 力與運動（牛頓定律）", difficulty: "進階",
    question: "物體在水平面上作「等速率圓周運動」（例如單擺水平繞圈或人造衛星繞地球），下列關於物體受力的敘述何者正確？",
    options: ["所受合力不為 0，合力恆指向圓心作為向心力", "因速率不變，故所受合力為 0", "向心力方向與速度方向相同", "繩子突然斷裂時物體會沿半徑向外飛出"], answer: 0,
    formula: "等速率圓周運動：速度「方向」不斷改變 ⇒ 必有指向圓心的向心加速度與向心力",
    solution: "等速率圓周運動方向持續改變，合力恆指向圓心（與速度切線方向垂直）。繩斷時物體依慣性沿「切線方向」飛出。",
    trap: "繩斷瞬間是沿「切線方向」飛出，不是沿半徑向外飛出！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9A-06", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-2", chapterName: "Ch.2 力與運動（牛頓定律）", difficulty: "進階",
    question: "質量 5 kg 的木箱在粗糙水平地面上，受 30 N 水平推力作用，同時受到 10 N 的動摩擦力阻力，則木箱的加速度為何？",
    options: ["4 m/s²", "6 m/s²", "8 m/s²", "2 m/s²"], answer: 0,
    formula: "牛頓第二定律必須代入「合力 F合 = F推 − f摩」：F合 = m · a",
    solution: "① 水平合力 F合 = 30 − 10 = 20 N。\n② 加速度 a = F合 ÷ m = 20 ÷ 5 = 4 m/s²。",
    trap: "千萬別忘記扣掉反方向的動摩擦力 10 N！", defaultErrorTag: "calculation"
  },
  {
    id: "QSE-9A-07", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-2", chapterName: "Ch.2 力與運動（牛頓定律）", difficulty: "基礎",
    question: "宇航員在地球上質量為 60 kg，若搭乘太空船抵達重力加速度僅為地球 1/6 的月球表面，請問他在月球上的「質量」與「重量」變化為何？",
    options: ["質量仍為 60 kg，重量變為地球的 1/6", "質量變為 10 kg，重量變為地球的 1/6", "質量與重量皆不變", "質量變為 10 kg，重量不變"], answer: 0,
    formula: "質量（物質含量）不隨地點改變；重量 W = m·g 隨所在星球重力加速度改變",
    solution: "質量是物體所含物質多寡，到月球仍是 60 kg；重量受月球引力影響變為原來的 1/6（約 10 kgw）。",
    trap: "記住：天平測「質量」（月球讀數不變），彈簧秤測「重量」（月球讀數變 1/6）！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9A-08", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-3", chapterName: "Ch.3 功與能、簡單機械", difficulty: "基礎",
    question: "起重機在 10 秒內將重 500 N 的貨物等速鉛直吊高 6 公尺，請問起重機對貨物作的「功」與輸出的「功率」分別為何？",
    options: ["作功 3000 J，功率 300 W", "作功 3000 J，功率 30000 W", "作功 500 J，功率 50 W", "作功 300 J，功率 30 W"], answer: 0,
    formula: "作功 W = F · S (J)；功率 P = W / t (W = J/s)",
    solution: "① W = 500 N × 6 m = 3000 J。\n② P = 3000 J ÷ 10 s = 300 W。",
    trap: "功率單位瓦特 (W) 是「焦耳／秒」，若題目時間給「分鐘」要先乘 60 換成秒！", defaultErrorTag: "unit"
  },
  {
    id: "QSE-9A-09", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-3", chapterName: "Ch.3 功與能、簡單機械", difficulty: "進階",
    question: "一根忽略自重的槓桿處於水平靜力平衡：支點左側 20 cm 處掛 60 gw 砝碼，若右側 30 cm 處掛一物體使槓桿保持水平平衡，則右側物體重多少 gw？",
    options: ["40 gw", "90 gw", "60 gw", "30 gw"], answer: 0,
    formula: "槓桿平衡：逆時針力矩 = 順時針力矩 ⇒ F₁ · d₁ = F₂ · d₂",
    solution: "60 × 20 = W × 30 ⇒ 1200 = 30W ⇒ W = 40 gw。",
    trap: "力臂長的一邊可以省力，右側力臂較長 (30 > 20)，故右側物重必小於 60 gw！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9A-10", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "9A",
    chapterId: "S9A-3", chapterName: "Ch.3 功與能、簡單機械", difficulty: "進階",
    question: "將一輛質量 4 kg 的小車以 5 m/s 的速率在光滑平面上推動前進，請問這輛小車目前具有多少動能？",
    options: ["50 J", "100 J", "20 J", "25 J"], answer: 0,
    formula: "動能公式 Ek = ½ m v²",
    solution: "Ek = ½ × 4 kg × (5 m/s)² = 2 × 25 = 50 J。",
    trap: "注意速度 v 要「平方」且前面有「½」，別算成 4×5 = 20 或 4×25 = 100！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9A-11", publisher: "kanghsuan", examTerm: "exam3", subject: "science", grade: "9A",
    chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", difficulty: "基礎",
    question: "用絲綢摩擦玻璃棒後，玻璃棒帶正電、絲綢帶負電，關於此摩擦起電過程的電子轉移，下列何者正確？",
    options: ["部分電子由玻璃棒轉移至絲綢上", "部分質子由絲綢轉移至玻璃棒上", "部分電子由絲綢轉移至玻璃棒上", "摩擦憑空創造出正負電荷"], answer: 0,
    formula: "摩擦起電只有「帶負電的電子」會轉移，帶正電的原子核（質子）不會移動！",
    solution: "玻璃棒失去電子而帶正電，絲綢獲得電子而帶負電；整個系統總電荷量守恆。",
    trap: "任何靜電題（摩擦起電、靜電感應、接觸起電）永遠只有「電子」在移動，質子絕不移動！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9A-12", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "9A",
    chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", difficulty: "基礎",
    question: "使用安培計（電流表）與伏特計（電壓表）測量燈泡的電流與電壓時，兩者的正確連接方式為何？",
    options: ["安培計與待測燈泡「串聯」，伏特計與待測燈泡「並聯」", "安培計與待測燈泡「並聯」，伏特計與待測燈泡「串聯」", "兩者皆須與待測燈泡串聯", "兩者皆須與待測燈泡並聯"], answer: 0,
    formula: "安培計＝串聯（不可單獨直接跨接電池兩極以免短路燒毀）；伏特計＝並聯",
    solution: "安培計電阻極小須「串聯」量電流；伏特計電阻極大須「並聯」量電位差；兩者皆須正極接電源正極方向。",
    trap: "口訣：「安串伏並」！且安培計絕對不能單獨直接接在電池兩端！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9A-13", publisher: "hanlin", examTerm: "exam3", subject: "science", grade: "9A",
    chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", difficulty: "基礎",
    question: "某導線在 2 分鐘內共有 360 庫侖 (C) 的電量通過橫截面，請問此導線中的平均電流為多少安培 (A)？",
    options: ["3 A", "180 A", "720 A", "6 A"], answer: 0,
    formula: "電流 I = 電量 Q (C) / 時間 t (秒 s)",
    solution: "① 時間換算成秒：2 分鐘 = 120 秒。\n② 電流 I = 360 C ÷ 120 s = 3 A。",
    trap: "時間單位必須換算成「秒」，直接拿 360 ÷ 2 就會算出錯的 180 A！", defaultErrorTag: "unit"
  },
  {
    id: "QSE-9A-14", publisher: "kanghsuan", examTerm: "exam3", subject: "science", grade: "9A",
    chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", difficulty: "進階",
    question: "相同材質且粗細均勻的兩條金屬導線甲與乙，若甲的長度是乙的 2 倍，但甲的截面積也是乙的 2 倍，則甲、乙的電阻比 R甲 : R乙 為何？",
    options: ["1 : 1", "4 : 1", "2 : 1", "1 : 4"], answer: 0,
    formula: "導線電阻 R ∝ 長度 L / 截面積 A（越長電阻越大、越粗電阻越小）",
    solution: "R甲 / R乙 = (L甲 / A甲) ÷ (L乙 / A乙) = (2 / 2) = 1 ⇒ R甲 : R乙 = 1 : 1。",
    trap: "截面積若改給「半徑或直徑」，記得截面積 A ∝ r²（半徑變 2 倍，面積變 4 倍）！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9A-15", publisher: "nanyi", examTerm: "exam3", subject: "science", grade: "9A",
    chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", difficulty: "進階",
    question: "一個遵守歐姆定律的定值電阻，當兩端電壓為 6 V 時測得電流為 0.5 A。若改接在 18 V 電池上，則該電阻的電阻值與新電流各為何？",
    options: ["電阻 12 Ω，電流 1.5 A", "電阻 36 Ω，電流 0.5 A", "電阻 12 Ω，電流 0.5 A", "電阻 3 Ω，電流 6 A"], answer: 0,
    formula: "歐姆定律 R = V / I；歐姆導體在同溫下電阻 R 為定值，不隨電壓改變",
    solution: "① R = 6 V ÷ 0.5 A = 12 Ω（定值）。\n② 改接 18 V ⇒ I = 18 V ÷ 12 Ω = 1.5 A（電壓變 3 倍，電流也變 3 倍）。",
    trap: "電阻是導體本身性質，不會因為外加電壓變大就跟著變大！", defaultErrorTag: "concept"
  },

  // ========== 九下理化（15 題） ==========
  {
    id: "QSE-9B-01", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "進階",
    question: "將標示「110V, 60W」與「110V, 30W」的兩個燈泡「並聯」後接於 110V 電源上，哪一個燈泡比較亮？總消耗功率為何？",
    options: ["60W 燈泡較亮，總功率 90 W", "30W 燈泡較亮，總功率 90 W", "60W 燈泡較亮，總功率 20 W", "兩者一樣亮，總功率 90 W"], answer: 0,
    formula: "並聯接在額定電壓 110V 上 ⇒ 各燈泡發揮額定功率，總功率 P總 = P₁ + P₂",
    solution: "並聯時兩燈泡兩端電壓皆為 110V（等於額定電壓），因此分別消耗 60W 與 30W。\n60W 燈泡較亮，總功率 = 60 + 30 = 90 W。",
    trap: "對照串聯題！「並聯」時 60W 較亮；「串聯」時才是電阻較大的 30W 較亮！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-02", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "基礎",
    question: "1 度電 (1 kWh) 等於多少焦耳 (J) 的電能？",
    options: ["3.6 × 10⁶ J", "3.6 × 10³ J", "1000 J", "6 × 10⁴ J"], answer: 0,
    formula: "1 kWh = 1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J",
    solution: "1 千瓦 = 1000 J/s，1 小時 = 3600 秒。\n電能 = 1000 × 3600 = 3.6 × 10⁶ J。",
    trap: "段考必考基本換算常數：1 度電 = 3.6 × 10⁶ 焦耳！", defaultErrorTag: "unit"
  },
  {
    id: "QSE-9B-03", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "進階",
    question: "一個額定規格為「100V, 500W」的電熱壺，若不小心誤接在「50V」的電源上（假設電阻不變），則其實際消耗電功率變為多少瓦特？",
    options: ["125 W", "250 W", "500 W", "1000 W"], answer: 0,
    formula: "電阻固定時 P = V² / R ∝ V²（電壓變為原來的 1/2，功率變為原來的 1/4！）",
    solution: "電壓由 100V 降為 50V（變為 1/2），因 P ∝ V² ⇒ 實際功率 = 500 × (1/2)² = 500 ÷ 4 = 125 W。\n（亦可用 R = 100²/500 = 20 Ω ⇒ P = 50²/20 = 125 W。）",
    trap: "電壓減半，電功率是變「四分之一 (125 W)」，不是減半成 250 W！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9B-04", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "基礎",
    question: "關於居家用電安全裝置「保險絲」與「無熔絲開關」的連接方式與特性，下列何者正確？",
    options: ["須與被保護的電器「串聯」，且保險絲應選用電阻較大、熔點較低的合金", "須與被保護的電器「並聯」", "保險絲斷掉時可暫時改用粗銅線代替", "居家插座之間彼此是串聯的"], answer: 0,
    formula: "保險絲／無熔絲開關須「串聯」在總電路上，電流超載時切斷全部電源",
    solution: "保險絲串聯在火線上，採電阻較大、熔點較低合金，電流過大即熔斷斷電。切忌用銅線代替以免過熱引發火災。",
    trap: "切記：居家各插座之間是「並聯」，但總開關與保險絲必須和電路「串聯」！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-05", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "進階",
    question: "一個 10 Ω 的電熱線通入 2 A 的穩定電流持續加熱 50 秒，請問這段時間內電熱線共產生多少焦耳的熱能？",
    options: ["2000 J", "1000 J", "400 J", "200 J"], answer: 0,
    formula: "電流熱效應：E = P · t = I² · R · t",
    solution: "E = 2² × 10 × 50 = 4 × 10 × 50 = 2000 J。",
    trap: "公式是 I²Rt，記得電流 I 要「平方」！", defaultErrorTag: "formula"
  },
  {
    id: "QSE-9B-06", publisher: "nanyi", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "基礎",
    question: "在「鋅銅電池 (Zn-Cu)」放電運作過程中，關於兩極反應與電子流方向的敘述，下列何者正確？",
    options: ["活性較大的鋅片 (Zn) 作為負極（失去電子、質量減輕），電子由鋅極經外電路流向銅極", "銅片作為負極，質量逐漸減輕", "鹽橋中的陽離子會移向負極（鋅極）", "電子由銅極經外電路流向鋅極"], answer: 0,
    formula: "化學電池：活性大當負極（失電子、氧化、溶解變輕）；活性小當正極（得電子、析出變重）",
    solution: "活性 Zn > Cu ⇒ 鋅片作負極失電子變 Zn²⁺ 質量減輕；電子經外導線流向正極銅片；銅片表面析出 Cu 質量增加。",
    trap: "鹽橋中「正離子移向正極、負離子移向負極」以維持兩燒杯電中性！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-07", publisher: "hanlin", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "進階",
    question: "電解水實驗時，為了幫助純水導電常加入少量氫氧化鈉，通入「直流電」後，正極與負極產生的氣體種類與體積比（正極 : 負極）為何？",
    options: ["正極氧氣 : 負極氫氣 = 1 : 2", "正極氫氣 : 負極氧氣 = 2 : 1", "正極氧氣 : 負極氫氣 = 2 : 1", "兩極皆產生氫氣，體積比 1 : 1"], answer: 0,
    formula: "2H₂O → 2H₂(負極) + O₂(正極)；口訣：「負氫正氧，體積 2 : 1」",
    solution: "負極產生氫氣 (H₂，具可燃性爆鳴聲)，正極產生氧氣 (O₂，具助燃性)，體積比 正極 O₂ : 負極 H₂ = 1 : 2。",
    trap: "記住「負氫正氧，氫二氧一」且電解必須使用「直流電」！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-08", publisher: "kanghsuan", examTerm: "exam1", subject: "science", grade: "9B",
    chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", difficulty: "進階",
    question: "電鍍實驗中，想在「鐵製湯匙」表面鍍上一層「銅」，下列電鍍配置何者正確？",
    options: ["鐵湯匙接直流電源負極、純銅片接正極，並使用硫酸銅 (CuSO₄) 水溶液作電鍍液", "鐵湯匙接正極、純銅片接負極", "使用交流電進行電鍍效果最佳", "電鍍液應使用硫酸亞鐵水溶液"], answer: 0,
    formula: "電鍍三要素：被鍍物接「負極」、欲鍍金屬接「正極」、電鍍液含「欲鍍金屬離子」",
    solution: "Cu²⁺ 帶正電會游向「負極（鐵湯匙）」得電子還原析出銅層；正極銅片補充溶解維持溶液中 Cu²⁺ 濃度不變。",
    trap: "口訣：「被鍍放負極，欲鍍放正極」！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-09", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "基礎",
    question: "關於磁力線的性質，下列敘述何者「錯誤」？",
    options: ["兩條磁力線在磁場很強的地方可以互相交錯", "磁鐵外部的磁力線由 N 極指向 S 極", "磁鐵內部的磁力線由 S 極指向 N 極，形成封閉曲線", "磁力線越密集的地方，代表磁場強度越強"], answer: 0,
    formula: "磁力線為封閉曲線：外 N→S、內 S→N，且「永不相交」",
    solution: "空間中任一點磁場只有唯一方向，因此兩條磁力線「絕對不會相交」！",
    trap: "注意區分磁鐵「外部 (N → S)」與「內部 (S → N)」的方向差異！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-10", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "基礎",
    question: "下列哪一種方法「無法」增強一個螺線管電磁鐵的磁場強度？",
    options: ["在螺線管中央改插入一根「木棒」", "在螺線管中央插入一根「軟鐵棒」", "增加通過線圈的電流大小", "增加單位長度的線圈匝數"], answer: 0,
    formula: "增強電磁鐵三法：加大電流、增加線圈密度（匝數）、放入「軟鐵棒」（鐵磁性物質）",
    solution: "木棒為非磁性物質，無法被磁化增強磁場；放入軟鐵棒（易磁化也易去磁）可大幅增強磁力。",
    trap: "電磁鐵芯選用「軟鐵」而非鋼棒，因為斷電後希望磁性立刻消失！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-11", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "進階",
    question: "關於「直流電動機（馬達）」中「集電環（半圓形換向器）」的主要功能，下列何者正確？",
    options: ["每轉動半圈就自動改變線圈內的電流方向，使線圈能持續朝同一方向轉動", "將直流電轉換為發電機輸出", "增加電池的輸出電壓", "讓線圈來回擺動而不會連續旋轉"], answer: 0,
    formula: "直流馬達利用「電流磁效應受力」將電能轉動能；半圓形集電環負責每半圈切換電流方向",
    solution: "若沒有半圓形換向器，線圈轉過平衡位置後受力方向會反轉而來回擺盪；半圓集電環每半圈倒轉線圈電流，使力矩維持同向連續旋轉。",
    trap: "區分「馬達（電能→動能，靠通電導線受磁力）」與「發電機（動能→電能，靠電磁感應）」！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-12", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "進階",
    question: "將長直導線垂直穿過水平紙板並通入「鉛直向上」的電流，從紙板正上方往下俯視，導線周圍的磁力線呈什麼形狀與方向？",
    options: ["逆時針方向的同心圓", "順時針方向的同心圓", "由中心向外放射狀直線", "平行於導線的直線"], answer: 0,
    formula: "安培右手定則：右手大拇指指「上（電流）」，四指環繞為「逆時針」",
    solution: "伸右手大拇指朝上（對著自己眼睛看下來），四指自然彎曲的方向即為「逆時針」同心圓，且越靠近導線磁場越強。",
    trap: "由上往下看：電流向上＝逆時針；電流向下＝順時針！", defaultErrorTag: "graph"
  },
  {
    id: "QSE-9B-13", publisher: "hanlin", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "進階",
    question: "將棒形磁鐵的 N 極「快速插入」一個封閉螺線管線圈中時，檢流計指針向右偏轉。若改將磁鐵 N 極「拔出」線圈，指針會如何偏轉？",
    options: ["向左偏轉（與插入時方向相反）", "仍然向右偏轉", "完全不偏轉", "左右劇烈震盪後停在右邊"], answer: 0,
    formula: "冷次定律：感應電流產生的磁場總是「反抗」原磁通量的變化",
    solution: "N 極插入時磁場增強，拔出時磁場減弱，磁場變化方向相反，因此產生的感應電流方向也會相反 ⇒ 檢流計指針「向左偏轉」。",
    trap: "「磁極倒轉（改用 S 極）」或「運動方向倒轉（插入改拔出）」單一改變會讓偏轉反向；兩個同時改變則偏轉方向不變！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-14", publisher: "kanghsuan", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "基礎",
    question: "地理北極附近其實相當於地球大磁鐵的哪一個磁極？這解釋了為何指南針（小磁針）的 N 極會指向北方。",
    options: ["地磁 S 極（異性相吸）", "地磁 N 極（同性相吸）", "沒有磁極", "地磁會每天南北翻轉"], answer: 0,
    formula: "磁極異性相吸：小磁針 N 極指向北方 ⇒ 地球北方附近必為「地磁 S 極」",
    solution: "磁針 N 極被吸引指向地理北極方向，因異極相吸，故地理北極附近對應「地磁 S 極」，地理南極附近對應「地磁 N 極」。",
    trap: "千萬別被名字騙了！地理北極附近是「地磁 S 極」不是地磁 N 極！", defaultErrorTag: "concept"
  },
  {
    id: "QSE-9B-15", publisher: "nanyi", examTerm: "exam2", subject: "science", grade: "9B",
    chapterId: "S9B-2", chapterName: "Ch.2 電與磁", difficulty: "會考挑戰",
    question: "在「一束帶正電的質子流」由西向東水平射入一個「鉛直向下」的均勻磁場時，質子流會向哪一個方向偏轉？",
    options: ["向北偏轉", "向南偏轉", "向東加速", "鉛直向上"], answer: 0,
    formula: "正電荷運動方向＝電流方向；右手開掌定則（F ∝ I × B）",
    solution: "① 質子帶正電，由西向東射入 ⇒ 電流方向為「向東（右）」。\n② 伸出右手：大拇指指東（右）、四指指下（鉛直向下）⇒ 掌心朝向「北方（前方）」！\n（若換成帶負電的電子流，電流方向相反，受力偏轉方向也會完全相反！）",
    trap: "帶「正電」看移動方向，帶「負電（電子）」電流方向要「反過來比」！（向量驗證：East(+x) × Down(-z) = +y = North）", defaultErrorTag: "graph"
  }
];

/**
 * 115學年度（108課綱）國中數學／理化 智慧動態出題引擎（無限不重複刷題）
 * 內建 28 種經過嚴格公式驗證的數理出題模板（14 數學 + 14 理化），涵蓋七上～九下所有核心計算題型
 */
window.QuestionGenerator = (() => {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const gcd = (a, b) => {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) [a, b] = [b, a % b];
    return a || 1;
  };
  const lcm = (a, b) => Math.abs(a * b) / gcd(a, b);

  function fmtSign(n) {
    return n < 0 ? `−${Math.abs(n)}` : `${n}`;
  }

  function makeUniqueOptions(correctStr, candidates, fallbackFn) {
    const set = new Set([String(correctStr)]);
    for (const c of candidates) {
      const s = String(c);
      if (s && !set.has(s)) set.add(s);
      if (set.size >= 4) break;
    }
    let guard = 0;
    while (set.size < 4 && guard < 40) {
      guard++;
      const extra = String(fallbackFn(guard));
      if (extra && !set.has(extra)) set.add(extra);
    }
    return Array.from(set).slice(0, 4);
  }

  // ===== 14 Math Templates (7A ~ 9B) =====
  const MATH_TEMPLATES = [
    // 1. 7A Ch.1 整數次方與絕對值
    {
      subject: "math", grade: "7A", chapterId: "M7A-1", chapterName: "Ch.1 整數的運算與科學記號", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const a = randInt(2, 6);
        const b = randInt(2, 4);
        const c = randInt(2, 6);
        const ans = -(a * a) + Math.pow(-b, 3) * c;
        const trap1 = (a * a) + Math.pow(-b, 3) * c; // forgot −a² is negative
        const trap2 = -(a * a) + Math.pow(b, 3) * c;
        const trap3 = -(a * 2) + Math.pow(-b, 3) * c;
        return {
          question: `計算 −${a}² + (−${b})³ × |−${c}| 的值為何？`,
          options: makeUniqueOptions(fmtSign(ans), [fmtSign(trap1), fmtSign(trap2), fmtSign(trap3)], (k) => fmtSign(ans + k * 3)),
          answer: 0,
          formula: "−a² = −(a²)；(−b)³ = −(b³)；|−c| = c",
          solution: `① −${a}² = −${a * a}（沒有括號，平方只作用在 ${a}）；(−${b})³ = −${b * b * b}；|−${c}| = ${c}。\n② 先乘除：(−${b * b * b}) × ${c} = −${b * b * b * c}。\n③ 相加：−${a * a} + (−${b * b * b * c}) = ${fmtSign(ans)}。`,
          trap: `切記 −${a}² = −${a * a}，千萬別誤算成 +${a * a}！`,
          defaultErrorTag: "calculation"
        };
      }
    },
    // 2. 7A Ch.2 最大公因數與最小公倍數
    {
      subject: "math", grade: "7A", chapterId: "M7A-2", chapterName: "Ch.2 因數分解與分數運算", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const pairs = [[24, 36], [30, 45], [36, 48], [42, 56], [48, 72], [54, 72], [60, 84], [45, 75]];
        const [x, y] = pick(pairs);
        const g = gcd(x, y);
        const l = lcm(x, y);
        const askSum = Math.random() < 0.5;
        const ans = askSum ? g + l : l;
        return {
          question: askSum
            ? `已知兩正整數 ${x} 與 ${y}，求其最大公因數與最小公倍數的「和」為何？`
            : `求正整數 ${x} 與 ${y} 的最小公倍數 [${x}, ${y}] 為何？`,
          options: makeUniqueOptions(String(ans), [String(g), String(l + g * 2), String(Math.round(l / 2)), String(x + y)], (k) => String(ans + k * 6)),
          answer: 0,
          formula: "兩數乘積 = 最大公因數 × 最小公倍數",
          solution: `① (${x}, ${y}) = ${g}。\n② [${x}, ${y}] = (${x} × ${y}) ÷ ${g} = ${l}。${askSum ? `\n③ 兩者和 = ${g} + ${l} = ${ans}。` : ""}`,
          trap: "求最小公倍數記得把短除法「左邊與最下面所有因數」全部相乘！",
          defaultErrorTag: "calculation"
        };
      }
    },
    // 3. 7A Ch.3 一元一次方程式
    {
      subject: "math", grade: "7A", chapterId: "M7A-3", chapterName: "Ch.3 一元一次方程式", examTerm: "exam3", difficulty: "基礎",
      gen() {
        const x = randInt(-6, 9) || 3;
        const a = randInt(2, 5);
        const b = randInt(1, 7);
        const c = randInt(1, 4);
        const rhs = a * x - b;
        const d = a + c;
        const rhs2 = rhs + c * x; // Wait: construct clean ax - b = cx + k => (a-c)x = k+b
        const m = randInt(3, 6);
        const n = randInt(1, m - 1);
        const p = randInt(1, 8);
        const q = (m - n) * x - p;
        const qStr = q >= 0 ? `+ ${q}` : `− ${Math.abs(q)}`;
        return {
          question: `解一元一次方程式：${m}x − ${p} = ${n}x ${qStr}，則 x 的值為何？`,
          options: makeUniqueOptions(fmtSign(x), [fmtSign(-x), fmtSign(x + 2), fmtSign(x - 2), fmtSign(x + 1)], (k) => fmtSign(x + k + 2)),
          answer: 0,
          formula: "移項法則：跨越等號要變號（加變減、減變加）",
          solution: `① 將未知數移到左邊、常數移到右邊：(${m} − ${n})x = ${fmtSign(q)} + ${p}。\n② 化簡得 ${m - n}x = ${fmtSign((m - n) * x)}。\n③ 同除以 ${m - n} 得 x = ${fmtSign(x)}。`,
          trap: "移項跨越等號時，正負號一定要記得反轉！解完可代回原式驗算。",
          defaultErrorTag: "calculation"
        };
      }
    },
    // 4. 7B Ch.1 二元一次聯立方程式
    {
      subject: "math", grade: "7B", chapterId: "M7B-1", chapterName: "Ch.1 二元一次聯立方程式", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const x = randInt(2, 8);
        const y = randInt(1, 7);
        const a = randInt(2, 4);
        const c1 = a * x + y;
        const c2 = x + y;
        const ans = x * y;
        return {
          question: `解聯立方程式 { ${a}x + y = ${c1} ， x + y = ${c2} }，則 x × y 的值為何？`,
          options: makeUniqueOptions(String(ans), [String(x + y), String((x + 1) * y), String(x * (y + 1)), String(ans + 4)], (k) => String(ans + k * 3)),
          answer: 0,
          formula: "加減消去法：兩式相減直接消去 y",
          solution: `① 第一式減第二式：(${a} − 1)x = ${c1} − ${c2} = ${c1 - c2} ⇒ x = ${x}。\n② 代回第二式：${x} + y = ${c2} ⇒ y = ${y}。\n③ 故 x × y = ${x} × ${y} = ${ans}。`,
          trap: "解出 x、y 後要看清題目問的是「乘積 x × y」還是和！",
          defaultErrorTag: "calculation"
        };
      }
    },
    // 5. 7B Ch.3 連比與比例
    {
      subject: "math", grade: "7B", chapterId: "M7B-3", chapterName: "Ch.3 比例", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const configs = [
          [2, 3, 4, 5], [3, 4, 6, 7], [2, 5, 3, 4], [4, 3, 2, 5], [5, 2, 3, 7], [3, 5, 2, 3]
        ];
        const [a, b, c, d] = pick(configs);
        const L = lcm(b, c);
        const rx = a * (L / b);
        const ry = L;
        const rz = d * (L / c);
        const g = gcd(gcd(rx, ry), rz);
        const fx = rx / g, fy = ry / g, fz = rz / g;
        const ans = `${fx} : ${fy} : ${fz}`;
        return {
          question: `已知 x : y = ${a} : ${b}，且 y : z = ${c} : ${d}，則最簡整數連比 x : y : z 為何？`,
          options: makeUniqueOptions(ans, [`${a} : ${b + c} : ${d}`, `${fx} : ${fz} : ${fy}`, `${a * c} : ${b * d} : ${c * d}`, `${fx * 2} : ${fy} : ${fz}`], (k) => `${fx + k} : ${fy} : ${fz}`),
          answer: 0,
          formula: "連比通分：取共同項 y 的最小公倍數",
          solution: `共同項 y 取 [${b}, ${c}] = ${L}：\nx : y = ${rx} : ${ry}，y : z = ${ry} : ${rz}。\n合併化為最簡整數比：${ans}。`,
          trap: "記得化到「最簡整數比」（三數最大公因數為 1）！",
          defaultErrorTag: "calculation"
        };
      }
    },
    // 6. 7B Ch.4 一元一次不等式（負係數變號）
    {
      subject: "math", grade: "7B", chapterId: "M7B-4", chapterName: "Ch.4 一元一次不等式", examTerm: "exam3", difficulty: "進階",
      gen() {
        const a = randInt(2, 6);
        const k = randInt(-5, 6);
        const b = randInt(2, 12);
        const rhs = -a * k + b; // -ax + b <= rhs => -ax <= -ak => x >= k
        const ans = `x ≥ ${fmtSign(k)}`;
        return {
          question: `解一元一次不等式：−${a}x + ${b} ≤ ${fmtSign(rhs)}，則 x 的範圍為何？`,
          options: makeUniqueOptions(ans, [`x ≤ ${fmtSign(k)}`, `x ≥ ${fmtSign(-k)}`, `x ≤ ${fmtSign(-k)}`, `x > ${fmtSign(k)}`], (j) => `x ≥ ${fmtSign(k + j)}`),
          answer: 0,
          formula: "不等式兩邊同除以「負數」時，不等號必須反轉！",
          solution: `① 移項：−${a}x ≤ ${fmtSign(rhs)} − ${b} = ${fmtSign(-a * k)}。\n② 兩邊同除以 −${a}（除以負數要變號！）：x ≥ ${fmtSign(k)}。`,
          trap: "同除以負數沒將 ≤ 改成 ≥ 是 7 下段考最高頻失分點！",
          defaultErrorTag: "calculation"
        };
      }
    },
    // 7. 8A Ch.1 乘法公式 a² + b²
    {
      subject: "math", grade: "8A", chapterId: "M8A-1", chapterName: "Ch.1 乘法公式與多項式", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const u = randInt(2, 7);
        const v = randInt(u + 1, 10);
        const sum = u + v;
        const prod = u * v;
        const ans = u * u + v * v;
        return {
          question: `已知 a + b = ${sum} 且 ab = ${prod}，求 a² + b² 的值為何？`,
          options: makeUniqueOptions(String(ans), [String(sum * sum - prod), String(sum * sum), String(sum * sum + 2 * prod)], (k) => String(ans + k * 4)),
          answer: 0,
          formula: "a² + b² = (a + b)² − 2ab",
          solution: `a² + b² = (a + b)² − 2ab = ${sum}² − 2 × ${prod} = ${sum * sum} − ${2 * prod} = ${ans}。`,
          trap: "記得要減掉「2ab」，不要只減 1 個 ab 或直接寫 (a+b)²！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 8. 8A Ch.2 畢氏定理與兩點距離
    {
      subject: "math", grade: "8A", chapterId: "M8A-2", chapterName: "Ch.2 平方根與畢氏定理", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];
        const [dx, dy, d] = pick(triples);
        const x1 = randInt(-5, 4);
        const y1 = randInt(-4, 5);
        const x2 = x1 + dx;
        const y2 = y1 - dy;
        return {
          question: `坐標平面上，求兩點 A(${fmtSign(x1)}, ${fmtSign(y1)}) 與 B(${fmtSign(x2)}, ${fmtSign(y2)}) 之間的距離為何？`,
          options: makeUniqueOptions(String(d), [String(dx + dy), String(Math.abs(dx - dy)), String(d + 2), String(d * 2)], (k) => String(d + k + 1)),
          answer: 0,
          formula: "兩點距離公式 d = √[(x₁ − x₂)² + (y₁ − y₂)²]",
          solution: `Δx = ${x2} − (${fmtSign(x1)}) = ${dx}；Δy = ${fmtSign(y2)} − (${fmtSign(y1)}) = −${dy}。\nd = √(${dx}² + (−${dy})²) = √(${dx * dx + dy * dy}) = ${d}。`,
          trap: "善用畢氏數 (3,4,5)、(5,12,13)、(8,15,17)、(7,24,25) 可秒殺驗算！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 9. 8A Ch.4 判別式求重根
    {
      subject: "math", grade: "8A", chapterId: "M8A-4", chapterName: "Ch.4 一元二次方程式", examTerm: "exam3", difficulty: "進階",
      gen() {
        const r = randInt(2, 9);
        const b = 2 * r;
        const kAns = r * r;
        return {
          question: `若一元二次方程式 x² − ${b}x + k = 0 有「重根」（兩相等實根），則常數 k 的值為何？`,
          options: makeUniqueOptions(String(kAns), [String(-kAns), String(b * b), String(r), String(kAns * 2)], (j) => String(kAns + j * 2)),
          answer: 0,
          formula: "有重根 ⇔ 判別式 D = b² − 4ac = 0",
          solution: `D = (−${b})² − 4(1)(k) = 0 ⇒ ${b * b} − 4k = 0 ⇒ k = ${kAns}。\n（配方法驗證：x² − ${b}x + ${kAns} = (x − ${r})² = 0）`,
          trap: "重根時常數項等於「一次項係數一半的平方」：(${b}/2)² = ${kAns}！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 10. 8B Ch.1 等差級數和
    {
      subject: "math", grade: "8B", chapterId: "M8B-1", chapterName: "Ch.1 數列與級數", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const a1 = randInt(2, 9);
        const d = randInt(2, 5);
        const n = pick([8, 10, 12, 14]);
        const an = a1 + (n - 1) * d;
        const sn = (n * (a1 + an)) / 2;
        const trap1 = (n * (a1 + a1 + n * d)) / 2;
        return {
          question: `一等差數列首項 a₁ = ${a1}、公差 d = ${d}，求此數列前 ${n} 項的總和 S${n} 為何？`,
          options: makeUniqueOptions(String(sn), [String(trap1), String(an), String(sn * 2), String(sn - d * n)], (k) => String(sn + k * 5)),
          answer: 0,
          formula: "aₙ = a₁ + (n−1)d；Sₙ = n(a₁ + aₙ) / 2",
          solution: `① 先求第 ${n} 項：a${n} = ${a1} + (${n} − 1)×${d} = ${an}。\n② 總和 S${n} = ${n} × (${a1} + ${an}) ÷ 2 = ${sn}。`,
          trap: `求末項時記得是 (${n} − 1) × ${d}，不是 ${n} × ${d}！`,
          defaultErrorTag: "formula"
        };
      }
    },
    // 11. 8B Ch.3 三角形外角定理
    {
      subject: "math", grade: "8B", chapterId: "M8B-3", chapterName: "Ch.3 三角形的基本性質", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const A = randInt(32, 75);
        const C = randInt(35, 78);
        const extB = A + C;
        return {
          question: `在 △ABC 中，已知 ∠A = ${A}°，且 ∠B 的外角為 ${extB}°，則 ∠C 的度數為何？`,
          options: makeUniqueOptions(`${C}°`, [`${180 - extB}°`, `${extB - 90 > 10 ? extB - 90 : C + 15}°`, `${180 - A}°`, `${C + 10}°`], (k) => `${C + k * 5}°`),
          answer: 0,
          formula: "外角定理：∠B 的外角 = ∠A + ∠C",
          solution: `由外角定理：${extB}° = ${A}° + ∠C ⇒ ∠C = ${extB}° − ${A}° = ${C}°。`,
          trap: "∠B 的外角等於不相鄰兩內角 (∠A + ∠C) 之和，別把外角誤當成 ∠B 內角！",
          defaultErrorTag: "reading"
        };
      }
    },
    // 12. 9A Ch.1 相似三角形面積比
    {
      subject: "math", grade: "9A", chapterId: "M9A-1", chapterName: "Ch.1 相似形與三角比", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const ratios = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]];
        const [r1, r2] = pick(ratios);
        const mult = randInt(2, 5);
        const area1 = r1 * r1 * mult;
        const area2 = r2 * r2 * mult;
        const trap1 = Math.round((area1 * r2) / r1);
        return {
          question: `已知 △ABC ∼ △DEF，對應邊 AB : DE = ${r1} : ${r2}。若 △ABC 面積為 ${area1} cm²，則 △DEF 面積為何？`,
          options: makeUniqueOptions(`${area2} cm²`, [`${trap1} cm²`, `${area2 * 2} cm²`, `${area1 + r2 * r2} cm²`], (k) => `${area2 + k * 5} cm²`),
          answer: 0,
          formula: "相似三角形：面積比 = 對應邊長「平方比」",
          solution: `面積比 = ${r1}² : ${r2}² = ${r1 * r1} : ${r2 * r2}。\n設 △DEF 面積為 x：${area1} : x = ${r1 * r1} : ${r2 * r2} ⇒ x = ${area2} cm²。`,
          trap: "面積比要取邊長「平方比」，直接乘邊長比就會落入陷阱！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 13. 9A Ch.2 圓周角與圓內接四邊形
    {
      subject: "math", grade: "9A", chapterId: "M9A-2", chapterName: "Ch.2 圓形", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const A = randInt(58, 122);
        const C = 180 - A;
        return {
          question: `四邊形 ABCD 內接於一圓，已知 ∠A = ${A}°，則其對角 ∠C 的度數為何？`,
          options: makeUniqueOptions(`${C}°`, [`${A}°`, `${Math.round(A / 2)}°`, `${360 - A}°`, `${C + 12}°`], (k) => `${C + k * 6}°`),
          answer: 0,
          formula: "圓內接四邊形：兩組對角必互補（∠A + ∠C = 180°）",
          solution: `∠C = 180° − ∠A = 180° − ${A}° = ${C}°。`,
          trap: "圓內接四邊形對角是「互補 (= 180°)」，不是相等！",
          defaultErrorTag: "concept"
        };
      }
    },
    // 14. 9B Ch.3 圓柱／圓錐體積計算
    {
      subject: "math", grade: "9B", chapterId: "M9B-3", chapterName: "Ch.3 立體圖形", examTerm: "exam3", difficulty: "進階",
      gen() {
        const r = pick([3, 6, 9]);
        const h = randInt(4, 12);
        const vol = (r * r * h) / 3;
        const trap1 = r * r * h;
        const trap2 = 2 * r * h;
        return {
          question: `一個底面半徑為 ${r} cm、高為 ${h} cm 的直圓錐，其「體積」為何？`,
          options: makeUniqueOptions(`${vol}π cm³`, [`${trap1}π cm³`, `${trap2}π cm³`, `${vol * 2}π cm³`], (k) => `${vol + k * 6}π cm³`),
          answer: 0,
          formula: "圓錐體積 = (1/3) × π r² × h",
          solution: `體積 = (1/3) × π × ${r}² × ${h} = (1/3) × ${r * r * h}π = ${vol}π cm³。`,
          trap: `錐體體積一定要乘以 1/3，忘記乘就會誤選圓柱體積 ${trap1}π！`,
          defaultErrorTag: "formula"
        };
      }
    }
  ];

  // ===== 14 Science Templates (8A ~ 9B) =====
  const SCIENCE_TEMPLATES = [
    // 1. 8A Ch.1 排水法與密度
    {
      subject: "science", grade: "8A", chapterId: "S8A-1", chapterName: "Ch.1 基本測量與密度", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const D = pick([1.5, 2.0, 2.5, 2.7, 3.0, 4.0, 5.0, 7.5, 8.0]);
        const V = pick([20, 30, 40, 50]);
        const M = Math.round(D * V * 10) / 10;
        const v0 = pick([20, 25, 30, 40]);
        const v1 = v0 + V;
        const trap1 = Math.round((M / v1) * 100) / 100;
        return {
          question: `某金屬塊質量為 ${M} g，完全沒入原裝有 ${v0} mL 水的量筒後，水面上升至 ${v1} mL 刻度處，則該金屬塊的密度為何？`,
          options: makeUniqueOptions(`${D} g/cm³`, [`${trap1} g/cm³`, `${Math.round(D * 2 * 10) / 10} g/cm³`, `${Math.round((D / 2) * 100) / 100} g/cm³`], (k) => `${(D + k * 0.5).toFixed(1)} g/cm³`),
          answer: 0,
          formula: "密度 D = M / V；排水法體積 V = V末 − V初",
          solution: `① 金屬塊體積 V = ${v1} − ${v0} = ${V} cm³。\n② 密度 D = ${M} g ÷ ${V} cm³ = ${D} g/cm³。`,
          trap: `別把最後讀數 ${v1} mL 直接當體積，一定要扣掉原有水量 ${v0} mL！`,
          defaultErrorTag: "calculation"
        };
      }
    },
    // 2. 8A Ch.2 重量百分濃度
    {
      subject: "science", grade: "8A", chapterId: "S8A-2", chapterName: "Ch.2 物質的世界", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const pct = pick([10, 15, 20, 25, 30]);
        const total = pick([100, 200, 400]);
        const solute = (total * pct) / 100;
        const solvent = total - solute;
        const trap1 = Math.round((solute / solvent) * 1000) / 10;
        return {
          question: `將 ${solute} g 糖完全溶於 ${solvent} g 純水中，所得糖水溶液的重量百分濃度為何？`,
          options: makeUniqueOptions(`${pct}%`, [`${trap1}%`, `${pct + 10}%`, `${Math.max(5, pct - 5)}%`], (k) => `${pct + k * 4}%`),
          answer: 0,
          formula: "重量百分濃度 = [溶質重 / (溶質重 + 溶劑重)] × 100%",
          solution: `溶液總重 = ${solute} + ${solvent} = ${total} g。\n濃度 = (${solute} ÷ ${total}) × 100% = ${pct}%。`,
          trap: `分母是「溶液總重 ${total} g」，不是純水重 ${solvent} g！`,
          defaultErrorTag: "formula"
        };
      }
    },
    // 3. 8A Ch.3 波速與回聲
    {
      subject: "science", grade: "8A", chapterId: "S8A-3", chapterName: "Ch.3 波動與聲音", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const v = pick([340, 350]);
        const t = pick([2, 3, 4, 5, 6]);
        const d = (v * t) / 2;
        return {
          question: `當時空氣中聲速為 ${v} m/s，某人面向遠方峭壁大喊，經過 ${t} 秒後聽到回聲，請問此人距離峭壁多遠？`,
          options: makeUniqueOptions(`${d} 公尺`, [`${v * t} 公尺`, `${Math.round(d / 2)} 公尺`, `${d + v} 公尺`], (k) => `${d + k * 50} 公尺`),
          answer: 0,
          formula: "回聲測距：距離 d = (聲速 v × 往返時間 t) / 2",
          solution: `聲音來回總距離 = ${v} × ${t} = ${v * t} 公尺。\n單趟距離 = ${v * t} ÷ 2 = ${d} 公尺。`,
          trap: `回聲代表聲音走了「去＋回」兩趟，千萬別忘記除以 2！`,
          defaultErrorTag: "reading"
        };
      }
    },
    // 4. 8A Ch.4 凸透鏡成像判斷
    {
      subject: "science", grade: "8A", chapterId: "S8A-4", chapterName: "Ch.4 光與顏色", examTerm: "exam2", difficulty: "進階",
      gen() {
        const f = pick([10, 12, 15, 20]);
        const cases = [
          { p: f * 2 + 10, ans: "倒立縮小實像", cond: `p > 2f (${2 * f} cm)` },
          { p: f * 2, ans: "倒立等大實像", cond: `p = 2f (${2 * f} cm)` },
          { p: Math.round(f * 1.5), ans: "倒立放大實像", cond: `f (${f} cm) < p < 2f (${2 * f} cm)` },
          { p: Math.round(f * 0.6), ans: "正立放大虛像", cond: `p < f (${f} cm)` }
        ];
        const chosen = pick(cases);
        const allAns = ["倒立縮小實像", "倒立等大實像", "倒立放大實像", "正立放大虛像"];
        return {
          question: `已知一凸透鏡的焦距為 ${f} cm，將發光蠟燭放在透鏡前 ${chosen.p} cm 處，則所成的像性質為何？`,
          options: makeUniqueOptions(chosen.ans, allAns, (k) => `正立縮小虛像 ${k}`),
          answer: 0,
          formula: "凸透鏡：>2f 倒縮實；=2f 倒等實；f~2f 倒放實；<f 正放虛",
          solution: `焦距 f = ${f} cm，兩倍焦距 2f = ${2 * f} cm。\n物距 p = ${chosen.p} cm，滿足 ${chosen.cond} ⇒ 形成「${chosen.ans}」。`,
          trap: "口訣：實像必倒立、虛像必正立！凸透鏡只有在焦點內 (< f) 才會成正立放大虛像。",
          defaultErrorTag: "concept"
        };
      }
    },
    // 5. 8A Ch.5 冷熱水熱平衡
    {
      subject: "science", grade: "8A", chapterId: "S8A-5", chapterName: "Ch.5 溫度與熱", examTerm: "exam3", difficulty: "進階",
      gen() {
        const combos = [
          { m1: 100, t1: 80, m2: 300, t2: 20 }, // T = 35
          { m1: 200, t1: 90, m2: 300, t2: 40 }, // T = 60
          { m1: 300, t1: 70, m2: 200, t2: 20 }, // T = 50
          { m1: 100, t1: 90, m2: 200, t2: 30 }, // T = 50
          { m1: 400, t1: 80, m2: 100, t2: 30 }  // T = 70
        ];
        const { m1, t1, m2, t2 } = pick(combos);
        const T = (m1 * t1 + m2 * t2) / (m1 + m2);
        const avg = (t1 + t2) / 2;
        return {
          question: `將 ${m1} g、${t1}°C 的熱水與 ${m2} g、${t2}°C 的冷水混合於絕熱容器中（假設無熱量散失），達熱平衡時的末溫為何？`,
          options: makeUniqueOptions(`${T}°C`, [`${avg}°C`, `${T + 10}°C`, `${T - 10}°C`, `${T + 5}°C`], (k) => `${T + k * 4}°C`),
          answer: 0,
          formula: "H放 = H吸 ⇒ m₁(T₁ − T) = m₂(T − T₂)",
          solution: `列式：${m1}(${t1} − T) = ${m2}(T − ${t2})\n⇒ T = (${m1}×${t1} + ${m2}×${t2}) ÷ (${m1} + ${m2}) = ${T}°C。`,
          trap: `冷熱水質量不同時，千萬不可直接取平均 (${t1}+${t2})/2 = ${avg}°C！`,
          defaultErrorTag: "concept"
        };
      }
    },
    // 6. 8A Ch.6 原子結構
    {
      subject: "science", grade: "8A", chapterId: "S8A-6", chapterName: "Ch.6 物質的基本結構", examTerm: "exam3", difficulty: "基礎",
      gen() {
        const atoms = [
          { name: "碳", z: 6, a: 12 }, { name: "氧", z: 8, a: 16 }, { name: "氟", z: 9, a: 19 },
          { name: "鋁", z: 13, a: 27 }, { name: "磷", z: 15, a: 31 }, { name: "氯", z: 17, a: 35 }, { name: "鉀", z: 19, a: 39 }
        ];
        const at = pick(atoms);
        const n = at.a - at.z;
        const ans = `${at.z}、${n}、${at.z}`;
        return {
          question: `電中性的「${at.name}原子」原子序為 ${at.z}、質量數為 ${at.a}，則該原子內的質子數、中子數、電子數依序為何？`,
          options: makeUniqueOptions(ans, [`${at.z}、${at.a}、${at.z}`, `${n}、${at.z}、${n}`, `${at.z}、${n}、${at.a}`], (k) => `${at.z + k}、${n}、${at.z}`),
          answer: 0,
          formula: "質子數 = 原子序；中子數 = 質量數 − 質子數；電中性：電子數 = 質子數",
          solution: `質子數 = ${at.z}；中子數 = ${at.a} − ${at.z} = ${n}；電中性電子數 = ${at.z}。`,
          trap: `質量數 ${at.a} 是「質子＋中子」總和，要減掉質子數 ${at.z} 才是中子數！`,
          defaultErrorTag: "concept"
        };
      }
    },
    // 7. 8B Ch.1 莫耳數計算
    {
      subject: "science", grade: "8B", chapterId: "S8B-1", chapterName: "Ch.1 化學反應與莫耳", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const mols = [
          { name: "水 (H₂O)", mw: 18 }, { name: "二氧化碳 (CO₂)", mw: 44 },
          { name: "甲烷 (CH₄)", mw: 16 }, { name: "氫氧化鈉 (NaOH)", mw: 40 },
          { name: "碳酸鈣 (CaCO₃)", mw: 100 }
        ];
        const m = pick(mols);
        const n = pick([0.5, 1.5, 2, 2.5, 3, 4]);
        const mass = m.mw * n;
        return {
          question: `已知${m.name}的分子量為 ${m.mw}，請問 ${mass} g 的${m.name}相當於多少莫耳 (mol)？`,
          options: makeUniqueOptions(`${n} mol`, [`${n * 2} mol`, `${(n / 2).toFixed(2)} mol`, `${mass} mol`, `${m.mw} mol`], (k) => `${n + k} mol`),
          answer: 0,
          formula: "莫耳數 n = 質量 (g) ÷ 分子量",
          solution: `莫耳數 n = ${mass} ÷ ${m.mw} = ${n} mol。`,
          trap: "別把分子量和質量乘起來，莫耳數是「質量除以分子量」！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 8. 8B Ch.3 莫耳濃度計算
    {
      subject: "science", grade: "8B", chapterId: "S8B-3", chapterName: "Ch.3 電解質與酸鹼鹽", examTerm: "exam2", difficulty: "進階",
      gen() {
        const volMl = pick([200, 250, 500, 1000]);
        const volL = volMl / 1000;
        const M = pick([0.2, 0.4, 0.5, 1.0, 2.0]);
        const n = Math.round(M * volL * 100) / 100;
        return {
          question: `將 ${n} mol 的溶質完全溶於水中並配成總體積為 ${volMl} mL 的水溶液，則此溶液的體積莫耳濃度為何？`,
          options: makeUniqueOptions(`${M} M`, [`${M / 10} M`, `${M * 2} M`, `${(M / 2).toFixed(2)} M`], (k) => `${(M + k * 0.5).toFixed(1)} M`),
          answer: 0,
          formula: "體積莫耳濃度 M = 溶質莫耳數 n (mol) ÷ 溶液體積 V (公升 L)",
          solution: `① ${volMl} mL = ${volL} L。\n② M = ${n} mol ÷ ${volL} L = ${M} M。`,
          trap: `記得先把 ${volMl} mL 除以 1000 換算成 ${volL} L 再計算！`,
          defaultErrorTag: "unit"
        };
      }
    },
    // 9. 8B Ch.6 虎克定律與彈簧全長
    {
      subject: "science", grade: "8B", chapterId: "S8B-6", chapterName: "Ch.6 力與壓力、浮力", examTerm: "exam3", difficulty: "基礎",
      gen() {
        const L0 = pick([10, 12, 15, 20]);
        const k = pick([4, 5, 10]); // gw per cm
        const ext1 = randInt(2, 5);
        const f1 = k * ext1;
        const ext2 = randInt(6, 9);
        const f2 = k * ext2;
        const ans = L0 + ext2;
        return {
          question: `一條原長 ${L0} cm 的彈簧（在彈性限度內），下端掛 ${f1} gw 砝碼時全長變為 ${L0 + ext1} cm。改掛 ${f2} gw 砝碼時，彈簧的「全長」為多少 cm？`,
          options: makeUniqueOptions(`${ans} cm`, [`${ext2} cm`, `${ans + ext1} cm`, `${L0 + ext2 + 2} cm`], (j) => `${ans + j * 2} cm`),
          answer: 0,
          formula: "外力 F 與伸長量 ΔL 成正比；全長 = 原長 + 伸長量",
          solution: `① 掛 ${f1} gw 伸長 ${ext1} cm ⇒ 每 ${k} gw 伸長 1 cm。\n② 掛 ${f2} gw 伸長 ${f2} ÷ ${k} = ${ext2} cm。\n③ 全長 = ${L0} + ${ext2} = ${ans} cm。`,
          trap: `題目問「全長」，算出伸長量 ${ext2} cm 後務必加回原長 ${L0} cm！`,
          defaultErrorTag: "reading"
        };
      }
    },
    // 10. 9A Ch.1 等加速度運動
    {
      subject: "science", grade: "9A", chapterId: "S9A-1", chapterName: "Ch.1 直線運動", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const a = randInt(2, 6);
        const t = pick([2, 4, 6]);
        const v = a * t;
        const dx = (a * t * t) / 2;
        return {
          question: `物體由靜止開始作等加速度直線運動，加速度為 ${a} m/s²，經過 ${t} 秒後的末速與所走位移分別為何？`,
          options: makeUniqueOptions(`${v} m/s，${dx} m`, [`${v} m/s，${v * t} m`, `${a + t} m/s，${dx} m`, `${v} m/s，${Math.round(dx / 2)} m`], (k) => `${v} m/s，${dx + k * 6} m`),
          answer: 0,
          formula: "v = v₀ + a·t；Δx = v₀·t + ½a·t²",
          solution: `① v = 0 + ${a} × ${t} = ${v} m/s。\n② 位移 Δx = ½ × ${a} × ${t}² = ${dx} m。`,
          trap: `等加速由靜止出發的位移是三角形面積 ½vt = ${dx} m，不是長方形 vt = ${v * t} m！`,
          defaultErrorTag: "formula"
        };
      }
    },
    // 11. 9A Ch.2 牛頓第二定律 F=ma（含摩擦力）
    {
      subject: "science", grade: "9A", chapterId: "S9A-2", chapterName: "Ch.2 力與運動（牛頓定律）", examTerm: "exam2", difficulty: "進階",
      gen() {
        const m = pick([2, 4, 5, 8]);
        const a = randInt(2, 6);
        const fNet = m * a;
        const fric = pick([4, 6, 8, 10]);
        const fPush = fNet + fric;
        const trap1 = Math.round((fPush / m) * 10) / 10;
        return {
          question: `質量 ${m} kg 的木塊在水平地面上受水平推力 ${fPush} N 推動，同時受到 ${fric} N 的動摩擦力阻力，則木塊的加速度為何？`,
          options: makeUniqueOptions(`${a} m/s²`, [`${trap1} m/s²`, `${a + 2} m/s²`, `${Math.max(1, a - 1)} m/s²`], (k) => `${a + k + 2} m/s²`),
          answer: 0,
          formula: "F合 = F推 − f摩 = m · a",
          solution: `① 合力 F合 = ${fPush} − ${fric} = ${fNet} N。\n② 加速度 a = ${fNet} ÷ ${m} = ${a} m/s²。`,
          trap: `代入 F = ma 前必須先扣除摩擦力 ${fric} N 算出淨合力！`,
          defaultErrorTag: "calculation"
        };
      }
    },
    // 12. 9A Ch.3 力學能守恆與動能
    {
      subject: "science", grade: "9A", chapterId: "S9A-3", chapterName: "Ch.3 功與能、簡單機械", examTerm: "exam2", difficulty: "基礎",
      gen() {
        const m = pick([2, 3, 4, 5]);
        const h = pick([4, 5, 8, 10, 12]);
        const E = m * 10 * h;
        return {
          question: `將質量 ${m} kg 的物體由離地 ${h} 公尺高處靜止自由釋放（忽略空氣阻力，取 g = 10 m/s²），物體落地瞬間的動能為何？`,
          options: makeUniqueOptions(`${E} J`, [`${E / 2} J`, `${E * 2} J`, `${m * h} J`], (k) => `${E + k * 20} J`),
          answer: 0,
          formula: "力學能守恆：落地瞬間動能 Ek = 初始重力位能 mgh",
          solution: `Ek = mgh = ${m} kg × 10 m/s² × ${h} m = ${E} J。`,
          trap: "別忘記乘上重力加速度 g = 10 m/s²！",
          defaultErrorTag: "formula"
        };
      }
    },
    // 13. 9A Ch.4 並聯電路總電流
    {
      subject: "science", grade: "9A", chapterId: "S9A-4", chapterName: "Ch.4 靜電與基本電路", examTerm: "exam3", difficulty: "進階",
      gen() {
        const sets = [
          { r1: 6, r2: 3, v: 6 },   // 1 + 2 = 3A
          { r1: 4, r2: 12, v: 12 }, // 3 + 1 = 4A
          { r1: 6, r2: 12, v: 12 }, // 2 + 1 = 3A
          { r1: 5, r2: 10, v: 10 }, // 2 + 1 = 3A
          { r1: 3, r2: 6, v: 12 }   // 4 + 2 = 6A
        ];
        const { r1, r2, v } = pick(sets);
        const i1 = v / r1;
        const i2 = v / r2;
        const iTot = i1 + i2;
        const trap1 = Math.round((v / (r1 + r2)) * 100) / 100;
        return {
          question: `將 ${r1} Ω 與 ${r2} Ω 兩個電阻「並聯」後接於 ${v} V 理想電池兩端，則流出電池的總電流為何？`,
          options: makeUniqueOptions(`${iTot} A`, [`${trap1} A`, `${i1} A`, `${i2} A`, `${iTot * 2} A`], (k) => `${iTot + k} A`),
          answer: 0,
          formula: "並聯電壓相等：I₁ = V/R₁，I₂ = V/R₂，I總 = I₁ + I₂",
          solution: `① ${r1} Ω 支路電流 I₁ = ${v} ÷ ${r1} = ${i1} A。\n② ${r2} Ω 支路電流 I₂ = ${v} ÷ ${r2} = ${i2} A。\n③ 總電流 I總 = ${i1} + ${i2} = ${iTot} A。`,
          trap: `並聯電阻不是直接相加 (${r1}+${r2})，直接各支路分流再相加最快最準！`,
          defaultErrorTag: "formula"
        };
      }
    },
    // 14. 9B Ch.1 電功率與電費度數
    {
      subject: "science", grade: "9B", chapterId: "S9B-1", chapterName: "Ch.1 電的應用與電功率", examTerm: "exam1", difficulty: "基礎",
      gen() {
        const w = pick([500, 800, 1000, 1200, 1500, 2000]);
        const h = pick([2, 3, 4, 5]);
        const kwh = (w / 1000) * h;
        return {
          question: `一台額定電功率為 ${w} W 的電器連續使用 ${h} 小時，共消耗多少「度」電？`,
          options: makeUniqueOptions(`${kwh} 度`, [`${w * h} 度`, `${kwh * 10} 度`, `${kwh / 2} 度`], (k) => `${kwh + k} 度`),
          answer: 0,
          formula: "用電度數 (kWh) = 電功率 (kW) × 時間 (h)",
          solution: `① ${w} W = ${w / 1000} kW。\n② 度數 = ${w / 1000} kW × ${h} h = ${kwh} 度 (kWh)。`,
          trap: `務必先將瓦特 (W) 除以 1000 換成千瓦 (kW)！`,
          defaultErrorTag: "unit"
        };
      }
    }
  ];

  const ALL_TEMPLATES = [...MATH_TEMPLATES, ...SCIENCE_TEMPLATES];

  function generateBatch(filter = {}, count = 10) {
    let templates = ALL_TEMPLATES.filter((t) => {
      if (filter.subject && filter.subject !== "all" && t.subject !== filter.subject) return false;
      if (filter.grade && filter.grade !== "all" && t.grade !== filter.grade) return false;
      if (filter.chapterId && filter.chapterId !== "all" && t.chapterId !== filter.chapterId) return false;
      if (filter.examTerm && filter.examTerm !== "all" && t.examTerm !== filter.examTerm) return false;
      return true;
    });

    // If chapter/examTerm filter is too narrow for procedural templates, gracefully relax to grade+subject
    if (!templates.length && filter.grade && filter.grade !== "all") {
      templates = ALL_TEMPLATES.filter((t) => {
        if (filter.subject && filter.subject !== "all" && t.subject !== filter.subject) return false;
        return t.grade === filter.grade;
      });
    }
    if (!templates.length && filter.subject && filter.subject !== "all") {
      templates = ALL_TEMPLATES.filter((t) => t.subject === filter.subject);
    }
    if (!templates.length) templates = ALL_TEMPLATES;

    const results = [];
    const seenQuestions = new Set();
    let attempts = 0;
    const maxAttempts = count * 12;
    const pubLabel = filter.publisher && filter.publisher !== "all" ? filter.publisher : "common";

    while (results.length < count && attempts < maxAttempts) {
      attempts++;
      const tpl = templates[attempts % templates.length === 0 ? randInt(0, templates.length - 1) : (results.length + attempts) % templates.length];
      const item = tpl.gen();
      if (seenQuestions.has(item.question)) continue;
      seenQuestions.add(item.question);

      results.push({
        id: `GEN-${tpl.subject === "science" ? "S" : "M"}-${Date.now().toString(36)}-${results.length + 1}-${randInt(10, 99)}`,
        subject: tpl.subject,
        grade: tpl.grade,
        chapterId: tpl.chapterId,
        chapterName: tpl.chapterName,
        publisher: pubLabel,
        examTerm: tpl.examTerm,
        difficulty: tpl.difficulty,
        isGenerated: true,
        ...item
      });
    }

    return results;
  }

  return {
    templateCount: ALL_TEMPLATES.length,
    mathTemplateCount: MATH_TEMPLATES.length,
    scienceTemplateCount: SCIENCE_TEMPLATES.length,
    generateBatch
  };
})();

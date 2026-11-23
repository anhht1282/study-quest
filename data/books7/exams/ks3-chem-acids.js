// 📝 KS3 Chemistry topic questions (Access Tuition): Acids and bases. Format: EXAM_GUIDE.md.
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Keys follow the official mark scheme.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const TAB = function (vi, en, head, rows) { return { type: "table", caption: T(vi, en), head: head, rows: rows, rowHead: true }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-chem"; });
  if (!ex) { ex = { id: "ks3-chem", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Hoá học — câu hỏi theo chủ đề", "KS3 Chemistry — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const ACN = [T("có tính acid (acidic)", "acidic"), T("trung tính (neutral)", "neutral"), T("có tính kiềm (alkaline)", "alkaline")];
  const COL5 = [T("đỏ (red)", "red"), T("cam (orange)", "orange"), T("xanh lục (green)", "green"), T("xanh lam (blue)", "blue"), T("tím (purple)", "purple")];
  const COL3 = [T("đỏ (red)", "red"), T("xanh lam (blue)", "blue"), T("tím (purple)", "purple")];
  const H = function (vi, en) { return T(vi, en); };   // table header cell

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const r = function (v) { return Math.round(v * 10) / 10; };
    return ln(x1, y1, x2, y2) + "<path d='M" + r(x2 - 8 * Math.cos(a - 0.4)) + "," + r(y2 - 8 * Math.sin(a - 0.4)) + " L" + x2 + "," + y2 +
      " L" + r(x2 - 8 * Math.cos(a + 0.4)) + "," + r(y2 - 8 * Math.sin(a + 0.4)) + "' fill='currentColor'/>";
  };

  // Q1(c): pH of milk over five days; the horizontal axis label is blank (X ____)
  const MILK_GRAPH = (function () {
    const gx = function (d) { return 60 + 48 * d; };
    const gy = function (p) { return 210 - 22 * p; };
    let s = SVG0(340, 260) + "<g stroke-opacity='0.3' stroke-width='1'>";
    for (let d = 0; d <= 5; d++) s += ln(gx(d), gy(0), gx(d), gy(8));
    for (let p = 0; p <= 8; p++) s += ln(gx(0), gy(p), gx(5), gy(p));
    s += "</g>" + arrow(gx(0), gy(0), gx(5) + 18, gy(0)) + arrow(gx(0), gy(0), gx(0), gy(8) - 16);
    for (let d = 0; d <= 5; d++) s += tx(gx(d), gy(0) + 16, d, "middle", 12);
    for (let p = 0; p <= 8; p++) s += tx(gx(0) - 8, gy(p) + 4, p, "end", 12);
    s += tx(22, gy(4) + 4, "pH", "middle", 13, true);
    const pts = [[0, 6.5], [1, 6.4], [2, 6.0], [3, 5.1], [4, 3.6], [5, 2.5]];
    s += "<path d='M" + pts.map(function (q) { return gx(q[0]) + "," + gy(q[1]); }).join(" L") + "' stroke-width='1.6' stroke-dasharray='4 3'/>";
    pts.forEach(function (q) { s += "<circle cx='" + gx(q[0]) + "' cy='" + gy(q[1]) + "' r='2.6' fill='currentColor' stroke='none'/>"; });
    s += tx(150, 250, "X", "end", 14, true) + ln(156, 248, 250, 248, " stroke-width='1'");
    return s + "</svg>";
  })();

  // Q3(b): the flow chart with its four empty boxes (numbered 1–4 here so each box can be answered)
  const FLOW = (function () {
    const box = function (x, y, w, lines) {
      let s = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + (lines.length * 15 + 10) + "' stroke-width='1.2'/>";
      lines.forEach(function (l, i) { s += tx(x + w / 2, y + 17 + i * 15, l, "middle", 12); });
      return s;
    };
    const empty = function (x, y, n) { return "<rect x='" + x + "' y='" + y + "' width='96' height='34' stroke-width='1.2' stroke-dasharray='4 3'/>" + tx(x + 48, y + 22, "box " + n, "middle", 12, true); };
    let s = SVG0(360, 330);
    s += box(70, 6, 200, ["Does the substance dissolve in", "water to form a blue solution?"]);
    s += ln(170, 46, 170, 62) + ln(60, 62, 230, 62) + ln(60, 62, 60, 86) + ln(230, 62, 230, 86);
    s += tx(52, 78, "yes", "end", 12, true) + tx(238, 78, "no", "start", 12, true);
    s += empty(12, 88, 1) + box(170, 88, 120, ["Does it turn", "universal indicator", "red?"]);
    s += ln(230, 143, 230, 158) + ln(130, 158, 300, 158) + ln(130, 158, 130, 182) + ln(300, 158, 300, 182);
    s += tx(122, 174, "yes", "end", 12, true) + tx(308, 174, "no", "start", 12, true);
    s += empty(82, 184, 2) + box(240, 184, 116, ["Does it turn", "universal indicator", "blue?"]);
    s += ln(298, 239, 298, 254) + ln(200, 254, 340, 254) + ln(200, 254, 200, 278) + ln(340, 254, 340, 280);
    s += tx(192, 270, "yes", "end", 12, true) + tx(334, 272, "no", "end", 12, true);
    s += empty(152, 280, 3) + "<rect x='262' y='280' width='96' height='34' stroke-width='1.2' stroke-dasharray='4 3'/>" + tx(310, 302, "box 4", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q7: pH of the liquid in Barry's mouth during a meal (7 at first, then falls to about 5.2)
  const MOUTH_GRAPH = (function () {
    const gy = function (p) { return 210 - 45 * (p - 4); };
    let s = SVG0(340, 240);
    s += arrow(110, gy(4), 320, gy(4)) + arrow(110, gy(4), 110, gy(8) - 16);
    [4, 5, 6, 7, 8].forEach(function (p) { s += ln(104, gy(p), 110, gy(p)) + tx(100, gy(p) + 4, p, "end", 12); });
    s += tx(8, 46, "pH of the", "start", 11) + tx(8, 60, "liquid in", "start", 11) + tx(8, 74, "Barry's", "start", 11) + tx(8, 88, "mouth", "start", 11);
    s += "<path d='M110," + gy(7) + " L160," + gy(7) + " C185," + gy(7) + " 190," + gy(6.9) + " 198," + gy(6.5) + " C210," + gy(5.9) + " 212," + gy(5.4) +
      " 232," + gy(5.25) + " L290," + gy(5.2) + "' stroke-width='2'/>";
    s += tx(176, 22, "Barry started to eat", "middle", 12) + arrow(176, 28, 176, gy(7) - 4);
    s += tx(215, 232, "time", "middle", 12);
    return s + "</svg>";
  })();

  const PH_CHART = TAB("Bảng màu pH của Michelle (in trên đề)", "Michelle's pH chart (printed on the paper)",
    [H("pH", "pH"), "1–3", "4–6", "7", "8–10", "11–14"],
    [[H("màu", "colour"), "red", "orange", "green", "blue", "purple"]]);
  const UI_TABLE1 = TAB("Bảng 1: màu của chất chỉ thị (in trên đề)", "Table 1: colour of the indicator (printed on the paper)",
    ["", H("acid (mạnh → yếu)", "acidic (strong → weak)"), "", "", H("trung tính", "neutral"), H("kiềm (yếu → mạnh)", "alkaline (weak → strong)"), "", ""],
    [[H("màu", "colour"), "red", "orange", "yellow", "green", "blue", "dark blue", "purple"]]);
  const CABBAGE = TAB("Màu nước bắp cải tím (in trên đề)", "Colours of the cabbage water (printed on the paper)",
    [H("loại chất lỏng thêm vào", "type of liquid added"), H("màu nước bắp cải", "colour of the cabbage water")],
    [["acidic", "red"], ["alkaline", "blue"], ["neutral", "purple"]]);

  ex.parts.push({ id: "acids", order: 5, title: T("Acid và base", "Acids and bases"),
    paper: T("Đủ 10 câu của đề; không bỏ câu nào.", "All 10 questions of the paper are kept."), questions: [
    // ---------------- Q1 ----------------
    { id: "ACBQ1", topic: T("Chất chỉ thị vạn năng và bảng màu pH", "Universal indicator and a pH chart"),
      stim: [TXT("Michelle nhỏ dung dịch chất chỉ thị vạn năng (universal indicator) vào bốn chất lỏng, rồi dùng bảng màu pH để điền bảng kết quả.",
        "Michelle adds universal indicator solution to four liquids and uses a pH chart to fill in her table of results."), PH_CHART], items: [
      { id: "a", marks: 2,
        stim: [TAB("Bảng kết quả của Michelle (ô «……» còn trống)", "Michelle's results (the '……' cells are blank)",
          [H("chất lỏng", "liquid"), H("màu chất chỉ thị", "colour of universal indicator"), "pH"],
          [[H("sữa", "milk"), "green", "……"], [H("nước mưa", "rain water"), "……", "5"], ["hydrochloric acid", "red", "……"], [H("thuốc tẩy", "bleach"), "……", "11"]])],
        ask: T("(a) Dùng bảng màu pH để điền bốn ô trống.", "(a) Use the pH chart to fill in the four blank cells."),
        fields: [num("pH của sữa (milk)", 7), mc("màu của nước mưa (rain water)", COL5, 1), num("pH của hydrochloric acid", 2, 1), mc("màu của thuốc tẩy (bleach)", COL5, 4)],
        think: [T("Mỗi ô: tìm cột của bảng màu có cùng màu (hoặc chứa số pH đó), rồi đọc hàng còn lại.", "For each blank: find the column of the chart with that colour (or containing that pH), then read the other row."),
          T("Một màu có thể ứng với nhiều số pH; chọn số nào cũng được miễn nằm trong cột đó.", "One colour can stand for several pH numbers; any number inside that column is fine.")],
        links: [L(5, "5.6", 6), L(5, "5.6", 7), X(8, "8.2")],
        answer: A("Sữa: pH 7, nước mưa: màu cam. Hydrochloric acid: pH từ 1 đến 3 (ví dụ 2). Thuốc tẩy: màu tím.",
          "Milk: pH 7, rain water: orange. Hydrochloric acid: pH 1 to 3 (for example 2). Bleach: purple.",
          "Bài 5.6, ý 7–8: chất chỉ thị vạn năng cho biết chất acid hay kiềm đến mức nào trên thang pH 0–14; Mở rộng 8.2: đỏ → cam → xanh lục (pH 7) → xanh lam → tím. Trên bảng của đề: xanh lục là cột 7, pH 5 nằm trong cột cam, đỏ là cột 1–3, pH 11 nằm trong cột tím.",
          "Lesson 5.6, ideas 7–8: universal indicator shows how acidic or alkaline a substance is on the pH scale 0–14; Going further 8.2: red → orange → green (pH 7) → blue → purple. On the paper's chart: green is the 7 column, pH 5 is in the orange column, red is the 1–3 column and pH 11 is in the purple column.") },
      { id: "b", marks: 1, ask: T("(b) Giải thích vì sao dùng acid có thể nguy hiểm.", "(b) Explain why using acids can be dangerous."),
        think: [T("Nhớ kí hiệu cảnh báo trên chai acid mạnh ở bài 5.5. Acid làm gì với da và mắt?", "Remember the hazard symbol on a bottle of strong acid in lesson 5.5. What does acid do to skin and eyes?")],
        links: [L(5, "5.5", 1), L(5, "5.5", 7)],
        answer: A("Acid có tính ăn mòn: có thể làm bỏng, làm tổn thương da và mắt.", "Acids are corrosive: they can burn or damage your skin and eyes.",
          "Bài 5.5, ý 2: một số acid mạnh có tính ăn mòn, chúng hoà tan da và gây bỏng hoá chất. Chỉ nói «có hại» hay «độc» là chưa đủ — đề muốn chữ «ăn mòn/bỏng».",
          "Lesson 5.5, idea 2: some strong acids are corrosive — they dissolve skin and cause chemical burns. Saying only 'harmful' or 'poisonous' is not enough — the mark wants 'corrosive / burns'."),
        scheme: [P("acid có tính ăn mòn / gây bỏng / làm tổn thương da, mắt", "acids are corrosive / burn / damage skin or eyes", ["corrosive", "burn", "damage", "irritat", "ăn mòn", "bỏng", "tổn thương"])] },
      { id: "c1", marks: 1, stimShows: true,
        stim: [TXT("Michelle đo pH của sữa để ở nhiệt độ phòng trong năm ngày và vẽ đồ thị. Một trục đã được ghi tên.", "Michelle measures the pH of some milk kept at room temperature for five days and draws a graph. One axis is labelled."),
          SVG(MILK_GRAPH, "Đồ thị pH của sữa; trục ngang ở X chưa có tên.", "Graph of the pH of the milk; the horizontal axis at X has no label.")],
        ask: T("(c)(i) Viết tên cho trục ở chỗ X.", "(c)(i) Write the label for the axis at X."),
        fields: [txt("X", "time", ["time in days", "time (days)", "days", "time / days", "thời gian", "số ngày"])],
        think: [T("Trục dọc là đại lượng em đo. Michelle đo pH ấy lặp lại theo cái gì? Các số 0–5 ở trục ngang đếm cái gì?", "The vertical axis is what was measured. What did Michelle measure it again and again over? What do the numbers 0–5 along the bottom count?"),
          T("Tên trục tốt có cả đơn vị.", "A good axis label includes the unit.")],
        links: [L(2, "2.2", 9)],
        answer: A("X: time in days (thời gian, tính bằng ngày).", "X: time in days.",
          "Bài 2.2, ý 10: khi theo dõi một đại lượng thay đổi, thời gian nằm trên trục ngang. Michelle đo pH mỗi ngày trong năm ngày, nên trục ngang là thời gian, đơn vị ngày (không phải giờ hay phút).",
          "Lesson 2.2, idea 10: when we follow something changing, time goes on the horizontal axis. Michelle measured the pH every day for five days, so the horizontal axis is time in days (not hours or minutes).") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Dựa vào đồ thị: pH của sữa thay đổi thế nào qua năm ngày?", "(c)(ii) Use the graph. How does the pH of the milk change over the five days?"),
        think: [T("Đọc pH ở điểm đầu và điểm cuối của đường. Số lớn lên hay nhỏ đi?", "Read the pH at the first and the last point. Does the number go up or down?"),
          T("pH nhỏ đi nghĩa là sữa trở nên thế nào (Mở rộng 5.6)?", "A smaller pH means the milk becomes what (Going further 5.6)?")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("pH giảm dần (từ khoảng 6,5 xuống khoảng 2,5): sữa trở nên có tính acid hơn.", "The pH goes down (from about 6.5 to about 2.5): the milk becomes more acidic.",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid, càng gần 0 càng mạnh. Đường trên đồ thị đi xuống từ 6,5 tới 2,5, nên pH giảm và sữa chua dần (acid hơn).",
          "Going further 5.6: pH below 7 is acidic, the closer to 0 the stronger. The line falls from 6.5 to 2.5, so the pH decreases and the milk turns more acidic."),
        scheme: [P("pH giảm / đi xuống (hoặc: sữa thành acid hơn)", "the pH goes down / decreases (or: the milk becomes more acidic)", ["down", "decrease", "fall", "drop", "lower", "more acidic", "giảm", "xuống", "acid hơn"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "ACBQ2", topic: T("Bốn chất lỏng có tính acid và vỏ trứng", "Four acidic liquids and an egg shell"),
      stim: [TAB("pH của bốn chất lỏng có tính acid", "pH of four acidic liquids", [H("chất lỏng", "acidic liquid"), "pH"],
        [[H("nước bưởi", "grapefruit juice"), "3.1"], ["ethanoic acid", "3.0"], [H("nước chanh có ga", "lemonade"), "4.4"], ["dilute hydrochloric acid", "1.0"]])], items: [
      { id: "a", marks: 1, ask: T("(a) Chất lỏng nào có tính acid yếu nhất?", "(a) Which of these liquids is the least acidic?"),
        fields: [mc("", [T("grapefruit juice", "grapefruit juice"), T("ethanoic acid", "ethanoic acid"), T("lemonade", "lemonade"), T("dilute hydrochloric acid", "dilute hydrochloric acid")], 2)],
        think: [T("Với acid, số pH càng nhỏ thì acid càng mạnh. Vậy acid yếu nhất có pH thế nào: lớn nhất hay nhỏ nhất?", "For acids, the smaller the pH the stronger the acid. So does the least acidic have the biggest or the smallest pH?")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("Lemonade (pH 4,4).", "Lemonade (pH 4.4).",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid, càng gần 0 càng mạnh. Trong bảng, 4,4 là số lớn nhất (xa 0 nhất), nên lemonade là acid yếu nhất.",
          "Going further 5.6: pH below 7 is acidic, the closer to 0 the stronger. In the table 4.4 is the biggest number (furthest from 0), so lemonade is the least acidic.") },
      { id: "b1", marks: 1,
        stim: [TXT("Emilio luộc chín một quả trứng rồi thả vào cốc dilute hydrochloric acid; có bọt khí thoát ra ở vỏ trứng. Vỏ trứng phản ứng hết với acid. Sau hai ngày, pH của chất lỏng trong cốc là 2,5.",
          "Emilio hard-boils an egg and puts it in a beaker of dilute hydrochloric acid; bubbles of gas come off the shell. The shell reacts completely with the acid. After two days the pH of the liquid in the beaker is 2.5.")],
        ask: T("(b)(i) Độ acid của chất lỏng trong cốc đã thay đổi thế nào? Dùng bảng ở trên.", "(b)(i) How did the acidity of the liquid in the beaker change? Use the table above."),
        think: [T("Tìm pH lúc đầu của dilute hydrochloric acid trong bảng, so với 2,5.", "Find the starting pH of dilute hydrochloric acid in the table and compare it with 2.5."),
          T("pH tăng lên thì acid mạnh hơn hay yếu hơn?", "When the pH rises, is the acid stronger or weaker?")],
        links: [X(5, "5.6"), X(8, "8.2")],
        answer: A("Chất lỏng bớt acid đi (acid yếu hơn): pH tăng từ 1,0 lên 2,5.", "It became less acidic (weaker): the pH rose from 1.0 to 2.5.",
          "Mở rộng 5.6: càng gần 0 acid càng mạnh. Acid ban đầu có pH 1,0; sau khi phản ứng với vỏ trứng còn 2,5 — xa 0 hơn, nên acid yếu đi: một phần acid đã bị dùng hết khi phản ứng với vỏ trứng (vỏ trứng chủ yếu là calcium carbonate; Mở rộng 8.2: acid phản ứng với carbonate). Không được viết «trở nên kiềm» hay chỉ «nó tăng lên»: 2,5 vẫn nhỏ hơn 7, và cái tăng là số pH, không phải độ acid.",
          "Going further 5.6: the closer to 0, the stronger the acid. The acid started at pH 1.0 and after reacting with the shell it is 2.5 — further from 0, so it is less acidic: some acid was used up reacting with the shell (egg shell is mostly calcium carbonate; Going further 8.2: acids react with carbonates). Do not write 'became alkaline' or just 'it increased': 2.5 is still below 7, and what went up is the pH number, not the acidity."),
        scheme: [P("acid yếu đi / bớt acid / pH tăng (1,0 → 2,5)", "less acidic / weaker / the pH increased (1.0 → 2.5)", ["less acidic", "weaker", "pH increase", "pH rose", "pH went up", "1.0 to 2.5", "yếu", "bớt", "pH tăng"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Emilio thả một quả trứng luộc khác vào ethanoic acid; vỏ phản ứng hết lâu hơn. Dùng bảng để gợi ý lí do.", "(b)(ii) Emilio puts another hard-boiled egg in ethanoic acid; the shell takes longer to react completely. Use the table to suggest why."),
        think: [T("So pH của ethanoic acid với pH của dilute hydrochloric acid. Acid nào mạnh hơn?", "Compare the pH of ethanoic acid with that of dilute hydrochloric acid. Which acid is stronger?"),
          T("Chỉ chép «pH 3» là chưa đủ: hãy so sánh hai acid.", "Just copying 'pH 3' is not enough: compare the two acids.")],
        links: [X(5, "5.6")],
        answer: A("Ethanoic acid có tính acid yếu hơn hydrochloric acid: pH của nó cao hơn (3,0 so với 1,0).", "Ethanoic acid is less acidic than the hydrochloric acid: it has a higher pH (3.0 compared with 1.0).",
          "Mở rộng 5.6: pH càng gần 0 acid càng mạnh. 3,0 lớn hơn 1,0, nên ethanoic acid yếu hơn (ít acid hơn), vì thế vỏ trứng phản ứng hết chậm hơn. Phải so sánh hai acid — chỉ chép «pH 3» là chưa đủ.",
          "Going further 5.6: the closer the pH is to 0, the stronger the acid. 3.0 is bigger than 1.0, so ethanoic acid is weaker (less acidic), so the shell takes longer to react completely. You must compare the two acids — just copying 'pH 3' is not enough."),
        scheme: [P("ethanoic acid acid yếu hơn / pH cao hơn (3 so với 1)", "ethanoic acid is less acidic / has a higher pH (3 compared with 1)", ["less acidic", "weaker acid", "higher pH", "3 compared", "yếu hơn", "pH cao hơn", "ít acid"])] },
      { id: "c1", marks: 1,
        stim: [TAB("Công thức hoá học của bốn acid", "Chemical formulae of four acids", [H("acid", "acid"), H("công thức", "formula")],
          [["sulfuric acid", "H₂SO₄"], ["hydrochloric acid", "HCl"], ["nitric acid", "HNO₃"], ["ethanoic acid", "CH₃COOH"]])],
        ask: T("(c)(i) Nêu tên nguyên tố có mặt trong cả bốn acid.", "(c)(i) Give the name of the element that is present in all four acids."),
        scheme: [P("hydrogen (viết tên, không chỉ «H»)", "hydrogen (the name, not just 'H')", ["hydrogen", "hiđro", "hidro"])],
        think: [T("Tìm kí hiệu nào xuất hiện trong cả bốn công thức. Mỗi kí hiệu bắt đầu bằng một chữ in hoa.", "Find the symbol that appears in all four formulae. Each symbol starts with a capital letter."),
          T("Đề hỏi tên, không hỏi kí hiệu: đổi kí hiệu đó ra tên nguyên tố (bài 2.5, ý 8).", "The question asks for the name, not the symbol: turn that symbol into the element's name (lesson 2.5, idea 8).")],
        links: [L(2, "2.6", 7), L(2, "2.5", 7), X(8, "8.1")],
        answer: A("Hydrogen (kí hiệu H).", "Hydrogen (symbol H).",
          "Bài 2.6, ý 8: công thức gồm kí hiệu các nguyên tố trong hợp chất. Chữ H có trong H₂SO₄, HCl, HNO₃ và CH₃COOH — đó là hydrogen. Mở rộng 8.1: mọi acid đều chứa hydrogen. Chỉ viết «H» không được điểm vì đề hỏi tên.",
          "Lesson 2.6, idea 8: a formula is made of the symbols of the elements in the compound. H is in H₂SO₄, HCl, HNO₃ and CH₃COOH — that is hydrogen. Going further 8.1: all acids contain hydrogen. Writing just 'H' scores nothing because the name is asked for.") },
      { id: "c2", marks: 2,         ask: T("(c)(ii) Nêu tên hai nguyên tố còn lại có trong sulfuric acid.", "(c)(ii) Give the names of the two other elements present in sulphuric acid."),
        scheme: [P("sulfur (sulphur)", "sulphur (sulfur)", ["sulfur", "sulphur", "lưu huỳnh"]), P("oxygen", "oxygen", ["oxygen", "oxi", "ôxi"])],
        think: [T("Đọc công thức H₂SO₄ từng kí hiệu một. Bỏ kí hiệu đã dùng ở câu (c)(i); còn lại hai kí hiệu nào?", "Read H₂SO₄ symbol by symbol. Leave out the one from (c)(i); which two symbols are left?"),
          T("Đổi từng kí hiệu ra tên (bài 2.5 có bảng 20 nguyên tố đầu tiên).", "Turn each symbol into its name (lesson 2.5 has the first 20 elements).")],
        links: [L(2, "2.6", 7), L(2, "2.5", 7)],
        answer: A("Sulfur (sulphur, S) và oxygen (O).", "Sulphur (sulfur, S) and oxygen (O).",
          "Bài 2.6, ý 8 và bài 2.5, ý 8: mỗi kí hiệu trong công thức là một nguyên tố; S là sulfur, O là oxygen. Đề hỏi tên nên chỉ viết «S», «O» thì không được điểm.",
          "Lesson 2.6, idea 8 and lesson 2.5, idea 8: each symbol in a formula is one element; S is sulphur and O is oxygen. The names are asked for, so writing only 'S' and 'O' scores nothing.") },
      { id: "c3", marks: 1, ask: T("(c)(iii) Công thức HNO₃ (nitric acid) có bao nhiêu nguyên tử?", "(c)(iii) How many atoms are there in the formula HNO₃ (nitric acid)?"),
        fields: [num("", 5)],
        think: [T("Đếm từng kí hiệu. Số nhỏ viết dưới, bên phải một kí hiệu cho biết có mấy nguyên tử của nguyên tố đó; không có số là một.", "Count symbol by symbol. A small number written low after a symbol tells how many atoms of that element; no number means one.")],
        links: [L(2, "2.6", 8)],
        answer: A("5 nguyên tử: 1 H + 1 N + 3 O.", "5 atoms: 1 H + 1 N + 3 O.",
          "Bài 2.6, ý 9: số nhỏ viết dưới bên phải kí hiệu là số nguyên tử của nguyên tố đó, không có số là một. HNO₃: H một, N một, O ba → 1 + 1 + 3 = 5.",
          "Lesson 2.6, idea 9: the small number written low after a symbol is the number of atoms of that element; no number means one. HNO₃: one H, one N, three O → 1 + 1 + 3 = 5.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "ACBQ3", topic: T("Bốn chất rắn hoà tan trong nước cất", "Four substances dissolved in distilled water"),
      stim: [TXT("Paul có bốn chất: citric acid, copper sulfate (copper sulphate), viên thuốc chữa khó tiêu (indigestion tablet) và đường (sugar). Cậu hoà tan 1 g mỗi chất trong 20 cm³ nước cất rồi dùng chất chỉ thị vạn năng (universal indicator) để tìm pH của từng dung dịch.",
        "Paul has four substances: citric acid, copper sulphate, an indigestion tablet and sugar. He dissolves 1 g of each in 20 cm³ of distilled water and uses universal indicator to find the pH of each solution.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Dung dịch đường không làm đổi màu chất chỉ thị vạn năng màu xanh lục. Điều đó cho biết gì về dung dịch đường? Chọn một ô.", "(a)(i) Sugar solution does not change the colour of green universal indicator. What does this tell you about sugar solution? Tick one box."),
        fields: [mc("", [T("Nó là acid.", "It is an acid."), T("Nó là kiềm.", "It is an alkali."), T("Nó trung tính.", "It is neutral."), T("Nó có vị ngọt.", "It is sweet.")], 2)],
        think: [T("Chất chỉ thị vạn năng có màu xanh lục ở pH bao nhiêu? Chất nào giữ nguyên màu đó?", "At what pH is universal indicator green? What kind of substance leaves it that colour?"),
          T("Một ô đúng về đường nhưng không phải điều chất chỉ thị cho biết.", "One box is true of sugar but is not something an indicator can tell you.")],
        links: [X(8, "8.2"), L(5, "5.6", 6)],
        answer: A("Nó trung tính (pH 7).", "It is neutral (pH 7).",
          "Mở rộng 8.2: chất chỉ thị vạn năng xanh lục ở pH 7 (trung tính). Chất chỉ thị vẫn xanh lục nghĩa là dung dịch đường không acid, không kiềm. Vị ngọt thì chất chỉ thị không đo được.",
          "Going further 8.2: universal indicator is green at pH 7 (neutral). If the indicator stays green the sugar solution is neither acidic nor alkaline. Sweetness is not something an indicator measures.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Gợi ý pH của dung dịch citric acid.", "(a)(ii) Suggest the pH of citric acid."),
        think: [T("Citric acid là một acid. Acid nằm ở phía nào của số 7 trên thang pH?", "Citric acid is an acid. On which side of 7 do acids sit on the pH scale?")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("Một số nhỏ hơn 7, ví dụ pH 3.", "Any number less than 7, for example pH 3.",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid. Citric acid là acid nên pH của nó là bất kì số nào dưới 7 (nước chanh khoảng 2–3).",
          "Going further 5.6: a pH below 7 is acidic. Citric acid is an acid, so its pH is any number below 7 (lemon juice is about 2–3)."),
        scheme: [P("một số pH nhỏ hơn 7 (0 đến 6)", "a pH number less than 7 (0 to 6)", ["pH 2", "pH 3", "pH 4", "pH 5", "pH 6", "less than 7", "below 7", "nhỏ hơn 7", "dưới 7"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Viên thuốc chữa khó tiêu trung hoà acid trong dạ dày. Điều đó cho biết gì về viên thuốc?", "(a)(iii) Indigestion tablets neutralise acid in the stomach. What does this tell you about indigestion tablets?"),
        think: [T("Loại chất nào triệt tiêu được acid (bài 8.2, ý 1)?", "What kind of substance cancels out an acid (lesson 8.2, idea 1)?")],
        links: [L(8, "8.2", 7), L(8, "8.2", 0), X(8, "8.3")],
        answer: A("Viên thuốc có tính kiềm (là một kiềm/base), pH trên 7; nó phản ứng với acid.", "They are alkaline (an alkali / a base), with a pH above 7; they react with the acid.",
          "Bài 8.2, ý 8: quá nhiều acid trong dạ dày gây khó tiêu, chữa bằng thuốc có tính kiềm; ý 1: acid và kiềm triệt tiêu nhau. Mở rộng 8.3: thuốc kháng acid chứa chất có tính kiềm.",
          "Lesson 8.2, idea 8: too much stomach acid causes indigestion and is treated with an alkaline remedy; idea 1: acids and alkalis cancel each other out. Going further 8.3: antacids contain alkaline substances."),
        scheme: [P("chúng có tính kiềm / là kiềm (base) / pH trên 7 / phản ứng với acid", "they are alkaline / an alkali (base) / pH above 7 / react with the acid", ["alkali", "alkaline", "base", "above 7", "react", "kiềm", "bazơ", "trên 7"])] },
      { id: "b", marks: 3, stim: [SVG(FLOW, "Sơ đồ phân loại trên đề; bốn ô trống được đánh số 1–4.", "The paper's flow chart; the four empty boxes are numbered 1–4.")],
        ask: T("(b) Điền tên chất vào bốn ô của sơ đồ (citric acid, copper sulfate, indigestion tablet, sugar).", "(b) Complete the flow chart with the names of the four substances."),
        fields: [mc("ô 1 / box 1", ["citric acid", "copper sulfate", "indigestion tablet", "sugar"], 1), mc("ô 2 / box 2", ["citric acid", "copper sulfate", "indigestion tablet", "sugar"], 0),
          mc("ô 3 / box 3", ["citric acid", "copper sulfate", "indigestion tablet", "sugar"], 2), mc("ô 4 / box 4", ["citric acid", "copper sulfate", "indigestion tablet", "sugar"], 3)],
        think: [T("Câu đầu hỏi về dung dịch màu xanh lam. Chất nào trong bốn chất tạo dung dịch xanh lam (bài 8.4, ý 8)?", "The first question asks about a blue solution. Which of the four makes a blue solution (lesson 8.4, idea 8)?"),
          T("Với ba chất còn lại: chất nào làm chất chỉ thị đỏ (acid), chất nào làm xanh lam (kiềm), chất nào không làm đổi màu? Dùng câu (a).", "For the other three: which turns the indicator red (acid), which blue (alkali), which leaves it unchanged? Use part (a).")],
        links: [L(8, "8.4", 7), X(8, "8.2"), L(8, "8.2", 7)],
        answer: A("Ô 1: copper sulfate. Ô 2: citric acid. Ô 3: indigestion tablet. Ô 4: sugar.", "Box 1: copper sulphate. Box 2: citric acid. Box 3: indigestion tablet. Box 4: sugar.",
          "Bài 8.4, ý 8: copper sulfate tạo dung dịch màu xanh lam → ô 1. Mở rộng 8.2: acid làm chất chỉ thị vạn năng đỏ → citric acid (ô 2); kiềm làm xanh lam → viên thuốc chữa khó tiêu, có tính kiềm (bài 8.2, ý 8) → ô 3; đường trung tính, không đổi màu → ô 4.",
          "Lesson 8.4, idea 8: copper sulphate makes a blue solution → box 1. Going further 8.2: acids turn universal indicator red → citric acid (box 2); alkalis turn it blue → the indigestion tablet, which is alkaline (lesson 8.2, idea 8) → box 3; sugar is neutral and changes nothing → box 4.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "ACBQ4", topic: T("Nước bắp cải tím làm chất chỉ thị", "Purple cabbage water as an indicator"),
      stim: [TXT("Sharna đun bắp cải tím trong nước; nước bắp cải chuyển màu tím. Sau đó cô trộn nước bắp cải với vài chất lỏng khác và ghi màu vào bảng.",
        "Sharna boils some red cabbage in water; the cabbage water turns purple. Then she mixes the cabbage water with other liquids and records the colours in a table."),
        TAB("Bảng của Sharna", "Sharna's table", ["", H("màu nước bắp cải khi trộn", "colour of cabbage water mixed with liquid"), H("chất lỏng acid, kiềm hay trung tính?", "is the liquid acidic, alkaline or neutral?")],
          [[H("chất lỏng 1", "liquid 1"), "red", "acidic"], [H("chất lỏng 2", "liquid 2"), "blue", "alkaline"], [H("chất lỏng 3", "liquid 3"), "purple", "neutral"]])], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Sharna tách các mẩu bắp cải ra khỏi nước bắp cải. Cô dùng cách nào?", "(a)(i) Sharna separates the pieces of cabbage from the cabbage water. Which method does she use?"),
        fields: [mc("", ["chromatography", "filtration", "condensation", "freezing"], 1)],
        think: [T("Mẩu bắp cải là chất rắn không tan, nước bắp cải là chất lỏng. Cách nào giữ chất rắn lại, cho chất lỏng chảy qua (bài 5.4)?", "Cabbage pieces are an insoluble solid and the cabbage water is a liquid. Which method holds the solid back and lets the liquid through (lesson 5.4)?")],
        links: [L(5, "5.4", 6), X(5, "5.4")],
        answer: A("Filtration (lọc).", "Filtration.",
          "Bài 5.4, ý 7: lọc hỗn hợp qua giấy lọc; Mở rộng 5.4: chất rắn to, không tan bị giấy lọc giữ lại, chất lỏng chảy qua. Mẩu bắp cải là chất rắn, nên lọc tách được chúng.",
          "Lesson 5.4, idea 7: filter the mixture through filter paper; Going further 5.4: big insoluble bits are trapped by the filter paper and the liquid runs through. The cabbage pieces are solid, so filtration separates them.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Sharna muốn biết nước bắp cải tím có chứa nhiều hơn một chất có màu không. Cô dùng cách nào?", "(a)(ii) Sharna wants to find out if the purple cabbage water contains more than one coloured substance. Which method does she use?"),
        fields: [mc("", ["chromatography", "filtration", "condensation", "freezing"], 0)],
        think: [T("Cách nào tách các chất màu trong mực thành những vết riêng trên giấy (Mở rộng 5.4)?", "Which method separates the dyes in an ink into separate spots on paper (Going further 5.4)?")],
        links: [X(5, "5.4")],
        answer: A("Chromatography (sắc kí).", "Chromatography.",
          "Mở rộng 5.4: sắc kí giấy tách các chất màu thành các vết riêng; một vết là một chất màu. Nếu nước bắp cải cho nhiều vết thì nó chứa nhiều chất màu.",
          "Going further 5.4: paper chromatography separates coloured substances into separate spots; one spot is one dye. If the cabbage water gives several spots, it contains several coloured substances.") },
      { id: "b1", marks: 1, stimShows: true, ask: T("(b)(i) Trộn nước bắp cải với nước rửa bát không màu, hỗn hợp có màu xanh lam. Điều đó cho biết gì về nước rửa bát?", "(b)(i) Cabbage water mixed with colourless washing-up liquid turns blue. What does this tell you about the washing-up liquid?"),
        fields: [txt("", "alkaline", ["alkali", "an alkali", "it is alkaline", "kiềm", "có tính kiềm"])],
        think: [T("Tìm hàng có màu xanh lam trong bảng của Sharna rồi đọc cột cuối.", "Find the row with blue in Sharna's table and read the last column.")],
        links: [L(5, "5.6", 0), L(5, "5.6", 1)],
        answer: A("Nước rửa bát có tính kiềm (alkaline).", "The washing-up liquid is alkaline.",
          "Bài 5.6, ý 1–2: chất chỉ thị (như nước bắp cải tím) đổi màu khác nhau trong acid, nước và kiềm. Chú ý: màu của nước bắp cải tuỳ cách pha, nên mỗi nguồn ghi hơi khác — bài 5.6 ghi xanh lam trong nước, vàng trong kiềm, còn bảng của đề ghi tím là trung tính, xanh lam là kiềm. Làm bài thì dùng đúng bảng của đề: xanh lam ứng với chất lỏng có tính kiềm.",
          "Lesson 5.6, ideas 1–2: an indicator (such as red cabbage water) shows different colours in acids, water and alkalis. Careful: the colours of cabbage water depend on how it is made, so sources differ — lesson 5.6 says blue in water and yellow in alkalis, but the paper's table says purple is neutral and blue is alkaline. In the exam, use the paper's own table: blue goes with an alkaline liquid.") },
      { id: "b2", marks: 1, stimShows: true, ask: T("(b)(ii) Sharna trộn nước bắp cải với nước chanh. Nước chanh có tính acid. Hỗn hợp có màu gì?", "(b)(ii) Sharna mixes cabbage water with lemon juice, which is acidic. What colour is the mixture?"),
        fields: [txt("", "red", ["đỏ", "màu đỏ"])],
        think: [T("Đọc bảng theo chiều ngược lại: tìm hàng ghi «acidic» rồi xem cột màu.", "Read the table the other way round: find the row that says 'acidic' and look at its colour.")],
        links: [L(5, "5.6", 1), L(5, "5.6", 0)],
        answer: A("Màu đỏ (red).", "Red (the mixture turns red).",
          "Bảng của Sharna (in trên đề): acidic → red. Bài 5.6, ý 2 cũng cho nước bắp cải tím đỏ trong acid. (Với nước và kiềm thì bài học và đề ghi màu khác nhau; làm bài luôn đọc bảng của đề.)",
          "Sharna's table (printed on the paper): acidic → red. Lesson 5.6, idea 2 also says red cabbage water is red in acids. (For water and alkalis the lesson and the paper give different colours; in the exam always read the paper's table.)") },
      { id: "c", marks: 1, ask: T("(c) Chất đổi màu khi trộn với acid hoặc kiềm gọi là gì? Chọn một ô.", "(c) What is the name of a chemical which changes colour when mixed with acids or alkalis? Tick one box."),
        fields: [mc("", ["filtrate", "indicator", "non-metal", "solution"], 1)],
        think: [T("Nước bắp cải ở câu này làm đúng việc đó. Bài 5.6 gọi loại chất như vậy là gì?", "The cabbage water in this question does exactly that. What does lesson 5.6 call such a substance?")],
        links: [L(5, "5.6", 0)],
        answer: A("Indicator (chất chỉ thị).", "An indicator.",
          "Bài 5.6, ý 1: vài giọt chất chỉ thị giúp phân biệt nước, acid và kiềm vì nó đổi màu.",
          "Lesson 5.6, idea 1: a few drops of indicator tell water, acids and alkalis apart because it changes colour.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "ACBQ5", topic: T("Đo pH bằng đầu dò và magnesium trong hai acid", "A pH probe and magnesium in two acids"),
      stim: [TXT("Molly dùng một cảm biến pH (pH probe): cô nhúng đầu dò vào từng chất lỏng và ghi số pH vào bảng.", "Molly uses a pH sensor: she dips the probe into each liquid and records the pH value in a table."),
        TAB("Bảng của Molly", "Molly's table", [H("chất lỏng", "liquid"), H("pH", "pH value")],
          [[H("cồn", "alcohol"), "7"], ["dilute hydrochloric acid", "2"], [H("nước cất", "distilled water"), "7"], [H("giấm", "vinegar"), "3"], ["sodium hydroxide solution", "11"]])], items: [
      { id: "a", marks: 2, ask: T("(a) Với mỗi chất lỏng, chọn: có tính acid, trung tính hay có tính kiềm. (Dilute hydrochloric acid đã được làm mẫu: acid.)", "(a) For each liquid choose acidic, neutral or alkaline. (Dilute hydrochloric acid is done for you: acidic.)"),
        fields: [mc("alcohol (pH 7)", ACN, 1), mc("distilled water (pH 7)", ACN, 1), mc("vinegar (pH 3)", ACN, 0), mc("sodium hydroxide solution (pH 11)", ACN, 2)],
        think: [T("Chỉ cần so mỗi số pH với 7: nhỏ hơn, bằng, hay lớn hơn?", "Just compare each pH number with 7: smaller, equal or bigger?")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("Alcohol: trung tính. Distilled water: trung tính. Vinegar: acid. Sodium hydroxide solution: kiềm.", "Alcohol: neutral. Distilled water: neutral. Vinegar: acidic. Sodium hydroxide solution: alkaline.",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid, pH = 7 là trung tính, pH lớn hơn 7 là kiềm. 7 → trung tính (hai chất), 3 → acid, 11 → kiềm.",
          "Going further 5.6: pH below 7 is acidic, pH 7 is neutral, pH above 7 is alkaline. 7 → neutral (two liquids), 3 → acidic, 11 → alkaline.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Giữa hai lần đo, Molly nhúng đầu dò vào nước cất. Vì sao?", "(b)(i) Between each test Molly dips the probe into distilled water. Why?"),
        think: [T("Sau khi nhúng vào giấm, đầu dò còn dính gì? Nếu nhúng thẳng sang chất lỏng sau thì sao?", "After the vinegar, what is still on the probe? What if it goes straight into the next liquid?")],
        links: [X(5, "5.6")],
        answer: A("Để rửa sạch đầu dò, không để chất lỏng trước lẫn vào chất lỏng sau, nhờ đó số đo chính xác (nước cất trung tính nên không làm sai số).", "To clean (rinse) the probe so one liquid does not contaminate the next, giving an accurate reading (distilled water is neutral, so it does not upset the reading).",
          "Chất lỏng cũ dính trên đầu dò sẽ lẫn vào chất lỏng mới và làm sai số pH đo được. Nước cất trung tính, pH 7 (Mở rộng 5.6), nên rửa sạch đầu dò mà không làm đổi pH. Chỉ viết «để thí nghiệm công bằng» thì không được điểm — phải nói rửa sạch / tránh lẫn chất.",
          "Liquid left on the probe would mix into the next liquid and spoil its pH reading. Distilled water is neutral, pH 7 (Going further 5.6), so it cleans the probe without changing the pH. Writing only 'to make it a fair test' scores nothing — say clean / stop contamination."),
        scheme: [P("để rửa sạch đầu dò / tránh lẫn chất / để số đo chính xác", "to clean the probe / stop contamination or mixing / for an accurate reading", ["clean", "rinse", "wash", "contaminat", "mix", "accurate", "rửa", "sạch", "lẫn", "chính xác"])] },
      { id: "b2", marks: 1, stimShows: true, ask: T("(b)(ii) Chất lỏng nào khác trong bảng cũng dùng được giữa các lần đo, có cùng tác dụng như nước cất?", "(b)(ii) Which other liquid in the table could Molly use between tests to have the same effect as distilled water?"),
        fields: [txt("", "alcohol", ["ethanol", "the alcohol"])],
        think: [T("Nước cất có pH bao nhiêu? Chất lỏng nào khác trong bảng có đúng số pH đó?", "What is the pH of distilled water? Which other liquid in the table has exactly that pH?")],
        links: [X(5, "5.6")],
        answer: A("Alcohol (pH 7, trung tính).", "Alcohol (pH 7, neutral).",
          "Mở rộng 5.6: pH 7 là trung tính. Trong bảng chỉ còn một chất lỏng nữa có pH 7, nên nó trung tính như nước cất và rửa đầu dò mà không làm đổi pH.",
          "Going further 5.6: pH 7 is neutral. Only one other liquid in the table has pH 7, so it is neutral like distilled water and can rinse the probe without changing the pH.") },
      { id: "c1", marks: 1,
        stim: [TXT("Molly cho một mẩu magnesium vào ống nghiệm chứa 20 cm³ giấm, và một mẩu magnesium khác vào ống nghiệm chứa 20 cm³ dilute hydrochloric acid.", "Molly puts a piece of magnesium into a test tube with 20 cm³ of vinegar, and another piece into a test tube with 20 cm³ of dilute hydrochloric acid.")],
        ask: T("(c)(i) Molly đoán magnesium phản ứng mạnh hơn với hydrochloric acid. Thông tin nào trong bảng khiến cô nghĩ vậy?", "(c)(i) Molly thinks magnesium will react more vigorously with the hydrochloric acid. What information in the table made her think this?"),
        think: [T("So pH của hai acid trong bảng. Acid nào mạnh hơn?", "Compare the pH of the two acids in the table. Which acid is stronger?")],
        links: [X(5, "5.6"), X(8, "8.1")],
        answer: A("Hydrochloric acid có pH thấp hơn (2 so với 3) nên có tính acid mạnh hơn giấm.", "Hydrochloric acid has a lower pH (2 compared with 3), so it is more acidic than vinegar.",
          "Mở rộng 5.6: pH càng gần 0 acid càng mạnh. pH 2 < pH 3 nên hydrochloric acid mạnh hơn; acid mạnh hơn thì kim loại phản ứng mạnh hơn.",
          "Going further 5.6: the closer the pH is to 0, the stronger the acid. pH 2 < pH 3, so hydrochloric acid is stronger, and a metal reacts more vigorously with a stronger acid."),
        scheme: [P("hydrochloric acid có pH thấp hơn / acid mạnh hơn", "hydrochloric acid has a lower pH / is more acidic", ["lower pH", "more acidic", "stronger", "pH 2", "pH thấp", "mạnh hơn"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Làm sao Molly biết phản ứng với hydrochloric acid mạnh hơn phản ứng với giấm?", "(c)(ii) How could Molly tell that the reaction with hydrochloric acid is more vigorous than with vinegar?"),
        think: [T("Khi magnesium gặp acid, em thấy gì trong ống nghiệm (bài 8.4, ý 2)? Phản ứng mạnh hơn thì dấu hiệu đó thay đổi ra sao?", "When magnesium meets acid, what do you see in the tube (lesson 8.4, idea 2)? How does that sign change when the reaction is more vigorous?"),
          T("Còn dấu hiệu khác: ống nghiệm nóng lên, mẩu kim loại nhỏ dần.", "There are other signs too: the tube warms up, the metal gets smaller.")],
        links: [L(8, "8.4", 1), L(8, "8.4", 8), X(8, "8.3")],
        answer: A("Có nhiều bọt khí hơn / sủi bọt nhanh hơn (hoặc: ống nóng lên nhiều hơn, magnesium hết nhanh hơn).", "More bubbles, or bubbles given off faster (or: a bigger temperature rise, the magnesium is used up faster).",
          "Bài 8.4, ý 2: magnesium với acid sinh bọt khí; ý 9: phản ứng toả nhiệt. Mở rộng 8.3: khí sinh ra càng nhanh, nhiệt độ tăng càng nhiều thì phản ứng càng mạnh.",
          "Lesson 8.4, idea 2: magnesium and acid give bubbles of gas; idea 9: the reaction gives out heat. Going further 8.3: the faster the gas comes off and the bigger the temperature rise, the more vigorous the reaction."),
        scheme: [P("nhiều bọt hơn / sủi nhanh hơn / nóng hơn / magnesium hết nhanh hơn", "more bubbles / faster fizzing / hotter / magnesium used up faster", ["bubble", "fizz", "faster", "hotter", "temperature", "used up", "bọt", "sủi", "nóng", "nhanh"])] },
      { id: "d1", marks: 2,         ask: T("(d)(i) Hoàn thành phương trình chữ: magnesium + hydrochloric acid → … + …", "(d)(i) Complete the word equation: magnesium + hydrochloric acid → … + …"),
        scheme: [P("magnesium chloride", "magnesium chloride", ["magnesium chloride"]), P("hydrogen", "hydrogen", ["hydrogen", "hiđro", "hidro", "h2"])],
        think: [T("Kim loại + acid → muối + một chất khí (Mở rộng 8.1). Muối tạo từ hydrochloric acid có đuôi gì?", "Metal + acid → a salt + a gas (Going further 8.1). What ending does a salt from hydrochloric acid have?"),
          T("Khí sinh ra cháy với tiếng «pốp» nhỏ (bài 8.1, ý 11).", "The gas burns with a small 'pop' (lesson 8.1, idea 11).")],
        links: [X(8, "8.1"), X(8, "8.3"), L(8, "8.1", 10)],
        answer: A("magnesium + hydrochloric acid → magnesium chloride + hydrogen", "magnesium + hydrochloric acid → magnesium chloride + hydrogen",
          "Mở rộng 8.1: kim loại + acid → muối + hydrogen; Mở rộng 8.3 cho đúng ví dụ này. Muối của hydrochloric acid là muối chloride, kim loại đứng trước: magnesium chloride; khí là hydrogen (bài 8.1, ý 10–11).",
          "Going further 8.1: metal + acid → salt + hydrogen; Going further 8.3 gives exactly this example. Salts of hydrochloric acid are chlorides, with the metal first: magnesium chloride; the gas is hydrogen (lesson 8.1, ideas 10–11).") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Một lúc sau phản ứng dừng lại. Vì sao?", "(d)(ii) After some time the reaction stopped. Why?"),
        think: [T("Một phản ứng cần cả hai chất phản ứng. Điều gì xảy ra khi một chất không còn nữa (bài 8.4, ý 7)?", "A reaction needs both reactants. What happens when one of them has run out (lesson 8.4, idea 7)?")],
        links: [L(8, "8.4", 6), L(8, "8.1", 3)],
        answer: A("Một chất phản ứng đã dùng hết: hết acid hoặc hết magnesium.", "One of the reactants was used up: the acid or the magnesium ran out.",
          "Bài 8.4, ý 7: chất phản ứng «biến mất» vì bị dùng hết trong phản ứng; bài 8.1, ý 4: chất phản ứng biến thành sản phẩm. Hết một chất phản ứng thì phản ứng dừng. (Viết «magnesium đã tan» không được điểm.)",
          "Lesson 8.4, idea 7: a reactant 'disappears' because it is used up; lesson 8.1, idea 4: reactants turn into products. When one reactant runs out the reaction stops. ('The magnesium dissolved' does not score.)"),
        scheme: [P("một chất phản ứng đã hết (acid hoặc magnesium bị dùng hết)", "a reactant was used up (the acid or the magnesium ran out)", ["used up", "ran out", "no more", "all gone", "complete", "hết", "dùng hết"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "ACBQ6", topic: T("Thử các chất lỏng trong nhà bằng chất chỉ thị", "Testing household liquids with an indicator"),
      stim: [UI_TABLE1, TAB("Bảng 2: kết quả của Ramy", "Table 2: Ramy's results", [H("chất lỏng", "liquid"), H("màu chất chỉ thị", "colour of indicator solution")],
        [[H("sữa", "milk"), "green"], ["lemonade", "orange"], [H("nước", "water"), "green"], [H("nước hoa quả", "fruit juice"), "red"], [H("nước rửa bát", "washing-up liquid"), "blue"]])], stimShows: true, items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nêu tên một chất lỏng có tính acid trong bảng 2.", "(a)(i) Give the name of one acidic liquid in table 2."),
        fields: [txt("", "lemonade", ["fruit juice", "juice", "nước hoa quả", "nước trái cây", "nước chanh có ga"])],
        think: [T("Bảng 1: ba màu nào nằm dưới chữ «acidic»? Tìm chất lỏng có một trong các màu đó ở bảng 2.", "Table 1: which three colours are under 'acidic'? Find a liquid in table 2 with one of those colours.")],
        links: [X(8, "8.2"), L(5, "5.6", 6)],
        answer: A("Lemonade (hoặc fruit juice).", "Lemonade (or fruit juice).",
          "Mở rộng 8.2: chất chỉ thị vạn năng đỏ, cam, vàng trong acid. Bảng 2: lemonade màu cam, fruit juice màu đỏ → cả hai có tính acid.",
          "Going further 8.2: universal indicator is red, orange or yellow in acids. Table 2: lemonade is orange and fruit juice is red → both are acidic.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nêu tên một chất lỏng trung tính trong bảng 2.", "(a)(ii) Give the name of one neutral liquid in table 2."),
        fields: [txt("", "milk", ["water", "sữa", "nước"])],
        think: [T("Trong bảng 1, chỉ một màu nằm dưới chữ «neutral». Chất lỏng nào ở bảng 2 có màu đó?", "In table 1 only one colour is under 'neutral'. Which liquid in table 2 has it?")],
        links: [X(8, "8.2"), L(5, "5.6", 2)],
        answer: A("Milk (hoặc water).", "Milk (or water).",
          "Mở rộng 8.2: chất chỉ thị vạn năng xanh lục ở pH 7, trung tính. Bảng 2: sữa và nước đều xanh lục.",
          "Going further 8.2: universal indicator is green at pH 7, neutral. Table 2: milk and water are both green.") },
      { id: "b1", marks: 1, stim: [TXT("Ramy hoà tan bột nở (bicarbonate of soda) trong nước cất, được một dung dịch có tính kiềm.", "Ramy dissolves some bicarbonate of soda in distilled water. This makes an alkaline solution.")],
        ask: T("(b)(i) Ramy nhỏ chất chỉ thị vào dung dịch có tính kiềm này. Gợi ý màu của chất chỉ thị. Dùng bảng 1.", "(b)(i) Ramy adds the indicator to this alkaline solution. Suggest what colour it becomes. Use table 1."),
        fields: [txt("", "blue", ["dark blue", "purple", "xanh lam", "xanh dương", "màu tím", "xanh lam đậm"])],
        think: [T("Nhìn phía bên phải bảng 1, dưới chữ «alkaline». Màu nào cũng được, miễn nằm ở phía đó.", "Look at the right of table 1, under 'alkaline'. Any colour on that side is fine.")],
        links: [X(8, "8.2"), L(5, "5.6", 6)],
        answer: A("Xanh lam (blue) — hoặc xanh lam đậm, tím.", "Blue (or dark blue, or purple).",
          "Mở rộng 8.2: trong kiềm, chất chỉ thị vạn năng chuyển xanh lam (kiềm yếu) tới tím (kiềm mạnh). Bảng 1 xếp blue, dark blue, purple dưới «alkaline».",
          "Going further 8.2: in alkalis universal indicator goes blue (weak alkali) to purple (strong alkali). Table 1 puts blue, dark blue and purple under 'alkaline'.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Ramy cho nước chanh vào dung dịch bột nở. Làm sao cậu biết có chất khí sinh ra?", "(b)(ii) Ramy adds lemon juice to the bicarbonate of soda solution. How could he tell that a gas was produced?"),
        think: [T("Khí sinh ra bên trong chất lỏng trông như thế nào? Nhớ bột nở với giấm ở bài 8.4.", "What does a gas being made inside a liquid look like? Remember baking powder with vinegar in lesson 8.4.")],
        links: [L(8, "8.4", 2)],
        answer: A("Có bọt khí / sủi bọt.", "It bubbled / fizzed (bubbles were formed).",
          "Bài 8.4, ý 3: bột nở với giấm sinh khí carbon dioxide, thấy sủi bọt. Nước chanh cũng là acid nên phản ứng giống vậy.",
          "Lesson 8.4, idea 3: baking powder with vinegar gives off carbon dioxide gas, which you see as bubbles (fizzing). Lemon juice is an acid too, so it reacts the same way."),
        scheme: [P("có bọt khí / sủi bọt", "bubbles / fizzing / effervescence", ["bubble", "fizz", "effervesc", "bọt", "sủi"])] },
      { id: "c", marks: 1, ask: T("(c) Ramy trộn một acid với một kiềm; chất chỉ thị chuyển xanh lục. Phản ứng giữa acid và kiềm gọi là gì? Chọn một ô.", "(c) Ramy mixes an acid with an alkali and the indicator turns green. What is the reaction between an acid and an alkali called? Tick one box."),
        fields: [mc("", ["condensation", "crystallisation", "evaporation", "neutralisation"], 3)],
        think: [T("Màu xanh lục nghĩa là hỗn hợp đã trung tính. Ba ô kia là tên của sự chuyển thể hay cách tách chất, không phải phản ứng giữa acid và kiềm.", "Green means the mixture is now neutral. Three of the boxes are changes of state or ways of separating, not a reaction between an acid and an alkali.")],
        links: [{ unit: 8, sec: "8.2", idea: 0, quiet: true }],
        answer: A("Neutralisation (phản ứng trung hoà).", "Neutralisation.",
          "Bài 8.2, ý 1: acid và kiềm triệt tiêu nhau, tạo dung dịch trung tính — đó là phản ứng trung hoà. Chất chỉ thị xanh lục cho thấy dung dịch đã trung tính.",
          "Lesson 8.2, idea 1: an acid and an alkali cancel each other out and make a neutral solution — that is neutralisation. The green indicator shows the solution is now neutral.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "ACBQ7", topic: T("pH trong miệng khi ăn", "The pH in the mouth during a meal"),
      stim: [TAB("Thang pH trên đề", "The pH scale on the paper", ["", "1–6", "7", "8–14"], [[H("loại", "type"), "acidic", "neutral", "alkaline"]]),
        SVG(MOUTH_GRAPH, "Đồ thị pH của chất lỏng trong miệng Barry trong bữa ăn.", "Graph of the pH of the liquid in Barry's mouth during a meal.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Dùng đồ thị: pH của chất lỏng trong miệng Barry trước khi ăn là bao nhiêu?", "(a)(i) Use the graph to give the pH of the liquid in Barry's mouth before he started to eat."),
        fields: [num("pH", 7)],
        think: [T("«Trước khi ăn» là phần bên trái của mũi tên «Barry started to eat». Đường nằm ngang ở vạch nào của trục pH?", "'Before eating' is the part left of the arrow 'Barry started to eat'. Which line of the pH axis is the flat part on?")],
        links: [L(5, "5.6", 7), L(2, "2.2", 9)],
        answer: A("pH 7 (phần đường nằm ngang).", "pH 7 (the flat part of the line).",
          "Bài 2.2, ý 10: đọc đồ thị theo trục. Phần đường nằm ngang trước mũi tên ở đúng vạch 7 của trục pH (bài 5.6, ý 8: thang pH 0–14).",
          "Lesson 2.2, idea 10: read a graph along its axes. The flat part before the arrow is exactly on the 7 line of the pH axis (lesson 5.6, idea 8: the pH scale 0–14).") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Số pH này cho biết gì về chất lỏng trong miệng trước khi ăn? Chọn một ô.", "(a)(ii) What does this pH tell you about the liquid in his mouth before he ate? Tick one box."),
        fields: [mc("", [T("Có tính acid.", "It was acidic."), T("Có tính kiềm.", "It was alkaline."), T("Không màu.", "It was colourless."), T("Trung tính.", "It was neutral.")], 3)],
        think: [T("Đặt số em vừa đọc lên thang pH ở trên đề: nó nằm dưới chữ nào?", "Put the number you just read on the paper's pH scale: which word is above it?")],
        links: [X(5, "5.6")],
        answer: A("Trung tính (It was neutral).", "It was neutral.",
          "Mở rộng 5.6: pH = 7 là trung tính. Chất lỏng trong miệng trước khi ăn có pH 7.",
          "Going further 5.6: pH 7 is neutral. The liquid in the mouth before eating had pH 7.") },
      { id: "b", marks: 1, ask: T("(b) pH của chất lỏng trong miệng thay đổi thế nào khi Barry ăn?", "(b) What happened to the pH of the liquid in Barry's mouth as he ate the meal?"),
        think: [T("Sau mũi tên, đường đi lên hay đi xuống? Dừng lại ở khoảng bao nhiêu?", "After the arrow, does the line go up or down? Where does it level off?"),
          T("Số pH nhỏ hơn 7 thì chất lỏng thuộc loại nào?", "A pH below 7 means what kind of liquid?")],
        links: [L(8, "8.2", 8), X(5, "5.6")],
        answer: A("pH giảm (từ 7 xuống khoảng 5): miệng trở nên có tính acid.", "The pH went down (from 7 to about 5): the mouth became acidic.",
          "Bài 8.2, ý 9: vi khuẩn trong miệng tạo ra acid. Đồ thị đi xuống từ 7 tới khoảng 5; Mở rộng 5.6: dưới 7 là acid.",
          "Lesson 8.2, idea 9: bacteria in the mouth make acid. The graph falls from 7 to about 5; Going further 5.6: below 7 is acidic."),
        scheme: [P("pH giảm / xuống khoảng 5 / trở nên acid", "the pH decreased / dropped to about 5 / became acidic", ["decrease", "down", "drop", "fell", "lower", "acidic", "giảm", "xuống", "acid"])] },
      { id: "c", marks: 1, ask: T("(c) Sau bữa ăn Barry nhai một loại kẹo cao su trung hoà chất lỏng trong miệng. Loại chất nào trung hoà được acid? Chọn một ô.", "(c) After each meal Barry chews a gum that neutralises the liquid in his mouth. What type of substance neutralises an acid? Tick one box."),
        fields: [mc("", [T("một acid", "an acid"), T("một kiềm", "an alkali"), T("một chất chỉ thị", "an indicator"), T("một chất rắn", "a solid")], 1)],
        think: [T("Acid và chất nào là hai thứ đối nghịch, triệt tiêu nhau (bài 5.5 và 8.2)?", "Acids and what are opposites that cancel each other out (lessons 5.5 and 8.2)?")],
        links: [L(8, "8.2", 0), L(8, "8.2", 8), L(5, "5.5", 5)],
        answer: A("Một kiềm (an alkali).", "An alkali.",
          "Bài 8.2, ý 1: acid và kiềm triệt tiêu nhau (trung hoà); ý 9: kem đánh răng chứa kiềm để trung hoà acid trong miệng. Kẹo cao su này làm cùng việc đó.",
          "Lesson 8.2, idea 1: acids and alkalis cancel each other out (neutralisation); idea 9: toothpaste contains an alkali to neutralise acid in the mouth. The gum does the same job.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "ACBQ8", topic: T("Đá vôi bị acid trong đất ăn mòn", "Limestone worn away by acids in soil"),
      stim: [TXT("Đá vôi (limestone) chủ yếu là calcium carbonate. Nó bị acid trong không khí hoặc trong đất làm phong hoá (ăn mòn dần).", "Limestone is mainly calcium carbonate. It is weathered by acids in the air or in soil.")], items: [
      { id: "a", marks: 1, ask: T("(a) Hoàn thành phương trình chữ: calcium carbonate + hydrochloric acid → … + carbon dioxide + water", "(a) Complete the word equation: calcium carbonate + hydrochloric acid → … + carbon dioxide + water"),
        fields: [txt("", "calcium chloride")],
        think: [T("Acid + carbonate → muối + nước + carbon dioxide. Ô trống là muối.", "Acid + carbonate → salt + water + carbon dioxide. The blank is the salt."),
          T("Tên muối: phần kim loại lấy từ chất phản ứng có kim loại; phần đuôi lấy từ acid (hydrochloric → ?).", "The salt's name: the metal part comes from the reactant that has the metal; the ending comes from the acid (hydrochloric → ?).")],
        links: [X(8, "8.2"), L(2, "2.6", 3)],
        answer: A("calcium carbonate + hydrochloric acid → calcium chloride + carbon dioxide + water", "calcium carbonate + hydrochloric acid → calcium chloride + carbon dioxide + water",
          "Mở rộng 8.2: acid + carbonate → muối + nước + carbon dioxide; tên muối ghép từ kim loại (calcium) và đuôi của acid (hydrochloric → chloride). Bài 2.6, ý 4: hợp chất hai nguyên tố có đuôi «-ide».",
          "Going further 8.2: acid + carbonate → salt + water + carbon dioxide; the salt's name joins the metal (calcium) and the acid's ending (hydrochloric → chloride). Lesson 2.6, idea 4: a compound of two elements ends in '-ide'.") },
      { id: "b1", marks: 1,
        stim: [TXT("Tháng 6 năm 1990, một lớp 9 bắt đầu một khảo sát dài hạn: cho các mẩu đá vôi cỡ như nhau vào ba túi lưới nylon và chôn ngoài trời trong ba loại đất: mẫu A ở đất pH 5, mẫu B ở đất pH 7, mẫu C ở đất pH 8.",
          "In June 1990 a Year 9 class starts a long investigation: limestone chippings of similar size go into three nylon mesh bags, buried outside in three soils: sample A in soil of pH 5, sample B in soil of pH 7, sample C in soil of pH 8.")],
        ask: T("(b)(i) Mẫu A bị phong hoá hoá học và khối lượng giảm. Nêu lí do khối lượng giảm. Dùng phương trình chữ ở trên.", "(b)(i) Chemical weathering happened in sample A and its mass went down. Give the reason, using the word equation above."),
        think: [T("Nhìn các sản phẩm trong phương trình. Sản phẩm nào là chất khí? Nó đi đâu?", "Look at the products in the equation. Which one is a gas? Where does it go?"),
          T("Các sản phẩm còn lại tan trong nước mưa thì sao?", "What about the products that dissolve in rain water?")],
        links: [X(8, "8.2"), L(8, "8.4", 2)],
        answer: A("Khí carbon dioxide sinh ra và thoát ra ngoài (nước và calcium chloride tan, trôi đi), nên túi đá mất bớt khối lượng.", "Carbon dioxide gas was given off and escaped (the water and calcium chloride drained away), so the bag lost mass.",
          "Mở rộng 8.2: acid + carbonate tạo carbon dioxide; khí bay đi, calcium chloride tan và trôi theo nước, nên khối đá nhẹ dần. (Chỉ viết «phong hoá hoá học» thì không được điểm.)",
          "Going further 8.2: acid + carbonate makes carbon dioxide; the gas escapes and the calcium chloride dissolves and is washed away, so the rock gets lighter. (Writing only 'chemical weathering' scores nothing.)"),
        scheme: [P("khí carbon dioxide sinh ra và thoát đi (hoặc: sản phẩm tan và bị nước cuốn đi)", "carbon dioxide gas is given off / escapes (or: the products dissolve and are washed away)", ["carbon dioxide", "co2", "gas", "given off", "escape", "washed away", "khí", "bay", "thoát", "trôi"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Các bạn dự đoán mẫu B và C sẽ không bị phong hoá hoá học. Vì sao?", "(b)(ii) The pupils predicted that chemical weathering would not happen in samples B and C. Why?"),
        think: [T("Phong hoá ở đây cần chất gì? Đọc pH của đất B và đất C rồi so với 7.", "What does this weathering need? Read the pH of soils B and C and compare them with 7.")],
        links: [X(8, "8.2"), X(5, "5.6")],
        answer: A("Đất B (pH 7) trung tính và đất C (pH 8) có tính kiềm: không có acid để phản ứng với đá vôi.", "Soil B (pH 7) is neutral and soil C (pH 8) is alkaline: there is no acid to react with the limestone.",
          "Mở rộng 5.6: pH 7 trung tính, trên 7 là kiềm. Mở rộng 8.2: đá vôi bị ăn mòn do phản ứng với acid; ở đất trung tính hay kiềm hầu như không có acid.",
          "Going further 5.6: pH 7 is neutral, above 7 is alkaline. Going further 8.2: limestone is worn away by reacting with acid; neutral or alkaline soil has almost no acid."),
        scheme: [P("đất B, C không có tính acid (B trung tính, C kiềm / pH quá cao)", "soils B and C are not acidic (B neutral, C alkaline / the pH is too high)", ["not acidic", "no acid", "neutral", "alkaline", "pH is higher", "too high", "không có acid", "trung tính", "kiềm"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Thật ra mẫu B và C vẫn bị phong hoá một ít. Điều gì có thể đã làm điều kiện của đất thay đổi?", "(b)(iii) Some weathering did happen in samples B and C. What could have changed the conditions in these soils?"),
        think: [T("Phải có acid đến được đất B và C. Acid có thể từ trên trời rơi xuống không (bài 8.2, ý 10)?", "Some acid must have reached soils B and C. Could acid come down from the sky (lesson 8.2, idea 10)?")],
        links: [L(8, "8.2", 9), X(8, "8.2")],
        answer: A("Mưa acid làm đất chua hơn (pH của đất giảm xuống).", "Acid rain made the soil more acidic (lowered the pH of the soil).",
          "Bài 8.2, ý 10: mưa acid làm thay đổi pH của hồ, sông, ao; nó cũng ngấm vào đất. Nếu mưa acid ngấm vào đất B, C thì pH giảm, có acid để phản ứng với đá vôi (Mở rộng 8.2: đá vôi bị mưa acid ăn mòn).",
          "Lesson 8.2, idea 10: acid rain changes the pH of lakes, rivers and ponds; it also soaks into soil. If acid rain soaked into soils B and C their pH dropped and there was acid to react with the limestone (Going further 8.2: limestone is worn away by acid rain)."),
        scheme: [P("mưa acid / điều gì đó làm pH của đất giảm", "acid rain / something that lowers the pH of the soil", ["acid rain", "lower the pH", "more acidic", "mưa acid", "pH giảm", "chua hơn"])] },
      { id: "c1", marks: 1,
        stim: [TAB("Khối lượng mỗi mẫu (g)", "Mass of each sample in g", [H("năm", "year"), H("mẫu A, pH 5", "sample A, at pH 5"), H("mẫu B, pH 7", "sample B, at pH 7"), H("mẫu C, pH 8", "sample C, at pH 8")],
          [["1990", "1000", "1000", "1000"], ["1995", "980", "992", "997"], ["2000", "960", "984", "995"]]),
          TXT("Năm 2000, một lớp 9 khác chôn thêm một mẫu đá vôi giống hệt, nặng 1000 g, trong đất pH 6.", "In 2000 another Year 9 class buries an identical 1000 g sample of limestone chippings in soil of pH 6.")],
        ask: T("(c)(i) Dùng bảng, dự đoán gần đúng khối lượng của mẫu mới này vào năm 2010.", "(c)(i) Use the table to predict an approximate mass for this new sample in 2010."),
        fields: [num("khối lượng / mass", 972, 11, "g")],
        think: [T("Mẫu mới cũng nằm trong đất 10 năm. Sau 10 năm, mẫu ở pH 5 còn bao nhiêu? Mẫu ở pH 7 còn bao nhiêu?", "The new sample also spends 10 years in soil. After 10 years, how much is left of the sample at pH 5? And at pH 7?"),
          T("pH 6 nằm giữa pH 5 và pH 7, nên khối lượng của nó nằm ở đâu?", "pH 6 lies between pH 5 and pH 7, so where should its mass lie?")],
        links: [X(8, "8.3"), X(8, "8.2")],
        answer: A("Khoảng 972 g (bất kì số nào lớn hơn 960 g và nhỏ hơn 984 g).", "About 972 g (any value greater than 960 g and smaller than 984 g).",
          "Mở rộng 8.2: đất càng acid, đá vôi bị ăn mòn càng nhanh. Sau 10 năm: pH 5 còn 960 g, pH 7 còn 984 g. pH 6 nằm giữa, nên khối lượng nằm giữa hai số đó, khoảng (960 + 984) ÷ 2 = 972 g.",
          "Going further 8.2: the more acidic the soil, the faster limestone is worn away. After 10 years: pH 5 leaves 960 g, pH 7 leaves 984 g. pH 6 is in between, so the mass is in between, about (960 + 984) ÷ 2 = 972 g.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Vì sao không thể chắc chắn khối lượng của mẫu này vào năm 2010?", "(c)(ii) Why is it not possible to be certain what the mass of this sample will be in 2010?"),
        think: [T("Thí nghiệm ngoài trời: những gì có thể thay đổi trong 10 năm mà các bạn không kiểm soát được (mưa, nhiệt độ, pH)?", "This is outdoors: what could change over 10 years that the pupils cannot control (rain, temperature, pH)?")],
        links: [X(8, "8.3"), L(8, "8.3", 10)],
        answer: A("Không kiểm soát được các điều kiện ngoài trời: lượng mưa (mưa acid), nhiệt độ, pH của đất có thể thay đổi.", "The conditions outdoors cannot be controlled: the rainfall (acid rain), the temperature and the pH of the soil may change.",
          "Mở rộng 8.3: các biến kiểm soát phải giữ nguyên thì kết quả mới tin được. Ngoài trời, mưa, nhiệt độ và pH của đất thay đổi theo năm, nên dự đoán chỉ gần đúng (bài 8.3, ý 11: nhìn bằng chứng một cách có phê phán).",
          "Going further 8.3: control variables must be kept the same for results to be trusted. Outdoors, rain, temperature and soil pH change from year to year, so the prediction is only approximate (lesson 8.3, idea 11: look at evidence critically)."),
        scheme: [P("không kiểm soát được biến: mưa / nhiệt độ / pH của đất có thể thay đổi", "variables cannot be controlled: rainfall / temperature / soil pH may change", ["control", "rain", "temperature", "pH", "vary", "change", "kiểm soát", "mưa", "nhiệt độ", "thay đổi"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "ACBQ9", topic: T("Nước bắp cải tím: acid, kiềm hay trung tính?", "Red cabbage water: acidic, alkaline or neutral?"),
      stim: [CABBAGE, TXT("John cho ba chất lỏng khác nhau vào nước bắp cải.", "John adds three different liquids to the cabbage water.")], items: [
      { id: "a", marks: 3,
        stim: [TAB("Bảng của John (ô «……» còn trống)", "John's table (the '……' cells are blank)", [H("chất lỏng thêm vào", "liquid added"), H("màu nước bắp cải", "colour of the cabbage water"), H("acid, kiềm hay trung tính?", "acidic, alkaline or neutral?")],
          [[H("nước", "water"), "purple", "……"], [H("nước chanh", "lemon juice"), "……", "acidic"], [H("nước rửa bát", "washing up liquid"), "blue", "……"]])],
        ask: T("(a) Dùng bảng màu ở trên để điền ba ô trống.", "(a) Use the information above to complete the three blank cells."),
        fields: [mc("nước / water", ACN, 1), mc("màu với nước chanh / colour with lemon juice", COL3, 0), mc("nước rửa bát / washing up liquid", ACN, 2)],
        think: [T("Mỗi hàng: biết màu thì tìm loại chất lỏng; biết loại thì tìm màu — trong bảng màu ở trên.", "For each row: if you know the colour, look up the type; if you know the type, look up the colour — in the table above.")],
        links: [L(5, "5.6", 1), L(5, "5.6", 0)],
        answer: A("Nước: trung tính. Nước chanh: màu đỏ. Nước rửa bát: có tính kiềm.", "Water: neutral. Lemon juice: red. Washing up liquid: alkaline.",
          "Bài 5.6, ý 2: nước bắp cải tím là chất chỉ thị, có màu khác nhau trong acid, nước và kiềm. Màu cụ thể tuỳ cách pha nước bắp cải: bài 5.6 ghi xanh lam trong nước, vàng trong kiềm, còn đề này in bảng riêng — làm bài thì dùng đúng bảng của đề. Theo bảng của đề: tím → trung tính, acid → đỏ, xanh lam → kiềm.",
          "Lesson 5.6, idea 2: red cabbage water is an indicator with different colours in acids, water and alkalis. The exact colours depend on how the cabbage water is made: lesson 5.6 says blue in water and yellow in alkalis, but this paper prints its own table — in the exam, use the paper's table. From the paper's table: purple → neutral, acidic → red, blue → alkaline.") },
      { id: "b", marks: 1, ask: T("(b) Từ nào chỉ các chất đổi màu trong acid hoặc kiềm? Chọn một ô.", "(b) What word describes chemicals which change colour in acids or alkalis? Tick one box."),
        fields: [mc("", ["filters", "indicators", "liquids", "solids"], 1)],
        think: [T("Nước bắp cải ở câu (a) chính là một chất như thế. Bài 5.6 gọi nó là gì?", "The cabbage water in part (a) is one of these. What does lesson 5.6 call it?")],
        links: [L(5, "5.6", 0)],
        answer: A("Indicators (chất chỉ thị).", "Indicators.",
          "Bài 5.6, ý 1: chất chỉ thị đổi màu nên giúp phân biệt acid, nước và kiềm.",
          "Lesson 5.6, idea 1: indicators change colour, so they tell acids, water and alkalis apart.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "ACBQ10", topic: T("Giấy đo pH", "pH paper"),
      stim: [TAB("Màu của một loại giấy pH", "Colours of one type of pH paper", [H("màu", "colour of pH paper"), "red", "orange", "yellow", "green", "blue", "purple"],
        [[H("pH", "pH value"), "0–4", "5", "6", "7", "8–10", "11–14"]])], items: [
      { id: "a", marks: 4,
        stim: [TAB("Kết quả thử", "Test results", [H("chất", "substance"), H("màu giấy pH", "colour of pH paper")],
          [[H("nước cam", "orange juice"), "red"], [H("lòng trắng trứng", "egg white"), "blue"], [H("chất tẩy rửa lò nướng", "oven cleaner"), "purple"], [H("sữa", "milk"), "yellow"]])],
        ask: T("(a) Với mỗi chất, chọn: có tính acid, trung tính hay có tính kiềm.", "(a) For each substance choose acidic, neutral or alkaline."),
        fields: [mc("orange juice", ACN, 0), mc("egg white", ACN, 2), mc("oven cleaner", ACN, 2), mc("milk", ACN, 0)],
        think: [T("Đổi mỗi màu ra số pH bằng bảng của giấy pH, rồi so số đó với 7.", "Turn each colour into a pH number with the pH paper table, then compare it with 7.")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("Nước cam (pH 0–4): acid. Lòng trắng trứng (pH 8–10): kiềm. Chất tẩy lò (pH 11–14): kiềm. Sữa (pH 6): acid.", "Orange juice (pH 0–4): acidic. Egg white (pH 8–10): alkaline. Oven cleaner (pH 11–14): alkaline. Milk (pH 6): acidic.",
          "Mở rộng 5.6: pH dưới 7 là acid, trên 7 là kiềm. Màu vàng của sữa ứng với pH 6 — dưới 7, nên là acid (yếu), không phải trung tính.",
          "Going further 5.6: pH below 7 is acidic, above 7 is alkaline. The milk's yellow means pH 6 — below 7, so it is (weakly) acidic, not neutral.") },
      { id: "b", marks: 1, stimShows: true, ask: T("(b) Chất nào có tính kiềm mạnh nhất?", "(b) Which substance was the most alkaline?"),
        fields: [txt("", "oven cleaner", ["chất tẩy rửa lò nướng", "chất tẩy lò"])],
        think: [T("Với kiềm, số pH càng lớn thì càng mạnh. Màu nào ứng với các số pH lớn nhất?", "For alkalis, the bigger the pH the stronger. Which colour goes with the biggest pH numbers?")],
        links: [X(5, "5.6")],
        answer: A("Oven cleaner (chất tẩy rửa lò nướng), pH 11–14.", "Oven cleaner (pH 11–14).",
          "Mở rộng 5.6: pH trên 7 là kiềm, càng gần 14 càng mạnh. Màu tím ứng với pH 11–14, cao nhất trong bảng.",
          "Going further 5.6: above pH 7 is alkaline, the closer to 14 the stronger. Purple stands for pH 11–14, the highest in the table.") },
      { id: "c", marks: 1, ask: T("(c) Trộn lòng trắng trứng và sữa với lượng bằng nhau. pH có khả năng nhất của hỗn hợp là bao nhiêu? Chọn một ô.", "(c) Equal amounts of egg white and milk are mixed. What is the most likely pH of the mixture? Tick one box."),
        fields: [mc("", ["pH 2", "pH 6", "pH 7", "pH 14"], 2)],
        think: [T("Một chất hơi kiềm trộn với một chất hơi acid. Chúng làm gì với nhau (bài 8.2, ý 1)?", "A slightly alkaline substance is mixed with a slightly acidic one. What do they do to each other (lesson 8.2, idea 1)?"),
          T("Kết quả sẽ gần hai đầu thang pH, hay gần giữa?", "Will the result be near either end of the pH scale, or near the middle?")],
        links: [L(8, "8.2", 0), L(8, "8.2", 1)],
        answer: A("pH 7 (gần trung tính).", "pH 7 (close to neutral).",
          "Bài 8.2, ý 1–2: acid và kiềm triệt tiêu nhau, đủ lượng thì được dung dịch trung tính. Lòng trắng trứng hơi kiềm, sữa hơi acid; trộn lượng bằng nhau thì gần trung tính, pH khoảng 7.",
          "Lesson 8.2, ideas 1–2: an acid and an alkali cancel out and, in the right amounts, give a neutral solution. Egg white is slightly alkaline and milk slightly acidic; mixed in equal amounts they are close to neutral, about pH 7.") }
    ] }
  ] });
})();

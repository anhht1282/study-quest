// 📝 Cambridge Lower Secondary Progression Test 2025, Stage 7 Science, Paper 2 — questions 1–7 (part p2a).
// Format: EXAM_GUIDE.md. No official mark scheme: the answers and scheme points are written by us in mark-scheme style.
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Questions 8–14 live in prog2025-p2b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const Lq = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea, quiet: true }; };   // title = the answer
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const Xq = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend", quiet: true }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  // model answer (text) + bridge from the lesson (why); P = one mark-scheme point for a written part
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2025"; });
  if (!ex) { ex = { id: "prog2025", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2025 — Khoa học lớp 7 (Cambridge)", "Progression Test 2025 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: Paper 2 (45 phút, 50 điểm). Chưa có đáp án chính thức: đáp án do chúng tôi soạn.", "Real Cambridge paper: Paper 2 (45 minutes, 50 marks). No official mark scheme yet: the answers are written by us.");

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold, more) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + (more || "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const circ = function (x, y, r, more) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (more || "") + "/>"; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor'/>";
  };
  // Graph paper: minor / medium / major lines counted from the axis minimum, like the printed grids.
  const grid = function (o) {
    let s = "";
    const lines = function (min, max, step, med, maj, horiz) {
      const n = Math.round((max - min) / step), km = Math.round(med / step), kM = Math.round(maj / step);
      for (let i = 0; i <= n; i++) {
        const w = i % kM === 0 ? " stroke-width='1' stroke-opacity='0.85'" : i % km === 0 ? " stroke-width='0.7' stroke-opacity='0.55'" : " stroke-width='0.4' stroke-opacity='0.3'";
        if (horiz) { const y = r1(o.y0 + o.h - (i / n) * o.h); s += ln(o.x0, y, o.x0 + o.w, y, w); }
        else { const x = r1(o.x0 + (i / n) * o.w); s += ln(x, o.y0, x, o.y0 + o.h, w); }
      }
    };
    lines(o.xmin, o.xmax, o.xs, o.xmed, o.xmaj, false);
    lines(o.ymin, o.ymax, o.ys, o.ymed, o.ymaj, true);
    s += ln(o.x0, o.y0, o.x0, o.y0 + o.h, " stroke-width='1.4'") + ln(o.x0, o.y0 + o.h, o.x0 + o.w, o.y0 + o.h, " stroke-width='1.4'");
    return s;
  };

  // Q1: pH of the beaker as dilute hydrochloric acid is added (curve read from the paper: 10 at the start, a slow fall
  // to about 7.5 at 25 cm³, a vertical drop to about 2, then levelling off at pH 1 up to 45 cm³)
  const Q1_GRAPH = (function () {
    const X0 = 52, Y0 = 14, W = 282, H = 260;
    const px = function (v) { return r1(X0 + v * 6); }, py = function (p) { return r1(Y0 + H - p * 25); };
    let s = SVG0(360, 326);
    s += grid({ x0: X0, y0: Y0, w: W, h: H, xmin: 0, xmax: 47, xs: 1, xmed: 5, xmaj: 10, ymin: 0, ymax: 10.4, ys: 0.2, ymed: 1, ymaj: 2 });
    for (let v = 0; v <= 45; v += 5) s += ln(px(v), Y0 + H, px(v), Y0 + H + 4) + tx(px(v), Y0 + H + 17, v, "middle", 12);
    for (let p = 0; p <= 10; p++) s += ln(X0 - 4, py(p), X0, py(p)) + tx(X0 - 7, py(p) + 4, p, "end", 12);
    s += tx(16, py(5.2), "pH", "middle", 13);
    s += tx(X0 + W / 2, Y0 + H + 36, "volume of hydrochloric acid added in cm³", "middle", 12.5);
    const pts = [[0, 10], [5, 9.72], [10, 9.43], [15, 9.06], [18, 8.8], [20, 8.6], [22, 8.33], [23.5, 8.05], [24.4, 7.8], [24.9, 7.55], [25, 7.4],
      [25, 2], [25.2, 1.75], [25.8, 1.52], [26.8, 1.36], [28, 1.25], [30, 1.14], [32, 1.08], [35, 1.04], [38, 1.01], [40, 1], [45, 1]];
    s += "<polyline points='" + pts.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" ") + "' stroke-width='2.3'/>";
    return s + "</svg>";
  })();

  // Q2: a root hair cell — a box-shaped cell with a long thin extension (the root hair); big vacuole, nucleus near the tip
  const Q2_CELL = (function () {
    let s = SVG0(340, 190);
    s += "<path d='M30,44 C25,44 24,48 24,54 L20,166 C20,174 25,178 33,178 L72,180 C80,180 84,176 84,168 L84,124 C90,114 104,116 140,120 C200,126 262,122 302,108 C322,100 326,88 316,82 C306,76 292,80 280,84 C240,96 180,96 140,92 C112,90 92,88 86,78 L86,54 C86,46 82,42 74,42 Z' stroke-width='1.6'/>";
    s += "<path fill-rule='evenodd' fill='currentColor' fill-opacity='0.16' stroke-width='1.1' d='M35,50 L30,162 C30,169 34,171 40,171 L70,172 C76,172 78,168 78,162 L78,120 C86,108 104,110 140,114 C200,120 260,116 298,102 C312,96 316,90 310,87 C302,84 292,88 282,91 C242,103 180,103 140,99 C108,97 88,94 80,84 L80,57 C80,51 77,49 72,49 Z " +
      "M46,62 C42,62 41,66 41,70 L41,152 C41,158 44,160 50,160 L62,160 C66,160 68,156 68,150 L68,114 C74,102 102,104 140,108 C200,114 252,110 288,98 C294,96 294,92 288,93 C252,104 190,107 140,104 C106,102 78,100 70,90 L70,70 C70,64 67,62 62,62 Z'/>";
    s += "<ellipse cx='298' cy='94' rx='9' ry='3.6' transform='rotate(-14 298 94)' fill='currentColor'/>";
    s += "<path d='M96,32 V24 H210 L214,16 L218,24 H316 V32' stroke-width='1.1'/>" + tx(214, 11, "root hair", "middle", 13);
    return s + "</svg>";
  })();

  // Q5: a leaf with a toothed edge, a pointed tip, a midrib and branching veins
  const Q5_LEAF = (function () {
    let s = SVG0(200, 240);
    const pts = [];
    for (let k = 0; k <= 64; k++) {
      const t = (k / 64) * 2 * Math.PI;
      const x = 100 + 62 * Math.sin(t) * Math.pow((1 - Math.cos(t)) / 2, 0.7), y = 116 + 104 * Math.cos(t + Math.PI);
      const tooth = (k % 2 && k > 6 && k < 58) ? 3 : 0;
      pts.push([r1(x + tooth * Math.sign(Math.sin(t))), r1(y - tooth * 0.6)]);
    }
    s += "<polygon points='" + pts.map(function (p) { return p.join(","); }).join(" ") + "' fill='currentColor' fill-opacity='0.08'/>";
    s += "<path d='M100,222 C99,170 100,90 101,16' stroke-width='1.8'/>";
    const halfW = function (y) {   // half-width of the leaf at height y (same curve as the outline)
      const c = Math.max(-1, Math.min(1, (116 - y) / 104)), t = Math.acos(c);
      return 62 * Math.sin(t) * Math.pow((1 - c) / 2, 0.7);
    };
    [204, 180, 154, 128, 102, 78, 56].forEach(function (y, i) {
      const w = r1(halfW(y - 30) * 0.86);
      s += "<path d='M100," + y + " Q" + r1(100 - w * 0.5) + "," + (y - 16) + " " + r1(100 - w) + "," + (y - 30) + " M100," + y + " Q" + r1(100 + w * 0.5) + "," + (y - 16) + " " + r1(100 + w) + "," + (y - 30) + "' stroke-width='0.9'/>";
      if (i > 0 && i < 6) s += "<path d='M" + r1(100 - w * 0.55) + "," + (y - 21) + " l-6,10 M" + r1(100 + w * 0.55) + "," + (y - 21) + " l6,10' stroke-width='0.6'/>";
    });
    return s + "</svg>";
  })();

  // Q6: the particle model — three hydrogen molecules + one nitrogen molecule → two ammonia molecules (with the key)
  const Q6_MODEL = (function () {
    const H = function (x, y) { return circ(x, y, 7, " stroke-width='1.4'"); };
    const N = function (x, y, r) { return circ(x, y, r || 12, " fill='currentColor' fill-opacity='0.4' stroke-width='1.2'"); };
    let s = SVG0(360, 200);
    s += tx(14, 18, "key", "start", 13, true) + H(24, 36) + tx(40, 40, "hydrogen atom", "start", 12.5) + N(24, 64, 10) + tx(40, 68, "nitrogen atom", "start", 12.5);
    [100, 124, 148].forEach(function (y) { s += H(96, y) + H(110, y); });
    s += tx(130, 128, "+", "middle", 15);
    s += N(162, 124, 13) + N(188, 124, 13);
    s += arrow(216, 124, 262, 124);
    const nh3 = function (x, y) { return N(x, y, 12) + H(x - 19, y) + H(x + 19, y) + H(x, y + 19); };
    s += nh3(306, 94) + nh3(306, 146);
    s += tx(103, 190, "hydrogen", "middle", 12.5) + tx(175, 190, "nitrogen", "middle", 12.5) + tx(306, 190, "ammonia", "middle", 12.5);
    return s + "</svg>";
  })();

  // Q7: a thermometer standing in hot water in a glass beaker on the bench
  const Q7_BEAKER = (function () {
    let s = SVG0(330, 230);
    s += ln(40, 210, 200, 210);
    s += "<path d='M62,96 Q66,96 66,102 V198 Q66,209 77,209 H143 Q154,209 154,198 V102 Q154,96 158,96'/>";
    s += "<path d='M67,130 H153 V198 Q153,208 143,208 H77 Q67,208 67,198 Z' fill='currentColor' fill-opacity='0.12' stroke='none'/>" + ln(67, 130, 153, 130, " stroke-width='1'");
    s += "<rect x='105' y='14' width='9' height='162' rx='4.5' fill='currentColor' fill-opacity='0.06'/>" + circ(109.5, 180, 7, " fill='currentColor' fill-opacity='0.35'");
    s += ln(109.5, 30, 109.5, 174, " stroke-width='2' stroke-opacity='0.55'");
    for (let y = 24; y <= 160; y += 8) s += ln(114, y, 118, y, " stroke-width='0.7'");
    s += ln(116, 60, 190, 30, " stroke-width='1'") + tx(194, 34, "thermometer", "start", 13);
    s += ln(140, 156, 200, 112, " stroke-width='1'") + tx(204, 116, "hot water", "start", 13);
    s += ln(155, 186, 206, 160, " stroke-width='1'") + tx(210, 164, "glass beaker", "start", 13);
    return s + "</svg>";
  })();

  // Q7(c): the empty grid printed for the graph of beaker 1 (time 0–330 s, temperature 58–82 °C)
  const Q7_GRID = (function () {
    const X0 = 70, Y0 = 12, W = 300, H = 300;
    let s = SVG0(390, 366);
    s += grid({ x0: X0, y0: Y0, w: W, h: H, xmin: 0, xmax: 330, xs: 6, xmed: 30, xmaj: 60, ymin: 58, ymax: 82, ys: 0.4, ymed: 2, ymaj: 4 });
    for (let v = 0; v <= 300; v += 60) { const x = r1(X0 + v / 330 * W); s += ln(x, Y0 + H, x, Y0 + H + 4) + tx(x, Y0 + H + 17, v, "middle", 12); }
    for (let t = 58; t <= 82; t += 2) { const y = r1(Y0 + H - (t - 58) / 24 * H); s += ln(X0 - 4, y, X0, y) + tx(X0 - 7, y + 4, t, "end", 12); }
    s += tx(X0 + W / 2, Y0 + H + 36, "time in seconds", "middle", 12.5);
    s += tx(18, Y0 + H / 2, "temperature in °C", "middle", 12.5, false, " transform='rotate(-90 18 " + (Y0 + H / 2) + ")'");
    return s + "</svg>";
  })();

  const TICK = [T("✓ đúng (đánh dấu)", "✓ correct (tick)"), T("✗ sai (để trống)", "✗ wrong (leave empty)")];

  ex.parts.push({ id: "p2a", order: 1, title: T("Paper 2 — câu 1–7", "Paper 2 — questions 1–7"), questions: [
    // ---------------- Q1 ----------------
    // (a)(iii) is typed: the stim and the hints keep the reaction's name out (the 8.2 links are quiet: their title is the key).
    { id: "2Q1", topic: T("Thêm acid vào dung dịch ammonia, rồi ammonia với copper sulfate", "Adding acid to ammonia solution, then ammonia with copper sulfate"),
      stim: [TXT("Rajiv tìm hiểu điều gì xảy ra khi trộn dung dịch ammonia với các dung dịch khác. Thí nghiệm 1: (1) cho 25 cm³ dung dịch ammonia vào cốc; (2) đo pH của dung dịch ammonia; (3) thêm từng lượng 5 cm³ dilute hydrochloric acid; (4) đo pH trong cốc sau mỗi lần thêm; (5) làm lại bước 3 và 4 thêm tám lần nữa.",
          "Rajiv investigates what happens when ammonia solution is added to other solutions. Experiment 1: (1) he puts 25 cm³ of ammonia solution in a beaker; (2) he measures the pH of the ammonia solution; (3) he adds 5 cm³ portions of dilute hydrochloric acid; (4) he measures the pH in the beaker after each addition; (5) he repeats steps 3 and 4 eight more times."),
        SVG(Q1_GRAPH, "Đồ thị kết quả của Rajiv: pH (trục dọc, 0–10) theo thể tích hydrochloric acid đã thêm (cm³, trục ngang, 0–45).", "Rajiv's results: pH (vertical axis, 0–10) against the volume of hydrochloric acid added (cm³, horizontal axis, 0–45).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Đọc đồ thị: pH của dung dịch ammonia lúc bắt đầu thí nghiệm (chưa thêm acid) là bao nhiêu?", "(a)(i) Read the graph: what is the pH of the ammonia solution at the start of the experiment (before any acid is added)?"),
        fields: [num("pH =", 10, 0)],
        think: [T("«Lúc bắt đầu» nghĩa là thể tích acid đã thêm bằng bao nhiêu? Tìm điểm đó trên trục ngang.", "'At the start' means how much acid has been added? Find that point on the horizontal axis."),
          T("Từ điểm đó đi thẳng lên tới đường cong, rồi sang trái đọc số trên trục pH.", "Go straight up from there to the curve, then across to the pH axis and read the number.")],
        links: [L(5, "5.6", 7), X(5, "5.6")],
        answer: A("pH = 10 (đường cong cắt trục pH ở 10 khi thể tích acid là 0 cm³).", "pH = 10 (the curve meets the pH axis at 10 when the volume of acid is 0 cm³).",
          "Bài 5.6, ý 8: độ mạnh của acid và kiềm đo trên thang pH từ 0 đến 14. Mở rộng 5.6: pH trên 7 là kiềm. Lúc chưa thêm acid (0 cm³), đồ thị cho pH 10 — dung dịch ammonia là một kiềm.",
          "Lesson 5.6, idea 8: the strength of acids and alkalis is measured on the pH scale from 0 to 14. Going further 5.6: a pH above 7 is alkaline. With no acid added (0 cm³) the graph gives pH 10 — ammonia solution is an alkali.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Mô tả mối liên hệ giữa thể tích dilute hydrochloric acid đã thêm và pH.", "(a)(ii) Describe the relationship between the volume of dilute hydrochloric acid added and the pH."),
        think: [T("Đi dọc đồ thị từ trái sang phải: thêm càng nhiều acid thì pH đi lên hay đi xuống?", "Follow the graph from left to right: as more acid is added, does the pH go up or down?"),
          T("Đường cong có đều không? Nhìn chỗ nó gần như dựng đứng và chỗ nó gần như nằm ngang.", "Is the change even? Look where the curve is almost vertical and where it is almost flat.")],
        links: [L(8, "8.2", 3), L(5, "5.6", 7), L(2, "2.2", 9)],
        answer: A("Thêm càng nhiều acid thì pH càng giảm: giảm chậm từ pH 10 tới khoảng 7,5 khi đã thêm 25 cm³, rồi tụt rất nhanh xuống khoảng 2 ngay ở 25 cm³, sau đó giảm chậm và giữ ở khoảng pH 1.",
          "As the volume of acid added increases, the pH decreases: slowly from pH 10 to about 7.5 by 25 cm³, then very sharply to about 2 at 25 cm³, and then slowly, levelling off at about pH 1.",
          "Bài 8.2, ý 4: khi thêm acid từ buret, pH trong bình giảm dần. Đồ thị của Rajiv cho đúng xu hướng đó: thể tích acid tăng → pH giảm (có một đoạn tụt mạnh ở 25 cm³, khi lượng acid vừa đủ để «triệt tiêu» ammonia).",
          "Lesson 8.2, idea 4: as acid is added from the burette, the pH in the flask falls. Rajiv's graph shows the same trend: more acid added → lower pH (with a sharp drop at 25 cm³, when just enough acid has been added to cancel out the ammonia)."),
        scheme: [P("thể tích acid tăng thì pH giảm (chấp nhận: giảm chậm, tụt mạnh ở 25 cm³, rồi chững lại ở khoảng 1)", "as the volume of acid increases the pH decreases (accept: slowly, a sharp drop at 25 cm³, then levels off at about 1)",
          ["decrease", "goes down", "falls", "lower", "drops", "giảm", "tụt", "thấp hơn"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Phản ứng hoá học giữa dung dịch ammonia và dilute hydrochloric acid thuộc loại nào? Viết tên loại phản ứng.", "(a)(iii) What type of chemical reaction happens between ammonia solution and dilute hydrochloric acid? Write its name."),
        fields: [txt("", "neutralisation", ["neutralization", "neutralisation reaction", "neutralization reaction", "neutralising", "trung hòa", "trung hoà", "phản ứng trung hòa", "phản ứng trung hoà", "sự trung hòa"])],
        think: [T("Lúc đầu pH trong cốc trên 7. Vậy dung dịch ammonia là acid hay kiềm? Chất được thêm vào là acid hay kiềm?", "At the start the pH in the beaker is above 7. So is ammonia solution an acid or an alkali? Is the solution added an acid or an alkali?"),
          T("Khi hai chất «đối nghịch» này gặp nhau chúng triệt tiêu nhau. Phản ứng đó có một tên riêng — xem đầu Bài 8.2.", "When these two 'chemical opposites' meet they cancel each other out. That reaction has its own name — see the start of Lesson 8.2.")],
        links: [Lq(8, "8.2", 0), L(5, "5.5", 5), Xq(8, "8.2")],
        answer: A("Phản ứng trung hoà (neutralisation).", "Neutralisation.",
          "Bài 8.2, ý 1: acid và kiềm triệt tiêu nhau — khi trộn, chúng phản ứng tạo dung dịch trung tính; đó là phản ứng trung hoà. Mở rộng 8.2: ammonia là chất kiềm (pH 10 trên đồ thị), còn hydrochloric acid là acid, nên phản ứng giữa chúng là phản ứng trung hoà.",
          "Lesson 8.2, idea 1: acids and alkalis cancel each other out — mixed, they react to make a neutral solution; this is neutralisation. Going further 8.2: ammonia is an alkali (pH 10 on the graph) and hydrochloric acid is an acid, so the reaction between them is neutralisation.") },
      { id: "b", marks: 2, stim: [TXT("Thí nghiệm 2: Rajiv cho dung dịch ammonia vào dung dịch copper sulfate. Cậu thấy trong ống nghiệm xuất hiện một chất kết tủa (precipitate) màu xanh nhạt.",
          "Experiment 2: Rajiv adds ammonia solution to copper sulfate solution. He sees a pale blue precipitate in the test-tube.")],
        ask: T("(b) Giải thích vì sao có kết tủa tạo thành.", "(b) Explain why a precipitate forms."),
        think: [T("Lúc đầu cả hai chất đều là dung dịch (trong suốt). Kết tủa là chất ở thể nào? Nó từ đâu ra — có chất mới được tạo thành không?", "At the start both are solutions (clear). What state is a precipitate in? Where does it come from — is a new substance made?"),
          T("Chất mới đó có tan trong nước không? Nếu không tan thì nó sẽ trông thế nào trong ống nghiệm?", "Does that new substance dissolve in water? If not, what does it look like in the test-tube?")],
        links: [L(8, "8.4", 10), X(8, "8.4"), L(8, "8.1", 3)],
        answer: A("Hai dung dịch phản ứng hoá học với nhau tạo ra một chất mới. Chất mới này không tan trong nước (không hoà tan), nên nó xuất hiện thành những hạt rắn — kết tủa màu xanh nhạt (copper hydroxide).",
          "The two solutions react (a chemical reaction) and make a new substance (product). This product is insoluble — it does not dissolve in water — so it appears as a solid: the pale blue precipitate (copper hydroxide).",
          "Bài 8.4, ý 11: kết tủa là chất rắn tạo thành khi trộn hai dung dịch — một dấu hiệu của phản ứng hoá học. Mở rộng 8.4: kết tủa là chất rắn không tan, nên hỗn hợp vẩn đục và chất rắn lắng xuống. Bài 8.1, ý 4: phản ứng biến chất phản ứng thành sản phẩm mới. Ammonia + copper sulfate tạo một sản phẩm không tan → kết tủa.",
          "Lesson 8.4, idea 11: a precipitate is a solid made when two solutions are mixed — a clue that a chemical reaction happened. Going further 8.4: a precipitate is an insoluble solid, so the mixture goes cloudy and the solid settles. Lesson 8.1, idea 4: a reaction changes the reactants into new products. Ammonia + copper sulfate make an insoluble product → a precipitate."),
        scheme: [P("hai dung dịch phản ứng hoá học / tạo ra chất mới (sản phẩm)", "the solutions react / a chemical reaction makes a new substance (product)",
            ["react", "reaction", "new substance", "product", "phản ứng", "chất mới", "sản phẩm"]),
          P("sản phẩm không tan trong nước nên tạo thành chất rắn", "the product is insoluble / does not dissolve, so a solid forms",
            ["insoluble", "not dissolve", "does not dissolve", "doesn't dissolve", "solid", "không tan", "chất rắn"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "2Q2", topic: T("Tế bào lông hút và chức năng của nó", "A root hair cell and its function"),
      stim: [SVG(Q2_CELL, "Hình trên đề: một tế bào lông hút; phần kéo dài, mảnh bên phải là lông hút.", "The paper's diagram: a root hair cell; the long thin part on the right is the root hair."),
        TXT("Đặc điểm của tế bào lông hút: diện tích bề mặt lớn; hình dạng dài và mảnh.", "Root hair cell features include: a large surface area; a long and thin shape.")], items: [
      { id: "a", marks: 2, ask: T("Giải thích hai đặc điểm này liên quan thế nào tới chức năng của tế bào lông hút.", "Explain how these features are related to the function of a root hair cell."),
        think: [T("Trước hết: tế bào lông hút nằm ở đâu và làm việc gì cho cây? Nó lấy gì từ đất?", "First: where is a root hair cell and what job does it do for the plant? What does it take from the soil?"),
          T("Bề mặt tiếp xúc với đất càng lớn thì lượng chất đi vào tế bào thay đổi thế nào?", "The more surface touching the soil, how does the amount taken in change?"),
          T("Một sợi dài, mảnh có thể chui tới đâu mà một tế bào to tròn không tới được?", "Where can a long, thin thread reach that a fat, round cell cannot?")],
        links: [L(1, "1.3", 9), X(1, "1.3"), L(1, "1.3", 1)],
        answer: A("Chức năng của tế bào lông hút là hút nước (và muối khoáng) từ đất. Diện tích bề mặt lớn giúp hút được nhiều nước hơn / hút nhanh hơn. Hình dạng dài, mảnh giúp lông hút len vào giữa các hạt đất, tiếp xúc với nhiều đất và nước hơn.",
          "The function of a root hair cell is to absorb water (and mineral salts) from the soil. The large surface area means more water can be absorbed / it is absorbed faster. The long, thin shape lets the root hair grow between the soil particles and reach more of the soil and its water.",
          "Bài 1.3, ý 10: tế bào lông hút nằm ngoài rễ, chức năng là hút nước từ đất. Ý 2: tế bào chuyên hoá có cấu tạo phù hợp với chức năng. Mở rộng 1.3: phần kéo dài, mảnh làm tăng diện tích bề mặt tiếp xúc với đất, nên hút được nhiều nước và muối khoáng hơn.",
          "Lesson 1.3, idea 10: root hair cells are on the outside of roots; their function is to absorb water from the soil. Idea 2: a specialised cell is adapted to its function. Going further 1.3: the long, thin extension increases the surface area in contact with the soil, so more water and mineral salts can be absorbed."),
        scheme: [P("chức năng: hút (hấp thụ) nước / muối khoáng từ đất", "function: absorbs water / mineral salts from the soil", ["absorb", "take in", "takes in", "water", "mineral", "hút", "hấp thụ", "nước"]),
          P("diện tích bề mặt lớn → hút được nhiều hơn / nhanh hơn", "large surface area → more (or faster) absorption", ["more water", "faster", "more absorbed", "absorb more", "nhiều hơn", "nhanh hơn"]),
          P("dài và mảnh → len vào giữa các hạt đất / vươn tới nhiều đất hơn", "long and thin → reaches between soil particles / further into the soil", ["between", "soil particle", "reach", "gaps", "spaces", "len", "giữa các hạt", "vươn"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "2Q3", topic: T("Đúng hay sai: các câu về lực", "True or not: statements about forces"),
      stim: [TXT("Giáo viên viết bốn câu về lực: về lực hấp dẫn, về chân không và về lực cản không khí. Chỉ có hai câu đúng.", "A teacher writes four statements about forces: about gravity, a vacuum and air resistance. Only two of them are correct.")], items: [
      { id: "a", marks: 1, ask: T("Đánh dấu (✓) hai câu đúng: chọn «đúng» hoặc «sai» cho từng câu.", "Tick (✓) the two correct statements: choose 'correct' or 'wrong' for each one."),
        fields: [mc(T("1. Lực hút giữa hai vật gọi là lực hấp dẫn (gravity).", "1. The force of attraction between two objects is called gravity."), TICK, 0),
          mc(T("2. Độ lớn lực hấp dẫn giữa hai vật phụ thuộc vào thể tích của mỗi vật.", "2. The size of the force of gravity between two objects depends on the volume of each object."), TICK, 1),
          mc(T("3. Các hạt trong chân không (vacuum) chuyển động nhanh.", "3. The particles in a vacuum move quickly."), TICK, 1),
          mc(T("4. Lực cản không khí (air resistance) không tác dụng lên vật trong chân không.", "4. Air resistance does not act on an object in a vacuum."), TICK, 0)],
        think: [T("Lực hấp dẫn kéo các vật lại gần hay đẩy ra xa? Nó phụ thuộc vào khối lượng hay vào thể tích (vật to cỡ nào)?", "Does gravity pull objects together or push them apart? Does it depend on mass or on volume (how big the object is)?"),
          T("Chân không là gì — trong đó có những gì? Lực cản không khí sinh ra khi vật va vào cái gì?", "What is a vacuum — what is in it? Air resistance comes from an object bumping into what?")],
        links: [X(3, "3.1"), L(3, "3.1", 0), L(3, "3.3", 5), L(3, "3.3", 6), L(2, "2.1", 10)],
        answer: A("Hai câu đúng: câu 1 (lực hút giữa hai vật là lực hấp dẫn) và câu 4 (trong chân không không có lực cản không khí). Câu 2 sai vì lực hấp dẫn phụ thuộc khối lượng, không phải thể tích; câu 3 sai vì chân không không có hạt nào.",
          "The two correct statements: 1 (the force of attraction between two objects is gravity) and 4 (air resistance does not act in a vacuum). Statement 2 is wrong because gravity depends on mass, not volume; statement 3 is wrong because a vacuum has no particles at all.",
          "Mở rộng 3.1: lực hấp dẫn là lực hút giữa hai vật có khối lượng; khối lượng càng lớn lực càng mạnh. Bài 3.1, ý 1: vật có khối lượng lớn gây lực hấp dẫn mạnh. Bài 3.3, ý 6–7: lực cản không khí làm chậm vật đang chuyển động; không gian không có hạt nào là chân không (Bài 2.1, ý 11) — không có hạt không khí thì không có lực cản không khí, và cũng không có «hạt chuyển động nhanh».",
          "Going further 3.1: gravity is a force of attraction between objects that have mass; more mass, stronger pull. Lesson 3.1, idea 1: objects with a large mass cause strong gravity. Lesson 3.3, ideas 6–7: air resistance slows moving objects; a space with no particles is a vacuum (Lesson 2.1, idea 11) — with no air particles there is no air resistance, and no 'fast-moving particles' either.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "2Q4", topic: T("Nhật thực và nguyệt thực", "Solar and lunar eclipses"),
      stim: [TXT("Các nhà khoa học dự đoán sẽ có một lần nhật thực (solar eclipse) vào ngày 12 tháng 8 năm 2026.", "Scientists predict that a solar eclipse will happen on 12 August 2026.")], items: [
      { id: "a", marks: 2, ask: T("(a) Giải thích nhật thực xảy ra như thế nào. Em có thể vẽ sơ đồ để giúp trả lời.", "(a) Explain how a solar eclipse happens. You may draw a diagram to help you."),
        think: [T("Có ba thiên thể tham gia: Mặt Trời, Trái Đất và Mặt Trăng. Khi có nhật thực, chúng xếp theo thứ tự nào?", "Three bodies take part: the Sun, the Earth and the Moon. In a solar eclipse, in what order are they lined up?"),
          T("Mặt Trăng là vật không cho ánh sáng đi qua. Khi nó chắn đường ánh sáng, cái gì in lên Trái Đất?", "The Moon does not let light through. When it blocks the light, what falls on the Earth?")],
        links: [L(6, "6.5", 3), L(6, "6.5", 1), L(6, "6.5", 2), L(6, "6.5", 7)],
        answer: A("Mặt Trăng đi vào giữa Mặt Trời và Trái Đất (cả ba thẳng hàng). Mặt Trăng chắn ánh sáng Mặt Trời, nên bóng của Mặt Trăng in lên một vùng của Trái Đất; người ở vùng đó thấy Mặt Trời bị che (tối đi). Sơ đồ: Mặt Trời → Mặt Trăng → Trái Đất trên một đường thẳng, bóng Mặt Trăng chạm Trái Đất.",
          "The Moon moves between the Sun and the Earth (all three in a straight line). The Moon blocks the Sun's light, so the Moon's shadow falls on part of the Earth; people there see the Sun covered (it goes dark). Diagram: Sun → Moon → Earth in a line, the Moon's shadow reaching the Earth.",
          "Bài 6.5, ý 4: nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất. Ý 2–3: vật không trong suốt chắn tia sáng (truyền thẳng) thì tạo bóng phía sau. Ý 8: chỉ khi ba thiên thể thẳng hàng mới có thực. Ghép lại: Mặt Trăng chắn ánh sáng → bóng của nó rơi lên Trái Đất.",
          "Lesson 6.5, idea 4: a solar eclipse happens when the Moon comes between the Sun and the Earth. Ideas 2–3: an opaque object blocks light rays (which travel in straight lines) and makes a shadow behind it. Idea 8: eclipses only happen when all three are in line. Together: the Moon blocks the light → its shadow falls on the Earth."),
        scheme: [P("Mặt Trăng ở giữa Mặt Trời và Trái Đất (thẳng hàng)", "the Moon is between the Sun and the Earth (in a line)", ["between", "in line", "straight line", "ở giữa", "thẳng hàng", "moon", "mặt trăng"]),
          P("Mặt Trăng chắn ánh sáng Mặt Trời / bóng Mặt Trăng in lên Trái Đất", "the Moon blocks the Sun's light / the Moon's shadow falls on the Earth", ["block", "shadow", "cover", "chắn", "bóng", "che"])] },
      { id: "b", marks: 1, ask: T("(b) Nêu một điểm khác nhau giữa nguyệt thực (lunar eclipse) và nhật thực. Em có thể vẽ sơ đồ.", "(b) Describe one way that a lunar eclipse is different from a solar eclipse. You may draw a diagram."),
        think: [T("Ở nguyệt thực, thiên thể nào nằm giữa? Bóng của thiên thể nào rơi lên thiên thể nào?", "In a lunar eclipse, which body is in the middle? Whose shadow falls on what?"),
          T("Cũng có thể so sánh: mỗi loại thực thấy được vào ban ngày hay ban đêm?", "You could also compare: is each kind seen in the daytime or at night?")],
        links: [L(6, "6.5", 6), X(6, "6.5")],
        answer: A("Ở nguyệt thực, Trái Đất nằm giữa Mặt Trời và Mặt Trăng, và bóng của Trái Đất rơi lên Mặt Trăng (ở nhật thực thì Mặt Trăng nằm giữa và bóng Mặt Trăng rơi lên Trái Đất). (Cũng đúng: nguyệt thực thấy vào ban đêm, nhật thực thấy vào ban ngày.)",
          "In a lunar eclipse the Earth is between the Sun and the Moon, and the Earth's shadow falls on the Moon (in a solar eclipse the Moon is in the middle and its shadow falls on the Earth). (Also right: a lunar eclipse is seen at night, a solar eclipse in the daytime.)",
          "Bài 6.5, ý 7: nguyệt thực xảy ra khi Trái Đất đi vào giữa Mặt Trời và Mặt Trăng — Mặt Trăng đi vào bóng của Trái Đất. Mở rộng 6.5: nhật thực chỉ thấy vào ban ngày (phía Trái Đất hướng về Mặt Trời), nguyệt thực thấy từ phía ban đêm.",
          "Lesson 6.5, idea 7: a lunar eclipse happens when the Earth comes between the Sun and the Moon — the Moon moves into the Earth's shadow. Going further 6.5: a solar eclipse is seen only in the daytime (from the side of the Earth facing the Sun), a lunar eclipse from the night side."),
        scheme: [P("nguyệt thực: Trái Đất ở giữa / bóng Trái Đất rơi lên Mặt Trăng (hoặc: thấy vào ban đêm, nhật thực ban ngày)", "lunar: the Earth is in the middle / the Earth's shadow falls on the Moon (or: seen at night, solar in daytime)",
          ["earth is between", "earth between", "earth's shadow", "shadow on the moon", "night", "trái đất ở giữa", "bóng trái đất", "ban đêm"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "2Q5", topic: T("Mô (tissue) có trong một cơ quan (organ) của cây", "A tissue found in a plant organ"),
      stim: [SVG(Q5_LEAF, "Hình trên đề: một cơ quan của cây — một chiếc lá có mép răng cưa và các gân lá.", "The paper's drawing: an organ of a plant — a leaf with a toothed edge and veins.")], items: [
      { id: "a", marks: 1, ask: T("Hình là một cơ quan (organ) của cây. Khoanh tên mô (tissue) có trong cơ quan này (chọn một trong năm từ của đề).", "The drawing shows a plant organ. Circle the tissue that is in this organ (choose one of the paper's five words)."),
        fields: [mc("", [T("chloroplast (lục lạp)", "chloroplast"), T("muscle (cơ)", "muscle"), T("neurone (tế bào thần kinh)", "neurone"), T("palisade layer (lớp mô giậu)", "palisade layer"), T("stem (thân cây)", "stem")], 3)],
        think: [T("Trong năm từ, từ nào là một bào quan (nhỏ hơn tế bào), từ nào là cả một cơ quan, từ nào chỉ có ở động vật?", "Of the five words, which is an organelle (smaller than a cell), which is a whole organ, and which belong only to animals?"),
          T("Một mô là một nhóm tế bào giống nhau cùng làm một việc. Cắt ngang một chiếc lá sẽ thấy những lớp tế bào nào (Bài 1.4, ý 7)?", "A tissue is a group of similar cells doing one job. If you cut across a leaf, which layers of cells do you see (Lesson 1.4, idea 7)?")],
        links: [L(1, "1.4", 6), L(1, "1.4", 1), L(1, "1.3", 10)],
        answer: A("Lớp mô giậu (palisade layer).", "The palisade layer.",
          "Bài 1.4, ý 2: mô là nhóm tế bào giống nhau cùng thực hiện một chức năng; ý 7: lá là một cơ quan gồm bốn lớp mô. Bài 1.3, ý 11: tế bào mô giậu nằm trong lá và làm thức ăn nhờ quang hợp — nhiều tế bào mô giậu xếp cạnh nhau thành lớp mô giậu. Lục lạp là bào quan (nhỏ hơn tế bào), thân cây là một cơ quan khác, cơ và tế bào thần kinh thuộc động vật.",
          "Lesson 1.4, idea 2: a tissue is a group of similar cells working together on one function; idea 7: a leaf is an organ made of four tissue layers. Lesson 1.3, idea 11: palisade cells are in leaves and make food by photosynthesis — many palisade cells side by side form the palisade layer. A chloroplast is an organelle (smaller than a cell), the stem is another organ, muscle and neurones belong to animals.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "2Q6", topic: T("Mô hình hạt của phản ứng tạo ammonia", "A particle model of the reaction that makes ammonia"),
      stim: [TXT("Hydrogen và nitrogen phản ứng với nhau tạo ra ammonia. Hình là mô hình hạt (particle model) của phản ứng: các chất phản ứng (reactants) và sản phẩm (product).",
          "Hydrogen and nitrogen react to make ammonia. The drawing is a particle model of the reaction: the reactants and the product."),
        SVG(Q6_MODEL, "Mô hình trên đề: 3 phân tử hydrogen (mỗi phân tử 2 nguyên tử) + 1 phân tử nitrogen (2 nguyên tử) → 2 phân tử ammonia (mỗi phân tử 1 nitrogen và 3 hydrogen). Vòng trắng: nguyên tử hydrogen; vòng xám: nguyên tử nitrogen.",
          "The paper's model: 3 hydrogen molecules (2 atoms each) + 1 nitrogen molecule (2 atoms) → 2 ammonia molecules (1 nitrogen and 3 hydrogen each). Open circle: hydrogen atom; grey circle: nitrogen atom.")], items: [
      { id: "a", marks: 2, stim: [{ type: "table", caption: T("Bảng cần điền trên đề", "The table to complete on the paper"),
          head: ["", T("tổng số nguyên tử hydrogen", "total number of atoms of hydrogen"), T("tổng số nguyên tử nitrogen", "total number of atoms of nitrogen")],
          rows: [[T("chất phản ứng", "reactants"), "……", "……"], [T("sản phẩm", "product"), "……", "……"]], rowHead: true }],
        ask: T("(a) Điền bảng: tổng số nguyên tử hydrogen và nitrogen ở các chất phản ứng, và ở sản phẩm.", "(a) Complete the table: the total number of hydrogen and nitrogen atoms in the reactants, and in the product."),
        fields: [num(T("chất phản ứng – hydrogen", "reactants – hydrogen"), 6), num(T("chất phản ứng – nitrogen", "reactants – nitrogen"), 2),
          num(T("sản phẩm – hydrogen", "product – hydrogen"), 6), num(T("sản phẩm – nitrogen", "product – nitrogen"), 2)],
        think: [T("Đếm từng vòng trắng ở phía bên trái mũi tên (nhớ mỗi phân tử hydrogen có mấy nguyên tử), rồi đếm các vòng xám.", "Count every open circle on the left of the arrow (remember how many atoms each hydrogen molecule has), then count the grey ones."),
          T("Làm lại với hai phân tử ammonia bên phải. So sánh hai dòng: em có ngạc nhiên không?", "Do the same for the two ammonia molecules on the right. Compare the two rows: are you surprised?")],
        links: [L(2, "2.6", 6), X(8, "8.1"), L(8, "8.1", 3)],
        answer: A("Chất phản ứng: 6 nguyên tử hydrogen, 2 nguyên tử nitrogen. Sản phẩm: 6 nguyên tử hydrogen, 2 nguyên tử nitrogen (3 phân tử × 2 = 6 hydrogen; 2 phân tử ammonia × 3 = 6 hydrogen).",
          "Reactants: 6 hydrogen atoms, 2 nitrogen atoms. Product: 6 hydrogen atoms, 2 nitrogen atoms (3 molecules × 2 = 6 hydrogen; 2 ammonia molecules × 3 = 6 hydrogen).",
          "Bài 2.6, ý 7: sơ đồ hạt cho biết mỗi hạt gồm những nguyên tử nào. Mở rộng 8.1: trong phản ứng hoá học, nguyên tử không mất đi cũng không sinh ra, chỉ sắp xếp lại — nên số nguyên tử mỗi loại ở hai bên mũi tên bằng nhau (6 H và 2 N).",
          "Lesson 2.6, idea 7: a particle diagram shows which atoms make up each particle. Going further 8.1: in a chemical reaction atoms are not lost or created, only rearranged — so each kind of atom has the same number on both sides of the arrow (6 H and 2 N).") },
      { id: "b", marks: 1, ask: T("(b) Nêu một hạn chế (limitation) của mô hình này khi dùng để biểu diễn phản ứng.", "(b) Describe one limitation of the model for this chemical reaction."),
        think: [T("Mô hình nào cũng khác vật thật ở vài điểm. Nguyên tử thật có màu, có kích thước như trên hình không?", "Every model differs from the real thing somehow. Do real atoms have colours, or the sizes drawn here?"),
          T("Hình chỉ vẽ «trước» và «sau». Nó có cho thấy các hạt chuyển động, va chạm, hay các nguyên tử tách ra rồi nối lại thế nào không?", "The drawing shows only 'before' and 'after'. Does it show the particles moving, colliding, or how the atoms break apart and join up again?")],
        links: [X(1, "1.1"), L(2, "2.1", 8), L(2, "2.6", 6)],
        answer: A("Một hạn chế (chỉ cần một): nguyên tử thật không có màu và không có kích thước/tỉ lệ như hình vẽ; hoặc mô hình không cho thấy các nguyên tử tách ra và liên kết lại thế nào trong phản ứng; hoặc nó không cho thấy các hạt khí chuyển động, cách xa nhau; hoặc nó là hình 2 chiều, không cho thấy hình dạng thật của phân tử.",
          "One limitation (any one): real atoms are not coloured and are not the sizes/scale drawn; or the model does not show how the atoms break apart and bond again during the reaction; or it does not show that the gas particles move about and are far apart; or it is flat (2D), not the real shape of the molecules.",
          "Mở rộng 1.1: mô hình nào cũng có hạn chế — thường to hơn vật thật rất nhiều, làm bằng vật liệu khác, và các phần không hoạt động như thật. Bài 2.1, ý 9: có thể đánh giá điểm mạnh, điểm yếu của mô hình hạt. Ở đây mô hình chỉ đếm được nguyên tử; nó không cho thấy màu, kích thước, chuyển động thật hay cách các liên kết thay đổi.",
          "Going further 1.1: every model has limitations — usually far bigger than the real thing, made of different materials, its parts not working like the real ones. Lesson 2.1, idea 9: you can judge the strengths and weaknesses of a particle model. Here the model lets you count atoms, but it does not show real colours, sizes, movement or how the bonds change."),
        scheme: [P("một hạn chế hợp lý: không đúng màu / kích thước / tỉ lệ; không cho thấy liên kết bị phá và tạo lại; không cho thấy hạt chuyển động; hình 2 chiều", "a sensible limitation: wrong colour / size / scale; does not show bonds breaking and forming; does not show particles moving; 2D, not the real shape",
          ["colour", "color", "size", "scale", "bond", "move", "moving", "2d", "shape", "màu", "kích thước", "tỉ lệ", "liên kết", "chuyển động", "hình dạng"])] }
    ] },
    // ---------------- Q7 ----------------
    // Q7(a) is typed: the hints of every part of Q7 keep the key (thirty) out.
    { id: "2Q7", topic: T("Ba cốc nước nóng nguội dần", "Three beakers of hot water cooling down"),
      stim: [TXT("Lily tìm hiểu sự truyền nhiệt năng (thermal energy) ra khỏi ba cốc thuỷ tinh giống hệt nhau đựng nước. Nước nóng trong mỗi cốc có nhiệt độ ban đầu khác nhau. Cô đo nhiệt độ mỗi cốc sau mỗi 60 giây.",
          "Lily investigates the transfer of thermal energy from three identical glass beakers of water. The hot water in each beaker has a different starting temperature. She measures the temperature of each beaker every 60 seconds."),
        SVG(Q7_BEAKER, "Dụng cụ trên đề: nhiệt kế đặt trong nước nóng, đựng trong cốc thuỷ tinh trên mặt bàn.", "The equipment on the paper: a thermometer in hot water in a glass beaker on the bench."),
        { type: "table", caption: T("Bảng kết quả: nhiệt độ của nước (°C)", "Results: temperature of the water in °C"),
          head: [T("thời gian (giây)", "time in seconds"), T("cốc 1 (°C)", "beaker 1 in °C"), T("cốc 2 (°C)", "beaker 2 in °C"), T("cốc 3 (°C)", "beaker 3 in °C")],
          rows: [[0, 81, 90, 85], [60, 72, 80, 75], [120, 66, 73, 69], [180, 63, 69, 66], [240, 61, 66, 64], [300, 60, 63, 62]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Xét cốc 2. Tính phần trăm nhiệt độ đã giảm từ 0 giây đến 300 giây. Trình bày cách tính.", "(a) Look at beaker 2. Calculate the percentage decrease in temperature between 0 seconds and 300 seconds. Show your working."),
        fields: [num(T("phần trăm giảm (%)", "percentage decrease (%)"), 30, 0.5, "%")],
        think: [T("Bước 1: nhiệt độ của cốc 2 giảm đi bao nhiêu độ (lấy nhiệt độ đầu trừ nhiệt độ cuối)?", "Step 1: by how many degrees did beaker 2 cool (start temperature minus end temperature)?"),
          T("Bước 2: phần giảm đó bằng bao nhiêu phần của nhiệt độ ban đầu? Chia cho nhiệt độ ban đầu (không phải nhiệt độ cuối), rồi nhân 100.", "Step 2: what fraction of the starting temperature is that drop? Divide by the starting temperature (not the final one), then multiply by 100.")],
        links: [X(3, "3.7"), L(3, "3.7", 9)],
        answer: A("Giảm: 90 − 63 = 27 °C. Phần trăm giảm = 27 ÷ 90 × 100 = 30 %.", "Decrease: 90 − 63 = 27 °C. Percentage decrease = 27 ÷ 90 × 100 = 30 %.",
          "Mở rộng 3.7: phần trăm giảm = (giá trị đầu − giá trị cuối) ÷ giá trị đầu × 100. Bài 3.7, ý 10: thí nghiệm đo nhiệt độ cốc trà nóng theo thời gian. Cốc 2: từ 90 °C còn 63 °C → giảm 27 °C, tức 27/90 = 0,3 = 30 %.",
          "Going further 3.7: percentage decrease = (start value − end value) ÷ start value × 100. Lesson 3.7, idea 10: the experiment measures the temperature of a hot cup of tea over time. Beaker 2: from 90 °C to 63 °C → a drop of 27 °C, and 27/90 = 0.3 = 30 %.") },
      { id: "b", marks: 1, ask: T("(b) Gợi ý một biến (variable) mà Lily phải giữ không đổi (biến kiểm soát) trong khảo sát.", "(b) Suggest one variable that Lily must control (keep the same) in her investigation."),
        think: [T("Lily cố ý thay đổi điều gì giữa ba cốc? Đó là biến cô thay đổi — không phải câu trả lời.", "What does Lily change on purpose between the three beakers? That is the variable she changes — not the answer."),
          T("Còn điều gì khác cũng làm nước nguội nhanh hay chậm? Nghĩ về lượng nước, nơi đặt cốc, không khí xung quanh.", "What else could make the water cool faster or slower? Think about the amount of water, where the beakers stand, the air around them.")],
        links: [X(8, "8.3"), L(8, "8.3", 4)],
        answer: A("Thể tích (lượng) nước trong mỗi cốc. (Cũng đúng: nhiệt độ phòng / không khí xung quanh; nơi đặt cốc, ví dụ không để gần gió hoặc cửa sổ; cùng loại/cỡ cốc; thời điểm đo; vị trí đặt nhiệt kế trong nước.)",
          "The volume (amount) of water in each beaker. (Also right: the room / surrounding air temperature; where the beakers are placed, e.g. away from draughts or windows; the same type/size of beaker; the times of the readings; where the thermometer sits in the water.)",
          "Mở rộng 8.3: biến kiểm soát là những thứ phải giữ nguyên để thí nghiệm công bằng; Bài 8.3, ý 5: các thứ có thể thay đổi gọi là biến. Lily thay đổi nhiệt độ ban đầu và đo nhiệt độ theo thời gian; lượng nước và nhiệt độ phòng cũng ảnh hưởng tới tốc độ nguội nên phải giữ nguyên.",
          "Going further 8.3: control variables are the things kept the same for a fair test; Lesson 8.3, idea 5: the things that can change are called variables. Lily changes the starting temperature and measures the temperature over time; the volume of water and the room temperature also affect how fast it cools, so they must be kept the same."),
        scheme: [P("một biến kiểm soát hợp lý: thể tích nước / nhiệt độ phòng / vị trí đặt cốc / loại cốc / thời gian đo", "a sensible control variable: volume of water / room temperature / position of beakers / type of beaker / timing",
          ["volume", "amount of water", "room temperature", "surrounding", "draught", "position", "same beaker", "thể tích", "lượng nước", "nhiệt độ phòng", "vị trí", "cùng loại cốc"])] },
      { id: "c", marks: 2, stim: [SVG(Q7_GRID, "Khung đồ thị trên đề (để trống): thời gian 0–330 giây (mỗi ô nhỏ 6 giây), nhiệt độ 58–82 °C (mỗi ô nhỏ 0,4 °C).", "The empty grid on the paper: time 0–330 seconds (each small square 6 s), temperature 58–82 °C (each small square 0.4 °C).")],
        ask: T("(c) Hoàn thành đồ thị cho cốc 1: chấm tất cả các điểm của cốc 1 và vẽ một đường cong trơn phù hợp nhất (smooth curve of best fit).", "(c) Complete the graph for beaker 1: plot all the points for beaker 1 and draw a smooth curve of best fit."),
        think: [T("Lấy sáu cặp số (thời gian; nhiệt độ cốc 1) trong bảng. Mỗi ô nhỏ trên trục ngang và trục dọc ứng với bao nhiêu? Đếm cẩn thận trước khi chấm.", "Take the six pairs (time; beaker 1 temperature) from the table. What is one small square worth on each axis? Count carefully before you plot."),
          T("Đường cong trơn đi qua hoặc rất gần các điểm, không nối từng điểm bằng đoạn thẳng gấp khúc. Nước nguội nhanh lúc đầu hay lúc sau?", "A smooth curve goes through or very close to the points — do not join them dot to dot with straight pieces. Does the water cool faster at the start or later?")],
        links: [L(2, "2.2", 9), X(6, "6.2"), X(3, "3.7")],
        answer: A("Chấm 6 điểm: (0; 81), (60; 72), (120; 66), (180; 63), (240; 61), (300; 60), mỗi điểm chính xác trong nửa ô nhỏ. Vẽ một đường cong trơn đi xuống, dốc lúc đầu rồi thoải dần, đi qua hoặc sát các điểm.",
          "Plot the 6 points (0, 81), (60, 72), (120, 66), (180, 63), (240, 61), (300, 60), each within half a small square. Draw one smooth curve going down — steep at first, then flatter — through or very close to the points.",
          "Bài 2.2, ý 10: vẽ đồ thị với thời gian trên trục ngang, nhiệt độ trên trục dọc. Mở rộng 6.2: đường phù hợp nhất đi sát các điểm, không nối từng điểm. Mở rộng 3.7: cốc trà nóng nguội nhanh lúc đầu rồi chậm dần — nên đường của cốc 1 là một đường cong trơn, dốc rồi thoải.",
          "Lesson 2.2, idea 10: plot time on the horizontal axis and temperature on the vertical axis. Going further 6.2: a line of best fit runs close to the points instead of joining them dot to dot. Going further 3.7: a hot cup of tea cools quickly at first, then more slowly — so beaker 1 gives a smooth curve, steep then flatter."),
        scheme: [P("chấm đúng cả 6 điểm (sai số trong nửa ô nhỏ)", "all 6 points plotted correctly (within half a small square)", ["81", "72", "66", "63", "61", "60", "điểm", "points", "plot"]),
          P("một đường cong trơn phù hợp nhất (không nối gấp khúc), đi xuống và thoải dần", "a single smooth curve of best fit (not dot to dot), going down and levelling off", ["smooth", "curve", "best fit", "trơn", "đường cong", "phù hợp"])] }
    ] }
  ] });
})();

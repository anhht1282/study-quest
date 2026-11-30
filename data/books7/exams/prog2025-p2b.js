// 📝 Cambridge Lower Secondary Progression Test 2025, Stage 7 Science, Paper 2 — questions 8–14 (part p2b).
// Format: EXAM_GUIDE.md. No official mark scheme: the answers and scheme points are written by us in mark-scheme style.
// Questions 1–7 live in prog2025-p2a.js (same exam header, repeated because files load in any order).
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
  const head = function (x2, y2, a) {
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + " Z' fill='currentColor' stroke-width='1'/>";
  };
  const arrow = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2) + head(x2, y2, Math.atan2(y2 - y1, x2 - x1)); };
  const FILL = function (o) { return " fill='currentColor' fill-opacity='" + o + "'"; };
  // light bulb with rays; rot = 0 points the cap up, 90 points it right
  const bulb = function (x, y, rot) {
    let s = "<g transform='translate(" + x + " " + y + ") rotate(" + rot + ")'>" + circ(0, 4, 11, FILL(0.06)) +
      "<rect x='-6' y='-16' width='12' height='9' rx='1.5'/>" + ln(-6, -12.5, 6, -12.5, " stroke-width='0.8'") + "<path d='M-3,6 L0,-1 L3,6' stroke-width='0.8'/></g>";
    [0, 45, 90, 135, 180].forEach(function (d) {
      const a = (d + rot + 0) * Math.PI / 180;
      s += ln(r1(x + 17 * Math.cos(a)), r1(y + 4 * Math.cos(rot * Math.PI / 180) + 17 * Math.sin(a)), r1(x + 24 * Math.cos(a)), r1(y + 4 * Math.cos(rot * Math.PI / 180) + 24 * Math.sin(a)), " stroke-width='1.2'");
    });
    return s;
  };

  // Q8: cross-section at a plate boundary — the ocean plate slides under the other plate; two volcanoes on the land
  // with magma chambers, ash clouds, and position X on the outer slope of the right-hand volcano
  const Q8_VOLCANO = (function () {
    let s = SVG0(400, 236);
    s += "<path d='M20,72 L178,72 L180,86 C168,84 156,82 140,82 L20,84 Z'" + FILL(0.15) + "/>";                          // ocean
    s += "<path d='M20,100 L130,96 C158,96 178,108 192,124 L236,196 L20,196 Z'" + FILL(0.45) + " stroke='none'/>";       // mantle under the ocean plate
    s += "<path d='M254,196 L221,142 C236,130 262,127 290,128 L380,126 V196 Z'" + FILL(0.45) + " stroke='none'/>";     // mantle under the land
    s += "<path d='M20,84 L140,82 C168,84 186,94 200,108 L254,196 M20,100 L130,96 C158,96 178,108 192,124 L236,196'/>";   // the ocean plate sliding down
    s += "<path d='M221,142 C236,130 262,127 290,128 L380,126'/>" + "<path d='M20,72 V196 H380'/>";
    s += "<path d='M178,72 C192,70 206,66 222,64 L262,60 L270,60 L284,64 L298,58 L306,58 L318,66 L346,76 L380,80 V126'/>";   // land surface
    s += "<path d='M266,60 L264,92 C250,98 248,112 262,114 C272,116 272,108 280,112 C292,114 292,98 274,94 L272,60' stroke-width='1.2'" + FILL(0.1) + "/>";
    s += "<path d='M300,58 L298,100 C288,104 286,116 296,120 C304,124 306,112 314,116 C326,118 324,102 306,98 L304,58' stroke-width='1.2'" + FILL(0.1) + "/>";
    s += "<path d='M266,58 C262,46 270,40 268,32 C276,24 286,30 290,22 C300,16 312,22 318,14 C330,10 334,20 324,26 C318,34 306,32 300,40 C292,46 282,44 276,52 Z' stroke-width='1.1'/>";
    s += "<path d='M302,56 C300,46 308,42 308,34 C318,28 326,34 332,26 C342,20 352,26 358,18 C368,16 368,28 358,32 C350,40 338,38 332,46 C324,52 314,50 308,56 Z' stroke-width='1.1'/>";
    s += ln(60, 64, 70, 76, " stroke-width='0.9'") + tx(40, 60, "ocean", "start", 12.5);
    s += tx(196, 44, "volcanoes", "end", 12.5) + ln(198, 42, 266, 58, " stroke-width='0.9'") + ln(198, 42, 300, 56, " stroke-width='0.9'");
    s += ln(314, 64, 352, 52, " stroke-width='0.9'") + tx(354, 50, "position", "start", 12.5) + tx(354, 64, "<tspan font-weight='bold'>X</tspan>", "start", 13);
    s += ln(80, 90, 70, 206, " stroke-width='0.9'") + tx(58, 218, "tectonic plate", "middle", 12.5);
    s += ln(120, 150, 150, 206, " stroke-width='0.9'") + ln(250, 158, 168, 208, " stroke-width='0.9'") + tx(160, 220, "mantle", "middle", 12.5);
    s += ln(340, 104, 342, 206, " stroke-width='0.9'") + tx(340, 220, "tectonic plate", "middle", 12.5);
    return s + "</svg>";
  })();

  // Q9: a potted plant in a box — after 2 days with the lamp above (upright), after 2 more days with the lamp at the side (bent towards it)
  const Q9_PLANTS = (function () {
    const flower = function (x, y, rot) {
      let f = "<g transform='translate(" + x + " " + y + ") rotate(" + rot + ")'>";
      for (let k = -60; k <= 60; k += 20) f += "<ellipse cx='" + r1(16 * Math.sin(k * Math.PI / 180)) + "' cy='" + r1(-14 * Math.cos(k * Math.PI / 180)) + "' rx='4' ry='10' transform='rotate(" + k + " " + r1(16 * Math.sin(k * Math.PI / 180)) + " " + r1(-14 * Math.cos(k * Math.PI / 180)) + ")'" + FILL(0.3) + " stroke-width='1'/>";
      return f + "<path d='M-9,0 Q0,8 9,0 Z'" + FILL(0.5) + " stroke-width='1'/></g>";
    };
    const leaf = function (x, y, rot) { return "<ellipse cx='" + x + "' cy='" + y + "' rx='13' ry='4' transform='rotate(" + rot + " " + x + " " + y + ")'" + FILL(0.35) + " stroke-width='1'/>"; };
    const pot = function (x) { return "<path d='M" + (x - 18) + ",196 L" + (x - 14) + ",216 H" + (x + 14) + " L" + (x + 18) + ",196 Z'" + FILL(0.1) + "/>" + "<rect x='" + (x - 20) + "' y='190' width='40' height='7'/>"; };
    let s = SVG0(400, 252);
    s += "<path d='M86,60 H50 V220 H170 V60 H134'/>" + bulb(110, 30, 0);
    s += pot(110) + "<path d='M110,190 C110,160 109,120 110,92'/>" + leaf(96, 152, 30) + leaf(124, 132, -30) + leaf(98, 120, 35) + flower(110, 90, 0);
    s += "<path d='M330,76 V60 H210 V220 H330 V132'/>" + bulb(362, 102, 90);
    s += pot(250) + "<path d='M250,190 C252,160 262,130 286,116 C300,108 310,104 316,102'/>" + leaf(240, 154, 50) + leaf(278, 130, -10) + leaf(262, 112, 70) + flower(318, 102, 75);
    s += ln(30, 150, 50, 156, " stroke-width='0.9'") + tx(26, 150, "box", "end", 12.5);
    s += ln(330, 168, 352, 162, " stroke-width='0.9'") + tx(356, 164, "box", "start", 12.5);
    s += tx(110, 242, "after first 2 days", "middle", 12.5, true) + tx(270, 242, "after next 2 days", "middle", 12.5, true);
    return s + "</svg>";
  })();

  // Q11: Yuri stands on the beach next to a tall cliff and claps once; the sea is to the right
  const Q11_CLIFF = (function () {
    let s = SVG0(360, 210);
    s += "<path d='M10,150 V22 L150,18 V62 L196,60 V146 L150,146 L154,156 L10,156'" + FILL(0.06) + "/>";
    s += "<path d='M40,40 v20 M100,30 v26 M60,100 v30 M120,90 v24 M170,80 v20' stroke-width='0.7' stroke-dasharray='3 3'/>";
    s += "<path d='M10,156 L154,156 L196,146 L350,146' stroke-width='1.2'/>";
    s += "<path d='M150,206 C190,180 230,186 260,170 C280,162 300,160 350,152 V206 Z'" + FILL(0.22) + " stroke='none'/>";
    s += "<path d='M270,176 C290,170 310,172 330,166 M240,192 C262,186 288,188 312,182' stroke-width='0.8' stroke-opacity='0.6'/>";
    s += circ(214, 104, 4.5, FILL(0.3)) + "<path d='M214,109 V130 M214,130 L210,146 M214,130 L218,146 M214,113 L206,100 L208,94 M214,113 L210,98 L212,92'/>";
    s += ln(232, 96, 254, 84, " stroke-width='0.9'") + tx(258, 84, "Yuri", "start", 12.5) + tx(80, 186, "cliff", "middle", 12.5) + tx(300, 140, "sea", "middle", 12.5);
    return s + "</svg>";
  })();

  // Q13: the circuit — a cell at the top; ammeter A1 on the left side, A3 on the right side; along the bottom lamp, A2, lamp
  const Q13_CIRCUIT = (function () {
    const meter = function (x, y, n) { return circ(x, y, 12, FILL(0) + " stroke-width='1.4'") + tx(x - 1, y + 4, "A<tspan font-size='9' dy='3'>" + n + "</tspan>", "middle", 12); };
    const lamp = function (x, y) { return circ(x, y, 11, " stroke-width='1.4'") + ln(x - 7.8, y - 7.8, x + 7.8, y + 7.8) + ln(x - 7.8, y + 7.8, x + 7.8, y - 7.8); };
    let s = SVG0(300, 170);
    s += "<path d='M146,30 H60 V68 M60,92 V140 H94 M116,140 H138 M162,140 H184 M206,140 H240 V92 M240,68 V30 H154'/>";
    s += ln(146, 16, 146, 44, " stroke-width='1.6'") + ln(154, 22, 154, 38, " stroke-width='3.2'");
    s += meter(60, 80, 1) + meter(240, 80, 3) + lamp(105, 140) + meter(150, 140, 2) + lamp(195, 140);
    return s + "</svg>";
  })();

  // Q14(a): the food web (arrows point from the organism eaten to the organism that eats it)
  const Q14_WEB = (function () {
    const P = { lion: [95, 26], giraffe: [31, 114], rhino: [160, 114], tree: [95, 200], eagle: [314, 26], snake: [267, 76], cheetah: [388, 74],
      oxpecker: [231, 114], fox: [316, 114], cricket: [233, 200], mouse: [316, 200], deer: [388, 200], grass: [316, 276] };
    let s = SVG0(430, 286);
    Object.keys(P).forEach(function (k) { s += tx(P[k][0], P[k][1], k, "middle", 13, true); });
    const go = function (a, b) {   // from the bottom word a (top of its text) to the upper word b (under its text)
      const p = P[a], q = P[b], d = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const sx = p[0], sy = p[1] - 15, ex2 = q[0], ey = q[1] + 6, k = 0.12;
      return arrow(r1(sx + (ex2 - sx) * k), r1(sy + (ey - sy) * k), r1(ex2 - (ex2 - sx) * k * (d > 80 ? 0.6 : 1)), r1(ey - (ey - sy) * k * (d > 80 ? 0.6 : 1)));
    };
    [["tree", "giraffe"], ["tree", "rhino"], ["giraffe", "lion"], ["rhino", "lion"], ["grass", "cricket"], ["grass", "mouse"], ["grass", "deer"],
      ["cricket", "oxpecker"], ["mouse", "fox"], ["oxpecker", "snake"], ["fox", "snake"], ["snake", "eagle"], ["deer", "cheetah"], ["cheetah", "eagle"]]
      .forEach(function (e) { s += go(e[0], e[1]); });
    s += "<path d='M296,272 C220,262 176,200 164,126'/>" + head(164, 124, Math.atan2(124 - 150, 164 - 168));
    return s + "</svg>";
  })();

  // Q14(b): Mia's bar chart — energy content (kJ) at trophic levels 1–4: 20 000, 3000, 1000, 500
  const Q14_BARS = (function () {
    const X0 = 70, Y0 = 12, W = 240, H = 240;
    const py = function (v) { return r1(Y0 + H - v / 20000 * H); }, px = function (c) { return r1(X0 + c * W / 30); };
    let s = SVG0(330, 300);
    for (let i = 0; i <= 40; i++) {
      const w = i % 10 === 0 ? " stroke-width='1' stroke-opacity='0.85'" : i % 5 === 0 ? " stroke-width='0.7' stroke-opacity='0.55'" : " stroke-width='0.4' stroke-opacity='0.3'";
      s += ln(X0, py(i * 500), X0 + W, py(i * 500), w);
    }
    for (let c = 0; c <= 30; c++) s += ln(px(c), Y0, px(c), Y0 + H, c % 5 === 0 ? " stroke-width='0.7' stroke-opacity='0.55'" : " stroke-width='0.4' stroke-opacity='0.3'");
    s += ln(X0, Y0, X0, Y0 + H, " stroke-width='1.4'") + ln(X0, Y0 + H, X0 + W, Y0 + H, " stroke-width='1.4'");
    [[2, 20000], [9, 3000], [16, 1000], [23, 500]].forEach(function (b, i) {
      s += "<rect x='" + px(b[0]) + "' y='" + py(b[1]) + "' width='" + r1(5 * W / 30) + "' height='" + r1(b[1] / 20000 * H) + "'" + FILL(0.12) + " stroke-width='1.4'/>";
      s += tx(r1(px(b[0]) + 2.5 * W / 30), Y0 + H + 16, i + 1, "middle", 12.5);
    });
    ["0", "5000", "10 000", "15 000", "20 000"].forEach(function (l, i) { s += ln(X0 - 4, py(i * 5000), X0, py(i * 5000)) + tx(X0 - 7, py(i * 5000) + 4, l, "end", 12); });
    s += tx(X0 + W / 2, Y0 + H + 36, "trophic level", "middle", 12.5);
    s += tx(16, Y0 + H / 2, "energy content in kJ", "middle", 12.5, false, " transform='rotate(-90 16 " + (Y0 + H / 2) + ")'");
    return s + "</svg>";
  })();

  const TICK = [T("✓ đúng (đánh dấu)", "✓ correct (tick)"), T("✗ sai (để trống)", "✗ wrong (leave empty)")];
  const LETTERS = ["A", "B", "C", "D"];

  ex.parts.push({ id: "p2b", order: 2, title: T("Paper 2 — câu 8–14", "Paper 2 — questions 8–14"), questions: [
    // ---------------- Q8 ----------------
    { id: "2Q8", topic: T("Núi lửa ở ranh giới mảng kiến tạo và các khí trong không khí", "Volcanoes at plate boundaries and the gases in the air"),
      stim: [TXT("Núi lửa hình thành ở ranh giới giữa các mảng kiến tạo (tectonic plates).", "Volcanoes form at the boundaries of tectonic plates."),
        SVG(Q8_VOLCANO, "Hình trên đề (mặt cắt): đại dương, hai mảng kiến tạo, lớp manti, hai núi lửa đang phun và vị trí X trên sườn một núi lửa.", "The paper's diagram (a cross-section): the ocean, two tectonic plates, the mantle, two erupting volcanoes and position X on the side of one volcano."),
        { type: "table", caption: T("Phần trăm các khí trong không khí ở vị trí X", "Percentages of gases in the air at position X"),
          head: [T("tên khí", "name of gas"), T("ngay trước khi phun", "just before eruption"), T("trong khi phun", "during eruption"), T("sau khi phun", "after eruption")],
          rows: [["nitrogen", 75, 3, 78], ["oxygen", 18, 0, 20], ["argon", 1, 0, 1], [T("carbon dioxide", "carbon dioxide"), 6, 97, 1]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Mô tả vì sao các mảng kiến tạo chuyển động.", "(a) Describe why tectonic plates move."),
        think: [T("Các mảng kiến tạo nằm trên lớp nào? Lớp đó rắn chắc hay có thể chảy?", "What layer do the tectonic plates rest on? Is that layer rigid, or can it flow?"),
          T("Cái gì làm cho đá trong lớp đó chuyển động? Nghĩ tới nhiệt từ sâu bên trong Trái Đất, và cái gì xảy ra với chất lỏng nóng: nó dâng lên hay chìm xuống?", "What makes the rock in that layer move? Think of the heat from deep inside the Earth, and what a hot fluid does: rise or sink?")],
        links: [L(6, "6.3", 10), X(6, "6.3"), L(6, "6.3", 2)],
        answer: A("Các mảng kiến tạo nằm trên lớp manti nóng, có thể chảy (đá nóng chảy/dẻo, magma). Nhiệt từ lõi làm đá trong manti nóng lên rồi dâng lên, nguội đi rồi chìm xuống — tạo thành dòng đối lưu (convection current). Dòng chảy chậm này kéo các mảng kiến tạo bên trên di chuyển.",
          "The tectonic plates rest on the hot mantle, which can flow (molten / soft rock, magma). Heat from the core makes the mantle rock heat up and rise, then cool and sink — convection currents. This slow flow drags the plates on top along.",
          "Bài 6.3, ý 11: các mảng kiến tạo di chuyển chậm trên đá lỏng (magma) bên dưới; ý 3: manti là đá nóng chảy có thể chảy. Mở rộng 6.3: nhiệt từ lõi tạo dòng đối lưu trong manti — đá nóng dâng lên, nguội rồi chìm xuống — và dòng này kéo các mảng trôi đi vài cm mỗi năm.",
          "Lesson 6.3, idea 11: tectonic plates move slowly on the liquid rock (magma) beneath them; idea 3: the mantle is molten rock that can flow. Going further 6.3: heat from the core makes convection currents in the mantle — hot rock rises, cools and sinks — and these currents drag the plates along a few cm a year."),
        scheme: [P("manti (magma) nóng, có thể chảy / chuyển động bên dưới các mảng", "the mantle (magma) under the plates is hot and can flow / moves", ["mantle", "magma", "molten", "flow", "liquid", "manti", "nóng chảy", "chảy"]),
          P("dòng đối lưu: nhiệt từ lõi làm đá nóng dâng lên, nguội chìm xuống, kéo các mảng đi", "convection currents: heat from the core makes hot rock rise and cool rock sink, dragging the plates", ["convection", "heat", "rise", "sink", "core", "đối lưu", "nhiệt", "dâng lên", "chìm"])] },
      { id: "b1", marks: 2, ask: T("(b)(i) Phần trăm các khí ngay trước và sau khi núi lửa phun là khác nhau. Mô tả hai điểm khác nhau.", "(b)(i) The percentages of gases in the air just before and after an eruption are different. Describe two of these differences."),
        think: [T("Chỉ so hai cột «ngay trước khi phun» và «sau khi phun» (bỏ qua cột «trong khi phun»). Đi từng dòng một.", "Compare only the 'just before' and 'after' columns (ignore 'during'). Go row by row."),
          T("Với mỗi khí: sau khi phun, phần trăm tăng, giảm hay giữ nguyên? Ghi cả hai con số để câu trả lời rõ ràng.", "For each gas: after the eruption, did its percentage go up, go down or stay the same? Quote both numbers to make your answer clear.")],
        links: [L(2, "2.7", 6), L(2, "2.7", 7)],
        answer: A("Hai điểm bất kỳ: (1) sau khi phun có nhiều nitrogen hơn (78 % so với 75 %); (2) sau khi phun có nhiều oxygen hơn (20 % so với 18 %); (3) sau khi phun có ít carbon dioxide hơn (1 % so với 6 %). (Argon giữ nguyên 1 % — không phải điểm khác.)",
          "Any two: (1) there is more nitrogen after the eruption (78 % compared with 75 %); (2) there is more oxygen after (20 % compared with 18 %); (3) there is less carbon dioxide after (1 % compared with 6 %). (Argon stays at 1 % — not a difference.)",
          "Bài 2.7, ý 7: không khí là hỗn hợp, khoảng 78 % nitrogen, 21 % oxygen, 1 % các khí khác; ý 8: thành phần không khí thay đổi do khí thải tự nhiên và hoạt động của con người. Đọc bảng: sau khi phun, không khí ở X trở lại gần thành phần bình thường (nitrogen, oxygen tăng; carbon dioxide giảm).",
          "Lesson 2.7, idea 7: air is a mixture of about 78 % nitrogen, 21 % oxygen and 1 % other gases; idea 8: the composition of air changes because of natural emissions and human activity. Reading the table: after the eruption the air at X goes back towards normal air (more nitrogen and oxygen, less carbon dioxide)."),
        scheme: [P("nitrogen sau khi phun nhiều hơn (75 → 78 %)", "more nitrogen after (75 → 78 %)", ["nitrogen"]),
          P("oxygen sau khi phun nhiều hơn (18 → 20 %)", "more oxygen after (18 → 20 %)", ["oxygen"]),
          P("carbon dioxide sau khi phun ít hơn (6 → 1 %)", "less carbon dioxide after (6 → 1 %)", ["carbon dioxide", "co2"])] },
      { id: "b2", marks: 1, stim: [TXT("Một nhà khoa học dự đoán: «Có thể biết khi nào một núi lửa sắp phun, nhờ phần trăm carbon dioxide trong không khí trên sườn núi lửa tăng lên.» Trên đề có hai ô: yes / no.",
          "A scientist makes a prediction: 'It is possible to tell when a volcano is just about to erupt when the percentage of carbon dioxide in the air on the side of the volcano increases.' The paper has two boxes: yes / no.")],
        ask: T("(b)(ii) Số liệu trong bảng có ủng hộ dự đoán này không? Đánh dấu yes hoặc no, rồi giải thích bằng thông tin trong bảng.", "(b)(ii) Does the data in the table support this prediction? Tick yes or no, then explain using information from the table."),
        think: [T("Tìm dòng carbon dioxide. «Ngay trước khi phun» nó là bao nhiêu phần trăm? So với lúc bình thường (sau khi phun) thì cao hơn hay thấp hơn?", "Find the carbon dioxide row. What is its percentage 'just before' the eruption? Is that higher or lower than normal (after the eruption)?"),
          T("Câu trả lời một điểm cần cả hai: chọn yes/no và một con số trong bảng làm bằng chứng.", "The one mark needs both: the yes/no choice and a number from the table as evidence.")],
        links: [L(2, "2.7", 7), X(3, "3.3"), L(6, "6.4", 8)],
        answer: A("Yes (có). Ngay trước khi phun, carbon dioxide là 6 % — cao hơn nhiều so với sau khi phun (1 %), nên lượng carbon dioxide tăng lên báo hiệu núi lửa sắp phun.",
          "Yes. Just before the eruption carbon dioxide is 6 % — much higher than after the eruption (1 %), so a rise in carbon dioxide comes before the eruption.",
          "Bài 2.7, ý 8: thành phần không khí thay đổi vì khí thải tự nhiên. Bài 6.4, ý 9: magma chứa khí hoà tan; khi magma dâng lên, khí thoát ra trước. Bảng cho thấy carbon dioxide ngay trước khi phun (6 %) cao hơn sau khi phun (1 %) — số liệu ủng hộ dự đoán. (Mở rộng 3.3: kết luận dựa vào số liệu; ở đây chỉ có một lần đo, nên kết luận chưa thật chắc.)",
          "Lesson 2.7, idea 8: the composition of air changes because of natural emissions. Lesson 6.4, idea 9: magma contains dissolved gas, which escapes as the magma rises. The table shows carbon dioxide just before the eruption (6 %) higher than after it (1 %) — the data support the prediction. (Going further 3.3: a conclusion must rest on the data; with only one set of readings it is not yet certain.)"),
        scheme: [P("yes + dẫn số liệu: carbon dioxide ngay trước khi phun 6 %, cao hơn sau khi phun 1 %", "yes + data: carbon dioxide just before is 6 %, higher than 1 % after", ["6 %", "6%", "higher", "more", "increase", "yes", "cao hơn", "nhiều hơn", "tăng"])] },
      { id: "c", marks: 1, ask: T("(c) Nêu một lí do khác làm phần trăm carbon dioxide trong không khí tăng lên.", "(c) Write down one other reason for an increase in the percentage of carbon dioxide in air."),
        think: [T("Ngoài núi lửa, con người làm gì mà thải nhiều carbon dioxide nhất? Nghĩ tới xe cộ, nhà máy điện, bếp lửa.", "Apart from volcanoes, what do people do that gives out the most carbon dioxide? Think of cars, power stations, fires."),
          T("Còn sinh vật: quá trình nào trong mọi tế bào sống giải phóng năng lượng và thải carbon dioxide?", "And living things: what process in every living cell releases energy and gives out carbon dioxide?")],
        links: [X(2, "2.7"), L(8, "8.1", 5), X(7, "7.4"), L(4, "4.1", 6)],
        answer: A("Đốt nhiên liệu hoá thạch (than, dầu, khí đốt — xe cộ, nhà máy điện). (Cũng đúng: đốt cháy / cháy rừng; chặt phá rừng; hô hấp của sinh vật; sự phân huỷ do vi sinh vật.)",
          "Burning fossil fuels (coal, oil, gas — cars, power stations). (Also right: burning / combustion, forest fires; cutting down forests (deforestation); respiration by living things; decay by microorganisms.)",
          "Mở rộng 2.7: carbon dioxide trong không khí đã tăng từ khoảng 280 lên hơn 420 phần triệu, chủ yếu do đốt nhiên liệu hoá thạch. Bài 8.1, ý 6: đốt cháy là phản ứng với oxygen trong không khí. Mở rộng 7.4: sinh vật phân giải hô hấp, thải carbon dioxide; Bài 4.1, ý 7: sinh vật bài tiết carbon dioxide.",
          "Going further 2.7: carbon dioxide in the air has risen from about 280 to over 420 parts per million, mainly from burning fossil fuels. Lesson 8.1, idea 6: burning is a reaction with the oxygen in the air. Going further 7.4: decomposers respire and give out carbon dioxide; Lesson 4.1, idea 7: organisms excrete carbon dioxide."),
        scheme: [P("một nguồn hợp lý: đốt nhiên liệu hoá thạch / đốt cháy / chặt phá rừng / hô hấp / phân huỷ", "a sensible source: burning fossil fuels / combustion / deforestation / respiration / decay",
          ["fossil", "burn", "combustion", "fire", "deforestation", "cutting down", "respiration", "decay", "đốt", "cháy", "phá rừng", "hô hấp", "phân huỷ", "nhiên liệu"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "2Q9", topic: T("Cây trong hộp có đèn, và virus có phải là sinh vật?", "A plant in a box with a lamp, and are viruses living organisms?"),
      items: [
      { id: "a", marks: 2, stim: [TXT("Một cây được đặt vào hộp có một nguồn sáng trong 2 ngày. Sau đó vị trí nguồn sáng được đổi và cây được để thêm 2 ngày nữa. Hình cho thấy cây sau 2 ngày đầu và sau 2 ngày tiếp theo.",
          "A plant is put into a box with a light source for 2 days. The position of the light source is then changed and the plant is left for 2 more days. The diagram shows the plant after the first 2 days and after the next 2 days."),
        SVG(Q9_PLANTS, "Hình trên đề: bên trái, đèn ở phía trên hộp và cây mọc thẳng; bên phải, đèn ở bên cạnh hộp và thân cây đã cong, bông hoa hướng về phía đèn.", "The paper's diagram: on the left the lamp is above the box and the plant grows straight up; on the right the lamp is at the side of the box and the stem has bent, with the flower facing the lamp.")],
        ask: T("(a) Giải thích vì sao hình vẽ cho thấy cây là một sinh vật sống (living organism). Nêu hai lí do.", "(a) Explain how the diagram shows that the plant is a living organism. Give two reasons."),
        think: [T("Nhớ bảy đặc trưng của sinh vật (MRS GREN). Đặc trưng nào em có thể «nhìn thấy» khi so hai hình?", "Remember the seven characteristics of living things (MRS GREN). Which of them can you actually 'see' by comparing the two drawings?"),
          T("Cây đã «biết» đèn chuyển chỗ — đó là đặc trưng nào? Và thân cây đổi hướng, đổi hình dạng — đó là đặc trưng nào?", "The plant 'noticed' that the lamp moved — which characteristic is that? And the stem changed direction and shape — which characteristic is that?")],
        links: [L(4, "4.1", 5), L(4, "4.1", 4), L(4, "4.1", 3), X(4, "4.1")],
        answer: A("Hai lí do bất kỳ: (1) cảm ứng (sensitivity): cây phát hiện được ánh sáng đổi hướng và phản ứng lại; (2) vận động (movement): thân cây uốn cong, bông hoa quay về phía đèn; (3) sinh trưởng (growth): cây mọc / lớn lên về phía ánh sáng.",
          "Any two: (1) sensitivity: the plant detects the change in the direction of the light and responds to it; (2) movement: the stem bends and the flower turns towards the lamp; (3) growth: the plant grows towards the light.",
          "Bài 4.1, ý 6: sinh vật cảm ứng với những thay đổi xung quanh; ý 5: sinh vật vận động, thay đổi hình dạng và vị trí cơ thể; ý 4: mọi sinh vật đều sinh trưởng. Mở rộng 4.1: cây cũng vận động, chỉ là chậm — chồi cây quay về phía ánh sáng. Hình vẽ cho thấy đúng các đặc trưng này.",
          "Lesson 4.1, idea 6: organisms are sensitive to changes around them; idea 5: organisms move, changing the shape and position of their bodies; idea 4: all living organisms grow. Going further 4.1: plants move too, just slowly — shoots turn towards the light. The drawings show exactly these characteristics."),
        scheme: [P("cảm ứng: cây phát hiện / phản ứng với ánh sáng đổi hướng", "sensitivity: it detects / responds to the change in light", ["sensitiv", "respond", "detect", "sense", "cảm ứng", "phản ứng", "nhận biết"]),
          P("vận động: thân cong, hoa quay về phía đèn", "movement: the stem bends / the flower turns towards the light", ["move", "bend", "bent", "turn", "vận động", "cong", "quay"]),
          P("sinh trưởng: cây mọc / lớn lên về phía ánh sáng", "growth: it grows towards the light", ["grow", "growth", "sinh trưởng", "lớn lên", "mọc"])] },
      { id: "b", marks: 1, ask: T("(b) Nêu một lí do để xếp virus vào nhóm sinh vật sống.", "(b) Write down one reason for classifying viruses as living organisms."),
        think: [T("Trong bảy đặc trưng của sinh vật, virus làm được đặc trưng nào (dù chỉ khi ở trong một tế bào khác)?", "Of the seven characteristics of living things, which one can a virus do (even if only inside another cell)?"),
          T("Bên trong lớp vỏ protein của virus có gì — và «chỉ dẫn» đó dùng để làm gì?", "What is inside a virus's protein coat — and what are those 'instructions' for?")],
        links: [L(4, "4.2", 8), L(4, "4.2", 4), L(4, "4.2", 11)],
        answer: A("Virus có thể sinh sản: tạo ra nhiều bản sao của chính nó (nhân lên) khi ở bên trong một tế bào sống. (Cũng đúng: virus chứa vật chất di truyền — RNA — mang chỉ dẫn để tạo virus mới.)",
          "Viruses can reproduce: they make many copies of themselves (replicate) inside a living cell. (Also right: they contain genetic material — RNA — with instructions for making new viruses.)",
          "Bài 4.2, ý 9: virus buộc tế bào sao chép RNA của nó và tạo ra nhiều virus mới (sự nhân lên); ý 5: bên trong vỏ là RNA chứa chỉ dẫn để tạo virus. Sinh sản là một đặc trưng của sinh vật, nên đó là lí do để xếp virus vào nhóm sống. Ý 12: các nhà khoa học vẫn chưa thống nhất.",
          "Lesson 4.2, idea 9: a virus forces the cell to copy its RNA and make many new viruses (replication); idea 5: inside the coat is RNA with instructions for making more viruses. Reproduction is a characteristic of living things, so it is a reason to class viruses as living. Idea 12: scientists still do not agree."),
        scheme: [P("virus sinh sản / nhân lên (tạo bản sao) trong tế bào sống (hoặc: có vật chất di truyền RNA/DNA)", "viruses reproduce / replicate (make copies) inside living cells (or: they contain genetic material, RNA/DNA)",
          ["reproduce", "replicate", "copies", "multiply", "rna", "dna", "genetic", "sinh sản", "nhân lên", "bản sao", "di truyền"])] }
    ] },
    // ---------------- Q10 ----------------
    { id: "2Q10", topic: T("Nguyên tố, kí hiệu, kim loại và hợp chất", "Elements, symbols, metals and compounds"),
      stim: [TXT("Câu hỏi này về các nguyên tố (element) và Bảng tuần hoàn.", "This question is about elements and the Periodic Table.")], items: [
      { id: "a", marks: 1, stim: [TXT("Sulfur có kí hiệu S. Sodium có kí hiệu Na.", "Sulfur has the atomic symbol S. Sodium has the atomic symbol Na.")],
        ask: T("(a) Gợi ý lí do vì sao kí hiệu của một số nguyên tố không khớp với các chữ cái trong tên của nguyên tố đó.", "(a) Suggest why the atomic symbols of some elements do not match the letters in the name of the element."),
        think: [T("Chữ «N» và «a» có trong từ «sodium» không? Vậy chữ Na có thể đến từ một cái tên nào khác?", "Are the letters 'N' and 'a' in the word 'sodium'? So where could 'Na' come from?"),
          T("Các nhà khoa học xưa ở châu Âu viết sách bằng một ngôn ngữ cổ. Nhớ ví dụ K, Fe, Cu trong phần Mở rộng 2.5.", "Scientists in Europe long ago wrote their books in an old language. Remember the examples K, Fe and Cu in Going further 2.5.")],
        links: [X(2, "2.5"), L(2, "2.5", 7)],
        answer: A("Vì kí hiệu được lấy từ tên Latin (hoặc tên cổ, ở ngôn ngữ khác) của nguyên tố, không phải từ tên tiếng Anh. Ví dụ Na từ «natrium».",
          "Because the symbol comes from the element's Latin name (or an old name in another language), not from its English name. For example Na comes from 'natrium'.",
          "Mở rộng 2.5: nhiều kí hiệu lấy từ tên Latin: K (potassium) từ «kalium», Fe (iron) từ «ferrum», Cu (copper) từ «cuprum». Sodium cũng vậy: Na từ tên Latin «natrium». Bài 2.5, ý 8: mỗi nguyên tố có một kí hiệu viết tắt.",
          "Going further 2.5: many symbols come from Latin names: K (potassium) from 'kalium', Fe (iron) from 'ferrum', Cu (copper) from 'cuprum'. Sodium too: Na comes from the Latin name 'natrium'. Lesson 2.5, idea 8: each element has a symbol as a shorthand."),
        scheme: [P("kí hiệu lấy từ tên Latin / tên cổ / tên ở ngôn ngữ khác", "the symbol comes from a Latin / old / other-language name", ["latin", "natrium", "old name", "other language", "another language", "tiếng latin", "tên cổ", "ngôn ngữ khác"])] },
      { id: "b", marks: 3, ask: T("(b) Kim loại và phi kim là hai nhóm chính của các nguyên tố. Nêu ba tính chất vật lí (physical properties) của kim loại khác với phi kim.", "(b) Metals and non-metals are the two main groups of elements. Write down three physical properties of metals that are different from non-metals."),
        think: [T("Tính chất vật lí là những gì nhìn, sờ, đo được mà không tạo ra chất mới: bề mặt trông thế nào, gõ vào nghe ra sao, có dẫn được gì không…", "Physical properties are what you can see, feel or measure without making a new substance: how the surface looks, how it sounds when hit, what it can conduct…"),
          T("Nghĩ về một chiếc nồi đồng, dây điện, cái chuông: vì sao người ta làm chúng bằng kim loại? Với mỗi tính chất, phi kim thì ngược lại thế nào?", "Think of a copper pan, an electric wire, a bell: why are they made of metal? For each property, how are non-metals the opposite?")],
        links: [L(5, "5.1", 1), L(5, "5.1", 2), L(5, "5.1", 4), L(5, "5.1", 6), L(5, "5.1", 3), L(5, "5.1", 8)],
        answer: A("Ba tính chất bất kỳ: kim loại sáng bóng (phi kim xỉn); dẫn điện tốt; dẫn nhiệt tốt (phi kim là chất cách điện, cách nhiệt); dễ dát mỏng (dát được thành tấm) và dễ kéo sợi (phi kim rắn thì giòn); kêu vang khi gõ; phần lớn có nhiệt độ nóng chảy và nhiệt độ sôi cao; phần lớn có khối lượng riêng lớn.",
          "Any three: metals are shiny (non-metals are dull); good conductors of electricity; good conductors of heat (non-metals are insulators); malleable (can be hammered into sheets) and ductile (can be drawn into wires), while solid non-metals are brittle; sonorous (ring when hit); most have high melting and boiling points; most have a high density.",
          "Bài 5.1, ý 2–4 và 5, 7: kim loại sáng bóng khi mới cắt, kêu vang, dễ dát mỏng, dễ kéo sợi, phần lớn có nhiệt độ nóng chảy và sôi cao, dẫn nhiệt và dẫn điện tốt. Ý 9–10: phi kim hầu hết xỉn màu, phi kim rắn giòn, và phần lớn không dẫn nhiệt, dẫn điện tốt (chất cách điện).",
          "Lesson 5.1, ideas 2–4, 5 and 7: metals are shiny when freshly cut, sonorous, malleable, ductile, mostly have high melting and boiling points, and conduct heat and electricity well. Ideas 9–10: non-metals are mostly dull, solid non-metals are brittle, and most do not conduct heat or electricity well (insulators)."),
        scheme: [P("dẫn điện tốt", "good conductor of electricity", ["electricity", "electrical", "dẫn điện"]),
          P("dẫn nhiệt tốt", "good conductor of heat (thermal)", ["heat", "thermal", "dẫn nhiệt"]),
          P("sáng bóng (ánh kim)", "shiny / lustrous", ["shiny", "shine", "lustr", "sáng bóng", "ánh kim", "bóng"]),
          P("dễ dát mỏng / dễ kéo sợi (không giòn)", "malleable / ductile (not brittle)", ["malleable", "ductile", "bend", "dát mỏng", "kéo sợi", "uốn"]),
          P("kêu vang khi gõ", "sonorous", ["sonorous", "ring", "kêu vang", "vang"]),
          P("nhiệt độ nóng chảy / sôi cao; khối lượng riêng lớn", "high melting / boiling point; high density", ["melting", "boiling", "density", "dense", "nóng chảy", "sôi", "khối lượng riêng"])] },
      { id: "c", marks: 1, ask: T("(c) Nêu một điểm khác nhau giữa nguyên tố (element) và hợp chất (compound).", "(c) Describe one difference between an element and a compound."),
        think: [T("Nghĩ ở mức nguyên tử: trong một nguyên tố có mấy loại nguyên tử? Còn trong một hợp chất?", "Think about atoms: how many kinds of atom are in an element? And in a compound?"),
          T("Trong hợp chất, các nguyên tử khác loại chỉ nằm cạnh nhau, hay được nối chặt (liên kết) với nhau?", "In a compound, are the different atoms just next to each other, or joined tightly (bonded)?")],
        links: [L(2, "2.5", 3), L(2, "2.6", 0), X(2, "2.5")],
        answer: A("Nguyên tố chỉ gồm một loại nguyên tử; hợp chất gồm hai (hay nhiều) loại nguyên tử khác nhau liên kết hoá học chặt chẽ với nhau. (Cũng đúng: nguyên tố không thể tách thành chất đơn giản hơn bằng phản ứng hoá học; hợp chất thì được.)",
          "An element contains only one type of atom; a compound contains two or more different types of atom chemically joined (bonded) together. (Also right: an element cannot be broken down into simpler substances by a chemical reaction; a compound can.)",
          "Bài 2.5, ý 4: chất chỉ gồm một loại nguyên tử là nguyên tố. Bài 2.6, ý 1: chất trong đó các loại nguyên tử khác nhau liên kết chặt với nhau là hợp chất. Mở rộng 2.5: nguyên tố là chất tinh khiết đơn giản nhất, không thể bị phản ứng hoá học tách ra.",
          "Lesson 2.5, idea 4: a substance made of just one kind of atom is an element. Lesson 2.6, idea 1: a substance in which different types of atom are joined tightly together is a compound. Going further 2.5: an element is the simplest pure substance and cannot be broken down by a chemical reaction."),
        scheme: [P("nguyên tố: một loại nguyên tử; hợp chất: hai/nhiều loại nguyên tử liên kết với nhau", "element: one type of atom; compound: two or more different atoms bonded / chemically joined",
          ["one type", "one kind", "only one", "two or more", "different atoms", "bonded", "joined", "một loại", "hai loại", "nhiều loại", "liên kết"])] }
    ] },
    // ---------------- Q11 ----------------
    { id: "2Q11", topic: T("Sóng âm gặp vách đá", "Sound waves and a cliff"),
      stim: [SVG(Q11_CLIFF, "Hình trên đề: Yuri đứng trên bãi biển, sát chân một vách đá cao; biển ở bên phải.", "The paper's drawing: Yuri stands on the beach close to a tall cliff; the sea is on the right."),
        TXT("Yuri vỗ tay một lần. Cậu nghe thấy một tiếng. Một lúc ngắn sau, cậu nghe thấy thêm một tiếng nữa.", "Yuri claps his hands once. He hears a sound. A short time later he hears another sound.")], items: [
      { id: "a", marks: 2, ask: T("Giải thích vì sao Yuri nghe thấy tiếng thứ hai một lúc ngắn sau tiếng thứ nhất.", "Explain why Yuri hears another sound a short time after the first sound."),
        think: [T("Yuri chỉ vỗ tay một lần. Vậy tiếng thứ hai phải là cùng sóng âm đó — nó đã gặp vật gì trên đường đi?", "Yuri claps only once. So the second sound must be the same sound wave — what did it meet on its way?"),
          T("So quãng đường: tiếng thứ nhất đi thẳng từ tay tới tai. Tiếng thứ hai đi đâu rồi mới tới tai? Đi xa hơn thì tới sớm hay muộn?", "Compare the paths: the first sound goes straight from his hands to his ears. Where does the second one go first? A longer path arrives earlier or later?")],
        links: [L(6, "6.2", 0), L(6, "6.2", 2), L(6, "6.2", 5), X(6, "6.2")],
        answer: A("Sóng âm từ tiếng vỗ tay truyền tới vách đá và bị phản xạ trở lại — đó là tiếng vang (echo). Âm phản xạ phải đi tới vách đá rồi quay về (quãng đường dài hơn) nên tới tai Yuri muộn hơn tiếng vỗ tay nghe trực tiếp.",
          "The sound wave from the clap travels to the cliff and is reflected back — an echo. The reflected sound has to travel to the cliff and back (a longer distance), so it reaches Yuri's ears later than the direct sound of the clap.",
          "Bài 6.2, ý 1: sóng âm có thể bị phản xạ trên bề mặt; ý 3: âm phản xạ gọi là tiếng vang; ý 6: quãng đường âm đi gấp đôi khoảng cách từ nguồn âm tới mặt phản xạ. Vách đá là mặt phẳng lớn nên phản xạ âm tốt; âm đi đường dài hơn nên tới sau. Mở rộng 6.2: tai chỉ tách được tiếng vang khi nó tới muộn ít nhất khoảng 0,1 s.",
          "Lesson 6.2, idea 1: sound waves can be reflected from surfaces; idea 3: a reflected sound is an echo; idea 6: the sound travels double the distance from the source to the reflecting surface. The cliff is a large flat surface, so it reflects sound well; the longer path makes the echo arrive later. Going further 6.2: the ear only hears a separate echo if it arrives at least about 0.1 s later."),
        scheme: [P("âm bị vách đá phản xạ / tiếng vang", "the sound is reflected by the cliff / an echo", ["reflect", "echo", "bounce", "phản xạ", "tiếng vang", "dội"]),
          P("âm phản xạ đi quãng đường dài hơn (tới vách rồi về) nên tới muộn hơn", "the reflected sound travels further (there and back), so it arrives later", ["further", "longer", "distance", "takes time", "later", "there and back", "xa hơn", "dài hơn", "muộn", "quãng đường"])] }
    ] },
    // ---------------- Q12 ----------------
    { id: "2Q12", topic: T("Ngựa, lừa và con la: có cùng loài không?", "A horse, a donkey and a mule: one species or not?"),
      stim: [TXT("Đề có hình một con ngựa (horse), một con lừa (donkey) và một con la (mule). Ngựa và lừa giao phối với nhau; con của chúng là con la. Con la không thể sinh sản.",
        "The paper shows a horse, a donkey and a mule. A horse and a donkey reproduce. Their offspring is a mule. Mules cannot reproduce.")], items: [
      { id: "a", marks: 2, ask: T("Đánh dấu (✓) hai câu đúng về ngựa, lừa và la: chọn «đúng» hoặc «sai» cho từng câu.", "Tick (✓) the two correct sentences about horses, donkeys and mules: choose 'correct' or 'wrong' for each one."),
        fields: [mc(T("1. Ngựa, lừa và la là cùng một loài.", "1. Horses, donkeys and mules are the same species."), TICK, 1),
          mc(T("2. Ngựa và lừa là hai loài khác nhau.", "2. Horses and donkeys are different species."), TICK, 0),
          mc(T("3. Ngựa và lừa bất thụ (không sinh sản được).", "3. Horses and donkeys are infertile."), TICK, 1),
          mc(T("4. La bất thụ.", "4. Mules are infertile."), TICK, 0),
          mc(T("5. Lừa và la là cùng một loài.", "5. Donkeys and mules are the same species."), TICK, 1),
          mc(T("6. Ngựa và la là cùng một loài.", "6. Horses and mules are the same species."), TICK, 1)],
        think: [T("Nhớ định nghĩa loài: hai sinh vật cùng loài khi chúng sinh sản với nhau và con của chúng thế nào?", "Remember what a species is: two organisms are one species when they breed together and their offspring are… what?"),
          T("Con la không sinh sản được. Vậy ngựa và lừa có tạo được «con hữu thụ» không? Từ «bất thụ» dùng cho con vật nào: bố mẹ hay con?", "Mules cannot reproduce. So do horses and donkeys make 'fertile offspring'? Which animal does the word 'infertile' describe: the parents or the offspring?")],
        links: [L(4, "4.3", 8), X(4, "4.3"), L(4, "4.3", 7)],
        answer: A("Hai câu đúng: câu 2 (ngựa và lừa là hai loài khác nhau) và câu 4 (la bất thụ). Ngựa và lừa vẫn sinh sản được (chúng sinh ra con la), nên câu 3 sai; con la bất thụ nên ngựa và lừa không tạo ra con hữu thụ → khác loài, và la không cùng loài với ngựa hay lừa.",
          "The two correct sentences: 2 (horses and donkeys are different species) and 4 (mules are infertile). Horses and donkeys can reproduce (they produce the mule), so 3 is wrong; the mule is infertile, so horses and donkeys do not make fertile offspring → different species, and the mule is not the same species as either parent.",
          "Bài 4.3, ý 9: loài là nhóm sinh vật sinh sản với nhau tạo ra con hữu thụ. Ý 8: sư tử × hổ cho sư hổ khoẻ mạnh nhưng bất thụ. Mở rộng 4.3: con la (lừa × ngựa) hầu như luôn bất thụ — bằng chứng ngựa và lừa là hai loài.",
          "Lesson 4.3, idea 9: a species is a group of organisms that reproduce together to produce fertile offspring. Idea 8: lion × tiger gives ligers, healthy but infertile. Going further 4.3: a mule (donkey × horse) is almost always infertile — evidence that horses and donkeys are two species.") }
    ] },
    // ---------------- Q13 ----------------
    // Q13(a) is typed: the shared text, (a)'s own words and every Q13 hint keep the circuit's type name out, and avoid the
    // word for the flow of charge (its key-term card names the answer).
    { id: "2Q13", topic: T("Mạch điện có hai bóng đèn và ba ampe kế", "A circuit with two lamps and three ammeters"),
      stim: [TXT("Jamila lắp một mạch điện dùng hai bóng đèn giống hệt nhau. Cô mắc ampe kế (ammeter) ở ba vị trí khác nhau trong mạch: A₁, A₂ và A₃.", "Jamila makes an electrical circuit using two identical lamps. She puts ammeters in three different positions in the circuit: A₁, A₂ and A₃."),
        SVG(Q13_CIRCUIT, "Sơ đồ mạch trên đề: một pin ở trên; A₁ ở cạnh trái, A₃ ở cạnh phải; dọc cạnh dưới là bóng đèn, A₂, bóng đèn — tất cả trên một vòng dây duy nhất.", "The paper's circuit diagram: a cell at the top; A₁ on the left side, A₃ on the right side; along the bottom a lamp, A₂, a lamp — all on one single loop of wire.")], items: [
      { id: "a", marks: 1, ask: T("(a) Loại mạch điện này có tên gọi là gì?", "(a) What is the name given to this type of electrical circuit?"),
        fields: [txt("", "series", ["series circuit", "a series circuit", "in series", "nối tiếp", "mạch nối tiếp", "mạch điện nối tiếp"])],
        think: [T("Đếm số «đường đi» từ cực này của pin, qua các linh kiện, về cực kia: chỉ có một vòng, hay mạch chia nhánh?", "Count the paths from one end of the cell, through the components, back to the other end: is there only one loop, or does it split into branches?"),
          T("Các linh kiện xếp lần lượt cái này sau cái kia trên một vòng — kiểu mắc đó có tên riêng (xem Bài 9.5, ý 1).", "The components sit one after another on a single loop — that arrangement has its own name (see Lesson 9.5, idea 1).")],
        links: [L(9, "9.5", 0), L(9, "9.3", 5)],
        answer: A("Mạch nối tiếp (series circuit).", "A series circuit.",
          "Bài 9.5, ý 1: trong mạch nối tiếp, các linh kiện nằm trên một vòng dây duy nhất. Sơ đồ chỉ có một vòng: pin → A₁ → đèn → A₂ → đèn → A₃ → pin, không có nhánh rẽ nào — đó là mạch nối tiếp.",
          "Lesson 9.5, idea 1: in a series circuit the components are on one single loop. The diagram has only one loop: cell → A₁ → lamp → A₂ → lamp → A₃ → cell, with no branches — a series circuit.") },
      { id: "b", marks: 1, stim: [{ type: "table", caption: T("Số chỉ của ba ampe kế (ampe) — bốn khả năng A–D", "The readings of the three ammeters in amps — four options A–D"),
          head: ["", T("số chỉ ampe kế A₁ (A)", "current reading on ammeter A₁ in amps"), T("số chỉ ampe kế A₂ (A)", "current reading on ammeter A₂ in amps"), T("số chỉ ampe kế A₃ (A)", "current reading on ammeter A₃ in amps")],
          rows: [["A", 0.6, 0.6, 0.6], ["B", 0.6, 1.2, 0.6], ["C", 0.6, 1.2, 1.8], ["D", 1.8, 1.2, 0.6]], rowHead: true }],
        ask: T("(b) Jamila đọc số chỉ của từng ampe kế. Dòng nào trong bảng cho số chỉ đúng của cả ba ampe kế? Khoanh một chữ cái.", "(b) Jamila measures the reading on each ammeter. Which row of the table shows the correct readings for all three ammeters? Circle one letter."),
        fields: [mc("", LETTERS, 0)],
        think: [T("Trên một vòng dây duy nhất, các electron chạy như một đoàn tàu (Bài 9.5, ý 2). Có chỗ nào electron «dồn lại» hay «hụt đi» được không?", "On a single loop the electrons move like a train (Lesson 9.5, idea 2). Can they pile up or go missing anywhere?"),
          T("Vậy ba ampe kế ở ba vị trí phải chỉ thế nào so với nhau? Tìm dòng có tính chất đó.", "So how must the three readings compare with each other? Find the row that fits.")],
        links: [L(9, "9.5", 2), L(9, "9.5", 0), L(9, "9.5", 1)],
        answer: A("Dòng A (0,6 A – 0,6 A – 0,6 A).", "Row A (0.6 A, 0.6 A, 0.6 A).",
          "Bài 9.5, ý 1 và 3: dòng điện như nhau ở mọi chỗ trong mạch nối tiếp, nên ampe kế ở bất kì vị trí nào cũng chỉ cùng một số. Chỉ dòng A có ba số bằng nhau.",
          "Lesson 9.5, ideas 1 and 3: the current is the same all the way round a series circuit, so an ammeter in any position gives the same reading. Only row A has three equal readings.") },
      { id: "c", marks: 1, ask: T("(c) Jamila thêm vào mạch một linh kiện để bật và tắt mạch. Vẽ kí hiệu chuẩn của linh kiện này.", "(c) Jamila adds a component to turn her circuit on and off. Draw the standard circuit symbol for this component."),
        think: [T("Linh kiện nào làm mạch «hở» hoặc «kín» khi em bấm? Kí hiệu của nó nằm trong bảng kí hiệu ở Bài 9.2.", "Which component opens or closes the circuit when you press it? Its symbol is in the table of symbols in Lesson 9.2."),
          T("Kí hiệu này vẽ một chỗ hở trên dây và một đoạn có thể nối chỗ hở lại. Em nhớ nó vẽ thế nào?", "The symbol shows a gap in the wire and a piece that can close the gap. Can you remember how it is drawn?")],
        links: [L(9, "9.2", 5), L(9, "9.2", 2), L(9, "9.1", 0)],
        answer: A("Kí hiệu công tắc (switch): một đoạn dây, chỗ hở có hai chấm (hai vòng tròn nhỏ) ở hai đầu, và một thanh nghiêng gắn ở một đầu, chưa chạm đầu kia (công tắc mở): —o/ o— . (Chấp nhận công tắc đóng: thanh nằm ngang chạm cả hai chấm.)",
          "The switch symbol: a wire with a gap; a small dot (or circle) at each side of the gap and a short line hinged at one dot, tilted up so it does not touch the other (an open switch): —o/ o— . (A closed switch, with the line touching both dots, is also accepted.)",
          "Bài 9.2, ý 6: công tắc mở ngắt dòng điện, công tắc đóng cho dòng điện chạy — nên linh kiện để bật/tắt mạch là công tắc. Ý 3: mỗi linh kiện có kí hiệu mạch chuẩn dùng ở mọi nước; kí hiệu công tắc là chỗ hở trên dây với một thanh có thể đóng lại.",
          "Lesson 9.2, idea 6: an open switch stops the current, a closed switch starts it — so the component that turns the circuit on and off is a switch. Idea 3: components have standard circuit symbols used in all countries; the switch symbol is a gap in the wire with a lever that can close it."),
        scheme: [P("vẽ đúng kí hiệu công tắc: chỗ hở trên dây, hai đầu tiếp điểm và một thanh nghiêng (mở) hoặc nằm ngang (đóng)", "a correct switch symbol: a gap in the line with contact points and a lever (open, tilted; or closed)",
          ["switch", "gap", "lever", "dot", "công tắc", "chỗ hở", "thanh"])] },
      { id: "d", marks: 3, stim: [TXT("Jamila muốn tăng dòng điện trong mạch. Cô có thêm các linh kiện: 1 pin (cell) và 1 bóng đèn (lamp). Cô làm hai thay đổi với mạch; cả hai thay đổi đều làm tăng dòng điện.",
          "Jamila wants to increase the current in her circuit. She has these extra components: 1 cell and 1 lamp. She makes two changes to her circuit; both changes increase the current.")],
        ask: T("(d) Vẽ sơ đồ mạch điện của Jamila sau hai thay đổi đó. Không vẽ các ampe kế.", "(d) Draw a circuit diagram to show her circuit after the two changes. Do not include ammeters."),
        think: [T("Bài 9.5: thêm pin thì dòng điện thay đổi thế nào? Thêm bóng đèn thì sao? Bớt bóng đèn thì sao?", "Lesson 9.5: what does adding a cell do to the current? Adding a lamp? Taking a lamp away?"),
          T("Vậy chiếc bóng đèn thêm có giúp được không? Hai thay đổi «đều làm tăng dòng điện» có thể là: thêm một thứ, và bỏ bớt một thứ.", "So does the extra lamp help? Two changes that both increase the current could be: add one thing, and take one thing away."),
          T("Khi vẽ: dùng kí hiệu chuẩn, dây thẳng, không hở ở góc; hai pin đặt sát nhau, vạch dài của pin này nối với vạch ngắn của pin kia.", "When drawing: standard symbols, straight wires, no gaps at the corners; the two cells side by side, the long line of one joined to the short line of the other.")],
        links: [L(9, "9.5", 6), L(9, "9.5", 9), X(9, "9.5"), L(9, "9.2", 6)],
        answer: A("Mạch một vòng gồm: hai pin đặt cạnh nhau, cùng chiều (thêm chiếc pin mới), và chỉ một bóng đèn (bỏ bớt một trong hai bóng đèn cũ); không dùng bóng đèn thêm, không có ampe kế. Dòng điện tăng vì thêm pin làm tăng dòng điện, bớt đèn cũng làm tăng dòng điện. (Nếu em đã học mạch song song: hai đèn mắc song song cũng làm tăng dòng điện qua pin.)",
          "One loop with: two cells side by side, facing the same way (the extra cell added), and only one lamp (one of the two lamps removed); the extra lamp is not used, and no ammeters. The current increases because adding a cell increases it, and removing a lamp increases it too. (If you know parallel circuits: two lamps in parallel also increase the current from the cells.)",
          "Bài 9.5, ý 7: thêm pin làm tăng dòng điện; ý 10: thêm đèn làm giảm dòng điện, bớt đèn làm tăng dòng điện. Mở rộng 9.5: hai cách tăng dòng điện là thêm pin hoặc bớt đèn; các pin phải cùng chiều (cực + nối cực −). Bài 9.2, ý 7: vẽ sơ đồ không hở nét, không vẽ dây xuyên qua linh kiện.",
          "Lesson 9.5, idea 7: adding cells increases the current; idea 10: adding lamps decreases the current and removing lamps increases it. Going further 9.5: the two ways to increase the current are adding a cell or removing a lamp; the cells must face the same way (+ joined to −). Lesson 9.2, idea 7: draw diagrams with no gaps and no wires through components."),
        scheme: [P("thêm pin: hai pin cạnh nhau, cùng chiều (vạch dài nối vạch ngắn)", "the extra cell added: two cells side by side, the same way round", ["two cells", "2 cells", "add a cell", "extra cell", "battery", "hai pin", "2 pin", "thêm pin"]),
          P("chỉ còn một bóng đèn (bỏ bớt một đèn; không thêm đèn) — hoặc hai đèn mắc song song", "only one lamp (one lamp removed; the extra lamp not added) — or two lamps in parallel", ["one lamp", "1 lamp", "remove", "removed", "parallel", "một đèn", "1 đèn", "bỏ", "bớt", "song song"]),
          P("sơ đồ đúng: kí hiệu chuẩn, mạch kín không hở, không có ampe kế", "a correct diagram: standard symbols, a complete closed loop, no ammeters", ["symbol", "complete", "closed", "no ammeter", "kí hiệu", "mạch kín", "không có ampe kế"])] }
    ] },
    // ---------------- Q14 ----------------
    // Q14(b) is typed: no Q14 hint uses the comparing words of its key.
    { id: "2Q14", topic: T("Chuỗi thức ăn, lưới thức ăn và năng lượng", "Food chains, food webs and energy"),
      items: [
      { id: "a1", marks: 1, stim: [SVG(Q14_WEB, "Lưới thức ăn trên đề: mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó. Cây (tree) → hươu cao cổ (giraffe), tê giác (rhino); cỏ (grass) → tê giác, dế (cricket), chuột (mouse), hươu (deer); hươu cao cổ, tê giác → sư tử (lion); dế → chim oxpecker; chuột → cáo (fox); oxpecker, cáo → rắn (snake); hươu → báo (cheetah); rắn, báo → đại bàng (eagle).",
          "The food web on the paper: arrows point from the organism eaten to the organism that eats it. Tree → giraffe, rhino; grass → rhino, cricket, mouse, deer; giraffe, rhino → lion; cricket → oxpecker; mouse → fox; oxpecker, fox → snake; deer → cheetah; snake, cheetah → eagle.")],
        ask: T("(a)(i) Viết một chuỗi thức ăn (food chain) lấy từ lưới thức ăn này, có bốn sinh vật trở lên.", "(a)(i) Write down one food chain from this food web that contains four or more organisms."),
        think: [T("Mọi chuỗi bắt đầu từ một sinh vật sản xuất (một cây). Từ đó đi theo chiều mũi tên lên trên, mỗi lần một bước.", "Every chain starts with a producer (a plant). From there follow the arrows upwards, one step at a time."),
          T("Nhánh bên trái chỉ cho chuỗi ba bậc. Thử bắt đầu từ cỏ và đi theo các nhánh bên phải — chuỗi nào đủ dài?", "The left-hand part only gives chains of three. Try starting from the grass and following the branches on the right — which chain is long enough?")],
        links: [L(7, "7.2", 8), X(7, "7.2"), L(7, "7.2", 4)],
        answer: A("Ví dụ: cỏ → dế → chim oxpecker → rắn → đại bàng (grass → cricket → oxpecker → snake → eagle). Cũng đúng: grass → mouse → fox → snake → eagle; grass → deer → cheetah → eagle; hoặc bốn sinh vật liên tiếp của các chuỗi đó bắt đầu từ cỏ. Mũi tên phải chỉ từ sinh vật bị ăn tới sinh vật ăn nó.",
          "For example: grass → cricket → oxpecker → snake → eagle. Also right: grass → mouse → fox → snake → eagle; grass → deer → cheetah → eagle; or four linked organisms of these chains starting from grass. The arrows must point from the organism eaten to the one that eats it.",
          "Bài 7.2, ý 9: nhiều chuỗi thức ăn nối với nhau tạo thành lưới thức ăn — nên đi theo mũi tên trong lưới sẽ ra từng chuỗi; ý 5: sinh vật đầu tiên là sinh vật sản xuất. Mở rộng 7.2: mũi tên nghĩa là «được … ăn», chỉ chiều năng lượng truyền đi.",
          "Lesson 7.2, idea 9: many food chains linked together make a food web — so following the arrows gives each chain; idea 5: the first organism is a producer. Going further 7.2: an arrow means 'is eaten by' and shows the direction energy is transferred."),
        scheme: [P("một chuỗi đúng từ lưới, ≥ 4 sinh vật, bắt đầu từ cỏ, mũi tên đúng chiều", "a correct chain from the web, 4 or more organisms, starting with grass, arrows the right way",
          ["eagle", "snake", "cheetah", "oxpecker", "fox", "đại bàng", "rắn", "báo", "cáo"])] },
      { id: "a2", marks: 2, ask: T("(a)(ii) Lưới thức ăn không có sinh vật phân giải (decomposer). Giải thích sinh vật phân giải giúp cây phát triển khoẻ mạnh như thế nào.", "(a)(ii) The food web does not include a decomposer. Explain how decomposers allow healthy growth of plants."),
        think: [T("Sinh vật phân giải «ăn» gì? Khi xác sinh vật và chất thải bị phân huỷ, những chất có trong đó đi đâu?", "What do decomposers feed on? When dead organisms and waste decay, where do the substances in them go?"),
          T("Cây lấy những chất đó bằng bộ phận nào? Cây cần chúng để làm gì?", "Which part of the plant takes those substances in? What does the plant need them for?")],
        links: [L(7, "7.4", 3), L(7, "7.4", 1), L(7, "7.3", 2), X(7, "7.4")],
        answer: A("Sinh vật phân giải (vi khuẩn, nấm) phân huỷ xác sinh vật chết và chất thải (phân). Khi đó chúng trả các chất dinh dưỡng (chất khoáng) trở lại đất. Rễ cây hút các chất dinh dưỡng này, giúp cây lớn lên khoẻ mạnh.",
          "Decomposers (bacteria and fungi) break down (decay) dead organisms and waste (dung). This releases nutrients (minerals) back into the soil. Plant roots absorb these nutrients, which the plants need to grow healthily.",
          "Bài 7.3, ý 3: sinh vật làm vật chất phân huỷ là sinh vật phân giải. Bài 7.4, ý 2: vi khuẩn và nấm phân huỷ xác chết và chất thải; ý 4: xác và chất thải chứa chất dinh dưỡng, sinh vật phân giải trả chúng về đất để cây phát triển. Mở rộng 7.4: chúng trả chất dinh dưỡng về đất, làm phân compost.",
          "Lesson 7.3, idea 3: organisms that make things decay are decomposers. Lesson 7.4, idea 2: bacteria and fungi break down dead bodies and waste; idea 4: dead bodies and waste contain nutrients, and decomposers return them to the soil so plants can grow. Going further 7.4: they return nutrients to the soil and make compost."),
        scheme: [P("phân huỷ xác sinh vật chết / chất thải", "break down / decay dead organisms / waste", ["break down", "decay", "decompose", "dead", "waste", "phân huỷ", "phân hủy", "xác", "chất thải"]),
          P("trả chất dinh dưỡng / chất khoáng về đất", "release nutrients / minerals into the soil", ["nutrient", "mineral", "soil", "dinh dưỡng", "khoáng", "đất"]),
          P("rễ cây hút chất dinh dưỡng để lớn lên", "plant roots absorb the nutrients for growth", ["absorb", "root", "take up", "hút", "rễ"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Một người nông dân chặt nhiều cây (tree) để lấy gỗ. Gợi ý việc này ảnh hưởng thế nào tới các sinh vật trong lưới thức ăn.", "(a)(iii) A farmer cuts down many of the trees for wood. Suggest how this affects the organisms in the food web."),
        think: [T("Những con vật nào ăn cây (tree)? Thức ăn của chúng thay đổi thế nào, và số lượng của chúng sẽ ra sao?", "Which animals eat the trees? How does their food supply change, and what happens to their numbers?"),
          T("Đi tiếp một bậc: con vật nào ăn những con đó? Tê giác còn ăn được thứ gì khác không — và nếu nó ăn thêm thứ đó thì ai bị ảnh hưởng?", "Go one more step: which animal eats those? Can the rhino eat something else — and if it eats more of that, who is affected?")],
        links: [X(7, "7.2"), L(7, "7.2", 11), L(7, "7.2", 8)],
        answer: A("Hươu cao cổ (và tê giác) có ít thức ăn hơn nên số lượng giảm; vì vậy sư tử cũng có ít thức ăn hơn và giảm theo. (Cũng chấp nhận: tê giác ăn nhiều cỏ hơn, nên còn ít cỏ cho dế, chuột, hươu.)",
          "Giraffes (and rhinos) have less food, so their numbers fall; then lions have less food and their numbers fall too. (Also accept: rhinos eat more grass, leaving less grass for crickets, mice and deer.)",
          "Mở rộng 7.2: trong lưới thức ăn, khi số lượng một loài thay đổi thì các loài liên quan cũng thay đổi; con mồi giảm thì kẻ săn mồi thiếu thức ăn và giảm theo, loài chỉ ăn một thứ bị ảnh hưởng sớm nhất. Hươu cao cổ chỉ ăn cây (tree), còn tê giác ăn được cả cỏ. Bài 7.2, ý 12: lưới thức ăn là mô hình cho thấy các sinh vật phụ thuộc nhau về thức ăn.",
          "Going further 7.2: in a food web, when the number of one species changes, the linked species change too; if prey decrease, their predators run short of food and decrease too, and a species that eats only one thing is affected soonest. Giraffes eat only trees, while rhinos can also eat grass. Lesson 7.2, idea 12: a food web is a model of how organisms depend on each other for food."),
        scheme: [P("hươu cao cổ / tê giác thiếu thức ăn → giảm, kéo theo sư tử giảm (hoặc tê giác ăn nhiều cỏ hơn, ảnh hưởng tới dế/chuột/hươu)", "giraffes / rhinos lose food → fewer of them, so fewer lions (or rhinos eat more grass, affecting crickets / mice / deer)",
          ["giraffe", "rhino", "lion", "less food", "decrease", "fewer", "hươu cao cổ", "tê giác", "sư tử", "giảm", "thiếu thức ăn"])] },
      { id: "b", marks: 2, stim: [TXT("Mia tìm thấy trên internet số liệu về một chuỗi thức ăn: năng lượng chứa trong mỗi bậc dinh dưỡng (trophic level) của chuỗi.", "Mia finds this data on the internet about a food chain: the energy content at each trophic level of the chain."),
          SVG(Q14_BARS, "Biểu đồ cột trên đề: năng lượng (kJ) ở bậc dinh dưỡng 1, 2, 3, 4; trục dọc 0–20 000 kJ, mỗi ô nhỏ 500 kJ.", "The paper's bar chart: energy content (kJ) at trophic levels 1, 2, 3 and 4; vertical axis 0–20 000 kJ, each small square 500 kJ.")],
        ask: T("(b) Hoàn thành kết luận của Mia: «Chênh lệch năng lượng giữa bậc dinh dưỡng 1 và bậc 4 là … kJ. Bậc dinh dưỡng càng cao thì năng lượng chứa trong đó càng … .»", "(b) Complete Mia's conclusion: 'The difference in energy content between trophic level 1 and trophic level 4 is … kJ. The higher the trophic level, the … the energy content.'"),
        fields: [num(T("chênh lệch (kJ)", "difference (kJ)"), 19500, 0, "kJ"), txt(T("bậc càng cao, năng lượng càng …", "the higher the level, the … the energy"), "lower", ["less", "smaller", "thấp hơn", "ít hơn", "nhỏ hơn", "thấp", "ít"])],
        think: [T("Đọc chiều cao cột 1 và cột 4 (mỗi ô nhỏ là 500 kJ). «Chênh lệch» là phép tính gì giữa hai số đó?", "Read the heights of bar 1 and bar 4 (each small square is 500 kJ). What calculation gives the 'difference' between them?"),
          T("Nhìn bốn cột từ trái sang phải: chiều cao thay đổi theo hướng nào? Viết một từ so sánh cho chỗ trống thứ hai.", "Look at the four bars from left to right: which way does the height change? Write one comparing word in the second gap.")],
        links: [X(7, "7.2"), L(7, "7.2", 3)],
        answer: A("Bậc 1: 20 000 kJ; bậc 4: 500 kJ. Chênh lệch = 20 000 − 500 = 19500 kJ. Bậc dinh dưỡng càng cao thì năng lượng càng thấp (lower / less).",
          "Level 1: 20 000 kJ; level 4: 500 kJ. Difference = 20 000 − 500 = 19500 kJ. The higher the trophic level, the lower (less) the energy content.",
          "Mở rộng 7.2: mỗi bậc của chuỗi thức ăn là một bậc dinh dưỡng; phần lớn năng lượng không tới được bậc sau vì sinh vật dùng nó để hô hấp và mất đi dưới dạng nhiệt — nên năng lượng càng lên càng ít. Bài 7.2, ý 4: năng lượng truyền qua chuỗi khi con vật ăn sinh vật ở bậc trước. Đọc biểu đồ: 20 000 kJ và 500 kJ.",
          "Going further 7.2: each step of a food chain is a trophic level; most of the energy never reaches the next level because organisms use it for respiration and it is lost as heat — so the energy gets smaller going up. Lesson 7.2, idea 4: energy passes along the chain when an animal eats the organism below it. Reading the chart: 20 000 kJ and 500 kJ.") }
    ] }
  ] });
})();

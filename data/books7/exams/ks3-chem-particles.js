// 📝 KS3 Chemistry topic pack "Particle Theory" (Access Tuition), part 1 of exam "ks3-chem". Format: EXAM_GUIDE.md.
// Questions are retold in our own words; keys follow the official mark scheme (KS3-Particle-Theory-MS.pdf).
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-chem"; });
  if (!ex) { ex = { id: "ks3-chem", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Hoá học — câu hỏi theo chủ đề", "KS3 Chemistry — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const ABCD = ["A", "B", "C", "D"];
  const PQRS = ["P", "Q", "R", "S"];
  const STATES = [T("rắn (solid)", "solid"), T("lỏng (liquid)", "liquid"), T("khí (gas)", "gas")];
  const PAIRS = ["A and B", "A and C", "A and D", "B and C", "B and D", "C and D"];

  // ---- drawing helpers (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor'/>";
  };
  const rect = function (x, y, w, h, more) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "'" + (more || "") + "/>"; };
  // one atom: k = "w" (white, open), "g" (grey), "b" (black)
  const at = function (x, y, k, r) {
    const f = k === "b" ? " fill='currentColor'" : k === "g" ? " fill='currentColor' fill-opacity='0.4'" : "";
    return "<circle cx='" + r1(x) + "' cy='" + r1(y) + "' r='" + (r || 6) + "'" + f + " stroke-width='1.2'/>";
  };
  // a molecule: atoms placed along a direction (deg), each atom one diameter from the last
  const mol = function (x, y, kinds, deg, r) {
    const rr = r || 6, a = (deg || 0) * Math.PI / 180;
    return kinds.map(function (k, i) { return at(x + i * 2 * rr * 0.9 * Math.cos(a), y + i * 2 * rr * 0.9 * Math.sin(a), k, rr); }).join("");
  };
  const grid = function (x, y, cols, rows, r, k) {
    let s = "";
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) s += at(x + r + i * 2 * r, y + r + j * 2 * r, k || "w", r);
    return s;
  };
  // a liquid: touching but not in rows (rows shifted by different amounts, a few gaps)
  const liquid = function (x, y, r, rows) {
    let s = "";
    rows.forEach(function (row, j) {
      row.forEach(function (dx, i) {
        const jit = Math.sin(i * 12.9898 + j * 78.233) * 0.35 * r;             // fixed pseudo-random wobble: no rows
        if ((i * 7 + j * 3) % 11 === 5) return;                                 // a few gaps
        s += at(x + dx + jit * 0.6, y - r - j * 1.8 * r + jit, "w", r);
      });
    });
    return s;
  };
  const scatter = function (pts, r, k) { return pts.map(function (p) { return at(p[0], p[1], k || "w", r); }).join(""); };

  // Q1: steam passes through lavender flowers; vapour goes down a copper tube to a separator
  const Q1_APP = (function () {
    let s = SVG0(425, 250);
    s += "<path d='M130,70 V190 Q130,200 140,200 H220 Q230,200 230,190 V70'/>";
    s += "<path d='M126,70 Q180,38 234,70 Z' fill='currentColor' fill-opacity='0.12'/>";
    s += ln(130, 84, 112, 84) + ln(112, 80, 112, 88);
    s += ln(131, 112, 229, 112, " stroke-dasharray='3 3'");
    for (let x = 136; x <= 222; x += 8) s += "<path d='M" + x + ",111 l3,-10 l3,10 m-3,-10 l-2,-5 m2,5 l3,-6' stroke-width='1'/>";
    s += "<path d='M131,150 H229 V190 Q229,199 220,199 H140 Q131,199 131,190 Z' fill='currentColor' fill-opacity='0.15' stroke='none'/>" + ln(131, 150, 229, 150);
    [[146, 172], [160, 186], [176, 166], [192, 182], [206, 170], [216, 188], [168, 192]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='2.5' stroke-width='1'/>"; });
    s += arrow(180, 236, 180, 204) + tx(180, 248, "heat", "middle", 12);
    s += "<path d='M180,52 L192,36 L330,92 V112'/><path d='M186,56 L194,44 L322,96 V112' stroke-width='1'/>";
    s += ln(318, 104, 334, 104, " stroke-width='3'") + "<path d='M326,118 q-2.5,5 0,7 q2.5,-2 0,-7 Z' fill='currentColor' stroke-width='0.8'/>";
    s += "<path d='M296,130 V200 Q296,206 302,206 H352 Q358,206 358,200 V130'/>";
    s += "<path d='M297,146 H357 V164 H297 Z' fill='currentColor' fill-opacity='0.35' stroke='none'/>" + ln(297, 146, 357, 146) + ln(297, 164, 357, 164);
    s += "<path d='M297,164 H357 V200 Q357,205 352,205 H302 Q297,205 297,200 Z' fill='currentColor' fill-opacity='0.1' stroke='none'/>";
    s += ln(176, 46, 150, 20, " stroke-width='1'") + tx(148, 16, "sealed lid", "end", 12);
    s += ln(110, 84, 96, 70, " stroke-width='1'") + tx(94, 58, "pressure-release", "end", 12) + tx(94, 71, "valve", "end", 12);
    s += ln(132, 104, 104, 104, " stroke-width='1'") + tx(100, 108, "lavender flowers", "end", 12);
    s += ln(132, 112, 104, 126, " stroke-width='1'") + tx(100, 130, "wire mesh", "end", 12);
    s += ln(132, 170, 104, 170, " stroke-width='1'") + tx(100, 174, "boiling water", "end", 12);
    s += ln(260, 64, 280, 46, " stroke-width='1'") + tx(282, 44, "copper tube", "start", 12);
    s += ln(336, 104, 352, 96, " stroke-width='1'") + tx(354, 96, "tap", "start", 12);
    s += ln(358, 155, 368, 150, " stroke-width='1'") + tx(366, 140, "lavender", "start", 11) + tx(366, 152, "oil", "start", 11);
    s += ln(358, 185, 368, 185, " stroke-width='1'") + tx(370, 189, "water", "start", 11);
    s += tx(327, 224, "separator", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q1(c): four 'before → after' particle pictures A–D
  const Q1_CHOICES = (function () {
    const solid = function (x, y) { return grid(x + 10, y + 26, 3, 3, 6); };
    const liq = function (x, y) { return liquid(x + 8, y + 60, 6, [[4, 15, 27, 39, 50, 62], [10, 22, 34, 45, 57]]); };
    const gas = function (x, y) { return scatter([[x + 14, y + 14], [x + 40, y + 12], [x + 64, y + 18], [x + 22, y + 36], [x + 52, y + 34], [x + 18, y + 54], [x + 46, y + 56], [x + 70, y + 48]], 6); };
    const pair = function (x, y, L1, L2, label) {
      return tx(x + 82, y - 6, label, "middle", 13, true) + rect(x, y, 76, 64) + L1(x, y) + arrow(x + 80, y + 32, x + 92, y + 32) + rect(x + 96, y, 76, 64) + L2(x + 96, y);
    };
    let s = SVG0(380, 180);
    s += pair(6, 18, solid, gas, "A") + pair(200, 18, liq, gas, "B") + pair(6, 108, solid, liq, "C") + pair(200, 108, gas, solid, "D");
    return s + "</svg>";
  })();

  // Q2: a gas of two-atom molecules (black = nitrogen, white = oxygen) pushed by a piston
  const KEY_NO = function (x, y) {
    return rect(x, y, 92, 50, " stroke-width='1'") + tx(x + 46, y + 14, "Key", "middle", 12, true) + at(x + 12, y + 26, "b", 5) + tx(x + 22, y + 30, "nitrogen", "start", 11) +
      at(x + 12, y + 41, "w", 5) + tx(x + 22, y + 45, "oxygen", "start", 11);
  };
  const box = function (left, label, inner) {
    let s = ln(left, 10, 230, 10) + ln(230, 10, 230, 130) + ln(left, 130, 230, 130);
    s += rect(left - 8, 10, 8, 120, " fill='currentColor' fill-opacity='0.3'") + rect(14, 62, left - 22, 14, " fill='currentColor' fill-opacity='0.3'");
    s += tx(30, 104, "piston", "start", 11) + tx(left + (230 - left) / 2, 148, label, "middle", 12, true);
    return s + inner;
  };
  const Q2_A = SVG0(340, 156) + box(70, "diagram A",
    mol(88, 28, ["b", "w"], 0, 5) + mol(140, 24, ["w", "b"], 70, 5) + mol(196, 30, ["b", "w"], -30, 5) + mol(110, 66, ["w", "b"], 20, 5) +
    mol(166, 74, ["b", "w"], 100, 5) + mol(208, 92, ["w", "b"], 50, 5) + mol(92, 108, ["b", "w"], -60, 5) + mol(146, 112, ["b", "w"], 10, 5)) + KEY_NO(244, 10) + "</svg>";
  const Q2_B = SVG0(340, 156) + box(140, "diagram B",
    mol(152, 22, ["b", "w"], 0, 5) + mol(196, 20, ["w", "b"], 70, 5) + mol(214, 54, ["b", "w"], 120, 5) + mol(158, 52, ["w", "b"], 20, 5) +
    mol(186, 80, ["b", "w"], 100, 5) + mol(212, 104, ["w", "b"], -150, 5) + mol(156, 98, ["b", "w"], -60, 5) + mol(170, 118, ["b", "w"], 10, 5)) + KEY_NO(244, 10) + "</svg>";
  // diagram C: the same 8 nitrogen and 8 oxygen atoms now as two N2O, two NO2 and two NO
  const Q2_C = SVG0(340, 156) + box(150, "diagram C",
    mol(160, 22, ["b", "b", "w"], 0, 5) + mol(206, 22, ["w", "b"], 90, 5) + mol(170, 56, ["w", "b", "w"], 60, 5) + mol(200, 64, ["b", "b", "w"], 100, 5) +
    mol(162, 108, ["w", "b", "w"], 0, 5) + mol(212, 112, ["b", "w"], -40, 5)) + KEY_NO(244, 10) + "</svg>";

  // Q3(c): particles of wax (black) and white spirit (white), close together
  const Q3_WAX = (function () {
    let s = SVG0(320, 110) + rect(8, 8, 116, 92);
    const kinds = ["w", "b", "w", "w", "b", "w", "b", "w", "b", "w", "w", "b", "b", "w", "w", "b", "w", "w", "b", "w", "w", "b", "w", "b", "w", "w", "b", "w", "b", "w", "w", "b", "w", "w", "b"];
    let n = 0;
    for (let j = 0; j < 5; j++) for (let i = 0; i < 7; i++) s += at(16 + i * 16 + (j % 2) * 4, 18 + j * 17, kinds[n++ % kinds.length], 7.5);
    s += tx(150, 24, "key", "start", 12, true) + at(156, 44, "w", 7) + tx(170, 48, "= particle of white spirit", "start", 11) +
      at(156, 70, "b", 7) + tx(170, 74, "= particle of wax", "start", 11);
    return s + "</svg>";
  })();

  // Q4: methane — state boxes with arrows P–S, the three particle boxes numbered 1–3, and the temperature scale
  const Q4_STATES = (function () {
    let s = SVG0(360, 300);
    s += tx(70, 14, "physical state", "middle", 12, true) + tx(270, 14, "arrangement of particles", "middle", 12, true);
    s += rect(20, 30, 100, 30) + tx(70, 50, "gas", "middle") + rect(20, 140, 100, 30) + tx(70, 160, "liquid", "middle") + rect(20, 250, 100, 30) + tx(70, 270, "solid", "middle");
    s += arrow(50, 138, 50, 62) + tx(40, 104, "P", "end", 13, true) + arrow(90, 62, 90, 138) + tx(100, 104, "Q", "start", 13, true);
    s += arrow(50, 248, 50, 172) + tx(40, 214, "R", "end", 13, true) + arrow(90, 172, 90, 248) + tx(100, 214, "S", "start", 13, true);
    // box 1: liquid (touching, no rows), box 2: solid (rows), box 3: gas (far apart)
    s += rect(200, 26, 130, 72) + liquid(204, 96, 5.5, [[5, 16, 28, 38, 50, 61, 73, 84, 96, 107, 118], [10, 22, 33, 44, 56, 67, 79, 90, 101, 113], [4, 15, 27, 39, 49, 62, 72, 85, 95, 108, 119], [9, 21, 34, 45, 55, 68, 78, 91, 102, 114], [5, 17, 28, 40, 51, 62, 74, 86, 97, 108, 120], [11, 22, 34, 45, 57, 68, 79, 91, 102, 113]]);
    s += rect(200, 122, 130, 72) + grid(204, 125, 11, 6, 5.5);
    s += rect(200, 218, 130, 72) + scatter([[214, 234], [312, 262], [262, 278]], 5.5);
    s += tx(344, 66, "1", "middle", 14, true) + tx(344, 162, "2", "middle", 14, true) + tx(344, 258, "3", "middle", 14, true);
    return s + "</svg>";
  })();
  const Q4_SCALE = (function () {
    let s = SVG0(360, 92);
    const X0 = 20, k = 1.6;            // −200 °C at x = 20, 1.6 px per °C
    const xx = function (t) { return r1(X0 + (t + 200) * k); };
    s += ln(xx(-200), 70, xx(0), 70);
    for (let t = -200; t <= 0; t += 20) s += ln(xx(t), 70, xx(t), 76) + tx(xx(t), 88, String(t).replace("-", "−"), "middle", 10);
    s += tx(xx(0) + 6, 66, "°C", "start", 11);
    s += arrow(xx(-183), 40, xx(-183), 68) + tx(xx(-183), 12, "melting point", "middle", 10) + tx(xx(-183), 34, "−183 °C", "middle", 10);
    s += arrow(xx(-162), 40, xx(-162), 68) + tx(xx(-162) + 34, 12, "boiling point", "middle", 10) + tx(xx(-162) + 24, 34, "−162 °C", "middle", 10);
    return s + "</svg>";
  })();

  // Q5: four substances A–D (white, grey, black = atoms of three different elements)
  const Q5_ABCD = (function () {
    let s = SVG0(340, 250);
    s += rect(10, 10, 140, 90) + grid(12, 12, 11, 7, 6.3, "w") + tx(80, 116, "A", "middle", 13, true);
    s += rect(190, 10, 140, 90) + mol(210, 30, ["g", "g"], 60, 6) + mol(270, 28, ["g", "g"], 90, 6) + mol(220, 72, ["g", "g"], 100, 6) + mol(290, 72, ["g", "g"], 20, 6) + tx(260, 116, "B", "middle", 13, true);
    s += rect(10, 136, 140, 90) + mol(30, 160, ["g", "b", "g"], 45, 6) + mol(84, 150, ["g", "b", "g"], 0, 6) + mol(90, 198, ["g", "b", "g"], 20, 6) + tx(80, 242, "C", "middle", 13, true);
    let d = rect(190, 136, 140, 90) + grid(192, 138, 11, 7, 6.3, "w");
    [[3, 1], [7, 2], [1, 4], [5, 4], [9, 5], [3, 6]].forEach(function (c) { d += at(192 + 6.3 + c[0] * 12.6, 138 + 6.3 + c[1] * 12.6, "b", 6.3); });
    s += d + tx(260, 242, "D", "middle", 13, true);
    return s + "</svg>";
  })();
  // Q5(b): tube of B (4 molecules) + tube of C (3 molecules) are joined; the third box is for the mixture
  const Q5_TUBES = (function () {
    let s = SVG0(340, 130);
    s += rect(8, 8, 90, 90) + mol(24, 24, ["g", "g"], 30, 6) + mol(70, 22, ["g", "g"], 90, 6) + mol(30, 70, ["g", "g"], 0, 6) + mol(72, 74, ["g", "g"], 60, 6);
    s += tx(118, 56, "+", "middle", 16) + rect(132, 8, 90, 90) + mol(146, 24, ["g", "b", "g"], 30, 6) + mol(150, 72, ["g", "b", "g"], 0, 6) + mol(190, 44, ["g", "b", "g"], 80, 6);
    s += arrow(228, 53, 244, 53) + rect(248, 8, 86, 90, " stroke-dasharray='4 3'");
    s += tx(53, 116, "substance B", "middle", 11) + tx(177, 116, "substance C", "middle", 11) + tx(291, 116, "mixture", "middle", 11);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "particles", order: 1, title: T("Thuyết hạt", "Particle theory"),
    paper: T("Bỏ câu 3(b) (ô nhiễm không khí gây ăn mòn, mưa acid): ngoài chương trình lớp 7.", "Skipped 3(b) (air pollution that causes corrosion, acid rain): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "PARQ1", topic: T("Chưng cất tinh dầu oải hương bằng hơi nước", "Getting lavender oil out of flowers with steam"),
      stim: [TXT("Tinh dầu oải hương là một loại nước hoa lấy từ hoa oải hương. Hơi nước nóng 100 °C được cho đi qua lớp hoa trong một bình có nắp kín. Hơi nước và hơi tinh dầu đi xuống một ống đồng tới bình tách (separator).",
          "Lavender oil is a perfume obtained from lavender flowers. Steam at 100 °C is passed through the flowers in a container with a sealed lid. Water vapour and lavender oil vapour pass down a copper tube to a separator."),
        SVG(Q1_APP, "Dụng cụ trên đề (vẽ lại, không theo tỉ lệ).", "The apparatus on the paper (redrawn, not to scale).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Vì sao nắp bình đựng hoa phải được đậy kín?", "(a)(i) Why must the lid of the flower container be sealed?"),
        think: [T("Trong bình có những chất ở thể khí nào? Chất khí làm gì nếu có chỗ hở (bài 2.1)?", "Which substances are gases inside the container? What does a gas do if there is a gap (lesson 2.1)?"),
          T("Người ta muốn hơi tinh dầu đi đâu — ra không khí, hay xuống ống đồng?", "Where should the oil vapour go — into the room, or down the copper tube?")],
        links: [L(2, "2.1", 3), L(2, "2.2", 1)],
        answer: A("Để hơi nước (và hơi tinh dầu) không thoát ra ngoài mà phải đi xuống ống đồng; nắp kín cũng giữ nhiệt trong bình.",
          "To stop the steam / water vapour (and the lavender oil vapour) escaping, so it all goes down the copper tube; it also keeps the heat in.",
          "Bài 2.1, ý 4: chất khí chảy được và tràn ra lấp đầy mọi chỗ, nên chỉ cần một khe hở là hơi thoát ra. Hơi tinh dầu là thứ cần thu, nên nắp phải kín để mọi hơi đều đi vào ống đồng tới bình tách.",
          "Lesson 2.1, idea 4: gases flow and spread to fill any space, so one gap is enough for vapour to escape. The oil vapour is what we want to collect, so the lid is sealed and all the vapour goes down the tube to the separator."),
        scheme: [P("ngăn hơi nước / hơi tinh dầu thoát ra (hoặc: giữ nhiệt, giữ áp suất)", "stops the steam / oil vapour escaping (or: keeps the heat in)",
          ["escap", "vapour", "vapor", "steam", "heat", "pressure", "thoát", "hơi", "giữ nhiệt", "áp suất"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Điều gì có thể xảy ra nếu bình không có van xả áp?", "(a)(ii) What could happen if the container had no pressure-release valve?"),
        think: [T("Hơi nước cứ được thổi vào một bình đậy kín. Số hạt khí trong bình thay đổi thế nào, và chúng va vào thành bình ra sao?", "Steam keeps being pushed into a sealed container. What happens to the number of gas particles inside, and how do they hit the walls?"),
          T("Mục Mở rộng 2.1 nói áp suất quá lớn gây ra chuyện gì với bình chứa.", "Going further 2.1 says what too much pressure does to a container.")],
        links: [X(2, "2.1"), L(2, "2.1", 10)],
        answer: A("Áp suất trong bình tăng quá cao và bình có thể nổ / vỡ (nắp có thể bật ra).", "The pressure would build up and the container could explode / break (the lid could blow off).",
          "Mở rộng 2.1: các hạt khí va vào thành bình tạo ra áp suất; nhồi thêm khí vào một chỗ kín thì các hạt va vào thành nhiều hơn và áp suất tăng, quá lớn có thể làm bình nổ. Van xả áp cho bớt hơi thoát ra để điều đó không xảy ra.",
          "Going further 2.1: gas particles hitting the walls make the pressure; pushing more gas into a closed space means more hits and a higher pressure, and too much can burst the container. The valve lets some steam out so this cannot happen."),
        scheme: [P("bình có thể nổ / vỡ / nắp bật ra", "the container could explode / break / the lid could come off",
          ["explode", "burst", "break", "crack", "blow", "come off", "nổ", "vỡ", "bật", "nứt"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Hơi tinh dầu và hơi nước nguội dần khi đi trong ống đồng, và một hỗn hợp tinh dầu với nước đọng lại trong bình tách. Cả hai chất đã chuyển từ thể nào sang thể nào?", "(b)(i) The two vapours cool down in the copper tube, and a mixture of lavender oil and water collects in the separator. Both change from which state to which state?"),
        fields: [mc("from", STATES, 2), mc("to", STATES, 1)],
        think: [T("Lúc đi vào ống, chúng được gọi là «hơi» — đó là thể gì?", "Going into the tube they are called vapours — which state is that?"),
          T("Thứ đọng lại trong bình tách có rót được, có giữ hình dạng của bình không?", "Can what collects in the separator be poured? Does it take the shape of the container?")],
        links: [L(2, "2.2", 3), L(2, "2.3", 4)],
        answer: A("Từ thể khí sang thể lỏng (ngưng tụ).", "From gas to liquid (they condense).",
          "Bài 2.2, ý 4: hơi nước gặp vật lạnh thì ngưng tụ; bài 2.3, ý 5: khi hạt khí truyền nhiệt cho bề mặt lạnh, chúng chậm lại, đến gần nhau và chất khí ngưng tụ thành chất lỏng. Ống đồng nguội lấy nhiệt của hơi, nên cả hai hơi ngưng tụ thành chất lỏng.",
          "Lesson 2.2, idea 4: water vapour touching something cold condenses; lesson 2.3, idea 5: gas particles that give heat to a cold surface slow down, move closer and the gas condenses into a liquid. The cool copper tube takes heat from the vapours, so both condense into liquids.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nhìn bình tách. Hình cho thấy nước đặc hơn (khối lượng riêng lớn hơn) tinh dầu như thế nào?", "(b)(ii) Look at the separator. How does it show that water is denser than lavender oil?"),
        think: [T("Hai chất lỏng không hoà lẫn nằm thành hai lớp. Lớp nào ở trên, lớp nào ở dưới?", "The two liquids do not mix and form two layers. Which is on top, which at the bottom?"),
          T("Mục Mở rộng 2.1: chất kém đặc hơn làm gì trên chất đặc hơn?", "Going further 2.1: what does the less dense liquid do on the denser one?")],
        links: [X(2, "2.1"), X(5, "5.4")],
        answer: A("Nước nằm ở dưới đáy (chìm), còn tinh dầu nổi ở lớp trên.", "The water is at the bottom (it sinks) and the lavender oil floats on top.",
          "Mở rộng 2.1: chất kém đặc hơn nổi trên chất lỏng đặc hơn mà nó không hoà lẫn, như dầu ăn nổi trên nước. Trong bình tách, lớp tinh dầu ở trên, lớp nước ở dưới — vậy nước đặc hơn.",
          "Going further 2.1: a less dense liquid floats on a denser one it does not mix with, like cooking oil on water. In the separator the oil layer is on top and the water below — so water is denser."),
        scheme: [P("nước ở dưới / chìm xuống, hoặc tinh dầu nổi lên trên", "the water is at the bottom / sinks, or the oil floats on top",
          ["bottom", "sink", "below", "under", "float", "on top", "dưới", "đáy", "chìm", "nổi", "trên"])] },
      { id: "c", marks: 1, stim: [TXT("Rosie rót một ít tinh dầu vào đèn xông tinh dầu và đun nóng bằng một ngọn nến. Tinh dầu chuyển thể.", "Rosie pours some lavender oil into an oil burner and heats it with a candle. The oil changes state."),
          SVG(Q1_CHOICES, "Bốn hình «trước → sau» về cách sắp xếp các hạt, ghi A–D.", "Four 'before → after' particle pictures, labelled A–D.")],
        ask: T("(c) Hình nào biểu diễn sự chuyển thể này? Chọn một chữ cái.", "(c) Which diagram shows this change of state? Choose one letter."),
        fields: [mc("", ABCD, 1)],
        think: [T("Lúc đầu tinh dầu trong đèn ở thể gì? Khi được đun, ta ngửi thấy mùi khắp phòng — vậy nó thành thể gì?", "What state is the oil in at the start? When it is heated you can smell it across the room — so what state does it become?"),
          T("Với từng hình, gọi tên thể ở khung bên trái và thể ở khung bên phải (bài 2.1, ý 7–8), rồi so với điều xảy ra với tinh dầu.", "For each picture, name the state in the left box and in the right box (lesson 2.1, ideas 7–8), then compare with what happens to the oil.")],
        links: [L(2, "2.1", 7), L(2, "2.3", 3)],
        answer: A("B — từ lỏng (hạt chạm nhau, không theo hàng) sang khí (hạt ở xa nhau): tinh dầu bay hơi.", "B — from liquid (particles touching, not in rows) to gas (particles far apart): the oil evaporates.",
          "Bài 2.1, ý 7–8: ở chất rắn các hạt xếp hàng sát nhau; ở chất lỏng các hạt chạm nhau nhưng trượt qua nhau được; ở chất khí các hạt ở rất xa nhau. Bài 2.3, ý 4: chất lỏng được đun thì hạt thoát ra thành khí. Tinh dầu lỏng → hơi, nên chọn hình bắt đầu bằng chất lỏng và kết thúc bằng chất khí: B (A là rắn → khí, C là rắn → lỏng, D là khí → rắn).",
          "Lesson 2.1, ideas 7–8: in a solid the particles are packed in rows; in a liquid they touch but can move past each other; in a gas they are far apart. Lesson 2.3, idea 4: heating a liquid lets particles escape as a gas. Liquid oil → vapour, so pick the picture that starts as a liquid and ends as a gas: B (A is solid → gas, C solid → liquid, D gas → solid).") }
    ] },
    // ---------------- Q2 ----------------
    { id: "PARQ2", topic: T("Nén một chất khí trong xi lanh có pít-tông", "Squeezing a gas with a piston"),
      stim: [TXT("Hình A là một chất khí trong bình kín. Đẩy pít-tông sang phải thì chất khí bị nén lại. Chú thích: hạt đen là nguyên tử nitrogen, hạt trắng là nguyên tử oxygen.",
          "Diagram A shows a gas in a closed container. Moving the piston to the right squeezes (compresses) the gas. Key: black = a nitrogen atom, white = an oxygen atom."),
        SVG(Q2_A, "Hình A: chất khí trước khi bị nén.", "Diagram A: the gas before it is compressed.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Dựa vào hình, làm sao biết chất trong bình là chất khí?", "(a)(i) How can you tell from the diagram that the substance is a gas?"),
        think: [T("So với chất rắn và chất lỏng ở bài 2.1: các hạt ở đây xếp sát nhau hay cách xa nhau?", "Compare with solids and liquids in lesson 2.1: are these particles packed together or far apart?"),
          T("Đề đã cho biết chất này bị nén được, nên câu đó không được tính điểm — hãy nói điều em nhìn thấy trên hình.", "The paper already says it can be compressed, so that does not score — say what you see in the diagram.")],
        links: [L(2, "2.1", 7), L(2, "2.1", 10)],
        answer: A("Các phân tử ở cách xa nhau, không chạm vào nhau (và sắp xếp lộn xộn).", "The molecules are far apart and not touching each other (and randomly arranged).",
          "Bài 2.1, ý 8: trong chất khí các hạt ở rất xa nhau; ý 11: giữa chúng không có lực hút nên chúng không giữ thành khối. Trên hình A các phân tử nằm rải rác, không phân tử nào chạm phân tử nào — đó là dấu hiệu của chất khí.",
          "Lesson 2.1, idea 8: in a gas the particles are a long way apart; idea 11: there are no attractive forces holding them together. In diagram A the molecules are scattered and none touch — the sign of a gas."),
        scheme: [P("các hạt / phân tử ở xa nhau, không chạm nhau (hoặc sắp xếp lộn xộn)", "the particles / molecules are far apart, not touching (or randomly arranged)",
          ["far apart", "not touching", "spread", "random", "space", "gap", "xa nhau", "không chạm", "cách xa", "lộn xộn", "khoảng trống"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Dựa vào hình, làm sao biết chất khí này tinh khiết?", "(a)(ii) How can you tell from the diagram that the gas is pure?"),
        think: [T("Đếm xem có mấy kiểu phân tử khác nhau trong bình (một hạt đen + một hạt trắng là một kiểu).", "Count how many different kinds of molecule there are (one black + one white is one kind)."),
          T("Bài 2.7, ý 6: chất tinh khiết nghĩa là gì? Lưu ý: có hai loại nguyên tử nhưng điều đó không làm nó thành hỗn hợp.", "Lesson 2.7, idea 6: what does pure mean? Careful: there are two kinds of atom, but that does not make it a mixture.")],
        links: [L(2, "2.7", 5), L(2, "2.6", 6)],
        answer: A("Chỉ có một loại phân tử (mọi phân tử đều gồm một nguyên tử nitrogen và một nguyên tử oxygen) — một chất duy nhất.", "There is only one type of molecule (every molecule is one nitrogen atom joined to one oxygen atom) — just one substance.",
          "Bài 2.7, ý 6: chất tinh khiết chỉ chứa một chất duy nhất; hỗn hợp có nhiều loại hạt trộn lẫn. Bài 2.6, ý 7: các nguyên tử khác loại liên kết với nhau trong một hạt là hợp chất. Ở hình A mọi phân tử giống hệt nhau (đen–trắng), nên đó là một hợp chất tinh khiết. Không nói «chỉ có một loại nguyên tử» — ở đây có hai.",
          "Lesson 2.7, idea 6: a pure substance contains only one substance; a mixture has different kinds of particle mixed together. Lesson 2.6, idea 7: different atoms bonded in one particle make a compound. In diagram A every molecule is the same (black–white), so it is one pure compound. Do not say 'only one type of atom' — there are two."),
        scheme: [P("chỉ có một loại phân tử / một chất (các phân tử giống hệt nhau)", "only one type of molecule / one substance (all molecules the same)",
          ["one type of molecule", "one type of particle", "one kind of molecule", "one kind of particle", "same molecule", "all the same", "identical", "one substance", "một loại phân tử", "một loại hạt", "giống nhau", "một chất", "giống hệt"])] },
      { id: "b", marks: 1, stim: [SVG(Q2_B, "Hình B: pít-tông đã được đẩy sang phải.", "Diagram B: the piston has been moved to the right.")],
        ask: T("(b) Pít-tông được đẩy sang phải như hình B. Dựa vào hình B, làm sao biết áp suất của khí đã tăng?", "(b) The piston is moved to the right as in diagram B. How can you tell from diagram B that the pressure of the gas has increased?"),
        think: [T("So khoảng cách giữa các phân tử ở hình A và hình B.", "Compare the gaps between the molecules in diagrams A and B."),
          T("Mục Mở rộng 2.1: áp suất đến từ đâu? Khi các hạt ở gần nhau trong chỗ nhỏ hơn, chúng va vào thành bình ra sao?", "Going further 2.1: where does pressure come from? When the particles are crowded into less space, how do they hit the walls?")],
        links: [X(2, "2.1"), L(2, "2.1", 3)],
        answer: A("Các phân tử ở gần nhau hơn (khoảng trống giữa chúng nhỏ hơn, thể tích nhỏ hơn), nên chúng va vào thành bình thường xuyên hơn.",
          "The molecules are closer together (smaller spaces between them, smaller volume), so they hit the walls of the container more often.",
          "Mở rộng 2.1: áp suất khí do các hạt va vào thành bình; nén khí vào chỗ nhỏ hơn thì các hạt gần nhau hơn và va vào thành thường xuyên hơn, nên áp suất tăng. Hình B cho thấy cùng tám phân tử nhưng bị dồn vào phần bình nhỏ hơn.",
          "Going further 2.1: gas pressure comes from particles hitting the walls; squeezing a gas into a smaller space puts the particles closer together and they hit the walls more often, so the pressure rises. Diagram B shows the same eight molecules crowded into a smaller space."),
        scheme: [P("các hạt ở gần nhau hơn / khoảng trống nhỏ hơn / va vào thành bình nhiều hơn", "particles closer together / smaller spaces / hit the walls more often",
          ["closer", "less space", "smaller", "more often", "hit the sides", "hit the walls", "gần nhau", "gần hơn", "nhỏ hơn", "va chạm", "va vào thành", "thường xuyên"])] },
      { id: "c1", marks: 1, stim: [SVG(Q2_C, "Hình C: các phân tử sau khi khí bị nén mạnh hơn nữa.", "Diagram C: the molecules after the gas was compressed even more.")],
        ask: T("(c)(i) Nhìn hình C. Làm sao biết đã có phản ứng hoá học khi khí bị nén?", "(c)(i) Look at diagram C. How can you tell that a chemical reaction happened when the gas was compressed?"),
        think: [T("So từng phân tử ở hình C với phân tử ở hình A: chúng có còn giống hệt nhau không?", "Compare the molecules in diagram C with those in diagram A: are they all still the same?"),
          T("Bài 8.1: điều gì luôn xuất hiện khi có phản ứng hoá học?", "Lesson 8.1: what always appears when a chemical reaction happens?")],
        links: [L(8, "8.1", 3), L(8, "8.1", 2), L(2, "2.6", 6)],
        answer: A("Đã có các phân tử mới, khác trước (nhóm ba nguyên tử, ví dụ hai nitrogen + một oxygen, một nitrogen + hai oxygen) — tức là đã tạo ra chất mới.",
          "New, different molecules have formed (atoms now joined in threes, e.g. two nitrogen + one oxygen, one nitrogen + two oxygen) — new substances have been made.",
          "Bài 8.1, ý 3–4: biến đổi hoá học tạo ra chất mới; khi có chất mới hình thành là đã có phản ứng hoá học. Bài 2.6, ý 7: sơ đồ hạt cho biết mỗi hạt gồm những nguyên tử nào. Ở hình C, các nguyên tử đã sắp xếp lại thành những kiểu phân tử khác hẳn hình A, nên đã có chất mới.",
          "Lesson 8.1, ideas 3–4: a chemical change makes new substances; when new substances form, a chemical reaction has taken place. Lesson 2.6, idea 7: a particle diagram shows which atoms make up each particle. In diagram C the atoms are rearranged into kinds of molecule that were not in diagram A, so new substances have formed."),
        scheme: [P("có phân tử / chất / hợp chất mới, khác trước (nguyên tử kết hợp kiểu mới)", "new / different molecules or compounds have formed (atoms in new combinations)",
          ["new", "different", "joined in threes", "combination", "more than one", "mới", "khác", "chất mới", "kiểu mới"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Khối lượng khí ở cả hình B và hình C đều là 0,3 g. Vì sao khi bị nén, khối lượng khí không thay đổi?", "(c)(ii) The mass of the gas in both diagrams B and C was 0.3 g. Why did the mass not change when it was compressed?"),
        think: [T("Đếm số nguyên tử đen và số nguyên tử trắng ở hình B, rồi ở hình C.", "Count the black atoms and the white atoms in diagram B, then in diagram C."),
          T("Bình kín: có gì được thêm vào hay thoát ra không? Mục Mở rộng 8.1 nói gì về nguyên tử trong một phản ứng?", "The container is closed: was anything added or lost? What does Going further 8.1 say about atoms in a reaction?")],
        links: [X(8, "8.1")],
        answer: A("Vẫn đúng ngần ấy nguyên tử (8 nguyên tử nitrogen và 8 nguyên tử oxygen): không có gì được thêm vào hay mất đi, các nguyên tử chỉ sắp xếp lại — khối lượng được bảo toàn.",
          "The same number of atoms is there (8 nitrogen and 8 oxygen atoms): nothing was added or lost, the atoms were only rearranged — mass is conserved.",
          "Mở rộng 8.1: trong phản ứng hoá học, nguyên tử không mất đi hay sinh ra mà chỉ sắp xếp lại, nên tổng khối lượng không đổi (định luật bảo toàn khối lượng). Đếm trên hình: B và C đều có 8 nguyên tử đen và 8 nguyên tử trắng trong bình kín. Chỉ viết «khối lượng giữ nguyên» thì chưa đủ — phải nói vì sao.",
          "Going further 8.1: in a chemical reaction atoms are not lost or created, only rearranged, so the total mass stays the same (conservation of mass). Counting: diagrams B and C both have 8 black and 8 white atoms in a closed container. Just writing 'the mass stays the same' is not enough — say why."),
        scheme: [P("cùng số nguyên tử / không có gì thêm vào hay mất đi / khối lượng được bảo toàn", "same number of atoms / nothing added or lost / mass is conserved",
          ["same number of atoms", "number of atoms", "nothing added", "nothing lost", "added or lost", "conserved", "conservation", "số nguyên tử", "không thêm", "không mất", "bảo toàn"])] },
      { id: "c3", marks: 1, stim: [{ type: "table", caption: T("Bảng trên đề: viết công thức hoá học của từng chất (● nitrogen, ○ oxygen).", "The paper's table: write the chemical formula of each substance (● nitrogen, ○ oxygen)."),
          head: [T("chất", "substance"), T("công thức", "formula")], rows: [["●○", "……"], ["●●○", "……"], [T("● nối với ○○", "● joined to ○○"), "……"]] }],
        ask: T("(c)(iii) Viết công thức hoá học của ba chất trong bảng (dùng chú thích). Cả ba đúng mới được điểm.", "(c)(iii) Write the chemical formula of each of the three substances in the table (use the key). All three must be right for the mark."),
        fields: [txt("●○", "NO", ["ON"]), txt("●●○", "N2O", ["N₂O", "ON2", "ON₂"]), txt("●○○", "NO2", ["NO₂", "O2N", "O₂N"])],
        think: [T("Kí hiệu của nitrogen và oxygen là gì (bài 2.5, ý 8: một chữ cái in hoa)?", "What are the symbols for nitrogen and oxygen (lesson 2.5, idea 8: one capital letter)?"),
          T("Đếm số nguyên tử mỗi loại trong một phân tử. Số 2 viết nhỏ ở bên phải, dưới kí hiệu; nếu chỉ có một nguyên tử thì không viết số (bài 2.6, ý 9).", "Count the atoms of each kind in one molecule. A 2 goes small, below and to the right of the symbol; one atom needs no number (lesson 2.6, idea 9).")],
        links: [L(2, "2.5", 7), L(2, "2.6", 7), L(2, "2.6", 8)],
        answer: A("●○ = NO; ●●○ = N₂O (N2O); ●○○ = NO₂ (NO2).", "●○ = NO; ●●○ = N₂O (N2O); ●○○ = NO₂ (NO2).",
          "Bài 2.6, ý 8–9: công thức gồm kí hiệu các nguyên tố trong hợp chất; số nhỏ bên dưới, bên phải cho biết số nguyên tử, không có số nghĩa là một. Nitrogen là N, oxygen là O (bài 2.5, ý 8). Một N + một O → NO; hai N + một O → N₂O; một N + hai O → NO₂.",
          "Lesson 2.6, ideas 8–9: a formula is made of the symbols of the elements in the compound; a small number below and to the right gives the number of atoms, no number means one. Nitrogen is N and oxygen is O (lesson 2.5, idea 8). One N + one O → NO; two N + one O → N₂O; one N + two O → NO₂.") },
      { id: "c4", marks: 1, ask: T("(c)(iv) Gọi tên chất có phân tử ●○ (một nguyên tử nitrogen liên kết với một nguyên tử oxygen).", "(c)(iv) Name the substance whose molecule is ●○ (one nitrogen atom bonded to one oxygen atom)."),
        fields: [txt("", "nitrogen oxide", ["nitrogen monoxide", "nitric oxide", "nitrogen monooxide", "nitơ oxit", "nitơ monoxit", "nitrogen monoxit"])],
        think: [T("Tên hợp chất của hai nguyên tố: tên nguyên tố thứ nhất giữ nguyên, tên nguyên tố thứ hai đổi đuôi (bài 2.6, ý 4). Oxygen đổi thành gì? Nhớ ví dụ «sodium chloride».", "A compound of two elements: the first element keeps its name, the second changes its ending (lesson 2.6, idea 4). What does oxygen become? Remember 'sodium chloride'."),
          T("Muốn nói rõ chỉ có một nguyên tử oxygen thì thêm tiền tố nào (bài 2.6, ý 6)? Không bắt buộc.", "To show there is only one oxygen atom, which prefix could you add (lesson 2.6, idea 6)? It is optional.")],
        links: [L(2, "2.6", 3), L(2, "2.6", 5)],
        answer: A("Nitrogen oxide (cũng đúng: nitrogen monoxide, nitric oxide).", "Nitrogen oxide (also accepted: nitrogen monoxide, nitric oxide).",
          "Bài 2.6, ý 4: hợp chất của hai nguyên tố thường có đuôi «ide» — oxygen thành «oxide»; ý 6: «mon/mono» nghĩa là một (như carbon monoxide). Phân tử gồm một nitrogen và một oxygen nên tên là nitrogen oxide hay nitrogen monoxide.",
          "Lesson 2.6, idea 4: a compound of two elements often ends in 'ide' — oxygen becomes 'oxide'; idea 6: 'mon/mono' means one (as in carbon monoxide). The molecule is one nitrogen and one oxygen, so it is nitrogen oxide or nitrogen monoxide.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "PARQ3", topic: T("Bình xịt sáp chống gỉ cho xe hơi", "A wax spray that protects a car from rusting"),
      stim: [TXT("Jill mua một bình xịt «Wax Seal» để xịt vào các bộ phận dưới gầm xe hơi, giúp chúng không bị gỉ. Wax Seal là hỗn hợp của sáp (wax) và một chất lỏng tên là white spirit (xăng thơm). Thân xe làm bằng thép; thép chứa sắt.",
        "Jill buys a can of 'Wax Seal' to spray the parts underneath her car, to help stop them rusting. Wax Seal is a mixture of wax and a liquid called white spirit. The car body is made of steel; steel contains iron.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Kể hai chất cần có để sắt bị gỉ.", "(a)(i) Name two substances that are needed for iron to rust."),
        think: [T("Đinh sắt để trong phòng khô thì lâu gỉ; để ngoài mưa thì gỉ nhanh. Một chất cần có là gì?", "An iron nail in a dry room rusts slowly; left out in the rain it rusts fast. What is one substance needed?"),
          T("Chất kia nằm trong không khí — nhưng «không khí» là hỗn hợp, nên hãy gọi đúng tên một khí trong đó (bài 2.7, ý 7; Mở rộng 2.7).", "The other is in the air — but air is a mixture, so name the right gas in it (lesson 2.7, idea 7; Going further 2.7).")],
        links: [X(2, "2.7"), L(2, "2.7", 6)],
        answer: A("Oxygen và nước (water).", "Oxygen and water.",
          "Mở rộng 2.7: sắt và thép bị gỉ khi có cả nước và oxygen trong không khí. Bài 2.7, ý 7: không khí là hỗn hợp nhiều khí, nên phải nêu đúng khí oxygen chứ không chỉ nói «không khí»; «ẩm ướt» cũng chưa đủ — phải nói «nước».",
          "Going further 2.7: iron and steel rust when both water and oxygen from the air reach them. Lesson 2.7, idea 7: air is a mixture of gases, so name the gas, oxygen, not just 'air'; 'damp' is not enough either — say 'water'."),
        scheme: [P("oxygen", "oxygen", ["oxygen", "o2", "oxi"]), P("nước", "water", ["water", "h2o", "nước"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Wax Seal giúp bảo vệ xe khỏi bị gỉ bằng cách nào?", "(a)(ii) How does Wax Seal help to protect the car from rusting?"),
        think: [T("Sau khi xịt, lớp gì phủ lên thép? Lớp đó nằm giữa thép và những gì?", "After spraying, what layer covers the steel? What does that layer sit between?"),
          T("Chỉ nói «tạo lớp bảo vệ» là chưa đủ: lớp đó ngăn chất nào ở câu (a)(i) chạm vào thép?", "Just 'it forms a protective layer' is not enough: which substances from (a)(i) does it keep away from the steel?")],
        links: [X(2, "2.7")],
        answer: A("Lớp sáp phủ kín bề mặt, ngăn nước và oxygen (không khí) chạm vào thép; sáp không thấm nước nên nước trôi đi.", "The wax layer covers the surface and stops water and oxygen (air) reaching the steel; wax is waterproof, so water runs off.",
          "Mở rộng 2.7: gỉ cần cả nước và oxygen; sơn, dầu mỡ hay một lớp sáp ngăn chúng chạm vào kim loại nên chống được gỉ. Wax Seal để lại lớp sáp rắn đúng như vậy.",
          "Going further 2.7: rusting needs both water and oxygen; paint, grease or a layer of wax keeps them away from the metal, so it stops rusting. Wax Seal leaves exactly such a layer of solid wax."),
        scheme: [P("ngăn nước / oxygen / không khí tiếp xúc với thép (hoặc: không thấm nước)", "stops water / oxygen / air reaching the steel (or: it is waterproof)",
          ["water", "oxygen", "air", "waterproof", "contact", "reach", "nước", "oxygen", "không khí", "không thấm", "tiếp xúc"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Wax Seal cũng dùng được cho phần trên của xe. Ngoài sáp, còn thứ gì bảo vệ các bộ phận như cửa xe khỏi gỉ?", "(a)(iii) Wax Seal can also be used on the upper parts of a car. What else protects parts such as the doors from rusting?"),
        think: [T("Nhìn một chiếc xe hơi mới: bề mặt cửa xe được phủ thứ gì có màu?", "Look at a new car: what coloured coating covers the doors?"),
          T("Mục Mở rộng 2.7 kể vài lớp phủ bảo vệ sắt thép.", "Going further 2.7 lists some coatings that protect iron and steel.")],
        links: [X(2, "2.7")],
        answer: A("Lớp sơn (cũng chấp nhận: mạ crôm, mạ kẽm, đánh bóng).", "Paint (also accepted: chrome plating, galvanising with zinc, polish).",
          "Mở rộng 2.7: sơn, dầu mỡ hay sáp ngăn nước và không khí chạm vào kim loại. Cửa xe được sơn kín, nên lớp sơn chống gỉ cho chúng.",
          "Going further 2.7: paint, grease or wax keeps water and air away from the metal. Car doors are fully painted, so the paint protects them."),
        scheme: [P("sơn (hoặc mạ crôm / mạ kẽm / đánh bóng)", "paint (or chrome / zinc coating / polish)",
          ["paint", "chrome", "zinc", "galvanis", "polish", "sơn", "mạ kẽm", "mạ crôm", "kẽm", "crôm", "đánh bóng"])] },
      { id: "c1", marks: 1, stim: [SVG(Q3_WAX, "Các hạt sáp (đen) và hạt white spirit (trắng) trong Wax Seal (không theo tỉ lệ).", "Particles of wax (black) and white spirit (white) in Wax Seal (not to scale)."),
          TXT("Sau khi Jill xịt, white spirit bay hơi, để lại một lớp sáp rắn trên bề mặt.", "After Jill sprays the car, the white spirit evaporates, leaving a layer of solid wax on the surface.")],
        ask: T("(c)(i) Vẽ tám vòng tròn trong một ô vuông để cho thấy cách sắp xếp các hạt của một chất khí (white spirit sau khi bay hơi).", "(c)(i) Draw eight circles in a box to show how the particles of a gas are arranged (the white spirit after it evaporates)."),
        think: [T("Trong chất khí, các hạt ở gần hay xa nhau? Có xếp thành hàng không?", "In a gas, are the particles close or far apart? Are they in rows?"),
          T("Khi white spirit bay hơi, các hạt thoát khỏi lực hút giữ chúng (bài 2.3, ý 4). Vậy chúng còn chạm nhau không?", "When white spirit evaporates, its particles escape the forces holding them (lesson 2.3, idea 4). So do they still touch?")],
        links: [L(2, "2.1", 7), L(2, "2.3", 3)],
        answer: A("Tám vòng tròn nằm rải rác, lộn xộn khắp ô, hầu hết không chạm vào nhau.", "Eight circles scattered randomly over the box, most of them not touching.",
          "Bài 2.1, ý 8: trong chất khí các hạt ở rất xa nhau; bài 2.3, ý 4: khi bay hơi, hạt thoát khỏi lực hút và đi ra xa. Vậy hình vẽ cần các hạt cách xa nhau, không theo hàng lối.",
          "Lesson 2.1, idea 8: in a gas the particles are far apart; lesson 2.3, idea 4: evaporating particles escape the attractive forces and move away. So the drawing needs particles far apart, in no pattern."),
        scheme: [P("các hạt sắp xếp lộn xộn và hầu hết không chạm nhau", "particles randomly arranged and most not touching",
          ["random", "far apart", "spread", "not touching", "scattered", "lộn xộn", "xa nhau", "rải rác", "không chạm"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Vẽ tám vòng tròn tô đen trong một ô vuông để cho thấy cách sắp xếp các hạt của một chất rắn (lớp sáp).", "(c)(ii) Draw eight black circles in a box to show how the particles of a solid are arranged (the wax layer)."),
        think: [T("Bài 2.1, ý 7: trong chất rắn, các hạt xếp thế nào — lộn xộn hay theo khuôn mẫu? Gần hay xa nhau?", "Lesson 2.1, idea 7: in a solid, how are the particles arranged — jumbled or in a pattern? Close or far apart?"),
          T("Người chấm phải nhìn thấy rõ khuôn mẫu đó: một hàng duy nhất có đủ cho thấy khuôn mẫu không?", "The marker must see that pattern clearly: is one single row enough to show it?")],
        links: [L(2, "2.1", 6)],
        answer: A("Tám vòng tròn xếp đều thành hàng (ví dụ hai hàng bốn), vòng nào cũng chạm các vòng bên cạnh.", "Eight circles in regular rows (for example two rows of four), each touching its neighbours.",
          "Bài 2.1, ý 7: trong chất rắn các hạt xếp theo khuôn mẫu cố định, sát nhau và chỉ dao động tại chỗ. Hình vẽ cần các hàng đều đặn, các hạt chạm nhau.",
          "Lesson 2.1, idea 7: in a solid the particles are in a fixed pattern, tightly packed, and only vibrate in place. The drawing needs regular rows of touching particles."),
        scheme: [P("các hạt xếp đều thành hàng (ít nhất hai hàng) và chạm nhau", "particles in a regular arrangement (at least two rows), all touching",
          ["regular", "rows", "pattern", "touching", "packed", "thành hàng", "đều", "chạm", "sát nhau", "khuôn mẫu"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "PARQ4", topic: T("Methane ở ba thể", "Methane in three states"),
      stim: [TXT("Methane có thể ở thể khí, lỏng hoặc rắn. Các mũi tên P, Q, R, S biểu diễn sự chuyển thể. Ba ô bên phải (đánh số 1–3) cho thấy cách sắp xếp các hạt methane ở ba thể; mỗi vòng tròn là một hạt methane.",
          "Methane can be a gas, a liquid or a solid. Arrows P, Q, R and S show changes of state. The three boxes on the right (numbered 1–3) show the arrangement of methane particles in the three states; each circle is one methane particle."),
        SVG(Q4_STATES, "Sơ đồ trên đề: ba thể của methane với các mũi tên P–S, và ba ô sắp xếp hạt (đánh số 1–3 để dễ trả lời).", "The paper's diagram: the three states of methane with arrows P–S, and three particle boxes (numbered 1–3 here so you can answer).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nối mỗi thể của methane với ô sắp xếp hạt đúng (chọn số ô cho từng thể). Cả ba đúng mới được điểm.", "(a)(i) Match each state of methane with the right particle box (choose the box number for each state). All three must be right for the mark."),
        fields: [mc("gas", ["1", "2", "3"], 2), mc("liquid", ["1", "2", "3"], 0), mc("solid", ["1", "2", "3"], 1)],
        think: [T("Ô nào có các hạt xếp thành hàng đều đặn? Ô nào các hạt ở rất xa nhau?", "Which box has particles in neat rows? In which box are the particles far apart?"),
          T("Ô còn lại: hạt vẫn chạm nhau nhưng không theo hàng lối — đó là thể nào (bài 2.1, ý 8)?", "The box left over: particles still touching but in no pattern — which state is that (lesson 2.1, idea 8)?")],
        links: [L(2, "2.1", 6), L(2, "2.1", 7)],
        answer: A("Khí → ô 3 (hạt ở xa nhau); lỏng → ô 1 (hạt chạm nhau, không theo hàng); rắn → ô 2 (hạt xếp thành hàng đều).", "Gas → box 3 (particles far apart); liquid → box 1 (touching, not in rows); solid → box 2 (regular rows).",
          "Bài 2.1, ý 7: chất rắn có hạt xếp theo khuôn mẫu cố định, sát nhau; ý 8: chất lỏng có hạt chạm nhau nhưng trượt qua nhau được, chất khí có hạt ở rất xa nhau. So với ba ô: ô 2 có hàng đều → rắn; ô 1 sát nhưng lộn xộn → lỏng; ô 3 chỉ vài hạt rải rác → khí.",
          "Lesson 2.1, idea 7: a solid has particles in a fixed pattern, tightly packed; idea 8: in a liquid they touch but move past each other, in a gas they are far apart. Matching: box 2 has regular rows → solid; box 1 is packed but jumbled → liquid; box 3 has a few scattered particles → gas.") },
      { id: "a2", marks: 2, ask: T("(a)(ii) Mũi tên nào biểu diễn sự bay hơi? Mũi tên nào biểu diễn sự nóng chảy?", "(a)(ii) Which arrow shows evaporation? Which arrow shows melting?"),
        fields: [mc("evaporation", PQRS, 0), mc("melting", PQRS, 2)],
        think: [T("Bay hơi là từ thể nào sang thể nào? Nóng chảy là từ thể nào sang thể nào (bài 2.2, ý 1–2)?", "Evaporation goes from which state to which? Melting from which to which (lesson 2.2, ideas 1–2)?"),
          T("Tìm mũi tên xuất phát ở ô của thể ban đầu và chỉ vào ô của thể sau. Để ý chiều mũi tên: lên hay xuống.", "Find the arrow that starts at the first state and points to the second. Watch the direction: up or down.")],
        links: [L(2, "2.2", 0), L(2, "2.2", 1)],
        answer: A("Bay hơi: P (lỏng → khí). Nóng chảy: R (rắn → lỏng).", "Evaporation: P (liquid → gas). Melting: R (solid → liquid).",
          "Bài 2.2, ý 1: nóng chảy là rắn chuyển thành lỏng; ý 2: bay hơi là nước lỏng chuyển thành hơi (khí). Trên sơ đồ, P đi lên từ «liquid» tới «gas», R đi lên từ «solid» tới «liquid». Q (khí → lỏng) là ngưng tụ, S (lỏng → rắn) là đông đặc.",
          "Lesson 2.2, idea 1: melting is solid → liquid; idea 2: evaporation is liquid water → vapour (gas). On the diagram P goes up from 'liquid' to 'gas' and R goes up from 'solid' to 'liquid'. Q (gas → liquid) is condensing and S (liquid → solid) is freezing.") },
      { id: "b1", marks: 1, stim: [TXT("Methane là chất chính trong khí thiên nhiên. Thang dưới đây cho biết nhiệt độ nóng chảy và nhiệt độ sôi của methane.", "Methane is the main compound in natural gas. The scale shows the melting point and the boiling point of methane."),
          SVG(Q4_SCALE, "Thang nhiệt độ trên đề: nhiệt độ nóng chảy −183 °C, nhiệt độ sôi −162 °C.", "The paper's temperature scale: melting point −183 °C, boiling point −162 °C.")],
        ask: T("(b)(i) Ở −170 °C, methane ở thể nào?", "(b)(i) What is the physical state of methane at −170 °C?"),
        fields: [mc("", STATES, 1)],
        think: [T("Đánh dấu −170 trên thang. Nó nằm bên trái cả hai mũi tên, bên phải cả hai, hay ở giữa?", "Mark −170 on the scale. Is it left of both arrows, right of both, or between them?"),
          T("Trên nhiệt độ nóng chảy thì không còn là chất rắn; dưới nhiệt độ sôi thì chưa sôi thành khí.", "Above the melting point it is no longer solid; below the boiling point it has not boiled into a gas.")],
        links: [L(2, "2.2", 0), L(2, "2.2", 2)],
        answer: A("Thể lỏng (−170 °C nằm giữa −183 °C và −162 °C).", "Liquid (−170 °C is between −183 °C and −162 °C).",
          "Bài 2.2, ý 1 và 3: nhiệt độ nóng chảy là lúc chất rắn thành lỏng, nhiệt độ sôi là lúc chất lỏng sôi thành khí. −170 °C ấm hơn −183 °C (đã nóng chảy) nhưng lạnh hơn −162 °C (chưa sôi), nên methane ở thể lỏng.",
          "Lesson 2.2, ideas 1 and 3: at the melting point a solid becomes liquid, at the boiling point a liquid boils into a gas. −170 °C is warmer than −183 °C (already melted) but colder than −162 °C (not yet boiling), so methane is a liquid.") },
      { id: "b2", marks: 2, ask: T("(b)(ii) Công thức của methane là CH₄. Viết tên đầy đủ ứng với hai kí hiệu C và H.", "(b)(ii) The formula of methane is CH₄. Write the full names that the symbols C and H stand for."),
        fields: [txt("C", "carbon", ["cacbon", "các-bon"]), txt("H", "hydrogen", ["hiđro", "hidro", "hydro"])],
        think: [T("Bài 2.5, ý 8: kí hiệu là cách viết tắt của một cái tên. Chữ C mở đầu tên của chất tạo nên than chì và kim cương — tên gì?", "Lesson 2.5, idea 8: a symbol is shorthand for a name. C starts the name of what graphite and diamond are made of — which name?"),
          T("H đứng ở ô đầu tiên của bảng tuần hoàn — khí nhẹ nhất.", "H sits in the very first box of the Periodic Table — the lightest gas.")],
        links: [L(2, "2.5", 7), L(2, "2.5", 9)],
        answer: A("C là carbon, H là hydrogen (hai nguyên tố).", "C is carbon and H is hydrogen (two elements).",
          "Bài 2.5, ý 8: mỗi nguyên tố có một kí hiệu viết tắt, chữ đầu viết hoa; ý 10: luyện gọi tên nguyên tố từ kí hiệu. Trong 20 nguyên tố đầu, C là carbon và H là hydrogen.",
          "Lesson 2.5, idea 8: each element has a shorthand symbol starting with a capital letter; idea 10: practise naming elements from symbols. Among the first 20 elements, C is carbon and H is hydrogen.") },
      { id: "b3", marks: 1, ask: T("(b)(iii) Khi methane cháy, nó phản ứng với oxygen. Ngoài nước (H₂O), còn tạo ra chất gì nữa? Gọi tên chất đó.", "(b)(iii) When methane burns it reacts with oxygen. Besides water (H₂O), what else is made? Name it."),
        fields: [txt("", "carbon dioxide", ["CO2", "CO₂", "carbon monoxide", "CO", "carbon", "soot", "cacbon đioxit", "khí cacbonic"])],
        think: [T("Methane là CH₄. Phần H đã đi vào nước. Phần C kết hợp với oxygen thành chất gì?", "Methane is CH₄. The H part has gone into the water. What does the C part make when it joins with oxygen?"),
          T("Bài 8.1, ý 7: đốt magnesium tạo ra magnesium oxide. Mở rộng 2.7 nói đốt nhiên liệu hoá thạch thải ra khí gì?", "Lesson 8.1, idea 7: burning magnesium makes magnesium oxide. Which gas does Going further 2.7 say burning fossil fuels gives off?")],
        links: [L(8, "8.1", 5), X(2, "2.7"), L(2, "2.6", 5)],
        answer: A("Carbon dioxide (CO₂). (Đề cũng chấp nhận carbon monoxide hoặc carbon/muội than.)", "Carbon dioxide (CO₂). (The mark scheme also accepts carbon monoxide or carbon/soot.)",
          "Bài 8.1, ý 6: cháy là phản ứng với oxygen trong không khí. Methane (CH₄) chứa carbon và hydrogen; hydrogen tạo thành nước, còn carbon kết hợp với oxygen tạo carbon dioxide — đúng như Mở rộng 2.7: đốt nhiên liệu hoá thạch làm tăng carbon dioxide trong không khí.",
          "Lesson 8.1, idea 6: burning is reacting with oxygen in the air. Methane (CH₄) contains carbon and hydrogen; the hydrogen makes water and the carbon joins with oxygen to make carbon dioxide — as Going further 2.7 says, burning fossil fuels adds carbon dioxide to the air.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "PARQ5", topic: T("Bốn chất A, B, C, D: nguyên tố, hợp chất hay hỗn hợp?", "Four substances A, B, C and D: element, compound or mixture?"),
      stim: [TXT("Các hình biểu diễn cách sắp xếp nguyên tử hoặc phân tử trong bốn chất A, B, C, D (không theo tỉ lệ). Mỗi kiểu vòng tròn (trắng, xám, đen) là nguyên tử của một nguyên tố khác nhau.",
          "The diagrams show the arrangement of atoms or molecules in four substances A, B, C and D (not to scale). Each kind of circle (white, grey, black) is an atom of a different element."),
        SVG(Q5_ABCD, "Bốn chất A–D (vẽ lại theo đề).", "The four substances A–D (redrawn from the paper).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Chất nào là hợp chất?", "(a)(i) Which substance is a compound?"), fields: [mc("", ABCD, 2)],
        think: [T("Hợp chất: các nguyên tử khác loại liên kết với nhau trong cùng một hạt. Tìm hình có hạt gồm hai màu dính vào nhau.", "A compound: different kinds of atom bonded together in one particle. Find the picture whose particles are two colours joined together."),
          T("Kiểm tra thêm: mọi hạt trong hình đó có giống hệt nhau không?", "Check: are all the particles in that picture the same?")],
        links: [L(2, "2.6", 0), L(2, "2.6", 6)],
        answer: A("C — mỗi phân tử gồm một nguyên tử đen liên kết với hai nguyên tử xám, và mọi phân tử giống nhau.", "C — every molecule is one black atom bonded to two grey atoms, and all the molecules are the same.",
          "Bài 2.6, ý 1: chất có các loại nguyên tử khác nhau liên kết chặt với nhau là hợp chất; ý 7: sơ đồ hạt có nguyên tử khác loại liên kết nghĩa là hợp chất. Chỉ C có hạt gồm hai loại nguyên tử liên kết.",
          "Lesson 2.6, idea 1: a substance with different types of atom joined tightly together is a compound; idea 7: a particle diagram with different atoms bonded together means a compound. Only C has particles made of two kinds of atom bonded.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Chất nào là hỗn hợp?", "(a)(ii) Which substance is a mixture?"), fields: [mc("", ABCD, 3)],
        think: [T("Hỗn hợp có nhiều loại hạt trộn lẫn nhưng không liên kết với nhau. Hình nào có hai loại nguyên tử nằm xen kẽ mà không dính thành phân tử?", "A mixture has different kinds of particle mixed but not bonded. Which picture has two kinds of atom side by side, not joined into molecules?"),
          T("Hợp kim (như thép) cũng là một hỗn hợp như vậy (bài 5.3).", "An alloy (like steel) is this kind of mixture (lesson 5.3).")],
        links: [L(2, "2.7", 3), L(2, "2.7", 5), L(5, "5.3", 4)],
        answer: A("D — hai loại nguyên tử (trắng và đen) trộn lẫn nhưng không liên kết thành phân tử (giống một hợp kim).", "D — two kinds of atom (white and black) mixed together but not bonded into molecules (like an alloy).",
          "Bài 2.7, ý 4 và 6: trong hỗn hợp, các chất giữ nguyên tính chất và hỗn hợp không tinh khiết vì có nhiều loại hạt trộn lẫn. Bài 5.3, ý 5: trong hợp kim, nguyên tử khác cỡ chen vào hàng nguyên tử kim loại. Hình D đúng như vậy.",
          "Lesson 2.7, ideas 4 and 6: in a mixture the substances keep their properties, and a mixture is not pure because different particles are mixed together. Lesson 5.3, idea 5: in an alloy atoms of another size sit among the metal atoms. Diagram D is exactly that.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Hai chất nào là nguyên tố? (Cả hai đúng mới được điểm.)", "(a)(iii) Which two substances are elements? (Both are needed for the mark.)"), fields: [mc("", PAIRS, 0)],
        think: [T("Nguyên tố chỉ gồm một loại nguyên tử (bài 2.5, ý 4). Hình nào chỉ có một màu vòng tròn?", "An element is made of just one kind of atom (lesson 2.5, idea 4). Which pictures have circles of only one colour?"),
          T("Nguyên tử của một nguyên tố có thể đứng riêng, xếp sát nhau, hoặc ghép đôi thành phân tử (bài 2.5, ý 5) — vẫn là nguyên tố.", "The atoms of an element can stand alone, be packed closely, or pair up into molecules (lesson 2.5, idea 5) — it is still an element.")],
        links: [L(2, "2.5", 3), L(2, "2.5", 4)],
        answer: A("A và B — mỗi chất chỉ có một loại nguyên tử (A: nguyên tử trắng xếp sát nhau; B: nguyên tử xám ghép đôi thành phân tử).", "A and B — each has only one kind of atom (A: white atoms packed together; B: grey atoms in pairs).",
          "Bài 2.5, ý 4: chất chỉ gồm một loại nguyên tử là nguyên tố; ý 5: nguyên tử có thể xếp sát nhau (như vàng) hoặc ghép thành hạt nhỏ (như oxygen). A giống vàng, B giống oxygen — cả hai đều chỉ có một loại nguyên tử.",
          "Lesson 2.5, idea 4: a substance made of just one kind of atom is an element; idea 5: the atoms may be packed closely (gold) or joined into small particles (oxygen). A is like gold, B like oxygen — each has one kind of atom.") },
      { id: "a4", marks: 1, ask: T("(a)(iv) Hai chất nào có thể dẫn nhiệt tốt? (Cả hai đúng mới được điểm.)", "(a)(iv) Which two substances could be good thermal conductors? (Both are needed for the mark.)"), fields: [mc("", PAIRS, 2)],
        think: [T("Loại chất nào dẫn nhiệt tốt (bài 5.1, ý 5)? Chúng thường là chất rắn có nguyên tử xếp sát thành hàng.", "Which kind of material conducts heat well (lesson 5.1, idea 5)? They are usually solids with atoms packed in rows."),
          T("Một kim loại tinh khiết và một hợp kim đều là kim loại.", "A pure metal and an alloy are both metals.")],
        links: [L(5, "5.1", 4), L(5, "5.3", 3)],
        answer: A("A và D — A trông như một kim loại tinh khiết, D như một hợp kim; kim loại dẫn nhiệt tốt.", "A and D — A looks like a pure metal and D like an alloy; metals are good conductors of heat.",
          "Bài 5.1, ý 5: kim loại dẫn nhiệt tốt. Bài 5.3, ý 4–5: trong kim loại tinh khiết các nguyên tử cùng cỡ xếp thành hàng đều (như A); hợp kim có nguyên tử khác cỡ chen vào (như D). B và C là chất khí, dẫn nhiệt kém.",
          "Lesson 5.1, idea 5: metals are good conductors of heat. Lesson 5.3, ideas 4–5: in a pure metal same-sized atoms sit in regular rows (like A); an alloy has different-sized atoms among them (like D). B and C are gases, which conduct heat poorly.") },
      { id: "a5", marks: 1, ask: T("(a)(v) Chất nào có thể là carbon dioxide?", "(a)(v) Which substance could be carbon dioxide?"), fields: [mc("", ABCD, 2)],
        think: [T("Tên «dioxide» cho biết mỗi phân tử có mấy nguyên tử oxygen (bài 2.6, ý 6)? Cộng thêm nguyên tử carbon thì phân tử có mấy nguyên tử, mấy loại?", "What does 'dioxide' say about the number of oxygen atoms in each molecule (lesson 2.6, idea 6)? With the carbon atom, how many atoms and how many kinds?"),
          T("Carbon dioxide là chất khí: hạt phải ở xa nhau.", "Carbon dioxide is a gas: its particles must be far apart.")],
        links: [L(2, "2.6", 5), L(2, "2.6", 6)],
        answer: A("C — mỗi phân tử có một nguyên tử (đen) giữa hai nguyên tử giống nhau (xám), các phân tử ở xa nhau như một chất khí: giống CO₂.", "C — each molecule is one (black) atom between two identical (grey) atoms, far apart like a gas: just like CO₂.",
          "Bài 2.6, ý 6: «di» nghĩa là hai — carbon dioxide có một carbon và hai oxygen. Ý 7: sơ đồ hạt cho biết hạt gồm những nguyên tử nào. Phân tử ba nguyên tử, hai loại, ở thể khí → C.",
          "Lesson 2.6, idea 6: 'di' means two — carbon dioxide has one carbon and two oxygens. Idea 7: a particle diagram shows which atoms make a particle. Three-atom molecules of two kinds, as a gas → C.") },
      { id: "b1", marks: 1, stim: [TXT("Hai ống nghiệm chứa chất B và chất C được úp miệng vào nhau. Hai chất không phản ứng. Để yên năm phút.", "Test tubes holding substances B and C are joined mouth to mouth. The substances do not react. They are left for five minutes."),
          SVG(Q5_TUBES, "Mô hình thí nghiệm: chất B (4 phân tử) + chất C (3 phân tử) → hỗn hợp (ô thứ ba để trống).", "Model of the experiment: substance B (4 molecules) + substance C (3 molecules) → mixture (third box left empty).")],
        ask: T("(b)(i) So với tổng số phân tử trong B và C, số phân tử trong hỗn hợp là bao nhiêu?", "(b)(i) Compared with the total number of molecules in B and C, how many molecules are there in the mixture?"),
        fields: [mc("", [T("nhiều hơn", "more"), T("bằng nhau", "the same"), T("ít hơn", "fewer")], 1)],
        think: [T("Hai chất không phản ứng. Vậy có phân tử nào bị tách ra hay ghép lại không?", "The substances do not react. So are any molecules broken up or joined together?"),
          T("Đếm phân tử ở hai ống rồi cộng lại.", "Count the molecules in both tubes and add them.")],
        links: [L(2, "2.7", 3), L(8, "8.1", 2)],
        answer: A("Bằng nhau — 4 + 3 = 7 phân tử, vì chỉ trộn lẫn chứ không có phản ứng.", "The same — 4 + 3 = 7 molecules, because they only mix and do not react.",
          "Bài 2.7, ý 4: khi trộn thành hỗn hợp, mỗi chất giữ nguyên các hạt và tính chất của nó. Bài 8.1, ý 3: không có chất mới thì không có phản ứng. Không phân tử nào bị thay đổi nên vẫn có 7 phân tử.",
          "Lesson 2.7, idea 4: in a mixture each substance keeps its particles and its properties. Lesson 8.1, idea 3: no new substance means no reaction. No molecule changes, so there are still 7.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Vẽ vào ô thứ ba: hỗn hợp của B và C sau năm phút trông thế nào?", "(b)(ii) Draw in the third box: what does the mixture of B and C look like after five minutes?"),
        think: [T("Cả B và C đều là chất khí. Hạt khí chuyển động thế nào, và sau năm phút chúng có còn ở riêng hai bên không?", "B and C are both gases. How do gas particles move, and after five minutes are they still on separate sides?"),
          T("Vẽ đúng các phân tử đã có (đôi xám và nhóm ba), không ghép chúng với nhau.", "Draw the same molecules as before (grey pairs and groups of three), not joined to each other.")],
        links: [L(2, "2.1", 7), L(2, "2.7", 8)],
        answer: A("Bảy phân tử (4 đôi xám, 3 nhóm xám–đen–xám) trộn lẫn lộn xộn khắp ô, không chạm nhau.", "Seven molecules (4 grey pairs and 3 grey–black–grey groups) mixed randomly through the box, not touching.",
          "Bài 2.1, ý 8: hạt khí ở xa nhau và chuyển động tự do, nên hai khí tự trộn đều vào nhau. Bài 2.7, ý 9: sơ đồ hạt của không khí (một hỗn hợp khí) cho thấy nhiều loại hạt nằm lẫn. Không có phản ứng nên các phân tử giữ nguyên.",
          "Lesson 2.1, idea 8: gas particles are far apart and move freely, so two gases mix by themselves. Lesson 2.7, idea 9: the particle diagram of air (a mixture of gases) shows different particles jumbled together. There is no reaction, so the molecules stay the same."),
        scheme: [P("hai loại phân tử trộn lẫn lộn xộn, không chạm nhau (phân tử giữ nguyên)", "both kinds of molecule mixed randomly, not touching (molecules unchanged)",
          ["mixed", "random", "spread", "not touching", "both", "trộn", "lẫn", "lộn xộn", "không chạm", "xen kẽ"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "PARQ6", topic: T("Mô hình chuyển động của các hạt khí bằng những quả bóng nhỏ", "Modelling a gas with small balls in a tube"),
      stim: [TXT("Một bạn học sinh lắc một ống đựng nhiều quả bóng nhỏ để làm mô hình cho chuyển động của các hạt trong chất khí.", "A student shakes a tube holding small balls to model the movement of particles in a gas.")], items: [
      { id: "a", marks: 2, ask: T("(a) Vì sao đây là một mô hình tốt cho chuyển động của các hạt khí? Với mỗi câu, chọn có đánh dấu ✓ hay không (đề yêu cầu đánh dấu đúng hai câu).", "(a) Why is this a good model for the movement of gas particles? For each statement choose tick or no tick (the paper asks for exactly two ticks)."),
        fields: [mc("The balls move slowly.", [T("✓ đánh dấu", "✓ tick"), T("không", "no tick")], 1), mc("The balls are far apart from each other.", [T("✓ đánh dấu", "✓ tick"), T("không", "no tick")], 0),
          mc("The balls are different colours.", [T("✓ đánh dấu", "✓ tick"), T("không", "no tick")], 1), mc("The balls move randomly.", [T("✓ đánh dấu", "✓ tick"), T("không", "no tick")], 0)],
        think: [T("Nhớ hai điều về hạt khí ở bài 2.1: khoảng cách giữa chúng, và cách chúng chuyển động.", "Remember two things about gas particles from lesson 2.1: how far apart they are, and how they move."),
          T("Câu nào chỉ nói về vẻ ngoài của quả bóng mà không liên quan đến hạt khí? Hạt khí chuyển động nhanh hay chậm?", "Which statement is only about how the balls look, not about gas particles? Do gas particles move fast or slowly?")],
        links: [L(2, "2.1", 7), L(2, "2.1", 8)],
        answer: A("Đánh dấu: «Các quả bóng ở xa nhau» và «Các quả bóng chuyển động hỗn loạn».", "Tick: 'The balls are far apart from each other' and 'The balls move randomly'.",
          "Bài 2.1, ý 8: trong chất khí các hạt ở rất xa nhau; ý 9: có thể đóng vai các hạt để làm mô hình rồi đánh giá điểm mạnh của mô hình. Hạt khí chuyển động nhanh và hỗn loạn theo mọi hướng, nên «ở xa nhau» và «chuyển động hỗn loạn» là điểm giống; màu sắc không liên quan, còn «chuyển động chậm» là sai.",
          "Lesson 2.1, idea 8: in a gas the particles are far apart; idea 9: you can model particles and then judge the model's strengths. Gas particles move fast and randomly in all directions, so 'far apart' and 'move randomly' match; colour is irrelevant and 'move slowly' is wrong.") },
      { id: "b", marks: 2, ask: T("(b) Với một chất cho trước, ở thể nào thì (1) các hạt xếp đều đặn; (2) các hạt có nhiều động năng nhất?", "(b) For a given material, in which state (1) are the particles in a regular arrangement; (2) do the particles have the most kinetic energy?"),
        fields: [mc("regular arrangement", STATES, 0), mc("most kinetic energy", STATES, 2)],
        think: [T("Thể nào có các hạt xếp theo khuôn mẫu cố định (bài 2.1, ý 7)?", "In which state are the particles in a fixed pattern (lesson 2.1, idea 7)?"),
          T("Động năng là năng lượng của chuyển động (bài 3.5, ý 3). Muốn chuyển từ rắn sang lỏng rồi sang khí ta phải cung cấp năng lượng — vậy thể cuối cùng có nhiều hay ít năng lượng nhất?", "Kinetic energy is the energy of movement (lesson 3.5, idea 3). Going solid → liquid → gas needs energy put in — so does the last state have the most or the least?")],
        links: [L(2, "2.1", 6), L(3, "3.5", 2), L(2, "2.3", 9)],
        answer: A("(1) Thể rắn. (2) Thể khí.", "(1) Solid. (2) Gas.",
          "Bài 2.1, ý 7: trong chất rắn các hạt xếp theo khuôn mẫu cố định. Bài 3.5, ý 3: động năng là năng lượng do chuyển động. Bài 2.3, ý 10: truyền năng lượng cho hạt làm chúng chuyển động nhiều hơn — rắn nhận năng lượng thành lỏng, lỏng nhận thêm thành khí, nên hạt khí chuyển động nhanh nhất và có nhiều động năng nhất.",
          "Lesson 2.1, idea 7: in a solid the particles are in a fixed pattern. Lesson 3.5, idea 3: kinetic energy is energy due to movement. Lesson 2.3, idea 10: energy transferred to particles makes them move more — a solid given energy becomes a liquid, then a gas, so gas particles move fastest and have the most kinetic energy.") }
    ] }
  ] });
})();

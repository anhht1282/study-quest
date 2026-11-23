// 📝 KS3 Physics topic questions (Access Tuition) — pack "Forces". Format: EXAM_GUIDE.md.
// Parts are retold in our own words with thinking hints (never the answer) and links to the lesson idea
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
  const S = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-phys"; });
  if (!ex) { ex = { id: "ks3-phys", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Vật lý — câu hỏi theo chủ đề", "KS3 Physics — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  // ---- drawing kit (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + r1(x) + "' y='" + r1(y) + "' fill='currentColor' stroke='none' font-size='" + (size || 12) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + r1(x1) + "' y1='" + r1(y1) + "' x2='" + r1(x2) + "' y2='" + r1(y2) + "'" + (more || "") + "/>"; };
  const head = function (x, y, dx, dy, w) {
    const a = Math.atan2(dy, dx), k = w || 9;
    const p = function (d) { return r1(x - k * Math.cos(a + d)) + "," + r1(y - k * Math.sin(a + d)); };
    return "<path d='M" + p(0.4) + " L" + r1(x) + "," + r1(y) + " L" + p(-0.4) + " Z' fill='currentColor'/>";
  };
  const arrow = function (x1, y1, x2, y2, more) { return ln(x1, y1, x2, y2, more) + head(x2, y2, x2 - x1, y2 - y1); };
  // a hanging coil spring from (x, y0) down to y1
  const spring = function (x, y0, y1, n) {
    const k = n || 8, h = (y1 - y0) / k;
    let p = "M" + x + "," + y0;
    for (let i = 0; i < k; i++) p += " L" + (x + 9) + "," + r1(y0 + h * (i + 0.25)) + " L" + (x - 9) + "," + r1(y0 + h * (i + 0.75)) + " L" + x + "," + r1(y0 + h * (i + 1));
    return "<path d='" + p + "' stroke-width='1.2'/>";
  };
  const ball = function (x, y, r, s) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='currentColor' fill-opacity='0.18'/>" + (s ? tx(x, y + 5, s, "middle", 13, true) : ""); };

  // Q1(a): a spring before and after a ball is hung on it
  const SPRING_BALL = (function () {
    let s = SVG0(300, 170) + ln(60, 14, 250, 14, " stroke-width='2'");
    s += spring(100, 14, 44, 8) + spring(200, 14, 104, 8) + ball(200, 118, 14);
    s += tx(100, 150, "spring before", "middle", 11) + tx(100, 163, "ball attached", "middle", 11) + tx(200, 150, "spring after", "middle", 11) + tx(200, 163, "ball attached", "middle", 11);
    return s + "</svg>";
  })();
  const DIRS = [T("↑ (lên trên)", "↑ (up)"), T("→ (sang phải)", "→ (right)"), T("↓ (xuống dưới)", "↓ (down)"), T("← (sang trái)", "← (left)")];

  // Q1(b): three balls on identical springs (B stretches its spring most, C least)
  const THREE = (function () {
    let s = SVG0(300, 190) + ln(40, 12, 260, 12, " stroke-width='2'");
    s += spring(80, 12, 56, 8) + ball(80, 70, 14, "A") + spring(150, 12, 140, 8) + ball(150, 154, 14, "B") + spring(220, 12, 34, 8) + ball(220, 48, 14, "C");
    return s + "</svg>";
  })();

  // Q1(c): identical springs standing upright, before and after cubes R, S and T are put on them
  const CUBES = (function () {
    const stand = function (x, top) {
      let p = "M" + x + ",140", h = (140 - top) / 7;
      for (let i = 0; i < 7; i++) p += " l12," + r1(-h / 2) + " l-12," + r1(-h / 2);
      return ln(x - 12, 140, x + 24, 140, " stroke-width='2'") + "<path d='" + p + "' stroke-width='1.2'/>" + ln(x - 6, top, x + 18, top, " stroke-width='2'");
    };
    let s = SVG0(360, 176);
    [20, 70, 120].forEach(function (x) { s += stand(x, 60); });
    [[210, 84, "R"], [262, 72, "S"], [314, 116, "T"]].forEach(function (c) {
      s += stand(c[0], c[1]) + "<rect x='" + (c[0] - 7) + "' y='" + (c[1] - 26) + "' width='26' height='26' fill='currentColor' fill-opacity='0.2'/>" + tx(c[0] + 6, c[1] - 8, c[2], "middle", 13, true);
    });
    s += tx(84, 162, "springs before adding the cubes", "middle", 10) + tx(268, 162, "springs after adding the cubes", "middle", 10);
    return s + "</svg>";
  })();

  // Q2: a balance with pans X and Y; left/right loads drawn as labelled items
  const SCALES = function (left, right) {
    let s = SVG0(340, 176);
    s += ln(170, 30, 170, 52, " stroke-width='2'") + "<circle cx='170' cy='24' r='5'/>" + ln(70, 52, 270, 52, " stroke-width='3'") + "<circle cx='170' cy='52' r='3' fill='currentColor'/>" + tx(186, 38, "pivot", "start", 10);
    [[80, "pan X", left], [260, "pan Y", right]].forEach(function (p) {
      const x = p[0];
      s += ln(x - 10, 52, x - 44, 132, " stroke-width='0.9'") + ln(x - 10, 52, x + 24, 132, " stroke-width='0.9'") + ln(x - 10, 52, x - 10, 132, " stroke-width='0.9'");
      s += "<ellipse cx='" + (x - 10) + "' cy='134' rx='42' ry='7'/>" + tx(x - 10, 160, p[1], "middle", 12, true);
      s += p[2] || "";
    });
    return s + "</svg>";
  };
  const weight = function (x, y, w, h, label) {   // a cylinder weight standing with its base at y
    return "<rect x='" + (x - w / 2) + "' y='" + (y - h) + "' width='" + w + "' height='" + h + "' rx='3' fill='currentColor' fill-opacity='0.3'/>" + (label ? tx(x, y + 13, label, "middle", 11) : "");
  };
  const SET = (function () {
    let s = SCALES("", "").replace("</svg>", "");
    s = s.replace("viewBox='0 0 340 176'", "viewBox='0 0 340 214'");
    [[70, 26, 20, "5 N"], [118, 22, 18, "4 N"], [164, 18, 12, "2 N"], [206, 16, 10, "1 N"], [246, 16, 10, "1 N"]].forEach(function (w) { s += weight(w[0], 196, w[1], w[2], w[3]); });
    return s + "</svg>";
  })();
  const CUP = "<path d='M58,104 L62,130 H82 L86,104 Z' stroke-width='1.2'/>";
  const CUP_W = CUP + "<path d='M60,114 L62,130 H82 L84,114 Z' fill='currentColor' fill-opacity='0.25' stroke='none'/>";
  const stackY = function (labels) {   // weights stacked on pan Y, each labelled to the right
    let s = "", y = 132;
    labels.forEach(function (l) { s += weight(250, y, 30, l[1]) + ln(266, y - l[1] / 2, 290, y - l[1] / 2, " stroke-width='0.8'") + tx(294, y - l[1] / 2 + 4, l[0], "start", 11); y -= l[1]; });
    return s;
  };

  // Q3(a): four blocks on a smooth surface with the forces acting on them
  const BLOCKS = (function () {
    let s = SVG0(340, 250);
    const block = function (y, label) {
      return tx(8, y + 4, label, "start", 12, true) + ln(60, y + 14, 330, y + 14, " stroke-width='1'") + "<rect x='130' y='" + (y - 12) + "' width='90' height='26' fill='currentColor' fill-opacity='0.18'/>" +
        "<path d='M132," + (y - 4) + " q22,-6 44,0 t44,0 M132," + (y + 5) + " q22,-6 44,0 t44,0' stroke-width='0.7'/>";
    };
    const R = function (y, n, dy) { return arrow(220, y + (dy || 0), 262, y + (dy || 0)) + tx(268, y + 4 + (dy || 0), n, "start", 11); };
    const Lf = function (y, n, dy, len) { return arrow(130, y + (dy || 0), 130 - (len || 42), y + (dy || 0)) + tx(130 - (len || 42) - 6, y + 4 + (dy || 0), n, "end", 11); };
    s += block(30, "(i)") + R(30, "5 N");
    s += block(90, "(ii)") + R(90, "10 N") + Lf(90, "10 N");
    s += block(150, "(iii)") + R(150, "4 N") + Lf(150, "6 N");
    s += block(210, "(iv)") + R(210, "8 N") + Lf(210, "6 N", -5) + Lf(210, "2 N", 6, 26);
    return s + "</svg>";
  })();
  const LRS = [T("sang trái", "moves to the left"), T("sang phải", "moves to the right"), T("đứng yên", "stays still")];

  // Q3(b)(i): four pieces of equipment P, Q, R, S (drawn without names)
  const KIT = (function () {
    let s = SVG0(340, 220);
    // P: a glass thermometer lying at a slant
    s += "<g transform='rotate(-35 80 60)'><rect x='20' y='54' width='120' height='12' rx='6'/><circle cx='18' cy='60' r='7' fill='currentColor'/>" + ln(18, 60, 80, 60, " stroke-width='3'");
    for (let x = 40; x <= 130; x += 10) s += ln(x, 54, x, 59, " stroke-width='0.8'");
    s += "</g>" + tx(80, 108, "P", "middle", 14, true);
    // Q: a meter box with a dial and a needle, letter A on its face
    s += "<rect x='200' y='16' width='100' height='70' rx='4'/><path d='M218,64 A32,32 0 0 1 282,64' stroke-width='1'/>" + ln(250, 64, 234, 38, " stroke-width='1.6'") + tx(250, 80, "A", "middle", 11, true) +
      "<circle cx='216' cy='94' r='0' />" + tx(250, 108, "Q", "middle", 14, true);
    // R: a hanging spring balance (ring at the top, scale 0–10, hook below)
    s += "<circle cx='80' cy='128' r='6'/><rect x='66' y='134' width='28' height='58' rx='5'/>";
    for (let i = 0; i <= 5; i++) s += ln(80, 140 + i * 9, 88, 140 + i * 9, " stroke-width='0.8'") + tx(76, 143 + i * 9, String(i * 2), "end", 7);
    s += "<path d='M80,192 V200 q6,6 0,10 q-6,4 -6,-2' stroke-width='1.3'/>" + tx(112, 170, "R", "middle", 14, true);
    // S: a ruler lying at a slant
    s += "<g transform='rotate(-30 260 170)'><rect x='200' y='160' width='130' height='20'/>";
    for (let x = 205; x <= 325; x += 6) s += ln(x, 160, x, x % 30 === 25 ? 170 : 166, " stroke-width='0.7'");
    s += "</g>" + tx(300, 214, "S", "middle", 14, true);
    return s + "</svg>";
  })();

  // Q5: the mass and the weight of four objects on different planets
  const PLANET_W = (function () {
    let s = SVG0(360, 160);
    [["Earth", "4 kg", "40 N", 26], ["Mars", "6 kg", "24 N", 34], ["Jupiter", "2 kg", "50 N", 20], ["Venus", "4 kg", "36 N", 26]].forEach(function (o, i) {
      const x = 48 + i * 88, w = o[3];
      s += tx(x, 16, o[0], "middle", 12, true);
      s += "<circle cx='" + x + "' cy='34' r='6'/><path d='M" + (x - w * 0.5) + ",44 H" + (x + w * 0.5) + " L" + (x + w) + "," + (84 + w * 0.6) + " H" + (x - w) + " Z' fill='currentColor' fill-opacity='0.2'/>";
      s += tx(x, 76, o[1], "middle", 11) + arrow(x, 88 + w * 0.6, x, 132) + tx(x, 150, o[2], "middle", 12, true);
    });
    return s + "</svg>";
  })();

  // Q5(e): a comet's stretched orbit; the Sun near the left end; four lettered places P, Q, R, T
  const COMET = (function () {
    let s = SVG0(340, 170);
    s += "<ellipse cx='175' cy='84' rx='150' ry='54' stroke-width='1.2'/>";
    s += "<circle cx='42' cy='84' r='8' fill='currentColor' fill-opacity='0.2'/>" + tx(56, 88, "Sun", "start", 11);
    s += "<circle cx='25' cy='84' r='2.5' fill='currentColor'/>" + tx(14, 88, "P", "end", 13, true);
    s += "<circle cx='175' cy='30' r='2.5' fill='currentColor'/>" + tx(175, 22, "Q", "middle", 13, true) + head(160, 30.6, -1, 0, 8);
    s += "<circle cx='325' cy='84' r='2.5' fill='currentColor'/>" + tx(332, 88, "R", "start", 13, true);
    s += "<circle cx='175' cy='138' r='4' fill='currentColor'/>" + tx(175, 156, "comet (T)", "middle", 11);
    s += ln(286, 52, 300, 34, " stroke-width='0.8'") + tx(302, 30, "path of comet", "start", 10);
    return s.replace("viewBox='0 0 340 170'", "viewBox='0 0 400 170'") + "</svg>";
  })();

  // Q6: a plane flying to the left with four forces A (up), B (right), C (down), D (left)
  const PLANE = (function () {
    let s = SVG0(340, 200);
    s += arrow(110, 18, 60, 18) + tx(116, 22, "direction of flight", "start", 11);
    s += "<path d='M70,104 Q76,92 100,90 H250 L276,66 H288 L280,92 Q284,104 270,108 H100 Q76,110 70,104 Z' fill='currentColor' fill-opacity='0.15'/>";
    s += "<path d='M150,100 L200,138 H214 L190,100 Z' fill='currentColor' fill-opacity='0.25'/><path d='M160,92 L196,64 H206 L188,92 Z' fill='currentColor' fill-opacity='0.1'/>";
    s += arrow(175, 84, 175, 40) + tx(175, 34, "A", "middle", 13, true);
    s += arrow(284, 98, 322, 98) + tx(330, 103, "B", "start", 13, true);
    s += arrow(175, 116, 175, 170) + tx(175, 188, "C", "middle", 13, true);
    s += arrow(70, 100, 26, 100) + tx(18, 105, "D", "end", 13, true);
    return s + "</svg>";
  })();
  const PAIRS = [T("A và B", "A and B"), T("A và C", "A and C"), T("B và C", "B and C"), T("B và D", "B and D")];

  // Q7: Nicola on roller blades pulled by Robert with a rope; arrows A (up), B (towards Robert), C (down), D (backwards)
  const SKATE = (function () {
    let s = SVG0(360, 220);
    s += ln(10, 186, 350, 186, " stroke-width='1.2'");
    // Nicola: crouching stick figure on skates
    s += "<circle cx='92' cy='92' r='10'/><path d='M100,98 L120,118 M100,98 L84,128 L104,152 L98,180 M84,128 L72,156 L86,180' stroke-width='2'/>" +
      "<path d='M88,180 H110 M74,180 H96' stroke-width='3'/><circle cx='92' cy='184' r='2'/><circle cx='104' cy='184' r='2'/><circle cx='78' cy='184' r='2'/>";
    s += tx(92, 68, "Nicola", "middle", 11);
    // the rope and Robert
    s += ln(120, 118, 296, 120, " stroke-width='1.4'") + "<circle cx='312' cy='70' r='10'/><path d='M312,80 L310,130 L296,184 M310,130 L326,184 M311,96 L298,120' stroke-width='2'/>" + tx(312, 52, "Robert", "middle", 11);
    s += arrow(92, 60, 92, 26) + tx(92, 20, "A", "middle", 13, true);
    s += arrow(140, 118, 178, 118) + tx(184, 112, "B", "start", 13, true);
    s += arrow(92, 192, 92, 214) + tx(104, 212, "C", "start", 13, true);
    s += arrow(70, 118, 30, 118) + tx(22, 123, "D", "end", 13, true);
    return s + "</svg>";
  })();
  const ABCD = ["A", "B", "C", "D"];

  ex.parts.push({ id: "forces", order: 5, title: T("Lực", "Forces"),
    paper: T("Bỏ câu 4 (mômen lực quanh điểm tựa và áp suất): ngoài chương trình lớp 7.", "Skipped Q4 (turning moments about a pivot and pressure): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "FORQ1", topic: T("Quả nặng treo trên lò xo", "Masses on springs"),
      stim: [TXT("John treo một quả bóng kim loại vào một lò xo.", "John attaches a metal ball to a spring."),
        SVG(SPRING_BALL, "Lò xo trước và sau khi treo quả bóng.", "The spring before and after the ball is attached.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Mũi tên nào chỉ hướng của lực do quả bóng tác dụng lên lò xo?", "(a)(i) Which arrow shows the direction of the force of the ball on the spring?"),
        fields: [mc("", DIRS, 2)],
        think: [T("Lò xo dài ra sau khi treo bóng. Quả bóng kéo lò xo về phía nào?", "The spring got longer when the ball was hung on it. Which way is the ball pulling the spring?"),
          T("Trọng lượng của quả bóng hướng về đâu?", "Which way does the ball's weight act?")],
        links: [L(3, "3.1", 3), L(3, "3.1", 1)],
        answer: A("↓ (xuống dưới).", "↓ (down).",
          "Bài 3.1, ý 2 và 4: lực hấp dẫn hướng vào tâm Trái Đất (xuống dưới) và lực hấp dẫn lên vật là trọng lượng của nó. Quả bóng nặng kéo lò xo xuống, làm lò xo dãn dài.",
          "Lesson 3.1, ideas 2 and 4: gravity acts towards the centre of the Earth (down), and the force of gravity on an object is its weight. The heavy ball pulls the spring down and stretches it.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Mũi tên nào chỉ hướng của lực do lò xo tác dụng lên quả bóng?", "(a)(ii) Which arrow shows the direction of the force of the spring on the ball?"),
        fields: [mc("", DIRS, 0)],
        think: [T("Quả bóng đứng yên, không rơi. Vậy phải có lực nào giữ nó, hướng ngược với trọng lượng?", "The ball hangs still and does not fall. So what force holds it, opposite to its weight?"),
          T("Nhớ cái bàn đỡ quyển sách trong bài 3.1: bàn đẩy theo hướng nào?", "Remember the desk holding up a book in lesson 3.1: which way does the desk push?")],
        links: [L(3, "3.1", 4), X(3, "3.1")],
        answer: A("↑ (lên trên).", "↑ (up).",
          "Bài 3.1, ý 5: vật nằm yên trên bàn vì bàn đẩy ngược lên bằng một lực bằng trọng lượng. Lò xo cũng vậy: nó kéo quả bóng lên trên. Mở rộng 3.1: hai lực bằng nhau, ngược chiều thì cân bằng – nên bóng đứng yên.",
          "Lesson 3.1, idea 5: an object rests on a desk because the desk pushes back up with a force equal to its weight. The spring does the same: it pulls the ball up. Going further 3.1: two equal, opposite forces are balanced – so the ball stays still.") },
      { id: "b1", marks: 1, stim: [SVG(THREE, "Ba quả bóng kim loại A, B, C treo trên ba lò xo giống hệt nhau.", "Three metal balls A, B and C on three identical springs.")],
        ask: T("(b) Quả bóng nào nặng nhất?", "(b) Which ball is the heaviest?"),
        fields: [mc("", ["A", "B", "C"], 1)],
        think: [T("Ba lò xo giống hệt nhau. Lò xo nào bị kéo dãn nhiều nhất?", "The three springs are identical. Which spring is stretched the most?"),
          T("Vật càng nặng thì kéo lò xo càng mạnh hay càng yếu?", "Does a heavier object pull on a spring harder or more gently?")],
        links: [L(3, "3.1", 10), L(3, "3.1", 3)],
        answer: A("B.", "B.",
          "Bài 3.1, ý 11: lực kế (một lò xo) đo trọng lượng – treo vật nặng hơn thì lò xo dãn nhiều hơn. Lò xo của B dài nhất, nên B có trọng lượng lớn nhất.",
          "Lesson 3.1, idea 11: a force meter (a spring) measures weight – a heavier object stretches the spring more. B's spring is longest, so B has the largest weight.") },
      { id: "b2", marks: 1, ask: T("(b) (tiếp) Giải thích câu trả lời của em.", "(b) (continued) Explain your answer."),
        think: [T("Dùng một từ so sánh về lò xo của quả bóng đó so với hai lò xo kia.", "Use a comparing word about that ball's spring next to the other two."),
          T("Chỉ nói «nó dài» là chưa đủ – dài hơn cái nào?", "Just 'it is long' is not enough – longer than what?")],
        links: [L(3, "3.1", 10)],
        answer: A("Lò xo của B bị kéo dãn nhiều nhất (dài nhất, treo thấp nhất).", "B's spring is stretched the most (it is the longest; the ball hangs lowest).",
          "Bài 3.1, ý 11: lò xo trong lực kế dãn ra nhiều hơn khi trọng lượng lớn hơn. Ba lò xo giống hệt nhau, nên lò xo dãn nhiều nhất mang quả bóng nặng nhất.",
          "Lesson 3.1, idea 11: the spring in a force meter stretches more when the weight is bigger. The springs are identical, so the most stretched one holds the heaviest ball."),
        scheme: [S("lò xo của nó dãn nhiều nhất / dài nhất / bóng treo thấp nhất (phải so sánh)", "its spring stretches the most / is the longest / it hangs lowest (a comparison)",
          ["most", "longest", "longer", "stretch", "lowest", "nhiều nhất", "dài nhất", "dài hơn", "dãn", "thấp nhất"])] },
      { id: "c1", marks: 1, stim: [TXT("John lấy ba lò xo giống hệt nhau khác, đặt đứng, rồi đặt lên mỗi lò xo một khối hộp có khối lượng khác nhau.", "John has three more identical springs standing upright. He puts a cube on each one; each cube has a different mass."),
          SVG(CUBES, "Ba lò xo trước và sau khi đặt các khối R, S, T lên trên.", "The three springs before and after cubes R, S and T are put on them.")],
        ask: T("(c) Khối nào nặng nhất?", "(c) Which cube is the heaviest?"),
        fields: [mc("", ["R", "S", "T"], 2)],
        think: [T("Lần này khối hộp đè lên lò xo, nên lò xo bị nén ngắn lại. Lò xo nào bị nén nhiều nhất?", "This time the cubes press down on the springs, so they get squashed shorter. Which spring is squashed the most?")],
        links: [L(3, "3.1", 4), L(3, "3.1", 5)],
        answer: A("T.", "T.",
          "Bài 3.1, ý 5–6: trọng lượng của vật ép xuống bề mặt đỡ nó; trọng lượng càng lớn thì ép càng mạnh. Lò xo dưới T bị nén ngắn nhất, nên T nặng nhất.",
          "Lesson 3.1, ideas 5–6: an object's weight presses down on what holds it up; the bigger the weight, the harder it presses. The spring under T is squashed shortest, so T is heaviest.") },
      { id: "c2", marks: 1, ask: T("(c) (tiếp) Giải thích câu trả lời của em.", "(c) (continued) Explain your answer."),
        think: [T("So chiều dài lò xo dưới mỗi khối sau khi đặt lên. Dùng từ so sánh.", "Compare the length of each spring after the cube is on it. Use a comparing word."),
          T("Chỉ nói «nó ngắn» là chưa đủ.", "Just 'it is short' is not enough.")],
        links: [L(3, "3.1", 4), L(3, "3.1", 5)],
        answer: A("Lò xo dưới T bị nén nhiều nhất (ngắn nhất).", "The spring under T is squashed the most (it is the shortest).",
          "Bài 3.1, ý 5–6: vật nặng hơn ép xuống mạnh hơn. Ba lò xo giống nhau, nên lò xo bị nén ngắn nhất đang đỡ khối nặng nhất.",
          "Lesson 3.1, ideas 5–6: a heavier object presses down harder. The springs are identical, so the most squashed one carries the heaviest cube."),
        scheme: [S("lò xo bị nén nhiều nhất / ngắn nhất (phải so sánh)", "its spring is pushed down / squashed the most / is shortest (a comparison)",
          ["most", "shortest", "shorter", "squash", "pushed down", "nhiều nhất", "ngắn nhất", "ngắn hơn", "nén", "ép"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "FORQ2", topic: T("Cân đĩa và các quả cân", "A pan balance and some weights"),
      stim: [TXT("Ellie có một cái cân hai đĩa (đĩa X và đĩa Y) và năm quả cân: 5 N, 4 N, 2 N, 1 N, 1 N.", "Ellie has a pan balance (pan X and pan Y) and five weights: 5 N, 4 N, 2 N, 1 N and 1 N."),
        SVG(SET, "Cân hai đĩa X, Y và năm quả cân.", "The balance with pans X and Y, and the five weights.")], items: [
      { id: "a", marks: 1, ask: T("(a) Ellie đặt hai quả cân vào đĩa X và một quả vào đĩa Y thì cân thăng bằng. Đó có thể là những quả nào?", "(a) Ellie puts two weights in pan X and one in pan Y, and the scales balance. Which weights could they be?"),
        think: [T("Cân thăng bằng khi tổng lực ở hai đĩa bằng nhau.", "The scales balance when the total force on each pan is the same."),
          T("Tìm một quả cân bằng đúng tổng của hai quả khác trong bộ (mỗi quả chỉ dùng một lần).", "Find one weight equal to the sum of two others in the set (each weight used once).")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("Đĩa X: 1 N và 1 N, đĩa Y: 2 N. (Cũng đúng: X: 4 N và 1 N, Y: 5 N.)", "Pan X: 1 N and 1 N, pan Y: 2 N. (Also right: X: 4 N and 1 N, Y: 5 N.)",
          "Mở rộng 3.1: hai lực bằng nhau, ngược chiều thì cân bằng. Bài 3.1, ý 4: trọng lượng đo bằng newton (N). Cân thăng bằng khi trọng lượng hai bên bằng nhau: 1 + 1 = 2 hoặc 4 + 1 = 5.",
          "Going further 3.1: two equal, opposite forces are balanced. Lesson 3.1, idea 4: weight is measured in newtons (N). The scales balance when both sides weigh the same: 1 + 1 = 2 or 4 + 1 = 5."),
        scheme: [S("ba quả cân đúng: X 1 N + 1 N, Y 2 N (hoặc X 4 N + 1 N, Y 5 N)", "three correct weights: X 1 N + 1 N, Y 2 N (or X 4 N + 1 N, Y 5 N)", ["1 n and 1 n", "1n and 1n", "1 and 1", "4 and 1", "4 n and 1 n", "1 n và 1 n", "1 và 1", "4 và 1"])] },
      { id: "b", marks: 1, ask: T("(b) Ellie bỏ hết quả cân ra rồi đặt một cái cốc lên đĩa X. Đĩa Y sẽ di chuyển theo hướng nào?", "(b) Ellie takes all the weights off, then puts a cup on pan X. Which way will pan Y move?"),
        fields: [mc("", [T("lên trên", "up"), T("xuống dưới", "down"), T("đứng yên", "it does not move")], 0)],
        think: [T("Đĩa X giờ nặng hơn đĩa Y. Đĩa nặng hơn sẽ đi xuống hay đi lên?", "Pan X is now heavier than pan Y. Does the heavier pan go down or up?"),
          T("Thanh cân quay quanh điểm tựa: một đầu xuống thì đầu kia thế nào?", "The beam turns about the pivot: if one end goes down, what does the other end do?")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("Đĩa Y đi lên.", "Pan Y moves up.",
          "Mở rộng 3.1: khi một lực lớn hơn, các lực không cân bằng và vật chuyển động theo hướng lực lớn hơn. Cốc làm đĩa X nặng hơn nên X đi xuống; thanh cân quay quanh điểm tựa nên Y đi lên. (Chỉ nói «X đi xuống» không được điểm.)",
          "Going further 3.1: when one force is bigger the forces are unbalanced and things move towards the bigger force. The cup makes pan X heavier, so X goes down; the beam turns about the pivot, so Y goes up. (Just 'X goes down' does not score.)") },
      { id: "c", marks: 1, stim: [SVG(SCALES(CUP, stackY([["2N", 14], ["1N", 10]])), "Cái cốc trên đĩa X; đĩa Y có quả 2 N và quả 1 N; cân thăng bằng.", "The cup on pan X; pan Y holds a 2 N and a 1 N weight; the scales balance.")],
        ask: T("(c) Ellie đặt quả cân vào đĩa Y cho cân thăng bằng. Cái cốc nặng bao nhiêu?", "(c) She puts weights in pan Y so the scales balance. How much does the cup weigh?"),
        fields: [num("cốc / cup", 3, 0, "N")],
        think: [T("Khi cân thăng bằng, trọng lượng hai bên thế nào với nhau?", "When the scales balance, how do the weights on the two sides compare?"),
          T("Cộng các quả cân trên đĩa Y.", "Add up the weights on pan Y.")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("3 N (2 N + 1 N).", "3 N (2 N + 1 N).",
          "Mở rộng 3.1: cân thăng bằng nghĩa là hai lực bằng nhau. Bài 3.1, ý 4: trọng lượng đo bằng N. Đĩa Y có 2 N + 1 N = 3 N, nên cốc nặng 3 N.",
          "Going further 3.1: balanced means the two forces are equal. Lesson 3.1, idea 4: weight is in N. Pan Y has 2 N + 1 N = 3 N, so the cup weighs 3 N.") },
      { id: "d1", marks: 1, stim: [SVG(SCALES(CUP_W, stackY([["5N", 18], ["2N", 14], ["1N", 10]])), "Cốc có nước trên đĩa X; đĩa Y có quả 5 N, 2 N và 1 N; cân thăng bằng.", "The cup with water on pan X; pan Y holds 5 N, 2 N and 1 N weights; the scales balance.")],
        ask: T("(d)(i) Ellie đổ nước vào cốc rồi thêm quả cân vào đĩa Y cho cân thăng bằng. Cốc và nước nặng bao nhiêu?", "(d)(i) Ellie puts water in the cup and adds weights to pan Y so the scales balance. How much do the cup and water weigh together?"),
        fields: [num("cốc + nước / cup + water", 8, 0, "N")],
        think: [T("Đọc nhãn của tất cả quả cân đang ở đĩa Y rồi cộng lại.", "Read the labels of all the weights now on pan Y and add them up.")],
        links: [X(3, "3.1")],
        answer: A("8 N (5 N + 2 N + 1 N).", "8 N (5 N + 2 N + 1 N).",
          "Mở rộng 3.1: cân thăng bằng – trọng lượng hai bên bằng nhau. Đĩa Y: 5 + 2 + 1 = 8 N, nên cốc và nước nặng 8 N.",
          "Going further 3.1: balanced – both sides weigh the same. Pan Y: 5 + 2 + 1 = 8 N, so the cup and water weigh 8 N.") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Riêng phần nước nặng bao nhiêu?", "(d)(ii) How much does the water weigh?"),
        fields: [num("nước / water", 5, 0, "N")],
        think: [T("Em đã biết cốc rỗng nặng bao nhiêu (câu c) và cốc có nước nặng bao nhiêu (câu d(i)).", "You know what the empty cup weighs (part c) and what the cup with water weighs (part d(i))."),
          T("Phần chênh lệch giữa hai số đó là của cái gì?", "The difference between those two numbers belongs to what?")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("5 N (8 N − 3 N).", "5 N (8 N − 3 N).",
          "Bài 3.1, ý 4: trọng lượng đo bằng N và cộng được với nhau. Cốc + nước = 8 N, cốc = 3 N, nên nước = 8 − 3 = 5 N.",
          "Lesson 3.1, idea 4: weights are measured in N and can be added. Cup + water = 8 N and cup = 3 N, so water = 8 − 3 = 5 N.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "FORQ3", topic: T("Các lực đẩy, kéo một khối gỗ", "Forces pushing and pulling a wooden block"),
      stim: [TXT("Tasha đặt một khối gỗ nhỏ trên một mặt phẳng nhẵn rồi tác dụng các lực khác nhau lên nó. Hình cho độ lớn và hướng của các lực.", "Tasha puts a small wooden block on a smooth surface and puts different forces on it. The diagram shows the size and direction of the forces."),
        SVG(BLOCKS, "Bốn trường hợp (i)–(iv): các mũi tên lực và độ lớn (N).", "Four cases (i)–(iv): the force arrows and their sizes (N).")], items: [
      { id: "a1", marks: 1, ask: T("(a) Mỗi khối gỗ sẽ chuyển động sang trái, sang phải hay đứng yên? (i)", "(a) Will each block move to the left, to the right or stay still? (i)"),
        fields: [mc("(i)", LRS, 1)],
        think: [T("Chỉ có một lực. Có lực nào ngược lại nó không?", "There is only one force. Is anything pushing the other way?")],
        links: [X(3, "3.1")],
        answer: A("Sang phải.", "Moves to the right.",
          "Mở rộng 3.1: khi các lực không cân bằng, vật bắt đầu chuyển động theo hướng của lực lớn hơn. Chỉ có lực 5 N hướng sang phải, nên khối gỗ chuyển động sang phải.",
          "Going further 3.1: when forces are unbalanced the object starts to move in the direction of the bigger force. Only the 5 N force to the right acts, so the block moves right.") },
      { id: "a2", marks: 1, ask: T("(ii)", "(ii)"), fields: [mc("(ii)", LRS, 2)],
        think: [T("So độ lớn hai lực ngược chiều nhau.", "Compare the sizes of the two opposite forces.")],
        links: [X(3, "3.1")],
        answer: A("Đứng yên.", "Stays still.",
          "Mở rộng 3.1: hai lực bằng nhau và ngược chiều thì cân bằng – vật đang đứng yên vẫn đứng yên. 10 N sang trái và 10 N sang phải là cân bằng.",
          "Going further 3.1: two equal, opposite forces are balanced – a still object stays still. 10 N left and 10 N right are balanced.") },
      { id: "a3", marks: 1, ask: T("(iii)", "(iii)"), fields: [mc("(iii)", LRS, 0)],
        think: [T("Hai lực có bằng nhau không? Nếu không, lực nào lớn hơn và hướng về đâu?", "Are the two forces equal? If not, which is bigger and which way does it point?")],
        links: [X(3, "3.1")],
        answer: A("Sang trái.", "Moves to the left.",
          "Mở rộng 3.1: lực không cân bằng làm vật chuyển động theo hướng lực lớn hơn. 6 N sang trái lớn hơn 4 N sang phải, nên khối gỗ đi sang trái.",
          "Going further 3.1: unbalanced forces move an object towards the bigger force. 6 N to the left beats 4 N to the right, so the block moves left.") },
      { id: "a4", marks: 1, ask: T("(iv)", "(iv)"), fields: [mc("(iv)", LRS, 2)],
        think: [T("Bên trái có hai lực cùng hướng: cộng chúng lại trước khi so với bên phải.", "There are two forces pointing left: add them first, then compare with the right.")],
        links: [X(3, "3.1")],
        answer: A("Đứng yên.", "Stays still.",
          "Mở rộng 3.1: lực bằng nhau và ngược chiều thì cân bằng. Bên trái 6 N + 2 N = 8 N, bên phải 8 N – cân bằng, nên khối gỗ đứng yên.",
          "Going further 3.1: equal and opposite forces are balanced. Left: 6 N + 2 N = 8 N; right: 8 N – balanced, so the block stays still.") },
      { id: "b1", marks: 1, stim: [SVG(KIT, "Bốn dụng cụ P, Q, R, S.", "Four pieces of equipment P, Q, R and S.")],
        ask: T("(b)(i) Tasha nên dùng dụng cụ nào để đo các lực tác dụng lên khối gỗ?", "(b)(i) Which piece of equipment should Tasha use to measure the forces on the block?"),
        fields: [mc("", ["P", "Q", "R", "S"], 2)],
        think: [T("Dụng cụ nào có một lò xo bên trong, một móc ở dưới và vạch chia ghi theo newton?", "Which one has a spring inside, a hook at the bottom and a scale marked in newtons?"),
          T("Ba dụng cụ còn lại đo nhiệt độ, dòng điện và độ dài.", "The other three measure temperature, current and length.")],
        links: [L(3, "3.1", 10), L(3, "3.1", 3)],
        answer: A("R.", "R.",
          "Bài 3.1, ý 11: dùng dụng cụ treo trên giá, có lò xo dãn ra, để đo trọng lượng (một lực) theo newton. R là dụng cụ đó; P là nhiệt kế, Q là ampe kế (chữ A), S là thước.",
          "Lesson 3.1, idea 11: the instrument hung from a stand, with a spring that stretches, measures weight (a force) in newtons. R is that instrument; P is a thermometer, Q an ammeter (letter A), S a ruler.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Gọi tên dụng cụ dùng để đo lực.", "(b)(ii) Give the name of the equipment used to measure force."),
        fields: [txt("tên / name", "newton meter", ["newtonmeter", "newton-meter", "force meter", "forcemeter", "force-meter", "spring balance", "lực kế", "lực kế lò xo", "cân lò xo"])],
        think: [T("Tên dụng cụ có hai phần: phần đầu là tên đơn vị đo lực (hoặc chính chữ «lực»), phần sau là từ chỉ «máy đo».", "The name has two parts: the first is the unit of force (or the word 'force' itself), the second is a word for 'measurer'."),
          T("Trong tiếng Việt, ghép «lực» với chữ dùng trong «nhiệt kế», «ampe kế».", "In Vietnamese, join the word for force with the ending used in the words for thermometer and ammeter.")],
        links: [L(3, "3.1", 10)],
        answer: A("Lực kế (newton meter / force meter; cũng chấp nhận «spring balance»).", "A newton meter (a force meter; 'spring balance' is also accepted).",
          "Bài 3.1, ý 11: dùng lực kế (force meter) để đo trọng lượng của các quả nặng khác nhau. Lực kế đo lực theo đơn vị newton nên còn gọi là newton meter. (Chỉ viết «newton» hay «balance» không được điểm.)",
          "Lesson 3.1, idea 11: use a force meter to measure the weights of different masses. It measures force in newtons, so it is also called a newton meter. (Just 'newtons' or 'balance' does not score.)") }
    ] },
    // ---------------- Q5 ----------------
    { id: "FORQ5", topic: T("Khối lượng và trọng lượng trên các hành tinh", "Mass and weight on different planets"),
      stim: [SVG(PLANET_W, "Khối lượng (kg) và trọng lượng (N) của bốn vật trên bốn hành tinh.", "The mass (kg) and weight (N) of four objects on four planets.")], items: [
      { id: "a", marks: 1, ask: T("(a) Vật có khối lượng lớn nhất ở trên hành tinh nào?", "(a) On which of the four planets is the object with the largest mass?"),
        fields: [mc("", [T("Trái Đất", "Earth"), T("Sao Hỏa", "Mars"), T("Sao Mộc", "Jupiter"), T("Sao Kim", "Venus")], 1)],
        think: [T("Khối lượng ghi bằng đơn vị nào – kg hay N? Chỉ đọc những con số có đơn vị đó.", "Which unit is mass in – kg or N? Read only the numbers with that unit."),
          T("Đừng bị lừa bởi số newton lớn: đó là trọng lượng, không phải khối lượng.", "Do not be fooled by a big number of newtons: that is weight, not mass.")],
        links: [L(3, "3.1", 6), L(3, "3.1", 8)],
        answer: A("Sao Hỏa (Mars) – 6 kg.", "Mars – 6 kg.",
          "Bài 3.1, ý 7: khối lượng là lượng chất trong vật, đo bằng kg; ý 4: trọng lượng đo bằng N. So các số kg: 4, 6, 2, 4 – lớn nhất là 6 kg trên Sao Hỏa (dù trọng lượng ở đó chỉ 24 N).",
          "Lesson 3.1, idea 7: mass is the quantity of matter, measured in kg; idea 4: weight is in N. Compare the kg values: 4, 6, 2, 4 – the largest is 6 kg on Mars (even though it weighs only 24 N there).") },
      { id: "b", marks: 1, ask: T("(b) Dựa vào hình, làm sao biết lực hấp dẫn trên Trái Đất lớn hơn trên Sao Kim?", "(b) How can you tell from the drawings that gravity is greater on Earth than on Venus?"),
        think: [T("Tìm hai vật trên Trái Đất và Sao Kim: khối lượng của chúng có giống nhau không?", "Look at the objects on Earth and on Venus: do they have the same mass?"),
          T("Cùng khối lượng mà trọng lượng khác nhau thì điều gì khác nhau?", "Same mass but different weight – so what must be different?")],
        links: [L(3, "3.1", 8), L(3, "3.1", 7)],
        answer: A("Hai vật cùng khối lượng 4 kg, nhưng trên Trái Đất nặng 40 N còn trên Sao Kim chỉ 36 N – trọng lượng lớn hơn trên Trái Đất.", "Both objects have the same mass, 4 kg, but on Earth it weighs 40 N and on Venus only 36 N – the weight is greater on Earth.",
          "Bài 3.1, ý 9: cường độ hấp dẫn khác nhau trong Hệ Mặt Trời – trọng lượng thay đổi, khối lượng không; ý 8: W = m × cường độ hấp dẫn. Cùng 4 kg mà trên Trái Đất nhiều newton hơn, nên lực hấp dẫn ở đó lớn hơn.",
          "Lesson 3.1, idea 9: gravity strength differs around the Solar System – weight changes, mass does not; idea 8: W = m × gravity strength. The same 4 kg has more newtons on Earth, so gravity is stronger there."),
        scheme: [S("cùng khối lượng 4 kg nhưng trọng lượng trên Trái Đất lớn hơn (40 N so với 36 N)", "the same 4 kg weighs more on Earth (40 N against 36 N)", ["40", "36", "weighs more", "greater force", "more newtons", "same mass", "nặng hơn", "cùng khối lượng", "lớn hơn"])] },
      { id: "c1", marks: 1, ask: T("(c) Lực hấp dẫn trên Mặt Trăng nhỏ hơn trên Trái Đất. «Trọng lượng của nhà du hành trên Mặt Trăng … trọng lượng của nhà du hành trên Trái Đất.»", "(c) Gravity is less on the Moon than on Earth. 'The weight of an astronaut on the Moon is … the weight of the astronaut on Earth.'"),
        fields: [mc("", [T("nhỏ hơn", "less than"), T("bằng", "the same as"), T("lớn hơn", "more than")], 0)],
        think: [T("Trọng lượng là lực hấp dẫn tác dụng lên vật. Lực hấp dẫn ở Mặt Trăng mạnh hơn hay yếu hơn?", "Weight is the force of gravity on an object. Is gravity on the Moon stronger or weaker?")],
        links: [L(3, "3.1", 3), L(3, "3.1", 8)],
        answer: A("nhỏ hơn (less than).", "less than.",
          "Bài 3.1, ý 4: trọng lượng là lực hấp dẫn tác dụng lên vật; ý 9: khi cường độ hấp dẫn thay đổi thì trọng lượng thay đổi. Mặt Trăng hút yếu hơn, nên trọng lượng nhỏ hơn.",
          "Lesson 3.1, idea 4: weight is the force of gravity on an object; idea 9: when gravity changes, weight changes. The Moon pulls less, so the weight is less.") },
      { id: "c2", marks: 1, ask: T("«Khối lượng của nhà du hành trên Mặt Trăng … khối lượng của nhà du hành trên Trái Đất.»", "'The mass of an astronaut on the Moon is … the mass of the astronaut on Earth.'"),
        fields: [mc("", [T("nhỏ hơn", "less than"), T("bằng", "the same as"), T("lớn hơn", "more than")], 1)],
        think: [T("Khối lượng là lượng chất trong cơ thể. Bay lên Mặt Trăng, cơ thể nhà du hành có mất bớt chất nào không?", "Mass is the amount of matter in the body. Flying to the Moon, does the astronaut's body lose any matter?")],
        links: [L(3, "3.1", 6), L(3, "3.1", 8)],
        answer: A("bằng (the same as).", "the same as.",
          "Bài 3.1, ý 7: khối lượng là lượng chất trong vật; ý 9: cường độ hấp dẫn thay đổi thì trọng lượng thay đổi nhưng khối lượng không đổi.",
          "Lesson 3.1, idea 7: mass is the quantity of matter in an object; idea 9: when gravity changes, weight changes but mass does not.") },
      { id: "d1", marks: 1, stim: [{ type: "table", caption: T("Thông tin về năm hành tinh", "Information about five planets"),
          head: [T("hành tinh", "planet"), T("khoảng cách tới Mặt Trời (triệu km)", "distance from the Sun (million km)"), T("thời gian quay một vòng quanh Mặt Trời (năm Trái Đất)", "time to orbit the Sun (Earth-years)")],
          rows: [["Venus", 110, "0.6"], ["Earth", 150, "1.0"], ["Mars", 230, "……"], ["Jupiter", 780, "12.0"], ["Saturn", 1400, "30.0"]], rowHead: true }],
        ask: T("(d)(i) Thời gian một hành tinh quay hết một vòng quanh Mặt Trời thay đổi thế nào theo khoảng cách của nó tới Mặt Trời?", "(d)(i) How does the time for a planet to orbit the Sun change with its distance from the Sun?"),
        think: [T("Đọc bảng từ trên xuống: khi cột khoảng cách tăng thì cột thời gian thế nào?", "Read the table from top to bottom: as the distance goes up, what does the time do?"),
          T("Viết thành câu có hai vế: «càng … thì càng …».", "Write a two-part sentence: 'the further …, the … '.")],
        links: [X(3, "3.3"), L(3, "3.3", 3)],
        answer: A("Hành tinh càng xa Mặt Trời thì thời gian quay một vòng càng dài.", "The greater the distance from the Sun, the longer the time for one orbit.",
          "Mở rộng 3.3: hành tinh xa vừa đi chậm vừa phải đi đường dài, nên một năm của nó dài (Sao Hải Vương khoảng 165 năm). Bảng cho thấy đúng như vậy: 110 → 0,6 năm; 1400 → 30 năm.",
          "Going further 3.3: a far planet moves slowly and has a long way to go, so its year is long (Neptune about 165 years). The table shows this: 110 → 0.6 years; 1400 → 30 years."),
        scheme: [S("càng xa Mặt Trời thì thời gian quay một vòng càng dài", "the greater the distance, the longer the time for one orbit", ["further", "greater the distance", "longer", "increases", "càng xa", "càng lâu", "càng dài", "tăng"])] },
      { id: "d2", marks: 1, ask: T("(d)(ii) Dùng bảng, ước lượng thời gian Sao Hỏa quay một vòng quanh Mặt Trời (năm Trái Đất).", "(d)(ii) Use the table to estimate the time for Mars to orbit the Sun, in Earth-years."),
        fields: [num("Mars", 3.8, 2.2, "Earth-years")],
        think: [T("Sao Hỏa nằm giữa hai hành tinh nào trong bảng? Thời gian của nó phải nằm giữa hai số nào?", "Mars lies between which two planets in the table? Its time must lie between which two numbers?"),
          T("Khoảng cách của Sao Hỏa gần Trái Đất hơn hay gần Sao Mộc hơn? Vậy thời gian của nó gần số nào hơn?", "Is Mars's distance closer to the Earth's or to Jupiter's? So is its time closer to which number?")],
        links: [X(3, "3.3"), L(3, "3.3", 3)],
        answer: A("Khoảng 2 năm Trái Đất (thật ra ≈ 1,9). Đáp án chấp nhận mọi số từ 1,6 đến 6 (khoảng giữa hai giới hạn: 3.8 ± 2.2).", "About 2 Earth-years (really ≈ 1.9). Any value from 1.6 to 6 is accepted (the range is 3.8 ± 2.2).",
          "Mở rộng 3.3: càng xa Mặt Trời thì một vòng càng lâu. Sao Hỏa (230 triệu km) ở giữa Trái Đất (150; 1 năm) và Sao Mộc (780; 12 năm) nhưng gần Trái Đất hơn nhiều, nên thời gian chỉ lớn hơn 1 năm một chút – khoảng 2 năm.",
          "Going further 3.3: the further from the Sun, the longer one orbit takes. Mars (230 million km) is between the Earth (150; 1 year) and Jupiter (780; 12 years) but much nearer the Earth, so its time is only a little more than 1 year – about 2 years.") },
      { id: "e", marks: 1, stim: [SVG(COMET, "Đường đi của một sao chổi quanh Mặt Trời; P, Q, R là ba vị trí trên đường đi, sao chổi đang ở T (đề yêu cầu tự đánh dấu X).", "The path of a comet around the Sun; P, Q and R are three places on the path and the comet is now at T (the paper asks you to mark an X).")],
        ask: T("(e) Ở vị trí nào trên đường đi sao chổi chuyển động nhanh nhất?", "(e) At which place on its path is the comet travelling fastest?"),
        fields: [mc("", ["P", "Q", "R", "T"], 0)],
        think: [T("Lực hút của Mặt Trời mạnh nhất ở chỗ nào trên đường đi?", "Where on the path is the Sun's pull strongest?"),
          T("Nhớ quy luật của sao chổi trong bài 3.3: «càng gần, …»?", "Remember the comet rule in lesson 3.3: 'closer means …'?")],
        links: [X(3, "3.3"), L(3, "3.3", 1)],
        answer: A("P – điểm trên đường đi gần Mặt Trời nhất.", "P – the point of the path nearest the Sun.",
          "Mở rộng 3.3: sao chổi có quỹ đạo rất dẹt, khi lao lại gần Mặt Trời nó chạy rất nhanh, ở xa thì rất chậm – «càng gần, càng nhanh». P là chỗ sát Mặt Trời nhất.",
          "Going further 3.3: comets have very stretched orbits; near the Sun they move very fast, far away very slowly – 'closer means faster'. P is the place closest to the Sun.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "FORQ6", topic: T("Bốn lực tác dụng lên máy bay đang bay", "Four forces on a plane in flight"),
      stim: [SVG(PLANE, "Máy bay bay sang trái; bốn lực A (hướng lên), B (sang phải), C (hướng xuống), D (sang trái).", "The plane flies to the left; four forces A (up), B (to the right), C (down) and D (to the left).")], items: [
      { id: "a", marks: 1, ask: T("(a) Mũi tên nào biểu diễn lực cản không khí?", "(a) Which arrow represents air resistance?"),
        fields: [mc("", ABCD, 1)],
        think: [T("Máy bay đang bay về phía nào? Lực cản không khí luôn hướng thế nào so với chiều chuyển động?", "Which way is the plane flying? Which way does air resistance always act compared with the motion?")],
        links: [L(3, "3.3", 5), X(3, "3.1")],
        answer: A("B.", "B.",
          "Bài 3.3, ý 6: vật chuyển động trên Trái Đất bị lực cản không khí làm chậm lại – lực này ngược chiều chuyển động. Máy bay bay sang trái nên lực cản hướng sang phải: B.",
          "Lesson 3.3, idea 6: moving objects on Earth are slowed down by air resistance – it acts against the motion. The plane flies left, so air resistance points right: B.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Khi máy bay bay ở độ cao không đổi, hai lực nào phải cân bằng nhau?", "(b)(i) When the plane flies at a constant height, which two forces must be balanced?"),
        fields: [mc("", PAIRS, 1)],
        think: [T("Độ cao không đổi nghĩa là máy bay không lên, không xuống. Những lực nào hướng lên và hướng xuống?", "A constant height means it is not going up or down. Which forces point up and down?")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("A và C (lực nâng và trọng lượng).", "A and C (lift and weight).",
          "Mở rộng 3.1: hai lực bằng nhau, ngược chiều thì cân bằng; máy bay bay đều ở cùng độ cao thì lực nâng bằng trọng lượng. A là lực nâng (lên), C là trọng lượng (xuống – bài 3.1, ý 4).",
          "Going further 3.1: two equal, opposite forces are balanced; a plane at one height has lift equal to its weight. A is lift (up), C is weight (down – lesson 3.1, idea 4).") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Khi máy bay bay với tốc độ không đổi theo hướng đã vẽ, hai lực nào phải cân bằng nhau?", "(b)(ii) When the plane flies at a constant speed in the direction shown, which two forces must be balanced?"),
        fields: [mc("", PAIRS, 3)],
        think: [T("Tốc độ không đổi theo phương ngang: những lực nào hướng về phía trước và phía sau?", "Steady speed along the flight direction: which forces point forwards and backwards?")],
        links: [X(3, "3.1"), L(3, "3.3", 5)],
        answer: A("B và D (lực cản không khí và lực đẩy của động cơ).", "B and D (air resistance and the engines' thrust).",
          "Mở rộng 3.1: vật đang chuyển động vẫn đi đều khi các lực cân bằng; máy bay bay đều thì lực đẩy của động cơ bằng lực cản không khí. D là lực đẩy (về trước), B là lực cản (ra sau).",
          "Going further 3.1: a moving object keeps the same speed when the forces are balanced; a plane flying steadily has engine thrust equal to air resistance. D is thrust (forwards), B is air resistance (backwards).") },
      { id: "c1", marks: 1, ask: T("(c)(i) Ngay trước khi cất cánh, máy bay đang chạy nhanh dần trên mặt đất. Câu nào đúng?", "(c)(i) Just before take-off the plane is speeding up along the ground. Which statement is true?"),
        fields: [mc("", [T("Lực B bằng không.", "Force B is zero."), T("Lực B lớn hơn lực D.", "Force B is greater than force D."), T("Lực D bằng lực B.", "Force D is equal to force B."), T("Lực D lớn hơn lực B.", "Force D is greater than force B.")], 3)],
        think: [T("Nhanh dần nghĩa là các lực theo phương ngang cân bằng hay không cân bằng?", "Speeding up means the forces along the ground are balanced or unbalanced?"),
          T("Máy bay nhanh dần theo hướng nào? Lực theo hướng đó phải thế nào so với lực ngược lại?", "Which way is it speeding up? How must the force that way compare with the opposite one?")],
        links: [X(3, "3.1")],
        answer: A("Lực D lớn hơn lực B.", "Force D is greater than force B.",
          "Mở rộng 3.1: nếu một lực lớn hơn thì các lực không cân bằng và vật nhanh dần theo hướng lực lớn hơn. Máy bay nhanh dần về phía trước (hướng D), nên lực đẩy D lớn hơn lực cản B.",
          "Going further 3.1: if one force is bigger the forces are unbalanced and the object speeds up towards the bigger force. The plane speeds up forwards (direction D), so thrust D is bigger than air resistance B.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Đúng lúc máy bay rời khỏi mặt đất, câu nào đúng?", "(c)(ii) Which statement is true just as the plane leaves the ground?"),
        fields: [mc("", [T("Lực C bằng không.", "Force C is zero."), T("Lực C lớn hơn lực A.", "Force C is greater than force A."), T("Lực A bằng lực C.", "Force A is equal to force C."), T("Lực A lớn hơn lực C.", "Force A is greater than force C.")], 3)],
        think: [T("Lúc rời mặt đất, máy bay bắt đầu đi lên. Lực hướng lên phải thế nào so với lực hướng xuống?", "As it leaves the ground the plane starts to go up. How must the upward force compare with the downward one?"),
          T("Trọng lượng của máy bay có bao giờ bằng không không?", "Is the plane's weight ever zero?")],
        links: [X(3, "3.1"), L(3, "3.1", 3)],
        answer: A("Lực A lớn hơn lực C.", "Force A is greater than force C.",
          "Mở rộng 3.1: vật bắt đầu chuyển động theo hướng của lực lớn hơn. Máy bay bắt đầu bay lên, nên lực nâng A lớn hơn trọng lượng C. Bài 3.1, ý 1 và 4: trọng lượng là lực hấp dẫn, không bao giờ bằng không ở gần Trái Đất.",
          "Going further 3.1: an object starts to move towards the bigger force. The plane starts to rise, so lift A is bigger than weight C. Lesson 3.1, ideas 1 and 4: weight is the force of gravity and is never zero near the Earth.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "FORQ7", topic: T("Bạn Nicola trượt patin được kéo bằng dây", "Nicola on roller blades, pulled with a rope"),
      stim: [TXT("Nicola đang thử đôi giày patin mới. Robert kéo bạn ấy bằng một sợi dây. Các mũi tên A, B, C, D chỉ hướng của bốn lực tác dụng lên Nicola.", "Nicola is trying out her new roller blades. Robert is pulling her with a rope. Arrows A, B, C and D show the directions of four forces on Nicola."),
        SVG(SKATE, "Nicola và Robert; bốn mũi tên A (hướng lên), B (sang phải), C (hướng xuống), D (sang trái).", "Nicola and Robert; four arrows A (up), B (to the right), C (down) and D (to the left).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Mũi tên nào chỉ hướng của lực hấp dẫn tác dụng lên Nicola?", "(a)(i) Which arrow shows the direction of the force of gravity on Nicola?"),
        fields: [mc("", ABCD, 2)],
        think: [T("Lực hấp dẫn của Trái Đất luôn hướng về đâu?", "Where does the Earth's gravity always pull towards?")],
        links: [L(3, "3.1", 1), L(3, "3.1", 0)],
        answer: A("C.", "C.",
          "Bài 3.1, ý 2: lực hấp dẫn do một vật gây ra hướng vào tâm của vật đó – lực hấp dẫn của Trái Đất kéo Nicola xuống dưới: mũi tên C.",
          "Lesson 3.1, idea 2: the force of gravity caused by an object acts towards its centre – the Earth's gravity pulls Nicola down: arrow C.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Mũi tên nào chỉ hướng của lực do sợi dây tác dụng lên Nicola?", "(a)(ii) Which arrow shows the direction of the force of the rope on Nicola?"),
        fields: [mc("", ABCD, 1)],
        think: [T("Một sợi dây chỉ có thể kéo, không đẩy được. Dây kéo Nicola về phía ai?", "A rope can only pull, never push. It pulls Nicola towards whom?")],
        links: [L(3, "3.1", 1), X(3, "3.1")],
        answer: A("B.", "B.",
          "Bài 3.1, ý 2: một lực có hướng (lực hấp dẫn hướng vào tâm Trái Đất); Mở rộng 3.1: lực kéo vật theo hướng của lực. Sợi dây căng kéo Nicola dọc theo sợi dây, về phía Robert: mũi tên B.",
          "Lesson 3.1, idea 2: a force has a direction (gravity acts towards the Earth's centre); Going further 3.1: a force pulls an object in its own direction. The tight rope pulls Nicola along the rope, towards Robert: arrow B.") },
      { id: "b", marks: 1, ask: T("(b) Robert kéo Nicola với tốc độ đều 2 mét mỗi giây. Trong 10 giây Nicola đi được bao xa?", "(b) Robert pulls Nicola at a steady 2 metres per second. How far will Nicola travel in 10 seconds?"),
        fields: [num("quãng đường / distance", 20, 0, "m")],
        think: [T("«2 mét mỗi giây» nghĩa là cứ mỗi giây đi thêm bao nhiêu mét?", "'2 metres per second' means how many metres more every second?"),
          T("Tốc độ = quãng đường ÷ thời gian, nên quãng đường = tốc độ × thời gian.", "Speed = distance ÷ time, so distance = speed × time.")],
        links: [X(3, "3.3")],
        answer: A("20 m (2 m/s × 10 s).", "20 m (2 m/s × 10 s).",
          "Mở rộng 3.3: tốc độ trung bình = quãng đường ÷ thời gian (m/s). Đổi lại: quãng đường = tốc độ × thời gian = 2 × 10 = 20 m.",
          "Going further 3.3: average speed = distance ÷ time (m/s). Rearranged: distance = speed × time = 2 × 10 = 20 m.") },
      { id: "c", marks: 1, ask: T("(c) Nicola buông dây và chậm dần. Lực hấp dẫn vẫn tác dụng lên bạn ấy. Nêu tên một lực khác vẫn tác dụng lên Nicola sau khi buông dây.", "(c) Nicola lets go of the rope and slows down. Gravity still acts on her. Name one other force still acting on Nicola after she lets go."),
        fields: [txt("lực / force", "friction", ["air resistance", "drag", "reaction", "reaction force", "normal force", "contact force", "upthrust", "ma sát", "lực ma sát", "lực cản không khí", "lực cản", "lực đỡ", "lực tiếp xúc"])],
        think: [T("Bạn ấy chậm dần, nên phải có lực ngược chiều chuyển động. Bánh xe lăn trên mặt đường và cơ thể lao qua bầu không khí – mỗi chỗ đó có lực gì?", "She slows down, so some force must act against her motion. The wheels roll on the ground and her body rushes through the air – what force is there at each?"),
          T("Hoặc nghĩ theo hướng mũi tên A: mặt đất làm gì để bạn ấy không lún xuống (bài 3.1, ý 5)?", "Or think about arrow A: what does the ground do so she does not sink in (lesson 3.1, idea 5)?")],
        links: [L(3, "3.3", 5), L(3, "3.1", 4), X(3, "3.1")],
        answer: A("Lực ma sát (friction) – cũng đúng: lực cản không khí (air resistance), hoặc lực đỡ của mặt đất (contact/reaction force). Không nhận «gravity».",
          "Friction – also right: air resistance, or the ground's contact (reaction) force. 'Gravity' does not score.",
          "Bài 3.3, ý 6: vật chuyển động trên Trái Đất bị lực cản không khí làm chậm lại; ma sát ở bánh xe cũng chống lại chuyển động – vì thế Nicola chậm dần khi hết lực kéo (Mở rộng 3.1: lực không cân bằng). Bài 3.1, ý 5: mặt đất đẩy ngược lên bằng một lực tiếp xúc.",
          "Lesson 3.3, idea 6: moving objects on Earth are slowed by air resistance; friction at the wheels also acts against the motion – that is why Nicola slows down once the pull stops (Going further 3.1: unbalanced forces). Lesson 3.1, idea 5: the ground pushes back up with a contact force.") }
    ] }
  ] });
})();

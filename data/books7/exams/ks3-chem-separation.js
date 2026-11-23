// 📝 KS3 Chemistry topic questions (Access Tuition): Separation techniques. Format: EXAM_GUIDE.md.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-chem"; });
  if (!ex) { ex = { id: "ks3-chem", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Hoá học — câu hỏi theo chủ đề", "KS3 Chemistry — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const ABCD = ["A", "B", "C", "D"];
  const STATE = [T("rắn (a solid)", "a solid"), T("lỏng (a liquid)", "a liquid"), T("khí (a gas)", "a gas")];
  const METHODS = ["chromatography", "distillation", "filtration", "crystallisation"];

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const lab = function (x1, y1, x2, y2, s, anchor) { return ln(x1, y1, x2, y2, " stroke-width='1'") + tx(x2 + (anchor === "end" ? -4 : 4), y2 + 4, s, anchor || "start", 12); };
  const SHADE = " fill='currentColor' fill-opacity='0.2'";
  const DARK = " fill='currentColor' fill-opacity='0.55'";
  const arrowUp = function (x, y1, y2) { return ln(x, y1, x, y2) + "<path d='M" + (x - 4) + "," + (y2 + 7) + " L" + x + "," + y2 + " L" + (x + 4) + "," + (y2 + 7) + "' fill='currentColor'/>"; };

  // a label on the left: the text sits just above the end of its leader line
  const labL = function (x1, y1, x2, y2, s) { return ln(x1, y1, x2, y2, " stroke-width='1'") + tx(x2 - 2, y2 - 4, s, "start", 12); };
  // filter funnel with a paper cone (cx = centre, y = rim); optional dark residue in the cone
  const funnel = function (cx, y, residue) {
    let s = "<path d='M" + (cx - 42) + "," + y + " L" + (cx - 5) + "," + (y + 42) + " V" + (y + 82) + " M" + (cx + 42) + "," + y + " L" + (cx + 5) + "," + (y + 42) + " V" + (y + 82) + "'/>";
    s += "<path d='M" + (cx - 36) + "," + (y - 8) + " L" + cx + "," + (y + 36) + " L" + (cx + 36) + "," + (y - 8) + "' stroke-width='1.2' stroke-dasharray='5 2'/>";
    if (residue) s += "<path d='M" + (cx - 20) + "," + (y + 12) + " L" + cx + "," + (y + 35) + " L" + (cx + 20) + "," + (y + 12) + " Z'" + DARK + "/>";
    return s;
  };
  // conical flask (cx = centre, y = top of neck), with a shaded liquid at the bottom
  const flask = function (cx, y, liquid) {
    let s = "<path d='M" + (cx - 10) + "," + y + " V" + (y + 34) + " L" + (cx - 52) + "," + (y + 104) + " H" + (cx + 52) + " L" + (cx + 10) + "," + (y + 34) + " V" + y + "'/>";
    if (liquid) s += "<path d='M" + (cx - 44) + "," + (y + 90) + " L" + (cx - 52) + "," + (y + 104) + " H" + (cx + 52) + " L" + (cx + 44) + "," + (y + 90) + " Z'" + SHADE + " stroke='none'/>";
    return s;
  };
  const drop = function (x, y) { return "<path d='M" + x + "," + y + " q-3,6 0,8 q3,-2 0,-8 Z' fill='currentColor' stroke-width='0.8'/>"; };
  // distillation rig in local coordinates (about 230 × 190): round flask (centre 50,120), thermometer in the neck,
  // delivery tube sloping down to a test tube, condenser jacket round the middle of the tube.
  // Water stubs: out at (104,48) on the upper end, in at (172,126) on the lower end.
  const distil = function (x, y, more) {
    let s = "<g transform='translate(" + x + " " + y + ")'>";
    s += "<circle cx='50' cy='120' r='36'/><path d='M16,132 A36,36 0 0 0 84,132 Z'" + SHADE + " stroke='none'/>";
    s += "<path d='M42,87 V40 M58,87 V40'/><rect x='39' y='36' width='22' height='10' rx='2' stroke-width='1.2'/>";
    s += "<rect x='46' y='4' width='8' height='72' rx='3' stroke-width='1.2'/><circle cx='50' cy='78' r='4' fill='currentColor' stroke='none'/>";
    s += "<path d='M58,52 L210,111 V150 M58,60 L202,116 V150' stroke-width='1.2'/>";
    s += "<path d='M98.9,61.2 L187.4,95.6 L180.2,114.2 L91.7,79.8 Z'/>" + ln(104, 63, 104, 48) + ln(172, 111, 172, 126);
    s += "<path d='M198,128 V176 Q206,186 214,176 V128'/>" + drop(206, 160);
    s += ln(10, 168, 90, 168) + ln(22, 168, 14, 196) + ln(78, 168, 86, 196);
    s += arrowUp(50, 194, 172);
    return s + (more || "") + "</g>";
  };

  // Q1(b)(i): four circles of wire mesh, the holes getting smaller from A to D
  const MESH = (function () {
    let s = SVG0(340, 100);
    [[4, 50], [6, 130], [12, 210], [18, 290]].forEach(function (m, i) {
      const cx = m[1], r = 32, step = 2 * r / m[0];
      s += "<clipPath id='mc" + i + "'><circle cx='" + cx + "' cy='42' r='" + r + "'/></clipPath><g clip-path='url(#mc" + i + ")' stroke-width='" + (i > 1 ? 0.8 : 1.2) + "'>";
      for (let k = 1; k < m[0]; k++) s += ln(cx - r + k * step, 10, cx - r + k * step, 74) + ln(cx - r, 10 + k * step, cx + r, 10 + k * step);
      s += "</g><circle cx='" + cx + "' cy='42' r='" + r + "'/>" + tx(cx, 94, ABCD[i], "middle", 14, true);
    });
    return s + "</svg>";
  })();
  // Q1(b)(ii): school filtration apparatus with parts P (the paper cone), Q (the funnel), R (the flask)
  const FILTER_PQR = SVG0(300, 210) + "<g transform='translate(0 10)'>" + funnel(120, 20) + flask(120, 92) + drop(120, 112) +
    lab(150, 19, 176, 0, "P") + lab(150, 34, 196, 40, "Q") + lab(160, 170, 200, 170, "R") + "</g></svg>";
  // Q1(c): coffee drink heated in a flask; the vapour passes through a tube packed in ice and drips into a test tube
  const ICE_RIG = (function () {
    let s = SVG0(360, 240) + "<g transform='translate(0 10)'>" + flask(90, 60, true);
    s += "<path d='M84,60 V40 H272 V180 M96,60 V48 H264 V180' stroke-width='1.2'/>";
    s += "<rect x='130' y='26' width='110' height='36' rx='12'/>";
    for (let i = 0; i < 6; i++) s += "<rect x='" + (136 + i * 17) + "' y='30' width='13' height='11' rx='3' stroke-width='0.9'/><rect x='" + (136 + i * 17) + "' y='48' width='13' height='11' rx='3' stroke-width='0.9'/>";
    s += "<path d='M256,140 V210 Q268,222 280,210 V140' />" + "<path d='M257,196 V210 Q268,221 279,210 V196 Z'" + SHADE + " stroke='none'/>" + drop(268, 186);
    s += ln(40, 165, 142, 165) + ln(54, 165, 44, 222) + ln(128, 165, 138, 222);
    s += arrowUp(90, 214, 176) + tx(104, 214, "heat", "start", 12);
    s += labL(80, 80, 30, 66, "flask") + labL(66, 156, 10, 132, "coffee drink");
    s += lab(186, 26, 200, 6, "ice cubes") + lab(240, 44, 300, 22, "sleeve") + lab(272, 100, 300, 96, "glass tube");
    s += lab(280, 160, 300, 160, "test tube") + lab(279, 204, 300, 204, "water");
    return s + "</g></svg>";
  })();
  // Q2: steam passes through lavender flowers; the vapours run down a copper tube into a separator
  const LAVENDER = (function () {
    let s = SVG0(372, 260);
    s += "<path d='M74,210 V80 L104,52 H164 L194,80 V210 Z'/>" + ln(74, 80, 194, 80, " stroke-width='1'");
    s += "<path d='M75,160 H193 V209 H75 Z'" + SHADE + " stroke='none'/>" + ln(74, 160, 194, 160, " stroke-dasharray='3 3'");
    [[90, 170], [114, 186], [138, 176], [164, 194], [182, 170], [104, 200]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='3' stroke-width='1'/>"; });
    s += ln(74, 132, 194, 132, " stroke-width='2' stroke-dasharray='2 2'");
    for (let x = 82; x < 190; x += 10) s += "<path d='M" + x + ",130 l3,-14 l3,10 l3,-16 l3,14' stroke-width='1'/>";
    s += "<rect x='62' y='94' width='12' height='8' stroke-width='1'/>";
    s += "<path d='M150,52 V40 L276,112 M164,52 V48 L272,120' stroke-width='1.2'/>" + ln(250, 96, 248, 106, " stroke-width='2.5'");
    s += drop(276, 128) + "<path d='M236,146 V240 H306 V146'/>" + "<path d='M237,168 H305 V186 H237 Z'" + DARK + " stroke='none'/>" + "<path d='M237,186 H305 V239 H237 Z'" + SHADE + " stroke='none'/>";
    s += arrowUp(134, 252, 216) + tx(148, 252, "heat", "start", 12);
    s += labL(116, 52, 60, 34, "sealed lid");
    s += tx(4, 92, "pressure-", "start", 11) + tx(4, 104, "release", "start", 11) + tx(4, 116, "valve", "start", 11) + ln(52, 100, 62, 98, " stroke-width='1'");
    s += ln(88, 118, 60, 140, " stroke-width='1'") + tx(4, 152, "lavender", "start", 11) + tx(4, 164, "flowers", "start", 11);
    s += ln(80, 132, 60, 184, " stroke-width='1'") + tx(4, 196, "wire mesh", "start", 11);
    s += ln(78, 200, 60, 222, " stroke-width='1'") + tx(4, 234, "boiling", "start", 11) + tx(4, 246, "water", "start", 11);
    s += lab(200, 72, 214, 56, "copper tube") + lab(250, 100, 268, 92, "tap");
    s += lab(305, 176, 312, 160, "lavender") + tx(316, 176, "oil", "start", 12) + lab(305, 214, 312, 214, "water");
    s += tx(271, 256, "separator", "middle", 12, true);
    return s + "</svg>";
  })();
  // Q2(c): four particle pictures, each a change from the left box to the right box
  const PARTS = (function () {
    const box = function (x, y) { return "<rect x='" + x + "' y='" + y + "' width='62' height='50' stroke-width='1.2'/>"; };
    const solid = function (x, y) { let s = ""; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += "<circle cx='" + (x + 18 + c * 12) + "' cy='" + (y + 13 + r * 12) + "' r='5.5'" + SHADE + "/>"; return s; };
    const liquid = function (x, y) { return [[10, 40], [22, 42], [34, 40], [46, 41], [16, 30], [29, 31], [41, 30], [53, 38], [23, 20]].map(function (p) { return "<circle cx='" + (x + p[0]) + "' cy='" + (y + p[1]) + "' r='5.5'" + SHADE + "/>"; }).join(""); };
    const gas = function (x, y) { return [[10, 10], [40, 14], [24, 26], [52, 30], [12, 40], [38, 42]].map(function (p) { return "<circle cx='" + (x + p[0]) + "' cy='" + (y + p[1]) + "' r='5.5'" + SHADE + "/>"; }).join(""); };
    const pair = function (x, y, a, b, letter) {
      const ar = "<path d='M" + (x + 68) + "," + (y + 25) + " H" + (x + 86) + " M" + (x + 81) + "," + (y + 21) + " L" + (x + 86) + "," + (y + 25) + " L" + (x + 81) + "," + (y + 29) + "'/>";
      return tx(x + 77, y - 6, letter, "middle", 14, true) + box(x, y) + a(x, y) + ar + box(x + 92, y) + b(x + 92, y);
    };
    return SVG0(340, 150) + pair(6, 18, solid, gas, "A") + pair(178, 18, liquid, gas, "B") + pair(6, 94, solid, liquid, "C") + pair(178, 94, gas, solid, "D") + "</svg>";
  })();
  // Q3(a): sand is filtered out of the salt water (A on the solid in the paper, B on the paper's edge)
  const FILTER_AB3 = SVG0(300, 210) + "<g transform='translate(0 10)'>" + funnel(120, 20, true) + flask(120, 92, true) + drop(120, 112) +
    labL(112, 38, 64, 6, "A") + lab(150, 19, 186, 0, "B") + labL(80, 160, 34, 146, "flask") + lab(168, 192, 196, 192, "salt water") + "</g></svg>";
  // Q4: apparatus A — ink in a round flask, thermometer, condenser with water in at X and out at Y
  const DISTIL_A = SVG0(360, 230) + distil(40, 20,
    labL(54, 14, 2, -4, "thermometer") + tx(104, 44, "Y", "middle", 13, true) + tx(110, 26, "water out", "start", 12) +
    labL(22, 134, 2, 146, "ink") + tx(92, 192, "heat", "start", 12) +
    tx(178, 140, "X", "start", 13, true) + ln(172, 128, 172, 172, " stroke-width='1' stroke-dasharray='2 2'") + tx(196, 186, "cold water in", "end", 12) +
    lab(160, 92, 200, 66, "condenser") + lab(210, 120, 228, 116, "glass tube")) + "</svg>";
  // Q5(b): black particles filtered from a blue solution; A on the solid in the paper, B on the liquid in the flask
  const FILTER_AB5 = SVG0(300, 210) + "<g transform='translate(0 10)'>" + funnel(120, 20, true) + flask(120, 92, true) + drop(120, 112) +
    labL(112, 38, 64, 6, "A") + lab(160, 190, 196, 190, "B") + labL(80, 160, 34, 146, "flask") + "</g></svg>";
  // Q6: three apparatus A (distillation), B (paper in a beaker of solvent, with spots), C (funnel and flask)
  const THREE = (function () {
    let s = SVG0(360, 200);
    s += "<g transform='translate(0 10) scale(0.62)'>" + distil(4, 6) + "</g>" + tx(6, 16, "A", "start", 14, true);
    s += "<rect x='160' y='40' width='80' height='110' rx='4'/>" + "<path d='M161,128 H239 V149 H161 Z'" + SHADE + " stroke='none'/>" + ln(154, 40, 246, 40, " stroke-width='3'");
    s += "<rect x='190' y='42' width='22' height='98' stroke-width='1'/>" + "<circle cx='196' cy='118' r='2.5' fill='currentColor' stroke='none'/><circle cx='206' cy='96' r='2.5' fill='currentColor' stroke='none'/><circle cx='199' cy='80' r='2.5' fill='currentColor' stroke='none'/>";
    s += tx(160, 16, "B", "start", 14, true);
    s += "<g transform='translate(250 30) scale(0.75)'>" + funnel(60, 10, true) + flask(60, 82) + drop(60, 100) + "</g>" + tx(262, 16, "C", "start", 14, true);
    return s + "</svg>";
  })();
  // Q9: method 1 (funnel into a beaker) and method 2 (flask, thermometer, condenser)
  const TWO = (function () {
    let s = SVG0(360, 240);
    s += "<g transform='translate(0 20)'>" + funnel(60, 40, true) + "<path d='M22,110 V190 H98 V110'/>" + "<path d='M23,174 H97 V189 H23 Z'" + DARK + " stroke='none'/>" + drop(60, 140);
    s += labL(52, 54, 22, 20, "mixture") + lab(96, 46, 104, 28, "funnel") + "</g>" + tx(60, 234, "method 1", "middle", 12, true);
    s += "<g transform='translate(122 20) scale(0.92)'>" + distil(10, 4) + "</g>";
    s += tx(140, 12, "thermometer", "start", 11) + tx(226, 56, "water out", "start", 11) + ln(289, 141, 276, 196, " stroke-width='1'") + tx(240, 208, "cold water in", "start", 11) + tx(240, 234, "method 2", "middle", 12, true);
    return s + "</svg>";
  })();
  // Q9(c): chromatogram of six inks (purple left empty); X marks the lowest spot of the brown ink
  const CHROM = (function () {
    const cols = [["blue", [[0.5, 1]]], ["brown", [[0.88, 3], [0.5, 1], [0.15, 1]]], ["green", [[0.5, 1], [0.15, 1]]], ["red", [[0.88, 3]]], ["yellow", [[0.15, 1]]], ["purple", []]];
    let s = SVG0(340, 210) + "<rect x='10' y='8' width='320' height='160' stroke-width='1.2'/>" + ln(10, 168, 330, 168);
    cols.forEach(function (c, i) {
      const x = 36 + i * 53;
      c[1].forEach(function (sp) {
        const y = 160 - sp[0] * 140;
        s += sp[1] > 1 ? "<path d='M" + x + "," + (y - 12) + " q6,0 4,12 l-4,22 l-4,-22 q-2,-12 4,-12 Z'" + DARK + " stroke='none'/>" : "<ellipse cx='" + x + "' cy='" + y + "' rx='4' ry='6'" + DARK + " stroke='none'/>";
      });
      s += tx(x, 186, c[0], "middle", 12) + tx(x, 202, "ink", "middle", 12);
    });
    s += ln(64, 139, 82, 139, " stroke-width='1'") + tx(60, 143, "X", "end", 13, true);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "separation", order: 6, title: T("Tách hỗn hợp", "Separation techniques"),
    paper: T("Đủ 10 câu của đề; ảnh chụp ở câu 10 được kể lại bằng lời.", "All 10 questions are kept; the photo in question 10 is retold in words."), questions: [
    // ---------------- Q1 ----------------
    { id: "SEPQ1", topic: T("Pha cà phê bằng bình ép", "Making coffee in a plunger pot"),
      stim: [TXT("Russell cho cà phê xay vào bình pha, rót nước nóng vào, rồi ấn pít-tông có tấm lưới kim loại ở đầu xuống. Cà phê xay bị ép xuống đáy, phần nước cà phê ở trên được tách khỏi bã.",
        "Russell puts ground-up coffee beans in a coffee maker and adds hot water. He pushes down the plunger, which has wire mesh at its end. This separates the coffee drink from the ground-up beans.")], items: [
      { id: "a", marks: 1, ask: T("(a) Làm sao Russell thấy được một phần cà phê đã hoà tan vào nước?", "(a) How could Russell see that some coffee had dissolved in the water?"),
        think: [T("Nước lúc đầu không màu. Khi một chất có màu hoà tan vào, nước thay đổi thế nào?", "The water starts colourless. When a coloured substance dissolves in it, how does the water change?")],
        links: [X(5, "5.4"), L(5, "5.4", 0)],
        answer: A("Nước đổi màu: thành màu nâu (sẫm hơn).", "The colour of the water changed: it turned brown (darker).",
          "Mở rộng 5.4: chất tan (soluble) hoà vào nước tạo thành dung dịch. Cà phê có màu nâu: không thấy mẩu cà phê nào trong nước, nhưng nước chuyển nâu cho biết phần tan của cà phê đã ở trong nước.",
          "Going further 5.4: a soluble substance dissolves in water to make a solution. Coffee is brown: you cannot see coffee bits in the water, but the water turning brown shows the soluble part of the coffee is in it."),
        scheme: [P("nước đổi màu / thành nâu, sẫm hơn", "the water changed colour / went brown or darker", ["colour", "brown", "darker", "dark", "màu", "nâu", "sẫm"])] },
      { id: "b1", marks: 1, stim: [SVG(MESH, "Bốn tấm lưới A–D ở đầu pít-tông, lỗ nhỏ dần.", "Four wire meshes A–D for the end of the plunger, the holes getting smaller.")],
        ask: T("(b)(i) Lưới nào tốt nhất để tách nước cà phê khỏi toàn bộ bã cà phê?", "(b)(i) Which mesh would be best to separate the coffee drink from all the ground-up beans?"),
        fields: [mc("", ABCD, 3)],
        think: [T("Lỗ của lưới phải thế nào so với hạt cà phê xay nhỏ nhất thì giữ lại được tất cả?", "How big must the holes be, compared with the smallest coffee bits, to hold back all of them?")],
        links: [X(5, "5.4"), L(5, "5.4", 6)],
        answer: A("D — lưới có lỗ nhỏ nhất.", "D — the mesh with the smallest holes.",
          "Mở rộng 5.4: chất rắn to hơn lỗ giấy lọc thì bị giữ lại. Lưới có lỗ nhỏ nhất giữ được cả những mẩu cà phê nhỏ nhất, trong khi nước cà phê (dung dịch) vẫn chảy qua.",
          "Going further 5.4: solid bits bigger than the holes in the filter are trapped. The mesh with the smallest holes holds back even the smallest coffee bits, while the coffee drink (a solution) still passes through.") },
      { id: "b2", marks: 1, stim: [SVG(FILTER_PQR, "Dụng cụ lọc ở phòng thí nghiệm, ba phần ghi P, Q, R.", "Laboratory filtration apparatus with three parts labelled P, Q and R.")],
        ask: T("(b)(ii) Phần nào của dụng cụ lọc làm việc giống tấm lưới?", "(b)(ii) Which part of this apparatus works in the same way as the wire mesh?"),
        fields: [mc("", ["P", "Q", "R"], 0)],
        think: [T("Tấm lưới có các lỗ nhỏ: chất lỏng qua được, chất rắn bị giữ. Trong dụng cụ lọc, phần nào có lỗ nhỏ như vậy — phễu, bình, hay lớp giấy bên trong phễu?", "The mesh has small holes: liquid goes through, solid is held back. In the apparatus, which part has holes like that — the funnel, the flask, or the paper inside the funnel?")],
        links: [L(5, "5.4", 6), X(5, "5.4")],
        answer: A("P — giấy lọc.", "P — the filter paper.",
          "Bài 5.4, ý 7: lọc hỗn hợp qua giấy lọc; Mở rộng 5.4: chất rắn không tan bị giấy giữ lại, chất lỏng chảy qua. P chỉ vào lớp giấy trong phễu; phễu (Q) chỉ đỡ giấy, bình (R) hứng dịch lọc.",
          "Lesson 5.4, idea 7: filter the mixture through filter paper; Going further 5.4: insoluble solid is trapped by the paper and the liquid runs through. P points to the paper in the funnel; the funnel (Q) only holds it and the flask (R) collects the filtrate.") },
      { id: "c1", marks: 1, stim: [TXT("Russell muốn tách nước ra khỏi nước cà phê. Cậu lắp dụng cụ như hình.", "Russell wants to separate the water from the coffee drink. He sets up the apparatus shown."),
        SVG(ICE_RIG, "Nước cà phê được đun; ống thuỷ tinh đi qua một ống bọc chứa đá, rồi xuống ống nghiệm.", "The coffee drink is heated; the glass tube passes through a sleeve of ice cubes and down to a test tube.")],
        ask: T("(c)(i) Vì sao Russell đặt đá lạnh quanh ống thuỷ tinh?", "(c)(i) Why did Russell put ice cubes around the glass tube?"),
        think: [T("Thứ gì đi trong ống thuỷ tinh khi cà phê được đun? Muốn nó thành chất lỏng nhỏ xuống ống nghiệm, cần làm gì với nó?", "What travels along the glass tube when the coffee is heated? To turn it into a liquid that drips into the test tube, what must happen to it?")],
        links: [L(5, "5.4", 3), L(2, "2.3", 4)],
        answer: A("Để làm lạnh hơi nước trong ống, cho nó ngưng tụ lại thành nước lỏng.", "To cool the water vapour in the tube so that it condenses back into liquid water.",
          "Bài 5.4, ý 4: trong ống sinh hàn, nước lạnh làm hơi nước ngưng tụ thành nước lỏng; bài 2.3, ý 5: hạt khí chạm bề mặt lạnh thì mất năng lượng và ngưng tụ. Đá lạnh làm đúng việc của ống sinh hàn.",
          "Lesson 5.4, idea 4: in a condenser, cold water makes the water vapour condense into liquid water; lesson 2.3, idea 5: gas particles touching a cold surface lose energy and condense. The ice does the condenser's job."),
        scheme: [P("làm lạnh hơi nước / làm hơi nước ngưng tụ thành nước", "to cool the water vapour / to condense it back into water", ["cool", "condens", "cold", "vapour", "steam", "làm lạnh", "ngưng tụ", "hơi nước"])] },
      { id: "c2", marks: 4,
        ask: T("(c)(ii) Chọn từ trong hộp để điền: «Russell đun nước. Nước trong cà phê chuyển từ … thành … . Sự chuyển thể này gọi là … . Hơi nước chuyển thành chất lỏng; sự chuyển thể này gọi là … .» Hộp từ: an acid, a gas, a liquid, a solid, condensation, crystallisation, evaporation, filtration.",
          "(c)(ii) Use words from the box to fill the gaps: 'Russell heats the water. Water in the drink changes from … into … . This change of state is called … . Water vapour changes into liquid. This change of state is called … .' Box: an acid, a gas, a liquid, a solid, condensation, crystallisation, evaporation, filtration."),
        fields: [mc("từ / from", STATE, 1), mc("thành / into", STATE, 2), mc("gọi là / called", ["condensation", "crystallisation", "evaporation", "filtration"], 2), mc("gọi là / called", ["condensation", "crystallisation", "evaporation", "filtration"], 0)],
        think: [T("Nước trong cà phê đang ở thể nào? Khi đun, nó đi lên ống ở thể nào?", "What state is the water in the coffee? When heated, in what state does it go up the tube?"),
          T("Bài 2.2, ý 2 và ý 4 đặt tên cho hai sự chuyển thể mà nước gặp trong bộ dụng cụ này: một khi được đun, một khi gặp lạnh.", "Lesson 2.2, ideas 2 and 4 name the two changes the water goes through in this apparatus: one when it is heated, one when it meets the cold.")],
        links: [L(2, "2.2", 1), L(2, "2.2", 3), L(2, "2.3", 3)],
        answer: A("Từ a liquid thành a gas; gọi là evaporation (bay hơi). Hơi nước thành lỏng gọi là condensation (ngưng tụ).",
          "From a liquid into a gas; this is called evaporation. Water vapour into liquid is called condensation.",
          "Bài 2.2, ý 2: nước lỏng biến thành hơi nước (khí) là sự bay hơi; ý 4: hơi nước chạm vật lạnh thì ngưng tụ. Bài 2.3, ý 4: hạt đủ năng lượng thoát khỏi chất lỏng thành khí.",
          "Lesson 2.2, idea 2: liquid water turning into water vapour (a gas) is evaporation; idea 4: water vapour touching something cold condenses. Lesson 2.3, idea 4: particles with enough energy escape from the liquid as a gas.") }
    ] },
    // ---------------- Q2 ----------------
    { id: "SEPQ2", topic: T("Lấy tinh dầu oải hương bằng hơi nước", "Getting lavender oil with steam"),
      stim: [TXT("Tinh dầu oải hương là một loại nước hoa lấy từ hoa oải hương. Hơi nước nóng 100 °C được cho đi qua hoa trong bình như hình. Hơi nước và hơi tinh dầu đi xuống một ống đồng tới bình tách (separator).",
        "Lavender oil is a perfume obtained from lavender flowers. Steam at 100 °C is passed through the flowers in the apparatus shown. Water vapour and lavender oil vapour pass down a copper tube towards a separator."),
        SVG(LAVENDER, "Bình chứa hoa có nắp kín và van xả áp; ống đồng dẫn xuống bình tách (hình không theo tỉ lệ).", "The flower container with a sealed lid and a pressure-release valve; a copper tube leads to the separator (not to scale).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Hoa được đun trong bình có nắp đậy kín. Vì sao nắp phải kín?", "(a)(i) The flowers are heated in a container with a sealed lid. Why must the lid be sealed?"),
        think: [T("Thứ quý nhất trong bình đang ở thể khí. Nắp hở thì nó đi đâu?", "The valuable stuff in the container is a gas. With an open lid, where would it go?"),
          T("Đường duy nhất cho chất khí đi ra nên là đường nào?", "Which should be the only way out for the gas?")],
        links: [X(5, "5.4"), L(2, "2.1", 3)],
        answer: A("Để hơi nước và hơi tinh dầu không thoát ra ngoài, mà đi hết xuống ống đồng (và giữ nhiệt trong bình).", "To stop the water vapour and lavender oil vapour escaping, so it all goes down the copper tube (and to keep the heat in).",
          "Bài 2.1, ý 4: chất khí chảy được và lấp đầy mọi chỗ — nên nắp hở thì hơi chảy ra ngoài. Mở rộng 5.4: hơi tinh dầu phải đi tới chỗ ngưng tụ mới thu được tinh dầu; nắp kín buộc hơi đi vào ống đồng.",
          "Lesson 2.1, idea 4: a gas flows and fills any space — so with an open lid the vapour flows out. Going further 5.4: the oil vapour must reach the place where it condenses to be collected; a sealed lid sends the vapour into the copper tube."),
        scheme: [P("để hơi (nước, tinh dầu) không thoát ra / giữ nhiệt", "to stop the vapour (steam, oil) escaping / to keep the heat in", ["escap", "vapour", "steam", "gas", "heat loss", "keep the heat", "thoát", "hơi", "giữ nhiệt"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nếu bình không có van xả áp thì điều gì có thể xảy ra?", "(a)(ii) What would happen if the container did not have a pressure-release valve?"),
        think: [T("Nước sôi liên tục tạo ra rất nhiều hơi trong một bình kín. Hơi đó đẩy lên thành bình và nắp thế nào?", "Boiling water keeps making lots of vapour inside a closed container. How does that vapour push on the walls and the lid?")],
        links: [X(5, "5.4"), X(2, "2.1")],
        answer: A("Hơi dồn lại quá nhiều, bình có thể nổ / vỡ, hoặc nắp bị bật ra.", "The vapour would build up and the container could explode / break, or the lid could blow off.",
          "Mở rộng 5.4: bình có van xả để hơi không dồn lại làm vỡ bình. Mở rộng 2.1: hạt khí va vào thành bình tạo ra áp suất; dồn thêm khí vào thì áp suất tăng, áp suất quá lớn có thể làm bình nứt vỡ hoặc nổ — vì vậy nồi áp suất có van an toàn. (Chỉ nói «áp suất quá cao» là chưa đủ: phải nói hậu quả.)",
          "Going further 5.4: the container has a valve so the vapour cannot build up and burst it. Going further 2.1: gas particles hitting the walls make the gas pressure; packing in more gas raises the pressure, and too much pressure can crack or burst the container — that is why a pressure cooker has a safety valve. (Saying only 'the pressure would be too high' is not enough: say what happens.)"),
        scheme: [P("bình có thể nổ / vỡ / nắp bật ra", "it could explode / break / the lid could come off", ["explode", "burst", "break", "blow", "lid", "nổ", "vỡ", "bật"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Hơi tinh dầu và hơi nước nguội đi khi đi xuống ống đồng; một hỗn hợp tinh dầu và nước đọng lại ở bình tách. Cả hai đổi thể từ … sang …?", "(b)(i) The vapours cool as they pass down the copper tube and a mixture of oil and water collects in the separator. What is the change of state of both, from … to …?"),
        fields: [mc("từ / from", STATE, 2), mc("sang / to", STATE, 1)],
        think: [T("Chúng ở thể nào khi còn là «hơi»? Và ở bình tách, chúng ở thể nào?", "What state are they in while they are 'vapour'? And what state are they in the separator?")],
        links: [L(2, "2.2", 3), L(2, "2.3", 4)],
        answer: A("Từ khí (gas) sang lỏng (liquid): sự ngưng tụ.", "From gas to liquid (they condense).",
          "Bài 2.2, ý 4 và bài 2.3, ý 5: hơi (khí) nguội đi thì ngưng tụ thành chất lỏng. Ống đồng dài làm hơi nguội dần nên tới bình tách thì đã là chất lỏng.",
          "Lesson 2.2, idea 4 and lesson 2.3, idea 5: a vapour (gas) that cools condenses into a liquid. The long copper tube cools the vapour, so it reaches the separator as a liquid.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nhìn bình tách. Điều gì cho thấy nước có khối lượng riêng lớn hơn tinh dầu oải hương?", "(b)(ii) Look at the separator. How does this show that water is denser than lavender oil?"),
        think: [T("Hai chất lỏng không hoà vào nhau xếp thành hai lớp. Lớp nào ở dưới?", "Two liquids that do not mix form two layers. Which layer is at the bottom?"),
          T("Chất lỏng nặng hơn (cùng thể tích) thì chìm hay nổi?", "Does the heavier liquid (for the same volume) sink or float?")],
        links: [X(5, "5.4"), X(2, "2.1")],
        answer: A("Nước nằm ở lớp dưới (chìm), tinh dầu nổi lên trên.", "The water is the bottom layer (it sinks); the lavender oil floats on top.",
          "Mở rộng 5.4: hai chất lỏng không hoà vào nhau tách thành hai lớp; chất lỏng có khối lượng riêng lớn hơn chìm xuống dưới. Trong bình tách, nước ở dưới, tinh dầu ở trên.",
          "Going further 5.4: two liquids that do not mix form two layers; the denser liquid sinks to the bottom. In the separator the water is underneath and the oil is on top."),
        scheme: [P("nước ở dưới / chìm; tinh dầu nổi ở trên", "the water is at the bottom / sinks; the oil floats on top", ["bottom", "sink", "below", "float", "on top", "dưới", "chìm", "nổi", "trên"])] },
      { id: "c", marks: 1,
        stim: [TXT("Rosie rót một ít tinh dầu oải hương vào đĩa của đèn xông và đun bằng một ngọn nến. Tinh dầu chuyển thể.", "Rosie pours some lavender oil into an oil burner and heats it with a candle. The oil changes state."),
          SVG(PARTS, "Bốn hình hạt A–D: mỗi hình là một sự chuyển từ ô trái sang ô phải.", "Four particle pictures A–D: each shows a change from the left box to the right box.")],
        ask: T("(c) Hình nào biểu diễn sự chuyển thể của tinh dầu?", "(c) Which diagram represents this change of state?"),
        fields: [mc("", ABCD, 1)],
        think: [T("Tinh dầu trong đĩa đang ở thể nào? Đun nóng thì nó biến thành gì (mùi thơm lan khắp phòng)?", "What state is the oil in the dish? When heated, what does it turn into (the smell spreads through the room)?"),
          T("Nhận ra từng ô: hạt xếp đều khít nhau, hạt chạm nhau lộn xộn, hạt ở rất xa nhau.", "Recognise each box: particles in neat close rows, particles touching but jumbled, particles far apart.")],
        links: [L(2, "2.1", 6), L(2, "2.1", 7), L(2, "2.3", 3)],
        answer: A("B (lỏng → khí: tinh dầu bay hơi).", "B (liquid → gas: the oil evaporates).",
          "Bài 2.1, ý 7–8: chất rắn hạt xếp trật tự, khít nhau; chất lỏng hạt chạm nhau nhưng lộn xộn; chất khí hạt ở rất xa nhau. Bài 2.3, ý 4: đun chất lỏng thì hạt thoát ra thành khí. Tinh dầu lỏng bay hơi → hình có ô trái «lỏng», ô phải «khí» là B.",
          "Lesson 2.1, ideas 7–8: in a solid the particles are in neat close rows; in a liquid they touch but are jumbled; in a gas they are far apart. Lesson 2.3, idea 4: heating a liquid lets particles escape as a gas. Liquid oil evaporating → the picture with 'liquid' on the left and 'gas' on the right is B.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "SEPQ3", topic: T("Tách nước biển lấy ở bãi tắm", "Separating sea water from the beach"),
      stim: [TXT("Chris lấy nước biển gần bãi tắm. Trong nước biển có muối đã tan và có lẫn cát.", "Chris collects some sea water near a beach. It has salt dissolved in it and sand mixed in it."),
        SVG(FILTER_AB3, "Chris tách phần rắn khỏi nước muối; hai phần ghi A và B.", "Chris separates the solid from the salt water; two parts are labelled A and B.")], items: [
      { id: "a1", marks: 1,
        ask: T("(a)(i) Cách tách này gọi là gì? Chọn một ô.", "(a)(i) What is this method of separation called? Tick one box."),
        fields: [mc("", ["chromatography", "distillation", "filtration", "magnetism"], 2)],
        think: [T("Dụng cụ gồm một cái phễu có lót hình nón gấp, đặt trên bình. Bài 5.4, bước 1–3 gọi cách này là gì?", "The apparatus is a funnel lined with a folded cone, over a flask. What do steps 1–3 in lesson 5.4 call this?")],
        links: [L(5, "5.4", 6)],
        answer: A("Filtration (lọc).", "Filtration.",
          "Bài 5.4, ý 7: bước 1–3 là lọc hỗn hợp qua giấy lọc đặt trong phễu — đúng như hình.",
          "Lesson 5.4, idea 7: steps 1–3 filter the mixture through paper in a funnel — exactly as in the drawing.") },
      { id: "a2", marks: 1, stimShows: true, ask: T("(a)(ii) Chất A là gì?", "(a)(ii) What is substance A?"),
        fields: [txt("A", "sand", ["the sand", "cát", "residue"])],
        think: [T("A là chất rắn bị giữ lại ở trên. Trong nước biển, chất nào không hoà tan?", "A is the solid held back on top. Which substance in the sea water does not dissolve?")],
        links: [X(5, "5.4"), L(5, "5.4", 5)],
        answer: A("A là cát (sand) — phần cặn.", "A is the sand (the residue).",
          "Mở rộng 5.4: hạt cát không tan và to hơn lỗ giấy lọc nên bị giữ lại; muối tan nên đi qua cùng nước. Chất rắn còn trên giấy lọc gọi là cặn.",
          "Going further 5.4: sand grains do not dissolve and are bigger than the holes in the filter paper, so they are trapped; salt dissolves and passes through with the water. The solid left on the paper is the residue.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Phần ghi B là gì?", "(a)(iii) What is the part labelled B?"),
        fields: [txt("B", "filter paper", ["paper", "filter", "giấy lọc", "the filter paper"])],
        think: [T("B chỉ vào lớp mỏng gấp hình nón nằm bên trong phễu, không phải chính cái phễu.", "B points to the thin folded cone inside the funnel, not to the funnel itself.")],
        links: [L(5, "5.4", 6)],
        answer: A("B là giấy lọc (filter paper).", "B is the filter paper.",
          "Bài 5.4, ý 7: hỗn hợp được lọc qua giấy lọc gấp đặt trong phễu. B chỉ vào lớp giấy đó; trả lời «phễu» thì sai.",
          "Lesson 5.4, idea 7: the mixture is filtered through folded filter paper sitting in the funnel. B points to that paper; 'funnel' is wrong.") },
      { id: "b1", marks: 1,
        stim: [TXT("Chris rót một ít nước muối từ bình ra một cái đĩa, đặt đĩa lên cân và để trong phòng ấm một tuần. Số đo của cân: lúc đầu 150,0 g; sau một tuần 50,0 g.",
          "Chris pours some of the salt water from the flask into a dish, puts the dish on a balance and leaves it in a warm room for a week. Balance readings: 150.0 g at the start, 50.0 g after one week.")],
        ask: T("(b)(i) Tính khối lượng đã giảm.", "(b)(i) Work out the decrease in mass."),
        fields: [num("khối lượng giảm / decrease", 100, 0, "g")],
        think: [T("Giảm = số đo lúc đầu − số đo lúc sau.", "Decrease = first reading − second reading.")],
        links: [X(5, "5.4"), L(5, "5.4", 7)],
        answer: A("150,0 − 50,0 = 100 g.", "150.0 − 50.0 = 100 g.",
          "Bài 5.4, ý 8: để chất lỏng bay hơi thì thu được muối. Phần mất đi là nước đã bay hơi: 150,0 g − 50,0 g = 100 g.",
          "Lesson 5.4, idea 8: let the liquid evaporate to get the salt. What was lost is the water that evaporated: 150.0 g − 50.0 g = 100 g.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Sau một tuần, trong đĩa có chất rắn màu trắng nhưng không còn chất lỏng. Nước trong đĩa đã đi đâu?", "(b)(ii) After a week there is a white solid but no liquid in the dish. What happened to the water?"),
        think: [T("Phòng ấm, không đun sôi — nhưng nước vẫn từ từ biến thành khí. Sự chuyển thể đó tên là gì (bài 2.2)?", "The room is warm, not boiling — yet water slowly turns into a gas. What is that change called (lesson 2.2)?")],
        links: [L(2, "2.2", 1), X(2, "2.2")],
        answer: A("Nước đã bay hơi (thành hơi nước bay vào không khí).", "It evaporated (went into the air as water vapour).",
          "Bài 2.2, ý 2: nước dần biến thành hơi nước vô hình — sự bay hơi; Mở rộng 2.2: bay hơi xảy ra ở mọi nhiệt độ. (Viết «nước biến mất» thì không được điểm.)",
          "Lesson 2.2, idea 2: water slowly turns into invisible water vapour — evaporation; Going further 2.2: evaporation happens at any temperature. ('It disappeared' does not score.)"),
        scheme: [P("nước đã bay hơi / thành hơi bay vào không khí", "the water evaporated / went into the air as vapour", ["evaporat", "vapour", "into the air", "bay hơi", "hơi nước"])] },
      { id: "b3", marks: 1, stimShows: true, ask: T("(b)(iii) Chất rắn màu trắng còn lại trong đĩa là gì?", "(b)(iii) What was the white solid left in the dish?"),
        fields: [txt("", "salt", ["salts", "sodium chloride", "muối", "muối ăn", "crystals", "minerals"])],
        think: [T("Nước đã bay hơi hết. Chất nào đã hoà tan trong nước và không bay hơi theo?", "The water has all gone. Which substance was dissolved in it and did not evaporate with it?")],
        links: [L(5, "5.4", 1), X(5, "5.4")],
        answer: A("Muối (salt, sodium chloride).", "Salt (sodium chloride).",
          "Bài 5.4, ý 2: để nước bay hơi thì chất tan ở lại. Mở rộng 5.4: làm muối từ nước biển bằng cách làm bay hơi.",
          "Lesson 5.4, idea 2: let the water evaporate and the dissolved solid stays behind. Going further 5.4: salt is made from sea water by evaporation.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "SEPQ4", topic: T("Chưng cất mực tan trong nước", "Distilling a water-soluble ink"),
      stim: [TXT("Rema dùng dụng cụ A để chưng cất 100 cm³ mực tan trong nước.", "Rema uses apparatus A to distil 100 cm³ of water-soluble ink."),
        SVG(DISTIL_A, "Dụng cụ A: bình cầu chứa mực, nhiệt kế, ống sinh hàn (nước lạnh vào ở X, ra ở Y), ống nghiệm hứng (không theo tỉ lệ).", "Apparatus A: a round flask of ink, a thermometer, a condenser (cold water in at X, out at Y) and a collecting tube (not to scale).")], items: [
      { id: "a", marks: 1, ask: T("(a) Những quá trình nào xảy ra khi chưng cất? Chọn một ô.", "(a) Which processes occur during distillation? Tick one box."),
        fields: [mc("", [T("ngưng tụ rồi bay hơi", "condensation then evaporation"), T("bay hơi rồi ngưng tụ", "evaporation then condensation"), T("nóng chảy rồi sôi", "melting then boiling"), T("nóng chảy rồi bay hơi", "melting then evaporation")], 1)],
        think: [T("Đi theo nước từ bình cầu tới ống nghiệm: đầu tiên nó thành gì, sau đó trong ống sinh hàn nó thành gì?", "Follow the water from the flask to the test tube: what does it become first, and what does it become in the condenser?")],
        links: [X(5, "5.4"), L(5, "5.4", 3)],
        answer: A("Bay hơi rồi ngưng tụ (evaporation then condensation).", "Evaporation then condensation.",
          "Mở rộng 5.4: chưng cất gồm hai bước — bay hơi trong bình cầu, rồi ngưng tụ trong ống sinh hàn (bài 5.4, ý 4). Không có chất rắn nào nóng chảy.",
          "Going further 5.4: distillation has two steps — evaporation in the flask, then condensation in the condenser (lesson 5.4, idea 4). No solid melts.") },
      { id: "b", marks: 1, ask: T("(b) Gọi tên chất lỏng không màu đọng lại trong ống nghiệm.", "(b) Name the colourless liquid that collects in the test tube."),
        think: [T("Mực gồm phẩm màu hoà trong một chất lỏng. Phẩm màu có bay hơi lên ống không? Vậy chất gì đi sang ống nghiệm?", "Ink is a dye dissolved in a liquid. Does the dye go up the tube? So what reaches the test tube?")],
        links: [L(5, "5.4", 2), L(5, "5.4", 4), X(5, "5.4")],
        answer: A("Nước (nước tinh khiết, còn gọi là sản phẩm chưng cất).", "Water (pure water, the distillate).",
          "Bài 5.4, ý 3–5: hỗn hợp phẩm màu và nước tách được bằng ống sinh hàn vì chúng có nhiệt độ sôi khác nhau; nước bay hơi rồi ngưng tụ, phẩm màu ở lại. Mở rộng 5.4: nước cất được làm bằng chưng cất.",
          "Lesson 5.4, ideas 3–5: a mixture of dye and water is separated with a condenser because they have different boiling points; the water evaporates and condenses, the dye stays behind. Going further 5.4: distilled water is made by distillation."),
        scheme: [P("nước (nước tinh khiết / nước cất)", "water (pure water / distilled water / distillate)", ["water", "distillate", "nước"])] },
      { id: "c", marks: 1, ask: T("(c) Khi mực đã sôi được hai phút, nhiệt kế chỉ bao nhiêu °C?", "(c) What would the thermometer read when the ink has been boiling for two minutes?"),
        fields: [num("nhiệt độ / temperature", 100, 1, "°C")],
        think: [T("Nhiệt kế đo nhiệt độ của hơi đi qua cổ bình. Hơi đó là hơi của chất gì?", "The thermometer measures the vapour passing the neck of the flask. Vapour of which substance?"),
          T("Chất đó sôi ở nhiệt độ nào (bài 2.2, ý 3)? Khi đang sôi, nhiệt độ có tăng tiếp không?", "At what temperature does that substance boil (lesson 2.2, idea 3)? While it boils, does the temperature keep rising?")],
        links: [L(2, "2.2", 2), X(2, "2.2"), X(5, "5.4")],
        answer: A("100 °C (khoảng 99–101 °C).", "100 °C (about 99–101 °C).",
          "Bài 2.2, ý 3: nước sôi ở 100 °C; Mở rộng 2.2: khi đang sôi nhiệt độ giữ ở khoảng 100 °C. Mở rộng 5.4: nhiệt kế ở cổ bình đo nhiệt độ của hơi nước.",
          "Lesson 2.2, idea 3: water boils at 100 °C; Going further 2.2: while it boils the temperature stays at about 100 °C. Going further 5.4: the thermometer at the neck reads the temperature of the water vapour.") },
      { id: "d1", marks: 1, ask: T("(d)(i) Nước lạnh 15 °C đi vào ống sinh hàn ở X. Dự đoán nhiệt độ của nước khi ra ở Y, và giải thích.", "(d)(i) Water at 15 °C enters the condenser at X. Predict its temperature when it leaves at Y, and explain the change."),
        think: [T("Bên trong ống sinh hàn có hơi nước rất nóng. Nhiệt truyền từ đâu sang đâu?", "Inside the condenser there is very hot water vapour. Which way does heat flow?"),
          T("Nước làm lạnh có thể nóng hơn chính hơi nước không? Vậy nhiệt độ ở Y nằm giữa hai số nào?", "Can the cooling water get hotter than the vapour itself? So between which two numbers is the temperature at Y?")],
        links: [X(5, "5.4"), L(2, "2.3", 4)],
        answer: A("Khoảng 30–40 °C (bất kì số nào trên 15 °C và dưới 100 °C), vì nước làm lạnh nhận nhiệt từ hơi nước nóng.", "About 30–40 °C (any value above 15 °C and below 100 °C), because the cooling water is heated by the hot water vapour.",
          "Mở rộng 5.4: nước lạnh vào ở đầu dưới, ra ở đầu trên ấm hơn vì nhận nhiệt từ hơi nước. Bài 2.3, ý 5: khi hơi nước ngưng tụ, năng lượng nhiệt truyền sang bề mặt lạnh. Nước không thể nóng hơn hơi nước, nên ở Y nhiệt độ trên 15 °C và dưới nhiệt độ sôi.",
          "Going further 5.4: cold water goes in at the lower end and leaves at the upper end warmer, because it takes heat from the vapour. Lesson 2.3, idea 5: when vapour condenses, heat energy passes to the cold surface. The water cannot get hotter than the vapour, so at Y it is above 15 °C and below the boiling point."),
        scheme: [P("một nhiệt độ trên 15 °C và dưới nhiệt độ sôi, kèm lí do: nước nhận nhiệt từ hơi nước nóng", "a temperature above 15 °C and below boiling, with the reason: the water is heated by the hot vapour", ["heated", "heat", "warm", "transfer", "vapour", "steam", "nhận nhiệt", "nóng", "ấm", "hơi nước"])] },
      { id: "d2", marks: 2, ask: T("(d)(ii) Nêu hai cách hơi nước thay đổi khi đi xuống ống thuỷ tinh trong ống sinh hàn.", "(d)(ii) Give two ways in which the water vapour changes as it passes down the glass tube in the condenser."),
        think: [T("Một thay đổi về nhiệt độ; một thay đổi về thể.", "One change is in temperature; one is in state.")],
        links: [L(2, "2.3", 4), L(5, "5.4", 3)],
        answer: A("1. Nó nguội đi (nhiệt độ giảm). 2. Nó ngưng tụ thành chất lỏng (nước).", "1. It cools down (its temperature falls). 2. It condenses into a liquid (water).",
          "Bài 2.3, ý 5: hạt khí chạm bề mặt lạnh thì mất năng lượng, chậm lại — khí ngưng tụ thành lỏng. Bài 5.4, ý 4: trong ống sinh hàn hơi nước ngưng tụ thành nước lỏng.",
          "Lesson 2.3, idea 5: gas particles touching a cold surface lose energy and slow down — the gas condenses to a liquid. Lesson 5.4, idea 4: in the condenser water vapour condenses into liquid water."),
        scheme: [P("nó nguội đi / nhiệt độ giảm", "it cools / its temperature falls", ["cool", "temperature fall", "colder", "nguội", "lạnh", "nhiệt độ giảm"]),
          P("nó ngưng tụ / thành chất lỏng, thành nước", "it condenses / turns into a liquid, into water", ["condens", "liquid", "water", "ngưng tụ", "lỏng", "thành nước"])] },
      { id: "e", marks: 1,
        stim: [TXT("Peter chưng cất 100 cm³ mực bằng dụng cụ B: giống dụng cụ A nhưng không có ống sinh hàn — ống thuỷ tinh chỉ dẫn xuống một ống nghiệm đặt trong cốc nước lạnh.", "Peter distils 100 cm³ of ink with apparatus B: like A but with no condenser — the glass tube just leads into a test tube standing in a beaker of cold water.")],
        ask: T("(e) Vì sao ống sinh hàn của dụng cụ A tốt hơn ống thuỷ tinh và cốc nước lạnh của dụng cụ B?", "(e) Why is the condenser in apparatus A better than the glass tube and beaker of cold water in apparatus B?"),
        think: [T("Trong ống sinh hàn, nước lạnh có đứng yên không? Cốc nước ở dụng cụ B sẽ ra sao sau vài phút hứng hơi nóng?", "In the condenser, does the cold water stay still? What happens to the beaker of water in B after a few minutes of hot vapour?")],
        links: [X(5, "5.4")],
        answer: A("Trong ống sinh hàn nước lạnh chảy liên tục thay cho nước đã ấm, nên luôn lạnh và làm lạnh hơi nhanh, tốt hơn (ít hơi thoát mất). Cốc nước ở B ấm dần lên.",
          "In the condenser fresh cold water keeps replacing warm water, so it stays cold and cools the vapour better and faster (less vapour escapes). The beaker in B slowly warms up.",
          "Mở rộng 5.4: nước lạnh chảy liên tục làm lạnh tốt hơn một cốc nước đứng yên, vì cốc nước sẽ ấm dần lên.",
          "Going further 5.4: cold water flowing all the time cools better than a still beaker of water, which slowly warms up."),
        scheme: [P("nước lạnh liên tục thay nước ấm / luôn lạnh nên làm lạnh hơi tốt hơn, nhanh hơn", "cold water keeps replacing warm water / stays cold, so it cools the vapour better or faster", ["replace", "flow", "stays cold", "cooler", "better", "faster", "escape", "chảy", "luôn lạnh", "tốt hơn", "nhanh hơn"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "SEPQ5", topic: T("Nguyên tố mới «jovium» trong thiên thạch", "A new element, 'jovium', in a meteorite"),
      stim: [TXT("Một thiên thạch rơi xuống Trái Đất. Nó chứa một nguyên tố mới mà các nhà khoa học đặt tên là jovium.", "A meteorite lands on Earth. It contains a new element, which scientists call jovium.")], items: [
      { id: "a", marks: 2, ask: T("(a) Hai tính chất nào gợi ý jovium có thể là kim loại? Với mỗi tính chất, chọn có hoặc không.", "(a) Which two properties suggest that jovium could be a metal? For each property choose yes or no."),
        fields: [mc("It has a high melting point.", [T("có — gợi ý kim loại", "yes — suggests a metal"), T("không", "no")], 0),
          mc("It does not stick to a magnet.", [T("có — gợi ý kim loại", "yes — suggests a metal"), T("không", "no")], 1),
          mc("It is a blue solid.", [T("có — gợi ý kim loại", "yes — suggests a metal"), T("không", "no")], 1),
          mc("It is a good conductor of heat and electricity.", [T("có — gợi ý kim loại", "yes — suggests a metal"), T("không", "no")], 0),
          mc("It glows in the dark.", [T("có — gợi ý kim loại", "yes — suggests a metal"), T("không", "no")], 1)],
        think: [T("Kể lại các tính chất của kim loại ở bài 5.1. Tính chất nào trong danh sách khớp?", "List the properties of metals from lesson 5.1. Which ones in the list match?"),
          T("Cẩn thận: đa số kim loại cũng không bị nam châm hút (chỉ sắt, niken, coban…), nên điều đó không giúp phân biệt.", "Careful: most metals do not stick to a magnet either (only iron, nickel, cobalt…), so that does not help.")],
        links: [L(5, "5.1", 3), L(5, "5.1", 6), L(5, "5.1", 5)],
        answer: A("Có: nhiệt độ nóng chảy cao; dẫn nhiệt và dẫn điện tốt. Ba tính chất còn lại: không.", "Yes: it has a high melting point; it is a good conductor of heat and electricity. The other three: no.",
          "Bài 5.1, ý 4: phần lớn kim loại có nhiệt độ nóng chảy cao; ý 5 và 7: kim loại dẫn nhiệt, dẫn điện tốt. Ý 6: chỉ vài kim loại có từ tính, nên «không bị nam châm hút» không cho biết gì; màu xanh và phát sáng không phải tính chất của kim loại.",
          "Lesson 5.1, idea 4: most metals have high melting points; ideas 5 and 7: metals conduct heat and electricity well. Idea 6: only a few metals are magnetic, so 'does not stick to a magnet' tells us nothing; being blue or glowing are not metal properties.") },
      { id: "b1", marks: 1,
        stim: [TXT("Một nhà khoa học cho một mẩu thiên thạch vào nước và khuấy. Được một dung dịch màu xanh lam có những hạt rắn nhỏ màu đen. Ông tách các hạt đen khỏi dung dịch xanh bằng một phễu có giấy đặt trên bình.",
          "A scientist puts a piece of the meteorite in water and stirs. This gives a blue solution with tiny solid black particles in it. He separates the black particles from the blue solution with a funnel and paper over a flask.")],
        ask: T("(b)(i) Gọi tên cách tách này.", "(b)(i) Give the name of this method of separation."),
        fields: [txt("", "filtration", ["filtering", "filter", "sự lọc", "phép lọc", "phương pháp lọc"])],
        think: [T("Hạt đen không tan, dung dịch xanh là chất lỏng. Bài 5.4, bước 1–3 dùng phễu và giấy để làm gì?", "The black bits stay as bits in the water; the blue solution is a liquid. In lesson 5.4, steps 1–3, what are the funnel and paper used for?")],
        links: [L(5, "5.4", 6)],
        answer: A("Filtration (lọc).", "Filtration (filtering).",
          "Bài 5.4, ý 7: lọc hỗn hợp qua giấy lọc trong phễu — chất rắn không tan bị giữ lại, dung dịch chảy qua.",
          "Lesson 5.4, idea 7: the mixture is filtered through paper in a funnel — the insoluble solid is held back and the solution passes through.") },
      { id: "b2", marks: 2, stim: [SVG(FILTER_AB5, "Kết quả: A chỉ vào phần trong giấy ở phễu, B chỉ vào chất lỏng trong bình.", "The results: A points to what is in the paper in the funnel, B to the liquid in the flask.")],
        ask: T("(b)(ii) Nhãn A và nhãn B chỉ cái gì?", "(b)(ii) What do the labels A and B show?"),
        think: [T("Cái gì không lọt qua được giấy? Cái gì chảy được xuống bình?", "What cannot get through the paper? What runs down into the flask?"),
          T("Mở rộng 5.4 có tên riêng cho hai phần này.", "Going further 5.4 has a special name for each of these.")],
        links: [X(5, "5.4"), L(5, "5.4", 6)],
        answer: A("A: các hạt rắn màu đen (cặn — residue). B: dung dịch màu xanh lam (dịch lọc — filtrate).", "A: the black particles (solid, the residue). B: the blue solution (the filtrate).",
          "Mở rộng 5.4: chất rắn giữ lại trên giấy lọc là cặn, chất lỏng chảy qua là dịch lọc. Hạt đen không tan nên ở A; dung dịch xanh đi qua giấy nên ở B. (Không được viết «dung dịch đen» hay «hạt xanh».)",
          "Going further 5.4: the solid kept on the filter paper is the residue and the liquid that runs through is the filtrate. The insoluble black particles are at A; the blue solution passes through to B. ('Black solution' or 'blue particles' are wrong.)"),
        scheme: [P("A: hạt rắn màu đen / cặn", "A: the black particles / solid / residue", ["black", "particles", "solid", "residue", "đen", "hạt", "cặn"]),
          P("B: dung dịch xanh lam / dịch lọc", "B: the blue solution / filtrate / liquid", ["blue solution", "filtrate", "solution", "liquid", "dung dịch", "dịch lọc", "xanh"])] },
      { id: "c", marks: 1, stim: [TXT("Ông đổ chất trong bình ra một cái đĩa. Hai ngày sau trong đĩa có tinh thể xanh lam nhưng không còn chất lỏng.", "He pours the contents of the flask into a dish. Two days later there are blue crystals in the dish but no liquid.")],
        ask: T("(c) Chất lỏng trong đĩa đã ra sao?", "(c) What happened to the liquid in the dish?"),
        think: [T("Chất lỏng gồm nước và chất xanh hoà tan. Phần nào đi mất, phần nào ở lại? Phần đi mất chuyển sang thể nào?", "The liquid is water with a blue substance dissolved in it. Which part went, which part stayed? What state did the missing part become?")],
        links: [L(5, "5.4", 1), L(2, "2.2", 1)],
        answer: A("Nước đã bay hơi, để lại tinh thể xanh lam.", "The water evaporated, leaving the blue crystals.",
          "Bài 5.4, ý 2: để nước bay hơi thì chất tan ở lại; bài 2.2, ý 2: nước biến thành hơi nước — sự bay hơi. Chỉ nước bay hơi (không phải «dung dịch bay hơi»), chất xanh ở lại thành tinh thể.",
          "Lesson 5.4, idea 2: let the water evaporate and the dissolved solid stays; lesson 2.2, idea 2: water turning into vapour is evaporation. Only the water evaporates (not 'the solution'); the blue substance stays as crystals."),
        scheme: [P("nước (chất lỏng) đã bay hơi / thành khí", "the water (liquid) evaporated / turned into a gas", ["evaporat", "gas", "vapour", "bay hơi", "hơi", "khí"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "SEPQ6", topic: T("Ba bộ dụng cụ tách chất", "Three pieces of apparatus for separating substances"),
      stim: [SVG(THREE, "Ba bộ dụng cụ A, B, C trên đề.", "The paper's three pieces of apparatus A, B and C.")], items: [
      { id: "a", marks: 3, ask: T("(a) Nối mỗi bộ dụng cụ với tên cách tách (chromatography, distillation, filtration, crystallisation — một tên thừa).", "(a) Match each apparatus with the name of its separation method (chromatography, distillation, filtration, crystallisation — one name is not used)."),
        fields: [mc("A", METHODS, 1), mc("B", METHODS, 0), mc("C", METHODS, 2)],
        think: [T("A có bình cầu được đun, nhiệt kế và ống dẫn sang ống nghiệm. C có phễu trên bình. B là một dải giấy có các chấm, nhúng vào chất lỏng trong cốc.", "A has a heated round flask, a thermometer and a tube to a test tube. C has a funnel over a flask. B is a strip of paper with spots, dipped in liquid in a beaker."),
          T("Mở rộng 5.4 mô tả cách tách dùng dải giấy.", "Going further 5.4 describes the method that uses a paper strip.")],
        links: [X(5, "5.4"), L(5, "5.4", 2), L(5, "5.4", 6)],
        answer: A("A: distillation (chưng cất). B: chromatography (sắc kí). C: filtration (lọc).", "A: distillation. B: chromatography. C: filtration.",
          "Bài 5.4, ý 3: tách bằng ống sinh hàn (chưng cất) → A; ý 7: lọc qua giấy lọc trong phễu → C; Mở rộng 5.4: sắc kí giấy — dải giấy nhúng vào dung môi → B.",
          "Lesson 5.4, idea 3: separating with a condenser (distillation) → A; idea 7: filtering through paper in a funnel → C; Going further 5.4: paper chromatography — a paper strip dipped in solvent → B.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Debbie có hỗn hợp cát và nước muối. Dụng cụ nào tách được cát khỏi nước muối?", "(b)(i) Debbie has a mixture of sand and salt water. Which apparatus would separate the sand from the salt water?"),
        fields: [mc("", ["A", "B", "C"], 2)],
        think: [T("Cát không tan, muối tan. Cách nào giữ chất rắn không tan lại, cho dung dịch đi qua?", "Sand does not dissolve, salt does. Which method holds back the insoluble solid and lets the solution through?")],
        links: [X(5, "5.4"), L(5, "5.4", 6)],
        answer: A("C (lọc).", "C (filtration).",
          "Mở rộng 5.4: cát không tan, to hơn lỗ giấy lọc nên bị giữ lại; muối tan đi qua cùng nước. Bộ C là phễu lọc.",
          "Going further 5.4: sand is insoluble and bigger than the holes in the filter paper, so it is trapped; dissolved salt passes through with the water. Apparatus C is the filter funnel.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Dụng cụ nào lấy được nước tinh khiết từ nước muối?", "(b)(ii) Which apparatus would she use to get pure water from the salt water?"),
        fields: [mc("", ["A", "B", "C"], 0)],
        think: [T("Muối tan đi qua được giấy lọc. Cần một cách cho nước thành hơi rồi ngưng tụ lại, để muối ở lại.", "Dissolved salt passes through filter paper. You need a way to turn the water into vapour and condense it again, leaving the salt behind.")],
        links: [X(5, "5.4"), L(5, "5.4", 3)],
        answer: A("A (chưng cất).", "A (distillation).",
          "Mở rộng 5.4: chưng cất — bay hơi rồi ngưng tụ — cho nước tinh khiết, muối ở lại trong bình. Nước cất được làm bằng chưng cất.",
          "Going further 5.4: distillation — evaporation then condensation — gives pure water and leaves the salt in the flask. Distilled water is made this way.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "SEPQ7", topic: T("Làm tinh thể copper sulfate", "Making copper sulphate crystals"),
      stim: [TXT("Kerry kể lại: «Tôi đun nóng một ít dilute sulfuric acid trong cốc rồi cho copper oxide vào. Tôi khuấy đến khi hỗn hợp thành màu xanh lam trong suốt. Tôi cho thêm copper oxide đến khi không phản ứng thêm được nữa, rồi lọc hỗn hợp vào một cái đĩa. Trên giấy lọc còn lại một chất rắn màu đen. Tôi để dung dịch trong đĩa một tuần thì thấy chất lỏng đã hết và còn lại các tinh thể màu xanh lam.»",
        "Kerry writes: 'I heated some dilute sulphuric acid in a beaker and added some copper oxide. I stirred until the mixture became a clear blue colour. I added more copper oxide until no more would react and then filtered the mixture into a dish. A black solid was left on the filter paper. I left the solution in the dish for a week and saw that the liquid had gone and blue crystals were left.'")], stimShows: true, items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Dung dịch copper sulfate có màu gì?", "(a)(i) What colour is copper sulphate solution?"),
        fields: [txt("", "blue", ["xanh lam", "xanh dương", "light blue", "clear blue"])],
        think: [T("Khi copper oxide phản ứng với acid, dung dịch trong cốc đổi sang màu gì? Dung dịch đó chính là copper sulfate.", "When the copper oxide reacts with the acid, what colour does the liquid turn? That liquid is the copper sulphate solution.")],
        links: [L(8, "8.4", 7)],
        answer: A("Màu xanh lam (blue).", "Blue.",
          "Bài 8.4, ý 8: copper oxide màu đen tạo dung dịch copper sulfate màu xanh lam. Kerry cũng viết dung dịch thành «xanh lam trong suốt».",
          "Lesson 8.4, idea 8: black copper oxide makes a blue solution of copper sulphate. Kerry also says the mixture turned 'clear blue'.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Copper oxide có màu gì?", "(a)(ii) What colour is copper oxide?"),
        fields: [txt("", "black", ["đen", "màu đen"])],
        think: [T("Kerry cho dư copper oxide; phần dư không tan bị giữ lại trên giấy lọc. Kerry tả chất rắn trên giấy lọc thế nào?", "Kerry added too much copper oxide; the extra stays on the filter paper. How does she describe that solid?")],
        links: [L(8, "8.4", 7), X(8, "8.2")],
        answer: A("Màu đen (black).", "Black.",
          "Bài 8.4, ý 8: copper oxide là chất rắn màu đen. Phần copper oxide dư còn trên giấy lọc là «chất rắn màu đen» trong lời kể.",
          "Lesson 8.4, idea 8: copper oxide is a black solid. The extra copper oxide on the filter paper is the 'black solid' in Kerry's account.") },
      { id: "b", marks: 1, ask: T("(b) Viết phương trình chữ cho phản ứng trong cốc: … + … → … + nước", "(b) Write a word equation for the reaction in the beaker: … + … → … + water"),
        think: [T("Hai chất phản ứng là hai chất Kerry cho vào cốc. Sản phẩm là muối em đang làm tinh thể, cùng với nước.", "The two reactants are the two things Kerry put in the beaker. The products are the salt she is crystallising, plus water.")],
        links: [X(8, "8.2"), L(8, "8.1", 3)],
        answer: A("copper oxide + sulfuric acid → copper sulfate + water", "copper oxide + sulphuric acid → copper sulphate + water",
          "Mở rộng 8.2: acid + oxide kim loại → muối + nước, ví dụ copper oxide + sulfuric acid → copper sulfate + nước. Bài 8.1, ý 4: chất phản ứng ở bên trái, sản phẩm ở bên phải. Cần đủ cả phương trình mới được điểm.",
          "Going further 8.2: acid + metal oxide → salt + water, for example copper oxide + sulphuric acid → copper sulphate + water. Lesson 8.1, idea 4: reactants on the left, products on the right. The whole equation is needed for the mark."),
        scheme: [P("copper oxide + sulfuric acid → copper sulfate + water (đủ cả phương trình)", "copper oxide + sulphuric acid → copper sulphate + water (the whole equation)", ["copper oxide", "sulfuric", "sulphuric", "copper sulfate", "copper sulphate"])] },
      { id: "c", marks: 1, ask: T("(c) Vì sao Kerry phải lọc hỗn hợp?", "(c) Why did Kerry have to filter the mixture?"),
        think: [T("Kerry cố ý cho copper oxide đến dư. Phần dư đó có tan không? Nếu không lọc, nó sẽ lẫn vào đâu?", "Kerry deliberately added extra copper oxide. Does the extra dissolve? If she did not filter, where would it end up?")],
        links: [X(8, "8.2"), L(5, "5.4", 6)],
        answer: A("Để loại bỏ phần copper oxide dư (chất rắn màu đen) khỏi dung dịch, cho dung dịch tinh khiết.", "To remove the extra copper oxide (the black solid) from the solution, so the solution is pure.",
          "Mở rộng 8.2: cho oxide vào acid đến khi không phản ứng thêm, lọc bỏ phần oxide thừa rồi để dịch lọc bay hơi. Bài 5.4, ý 7: lọc tách chất rắn không tan khỏi chất lỏng.",
          "Going further 8.2: add the oxide until no more reacts, filter off the extra oxide, then evaporate the filtrate. Lesson 5.4, idea 7: filtering separates an insoluble solid from a liquid."),
        scheme: [P("để tách / loại phần copper oxide dư (chất rắn đen) khỏi dung dịch", "to separate / remove the extra copper oxide (black solid) from the solution", ["remove", "separate", "copper oxide", "black solid", "excess", "unreacted", "purify", "loại", "tách", "dư", "thừa"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "SEPQ8", topic: T("Pha cà phê qua giấy lọc", "Making coffee through a filter"),
      stim: [TXT("John xay hạt cà phê thành mẩu nhỏ, cho vào phễu lọc cà phê rồi rót 800 cm³ nước sôi qua để được một bình cà phê.", "John grinds coffee beans into little pieces, puts them in a coffee filter and pours 800 cm³ of boiling water over them to make a jug of coffee.")], items: [
      { id: "a", marks: 3, ask: T("(a) Điền mỗi câu bằng một từ: insoluble, soluble, solution, solvent. (i) Chất lỏng trong bình có màu nâu vì một phần hạt cà phê … trong nước. (ii) Một số mẩu cà phê còn lại trên phễu lọc vì chúng … trong nước. (iii) Chất lỏng nâu chảy qua phễu lọc là một … cà phê.",
          "(a) Complete each sentence with one word: insoluble, soluble, solution, solvent. (i) The liquid in the jug is brown because parts of the coffee beans are … in water. (ii) Some bits of coffee are left on the filter because they are … in water. (iii) The brown liquid that drips through the filter is a … of coffee."),
        fields: [mc("(i)", ["insoluble", "soluble", "solution", "solvent"], 1), mc("(ii)", ["insoluble", "soluble", "solution", "solvent"], 0), mc("(iii)", ["insoluble", "soluble", "solution", "solvent"], 2)],
        think: [T("Hai từ mô tả một chất có hoà tan hay không; một từ là tên của hỗn hợp tạo thành; một từ là chất lỏng làm nhiệm vụ hoà tan (ở đây không cần).", "Two words say whether something dissolves; one is the name of the mixture made; one is the liquid that does the dissolving (not needed here).")],
        links: [X(5, "5.4"), X(8, "8.4")],
        answer: A("(i) soluble (tan được). (ii) insoluble (không tan). (iii) solution (dung dịch).", "(i) soluble. (ii) insoluble. (iii) solution.",
          "Mở rộng 5.4: chất hoà tan được trong nước là soluble, không hoà tan là insoluble; hỗn hợp thu được là dung dịch (solution); nước là dung môi. Phần cà phê tan làm nước nâu; mẩu không tan bị giữ trên phễu lọc.",
          "Going further 5.4: a substance that dissolves in water is soluble, one that does not is insoluble; the mixture made is a solution; the water is the solvent. The soluble part of the coffee turns the water brown; the insoluble bits stay on the filter.") },
      { id: "b", marks: 1, ask: T("(b) Làm sao John lấy được cà phê khô, dạng rắn từ chất lỏng nâu trong bình?", "(b) How could John get dry, solid coffee from the brown liquid in the jug?"),
        think: [T("Cà phê đang hoà tan trong nước. Muốn chất tan ở lại còn nước đi mất, em làm gì (bài 5.4)?", "The coffee is dissolved in the water. To keep the dissolved solid and lose the water, what do you do (lesson 5.4)?")],
        links: [L(5, "5.4", 1), L(5, "5.4", 7)],
        answer: A("Làm bay hơi nước (đun cho nước bay hơi hết), cà phê rắn ở lại.", "Evaporate the water (heat it to boil the water away); the solid coffee is left.",
          "Bài 5.4, ý 2 và 8: để nước bay hơi thì chất tan ở lại. (Chỉ viết «làm khô» hay «chưng cất» thì không được điểm.)",
          "Lesson 5.4, ideas 2 and 8: let the water evaporate and the dissolved solid stays. ('Dry it' or 'distil it' do not score.)"),
        scheme: [P("làm bay hơi nước / đun cho nước bay hơi hết", "evaporate the water / heat it to boil the water away", ["evaporat", "boil", "heat", "bay hơi", "đun"])] },
      { id: "c1", marks: 1, ask: T("(c)(i) John pha lại bằng 800 cm³ nước lạnh và cùng lượng cà phê xay. Chất lỏng trong bình nhạt màu hơn. Vì sao?", "(c)(i) John makes coffee again with 800 cm³ of cold water and the same amount of coffee. The liquid is a lighter colour. Why?"),
        think: [T("Màu nâu đến từ phần cà phê đã hoà tan. Nhạt hơn nghĩa là có nhiều hay ít cà phê tan hơn?", "The brown colour comes from dissolved coffee. A lighter colour means more or less coffee dissolved?"),
          T("Nước nóng và nước lạnh, loại nào hoà tan chất rắn tốt hơn (Mở rộng 5.4)?", "Which dissolves solids better, hot or cold water (Going further 5.4)?")],
        links: [X(5, "5.4")],
        answer: A("Ít cà phê hoà tan hơn: cà phê kém tan trong nước lạnh.", "Less coffee dissolves: coffee is less soluble in cold water.",
          "Mở rộng 5.4: nước nóng thường hoà tan chất rắn nhiều hơn và nhanh hơn nước lạnh. Nước lạnh hoà tan ít cà phê hơn, nên dung dịch nhạt màu hơn.",
          "Going further 5.4: hot water usually dissolves more solid, and faster, than cold water. Cold water dissolves less coffee, so the solution is paler."),
        scheme: [P("ít cà phê hoà tan hơn / cà phê kém tan trong nước lạnh", "less coffee dissolves / coffee is less soluble in cold water", ["less", "not as much", "less soluble", "slower", "ít", "kém tan", "chậm"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) John lấy lại được bao nhiêu cà phê rắn từ chất lỏng này? Chọn một ô.", "(c)(ii) How much solid coffee could John get back from this liquid? Tick one box."),
        fields: [mc("", [T("nhiều hơn trước", "more than before"), T("bằng trước", "the same as before"), T("ít hơn trước", "less than before"), T("không có", "none")], 2)],
        think: [T("Làm bay hơi chỉ lấy lại được phần đã hoà tan. Ở câu (c)(i), phần hoà tan nhiều hơn hay ít hơn?", "Evaporating only gets back what was dissolved. In (c)(i), was more or less dissolved?")],
        links: [X(5, "5.4"), L(5, "5.4", 1)],
        answer: A("Ít hơn trước (less than before).", "Less than before.",
          "Bài 5.4, ý 2: làm bay hơi thì thu lại đúng chất đã hoà tan. Mở rộng 5.4: nước lạnh hoà tan ít hơn, nên thu được ít cà phê rắn hơn — nhưng vẫn có một ít.",
          "Lesson 5.4, idea 2: evaporating gets back exactly what was dissolved. Going further 5.4: cold water dissolves less, so there is less solid coffee — but still some.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "SEPQ9", topic: T("Hai cách tách chất và sắc kí mực", "Two separation methods and ink chromatography"),
      stim: [SVG(TWO, "Hai cách tách chất trên đề: cách 1 và cách 2.", "The paper's two methods of separating substances: method 1 and method 2.")], items: [
      { id: "a1", marks: 1, ask: T("(a) Tên của cách 1 là gì?", "(a) What is the name of method 1?"),
        fields: [txt("cách 1 / method 1", "filtration", ["filtering", "sự lọc", "phép lọc", "phương pháp lọc"])],
        think: [T("Cách 1: thứ cần tách được đổ vào phễu có giấy, chất lỏng nhỏ giọt xuống cốc.", "Method 1: what you pour goes into a funnel with paper and the liquid drips into a beaker.")],
        links: [L(5, "5.4", 6)],
        answer: A("Cách 1: filtration (lọc).", "Method 1 is filtration.",
          "Bài 5.4, ý 7: lọc hỗn hợp qua giấy lọc trong phễu.", "Lesson 5.4, idea 7: filtering the mixture through filter paper in a funnel.") },
      { id: "a2", marks: 1, ask: T("(a) Tên của cách 2 là gì?", "(a) What is the name of method 2?"),
        fields: [txt("cách 2 / method 2", "distillation", ["distilling", "chưng cất", "sự chưng cất", "phép chưng cất"])],
        think: [T("Cách 2: đun bình, hơi đi qua ống có nước lạnh chảy quanh rồi nhỏ giọt xuống ống nghiệm.", "Method 2: the flask is heated, the vapour passes through a tube with cold water round it and drips into a test tube.")],
        links: [L(5, "5.4", 2), X(5, "5.4")],
        answer: A("Cách 2: distillation (chưng cất).", "Method 2 is distillation.",
          "Bài 5.4, ý 3–4: tách bằng ống sinh hàn — nước lạnh làm hơi ngưng tụ; Mở rộng 5.4 gọi cách này là chưng cất (bay hơi rồi ngưng tụ).",
          "Lesson 5.4, ideas 3–4: separating with a condenser — cold water makes the vapour condense; Going further 5.4 calls this distillation (evaporation, then condensation).") },
      { id: "b1", marks: 1, ask: T("(b)(i) Chọn một hỗn hợp tách được bằng cách 1.", "(b)(i) Tick one mixture that can be separated by method 1."),
        fields: [mc("", [T("đường và muối", "sugar and salt"), T("cát và nước", "sand and water"), T("muối hoà tan trong nước", "dissolved salt and water"), T("cát và mạt sắt", "sand and iron filings"), T("đường và muối cùng hoà tan trong nước", "sugar and salt, both dissolved in water")], 1)],
        think: [T("Cách 1 chỉ giữ lại được chất rắn không tan trong chất lỏng. Hỗn hợp nào là chất rắn không tan trộn với chất lỏng?", "Method 1 only holds back an insoluble solid in a liquid. Which mixture is an insoluble solid mixed with a liquid?")],
        links: [X(5, "5.4"), L(5, "5.4", 6)],
        answer: A("Cát và nước.", "Sand and water.",
          "Mở rộng 5.4: cát không tan, to hơn lỗ giấy lọc nên bị giữ lại; chất đã hoà tan thì đi qua giấy lọc. Hai chất rắn khô không lọc được.",
          "Going further 5.4: sand is insoluble and bigger than the holes in the filter paper, so it is trapped; dissolved substances pass through. Two dry solids cannot be filtered.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Chọn trong danh sách một hỗn hợp tách được bằng cách 2 nhưng không tách được bằng cách 1.", "(b)(ii) From the list, choose a mixture that can be separated by method 2 but not by method 1."),
        fields: [mc("", [T("đường và muối", "sugar and salt"), T("cát và nước", "sand and water"), T("muối hoà tan trong nước", "dissolved salt and water"), T("cát và mạt sắt", "sand and iron filings"), T("đường và muối cùng hoà tan trong nước", "sugar and salt, both dissolved in water")], 2)],
        think: [T("Chất hoà tan đi qua giấy lọc, nên cách 1 không tách được. Cách 2 tách nước ra khỏi chất hoà tan. Hỗn hợp nào chỉ có một chất hoà tan trong nước?", "A dissolved substance passes through filter paper, so method 1 cannot separate it. Method 2 takes the water away from what is dissolved. Which mixture is just one dissolved substance in water?")],
        links: [X(5, "5.4"), L(5, "5.4", 4)],
        answer: A("Muối hoà tan trong nước (dissolved salt and water).", "Dissolved salt and water.",
          "Mở rộng 5.4: muối tan đi qua giấy lọc; chưng cất cho nước bay hơi rồi ngưng tụ, muối ở lại. Bài 5.4, ý 5: tách được vì nhiệt độ sôi khác nhau. (Đường và muối cùng tan thì chưng cất chỉ lấy ra nước, hai chất rắn vẫn lẫn với nhau.)",
          "Going further 5.4: dissolved salt goes through filter paper; distillation boils off the water and condenses it, leaving the salt. Lesson 5.4, idea 5: this works because the boiling points differ. (With sugar and salt both dissolved, distillation only removes the water — the two solids stay mixed.)") },
      { id: "c1", marks: 1, stim: [TXT("Người ta dùng sắc kí để phân tích một số loại mực tan. Kết quả như hình. Cột «purple ink» còn trống.", "Chromatography was used to analyse some soluble inks. The results are shown. The 'purple ink' column is empty."),
        SVG(CHROM, "Kết quả sắc kí của sáu loại mực; vết X thuộc mực nâu.", "Chromatography results for six inks; spot X belongs to the brown ink.")],
        ask: T("(c)(i) Mực tím là hỗn hợp của phẩm màu đỏ và phẩm màu xanh lam đã hoà tan. Vẽ (mô tả) các vết em đoán sẽ thấy ở cột mực tím.", "(c)(i) Purple ink is a mixture of the red dye and the blue dye. Draw (describe) the spots you expect in the purple ink column."),
        think: [T("Một phẩm màu luôn đi lên đúng một độ cao. Mực đỏ và mực xanh lam mỗi loại cho vết ở độ cao nào?", "One dye always travels to the same height. At what height is the spot of the red ink, and of the blue ink?"),
          T("Mực tím có bao nhiêu phẩm màu — vậy có bao nhiêu vết?", "How many dyes does purple ink have — so how many spots?")],
        links: [X(5, "5.4")],
        answer: A("Hai vết: một vết cao ngang vết của mực đỏ (gần đỉnh) và một vết ngang vết của mực xanh lam (ở giữa).", "Two spots: one level with the red ink's spot (near the top) and one level with the blue ink's spot (in the middle).",
          "Mở rộng 5.4: mỗi chất màu đi một quãng riêng; cùng chất màu thì cùng độ cao. Mực tím gồm phẩm đỏ và phẩm xanh, nên có hai vết ở đúng độ cao của vết đỏ và vết xanh lam.",
          "Going further 5.4: each dye travels its own distance; the same dye goes to the same height. Purple ink has the red dye and the blue dye, so it gives two spots at exactly the heights of the red spot and the blue spot."),
        scheme: [P("hai vết: một ngang vết đỏ, một ngang vết xanh lam", "two spots: one level with the red spot, one level with the blue spot", ["two spots", "red", "blue", "same height", "level", "hai vết", "đỏ", "xanh", "cùng độ cao", "ngang"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Ba loại mực nào chỉ chứa một phẩm màu?", "(c)(ii) Which three inks contain only one dye?"),
        think: [T("Đếm số vết ở mỗi cột. Cột nào chỉ có đúng một vết?", "Count the spots in each column. Which columns have exactly one spot?")],
        links: [X(5, "5.4")],
        answer: A("Mực xanh lam, mực đỏ và mực vàng (blue, red, yellow).", "The blue, red and yellow inks.",
          "Mở rộng 5.4: mực chỉ cho một vết là chỉ chứa một chất màu. Cột blue, red, yellow mỗi cột có một vết; brown có ba, green có hai.",
          "Going further 5.4: an ink that gives only one spot contains only one dye. The blue, red and yellow columns each have one spot; brown has three and green has two."),
        scheme: [P("đủ cả ba: blue, red, yellow", "all three: blue, red, yellow", ["blue", "red", "yellow", "xanh", "đỏ", "vàng"])] },
      { id: "c3", marks: 1, stimShows: true, ask: T("(c)(iii) Vết X có màu gì?", "(c)(iii) What colour is spot X?"),
        fields: [txt("", "yellow", ["vàng", "màu vàng"])],
        think: [T("Kẻ một đường ngang từ X sang các cột khác. Mực chỉ có một vết nào có vết nằm đúng độ cao đó?", "Draw a level line across from X. Which single-dye ink has its spot at exactly that height?")],
        links: [X(5, "5.4")],
        answer: A("Màu vàng (yellow).", "Yellow.",
          "Mở rộng 5.4: hai vết cùng độ cao là cùng một chất màu. X ngang với vết duy nhất của mực vàng, nên X là phẩm màu vàng.",
          "Going further 5.4: two spots at the same height are the same dye. X is level with the only spot of the yellow ink, so X is the yellow dye.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "SEPQ10", topic: T("Nước uống sạch", "Safe drinking water"),
      stim: [TXT("Nước sạch cần cho sức khoẻ. Ở Vương quốc Anh, có nước uống an toàn chỉ cần mở vòi: các công ty nước đã làm cho nước an toàn. Ở nhiều nơi ở châu Phi và châu Á, nước dùng để uống bị nhiễm bẩn và không được xử lí; ước tính mỗi năm 2,2 triệu người chết vì uống nước bẩn. (Đề có ảnh một người cầm cốc nước đã được lọc.)",
        "Good quality water is needed for a healthy life. In the United Kingdom, safe drinking water comes from the tap: water companies make it safe. In many parts of Africa and Asia, drinking water is contaminated and untreated; about 2.2 million people are estimated to die each year from drinking contaminated water. (The paper shows a photo of a man holding a glass of filtered water.)")], items: [
      { id: "a", marks: 1, ask: T("(a) Nước biển là một hỗn hợp, nhưng không được dùng làm nước uống. Gợi ý lí do.", "(a) Sea water is a mixture, but it is not used as drinking water. Suggest why."),
        think: [T("Trong nước biển có gì hoà tan rất nhiều mà nước máy thì không?", "What is dissolved in sea water, in large amounts, that tap water does not have?")],
        links: [X(5, "5.4"), L(5, "5.4", 1)],
        answer: A("Nước biển chứa quá nhiều chất rắn hoà tan (quá mặn, nhiều muối), khó loại bỏ.", "Sea water contains large amounts of dissolved solids (it is too salty), which are difficult to remove.",
          "Mở rộng 5.4: nước biển có quá nhiều muối hoà tan; muốn uống phải chưng cất để bỏ muối — tốn nhiều năng lượng.",
          "Going further 5.4: sea water has too much dissolved salt; it would have to be distilled to remove the salt — which takes a lot of energy."),
        scheme: [P("chứa nhiều chất rắn hoà tan / quá mặn, nhiều muối", "contains (lots of) dissolved solids / too salty", ["salt", "salty", "dissolved", "muối", "mặn", "hoà tan"])] },
      { id: "b", marks: 2, ask: T("(b) Giải thích vì sao nước uống được lọc rồi xử lí bằng chlorine.", "(b) Explain why drinking water is filtered and then treated with chlorine."),
        think: [T("Lọc giữ lại được loại chất nào? Còn những thứ nhỏ đến mức lọt qua giấy lọc nhưng gây bệnh thì sao?", "What kind of substance does filtering hold back? What about things small enough to get through but that cause disease?"),
          T("Hai điểm: một cho việc lọc, một cho chlorine.", "Two marks: one for filtering, one for chlorine.")],
        links: [X(5, "5.4"), L(7, "7.1", 0)],
        answer: A("Lọc để loại các chất rắn không tan (đất, cát, rác). Chlorine để diệt vi khuẩn (vi sinh vật gây bệnh).", "Filtering removes the insoluble solids (dirt, sand). Chlorine kills the bacteria (microbes that cause disease).",
          "Mở rộng 5.4: làm nước uống an toàn — lọc để loại hạt rắn không tan, rồi cho chlorine để diệt vi khuẩn gây bệnh. Bài 7.1, ý 1: vi sinh vật nhỏ đến mức chỉ thấy qua kính hiển vi, nên lọt qua được bộ lọc.",
          "Going further 5.4: making drinking water safe — filter out insoluble bits, then add chlorine to kill the bacteria that cause disease. Lesson 7.1, idea 1: microorganisms are so small they are only seen with a microscope, so they get through the filter."),
        scheme: [P("lọc: loại chất rắn không tan / bẩn", "filtering: removes insoluble solids / dirt", ["solid", "insoluble", "dirt", "sand", "particles", "rắn", "không tan", "bẩn", "cát"]),
          P("chlorine: diệt vi khuẩn / vi sinh vật", "chlorine: kills bacteria / microbes / germs", ["kill", "bacteria", "microbe", "germ", "disinfect", "steril", "diệt", "vi khuẩn", "vi sinh vật"])] }
    ] }
  ] });
})();

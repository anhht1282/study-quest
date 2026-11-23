// 📝 Đề ôn tập HK1 (Revision Package – Term 1), phần B. Chemistry. Format: EXAM_GUIDE.md.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const Q = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea, quiet: true }; };   // title would give it away
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "term1"; });
  if (!ex) { ex = { id: "term1", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Đề ôn tập Học kì 1 (Revision Package – Term 1)", "Revision Package – Term 1");
  ex.note = T("Sinh 12 câu · Hoá 15 câu · Lý 15 câu. Ảnh chụp đề thiếu ý (a) câu Hoá 5 và câu Lý 14.",
    "Biology 12 · Chemistry 15 · Physics 15 questions. The photos miss Chemistry 5(a) and Physics 14.");
  const METAL = [T("kim loại", "metal"), T("phi kim", "non-metal")];
  const ACN = [T("acid", "acidic"), T("trung tính", "neutral"), T("kiềm", "alkaline")];

  // ---- Paper material, redrawn (printed figures and tables only; no handwriting from the photos) ----
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const SVG_OPEN = function (w, h) { return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5'>"; };
  const label = function (x, y, s, anchor) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='12' text-anchor='" + (anchor || "middle") + "'>" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'/>"; };
  const dot = function (x, y, r, op) {
    return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (op ? " fill='currentColor' fill-opacity='" + op + "'" : "") + "/>";
  };
  const COL = {
    red: T("đỏ", "red"), blue: T("xanh lam", "blue"), yellow: T("vàng", "yellow"), green: T("xanh lục", "green"),
    purple: T("tím", "purple"), none: T("không màu", "colourless")
  };

  // C2: pH against volume of hydrochloric acid added (pH 13 at the start, steep drop at about 25 cm³).
  const PH_GRAPH = (function () {
    const X = function (v) { return 50 + 7 * v; };
    const Y = function (p) { return 250 - 15 * p; };
    let s = SVG_OPEN(350, 300).replace("stroke-width='1.5'", "stroke-width='1'") + "<g stroke-opacity='0.25'>";
    for (let v = 0; v <= 40; v += 5) s += ln(X(v), Y(0), X(v), Y(14));
    for (let p = 0; p <= 14; p++) s += ln(X(0), Y(p), X(40), Y(p));
    s += "</g><g stroke-width='1.5'>" + ln(X(0), Y(0), X(40), Y(0)) + ln(X(0), Y(0), X(0), Y(14)) + "</g>";
    for (let v = 0; v <= 40; v += 5) s += label(X(v), 266, v);
    for (let p = 0; p <= 14; p++) s += label(42, Y(p) + 4, p, "end");
    s += label(14, Y(7) + 4, "pH") + label(190, 290, "volume of hydrochloric acid added in cm³");
    const pts = [[0, 13], [5, 12.6], [10, 12.2], [15, 11.8], [20, 11.2], [23, 10.6], [24.5, 9.5], [25, 7], [25.5, 4],
      [26.3, 2.5], [28, 2], [32, 1.6], [36, 1.3], [40, 1]];
    s += "<polyline stroke-width='2' stroke-linejoin='round' points='" + pts.map(function (q) { return X(q[0]) + "," + Y(q[1]); }).join(" ") + "'/>";
    return s + "</svg>";
  })();

  // C4: conical flask with dilute hydrochloric acid and a piece of metal.
  const FLASK_SVG = SVG_OPEN(300, 170) +
    "<path d='M56 18 H64 V55 L25 150 H125 L86 55 V18 H94'/>" +
    "<polygon points='36,120 25,150 125,150 114,120' fill='currentColor' fill-opacity='0.18' stroke='none'/>" +
    "<path d='M62 146 l6 -7 l9 2 l5 6 z' fill='currentColor' fill-opacity='0.6'/>" +
    ln(98, 80, 150, 60) + label(155, 64, "conical flask", "start") +
    ln(108, 132, 150, 110) + label(155, 114, "hydrochloric acid", "start") +
    ln(76, 144, 150, 155) + label(155, 159, "metal", "start") + "</svg>";

  // C5(b): particle model of the substance made when X reacts with Z (two kinds of atom, alternating, packed).
  const C5_MODEL = SVG_OPEN(160, 140) + "<rect x='10' y='10' width='140' height='120'/>" +
    [38, 66, 94, 122].map(function (x, i) { return dot(x, 88, 13, i % 2 ? 0.75 : 0.3) + dot(x, 115, 13, i % 2 ? 0.3 : 0.75); }).join("") + "</svg>";

  // C9: Rutherford model, labels kept as on the paper.
  const RUTHERFORD_SVG = SVG_OPEN(320, 175) +
    "<ellipse cx='150' cy='85' rx='70' ry='22'/><ellipse cx='150' cy='85' rx='70' ry='22' transform='rotate(60 150 85)'/>" +
    "<ellipse cx='150' cy='85' rx='70' ry='22' transform='rotate(-60 150 85)'/>" +
    dot(150, 85, 10, 0.6) + dot(80, 85, 4.5, 1) + dot(185, 145.6, 4.5, 1) + dot(185, 24.4, 4.5, 1) +
    "<g stroke-width='1'>" + ln(158, 79, 245, 32) + ln(77, 88, 50, 135) + "</g>" +
    label(250, 30, "part A", "start") + label(50, 150, "particle B") + "</svg>";

  // C10: flask of acid + metal powder joined to a gas syringe.
  const SYRINGE_SVG = SVG_OPEN(390, 195) +
    "<rect x='46' y='44' width='28' height='16' fill='currentColor' fill-opacity='0.25'/>" +
    "<path d='M50 60 V85 L20 180 H100 L70 85 V60'/>" +
    "<polygon points='29.5,150 20,180 100,180 90.5,150' fill='currentColor' fill-opacity='0.15' stroke='none'/>" +
    [35, 48, 60, 72, 85].map(function (x, i) { return dot(x, 175 - (i % 2) * 2, 2, 0.8); }).join("") +
    "<path d='M60 70 V32 H150'/><rect x='150' y='22' width='160' height='20'/>" +
    ln(165, 22, 165, 42) + ln(165, 32, 335, 32) + ln(335, 20, 335, 44) +
    "<g stroke-width='1'>" + [180, 205, 230, 255, 280].map(function (x) { return ln(x, 22, x, 28); }).join("") + "</g>" +
    label(180, 16, 20) + label(205, 16, 40) + label(230, 16, 60) + label(255, 16, 80) + label(288, 16, "100 cm³") +
    "<g stroke-width='1'>" + ln(290, 42, 305, 66) + ln(88, 158, 118, 140) + ln(80, 175, 118, 168) + "</g>" +
    label(300, 80, "gas syringe") + label(122, 140, "dilute hydrochloric acid", "start") + label(122, 172, "metal powder", "start") + "</svg>";

  // C10(b): time to collect 100 cm³ of hydrogen. Paper values: magnesium 10 s, iron 65 s, calcium 5 s, zinc 55 s.
  const BAR_SVG = (function () {
    const Y = function (t) { return 240 - 3 * t; };
    let s = SVG_OPEN(370, 290).replace("stroke-width='1.5'", "stroke-width='1'") + "<g stroke-opacity='0.25'>";
    for (let t = 5; t <= 70; t += 5) s += ln(70, Y(t), 350, Y(t));
    s += "</g>";
    [["magnesium", 10], ["iron", 65], ["calcium", 5], ["zinc", 55]].forEach(function (b, i) {
      const x = 85 + 70 * i;
      s += "<rect x='" + x + "' y='" + Y(b[1]) + "' width='50' height='" + (3 * b[1]) + "' fill='currentColor' fill-opacity='0.35'/>";
      s += label(x + 25, 256, b[0]);
    });
    s += "<g stroke-width='1.5'>" + ln(70, Y(0), 350, Y(0)) + ln(70, Y(0), 70, Y(70)) + "</g>";
    for (let t = 0; t <= 70; t += 10) s += ln(66, Y(t), 70, Y(t)) + label(62, Y(t) + 4, t, "end");
    s += "<g transform='rotate(-90 20 135)'>" + label(20, 135, "time to collect 100 cm³") + "</g>";
    s += "<g transform='rotate(-90 36 135)'>" + label(36, 135, "of hydrogen in seconds") + "</g>";
    return s + label(210, 282, "metal powder") + "</svg>";
  })();

  // C12: particle models V–Z. White = open circle, dark = heavy shade, grey = light shade.
  const C12_SVG = (function () {
    const W = 0, D = 0.75, G = 0.3;
    const box = function (x, y, name) { return "<rect x='" + x + "' y='" + y + "' width='120' height='110'/>" + label(x + 60, y - 6, "<tspan font-weight='bold'>" + name + "</tspan>"); };
    const mol = function (cx, cy, r, op, parts) {   // parts: [dx, dy, r, op]
      return parts.map(function (p) { return dot(cx + p[0], cy + p[1], p[2], p[3]); }).join("") + dot(cx, cy, r, op);
    };
    let s = SVG_OPEN(400, 280).replace("stroke-width='1.5'", "stroke-width='1.2'");
    s += box(10, 20, "V") + [[35, 50, W], [100, 100, W], [65, 115, W], [75, 42, D], [32, 95, D], [105, 65, D]].map(function (a) { return dot(a[0], a[1], 9, a[2]); }).join("");
    s += box(140, 20, "W") + [[165, 45, 175, 56], [212, 62, 214, 77], [162, 95, 175, 104]].map(function (a) { return dot(a[0], a[1], 8, D) + dot(a[2], a[3], 8, D); }).join("");
    s += box(270, 20, "X") + [[295, 48], [362, 50], [328, 82]].map(function (a) { return mol(a[0], a[1], 8, D, [[11, -2, 4.5, W], [-8, 9, 4.5, W]]); }).join("") +
      [[338, 45], [295, 110], [365, 110]].map(function (a) { return dot(a[0], a[1], 7, G); }).join("");
    const cross = [[0, -11, 4, W], [0, 11, 4, W], [-11, 0, 4, W], [11, 0, 4, W]];
    const tri = [[0, -12, 4, D], [10, 7, 4, D], [-10, 7, 4, D]];
    s += box(75, 160, "Y") + mol(100, 188, 7, G, cross) + mol(168, 222, 7, G, cross) + mol(142, 192, 8, W, tri) + mol(110, 238, 8, W, tri);
    s += box(205, 160, "Z") + mol(240, 185, 8, W, [[-12, 0, 5, D], [12, 0, 5, D]]) +
      mol(232, 238, 8, W, [[9, -9, 5, D], [-9, 9, 5, D]]) + mol(292, 232, 8, W, [[-7, -10, 5, D], [8, 10, 5, D]]);
    return s + "</svg>";
  })();

  // C14: cut-away clay model of the Earth with the paper's three labels.
  const EARTH_SVG = SVG_OPEN(300, 180) +
    dot(110, 90, 80, 0.15) + dot(110, 90, 72, 0.35) + dot(110, 90, 36, 0.65) +
    "<g stroke-width='1'>" + ln(160, 28, 215, 25) + ln(150, 60, 215, 70) + ln(125, 85, 215, 115) + "</g>" +
    label(220, 29, "crust", "start") + label(220, 74, "mantle", "start") + label(220, 119, "core", "start") + "</svg>";

  ex.parts.push({ id: "chem", order: 2, title: T("B. Hoá học", "B. Chemistry"), questions: [
    { id: "C1", topic: T("Tính chất vật lí của kim loại", "Physical properties of metals"), items: [
      { id: "a", marks: 3, ask: T("Kim loại dẫn điện. Nêu thêm ba tính chất vật lí KHÁC của hầu hết kim loại.", "Metals conduct electricity. State three OTHER physical properties of most metals."),
        think: [T("Đề đã cho 'dẫn điện' — đừng viết lại nó. Nghĩ tới lúc gõ vào kim loại, lúc dát mỏng hay kéo sợi, lúc mới cắt, lúc đun nóng, lúc chạm tay.", "'Conducts electricity' is given — don't repeat it. Think of tapping a metal, hammering or stretching it, cutting it fresh, heating it, touching it."),
          T("Viết bằng từ khoá khoa học (key word) của bài 5.1 thay vì mô tả dài.", "Use the key words of lesson 5.1 instead of long descriptions.")],
        links: [L(5, "5.1", 1), L(5, "5.1", 2), L(5, "5.1", 3), L(5, "5.1", 4)],
        answer: { text: T("Kim loại sáng bóng (khi mới cắt), dễ dát mỏng (malleable), dẫn nhiệt tốt. (Cũng được: kêu vang khi gõ, dễ kéo sợi, nhiệt độ nóng chảy cao.)",
            "Metals are shiny (when freshly cut), malleable and good conductors of heat. (Also accepted: sonorous, ductile, high melting point.)"),
          why: T("Bài 5.1, ý 2–5 liệt kê các tính chất của kim loại: sáng bóng và kêu vang (ý 2), dễ dát mỏng và dễ kéo sợi (ý 3), nhiệt độ nóng chảy và sôi cao (ý 4), dẫn nhiệt (ý 5). Đề đã cho 'dẫn điện', nên chọn ba tính chất khác trong danh sách đó.",
            "Lesson 5.1, ideas 2–5 list the properties of metals: shiny and sonorous (idea 2), malleable and ductile (idea 3), high melting and boiling points (idea 4), conduct heat (idea 5). The paper already gives 'conducts electricity', so pick three others from that list.") },
        scheme: [
          { pt: T("Nêu được: sáng bóng (ánh kim).", "States: shiny (lustrous)."), kw: ["shiny", "lustrous", "lustre", "sáng bóng", "ánh kim"] },
          { pt: T("Nêu được: kêu vang khi gõ.", "States: sonorous (rings when hit)."), kw: ["sonorous", "rings", "kêu vang", "âm vang"] },
          { pt: T("Nêu được: dễ dát mỏng (dát được thành tấm).", "States: malleable (can be hammered into shape)."), kw: ["malleable", "hammered", "dát mỏng", "dễ dát"] },
          { pt: T("Nêu được: dễ kéo sợi.", "States: ductile (can be drawn into wires)."), kw: ["ductile", "drawn into wire", "kéo sợi", "kéo thành sợi"] },
          { pt: T("Nêu được: nhiệt độ nóng chảy / nhiệt độ sôi cao.", "States: high melting point / high boiling point."), kw: ["high melting", "high boiling", "nóng chảy cao", "sôi cao"] },
          { pt: T("Nêu được: dẫn nhiệt tốt.", "States: good conductor of heat."), kw: ["conduct heat", "conducts heat", "conductor of heat", "thermal", "dẫn nhiệt"] },
          { pt: T("Nêu được: bền, chắc, cứng.", "States: strong / tough / hard."), kw: ["strong", "tough", "hard", "bền", "cứng", "chắc"] }
        ] }
    ] },
    { id: "C2", topic: T("Đồ thị pH khi thêm dần acid vào kiềm", "pH graph as acid is added to an alkali"),
      stim: [TXT("Jamila và Angelique khảo sát một loại phản ứng hoá học. Jamila thêm 5 cm³ hydrochloric acid vào dung dịch sodium hydroxide, đo pH bằng máy đo pH (pH probe), rồi thêm tiếp 5 cm³ acid và đo lại; bạn ấy làm tiếp cho tới khi đã thêm tổng cộng 40 cm³ acid. Kết quả của Jamila:",
          "Jamila and Angelique investigate a type of chemical reaction. Jamila adds 5 cm³ of hydrochloric acid to sodium hydroxide solution, measures the pH with a pH probe, then adds another 5 cm³ and measures again; she carries on until she has added 40 cm³ of acid. Here are her results:"),
        SVG(PH_GRAPH, "Đồ thị pH (trục dọc, 0–14) theo thể tích hydrochloric acid đã thêm (trục ngang, 0–40 cm³).", "Graph of pH (vertical axis, 0–14) against volume of hydrochloric acid added (horizontal axis, 0–40 cm³).")], items: [
      { id: "a", marks: 1, ask: T("pH của dung dịch sodium hydroxide lúc bắt đầu thí nghiệm là bao nhiêu?", "What is the pH of the sodium hydroxide solution at the start?"),
        fields: [num("pH", 13, 0.5)],
        think: [T("Lúc bắt đầu chưa thêm acid, tức thể tích acid = 0. Đường cong cắt trục dọc ở đâu?", "At the start no acid has been added: volume = 0. Where does the curve meet the vertical axis?")],
        links: [L(8, "8.2", 3)],
        answer: { text: T("pH = 13", "pH 13"),
          why: T("Bài 8.2, ý 4: khi thêm acid, pH trong bình giảm từ khoảng 13 xuống 7. Trên đồ thị, tại thể tích acid = 0 cm³ đường cong bắt đầu ở pH 13.",
            "Lesson 8.2, idea 4: as acid is added, the pH falls from about 13 to 7. On the graph, at 0 cm³ of acid the curve starts at pH 13.") } },
      { id: "b", marks: 1, ask: T("Giá trị pH đó cho biết gì về dung dịch sodium hydroxide? (chọn một ô)", "What does that pH tell you about the solution? (tick one box)"),
        fields: [mc("", [T("có tính acid", "it is acidic"), T("có tính kiềm", "it is alkaline"), T("trung tính", "it is neutral"), T("có từ tính", "it is magnetic")], 1)],
        think: [T("Trên thang pH, nhỏ hơn 7, bằng 7, lớn hơn 7 lần lượt nghĩa là gì?", "On the pH scale, what do below 7, exactly 7 and above 7 mean?")],
        links: [L(5, "5.6", 7), X(5, "5.6")],
        answer: { text: T("Có tính kiềm (pH 13 lớn hơn 7).", "It is alkaline (pH 13 is above 7)."),
          why: T("Bài 5.6, ý 8: thang pH đi từ 0 đến 14; Mở rộng 5.6: pH nhỏ hơn 7 là acid, bằng 7 là trung tính, lớn hơn 7 là kiềm. pH 13 lớn hơn 7 (và gần 14) nên dung dịch có tính kiềm mạnh.",
            "Lesson 5.6, idea 8: the pH scale runs from 0 to 14; Going further 5.6: below 7 is acidic, 7 is neutral, above 7 is alkaline. pH 13 is above 7 (and close to 14), so the solution is strongly alkaline.") } },
      { id: "c", marks: 1, ask: T("Jamila đang khảo sát loại phản ứng hoá học nào?", "Which type of chemical reaction is Jamila investigating?"),
        fields: [txt("", "neutralisation", ["neutralization", "trung hoà", "trung hòa", "phản ứng trung hoà", "phản ứng trung hòa", "neutralisation reaction", "neutralization reaction"])],
        think: [T("Acid gặp kiềm, hai chất 'triệt tiêu' nhau và pH tiến về 7. Phản ứng này có tên riêng ở chương 8.", "An acid meets an alkali, they cancel each other out and the pH moves to 7. This reaction has its own name in unit 8.")],
        links: [Q(8, "8.2", 0), L(5, "5.5", 5)],
        answer: { text: T("Phản ứng trung hoà (neutralisation).", "Neutralisation."),
          why: T("Bài 8.2, ý 1: acid và kiềm triệt tiêu nhau tạo dung dịch trung tính — đó là phản ứng trung hoà. Jamila thêm hydrochloric acid vào sodium hydroxide (một kiềm) và pH giảm về 7.",
            "Lesson 8.2, idea 1: acids and alkalis cancel out to make a neutral solution — this is neutralisation. Jamila adds hydrochloric acid to sodium hydroxide (an alkali) and the pH falls to 7.") } },
      { id: "d", marks: 1, ask: T("Jamila kết luận cần thêm 15 cm³ acid để pH bằng 7. Bạn ấy đúng không? Giải thích.", "Jamila concludes she needs 15 cm³ of acid to make pH 7. Is she correct? Explain."),
        think: [T("Kẻ một đường ngang từ pH = 7 tới đường cong, rồi dóng thẳng xuống trục thể tích. Em đọc được bao nhiêu cm³?", "Draw a line across from pH 7 to the curve, then straight down to the volume axis. What volume do you read?"),
          T("So con số đó với 15 cm³. Câu giải thích cần nêu con số em đọc được từ đồ thị.", "Compare it with 15 cm³. Your explanation should quote the value you read from the graph.")],
        links: [L(8, "8.2", 3), L(8, "8.2", 1)],
        answer: { text: T("Không đúng. Đồ thị cho thấy pH = 7 khi đã thêm khoảng 25 cm³ acid. Ở 15 cm³ pH vẫn khoảng 12, dung dịch còn kiềm.",
            "No. The graph shows pH 7 when about 25 cm³ of acid has been added. At 15 cm³ the pH is still about 12, so the solution is still alkaline."),
          why: T("Bài 8.2, ý 2: lượng acid phải vừa đủ — quá ít thì dung dịch vẫn còn kiềm. Kẻ ngang từ pH 7 tới đường cong rồi dóng xuống trục thể tích: được khoảng 25 cm³, không phải 15 cm³.",
            "Lesson 8.2, idea 2: the amount of acid must be just right — too little leaves it alkaline. Reading across from pH 7 to the curve and down to the volume axis gives about 25 cm³, not 15 cm³.") },
        scheme: [
          { pt: T("Nói Jamila sai và đọc từ đồ thị được khoảng 25 cm³ acid để pH = 7.", "Says she is wrong and reads about 25 cm³ of acid for pH 7 from the graph."), kw: ["25", "25 cm"] },
          { pt: T("Hoặc: nêu ở 15 cm³ pH vẫn khoảng 12 (còn kiềm), chưa phải 7.", "Or: states that at 15 cm³ the pH is still about 12 (still alkaline), not 7."), kw: ["still alkaline", "vẫn kiềm", "còn kiềm", "11.8", "12"] }
        ] },
      { id: "e", marks: 1, ask: T("Angelique dùng chất chỉ thị thay cho máy đo pH. Đó là chất chỉ thị nào?", "Angelique uses an indicator instead of the pH probe. Which indicator?"),
        fields: [txt("", "universal indicator", ["universal", "chất chỉ thị vạn năng", "chỉ thị vạn năng", "ui", "universal indicator paper", "universal indicator solution", "giấy chỉ thị vạn năng"])],
        think: [T("Cần một chất chỉ thị cho biết được MỨC pH từ 0 đến 14, chứ không chỉ 'acid hay kiềm' như quỳ.", "You need an indicator that shows the pH LEVEL from 0 to 14, not just 'acid or alkali' like litmus.")],
        links: [L(5, "5.6", 6), L(5, "5.6", 8)],
        answer: { text: T("Chất chỉ thị vạn năng (universal indicator).", "Universal indicator."),
          why: T("Bài 5.6, ý 7: chất chỉ thị vạn năng cho biết một chất acid hay kiềm đến mức nào, tức đo được pH giống máy đo pH. Quỳ chỉ cho biết acid hay kiềm nên không thay được máy đo pH.",
            "Lesson 5.6, idea 7: universal indicator shows how acidic or alkaline a substance is, so it gives the pH like the probe does. Litmus only says acid or alkali, so it cannot replace the probe.") } }
    ] },
    { id: "C3", topic: T("Các hạt trong nguyên tử", "Particles in an atom"), items: [
      { id: "a", marks: 2, ask: T("Điện tích của proton, neutron và electron là gì?", "What is the electrical charge on a proton, a neutron and an electron?"),
        fields: [mc("proton", ["+1", "0", "−1"], 0), mc("neutron", ["+1", "0", "−1"], 1), mc("electron", ["+1", "0", "−1"], 2)],
        think: [T("Electron chạy trong dây điện mang điện tích gì (bài 9.1 ý 7)?", "What charge do the electrons moving in a wire carry (lesson 9.1 idea 7)?"),
          T("Cả nguyên tử không mang điện. Hạt nào phải 'bù' điện tích cho electron, và hạt nào không cần mang điện? Xem mục Mở rộng bài 2.5.", "A whole atom has no overall charge. Which particle must balance the electron, and which one need not carry any charge? See Going further, lesson 2.5.")],
        links: [X(2, "2.5"), L(9, "9.1", 6)],
        answer: { text: T("Proton: +1; neutron: 0 (không mang điện); electron: −1.", "Proton: +1; neutron: 0 (no charge); electron: −1."),
          why: T("Mở rộng 2.5: proton mang điện tích +1, neutron không mang điện (0), electron mang điện tích −1. Bài 9.1, ý 7 cũng nói electron mang điện tích âm.",
            "Going further 2.5: protons have charge +1, neutrons have no charge (0) and electrons have charge −1. Lesson 9.1, idea 7 also says electrons have a negative charge.") } },
      { id: "b", marks: 1, ask: T("Phần nào của nguyên tử chứa proton và neutron?", "Which part of the atom contains the protons and neutrons?"),
        fields: [txt("", "nucleus", ["the nucleus", "hạt nhân", "nuclei"])],
        think: [T("Đó là phần rất nhỏ, rất đặc ở chính giữa nguyên tử; electron chuyển động xung quanh nó.", "It is the tiny, dense part right at the centre of the atom; electrons move around it.")],
        links: [X(2, "2.5")],
        answer: { text: T("Hạt nhân (nucleus).", "The nucleus."),
          why: T("Mở rộng 2.5: proton và neutron nằm trong hạt nhân ở tâm nguyên tử; các electron chuyển động xung quanh hạt nhân.",
            "Going further 2.5: protons and neutrons are in the nucleus at the centre of the atom; electrons move around the nucleus.") } }
    ] },
    { id: "C4", topic: T("Phản ứng kim loại với acid toả nhiệt", "Heat from metals reacting with acid"),
      stim: [TXT("Blessy cho lần lượt từng kim loại calcium, magnesium và iron phản ứng với dung dịch hydrochloric acid loãng trong bình tam giác, để tìm phản ứng nào toả nhiều nhiệt nhất. Mỗi lần bạn ấy dùng 20 cm³ acid loãng và 0,1 g kim loại.",
          "Blessy reacts each of the metals calcium, magnesium and iron with dilute hydrochloric acid in a conical flask, to find out which reaction releases the most heat. Each time she uses 20 cm³ of dilute acid and 0.1 g of the metal."),
        SVG(FLASK_SVG, "Bình tam giác chứa hydrochloric acid, có một mẩu kim loại ở đáy.", "A conical flask of hydrochloric acid with a piece of metal at the bottom.")], items: [
      { id: "a", marks: 1, ask: T("Vì sao Blessy dùng cùng một thể tích acid cho mỗi kim loại?", "Why does Blessy use the same volume of acid each time?"),
        think: [T("Trong thí nghiệm công bằng chỉ thay đổi MỘT thứ. Ở đây thứ được thay đổi là gì?", "In a fair test only ONE thing changes. What is being changed here?"),
          T("Cùng một lượng nhiệt làm nóng nhiều nước hay ít nước thì nhiệt độ tăng khác nhau thế nào?", "The same heat warming a lot of liquid or a little — how does the temperature rise differ?")],
        links: [L(8, "8.3", 4), X(8, "8.3")],
        answer: { text: T("Để thí nghiệm công bằng: chỉ loại kim loại thay đổi. Cùng một lượng nhiệt làm thể tích acid lớn hơn nóng lên ít độ hơn, nên phải dùng cùng thể tích thì mới so sánh được độ tăng nhiệt độ.",
            "To make it a fair test: only the metal changes. The same amount of heat warms a bigger volume by fewer degrees, so the volume must be the same for the temperature rises to be compared."),
          why: T("Bài 8.3, ý 5: những thứ thay đổi gọi là biến. Mở rộng 8.3: khi khảo sát nhiệt toả ra phải dùng cùng thể tích acid, vì cùng một lượng nhiệt làm thể tích lớn hơn nóng lên ít độ hơn. Ở đây thể tích acid là biến kiểm soát, chỉ kim loại được thay đổi.",
            "Lesson 8.3, idea 5: the things that change are variables. Going further 8.3: when investigating heat released, use the same volume of acid, because the same heat warms a bigger volume by fewer degrees. Here the volume of acid is a control variable; only the metal changes.") },
        scheme: [
          { pt: T("Nêu: để thí nghiệm công bằng / chỉ thay đổi kim loại (thể tích acid là biến kiểm soát).", "States: to make it a fair test / only the metal is changed (volume is a control variable)."), kw: ["fair", "công bằng", "control variable", "biến kiểm soát", "only the metal", "chỉ thay đổi"] },
          { pt: T("Hoặc: cùng lượng nhiệt làm thể tích lớn hơn nóng lên ít hơn, nên độ tăng nhiệt độ mới so sánh được.", "Or: the same heat warms a bigger volume less, so the temperature rises can be compared."), kw: ["bigger volume", "more acid", "temperature rise", "fewer degrees", "nóng lên ít", "độ tăng nhiệt"] }
        ] },
      { id: "b", marks: 2, ask: T("Blessy cần đo những gì để biết phản ứng nào toả nhiều nhiệt nhất?", "What measurements does Blessy take to find which reaction releases the most heat?"),
        think: [T("Đại lượng nào cho biết 'nhiều nhiệt'? Dùng dụng cụ gì để đo nó?", "Which quantity shows 'more heat'? Which instrument measures it?"),
          T("Một lần đo chưa đủ: đo vào lúc nào và lúc nào nữa thì tính được mức tăng?", "One reading is not enough: when do you measure, and when again, to work out the rise?")],
        links: [L(8, "8.4", 8), X(8, "8.3")],
        answer: { text: T("Dùng nhiệt kế đo nhiệt độ của acid trước khi cho kim loại vào, rồi đo nhiệt độ cao nhất sau đó; tính độ tăng nhiệt độ. Độ tăng lớn nhất = toả nhiều nhiệt nhất.",
            "Use a thermometer to measure the temperature of the acid before adding the metal, then the highest temperature after; work out the temperature rise. The biggest rise = the most heat released."),
          why: T("Bài 8.4, ý 9: phản ứng toả nhiệt là một dấu hiệu. Mở rộng 8.3: đo nhiệt độ acid trước khi cho kim loại vào và nhiệt độ cao nhất sau đó; độ tăng nhiệt độ càng lớn thì nhiệt toả ra càng nhiều.",
            "Lesson 8.4, idea 9: heat being produced is a clue. Going further 8.3: measure the acid's temperature before adding the metal and the highest temperature afterwards; the bigger the temperature rise, the more heat released.") },
        scheme: [
          { pt: T("Đo nhiệt độ (bằng nhiệt kế) của acid lúc đầu, trước khi cho kim loại vào.", "Measures the temperature (with a thermometer) of the acid at the start, before adding the metal."), kw: ["before", "start", "initial", "trước khi", "ban đầu", "lúc đầu"] },
          { pt: T("Đo nhiệt độ cao nhất sau phản ứng / tính độ tăng nhiệt độ.", "Measures the highest temperature after the reaction / works out the temperature rise."), kw: ["highest", "maximum", "rise", "increase", "cao nhất", "độ tăng"] }
        ] }
    ] },
    { id: "C5", topic: T("Nguyên tố, hợp chất, hỗn hợp (mô hình hạt)", "Elements, compounds, mixtures (particle models)"),
      paper: T("Ảnh chụp đề thiếu ý (a); chỉ có ý (b) và (c).", "The photo misses part (a); only (b) and (c) are here."), items: [
      { id: "b", marks: 2, stim: [SVG(C5_MODEL, "Mô hình hạt của chất tạo thành khi nguyên tố X phản ứng với nguyên tố Z: hai loại nguyên tử (đậm và nhạt) xếp xen kẽ, sát nhau.", "Particle model of the substance made when element X reacts with element Z: two kinds of atom (dark and light) alternating, packed together.")],
        ask: T("X phản ứng với Z. Nhìn mô hình hạt của chất tạo thành: đó là hợp chất hay hỗn hợp? (giải thích trên giấy)", "X reacts with Z. Look at the particle model of the product: compound or mixture? (explain on paper)"),
        fields: [mc("", [T("hợp chất", "compound"), T("hỗn hợp", "mixture")], 0)],
        think: [T("Đề nói X PHẢN ỨNG với Z. Phản ứng hoá học tạo ra chất mới hay chỉ trộn lẫn?", "X REACTS with Z. Does a chemical reaction make a new substance or just mix?"),
          T("Trong hình, các nguyên tử khác loại có gắn chặt vào nhau thành từng hạt không? Câu giải thích nên nói đúng điều đó.", "In the picture, are atoms of different kinds joined together in each particle? Your explanation should say that.")],
        links: [L(2, "2.6", 6), L(2, "2.7", 3)],
        answer: { text: T("Hợp chất: trong mô hình, nguyên tử X và nguyên tử Z liên kết với nhau thành một chất mới.", "Compound: in the model the X atoms and Z atoms are bonded (joined) together, making a new substance."),
          why: T("Bài 2.6, ý 7: sơ đồ hạt có các nguyên tử khác loại liên kết với nhau là hợp chất. Trong hình, hai loại nguyên tử xếp xen kẽ, gắn sát nhau, và X đã phản ứng với Z (tạo chất mới) chứ không chỉ trộn lẫn.",
            "Lesson 2.6, idea 7: a particle diagram with different kinds of atom bonded together shows a compound. In the picture the two kinds of atom alternate and are joined, and X has reacted with Z (a new substance), not just mixed.") } },
      { id: "c", marks: 1, ask: T("Vẽ mô hình hạt của một hỗn hợp gồm hai nguyên tố X và Y.", "Draw a particle model of a mixture of elements X and Y."),
        think: [T("Nguyên tố: mỗi hạt chỉ gồm MỘT loại nguyên tử. Vậy cần mấy kiểu hạt cho hai nguyên tố?", "Element: each particle has only ONE kind of atom. How many kinds of particle for two elements?"),
          T("Hỗn hợp: các chất trộn lẫn nhưng KHÔNG liên kết với nhau. Vẽ hai kiểu hình tròn khác màu, xen kẽ, không dính vào nhau.", "Mixture: substances mixed but NOT joined. Draw two kinds of circle, mixed together, not touching as pairs.")],
        links: [L(2, "2.7", 3), L(2, "2.6", 6)],
        answer: { text: T("Hình vẽ trong một khung: các hình tròn của X (một màu) và các hình tròn của Y (màu khác) nằm xen lẫn nhau, mỗi hạt chỉ có một loại nguyên tử, không có hạt nào gồm X gắn với Y.",
            "A drawing in a box: circles for X (one colour) and circles for Y (another colour) mixed together; each particle has only one kind of atom, and no X is joined to a Y."),
          why: T("Bài 2.7, ý 4: trong hỗn hợp (mạt sắt + bột lưu huỳnh) mỗi chất vẫn giữ nguyên, không liên kết với chất kia. Bài 2.6, ý 7: nếu các nguyên tử khác loại liên kết với nhau thì đó là hợp chất — nên hình vẽ hỗn hợp KHÔNG được có X gắn với Y.",
            "Lesson 2.7, idea 4: in a mixture (iron filings + sulfur powder) each substance stays as it is, not joined to the other. Lesson 2.6, idea 7: different atoms bonded together make a compound — so a mixture drawing must NOT show X joined to Y.") },
        scheme: [
          { pt: T("Vẽ hai loại hạt khác nhau (hai màu/kí hiệu), trộn lẫn, mỗi hạt chỉ một loại nguyên tử, X không gắn với Y.", "Draws two kinds of particle (two colours/symbols) mixed together, each made of one kind of atom only, with no X joined to Y."), kw: ["two kinds", "different colour", "not joined", "separate", "hai loại", "không liên kết", "riêng"] }
        ] }
    ] },
    { id: "C6", topic: T("Chất chỉ thị vạn năng: nhận ra 4 dung dịch", "Universal indicator: identify four solutions"),
      stim: [TXT("Angelique có bốn chai dung dịch W, X, Y, Z đã mất nhãn. Bạn ấy thử mỗi dung dịch bằng chất chỉ thị vạn năng.", "Angelique has four bottles of solutions W, X, Y and Z that have lost their labels. She tests each one with Universal Indicator."),
        { type: "table", caption: T("Kết quả của Angelique", "Angelique's results"), head: [T("dung dịch", "solution"), T("màu khi thêm chất chỉ thị vạn năng", "colour when Universal Indicator added")],
          rows: [["W", COL.green], ["X", COL.yellow], ["Y", COL.purple], ["Z", COL.red]], rowHead: true }], items: [
      { id: "a", marks: 3, ask: T("Nối mỗi dung dịch W, X, Y, Z (theo màu chất chỉ thị trong bảng) với tên của nó.", "Match each solution W, X, Y, Z (from its indicator colour) to its name."),
        fields: [["W", 1], ["X", 2], ["Y", 0], ["Z", 3]].map(function (p) {
          return mc(p[0], [T("sodium hydroxide (kiềm mạnh)", "sodium hydroxide (strongly alkaline)"), T("nước cất (trung tính)", "distilled water (neutral)"),
            T("citric acid (acid yếu)", "citric acid (weakly acidic)"), T("hydrochloric acid (acid mạnh)", "hydrochloric acid (strongly acidic)")], p[1]);
        }),
        think: [T("Xếp các màu theo thứ tự trên thang chất chỉ thị vạn năng, từ đầu acid tới đầu kiềm.", "Put the colours in order along the universal indicator scale, from the acid end to the alkali end."),
          T("Màu ở giữa thang là trung tính; hai đầu thang là mạnh nhất; gần giữa là yếu.", "The middle colour is neutral; the two ends are the strongest; colours near the middle are weak.")],
        links: [X(8, "8.2"), L(5, "5.6", 6)],
        answer: { text: T("W (xanh lục) – nước cất; X (vàng) – citric acid; Y (tím) – sodium hydroxide; Z (đỏ) – hydrochloric acid.",
            "W (green) – distilled water; X (yellow) – citric acid; Y (purple) – sodium hydroxide; Z (red) – hydrochloric acid."),
          why: T("Mở rộng 8.2: thang màu chất chỉ thị vạn năng là đỏ (acid mạnh) → cam, vàng (acid yếu) → xanh lục (trung tính) → xanh lam (kiềm yếu) → tím (kiềm mạnh). Áp vào bảng: đỏ là acid mạnh, vàng là acid yếu, xanh lục là trung tính, tím là kiềm mạnh.",
            "Going further 8.2: the universal indicator scale is red (strong acid) → orange, yellow (weak acid) → green (neutral) → blue (weak alkali) → purple (strong alkali). Applied to the table: red = strong acid, yellow = weak acid, green = neutral, purple = strong alkali.") } }
    ] },
    { id: "C7", topic: T("Phân loại kim loại – phi kim theo tính chất", "Sorting metals and non-metals by property"),
      stim: [{ type: "table", caption: T("Thông tin Ahmed tìm được về sáu chất", "Information Ahmed finds about six substances"), head: [T("chất", "substance"), T("tính chất", "property")],
        rows: [["A", T("nhiệt độ sôi cao", "high boiling point")], ["B", T("nhiệt độ nóng chảy thấp", "low melting point")], ["C", T("là chất khí ở nhiệt độ phòng", "gas at room temperature")],
          ["D", T("sáng bóng", "shiny")], ["E", T("có từ tính", "magnetic")], ["F", T("dễ kéo sợi", "ductile")]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("Xếp mỗi chất (theo tính chất trong bảng) vào nhóm kim loại hay phi kim. (E – có từ tính – đã làm mẫu.)", "Sort each substance (by its property) into metal or non-metal. (E, magnetic, is done.)"),
        fields: [mc("A", METAL, 0), mc("B", METAL, 1), mc("C", METAL, 1), mc("D", METAL, 0), mc("F", METAL, 0)],
        think: [T("Với mỗi tính chất, hỏi: điều này thường đúng với kim loại hay phi kim (bài 5.1)?", "For each property ask: is this usually true of metals or of non-metals (lesson 5.1)?"),
          T("Thử nghĩ tới ví dụ quen thuộc: sắt, đồng (kim loại) và oxygen, lưu huỳnh (phi kim). Tính chất đó giống bên nào hơn?", "Think of examples: iron and copper (metals), oxygen and sulfur (non-metals). Which side does the property fit?")],
        links: [L(5, "5.1", 2), L(5, "5.1", 3), L(5, "5.1", 10), X(5, "5.1")],
        answer: { text: T("Kim loại: A (nhiệt độ sôi cao), D (sáng bóng), F (dễ kéo sợi). Phi kim: B (nhiệt độ nóng chảy thấp), C (chất khí ở nhiệt độ phòng).",
            "Metal: A (high boiling point), D (shiny), F (ductile). Non-metal: B (low melting point), C (gas at room temperature)."),
          why: T("Bài 5.1: kim loại sáng bóng (ý 2), dễ kéo sợi (ý 3), nhiệt độ sôi cao (ý 4); nhiều phi kim là chất khí (ý 11). Mở rộng 5.1: phần lớn phi kim có nhiệt độ nóng chảy thấp. So từng tính chất trong bảng với các ý này.",
            "Lesson 5.1: metals are shiny (idea 2), ductile (idea 3) and have high boiling points (idea 4); many non-metals are gases (idea 11). Going further 5.1: most non-metals have low melting points. Match each property in the table to these facts.") } }
    ] },
    { id: "C8", topic: T("Trộn hai dung dịch không màu", "Mixing two colourless solutions"),
      stim: [TXT("Jamila trộn hai dung dịch không màu.", "Jamila mixes two colourless solutions.")], items: [
      { id: "a", marks: 2, stim: [TXT("Hai dung dịch phản ứng tạo ra một chất rắn màu trắng. Chất rắn này không hoà vào nước vì nó là chất …(1)… . Chất rắn này được gọi là một …(2)… .",
          "The two solutions react to make a white solid. The solid made does not dissolve in water because it is …(1)… . This solid is called a …(2)… .")],
        ask: T("(i) Điền hai từ còn thiếu trong câu về chất rắn màu trắng.", "(i) Fill in the two missing words about the white solid."),
        fields: [txt("1", "insoluble", ["không tan", "not soluble", "insoluble in water"]), txt("2", "precipitate", ["kết tủa", "chất kết tủa", "a precipitate"])],
        think: [T("Có một tính từ khoa học cho chất rắn không hoà vào nước được — tìm nó trong mục Mở rộng bài 8.4.", "There is a science adjective for a solid that will not dissolve in water — find it in Going further, lesson 8.4."),
          T("Chất rắn sinh ra khi trộn hai dung dịch có tên riêng ở bài 8.4 ý 11.", "A solid formed when two solutions are mixed has its own name in lesson 8.4 idea 11.")],
        links: [L(8, "8.4", 10), X(8, "8.4")],
        answer: { text: T("(1) không tan (insoluble); (2) kết tủa (precipitate).", "(1) insoluble; (2) precipitate."),
          why: T("Mở rộng 8.4: kết tủa là chất rắn không tan trong nước. Bài 8.4, ý 11: chất rắn tạo thành khi trộn hai dung dịch là kết tủa. Chất rắn trắng của Jamila không hoà vào nước nên nó không tan, và nó là một kết tủa.",
            "Going further 8.4: a precipitate is an insoluble solid. Lesson 8.4, idea 11: a solid made when two solutions are mixed is a precipitate. Jamila's white solid does not dissolve, so it is insoluble, and it is a precipitate.") } },
      { id: "b", marks: 1, ask: T("(ii) Nêu một bằng chứng cho thấy đã có phản ứng.", "(ii) Describe one piece of evidence that a reaction takes place."),
        think: [T("Trước khi trộn có những gì? Sau khi trộn xuất hiện thứ gì MỚI mà trước đó không có?", "What was there before mixing? What NEW thing appears afterwards?")],
        links: [L(8, "8.4", 0), L(8, "8.4", 10)],
        answer: { text: T("Xuất hiện một chất rắn màu trắng (kết tủa) làm hỗn hợp vẩn đục — một chất mới.", "A white solid (a precipitate) appears and the mixture turns cloudy — a new substance has formed."),
          why: T("Bài 8.4, ý 1: phản ứng tạo ra sản phẩm mới, có dấu hiệu cho biết; ý 11: tạo thành kết tủa là một dấu hiệu. Hai dung dịch đều không màu, sau khi trộn lại có chất rắn trắng — đó là bằng chứng.",
            "Lesson 8.4, idea 1: a reaction makes new products and there are clues; idea 11: a precipitate forming is one clue. Both solutions were colourless; after mixing a white solid appears — that is the evidence.") },
        scheme: [
          { pt: T("Nêu: tạo thành chất rắn (trắng) / kết tủa / hỗn hợp vẩn đục.", "States: a (white) solid / precipitate forms / the mixture goes cloudy."), kw: ["precipitate", "white solid", "solid forms", "cloudy", "kết tủa", "chất rắn", "vẩn đục"] }
        ] }
    ] },
    { id: "C9", topic: T("Mô hình nguyên tử Rutherford", "The Rutherford model of the atom"),
      stim: [SVG(RUTHERFORD_SVG, "Mô hình Rutherford về cấu tạo nguyên tử: phần A ở giữa, các hạt B chạy trên quỹ đạo.", "The Rutherford model of the atom: part A at the centre, particles B on the orbits.")], items: [
      { id: "a", marks: 1, ask: T("Gọi tên phần A (ở giữa nguyên tử).", "Name part A (at the centre of the atom)."),
        fields: [txt("", "nucleus", ["the nucleus", "hạt nhân"])],
        think: [T("Phần nhỏ, đặc ở giữa chứa proton và neutron có tên gì (mục Mở rộng bài 2.5)?", "What is the small, dense centre holding protons and neutrons called (Going further, lesson 2.5)?")],
        links: [X(2, "2.5")],
        answer: { text: T("Hạt nhân (nucleus).", "The nucleus."),
          why: T("Mở rộng 2.5: mô hình Rutherford có hạt nhân rất nhỏ, đặc, mang điện dương ở tâm. Phần A nằm chính giữa hình nên là hạt nhân.",
            "Going further 2.5: Rutherford's model has a tiny, dense, positive nucleus at the centre. Part A is right at the centre of the picture, so it is the nucleus.") } },
      { id: "b", marks: 1, ask: T("Gọi tên hạt B (chấm nhỏ chạy trên quỹ đạo).", "Name particle B (the small dot on an orbit)."),
        fields: [txt("", "electron", ["electrons", "an electron", "êlectron"])],
        think: [T("Hạt nào chuyển động xung quanh phần giữa nguyên tử? Cũng chính hạt này chạy trong dây điện ở chương 9.", "Which particle moves around the centre of the atom? The same particle flows in wires in unit 9.")],
        links: [X(2, "2.5"), L(9, "9.1", 3)],
        answer: { text: T("Hạt B là electron", "B is an electron"),
          why: T("Mở rộng 2.5: trong mô hình Rutherford các electron chuyển động quanh hạt nhân. Hạt B là chấm nhỏ trên quỹ đạo quanh tâm nên là electron (bài 9.1, ý 4: electron là hạt nhỏ có trong nguyên tử).",
            "Going further 2.5: in Rutherford's model electrons move around the nucleus. Particle B is the small dot on an orbit, so it is an electron (lesson 9.1, idea 4: an electron is a smaller particle in an atom).") } },
      { id: "c", marks: 1, ask: T("Hạt B mang điện tích gì?", "What is the charge on particle B?"),
        fields: [mc("", [T("dương (+)", "positive (+)"), T("không mang điện (0)", "no charge (0)"), T("âm (−)", "negative (−)")], 2)],
        think: [T("Hạt B chính là hạt nào? Tìm điện tích của nó ở bài 9.1 ý 7.", "Which particle is B? Look up its charge in lesson 9.1 idea 7.")],
        links: [L(9, "9.1", 6), X(2, "2.5")],
        answer: { text: T("Âm (−), điện tích −1.", "Negative (−), a charge of −1."),
          why: T("Bài 9.1, ý 7: electron mang điện tích âm; Mở rộng 2.5: electron có điện tích −1. B là electron nên mang điện âm.",
            "Lesson 9.1, idea 7: electrons have a negative charge; Going further 2.5: an electron's charge is −1. B is an electron, so it is negative.") } }
    ] },
    { id: "C10", topic: T("Bột kim loại với acid: thu khí bằng xi lanh", "Metal powders with acid: gas syringe"),
      stim: [TXT("Carlos khảo sát phản ứng của các bột kim loại với hydrochloric acid loãng. Bạn ấy đo thời gian để thu được 100 cm³ khí hydrogen trong xi lanh thu khí. Bạn ấy làm bốn thí nghiệm, mỗi lần dùng một bột kim loại khác nhau.",
          "Carlos investigates the reaction of metal powders with dilute hydrochloric acid. He measures the time it takes to collect 100 cm³ of hydrogen in the gas syringe. He does four experiments, using a different metal powder each time."),
        SVG(SYRINGE_SVG, "Dụng cụ của Carlos: bình tam giác chứa acid loãng và bột kim loại, nối bằng ống dẫn với xi lanh thu khí có vạch 20–100 cm³.", "Carlos's equipment: a conical flask of dilute acid and metal powder, joined by a tube to a gas syringe marked 20–100 cm³."),
        SVG(BAR_SVG, "Biểu đồ cột: thời gian (giây) để thu 100 cm³ hydrogen với mỗi bột kim loại; trục dọc 0–70 giây, vạch lưới mỗi 5 giây.", "Bar chart: time in seconds to collect 100 cm³ of hydrogen for each metal powder; vertical axis 0–70 s, grid lines every 5 s.")], items: [
      { id: "a", marks: 2, ask: T("Nêu hai cách Carlos làm cho thí nghiệm công bằng.", "Describe two ways Carlos makes his experiments fair."),
        think: [T("Chỉ loại kim loại được thay đổi. Liệt kê mọi thứ khác có thể làm khí sinh ra nhanh hay chậm hơn.", "Only the metal changes. List everything else that could make the gas come faster or slower."),
          T("Nghĩ về acid (bao nhiêu? đặc hay loãng?), về bột kim loại (bao nhiêu? to hay mịn?) và về nhiệt độ.", "Think about the acid (how much? how strong?), the metal powder (how much? how fine?) and the temperature.")],
        links: [L(8, "8.3", 4), X(8, "8.3")],
        answer: { text: T("Dùng cùng thể tích (và cùng nồng độ) hydrochloric acid; dùng cùng khối lượng bột kim loại. (Cũng được: cùng nhiệt độ, kim loại đều ở dạng bột cùng độ mịn.)",
            "Use the same volume (and concentration) of hydrochloric acid; use the same mass of metal powder. (Also: same temperature, all metals as powder of the same fineness.)"),
          why: T("Mở rộng 8.3: để thí nghiệm công bằng chỉ thay đổi loại kim loại; giữ nguyên thể tích và nồng độ acid, khối lượng kim loại, dạng kim loại và nhiệt độ. Carlos chỉ đổi bột kim loại, nên mọi thứ khác phải giữ như nhau.",
            "Going further 8.3: for a fair test change only the type of metal; keep the volume and concentration of acid, the mass of metal, the form of the metal and the temperature the same. Carlos changes only the metal powder, so everything else stays the same.") },
        scheme: [
          { pt: T("Cùng thể tích acid.", "Same volume of acid."), kw: ["same volume", "volume of acid", "amount of acid", "thể tích", "lượng acid"] },
          { pt: T("Cùng nồng độ (độ mạnh) của acid.", "Same concentration (strength) of acid."), kw: ["concentration", "strength", "nồng độ", "độ mạnh"] },
          { pt: T("Cùng khối lượng bột kim loại.", "Same mass of metal powder."), kw: ["mass", "same amount of metal", "khối lượng", "lượng kim loại", "lượng bột"] },
          { pt: T("Cùng nhiệt độ.", "Same temperature."), kw: ["temperature", "nhiệt độ"] },
          { pt: T("Kim loại cùng dạng / cùng độ mịn (kích thước hạt).", "Metal in the same form / same particle size."), kw: ["particle size", "same size", "fineness", "độ mịn", "kích thước", "cùng dạng"] }
        ] },
      { id: "b", marks: 1, ask: T("(b)(i) Theo biểu đồ, sắt cần bao nhiêu giây để thu được 100 cm³ hydrogen?", "(b)(i) From the bar chart, how many seconds does iron take to collect 100 cm³ of hydrogen?"),
        think: [T("Tìm cột 'iron', dóng ngang từ đỉnh cột sang trục dọc.", "Find the iron bar and read across from its top to the vertical axis."),
          T("Mỗi ô nhỏ trên trục dọc ứng với bao nhiêu giây? Đếm ô cẩn thận từ vạch gần nhất.", "How many seconds is one small square on the vertical axis? Count squares from the nearest labelled line.")],
        links: [X(8, "8.3")],
        answer: { text: T("65 giây.", "65 seconds."),
          why: T("Mở rộng 8.3: đo thời gian để thu được một thể tích khí cố định trong xi lanh. Trên biểu đồ, đỉnh cột 'iron' nằm giữa vạch 60 và 70, đúng ở mức 65 (hình vẽ lại ở đây có vạch lưới mỗi 5 giây; trên đề mỗi ô nhỏ là 1 giây, đếm 5 ô trên vạch 60).",
            "Going further 8.3: time how long it takes to collect a fixed volume of gas in the syringe. On the chart, the top of the iron bar is halfway between 60 and 70, at 65 (the chart redrawn here has a grid line every 5 s; on the paper each small square is 1 s, so count 5 squares above the 60 line).") },
        scheme: [
          { pt: T("Đọc đúng 65 giây.", "Reads 65 s correctly."), kw: ["65"] }
        ] },
      { id: "c", marks: 1, stimShows: true, ask: T("(b)(ii) Kim loại nào phản ứng với acid nhanh nhất?", "(b)(ii) Which metal reacts fastest with the acid?"),
        fields: [txt("", "calcium", ["ca", "canxi", "calci"])],
        think: [T("Thời gian thu đủ khí càng ngắn thì phản ứng càng nhanh hay càng chậm?", "The shorter the time to collect the gas, is the reaction faster or slower?"),
          T("Vậy em tìm cột cao nhất hay cột thấp nhất?", "So do you look for the tallest bar or the shortest?")],
        links: [X(8, "8.3")],
        answer: { text: T("Calcium — cột thấp nhất (chỉ 5 giây).", "Calcium — it has the shortest bar (only 5 s)."),
          why: T("Mở rộng 8.3: thời gian thu khí càng ngắn thì phản ứng càng nhanh. Trên biểu đồ, cột calcium thấp nhất (5 giây), ngắn hơn magnesium (10 s), zinc (55 s) và iron (65 s).",
            "Going further 8.3: the shorter the time to collect the gas, the faster the reaction. On the chart the calcium bar is the shortest (5 s), less than magnesium (10 s), zinc (55 s) and iron (65 s).") } },
      { id: "d", marks: 1, stim: [TXT("Kẽm (zinc) phản ứng với hydrochloric acid loãng. Sản phẩm tạo thành là zinc chloride và hydrogen.", "Zinc reacts with dilute hydrochloric acid. Zinc chloride and hydrogen are made.")],
        ask: T("(c) Viết phương trình chữ cho phản ứng của kẽm với hydrochloric acid.", "(c) Write a word equation for zinc reacting with dilute hydrochloric acid."),
        think: [T("Mẫu chung: kim loại + acid → muối + khí. Đề đã cho tên hai sản phẩm.", "Pattern: metal + acid → salt + gas. The paper gives both products."),
          T("Chất phản ứng ở bên trái mũi tên, sản phẩm ở bên phải, nối bằng dấu +.", "Reactants on the left of the arrow, products on the right, joined with +.")],
        links: [L(8, "8.1", 9), L(8, "8.1", 3), X(8, "8.1")],
        answer: { text: T("zinc + hydrochloric acid → zinc chloride + hydrogen", "zinc + hydrochloric acid → zinc chloride + hydrogen"),
          why: T("Bài 8.1, ý 4: chất phản ứng biến thành sản phẩm; Mở rộng 8.1: kim loại + acid → muối + hydrogen (ví dụ chính là kẽm). Chất phản ứng là kẽm và hydrochloric acid (bên trái), sản phẩm đề cho là zinc chloride và hydrogen (bên phải).",
            "Lesson 8.1, idea 4: reactants change into products; Going further 8.1: metal + acid → salt + hydrogen (its example is zinc). The reactants zinc and hydrochloric acid go on the left, the products given, zinc chloride and hydrogen, on the right.") },
        scheme: [
          { pt: T("Viết đúng chất phản ứng (zinc + hydrochloric acid) bên trái và sản phẩm (zinc chloride + hydrogen) bên phải mũi tên.", "Writes the reactants (zinc + hydrochloric acid) on the left and the products (zinc chloride + hydrogen) on the right of the arrow."), kw: ["zinc hydrochloric", "zinc chloride hydrogen", "kẽm hydrochloric"] }
        ] }
    ] },
    { id: "C11", topic: T("Dùng ba chất chỉ thị để phân loại chất", "Sorting substances with three indicators"),
      stim: [TXT("Pierre và Blessy thử năm chất A, B, C, D, E bằng ba chất chỉ thị: quỳ xanh (blue litmus), methyl orange và thymolphthalein. Họ dùng bảng thông tin sau để xếp các chất vào nhóm acid, trung tính hay kiềm.",
          "Pierre and Blessy test five substances, A, B, C, D and E, with three indicators: blue litmus, methyl orange and thymolphthalein. They use this information to sort the substances into acidic, neutral or alkaline."),
        { type: "table", caption: T("Màu của từng chất chỉ thị", "Colour of each indicator"), head: [T("chất chỉ thị", "indicator"), T("acid", "acidic"), T("trung tính", "neutral"), T("kiềm", "alkaline")],
          rows: [["blue litmus", COL.red, COL.blue, COL.blue], ["methyl orange", COL.red, COL.yellow, COL.yellow], ["thymolphthalein", COL.none, COL.none, COL.blue]], rowHead: true },
        { type: "table", caption: T("Kết quả của họ (màu với từng chất)", "Their results (colour with each substance)"), head: [T("chất chỉ thị", "indicator"), "A", "B", "C", "D", "E"],
          rows: [["blue litmus", COL.blue, COL.red, COL.blue, COL.blue, COL.red], ["methyl orange", COL.yellow, COL.red, COL.yellow, COL.yellow, COL.red],
            ["thymolphthalein", COL.blue, COL.none, COL.blue, COL.none, COL.none]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("Dựa vào bảng màu của ba chất chỉ thị, xếp mỗi chất A–E vào nhóm acid, trung tính hay kiềm.", "Use the three indicator colours to sort substances A–E into acidic, neutral or alkaline."),
        fields: [mc("A", ACN, 2), mc("B", ACN, 0), mc("C", ACN, 2), mc("D", ACN, 1), mc("E", ACN, 0)],
        think: [T("Với mỗi chất, đọc cả BA màu của nó rồi so với bảng thông tin: cột nào (acid, trung tính, kiềm) khớp cả ba?", "For each substance read all THREE colours and compare with the information table: which column matches all three?"),
          T("Có chất chỉ thị không phân biệt được trung tính với kiềm (cho cùng một màu). Khi đó chất chỉ thị thứ ba quyết định.", "Some indicators give the same colour for neutral and alkaline. Then the third indicator decides.")],
        links: [X(5, "5.6"), L(5, "5.6", 2)],
        answer: { text: T("A: kiềm; B: acid; C: kiềm; D: trung tính; E: acid.", "A: alkaline; B: acidic; C: alkaline; D: neutral; E: acidic."),
          why: T("Mở rộng 5.6: quỳ xanh hoá đỏ và methyl da cam đỏ → acid; thymolphthalein xanh lam → kiềm; không chất chỉ thị nào báo acid hay kiềm → trung tính. Áp vào kết quả: B và E (đỏ, đỏ) là acid; A và C (thymolphthalein xanh lam) là kiềm; D (xanh, vàng, không màu) là trung tính.",
            "Going further 5.6: blue litmus turns red and methyl orange is red → acid; thymolphthalein blue → alkali; no indicator shows acid or alkali → neutral. In the results: B and E (red, red) are acidic; A and C (thymolphthalein blue) are alkaline; D (blue, yellow, colourless) is neutral.") } }
    ] },
    { id: "C12", topic: T("Mô hình hạt V–Z; thử khí CO₂ và H₂", "Particle models V–Z; tests for CO₂ and H₂"),
      stim: [SVG(C12_SVG, "Mô hình hạt của năm chất V, W, X, Y, Z. Vòng tròn trắng, xám nhạt và xám đậm là các loại nguyên tử khác nhau; các vòng chạm nhau là nguyên tử liên kết với nhau.", "Particle models of five substances V, W, X, Y and Z. White, light grey and dark grey circles are different kinds of atom; touching circles are atoms joined together.")], items: [
      { id: "a", marks: 4, stim: [{ type: "table", caption: T("Bảng để đánh dấu (✓) — một ô đã làm mẫu", "Table to tick (✓) — one has been done for you"), head: [T("mô tả", "description"), "V", "W", "X", "Y", "Z"],
          rows: [[T("một hợp chất", "one compound"), "", "", "", "", ""], [T("một nguyên tố", "one element"), "", "✓", "", "", ""], [T("hỗn hợp hai nguyên tố", "mixture of two elements"), "", "", "", "", ""],
            [T("hỗn hợp một hợp chất và một nguyên tố", "a mixture of a compound and an element"), "", "", "", "", ""], [T("hỗn hợp hai hợp chất", "mixture of two compounds"), "", "", "", "", ""]], rowHead: true }],
        ask: T("Đánh dấu mô hình hạt (V, W, X, Y, Z) ứng với từng mô tả trong bảng (W – một nguyên tố – đã làm mẫu).", "Tick which particle model (V–Z) matches each description (W, one element, is done)."),
        think: [T("Với mỗi hộp hỏi hai câu: (1) Có mấy KIỂU hạt khác nhau? (2) Mỗi kiểu hạt gồm một loại nguyên tử, hay nhiều loại gắn với nhau?", "For each box ask: (1) How many KINDS of particle? (2) Is each kind one type of atom, or different atoms joined?"),
          T("Một kiểu hạt → chất tinh khiết (nguyên tố hoặc hợp chất). Từ hai kiểu hạt trở lên → hỗn hợp; rồi xét từng kiểu là nguyên tố hay hợp chất.", "One kind of particle → a pure substance (element or compound). Two or more kinds → a mixture; then decide whether each kind is an element or a compound.")],
        links: [L(2, "2.6", 6), L(2, "2.7", 5), L(2, "2.7", 8)],
        answer: { text: T("Một hợp chất: Z. Một nguyên tố: W (mẫu). Hỗn hợp hai nguyên tố: V. Hỗn hợp một hợp chất và một nguyên tố: X. Hỗn hợp hai hợp chất: Y.",
            "One compound: Z. One element: W (done). Mixture of two elements: V. Mixture of a compound and an element: X. Mixture of two compounds: Y."),
          why: T("Bài 2.6, ý 7: các nguyên tử khác loại liên kết với nhau là hợp chất; bài 2.7, ý 6: hỗn hợp có nhiều loại hạt trộn lẫn. Z chỉ có một kiểu hạt gồm nguyên tử khác loại gắn nhau → một hợp chất; V có hai kiểu nguyên tử đứng riêng → hai nguyên tố; X có hạt ghép nhiều loại nguyên tử cùng các nguyên tử xám đứng riêng → hợp chất + nguyên tố; Y có hai kiểu hạt ghép khác nhau → hai hợp chất.",
            "Lesson 2.6, idea 7: different atoms bonded together make a compound; lesson 2.7, idea 6: a mixture has different kinds of particle mixed. Z has one kind of particle made of different atoms joined → one compound; V has two kinds of single atom → two elements; X has joined particles plus single grey atoms → a compound and an element; Y has two different kinds of joined particle → two compounds.") },
        scheme: [
          { pt: T("Một hợp chất: Z.", "One compound: Z."), kw: ["compound z", "z compound", "z is a compound", "hợp chất z", "z hợp chất", "z là hợp chất"] },
          { pt: T("Hỗn hợp hai nguyên tố: V.", "Mixture of two elements: V."), kw: ["two elements v", "v mixture of two elements", "v two elements", "hai nguyên tố v", "v hỗn hợp hai nguyên tố", "v hai nguyên tố"] },
          { pt: T("Hỗn hợp một hợp chất và một nguyên tố: X.", "Mixture of a compound and an element: X."), kw: ["and an element x", "x mixture of a compound", "x compound and element", "và một nguyên tố x","x hỗn hợp một hợp chất"] },
          { pt: T("Hỗn hợp hai hợp chất: Y.", "Mixture of two compounds: Y."), kw: ["two compounds y", "y mixture of two compounds", "y two compounds", "hai hợp chất y", "y hỗn hợp hai hợp chất", "y hai hợp chất"] }
        ] },
      { id: "b", marks: 2, ask: T("Mô tả cách thử khí carbon dioxide và kết quả khi có khí đó.", "Describe the test for carbon dioxide and the result if it is there."),
        think: [T("Sục khí vào một chất lỏng trong suốt. Chất lỏng nào, và nó thay đổi ra sao?", "Bubble the gas through a clear liquid. Which liquid, and how does it change?")],
        links: [L(8, "8.4", 2), L(8, "8.4", 4)],
        answer: { text: T("Sục khí vào nước vôi trong (limewater). Nếu có carbon dioxide, nước vôi trong hoá vẩn đục (trắng đục như sữa).", "Bubble the gas through limewater. If carbon dioxide is present, the limewater turns cloudy (milky)."),
          why: T("Bài 8.4, ý 3: carbon dioxide làm nước vôi trong hoá vẩn đục; ý 5: thử carbon dioxide bằng nước vôi trong. Câu trả lời cần cả cách thử (nước vôi trong) và kết quả (vẩn đục).",
            "Lesson 8.4, idea 3: carbon dioxide turns limewater cloudy; idea 5: test carbon dioxide with limewater. The answer needs both the test (limewater) and the result (cloudy).") },
        scheme: [
          { pt: T("Sục / dẫn khí qua nước vôi trong.", "Bubbles the gas through limewater."), kw: ["limewater", "lime water", "nước vôi"] },
          { pt: T("Nước vôi trong hoá vẩn đục / trắng đục.", "The limewater turns cloudy / milky."), kw: ["cloudy", "milky", "vẩn đục", "đục"] }
        ] },
      { id: "c", marks: 2, ask: T("Mô tả cách thử khí hydrogen và kết quả khi có khí đó.", "Describe the test for hydrogen and the result if it is there."),
        think: [T("Đưa vật gì lại gần miệng ống nghiệm? Nó đang cháy hay chỉ còn tàn đỏ? Em nghe thấy gì?", "What do you hold at the mouth of the tube? Is it burning or just glowing? What do you hear?")],
        links: [L(8, "8.1", 10)],
        answer: { text: T("Đưa que đóm đang cháy lại gần miệng ống nghiệm. Nếu có hydrogen sẽ nghe tiếng nổ «pốp» nhỏ.", "Hold a lighted splint at the mouth of the test tube. If hydrogen is there, it burns with a squeaky pop."),
          why: T("Bài 8.1, ý 11: thử khí hydrogen bằng que đóm đang cháy — hydrogen cháy với tiếng nổ «pốp» nhỏ. Lưu ý: que đóm còn tàn đỏ là để thử oxygen, không phải hydrogen.",
            "Lesson 8.1, idea 11: test for hydrogen with a lighted splint — hydrogen burns with a squeaky pop. Note: a glowing splint is the test for oxygen, not hydrogen.") },
        scheme: [
          { pt: T("Đưa que đóm ĐANG CHÁY tới miệng ống nghiệm.", "Holds a LIGHTED (burning) splint at the mouth of the tube."), kw: ["lighted splint", "lit splint", "burning splint", "lighted", "que đóm đang cháy", "đang cháy"] },
          { pt: T("Nghe tiếng nổ «pốp» nhỏ.", "Hears a squeaky pop."), kw: ["squeaky pop", "pop", "tiếng nổ", "nổ"] }
        ] }
    ] },
    { id: "C13", topic: T("Nhiệt phân copper carbonate", "Heating copper carbonate"),
      stim: [TXT("Copper carbonate là một chất rắn màu xanh lục. Khi đun nóng copper carbonate, tạo thành một chất rắn màu đen tên là copper oxide. Khí carbon dioxide cũng được tạo thành.",
        "Copper carbonate is a green solid. When copper carbonate is heated, a black solid called copper oxide is made. Carbon dioxide is also made.")], items: [
      { id: "a", marks: 1, ask: T("Viết tên chất phản ứng và các sản phẩm của phản ứng này.", "Write down the reactant and the products of this reaction."),
        think: [T("Chất có từ trước khi đun là chất phản ứng; các chất mới tạo thành là sản phẩm. Đề đã nêu đủ tên — chỉ cần xếp đúng chỗ.", "The substance there before heating is the reactant; the new substances are the products. The paper names them all — just sort them.")],
        links: [L(8, "8.1", 3), X(8, "8.1")],
        answer: { text: T("Chất phản ứng: copper carbonate. Sản phẩm: copper oxide và carbon dioxide.", "Reactant: copper carbonate. Products: copper oxide and carbon dioxide."),
          why: T("Bài 8.1, ý 4: chất phản ứng biến thành sản phẩm. Mở rộng 8.1: phản ứng phân huỷ do nhiệt này có một chất phản ứng (copper carbonate) và hai sản phẩm (copper oxide, carbon dioxide). Chất có trước khi đun là chất phản ứng; hai chất mới là sản phẩm.",
            "Lesson 8.1, idea 4: reactants change into products. Going further 8.1: this thermal decomposition has one reactant (copper carbonate) and two products (copper oxide and carbon dioxide). The substance there before heating is the reactant; the two new ones are the products.") },
        scheme: [
          { pt: T("Chất phản ứng là copper carbonate; sản phẩm là copper oxide và carbon dioxide (cần đúng cả ba).", "Reactant copper carbonate; products copper oxide and carbon dioxide (all three right)."), kw: ["reactant copper carbonate", "reactant is copper carbonate", "products copper oxide", "chất phản ứng copper carbonate", "sản phẩm copper oxide"] }
        ] },
      { id: "b", marks: 2, ask: T("Nêu hai quan sát cho thấy có phản ứng hoá học khi đun copper carbonate.", "Write down two observations that show a chemical reaction when copper carbonate is heated."),
        think: [T("So sánh màu chất rắn trước và sau khi đun.", "Compare the colour of the solid before and after heating."),
          T("Có một khí thoát ra. Làm thế nào để 'thấy' được khí không màu đó?", "A gas is given off. How could you 'see' a colourless gas?")],
        links: [L(8, "8.4", 7), X(8, "8.1")],
        answer: { text: T("Chất rắn đổi màu từ xanh lục sang đen. Có khí thoát ra làm nước vôi trong vẩn đục.", "The solid changes colour from green to black. A gas is given off that turns limewater cloudy."),
          why: T("Bài 8.4, ý 8: đổi màu là một dấu hiệu phản ứng. Mở rộng 8.1: khi đun copper carbonate, chất rắn chuyển từ xanh lục sang đen và có khí thoát ra làm nước vôi trong vẩn đục.",
            "Lesson 8.4, idea 8: a colour change is a clue. Going further 8.1: when copper carbonate is heated, the solid turns from green to black and a gas is given off that turns limewater cloudy.") },
        scheme: [
          { pt: T("Chất rắn đổi màu từ xanh lục sang đen.", "The solid changes from green to black."), kw: ["black", "green to black", "colour change", "đen", "đổi màu"] },
          { pt: T("Có khí thoát ra (sủi bọt / làm nước vôi trong vẩn đục).", "A gas is given off (bubbles / turns limewater cloudy)."), kw: ["gas is given off", "gas given off", "gas is produced", "bubbles", "limewater", "khí thoát", "nước vôi", "vẩn đục"] }
        ] },
      { id: "c", marks: 1, ask: T("Dùng hoá chất nào để thử khí carbon dioxide?", "Which chemical is used to test for carbon dioxide?"),
        fields: [txt("", "limewater", ["lime water", "nước vôi trong", "nước vôi", "calcium hydroxide", "calcium hydroxide solution"])],
        think: [T("Ở bài 8.4 ý 3, khí từ bột nở và giấm được kiểm tra bằng chất lỏng nào? Nó chuyển thành màu gì?", "In lesson 8.4 idea 3, which liquid tests the gas from baking soda and vinegar? What does it turn?")],
        links: [L(8, "8.4", 2)],
        answer: { text: T("Nước vôi trong (limewater).", "Limewater."),
          why: T("Bài 8.4, ý 3: carbon dioxide làm nước vôi trong hoá vẩn đục — đó là phép thử carbon dioxide.",
            "Lesson 8.4, idea 3: carbon dioxide turns limewater cloudy — that is the test for carbon dioxide.") } }
    ] },
    { id: "C14", topic: T("Mô hình cấu tạo Trái Đất bằng đất nặn", "A clay model of the Earth's structure"),
      stim: [TXT("Blessy làm mô hình cấu tạo Trái Đất bằng đất nặn nhiều màu, cắt bớt một phần để thấy các lớp bên trong.", "Blessy makes a model of the structure of the Earth using coloured modelling clay, cut open to show the layers inside."),
        SVG(EARTH_SVG, "Mô hình Trái Đất bằng đất nặn bổ đôi, có nhãn ba lớp: crust, mantle, core.", "The clay Earth model cut open, with three labelled layers: crust, mantle, core.")], items: [
      { id: "a", marks: 2, ask: T("Nêu hai điểm mạnh của mô hình này khi dùng để biểu diễn cấu tạo Trái Đất.", "Write down two strengths of this model for showing the Earth's structure."),
        think: [T("Mô hình cho em THẤY điều gì về bên trong Trái Đất mà ngoài đời không nhìn được?", "What does the model let you SEE inside the Earth that you could never see for real?"),
          T("Nghĩ về: các lớp, thứ tự của chúng, độ dày tương đối, dễ cầm và dễ quan sát.", "Think about: the layers, their order, their relative thickness, easy to hold and look at.")],
        links: [L(6, "6.3", 1), L(6, "6.3", 2), L(6, "6.3", 3), X(6, "6.3")],
        answer: { text: T("Mô hình cho thấy rõ ba lớp (vỏ, manti, lõi) và thứ tự của chúng; cho thấy gần đúng độ dày tương đối của mỗi lớp. (Cũng được: dễ cầm, dễ quan sát bên trong.)",
            "It clearly shows the three layers (crust, mantle, core) and their order; it shows roughly how thick each layer is. (Also: easy to handle and to see inside.)"),
          why: T("Bài 6.3, ý 2–4: Trái Đất có vỏ, manti và lõi theo thứ tự từ ngoài vào trong. Mở rộng 6.3: điểm mạnh của mô hình đất nặn cắt đôi là thấy rõ các lớp và thứ tự, thấy gần đúng độ dày mỗi lớp, dễ cầm và quan sát.",
            "Lesson 6.3, ideas 2–4: the Earth has a crust, mantle and core, from outside to centre. Going further 6.3: the strengths of a cut-open clay model are that it clearly shows the layers and their order, roughly how thick each is, and it is easy to handle and look at.") },
        scheme: [
          { pt: T("Cho thấy các lớp (vỏ, manti, lõi).", "Shows the layers (crust, mantle, core)."), kw: ["layers", "three layers", "các lớp", "ba lớp"] },
          { pt: T("Cho thấy thứ tự các lớp.", "Shows the order of the layers."), kw: ["order", "thứ tự"] },
          { pt: T("Cho thấy độ dày tương đối của các lớp.", "Shows the relative thickness of the layers."), kw: ["thickness", "how thick", "độ dày", "dày"] },
          { pt: T("Dễ cầm / dễ nhìn thấy bên trong (điều không làm được với Trái Đất thật).", "Easy to handle / lets you see inside (impossible with the real Earth)."), kw: ["easy to handle", "see inside", "hold", "dễ cầm", "quan sát", "nhìn thấy bên trong"] }
        ] },
      { id: "b", marks: 3, ask: T("Nêu ba hạn chế của mô hình này.", "Write down three limitations of this model."),
        think: [T("So mô hình với Trái Đất thật: kích thước? vật liệu? nhiệt độ?", "Compare the model with the real Earth: size? materials? temperature?"),
          T("Lớp nào ngoài đời là đá nóng chảy hay kim loại lỏng — đất nặn có thể hiện được không? Còn các mảng kiến tạo và chuyển động?", "Which layers are really molten rock or liquid metal — can clay show that? What about tectonic plates and movement?")],
        links: [L(6, "6.3", 2), L(6, "6.3", 3), X(6, "6.3"), L(1, "1.1", 6)],
        answer: { text: T("Không đúng kích thước/tỉ lệ thật; sai vật liệu và nhiệt độ (đất nặn không phải đá và kim loại nóng); đất nặn rắn nên không thể hiện được đá manti nóng, mềm và chảy được, cũng như lõi ngoài ở thể lỏng. (Cũng được: không cho thấy các mảng kiến tạo và chuyển động của chúng.)",
            "It is not the real size or scale; wrong materials and temperatures (clay is not hot rock and metal); the solid clay cannot show that the hot mantle rock can flow or that the outer core is liquid. (Also: it does not show the tectonic plates or their movement.)"),
          why: T("Bài 6.3, ý 3–4: manti là đá rất nóng có thể chảy, lõi ngoài nóng chảy (Mở rộng 6.3: thực ra phần lớn manti là đá rắn rất nóng, mềm, chảy cực chậm). Mở rộng 6.3: hạn chế của mô hình đất nặn là không đúng kích thước và tỉ lệ, sai vật liệu và nhiệt độ, không thể hiện phần nóng chảy, không có mảng kiến tạo và chuyển động. So từng điều đó với mô hình của Blessy.",
            "Lesson 6.3, ideas 3–4: the mantle is very hot rock that can flow and the outer core is molten (Going further 6.3: in fact most of the mantle is very hot, soft solid rock that flows extremely slowly). Going further 6.3: the clay model's limitations are wrong size and scale, wrong materials and temperatures, no molten parts, no tectonic plates or movement. Check each against Blessy's model.") },
        scheme: [
          { pt: T("Không đúng kích thước / tỉ lệ thật.", "Not the real size / scale."), kw: ["size", "scale", "smaller", "kích thước", "tỉ lệ", "nhỏ hơn"] },
          { pt: T("Sai vật liệu (đất nặn không phải đá, kim loại).", "Wrong materials (clay, not rock and metal)."), kw: ["material", "not rock", "vật liệu", "không phải đá"] },
          { pt: T("Không thể hiện nhiệt độ thật (lõi rất nóng).", "Does not show the real temperature (the core is very hot)."), kw: ["temperature", "hot", "heat", "nhiệt độ", "nóng"] },
          { pt: T("Đất nặn rắn, không thể hiện manti / lõi ngoài nóng chảy, chảy được.", "Solid clay cannot show the molten (flowing) mantle / outer core."), kw: ["molten", "liquid", "flow", "nóng chảy", "lỏng", "chảy"] },
          { pt: T("Không cho thấy mảng kiến tạo và chuyển động của chúng.", "Does not show tectonic plates or their movement."), kw: ["plates", "tectonic", "movement", "mảng", "kiến tạo", "chuyển động"] }
        ] }
    ] },
    { id: "C15", topic: T("Vòng tuần hoàn của nước", "The water cycle"), items: [
      { id: "a", marks: 4, stim: [TXT("Nhiệt từ Mặt Trời làm nước ở biển, sông và hồ …(1)… . Mây hình thành khi hơi nước trong không khí …(2)… . Nước rơi xuống dưới dạng mưa được gọi là …(3)… . Một phần nước này thấm vào bên dưới bề mặt Trái Đất. Nước này được gọi là …(4)… .",
          "Heat from the Sun causes water in seas, rivers and lakes to …(1)… . Clouds form when water vapour in the air …(2)… . Water falling as rain is called …(3)… . Some of this water filters into the Earth's surface. This water is called …(4)… .")],
        ask: T("Điền bốn chỗ trống trong các câu về vòng tuần hoàn của nước.", "Complete the four gaps in the sentences about the water cycle."),
        fields: [txt("1", "evaporate", ["evaporates", "evaporation", "bay hơi"]), txt("2", "condenses", ["condense", "condensation", "ngưng tụ"]),
          txt("3", "precipitation", ["giáng thủy", "giáng thuỷ"]), txt("4", "groundwater", ["ground water", "nước ngầm"])],
        think: [T("Với từng câu hỏi: nước đang chuyển từ thể nào sang thể nào, hay đang đi đâu?", "For each sentence ask: is water changing state (from what to what), or moving somewhere?"),
          T("Chỗ trống 3 không chỉ là 'mưa': nó là tên chung cho mưa, tuyết, mưa đá… rơi xuống. Chỗ 4: nước thấm VÀO trong đất và đá.", "Gap 3 is not just 'rain': it is the general word for rain, snow, hail… falling. Gap 4: water that soaks INTO soil and rock.")],
        links: [L(2, "2.4", 2), L(2, "2.4", 3), L(2, "2.4", 4), L(2, "2.4", 6)],
        answer: { text: T("(1) evaporate (bay hơi); (2) condenses (ngưng tụ); (3) precipitation (giáng thuỷ); (4) groundwater (nước ngầm).",
            "(1) evaporate; (2) condenses; (3) precipitation; (4) groundwater."),
          why: T("Bài 2.4: năng lượng Mặt Trời làm nước bay hơi (ý 3); hơi nước lạnh đi và ngưng tụ thành mây (ý 4); mưa, tuyết, mưa đá rơi xuống gọi là giáng thuỷ (ý 5); nước thấm vào đất và đá là nước ngầm (ý 7). Mỗi chỗ trống ứng đúng một bước theo thứ tự đó.",
            "Lesson 2.4: the Sun's energy makes water evaporate (idea 3); water vapour cools and condenses into clouds (idea 4); rain, snow and hail falling is precipitation (idea 5); water soaking into soil and rock is groundwater (idea 7). Each gap is one step, in that order.") } }
    ] }
  ] });
})();

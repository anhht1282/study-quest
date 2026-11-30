// 📝 Cambridge Lower Secondary Progression Test 2026, Stage 7 Science, Paper 2 — questions 1–7 (24 marks).
// Questions 8–15 are in prog2026-p2b.js. No official mark scheme: the answers are written by us (EXAM_GUIDE.md).
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Figures are redrawn by us.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const LQ = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea, quiet: true }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2026"; });
  if (!ex) { ex = { id: "prog2026", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2026 — Khoa học lớp 7 (Cambridge)", "Progression Test 2026 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: Paper 2 (45 phút, 50 điểm). Chưa có đáp án chính thức: đáp án do chúng tôi soạn.", "Real Cambridge paper: Paper 2 (45 minutes, 50 marks). No official mark scheme yet: the answers are written by us.");

  const TICK = [T("đánh dấu ✓", "tick ✓"), T("để trống", "leave empty")];
  const COND = [T("vật dẫn điện", "electrical conductor"), T("không phải vật dẫn điện", "not an electrical conductor")];

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 12.5) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor'/>";
  };
  const lead = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2, " stroke-width='0.9'"); };
  const dots = function (x1, x2, y) { return ln(x1, y, x2, y, " stroke-width='1' stroke-dasharray='1.5 3'"); };
  const beaker = function (x, w, top, bot) { return "<path d='M" + (x - 4) + "," + (top - 4) + " Q" + x + "," + (top - 3) + " " + x + "," + top + " V" + bot + " H" + (x + w) + " V" + top + " Q" + (x + w) + "," + (top - 3) + " " + (x + w + 4) + "," + (top - 4) + "'/>"; };

  // Q1: a cell from a green plant — outer wall, the thin layer inside it, a big central space, a grey round body,
  // open ovals and black dots. Printed labels: cell wall, cytoplasm, mitochondria; four blank label lines 1–4.
  const Q1_CELL = (function () {
    let s = SVG0(400, 300);
    s += "<rect x='122' y='12' width='166' height='276' rx='24' stroke-width='1.6'/>";
    s += "<rect x='134' y='24' width='142' height='252' rx='16' stroke-width='1.4'/>";
    s += "<rect x='178' y='46' width='72' height='208' rx='22' stroke-width='1.4'/>";
    s += "<ellipse cx='158' cy='118' rx='17' ry='17' fill='currentColor' fill-opacity='0.28' stroke-width='1.4'/>";
    [[150, 64, 0], [212, 35, 90], [264, 80, 0], [264, 142, 0], [152, 192, 0], [212, 265, 90], [263, 230, -15]].forEach(function (p) {
      s += "<ellipse cx='" + p[0] + "' cy='" + p[1] + "' rx='4' ry='8' transform='rotate(" + p[2] + " " + p[0] + " " + p[1] + ")' stroke-width='1.1'/>";
    });
    [[172, 33], [242, 33], [150, 158], [264, 110], [264, 186], [190, 266], [242, 266], [146, 262]].forEach(function (p) {
      s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='2.8' fill='currentColor' stroke='none'/>";
    });
    s += tx(6, 54, "1", "start", 13, true) + dots(18, 100, 54) + lead(102, 54, 214, 108);
    s += tx(6, 116, "2", "start", 13, true) + dots(18, 100, 116) + lead(102, 116, 156, 120);
    s += tx(104, 226, "cytoplasm", "end") + lead(106, 222, 158, 236);
    s += tx(304, 40, "cell wall", "start") + lead(302, 36, 288, 56);
    s += tx(306, 118, "3", "start", 13, true) + dots(318, 394, 118) + lead(302, 114, 276, 124);
    s += tx(302, 184, "mitochondria", "start") + lead(300, 180, 267, 186);
    s += tx(306, 244, "4", "start", 13, true) + dots(318, 394, 244) + lead(302, 240, 267, 232);
    return s + "</svg>";
  })();

  // Q2(a): iron in blue copper sulfate solution → later a green solution
  const Q2A = (function () {
    let s = SVG0(360, 140);
    s += beaker(110, 60, 20, 122) + ln(110, 56, 170, 56, " stroke-width='1'");
    s += "<path d='M130,121 L127,110 L134,103 L145,105 L150,113 L147,121 Z' fill='currentColor' fill-opacity='0.35' stroke-width='1.1'/>";
    s += tx(4, 48, "blue copper", "start") + tx(4, 62, "sulfate solution", "start") + lead(98, 60, 128, 78);
    s += tx(70, 132, "iron", "end") + lead(74, 128, 128, 114);
    s += arrow(186, 60, 226, 60);
    s += beaker(240, 60, 20, 122) + "<rect x='240' y='56' width='60' height='66' fill='currentColor' fill-opacity='0.25' stroke='none'/>" + ln(240, 56, 300, 56, " stroke-width='1'");
    s += tx(312, 84, "green", "start") + tx(312, 98, "solution", "start") + lead(310, 86, 282, 92);
    return s + "</svg>";
  })();

  // Q2(b): sodium chloride solution + silver nitrate solution → a solid at the bottom under a clear solution
  const Q2B = (function () {
    let s = SVG0(410, 175);
    s += beaker(20, 60, 18, 128) + ln(20, 100, 80, 100, " stroke-width='1'");
    s += tx(100, 80, "+", "middle", 16, true);
    s += beaker(120, 60, 18, 128) + ln(120, 100, 180, 100, " stroke-width='1'");
    s += arrow(198, 70, 238, 70);
    s += beaker(252, 60, 18, 128) + ln(252, 66, 312, 66, " stroke-width='1'");
    s += "<path d='M253,127 V121 Q258,117 264,121 T276,120 T288,121 T300,119 T311,121 V127 Z' fill='currentColor' fill-opacity='0.4' stroke-width='1'/>";
    s += tx(4, 150, "sodium chloride", "start") + tx(4, 164, "solution", "start") + lead(38, 140, 50, 114);
    s += tx(118, 150, "silver nitrate", "start") + tx(118, 164, "solution", "start") + lead(146, 140, 150, 114);
    s += tx(322, 62, "sodium nitrate", "start") + tx(322, 76, "solution", "start") + lead(320, 66, 294, 90);
    s += tx(260, 150, "solid silver", "start") + tx(260, 164, "chloride", "start") + lead(280, 140, 276, 124);
    return s + "</svg>";
  })();

  // Q3: a cell, a lamp and a gap where the solid is clipped in
  const Q3_CIRCUIT = (function () {
    let s = SVG0(360, 150);
    s += ln(20, 20, 98, 20) + ln(98, 9, 98, 31) + ln(106, 14, 106, 26, " stroke-width='3.2'") + ln(106, 20, 200, 20);
    s += ln(200, 20, 200, 60) + "<circle cx='200' cy='62' r='3.2' fill='currentColor'/>" + "<circle cx='200' cy='88' r='3.2' fill='currentColor'/>" + ln(200, 90, 200, 130);
    s += ln(200, 130, 121, 130) + "<circle cx='110' cy='130' r='11'/>" + ln(102, 122, 118, 138) + ln(102, 138, 118, 122) + ln(99, 130, 20, 130) + ln(20, 130, 20, 20);
    s += tx(236, 112, "solid connected here", "start") + lead(232, 104, 208, 76);
    return s + "</svg>";
  })();

  // Q5(b): the sunflower before and after five hours next to a window — afterwards its stem bends towards the window
  const Q5_PLANT = (function () {
    const flower = function (cx, cy, tilt) {
      let f = "";
      for (let k = 0; k < 12; k++) {
        const a = k * 30;
        f += "<ellipse cx='" + r1(cx + 11 * Math.cos(a * Math.PI / 180)) + "' cy='" + r1(cy + 11 * Math.sin(a * Math.PI / 180)) + "' rx='5.5' ry='2.6' transform='rotate(" + a + " " + r1(cx + 11 * Math.cos(a * Math.PI / 180)) + " " + r1(cy + 11 * Math.sin(a * Math.PI / 180)) + ")' fill='currentColor' fill-opacity='0.15' stroke-width='0.9'/>";
      }
      return "<g transform='rotate(" + tilt + " " + cx + " " + cy + ")'>" + f + "<circle cx='" + cx + "' cy='" + cy + "' r='7' fill='currentColor' fill-opacity='0.45' stroke-width='1'/></g>";
    };
    const pot = function (cx) { return "<path d='M" + (cx - 18) + ",104 H" + (cx + 18) + " L" + (cx + 13) + ",136 H" + (cx - 13) + " Z' fill='currentColor' fill-opacity='0.12'/>" + ln(cx - 20, 104, cx + 20, 104, " stroke-width='2'"); };
    const leaf = function (x, y, dx, dy) { return "<path d='M" + x + "," + y + " Q" + (x + dx * 0.5) + "," + (y + dy - 8) + " " + (x + dx) + "," + (y + dy) + " Q" + (x + dx * 0.5) + "," + (y + dy + 8) + " " + x + "," + y + " Z' fill='currentColor' fill-opacity='0.2' stroke-width='1'/>"; };
    let s = SVG0(360, 165);
    s += pot(60) + ln(60, 104, 60, 44, " stroke-width='1.6'") + leaf(60, 80, -22, -6) + leaf(60, 70, 22, -8) + flower(60, 34, 0);
    s += pot(180) + "<path d='M180,104 Q180,62 202,46' stroke-width='1.6'/>" + leaf(181, 82, -22, -6) + leaf(184, 70, 22, -6) + flower(210, 38, 30);
    s += "<rect x='272' y='14' width='62' height='118' stroke-width='1.6'/><rect x='278' y='20' width='50' height='50' stroke-width='1'/><rect x='278' y='76' width='50' height='50' stroke-width='1'/>";
    s += ln(286, 60, 318, 30, " stroke-width='0.7' stroke-opacity='0.6'") + ln(286, 116, 318, 86, " stroke-width='0.7' stroke-opacity='0.6'");
    s += tx(60, 156, "before", "middle") + tx(186, 156, "after five hours", "middle") + tx(303, 156, "window", "middle");
    return s + "</svg>";
  })();

  ex.parts.push({ id: "p2a", order: 1, title: T("Paper 2 — câu 1–7", "Paper 2 — questions 1–7"), questions: [
    // ---------------- Q1 ----------------
    // The words for the shown labels stay out of the shared text: their key-term cards name the typed answers.
    { id: "2Q1", topic: T("Ghi tên các phần của một tế bào lấy từ cây xanh", "Labelling a cell from a green plant"),
      stim: [TXT("Đề cho hình vẽ một tế bào lấy từ cây xanh. Ba phần đã có tên sẵn; bốn đường chỉ còn để trống (ở đây đánh số 1–4).",
          "The paper shows a diagram of a cell from a green plant. Three parts already have their names; four label lines are blank (numbered 1–4 here)."),
        SVG(Q1_CELL, "Tế bào của cây xanh: ba phần đã ghi tên (trong đó có các ti thể – mitochondria), bốn đường chỉ 1–4 để trống.",
          "A cell from a green plant: three parts are named (one of them the mitochondria), four label lines 1–4 are blank.")], items: [
      { id: "a", marks: 4, ask: T("Viết tên đúng của bốn phần còn thiếu ở các đường chỉ 1, 2, 3 và 4.", "Write the correct names of the four missing parts at label lines 1, 2, 3 and 4."),
        fields: [txt("1", "vacuole", ["sap vacuole", "large vacuole", "permanent vacuole", "central vacuole", "vacuoles", "không bào", "không bào lớn"]),
          txt("2", "nucleus", ["nhân", "nhân tế bào"]),
          txt("3", "cell membrane", ["membrane", "cell surface membrane", "plasma membrane", "màng tế bào", "màng sinh chất"]),
          txt("4", "chloroplast", ["chloroplasts", "lục lạp"])],
        think: [T("Đường 1 đi vào khoảng trống rất lớn ở giữa, đường 2 tới khối tròn tô xám. Bài 1.1: khoang lớn chứa dịch tế bào tên là gì? Phần nào điều khiển mọi hoạt động của tế bào?",
            "Line 1 goes into the very big space in the middle; line 2 goes to the round grey body. Lesson 1.1: what is the big space full of cell sap called? Which part controls everything the cell does?"),
          T("Đường 3 chạm vào lớp mỏng nằm ngay bên trong lớp vỏ dày ngoài cùng (lớp dày đã có tên). Lớp mỏng này kiểm soát các chất đi vào và đi ra.",
            "Line 3 touches the thin layer just inside the thick outer layer (the thick one is already named). This thin layer controls what goes in and out."),
          T("Đường 4 chỉ một hình bầu dục nhỏ — chỉ có ở phần xanh của cây. Tế bào dùng nó để làm thức ăn nhờ ánh sáng.",
            "Line 4 points to a small oval — found only in the green parts of a plant. The cell uses it to make food with light.")],
        links: [L(1, "1.1", 4), L(1, "1.1", 3), L(1, "1.1", 2), L(1, "1.1", 5)],
        answer: A("1: không bào (vacuole); 2: nhân (nucleus); 3: màng tế bào (cell membrane); 4: lục lạp (chloroplast). Mỗi tên đúng được 1 điểm.",
          "1: vacuole; 2: nucleus; 3: cell membrane; 4: chloroplast. One mark for each correct name.",
          "Bài 1.1, ý 5: không bào là khoang lớn chứa dịch tế bào — chính là khoảng trống ở giữa (đường 1). Ý 4: nhân điều khiển tế bào — khối tròn xám (đường 2). Ý 3: màng tế bào kiểm soát chất ra vào; nó nằm ngay trong thành tế bào (đường 3). Ý 6: lục lạp là nơi cây tạo thức ăn — các hình bầu dục (đường 4); còn các chấm đen là ti thể, đã có tên.",
          "Lesson 1.1, idea 5: the vacuole is a large space full of cell sap — the big space in the middle (line 1). Idea 4: the nucleus controls the cell — the round grey body (line 2). Idea 3: the cell membrane controls what goes in and out; it lies just inside the cell wall (line 3). Idea 6: chloroplasts are where the plant makes food — the ovals (line 4); the black dots are the mitochondria, already named.") }
    ] },
    // ---------------- Q2 ----------------
    { id: "2Q2", topic: T("Ahmed quan sát hai phản ứng hoá học", "Ahmed observes two chemical reactions"), items: [
      { id: "a", marks: 1, stim: [SVG(Q2A, "Sắt trong dung dịch copper sulfate màu xanh lam; sau đó dung dịch có màu xanh lục.", "Iron in blue copper sulfate solution; afterwards the solution is green.")],
        ask: T("(a) Ahmed cho sắt vào dung dịch copper sulfate màu xanh lam. Giải thích vì sao cậu biết đã có phản ứng hoá học.", "(a) Ahmed adds iron to blue copper sulfate solution. Explain how he knows a chemical reaction takes place."),
        think: [T("So hai cốc trong hình: điều gì nhìn thấy được đã thay đổi?", "Compare the two beakers in the drawing: what that you can see has changed?"),
          T("Bài 8.4 liệt kê các dấu hiệu của phản ứng. Dấu hiệu nào khớp với điều em thấy?", "Lesson 8.4 lists the signs of a reaction. Which sign matches what you see?")],
        links: [L(8, "8.4", 7), L(8, "8.4", 0), L(8, "8.1", 3)],
        answer: A("Dung dịch đổi màu: từ xanh lam sang xanh lục — có chất mới được tạo thành.", "The solution changes colour: from blue to green — a new substance has been made.",
          "Bài 8.4, ý 8: đổi màu là một dấu hiệu của phản ứng hoá học (copper oxide đen tạo dung dịch copper sulfate xanh lam); ý 1: sản phẩm mới tạo thành từ chất phản ứng. Ở đây dung dịch xanh lam thành xanh lục, nên đã có chất mới.",
          "Lesson 8.4, idea 8: a colour change is a sign of a chemical reaction (black copper oxide gives blue copper sulfate solution); idea 1: new products are made from the reactants. Here the blue solution turns green, so a new substance has formed."),
        scheme: [P("dung dịch đổi màu (từ xanh lam sang xanh lục)", "the colour changes (from blue to green)", ["colour", "color", "green", "blue", "màu", "xanh lục"])] },
      { id: "b", marks: 1, stim: [SVG(Q2B, "Dung dịch sodium chloride + dung dịch silver nitrate → kết tủa silver chloride rắn dưới đáy, bên trên là dung dịch sodium nitrate.", "Sodium chloride solution + silver nitrate solution → solid silver chloride at the bottom under sodium nitrate solution.")],
        ask: T("(b) Ahmed trộn dung dịch sodium chloride không màu với dung dịch silver nitrate không màu. Một kết tủa silver chloride rắn được tạo thành. Giải thích vì sao có kết tủa.",
          "(b) Ahmed mixes a colourless solution of sodium chloride with a colourless solution of silver nitrate. A precipitate of solid silver chloride forms. Explain why the precipitate forms."),
        think: [T("Hai chất ban đầu đều tan trong nước (là dung dịch). Sản phẩm sodium nitrate cũng vẫn là dung dịch. Còn silver chloride thì sao?", "Both starting substances are dissolved in water (they are solutions). The product sodium nitrate is still a solution too. What about silver chloride?"),
          T("Một chất rắn mới tạo ra trong nước sẽ ở lại thành chất rắn khi nào: khi nó tan được, hay khi nó không tan được?", "When does a new solid made in water stay as a solid: when it can dissolve, or when it cannot?")],
        links: [X(8, "8.4"), L(8, "8.4", 10)],
        answer: A("Silver chloride không tan (insoluble) trong nước, nên khi được tạo thành nó tách ra thành chất rắn lơ lửng rồi lắng xuống — đó là kết tủa.",
          "Silver chloride is insoluble (it does not dissolve in water), so as soon as it is made it comes out as a solid and settles — that is the precipitate.",
          "Mở rộng 8.4: kết tủa là chất rắn không tan trong nước; nó không hoà vào dung dịch nên làm hỗn hợp vẩn đục rồi lắng xuống (ví dụ silver nitrate + nước muối → silver chloride trắng). Bài 8.4, ý 11: kết tủa là chất rắn sinh ra khi trộn hai dung dịch.",
          "Going further 8.4: a precipitate is a solid that does not dissolve in water; it does not mix into the solution, so it makes the mixture cloudy and settles (e.g. silver nitrate + salt water → white silver chloride). Lesson 8.4, idea 11: a precipitate is a solid made when two solutions are mixed."),
        scheme: [P("silver chloride không tan trong nước (insoluble) nên tách ra thành chất rắn", "silver chloride is insoluble / does not dissolve in water, so it comes out as a solid",
          ["insoluble", "not dissolve", "does not dissolve", "doesn't dissolve", "cannot dissolve", "không tan", "không hoà tan", "không hòa tan"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "2Q3", topic: T("Angelique thử xem chất rắn nào dẫn điện", "Angelique tests which solids conduct electricity"),
      stim: [TXT("Angelique khảo sát tính dẫn điện của các chất rắn khác nhau. Cô lắp mạch gồm một pin, một bóng đèn và một chỗ hở để nối chất rắn vào. Cô kẹp chất rắn A vào chỗ hở, xem đèn có sáng không, rồi làm lại với các chất rắn B, C, D và E.",
          "Angelique investigates how well different solids conduct electricity. Her circuit has a cell, a lamp and a gap where a solid is connected. She uses solid A to close the gap, observes if the lamp lights, and repeats this with solids B, C, D and E."),
        SVG(Q3_CIRCUIT, "Mạch điện của Angelique: chất rắn được nối vào chỗ hở giữa hai chấm.", "Angelique's circuit: the solid is connected across the gap between the two dots."),
        { type: "table", caption: T("Kết quả của Angelique", "Angelique's results"), head: [T("chất rắn", "solid"), T("đèn có sáng không?", "does the lamp light?")],
          rows: [["A", T("có", "yes")], ["B", T("không", "no")], ["C", T("có", "yes")], ["D", T("có", "yes")], ["E", T("không", "no")]] }], items: [
      { id: "a", marks: 1, ask: T("(a) Hoàn thành bảng của đề: xếp mỗi chất rắn A–E vào cột «vật dẫn điện» hoặc «không phải vật dẫn điện».", "(a) Complete the paper's table: put each solid A–E under 'electrical conductors' or 'not electrical conductors'."),
        fields: [mc("A", COND, 0), mc("B", COND, 1), mc("C", COND, 0), mc("D", COND, 0), mc("E", COND, 1)],
        think: [T("Đèn chỉ sáng khi mạch kín. Chất rắn nằm ở chỗ hở: nếu đèn sáng, dòng điện đã đi qua đâu?", "The lamp only lights when the circuit is complete. The solid sits in the gap: if the lamp lights, where did the current go through?"),
          T("Đọc từng dòng của bảng kết quả: «có» nghĩa là gì về chất rắn đó? «không» nghĩa là gì?", "Read each row of the results: what does 'yes' tell you about that solid? And 'no'?")],
        links: [L(9, "9.4", 0), X(9, "9.4"), L(9, "9.1", 8)],
        answer: A("Vật dẫn điện: A, C, D (đèn sáng). Không phải vật dẫn điện: B, E (đèn không sáng). Cả năm chữ cái phải đúng mới được 1 điểm.",
          "Electrical conductors: A, C, D (the lamp lights). Not electrical conductors: B, E (the lamp does not light). All five letters must be right for the mark.",
          "Mở rộng 9.4: nếu vật thử dẫn điện, mạch thành mạch kín và đèn sáng; nếu là vật cách điện, mạch vẫn hở và đèn tắt. Bài 9.4, ý 1: vật dẫn điện cho dòng điện chạy qua. Vậy A, C, D (đèn sáng) dẫn điện; B, E không.",
          "Going further 9.4: if the sample conducts, the circuit becomes complete and the lamp lights; if it is an insulator, the circuit stays broken and the lamp stays off. Lesson 9.4, idea 1: a conductor lets current flow through it. So A, C, D (lamp lights) conduct; B and E do not.") },
      { id: "b", marks: 1, ask: T("(b) Một chất rắn không dẫn điện được gọi là gì?", "(b) What name is given to a solid that is not an electrical conductor?"),
        think: [T("Bài 9.4 có hai nhóm vật liệu đối nhau. Nhóm còn lại (không cho dòng điện chạy qua) tên là gì?", "Lesson 9.4 has two opposite groups of materials. What is the other group (it does not let current through) called?"),
          T("Vỏ nhựa của dây điện thuộc nhóm này: nó giữ an toàn cho em.", "The plastic coating on a wire belongs to this group: it keeps you safe.")],
        links: [LQ(9, "9.4", 5), LQ(9, "9.4", 7)],
        answer: A("Vật cách điện (an electrical insulator).", "An (electrical) insulator.",
          "Bài 9.4, ý 6: vật cách điện là vật liệu không cho dòng điện chạy qua; ý 8: vỏ dây và phích cắm bằng nhựa là vật cách điện. B và E trong bảng là vật cách điện.",
          "Lesson 9.4, idea 6: an insulator is a material that does not let current flow through it; idea 8: plastic wire coatings and plugs are insulators. B and E in the table are insulators."),
        scheme: [P("vật cách điện (insulator)", "(electrical) insulator", ["insulator", "cách điện"])] },
      { id: "c", marks: 2, ask: T("(c) Angelique muốn biết chất rắn nào dẫn điện TỐT NHẤT. Cô mắc thêm một dụng cụ vào mạch và ghi lại kết quả. Gọi tên dụng cụ đó, và giải thích kết quả cho biết chất nào dẫn điện tốt nhất bằng cách nào.",
          "(c) Angelique wants to find out which solid is the BEST electrical conductor. She adds a piece of equipment to the circuit and records the results. Name the equipment, and explain how the results show which solid is the best conductor."),
        think: [T("Đèn sáng/không sáng chỉ cho biết «có» hay «không». Muốn so sánh «nhiều» hay «ít», em cần đo đại lượng nào của mạch?", "Lamp on/off only tells you yes or no. To compare more or less, which quantity of the circuit do you need to measure?"),
          T("Bài 9.2–9.3: dụng cụ nào đo đại lượng đó, đơn vị ampe? Vật dẫn tốt hơn thì số đo lớn hơn hay nhỏ hơn?", "Lessons 9.2–9.3: which instrument measures it, in amps? Does a better conductor give a bigger or a smaller reading?")],
        links: [L(9, "9.2", 8), L(9, "9.3", 1), X(9, "9.4")],
        answer: A("Dụng cụ: ampe kế (ammeter), mắc nối tiếp trong mạch. Giải thích: lần lượt nối từng chất rắn dẫn điện vào; chất cho số chỉ dòng điện LỚN NHẤT trên ampe kế là chất dẫn điện tốt nhất.",
          "Equipment: an ammeter, connected in series in the circuit. Explanation: connect each conducting solid in turn; the solid that gives the BIGGEST current reading on the ammeter is the best conductor.",
          "Bài 9.2, ý 9 và 9.3, ý 2: ampe kế đo dòng điện, đơn vị ampe (A). Mở rộng 9.4: vật dẫn điện tốt hơn cho dòng điện chạy qua dễ hơn, nên số chỉ của ampe kế lớn hơn; vật cho số chỉ lớn nhất là vật dẫn điện tốt nhất.",
          "Lesson 9.2, idea 9 and 9.3, idea 2: an ammeter measures current, in amps (A). Going further 9.4: a better conductor lets current through more easily, so the ammeter reading is bigger; the sample with the biggest reading is the best conductor."),
        scheme: [P("ampe kế (ammeter)", "an ammeter", ["ammeter", "ampe kế", "ampe ke"]),
          P("chất rắn cho dòng điện (số chỉ) lớn nhất là vật dẫn điện tốt nhất", "the solid with the highest current (reading) is the best conductor",
            ["highest", "largest", "biggest", "greatest", "most current", "lớn nhất", "cao nhất", "nhiều nhất"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "2Q4", topic: T("Giờ và độ cao thủy triều ở một thị trấn ven biển", "Times and heights of the tides at a seaside town"),
      stim: [TXT("Bảng cho giờ và độ cao của các lần triều cao và triều thấp ở một thị trấn ven biển trong 24 giờ.", "The table shows the times and heights of the high tides and low tides at one town next to the sea over 24 hours."),
        { type: "table", caption: T("Thủy triều trong 24 giờ", "Tides over 24 hours"), head: [T("giờ", "time"), T("độ cao (m)", "height in m")],
          rows: [["01:02", "2.95"], ["07:03", "1.25"], ["13:37", "2.93"], ["19:36", "1.27"]] }], items: [
      { id: "a", marks: 1, stimShows: true, ask: T("(a) Viết giờ của lần triều cao nhất.", "(a) Write down the time of the highest tide."),
        fields: [txt(T("giờ", "time"), "01:02", ["1:02", "01.02", "1.02", "0102", "01h02", "1h02", "01:02 am", "1:02 am"])],
        think: [T("«Cao nhất» là nói về cột độ cao, không phải cột giờ. Tìm số lớn nhất trong cột độ cao.", "'Highest' is about the height column, not the time column. Find the biggest number in the height column."),
          T("Có hai số rất gần nhau: so cả chữ số thứ hai sau dấu thập phân. Rồi đọc giờ ở cùng dòng.", "Two numbers are very close: compare the second digit after the decimal point too. Then read the time in the same row.")],
        links: [L(3, "3.4", 0), L(3, "3.4", 2)],
        answer: A("01:02 (độ cao 2.95 m, lớn hơn 2.93 m lúc 13:37).", "01:02 (height 2.95 m, higher than 2.93 m at 13:37).",
          "Bài 3.4, ý 1: thủy triều là sự thay đổi độ sâu của nước biển trong ngày; ý 3: hai lần triều cao cách nhau khoảng 12 giờ — đúng như bảng (01:02 và 13:37). So hai lần triều cao: 2.95 m > 2.93 m, nên triều cao nhất lúc 01:02.",
          "Lesson 3.4, idea 1: tides are the change in the depth of the sea during the day; idea 3: two high tides are about 12 hours apart — as in the table (01:02 and 13:37). Comparing the two high tides: 2.95 m > 2.93 m, so the highest tide is at 01:02.") },
      { id: "b", marks: 2, ask: T("(b) Triều cao và triều thấp do lực thủy triều tác dụng lên Trái Đất gây ra. Mô tả điều gì tạo ra các lực thủy triều đó.", "(b) High and low tides are caused by tidal forces on Earth. Describe what causes these tidal forces."),
        think: [T("Lực thủy triều là một loại lực kéo từ xa, giống lực làm quả táo rơi. Đó là lực gì?", "A tidal force is a pull that acts at a distance, like the force that makes an apple fall. Which force is it?"),
          T("Lực kéo đó đến từ vật nào trong không gian ở gần Trái Đất nhất? Vật nào khác cũng góp phần nhưng yếu hơn?", "Which object in space closest to the Earth does the pull come from? Which other object adds to it, but more weakly?")],
        links: [L(3, "3.4", 3), L(3, "3.4", 5), L(3, "3.1", 0)],
        answer: A("Lực hấp dẫn (gravity) của Mặt Trăng (và một phần của Mặt Trời) kéo Trái Đất — kéo nước đại dương dễ hơn đất liền, làm nước dâng lên ở một số nơi.",
          "The gravity (gravitational pull) of the Moon — and, more weakly, of the Sun — pulls on the Earth; it pulls the ocean water more easily than the land, so the water bulges in some places.",
          "Bài 3.4, ý 4: lực hấp dẫn của Mặt Trăng kéo nước đại dương dễ hơn kéo đất liền — lực kéo này là lực thủy triều; ý 6: Mặt Trời cũng tạo lực thủy triều nhưng yếu hơn. Hai điểm: (1) lực hấp dẫn, (2) của Mặt Trăng (và Mặt Trời).",
          "Lesson 3.4, idea 4: the Moon's gravity pulls the ocean water more easily than the land — this pull is the tidal force; idea 6: the Sun also makes a tidal force, but a weaker one. Two marks: (1) gravity, (2) of the Moon (and the Sun)."),
        scheme: [P("lực hấp dẫn (gravity / lực kéo do hấp dẫn)", "gravity / gravitational pull", ["gravity", "gravitational", "hấp dẫn", "lực hút"]),
          P("của Mặt Trăng (và Mặt Trời) kéo nước / Trái Đất", "of the Moon (and the Sun) pulling on the water / the Earth", ["moon", "mặt trăng"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "2Q5", topic: T("Đặc trưng của sinh vật sống: cây hướng dương và con mèo", "Characteristics of living organisms: a sunflower and a cat"),
      stim: [TXT("Đề vẽ một cây hướng dương trồng trong chậu và một con mèo (không theo tỉ lệ). Cây hướng dương và con mèo đều là sinh vật sống.", "The paper shows a sunflower plant in a pot and a cat (not to scale). A sunflower and a cat are living organisms.")], items: [
      { id: "a", marks: 2, ask: T("(a) Đánh dấu ✓ TẤT CẢ các đặc trưng của sinh vật sống đúng với cả cây hướng dương và con mèo.", "(a) Tick (✓) ALL the characteristics of living organisms that are true for a sunflower and a cat."),
        fields: [mc(T("sinh trưởng (growth)", "growth"), TICK, 0), mc(T("dinh dưỡng (nutrition)", "nutrition"), TICK, 0),
          mc(T("sinh sản (reproduction)", "reproduction"), TICK, 0), mc(T("hô hấp (respiration)", "respiration"), TICK, 0)],
        think: [T("Một đặc trưng của sự sống là điều MỌI sinh vật đều làm — cây cũng vậy, dù chậm hoặc khó nhìn thấy.", "A characteristic of life is something EVERY organism does — plants too, even if slowly or out of sight."),
          T("Với mỗi từ, tự hỏi: mèo làm điều này thế nào? Cây làm điều này thế nào? Nếu cả hai đều làm (dù theo cách khác nhau) thì đánh dấu.", "For each word ask: how does the cat do this? How does the plant do it? If both do it (even in different ways), tick it.")],
        links: [L(4, "4.1", 1), L(4, "4.1", 2), L(4, "4.1", 3), L(4, "4.1", 7), L(4, "4.1", 8)],
        answer: A("Đánh dấu cả bốn: sinh trưởng, dinh dưỡng, sinh sản và hô hấp. (Thường: đúng cả 4 được 2 điểm, đúng 2–3 được 1 điểm.)",
          "Tick all four: growth, nutrition, reproduction and respiration. (Usually: all 4 right = 2 marks, 2–3 right = 1 mark.)",
          "Bài 4.1, ý 2: sinh vật có bảy đặc trưng; ý 3, 4, 8, 9: dinh dưỡng (cây nhờ quang hợp, mèo ăn thức ăn), sinh trưởng (mọi sinh vật đều lớn lên), sinh sản (sinh ra con cùng loại), hô hấp (phân giải thức ăn trong tế bào để lấy năng lượng). Cả bốn đều đúng với mọi sinh vật — cả cây lẫn mèo.",
          "Lesson 4.1, idea 2: organisms have seven characteristics; ideas 3, 4, 8, 9: nutrition (the plant by photosynthesis, the cat by eating), growth (all organisms grow), reproduction (making young of the same kind), respiration (breaking down food in cells for energy). All four are true for every organism — the plant and the cat.") },
      { id: "b", marks: 2, stim: [SVG(Q5_PLANT, "Cây hướng dương trước và sau năm giờ đặt cạnh cửa sổ.", "The sunflower before and after five hours next to the window.")],
        ask: T("(b) Cây hướng dương được đặt cạnh cửa sổ trong năm giờ. Hình cho thấy cây trước và sau năm giờ. Hình thể hiện HAI đặc trưng nào của sinh vật sống?",
          "(b) The sunflower is placed next to a window for five hours. The diagram shows it before and after. Which TWO characteristics of living organisms are shown?"),
        think: [T("So hai hình: phần nào của cây đã đổi hướng? Một sinh vật thay đổi vị trí một phần cơ thể là đang làm gì?", "Compare the two drawings: which part of the plant has changed direction? What is an organism doing when it changes the position of part of its body?"),
          T("Vì sao cây đổi hướng về phía cửa sổ? Cây phải «biết» được điều gì về ánh sáng ở xung quanh?", "Why does it turn towards the window? What must the plant 'notice' about the light around it?")],
        links: [L(4, "4.1", 4), L(4, "4.1", 5), X(4, "4.1")],
        answer: A("1. Vận động (movement): thân và hoa cây nghiêng về phía cửa sổ. 2. Cảm ứng (sensitivity): cây nhận biết ánh sáng từ cửa sổ và phản ứng lại.",
          "1. Movement: the stem and flower bend towards the window. 2. Sensitivity: the plant detects the light from the window and responds to it.",
          "Bài 4.1, ý 5: vận động — sinh vật thay đổi hình dạng và vị trí cơ thể; ý 6: cảm ứng — sinh vật nhận biết những thay đổi quanh chúng. Mở rộng 4.1: ngọn cây hướng về phía ánh sáng. Cây nghiêng về cửa sổ (vận động) vì nó nhận biết hướng ánh sáng (cảm ứng).",
          "Lesson 4.1, idea 5: movement — organisms change their shape and the position of their body; idea 6: sensitivity — organisms detect changes around them. Going further 4.1: shoots turn towards light. The plant bends to the window (movement) because it detects where the light comes from (sensitivity)."),
        scheme: [P("vận động (movement): cây nghiêng/uốn về phía cửa sổ", "movement (the plant bends / turns towards the window)", ["movement", "move", "bend", "turn", "vận động", "cử động", "nghiêng"]),
          P("cảm ứng (sensitivity): cây nhận biết / phản ứng với ánh sáng", "sensitivity (it detects / responds to the light)", ["sensitiv", "respond", "response", "detect", "cảm ứng", "nhận biết"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "2Q6", topic: T("Mô hình hạt của chất rắn, chất lỏng và chất khí", "The particle model of solids, liquids and gases"),
      stim: [TXT("Chất rắn, chất lỏng và chất khí được mô tả bằng mô hình hạt.", "Solids, liquids and gases are described using a particle model.")], items: [
      { id: "a", marks: 3, ask: T("(a) Mô tả những điểm KHÁC NHAU giữa chất rắn và chất khí. Dùng ý về sự sắp xếp, khoảng cách và chuyển động của các hạt.",
          "(a) Describe the differences between a solid and a gas. Use ideas about the arrangement, separation and motion of the particles."),
        think: [T("Viết ba cặp câu: «Trong chất rắn các hạt … ; trong chất khí các hạt …» — một cặp cho sắp xếp, một cho khoảng cách, một cho chuyển động.", "Write three pairs: 'In a solid the particles … ; in a gas the particles …' — one pair each for arrangement, separation and motion."),
          T("Nghĩ tới một khối nước đá và hơi nước bốc lên: hạt nào xếp có hàng lối? hạt nào ở xa nhau? hạt nào chỉ rung tại chỗ?", "Think of a block of ice and steam: whose particles are in rows? whose are far apart? whose only shake in place?")],
        links: [L(2, "2.1", 6), L(2, "2.1", 7), L(2, "2.1", 10), L(2, "2.1", 5)],
        answer: A("Sắp xếp: chất rắn — hạt xếp đều theo trật tự cố định; chất khí — hạt sắp xếp ngẫu nhiên, lộn xộn. Khoảng cách: chất rắn — hạt sát nhau, chạm nhau; chất khí — hạt ở rất xa nhau. Chuyển động: chất rắn — hạt chỉ dao động tại chỗ; chất khí — hạt chuyển động nhanh, tự do theo mọi hướng.",
          "Arrangement: solid — particles in a regular, fixed pattern; gas — particles arranged randomly. Separation: solid — particles close together, touching; gas — particles far apart. Motion: solid — particles only vibrate in place; gas — particles move quickly and freely in all directions.",
          "Bài 2.1, ý 7: trong chất rắn, hạt xếp theo trật tự cố định, khít nhau và chỉ dao động tại chỗ; ý 8: trong chất khí, hạt ở rất xa nhau; ý 11: hạt khí không bị lực hút giữ lại nên không có hình dạng cố định. Mỗi ý (sắp xếp, khoảng cách, chuyển động) phải so sánh cả hai thể để được điểm.",
          "Lesson 2.1, idea 7: in a solid the particles are in a fixed pattern, close together, and only vibrate in place; idea 8: in a gas the particles are far apart; idea 11: gas particles are not held by attraction, so a gas has no fixed shape. Each idea (arrangement, separation, motion) must compare both states to score."),
        scheme: [P("sắp xếp: rắn — trật tự đều, cố định; khí — ngẫu nhiên", "arrangement: solid regular / fixed pattern; gas random", ["regular", "pattern", "fixed", "rows", "random", "trật tự", "hàng lối", "ngẫu nhiên", "lộn xộn"]),
          P("khoảng cách: rắn — hạt sát/chạm nhau; khí — hạt ở xa nhau", "separation: solid particles close / touching; gas particles far apart", ["close", "touching", "far apart", "spread out", "sát", "khít", "chạm", "xa nhau"]),
          P("chuyển động: rắn — chỉ dao động tại chỗ; khí — chuyển động nhanh, mọi hướng", "motion: solid vibrate in place; gas move fast / freely in all directions", ["vibrate", "move freely", "fast", "quickly", "all directions", "dao động", "rung", "chuyển động nhanh", "mọi hướng", "tự do"])] },
      { id: "b", marks: 1, ask: T("(b) Nêu MỘT điểm giống nhau giữa mô hình hạt của chất rắn và của chất lỏng.", "(b) State ONE similarity between the particle models of a solid and of a liquid."),
        think: [T("Chất rắn và chất lỏng đều không nén được. Điều đó cho biết các hạt của chúng ở gần hay xa nhau?", "Solids and liquids both cannot be squashed. What does that tell you about how close their particles are?"),
          T("Điểm giống phải đúng cho CẢ HAI thể; chuyển động thì khác nhau (trượt qua nhau / chỉ dao động), nên hãy nghĩ tới khoảng cách.", "The similarity must be true for BOTH states; their motion is different (slide past / only vibrate), so think about separation.")],
        links: [L(2, "2.1", 7), L(2, "2.1", 6), L(2, "2.1", 9)],
        answer: A("Trong cả hai, các hạt ở sát nhau / chạm nhau (khoảng cách giữa các hạt rất nhỏ). (Cũng chấp nhận: cả hai đều có lực hút giữ các hạt lại với nhau.)",
          "In both, the particles are close together / touching (very small gaps between them). (Also accept: in both there are forces of attraction holding the particles together.)",
          "Bài 2.1, ý 7: trong chất rắn, hạt xếp khít nhau; ý 8: trong chất lỏng, hạt chạm nhau nhưng trượt qua nhau được. Vậy điểm chung là các hạt sát nhau, chạm nhau — vì thế cả hai đều không nén được (ý 2–3).",
          "Lesson 2.1, idea 7: in a solid the particles are packed closely; idea 8: in a liquid the particles touch but can slide past each other. So the shared feature is that the particles are close together, touching — which is why neither can be compressed (ideas 2–3)."),
        scheme: [P("các hạt ở sát nhau / chạm nhau (hoặc: đều có lực hút giữa các hạt)", "particles are close together / touching (or: both have forces of attraction between particles)", ["close", "touching", "touch", "attraction", "sát", "chạm", "gần nhau", "lực hút"])] }
    ] },
    // ---------------- Q7 ----------------
    { id: "2Q7", topic: T("Thành phần của không khí sạch và khô", "What clean, dry air is made of"),
      stim: [TXT("Không khí là một hỗn hợp các chất khí.", "Air is a mixture of gases.")], items: [
      { id: "a", marks: 2, stim: [{ type: "table", caption: T("Bảng trên đề (ô …… để trống)", "The table on the paper (…… is a blank)"), head: [T("chất khí", "gas"), T("phần trăm", "percentage")],
          rows: [[T("oxygen", "oxygen"), "……"], ["……", 78]] }],
        ask: T("(a) Hoàn thành bảng phần trăm các chất khí trong không khí sạch và khô: phần trăm của oxygen, và tên chất khí chiếm 78%.", "(a) Complete the table of the percentages of gases in clean, dry air: the percentage of oxygen, and the name of the gas that makes up 78%."),
        fields: [num(T("oxygen", "oxygen"), 21, 1, "%"), txt(T("chất khí chiếm 78%", "the gas at 78%"), "nitrogen", ["N2", "N₂", "nitơ", "khí nitơ", "khí nitrogen"])],
        think: [T("Bài 2.7 cho thành phần của không khí. Oxygen chiếm khoảng một phần năm không khí — đổi ra phần trăm.", "Lesson 2.7 gives what air is made of. Oxygen is about one fifth of the air — change that to a percentage."),
          T("Chất khí chiếm nhiều nhất trong không khí không phải là oxygen. Đó là khí gì?", "The gas there is most of in air is not oxygen. Which gas is it?")],
        links: [L(2, "2.7", 6), L(2, "2.7", 8)],
        answer: A("oxygen: 21 % (chấp nhận khoảng 20–21 %); chất khí chiếm 78 %: nitrogen (nitơ)", "oxygen: 21 % (about 20–21 % accepted); the gas at 78 %: nitrogen (N₂)",
          "Bài 2.7, ý 7: không khí là hỗn hợp: khoảng 78% nitrogen, 21% oxygen và 1% carbon dioxide, argon, hơi nước và các khí khác. Điền 21 vào ô oxygen và nitrogen vào ô có 78.",
          "Lesson 2.7, idea 7: air is a mixture: about 78% nitrogen, 21% oxygen and 1% carbon dioxide, argon, water vapour and other gases. Write 21 for oxygen and nitrogen next to 78.") },
      { id: "b", marks: 1, ask: T("(b) Kể tên MỘT chất khí khác có trong không khí sạch và khô.", "(b) Name ONE other gas that is in clean, dry air."),
        think: [T("Hai chất khí chính đã có trong bảng. Phần còn lại khoảng 1% gồm những khí nào (bài 2.7)?", "The two main gases are already in the table. Which gases make up the remaining 1% or so (lesson 2.7)?"),
          T("Đề nói không khí «khô»: vậy chất nào trong danh sách của bài không được tính?", "The paper says the air is 'dry': so which substance in the lesson's list does not count?")],
        links: [L(2, "2.7", 6), L(2, "2.7", 8)],
        answer: A("Argon (hoặc carbon dioxide; cũng đúng: neon, helium). Không ghi hơi nước, vì không khí đã khô.", "Argon (or carbon dioxide; also right: neon, helium). Not water vapour, because the air is dry.",
          "Bài 2.7, ý 7: ngoài nitrogen và oxygen, không khí còn khoảng 1% carbon dioxide, argon, hơi nước và các khí khác. Không khí khô thì không tính hơi nước, nên chọn argon hoặc carbon dioxide.",
          "Lesson 2.7, idea 7: besides nitrogen and oxygen, air has about 1% carbon dioxide, argon, water vapour and other gases. Dry air leaves out water vapour, so choose argon or carbon dioxide."),
        scheme: [P("argon hoặc carbon dioxide (hoặc neon, helium…); không chấp nhận hơi nước", "argon or carbon dioxide (or neon, helium…); not water vapour",
          ["argon", "carbon dioxide", "co2", "co₂", "neon", "helium", "krypton", "xenon"])] }
    ] }
  ] });
})();

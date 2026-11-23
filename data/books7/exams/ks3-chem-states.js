// 📝 KS3 Chemistry topic pack "Changes of State" (Access Tuition), part 2 of exam "ks3-chem". Format: EXAM_GUIDE.md.
// Questions are retold in our own words; keys follow the official mark scheme (KS3-Changes-of-State-MS.pdf).
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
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

  const TICK = [T("✓ đánh dấu", "✓ tick"), T("không", "no tick")];
  const tick = function (label, yes) { return mc(label, TICK, yes ? 0 : 1); };

  // Q4: measuring cylinders (0–10 cm³) before and after freezing; level in cm³, dip = wax surface sinks in the middle
  const cyl = function (x, level, label1, label2, dip) {
    const top = 20, bot = 170, k = (bot - top - 10) / 10;            // 10 cm³ at y = 30
    const y = function (v) { return r1(bot - v * k); };
    let s = "<path d='M" + x + "," + top + " V" + bot + " H" + (x + 34) + " V" + top + "'/>" + ln(x - 6, bot, x + 40, bot, " stroke-width='2'");
    for (let v = 0; v <= 10; v += 0.5) s += ln(x, y(v), x + (v % 2 === 0 ? 10 : 5), y(v), " stroke-width='0.8'");
    [2, 4, 6, 8, 10].forEach(function (v) { s += tx(x + 13, y(v) + 4, String(v), "start", 9); });
    s += tx(x + 36, y(10) - 2, "cm³", "start", 9);
    const L = y(level);
    s += dip ? "<path d='M" + (x + 1) + "," + r1(L - 3) + " Q" + (x + 17) + "," + r1(L + 9) + " " + (x + 33) + "," + r1(L - 3) + " V" + (bot - 1) + " H" + (x + 1) + " Z' fill='currentColor' fill-opacity='0.3' stroke='none'/>"
      : "<path d='M" + (x + 1) + "," + L + " Q" + (x + 17) + "," + (L + 4) + " " + (x + 33) + "," + L + " V" + (bot - 1) + " H" + (x + 1) + " Z' fill='currentColor' fill-opacity='0.12' stroke-width='1'/>";
    return s + tx(x + 17, 188, label1, "middle", 11, true) + tx(x + 17, 201, label2, "middle", 10);
  };
  const Q4_CYL = SVG0(340, 210) + cyl(22, 7, "water", "before freezing") + cyl(102, 7.7, "water", "after freezing") +
    cyl(196, 7, "wax", "before freezing") + cyl(276, 6.1, "wax", "after freezing", true) + "</svg>";

  // Q7: bar chart of the height of the ice (0, 1, 2 and 4 minutes; the 3-minute bar is missing)
  const Q7_BARS = (function () {
    let s = SVG0(320, 220);
    const X0 = 60, Y0 = 180, ky = 7.5, bw = 30;
    s += ln(X0, Y0, X0, 20) + ln(X0, Y0, X0 + 230, Y0);
    for (let h = 0; h <= 20; h += 5) s += ln(X0 - 5, r1(Y0 - h * ky), X0, r1(Y0 - h * ky)) + tx(X0 - 8, r1(Y0 - h * ky) + 4, String(h), "end", 11);
    [[0, 17], [1, 15], [2, 10.2], [3, null], [4, 8]].forEach(function (b) {
      const x = X0 + 14 + b[0] * 44;
      if (b[1] != null) s += rect(x, r1(Y0 - b[1] * ky), bw, r1(b[1] * ky));
      s += tx(x + bw / 2, Y0 + 16, String(b[0]), "middle", 11);
    });
    s += tx(X0 + 115, Y0 + 34, "time in min", "middle", 11);
    s += tx(26, 92, "height", "middle", 11) + tx(26, 105, "of ice", "middle", 11) + tx(26, 118, "in cm", "middle", 11);
    return s + "</svg>";
  })();
  const Q7_SINK = (function () {
    let s = SVG0(320, 150);
    s += "<path d='M20,110 L60,140 H300 L260,110 Z' fill='currentColor' fill-opacity='0.08'/>";
    s += rect(150, 70, 22, 56, " fill='currentColor' fill-opacity='0.15'");
    s += "<path d='M168,22 H200 V34 H190 V40 H178 V34 H168 Z'/>" + ln(184, 40, 184, 50) + "<path d='M184,50 Q186,62 162,72' stroke-width='1' stroke-dasharray='2 2'/>";
    s += ln(160, 60, 110, 40, " stroke-width='1'") + tx(108, 38, "thin stream of water", "end", 11);
    s += ln(150, 100, 100, 100, " stroke-width='1'") + tx(96, 104, "piece of ice", "end", 11);
    return s + "</svg>";
  })();

  // Q8(a): distilling impure water (flask, thermometer, condenser R, collecting flask)
  const Q8_STILL = (function () {
    let s = SVG0(400, 262) + "<g transform='translate(40 0)'>";
    s += "<circle cx='80' cy='170' r='40'/>" + "<path d='M45,180 Q80,214 115,180 Z' fill='currentColor' fill-opacity='0.15' stroke='none'/>" + ln(46, 182, 114, 182, " stroke-width='1'");
    [[62, 196], [80, 200], [96, 194], [72, 188]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='2' stroke-width='1'/>"; });
    s += "<path d='M72,132 V70 M88,132 V70'/>" + rect(76, 30, 8, 92, " stroke-width='1'") + "<circle cx='80' cy='120' r='4' fill='currentColor'/>";
    s += "<path d='M88,90 L250,150 M88,100 L248,160' />" + "<path d='M140,100 L250,141 L246,172 L136,131 Z' stroke-width='1.2' fill='currentColor' fill-opacity='0.06'/>";
    s += ln(240,137, 252, 120) + ln(146,134, 140, 152) + tx(146, 168, "cold water", "middle", 10) + tx(146, 180, "from tap", "middle", 10);
    s += tx(212, 118, "R", "middle", 13, true) + ln(208, 122, 196, 126, " stroke-width='1'");
    s += "<path d='M300,186 L286,240 H346 L332,186 V170 H300 Z'/>" + "<path d='M291,222 H341 L345,238 H287 Z' fill='currentColor' fill-opacity='0.15' stroke='none'/>";
    s += "<path d='M249,158 Q300,160 312,176' stroke-width='1' stroke-dasharray='2 3'/>";
    s += ln(60, 248, 80, 220) + ln(100, 248, 80, 220) + ln(54, 214, 106, 214, " stroke-width='2'") + arrow(80, 246, 80, 218) + tx(80, 250 - 2, "", "middle");
    s += tx(30, 246, "heat", "middle", 11) + ln(44, 190, 0, 190, " stroke-width='1'") + tx(-4, 186, "impure", "end", 10) + tx(-4, 198, "water", "end", 10);
    s += ln(76, 40, 40, 30, " stroke-width='1'") + tx(38, 26, "thermometer", "start", 10);
    s += tx(316, 256, "pure water", "middle", 10);
    return s + "</g></svg>";
  })();
  // Q8(b): gas (left), solid (middle), liquid (right) with arrows A–D
  const Q8_ARROWS = (function () {
    let s = SVG0(360, 170);
    s += rect(10, 50, 90, 80) + scatter([[30, 70], [74, 86], [40, 112], [86, 118]], 5.5);
    s += rect(135, 50, 90, 80) + grid(140, 80, 8, 4, 5.3);
    s += rect(260, 50, 90, 80) + liquid(263, 125, 5.3, [[6, 17, 28, 39, 50, 61, 72, 83], [11, 22, 33, 45, 56, 67, 78], [5, 17, 29, 40, 51, 63, 74, 84], [10, 22, 34, 44, 57, 68, 80]]);
    s += "<path d='M305,48 Q305,16 180,16 Q55,16 55,46' stroke-dasharray='5 4'/>" + arrow(55, 38, 55, 48) + tx(180, 12, "A", "middle", 13, true);
    s += arrow(228, 72, 257, 72) + tx(242, 66, "B", "middle", 13, true);
    s += arrow(257, 108, 228, 108) + tx(242, 124, "C", "middle", 13, true);
    s += "<path d='M55,132 Q55,164 180,164 Q305,164 305,140' stroke-dasharray='5 4'/>" + arrow(305, 140, 305, 132) + tx(180, 160, "D", "middle", 13, true);
    s += tx(55, 44, "", "middle");
    return s + "</svg>";
  })();

  ex.parts.push({ id: "states", order: 2, title: T("Chuyển thể", "Changes of state"),
    paper: T("Bỏ câu 5: trùng với câu 4 của phần «Thuyết hạt». Bỏ câu 6(d) (mức độ hoạt động hoá học của kim loại): ngoài chương trình lớp 7.",
      "Skipped Q5: the same question as Q4 in 'Particle theory'. Skipped 6(d) (how reactive metals are): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "CSTQ1", topic: T("Nướng xúc xích trên bếp than", "Cooking sausages on a barbecue"),
      stim: [TXT("Susie nướng xúc xích trên một bếp nướng ngoài trời. Mỡ và nước trong xúc xích chuyển thể.", "Susie cooks sausages on a barbecue. Fat and water in the sausages change state.")], items: [
      { id: "a", marks: 2, ask: T("(a) Với mỗi câu, chọn đúng sự chuyển thể (mỗi câu một lựa chọn).", "(a) For each statement choose the correct change of state (one choice each)."),
        fields: [mc("fat melted", ["liquid to gas", "gas to liquid", "liquid to solid", "solid to liquid", "solid to gas"], 3),
          mc("water evaporated", ["liquid to gas", "gas to liquid", "liquid to solid", "solid to liquid", "solid to gas"], 0)],
        think: [T("Mỡ trong xúc xích sống là thể gì? Khi nóng lên nó chảy ra thành gì?", "What state is the fat in a raw sausage? When it heats up, what does it run out as?"),
          T("Nước «bay hơi» nghĩa là nó biến thành hơi nước — thể nào (bài 2.2, ý 2)?", "Water that 'evaporates' turns into water vapour — which state (lesson 2.2, idea 2)?")],
        links: [L(2, "2.2", 0), L(2, "2.2", 1)],
        answer: A("Mỡ nóng chảy: rắn → lỏng (solid to liquid). Nước bay hơi: lỏng → khí (liquid to gas).", "Fat melted: solid to liquid. Water evaporated: liquid to gas.",
          "Bài 2.2, ý 1: nóng chảy là chất rắn thành chất lỏng; ý 2: bay hơi là nước lỏng chuyển dần thành hơi nước, một chất khí. Mỡ rắn chảy ra khi nướng; nước trong xúc xích thoát ra thành hơi.",
          "Lesson 2.2, idea 1: melting turns a solid into a liquid; idea 2: evaporation turns liquid water into water vapour, a gas. The solid fat runs out when grilled; the water in the sausage escapes as vapour.") },
      { id: "b1", marks: 1, stim: [TXT("Susie dùng than củi làm nhiên liệu cho bếp nướng.", "Susie uses charcoal as the fuel for the barbecue.")],
        ask: T("(b)(i) Câu nào đúng với mọi loại nhiên liệu?", "(b)(i) Which statement is true about all fuels?"),
        fields: [mc("", [T("Mọi nhiên liệu đều là nguồn năng lượng.", "All fuels are sources of energy."), T("Mọi nhiên liệu đều làm từ gỗ.", "All fuels are made from wood."),
          T("Mọi nhiên liệu đều màu đen.", "All fuels are black."), T("Mọi nhiên liệu đều là chất rắn.", "All fuels are solid.")], 0)],
        think: [T("Nghĩ tới xăng, gas nấu ăn và than: chúng có cùng màu, cùng thể, cùng làm từ gỗ không?", "Think of petrol, cooking gas and coal: are they the same colour, the same state, all from wood?"),
          T("Vì sao người ta đốt nhiên liệu? Bài 3.5, ý 4 nói nhiên liệu chứa gì?", "Why do people burn fuels? What does lesson 3.5, idea 4 say fuels store?")],
        links: [L(3, "3.5", 3), L(3, "3.6", 1)],
        answer: A("«Mọi nhiên liệu đều là nguồn năng lượng.»", "'All fuels are sources of energy.'",
          "Bài 3.5, ý 4: năng lượng hoá học được dự trữ trong thức ăn, pin và nhiên liệu như gỗ, dầu, than. Bài 3.6, ý 2: đốt gỗ biến năng lượng hoá học thành nhiệt năng. Các câu còn lại sai vì có nhiên liệu lỏng (dầu), khí (gas), không màu đen và không làm từ gỗ.",
          "Lesson 3.5, idea 4: chemical energy is stored in food, batteries and fuels such as wood, oil and coal. Lesson 3.6, idea 2: burning wood changes chemical energy to thermal energy. The others are wrong: some fuels are liquids (oil) or gases, are not black and are not made from wood.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Khí nào trong không khí cần cho nhiên liệu cháy?", "(b)(ii) Which gas in the air is needed for fuels to burn?"),
        fields: [mc("", [T("hơi nước", "water vapour"), T("oxygen", "oxygen"), T("nitrogen", "nitrogen"), T("carbon dioxide", "carbon dioxide")], 1)],
        think: [T("Bài 8.1, ý 6: sự cháy là chất cháy phản ứng với khí gì trong không khí?", "Lesson 8.1, idea 6: when something burns, it reacts with which gas in the air?"),
          T("Úp một cái cốc lên ngọn nến: nến tắt vì đã dùng hết khí nào?", "Put a glass over a candle: it goes out because which gas has been used up?")],
        links: [L(8, "8.1", 5), L(8, "8.1", 6)],
        answer: A("Oxygen.", "Oxygen.",
          "Bài 8.1, ý 6: cháy là một phản ứng hoá học, chất cháy phản ứng với oxygen trong không khí; ý 7: đốt magnesium tạo magnesium oxide. Than củi cháy cũng vậy, nên cần oxygen.",
          "Lesson 8.1, idea 6: burning is a chemical reaction in which the substance reacts with the oxygen in the air; idea 7: burning magnesium makes magnesium oxide. Charcoal burns the same way, so it needs oxygen.") },
      { id: "c", marks: 2, stim: [TXT("Vỉ nướng làm bằng thép. Đề cho sáu tính chất của thép.", "The metal grill is made of steel. The paper lists six properties of steel.")],
        ask: T("(c) Hai tính chất nào là cần cho vỉ nướng? Với mỗi tính chất, chọn có đánh dấu ✓ hay không (đúng hai dấu).", "(c) Which two properties does the grill need? For each property choose tick or no tick (exactly two ticks)."),
        fields: [tick("It conducts electricity.", false), tick("It is rigid.", true), tick("It has a very high melting point.", true), tick("It is magnetic.", false), tick("It rusts.", false), tick("It is shiny.", false)],
        think: [T("Vỉ nướng phải chịu được điều gì khi đặt trên than hồng hàng giờ?", "What must the grill survive, sitting over hot charcoal for hours?"),
          T("Vỉ phải đỡ xúc xích mà không cong võng. Những tính chất còn lại có giúp gì cho việc nướng không — hay còn là điểm xấu?", "It must hold the sausages without bending. Do the other properties help with cooking at all — or is one even a drawback?")],
        links: [L(5, "5.1", 3), L(5, "5.1", 7), X(2, "2.7")],
        answer: A("Đánh dấu «It is rigid» (cứng, không cong) và «It has a very high melting point» (nhiệt độ nóng chảy rất cao).", "Tick 'It is rigid' and 'It has a very high melting point'.",
          "Bài 5.1, ý 4: hầu hết kim loại có nhiệt độ nóng chảy cao — vỉ không chảy trên than hồng; ý 8: mỗi đồ vật dùng tính chất giúp nó làm tốt việc của mình — vỉ phải cứng để đỡ thức ăn. Dẫn điện, từ tính, sáng bóng không cần cho việc nướng; bị gỉ (Mở rộng 2.7) là điểm xấu.",
          "Lesson 5.1, idea 4: most metals have high melting points — the grill does not melt over the charcoal; idea 8: each object uses the property that helps it do its job — the grill must be rigid to hold the food. Conducting electricity, being magnetic or shiny do not help; rusting (Going further 2.7) is a drawback.") }
    ] },
    // ---------------- Q2 ----------------
    { id: "CSTQ2", topic: T("Viên đá lạnh, muối và nhiệt độ nóng chảy", "Ice cubes, salt and the melting point"), items: [
      { id: "a", marks: 3, ask: T("(a) Với mỗi sự chuyển thể, chọn tên đúng. (Đúng 4: 3 điểm; đúng 3: 2 điểm; đúng 2: 1 điểm.)", "(a) For each change of state choose the correct name. (4 right: 3 marks; 3 right: 2 marks; 2 right: 1 mark.)"),
        fields: [mc("solid to liquid", ["evaporating", "melting", "condensing", "freezing"], 1), mc("liquid to gas", ["evaporating", "melting", "condensing", "freezing"], 0),
          mc("gas to liquid", ["evaporating", "melting", "condensing", "freezing"], 2), mc("liquid to solid", ["evaporating", "melting", "condensing", "freezing"], 3)],
        think: [T("Nhớ bốn ví dụ: nước đá để ngoài, vũng nước khô dần, hơi nước gặp gương lạnh, nước trong ngăn đá.", "Remember four examples: ice left out, a puddle drying, steam on a cold mirror, water in a freezer."),
          T("Bài 2.2, ý 4 có hai tên cho hai chiều ngược nhau giữa khí–lỏng và lỏng–rắn.", "Lesson 2.2, idea 4 gives the names for going back from gas to liquid and from liquid to solid.")],
        links: [L(2, "2.2", 0), L(2, "2.2", 1), L(2, "2.2", 3)],
        answer: A("Rắn → lỏng: melting (nóng chảy). Lỏng → khí: evaporating (bay hơi). Khí → lỏng: condensing (ngưng tụ). Lỏng → rắn: freezing (đông đặc).",
          "Solid to liquid: melting. Liquid to gas: evaporating. Gas to liquid: condensing. Liquid to solid: freezing.",
          "Bài 2.2, ý 1: nước đá tan thành nước là nóng chảy; ý 2: nước thành hơi là bay hơi; ý 4: hơi nước chạm vật lạnh thì ngưng tụ, nước trong ngăn đá thì đông đặc.",
          "Lesson 2.2, idea 1: ice turning to water is melting; idea 2: water turning to vapour is evaporation; idea 4: vapour touching something cold condenses, water in a freezer freezes.") },
      { id: "b", marks: 1, stim: [TXT("Kate làm đá viên từ nước tinh khiết rồi dùng cảm biến đo nhiệt độ của đá.", "Kate makes ice cubes from pure water and uses a sensor to measure the temperature of the ice.")],
        ask: T("(b) Khi đá đang tan, cảm biến chỉ bao nhiêu độ C?", "(b) What temperature does the sensor show while the ice is melting?"),
        fields: [num("°C", 0, 0, "°C")],
        think: [T("Nhiệt độ mà chất rắn nóng chảy gọi là gì? Với nước tinh khiết, con số đó là bao nhiêu?", "What do we call the temperature at which a solid melts? For pure water, what is that number?"),
          T("Khi đá đang tan, nhiệt độ có tăng tiếp không hay đứng yên cho tới khi tan hết (Mở rộng 2.2)?", "While ice is melting, does its temperature keep rising or stay put until it has all melted (Going further 2.2)?")],
        links: [L(2, "2.2", 0), X(2, "2.2")],
        answer: A("0 °C.", "0 °C.",
          "Bài 2.2, ý 1: nhiệt độ chất rắn nóng chảy là nhiệt độ nóng chảy. Mở rộng 2.2: nước đá tinh khiết nóng chảy ở 0 °C. Trong lúc tan, đá giữ ở 0 °C.",
          "Lesson 2.2, idea 1: the temperature at which a solid melts is its melting point. Going further 2.2: pure ice melts at 0 °C. While it melts, the ice stays at 0 °C.") },
      { id: "c", marks: 1, stim: [TXT("Kate làm thêm đá viên từ dung dịch muối, mỗi viên có lượng muối khác nhau.", "Kate makes more ice cubes from salt solutions, with a different amount of salt in each."),
          { type: "table", caption: T("Nhiệt độ nóng chảy của các viên đá muối", "The temperature at which each salty ice cube melted"),
            head: [T("khối lượng muối trong viên đá (g)", "mass of salt in each ice cube (g)"), T("nhiệt độ viên đá tan (°C)", "temperature ice cube melted (°C)")],
            rows: [[5, "−4"], [10, "−8"], [15, "−11"], [20, "−15"]] }],
        ask: T("(c) Khi khối lượng muối tăng, nhiệt độ tan của viên đá thay đổi thế nào?", "(c) As the mass of salt increased, what happened to the temperature at which the ice cube melted?"),
        fields: [mc("", [T("tăng lên", "it increased"), T("giảm xuống", "it decreased"), T("không đổi", "it stayed the same")], 1)],
        think: [T("Đọc cột nhiệt độ từ trên xuống: −4, −8, −11, −15. Số nào lạnh hơn: −4 hay −15?", "Read the temperature column downwards: −4, −8, −11, −15. Which is colder: −4 or −15?"),
          T("Nói xu hướng chung của cả bảng, không nói về thời gian.", "Describe the trend of the whole table, not anything about time.")],
        links: [X(2, "2.2"), L(2, "2.2", 9)],
        answer: A("Nhiệt độ tan giảm xuống (càng nhiều muối, đá tan ở nhiệt độ càng thấp).", "It decreased (the more salt, the lower the temperature at which the ice melted).",
          "Mở rộng 2.2: đá làm từ nước muối tan dưới 0 °C, càng nhiều muối thì nhiệt độ nóng chảy càng thấp. Bảng cho thấy đúng như vậy: 5 g → −4 °C, 20 g → −15 °C.",
          "Going further 2.2: ice made from salty water melts below 0 °C, and the more salt, the lower the melting point. The table shows exactly that: 5 g → −4 °C, 20 g → −15 °C.") },
      { id: "d", marks: 2, ask: T("(d) Khi trời rất lạnh, người ta rải hỗn hợp muối và cát lên đường. Vì sao dùng muối và cát? Với mỗi câu, chọn có đánh dấu hay không (đúng hai dấu).", "(d) In very cold weather a mixture of salt and sand is spread on roads. Why are salt and sand used? For each statement choose tick or no tick (exactly two ticks)."),
        fields: [tick("Salt makes the roads white.", false), tick("Salt makes water freeze.", false), tick("Salt makes ice melt.", true),
          tick("Sand dissolves in water.", false), tick("Sand increases friction between car tyres and the road.", true), tick("Sand makes water freeze.", false)],
        think: [T("Dùng kết quả câu (c): có muối thì đá tan ở nhiệt độ cao hay thấp hơn 0 °C? Vậy trên đường lạnh −3 °C, đá có muối sẽ thế nào?", "Use part (c): with salt, does ice melt above or below 0 °C? So on a road at −3 °C, what happens to salty ice?"),
          T("Cát không tan và không làm nước đông. Hạt cát thô ráp giúp bánh xe làm gì trên mặt đường trơn?", "Sand does not dissolve or freeze water. What do rough grains of sand help tyres do on a slippery road?")],
        links: [X(2, "2.2")],
        answer: A("Đánh dấu «Salt makes ice melt» (muối làm băng tan) và «Sand increases friction between car tyres and the road» (cát tăng ma sát giữa lốp xe và mặt đường).",
          "Tick 'Salt makes ice melt' and 'Sand increases friction between car tyres and the road'.",
          "Mở rộng 2.2: muối làm nhiệt độ nóng chảy của đá thấp hơn 0 °C, nên đá trên đường tan dù trời lạnh; cát được trộn vào để bánh xe bám đường tốt hơn (tăng ma sát).",
          "Going further 2.2: salt lowers the melting point of ice below 0 °C, so ice on the road melts even in the cold; sand is mixed in so that tyres grip better (more friction).") }
    ] },
    // ---------------- Q3 ----------------
    { id: "CSTQ3", topic: T("Đồng, đồng thau và kẽm", "Copper, brass and zinc"),
      stim: [TXT("Đồng (copper) là một kim loại. Đề vẽ ba đồ vật làm bằng đồng: đáy một cái xoong, một đồng xu, và dây điện trong một sợi cáp.", "Copper is a metal. The paper shows three objects made from copper: the base of a saucepan, a coin, and the wires in a cable.")], items: [
      { id: "a", marks: 3, ask: T("(a) Nối mỗi đồ vật với lí do dùng đồng cho nó (chọn một lí do cho mỗi đồ vật).", "(a) Match each object to the reason for using copper for it (choose one reason for each)."),
        fields: [mc("base of a saucepan", ["It does not rust.", "It is a good conductor of electricity.", "It is a good conductor of heat.", "It is not magnetic."], 2),
          mc("coin", ["It does not rust.", "It is a good conductor of electricity.", "It is a good conductor of heat.", "It is not magnetic."], 0),
          mc("wires in a cable", ["It does not rust.", "It is a good conductor of electricity.", "It is a good conductor of heat.", "It is not magnetic."], 1)],
        think: [T("Đáy xoong cần đưa cái gì từ bếp vào thức ăn? Dây điện cần cho cái gì chạy qua?", "What must the saucepan base carry from the cooker to the food? What must flow through the wires?"),
          T("Đồng xu được cầm, rơi xuống nước, dùng nhiều năm. Tính chất nào giúp nó luôn còn nguyên (Mở rộng 2.7)?", "Coins get handled, dropped in water and used for years. Which property keeps them in good shape (Going further 2.7)?")],
        links: [L(5, "5.1", 4), L(5, "5.1", 6), X(2, "2.7"), X(5, "5.1")],
        answer: A("Đáy xoong → dẫn nhiệt tốt. Đồng xu → không bị gỉ. Dây trong cáp → dẫn điện tốt.", "Base of a saucepan → good conductor of heat. Coin → does not rust. Wires in a cable → good conductor of electricity.",
          "Bài 5.1, ý 5: kim loại dẫn nhiệt tốt — đáy xoong đưa nhiệt vào thức ăn; ý 7: kim loại dẫn điện tốt — dây điện (Mở rộng 5.1: lõi đồng trong dây điện). Mở rộng 2.7: chỉ sắt và thép bị gỉ, đồng thì không — đồng xu bền lâu.",
          "Lesson 5.1, idea 5: metals conduct heat well — the saucepan base carries heat to the food; idea 7: metals conduct electricity well — the wires (Going further 5.1: copper cores in house wiring). Going further 2.7: only iron and steel rust, copper does not — coins last.") },
      { id: "b", marks: 2, stim: [TXT("Đồng thau (brass) là hỗn hợp của đồng và kẽm. Một số chìa khoá làm bằng đồng thau.", "Brass is a mixture of copper and zinc. Some keys are made from brass.")],
        ask: T("(b) Vì sao đồng thau làm chìa khoá tốt hơn đồng? Với mỗi câu, chọn có đánh dấu hay không (đúng hai dấu).", "(b) Why is brass more suitable than copper for a key? For each statement choose tick or no tick (exactly two ticks)."),
        fields: [tick("Brass does not bend as easily as copper.", true), tick("Brass is harder than copper.", true), tick("Brass is not such a good conductor of electricity as copper.", false),
          tick("Brass is a paler colour than copper.", false), tick("Brass is not as shiny as copper.", false), tick("Brass is not such a good conductor of heat as copper.", false)],
        think: [T("Chìa khoá bị xoay mạnh trong ổ khoá. Điều gì xảy ra nếu nó mềm, dễ cong?", "A key is twisted hard in a lock. What happens if it is soft and bends easily?"),
          T("Bài 5.3, ý 5: vì sao hợp kim thường cứng và bền hơn kim loại tinh khiết? Màu, độ bóng, dẫn điện, dẫn nhiệt có quan trọng với chìa khoá không?", "Lesson 5.3, idea 5: why are alloys usually harder and stronger than pure metals? Do colour, shine or conducting matter for a key?")],
        links: [L(5, "5.3", 4), L(5, "5.3", 10), L(5, "5.3", 0)],
        answer: A("Đánh dấu «Brass does not bend as easily as copper» (khó cong hơn) và «Brass is harder than copper» (cứng hơn).", "Tick 'Brass does not bend as easily as copper' and 'Brass is harder than copper'.",
          "Bài 5.3, ý 5: trong hợp kim, nguyên tử khác cỡ phá vỡ các hàng đều nên các lớp khó trượt — hợp kim cứng và bền hơn; ý 11: đồng thau là hợp kim của đồng và kẽm. Chìa khoá cần cứng, không cong khi vặn; màu, độ bóng và khả năng dẫn không liên quan.",
          "Lesson 5.3, idea 5: in an alloy different-sized atoms disrupt the rows so the layers cannot slide easily — the alloy is harder and stronger; idea 11: brass is an alloy of copper and zinc. A key must be hard and not bend when turned; colour, shine and conducting do not matter.") },
      { id: "c", marks: 1, stim: [TXT("Kẽm nóng chảy ở 420 °C. Đồng nóng chảy ở 1085 °C. Một nhà khoa học đun nóng hỗn hợp các mẩu kẽm và mẩu đồng trong một cái đĩa tới 600 °C.", "Zinc melts at 420 °C. Copper melts at 1085 °C. A scientist heats a mixture of pieces of zinc and pieces of copper in a dish to 600 °C.")],
        ask: T("(c) Ở 600 °C, trong đĩa có gì?", "(c) What is in the dish at 600 °C?"),
        fields: [mc("", [T("kẽm lỏng và đồng lỏng", "liquid zinc and liquid copper"), T("kẽm lỏng và đồng rắn", "liquid zinc and solid copper"),
          T("kẽm rắn và đồng lỏng", "solid zinc and liquid copper"), T("kẽm rắn và đồng rắn", "solid zinc and solid copper")], 1)],
        think: [T("Xét từng kim loại: 600 °C cao hơn hay thấp hơn nhiệt độ nóng chảy của nó?", "Take each metal in turn: is 600 °C above or below its melting point?"),
          T("Cao hơn nhiệt độ nóng chảy → đã chảy thành lỏng; thấp hơn → vẫn rắn.", "Above its melting point → it has melted; below → still solid.")],
        links: [L(2, "2.2", 0), L(5, "5.1", 3)],
        answer: A("Kẽm lỏng và đồng rắn (600 °C > 420 °C nhưng < 1085 °C).", "Liquid zinc and solid copper (600 °C is above 420 °C but below 1085 °C).",
          "Bài 2.2, ý 1: một chất rắn nóng chảy ở nhiệt độ nóng chảy của nó. 600 °C đã vượt 420 °C nên kẽm chảy lỏng; 600 °C chưa tới 1085 °C nên đồng vẫn rắn.",
          "Lesson 2.2, idea 1: a solid melts at its melting point. 600 °C is above 420 °C, so the zinc has melted; it is below 1085 °C, so the copper is still solid.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "CSTQ4", topic: T("Đông đặc nước và sáp; hoà tan rồi làm khô một chất lỏng màu xanh", "Freezing water and wax; dissolving, then drying out a blue liquid"),
      stim: [TXT("Meera rót 7 cm³ nước vào một ống đong và 7 cm³ sáp nến đã chảy lỏng vào một ống đong khác, rồi để cả hai vào ngăn đá 24 giờ.", "Meera pours 7 cm³ of water into one measuring cylinder and 7 cm³ of melted wax into another, then puts both in a freezer for 24 hours."),
        SVG(Q4_CYL, "Hai ống đong trước và sau khi để trong ngăn đá (vẽ lại theo đề).", "The two measuring cylinders before and after freezing (redrawn from the paper).")], items: [
      { id: "a", marks: 1, ask: T("(a) Nhìn các ống đong. Sau khi đông đặc, thể tích của nước và của sáp thay đổi thế nào? (Cả hai đúng mới được điểm.)", "(a) Look at the cylinders. What happened to the volume of the water and of the wax after freezing? (Both are needed for the mark.)"),
        fields: [mc("water", [T("tăng", "increased"), T("giảm", "decreased"), T("không đổi", "stayed the same")], 0), mc("wax", [T("tăng", "increased"), T("giảm", "decreased"), T("không đổi", "stayed the same")], 1)],
        think: [T("Đọc mỗi ống ở đáy mặt khum, mắt ngang vạch (bài 2.2, ý 6). Mỗi ống bắt đầu ở 7 cm³ — sau đó ở trên hay dưới vạch 7?", "Read each cylinder at the bottom of the meniscus, eye level (lesson 2.2, idea 6). Each started at 7 cm³ — is it now above or below 7?"),
          T("Nước là một chất đặc biệt khi đông đặc (Mở rộng 2.3).", "Water is unusual when it freezes (Going further 2.3).")],
        links: [L(2, "2.2", 5), X(2, "2.3")],
        answer: A("Nước: thể tích tăng (khoảng 7,7 cm³ — nở ra). Sáp: thể tích giảm (khoảng 6 cm³ — co lại).", "Water: the volume increased (about 7.7 cm³ — it expanded). Wax: the volume decreased (about 6 cm³ — it contracted).",
          "Bài 2.2, ý 6: đọc ống đong ở đáy mặt khum. Mở rộng 2.3: nước nở ra khi đông đặc, còn hầu hết các chất khác như sáp nến lại co lại. Ống nước sau khi đông vượt vạch 7, ống sáp xuống dưới vạch 7.",
          "Lesson 2.2, idea 6: read a measuring cylinder at the bottom of the meniscus. Going further 2.3: water expands when it freezes, while most other substances such as candle wax shrink. The frozen water is above the 7 mark and the wax below it.") },
      { id: "b", marks: 2, stim: [TXT("Lấy hai ống đong ra, để trong phòng 20 °C. Nước đá nóng chảy ở 0 °C; sáp nóng chảy ở 53 °C.", "The cylinders are taken out and left in a room at 20 °C. Frozen water melts at 0 °C; wax melts at 53 °C.")],
        ask: T("(b) Ở 20 °C, mỗi chất ở thể nào?", "(b) What state is each substance in at 20 °C?"),
        fields: [mc("water", STATES, 1), mc("wax", STATES, 0)],
        think: [T("So 20 °C với nhiệt độ nóng chảy của từng chất: cao hơn thì đã nóng chảy, thấp hơn thì vẫn rắn.", "Compare 20 °C with each melting point: above it the substance has melted, below it it is still solid."),
          T("Nước sôi ở 100 °C, nên ở 20 °C nó chưa thành khí.", "Water boils at 100 °C, so at 20 °C it is not a gas.")],
        links: [L(2, "2.2", 0), L(2, "2.2", 2)],
        answer: A("Nước: lỏng. Sáp: rắn.", "Water: liquid. Wax: solid.",
          "Bài 2.2, ý 1: chất rắn nóng chảy ở nhiệt độ nóng chảy; ý 3: nước sôi ở 100 °C. 20 °C cao hơn 0 °C nhưng thấp hơn 100 °C → nước lỏng; 20 °C thấp hơn 53 °C → sáp vẫn rắn.",
          "Lesson 2.2, idea 1: a solid melts at its melting point; idea 3: water boils at 100 °C. 20 °C is above 0 °C but below 100 °C → water is liquid; 20 °C is below 53 °C → wax is still solid.") },
      { id: "c1", marks: 1, stim: [TXT("Meera cho tinh thể copper sulfate màu xanh lam vào cốc nước. Copper sulfate hoà tan trong nước.", "Meera adds blue copper sulfate crystals to water in a beaker. The copper sulfate dissolves in the water.")],
        ask: T("(c)(i) Nêu một cách Meera nhìn thấy được rằng copper sulfate đã hoà tan.", "(c)(i) Give one way Meera could see that the copper sulfate had dissolved."),
        think: [T("Lúc đầu nước không màu và tinh thể nằm dưới đáy. Sau khi hoà tan, nước trông khác thế nào?", "At first the water is colourless and the blue grains sit at the bottom. After dissolving, how does the water look different?"),
          T("Còn các tinh thể thì sao — còn thấy chúng không?", "And the blue grains — can she still see them?")],
        links: [L(5, "5.4", 1), X(5, "5.4")],
        answer: A("Nước chuyển sang màu xanh lam; các tinh thể biến mất, không còn chất rắn.", "The water turns blue; the crystals disappear and no solid is left.",
          "Bài 5.4, ý 2: copper sulfate và nước tạo thành một hỗn hợp (để nước bay hơi thì lấy lại được copper sulfate). Mở rộng 5.4: chất hoà tan được trong nước tạo thành dung dịch; muối đã tan thì đi qua giấy lọc cùng nước — không còn hạt rắn. Copper sulfate có màu xanh lam, nên khi nó tan, màu xanh lan khắp nước và không còn thấy tinh thể.",
          "Lesson 5.4, idea 2: copper sulfate and water make a mixture (let the water evaporate and you get the copper sulfate back). Going further 5.4: a substance that dissolves in water makes a solution; dissolved salt passes through filter paper with the water — no solid grains are left. Copper sulfate is blue, so when it dissolves the blue colour spreads through the water and no crystals can be seen."),
        scheme: [P("nước có màu xanh / tinh thể biến mất / không còn chất rắn", "the water turns blue / the crystals disappear / no solid left",
          ["blue", "colour", "color", "disappear", "no solid", "can't see", "cannot see", "xanh", "màu", "biến mất", "không còn", "không thấy"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Nêu một cách làm copper sulfate hoà tan nhanh hơn.", "(c)(ii) Give one way to make the copper sulfate dissolve more quickly."),
        think: [T("Nghĩ tới lúc pha đường vào cốc nước: em làm gì cho đường tan nhanh?", "Think of stirring sugar into a drink: what do you do to make it dissolve faster?"),
          T("Nước nóng hay nước lạnh thì các hạt chuyển động nhanh hơn (bài 2.3, ý 10)?", "In hot or cold water do the particles move faster (lesson 2.3, idea 10)?")],
        links: [X(2, "2.7"), L(2, "2.3", 9)],
        answer: A("Khuấy (lắc) cốc; hoặc dùng nước nóng hơn / đun nóng; hoặc thêm nước.", "Stir (or shake) it; or use warmer water / heat it; or add more water.",
          "Mở rộng 2.7: chất rắn tan nhanh hơn khi khuấy, dùng nước ấm hơn hoặc nghiền nhỏ — các hạt nước va vào chất rắn nhiều hơn và nhanh hơn. Bài 2.3, ý 10: năng lượng truyền vào các hạt làm thay đổi cách chúng chuyển động — nước ấm hơn thì các hạt nước chuyển động nhanh hơn.",
          "Going further 2.7: a solid dissolves faster if you stir, use warmer water or crush it — the water particles then hit the solid more often and faster. Lesson 2.3, idea 10: energy transferred to particles changes how they move — in warmer water the water particles move faster."),
        scheme: [P("khuấy / lắc / đun nóng / dùng nước nóng hơn / thêm nước", "stir / shake / heat / use warmer water / add more water",
          ["stir", "shake", "mix", "heat", "warm", "hot", "more water", "khuấy", "lắc", "đun", "nóng", "ấm", "thêm nước"])] },
      { id: "d1", marks: 1, stim: [TXT("Meera rót một ít chất lỏng màu xanh trong cốc ra một cái đĩa và để trong phòng ấm một tuần. Một tuần sau, trong đĩa còn chất rắn màu xanh lam nhưng không còn chất lỏng.", "Meera pours some of the blue liquid from the beaker into a dish and leaves it in a warm room for a week. A week later there is a blue solid but no liquid in the dish.")],
        ask: T("(d)(i) Nước trong chất lỏng xanh đã đi đâu? Gọi tên quá trình.", "(d)(i) What happened to the water in the blue liquid? Name the process."),
        fields: [txt("", "evaporated", ["it evaporated", "evaporation", "evaporate", "evaporating", "bay hơi", "đã bay hơi", "nó bay hơi", "sự bay hơi"])],
        think: [T("Nước không còn trong đĩa mà cũng không ai đổ đi. Nó đã chuyển sang thể nào, và đi vào đâu?", "The water is gone, yet nobody poured it away. Which state did it change to, and where did it go?"),
          T("Quần áo phơi khô cũng nhờ quá trình này, dù không nóng tới 100 °C (Mở rộng 2.2).", "Washing on a line dries the same way, without reaching 100 °C (Going further 2.2).")],
        links: [L(2, "2.2", 1), L(2, "2.7", 11), L(5, "5.4", 1)],
        answer: A("Nước đã bay hơi (evaporated) vào không khí.", "The water evaporated into the air.",
          "Bài 2.2, ý 2: nước dần chuyển thành hơi nước vô hình — gọi là bay hơi; Mở rộng 2.2: bay hơi xảy ra ở mọi nhiệt độ. Bài 5.4, ý 2: để nước bay hơi thì copper sulfate ở lại.",
          "Lesson 2.2, idea 2: water gradually changes to invisible water vapour — evaporation; Going further 2.2: evaporation happens at any temperature. Lesson 5.4, idea 2: let the water evaporate and the copper sulfate is left.") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Chất rắn màu xanh còn lại trong đĩa là gì?", "(d)(ii) What is the blue solid left in the dish?"),
        fields: [txt("", "copper sulfate", ["copper sulphate", "copper sulfate crystals", "copper sulphate crystals", "crystals", "sulfate", "sulphate", "đồng sunfat", "đồng sulfate"])],
        think: [T("Chất lỏng xanh trong cốc được pha từ hai thứ. Một thứ đã bay đi. Thứ còn lại là gì?", "The blue liquid in the beaker was made from two things. One has gone into the air. What is the other?"),
          T("Màu xanh lam của chất rắn giống màu của thứ Meera cho vào cốc ở phần (c).", "The blue colour matches what Meera put into the beaker in part (c).")],
        links: [L(5, "5.4", 1), L(2, "2.7", 11)],
        answer: A("Copper sulfate (tinh thể copper sulfate).", "Copper sulfate (copper sulfate crystals).",
          "Bài 5.4, ý 2: hỗn hợp copper sulfate và nước — để nước bay hơi thì copper sulfate còn lại. Bài 2.7, ý 12: chất rắn hoà tan ở lại trong chén khi nước bay hơi hết.",
          "Lesson 5.4, idea 2: in a mixture of copper sulfate and water, let the water evaporate and the copper sulfate is left. Lesson 2.7, idea 12: the dissolved solid stays in the basin when all the water has evaporated.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "CSTQ6", topic: T("Nhiệt độ nóng chảy của bốn kim loại", "Melting points of four metals"), stimShows: true,
      stim: [{ type: "table", caption: T("Nhiệt độ nóng chảy của bốn kim loại", "Melting points of four metals"), head: [T("kim loại", "metal"), T("nhiệt độ nóng chảy (°C)", "melting point (°C)")],
        rows: [["gold", 1064], ["mercury", "−37"], ["sodium", 98], ["iron", 1540]], rowHead: true }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Kim loại nào trong bảng có nhiệt độ nóng chảy cao nhất? (Viết tên, không viết số.)", "(a)(i) Which metal in the table has the highest melting point? (Write its name, not the number.)"),
        fields: [txt("", "iron", ["sắt"])],
        think: [T("So bốn con số: số nào lớn nhất?", "Compare the four numbers: which is biggest?")],
        links: [L(5, "5.1", 3)],
        answer: A("Iron — sắt (1540 °C).", "Iron (1540 °C).",
          "Bài 5.1, ý 4: hầu hết kim loại có nhiệt độ nóng chảy cao. Trong bảng 1540 °C là lớn nhất, đó là sắt.", "Lesson 5.1, idea 4: most metals have high melting points. In the table 1540 °C is the largest — iron.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Kim loại nào có nhiệt độ nóng chảy thấp nhất? (Viết tên, không viết số.)", "(a)(ii) Which metal has the lowest melting point? (Write its name, not the number.)"),
        fields: [txt("", "mercury", ["thuỷ ngân", "thủy ngân"])],
        think: [T("Một số âm thì nhỏ hơn mọi số dương. Có số âm nào trong bảng không?", "A negative number is smaller than any positive one. Is there a negative number in the table?"),
          T("Kim loại này nóng chảy ở dưới 0 °C — nên ở nhiệt độ phòng nó là chất lỏng (Mở rộng 5.1 nhắc tới nó trong nhiệt kế cũ).", "This metal melts below 0 °C — so at room temperature it is a liquid (Going further 5.1 mentions it in old thermometers).")],
        links: [L(5, "5.1", 3), X(5, "5.1")],
        answer: A("Mercury — thuỷ ngân (−37 °C).", "Mercury (−37 °C).",
          "Bài 5.1, ý 4: hầu hết — không phải tất cả — kim loại có nhiệt độ nóng chảy cao. −37 °C là số nhỏ nhất trong bảng; thuỷ ngân là kim loại lỏng ở nhiệt độ phòng (Mở rộng 5.1).",
          "Lesson 5.1, idea 4: most — not all — metals have high melting points. −37 °C is the smallest number in the table; mercury is a liquid metal at room temperature (Going further 5.1).") },
      { id: "b", marks: 1, ask: T("(b) Vàng có thể ở thể khí, lỏng hoặc rắn. Khi đun vàng từ nhiệt độ phòng lên 1070 °C, vàng chuyển từ thể … sang thể …?", "(b) Gold can be a gas, a liquid or a solid. When gold is heated from room temperature to 1070 °C, it changes from a … to a …?"),
        fields: [mc("from", STATES, 0), mc("to", STATES, 1)],
        think: [T("Ở nhiệt độ phòng, chiếc nhẫn vàng ở thể gì?", "At room temperature, what state is a gold ring in?"),
          T("1070 °C so với nhiệt độ nóng chảy của vàng trong bảng: đã qua chưa?", "Is 1070 °C past the melting point of gold in the table?")],
        links: [L(2, "2.2", 0), L(2, "2.3", 2)],
        answer: A("Từ rắn (solid) sang lỏng (liquid) — 1070 °C vừa vượt 1064 °C.", "From a solid to a liquid — 1070 °C is just above 1064 °C.",
          "Bài 2.2, ý 1: chất rắn nóng chảy thành lỏng ở nhiệt độ nóng chảy; bài 2.3, ý 3: đun mạnh thì các hạt dao động mạnh tới mức thoát khỏi khuôn mẫu cố định. Vàng rắn ở nhiệt độ phòng, 1070 °C > 1064 °C nên nó nóng chảy.",
          "Lesson 2.2, idea 1: a solid melts into a liquid at its melting point; lesson 2.3, idea 3: heated strongly, the particles vibrate so much they leave their fixed pattern. Gold is solid at room temperature, and 1070 °C > 1064 °C, so it melts.") },
      { id: "c", marks: 1, stim: [TXT("Đun chảy 5 g vàng rồi rót toàn bộ vào khuôn để đúc một mặt dây chuyền hình ngôi sao.", "5 g of gold is melted and all of it is poured into a mould to make a star-shaped pendant.")],
        ask: T("(c) Mặt dây chuyền bằng vàng nặng bao nhiêu gam?", "(c) What is the mass of the gold pendant?"),
        fields: [num("g", 5, 0, "g")],
        think: [T("Khi vàng nóng chảy rồi đông đặc lại, các hạt vàng có mất đi hay biến thành hạt khác không (Mở rộng 2.3)?", "When gold melts and freezes again, are any gold particles lost or changed into other particles (Going further 2.3)?"),
          T("Toàn bộ vàng đã được rót vào khuôn.", "All of the gold was poured into the mould.")],
        links: [X(2, "2.3"), L(8, "8.1", 2)],
        answer: A("5 g.", "5 g.",
          "Mở rộng 2.3: khi chuyển thể, các hạt không biến thành hạt khác — chỉ cách sắp xếp thay đổi. Bài 8.1, ý 3: nóng chảy là biến đổi vật lí, không tạo chất mới. Toàn bộ 5 g vàng đều vào khuôn, nên mặt dây chuyền nặng 5 g.",
          "Going further 2.3: in a change of state the particles do not turn into other particles — only their arrangement changes. Lesson 8.1, idea 3: melting is a physical change, no new substance. All 5 g went into the mould, so the pendant is 5 g.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "CSTQ7", topic: T("Mô hình nước bào mòn đá bằng một thỏi nước đá", "Using ice to model running water wearing rock away"),
      stim: [TXT("Zoë muốn tìm hiểu nước chảy bào mòn đá thế nào. Bạn dùng một thỏi nước đá dài thay cho đá, đặt trong bồn rửa và cho một dòng nước lạnh nhỏ chảy chầm chậm lên trên.", "Zoë wants to investigate how running water wears rock away. She uses a long piece of ice instead of rock, stands it in a sink and lets a thin stream of cold water run slowly over it."),
        SVG(Q7_SINK, "Thỏi nước đá trong bồn rửa dưới dòng nước nhỏ (vẽ lại theo đề).", "The piece of ice in the sink under a thin stream of water (redrawn from the paper).")], items: [
      { id: "a", marks: 1, ask: T("(a) Dòng nước nhỏ bắt đầu làm đổi hình dạng thỏi nước đá. Đỉnh thỏi đá sẽ có hình gì?", "(a) The thin stream starts to change the shape of the ice. What shape forms in the top of the piece of ice?"),
        think: [T("Dòng nước chỉ rơi vào một chỗ nhỏ ở giữa đỉnh thỏi đá. Chỗ đó mòn nhanh hơn hay chậm hơn phần rìa?", "The stream falls on one small spot in the middle of the top. Does that spot wear away faster or slower than the edges?"),
          T("Một chỗ bị mòn sâu xuống so với xung quanh thì gọi là gì?", "What do you call a place worn down lower than its surroundings?")],
        links: [L(2, "2.2", 0), L(2, "2.3", 2)],
        answer: A("Một chỗ lõm (hố, vết trũng) ở giữa đỉnh thỏi đá.", "A dip (a hollow / hole / dent) in the middle of the top.",
          "Bài 2.3, ý 3: các hạt nhận đủ năng lượng thì rời khuôn mẫu cố định — chất rắn nóng chảy. Dòng nước chỉ chạm (và truyền nhiệt, đẩy đi) ở một chỗ, nên chỗ đó mòn và tan nhanh nhất, tạo thành chỗ lõm.",
          "Lesson 2.3, idea 3: particles given enough energy leave their fixed pattern — the solid melts. The stream only touches (warms and washes) one spot, so that spot wears and melts fastest, making a dip."),
        scheme: [P("một chỗ lõm / hố / vết trũng ở đỉnh", "a dip / hollow / hole / dent in the top",
          ["dip", "hollow", "hole", "dent", "groove", "lõm", "hố", "trũng", "lỗ"])] },
      { id: "b", marks: 1, ask: T("(b) Thí nghiệm này không thật sự cho thấy đá bị nước bào mòn: thỏi đá chỉ mòn một chút, còn chủ yếu nó nhỏ đi vì một lí do khác. Vì sao thỏi đá nhỏ đi?", "(b) This was not a good model of rock being worn away: the ice wore down a little but mostly got smaller for a different reason. Why did the ice get smaller?"),
        think: [T("Đá thật để trong bồn rửa thì không tự nhỏ đi. Thỏi nước đá thì khác ở điểm nào?", "A real rock in a sink does not shrink by itself. How is the ice different?"),
          T("Nước lạnh từ vòi và không khí trong phòng đều ấm hơn 0 °C (bài 2.2, ý 1).", "The cold tap water and the room air are both warmer than 0 °C (lesson 2.2, idea 1).")],
        links: [L(2, "2.2", 0), X(2, "2.2")],
        answer: A("Nước đá nóng chảy (tan) vì nước và không khí xung quanh ấm hơn 0 °C.", "The ice melted, because the water and the air around it were warmer than 0 °C.",
          "Bài 2.2, ý 1: nước đá để ở nơi ấm thì nóng chảy thành nước lỏng; Mở rộng 2.2: nước đá tinh khiết nóng chảy ở 0 °C. Nước máy «lạnh» vẫn trên 0 °C, nên nó truyền nhiệt và làm đá tan — đá thật thì không tan như thế.",
          "Lesson 2.2, idea 1: ice left in a warm place melts into liquid water; Going further 2.2: pure ice melts at 0 °C. 'Cold' tap water is still above 0 °C, so it gives heat to the ice and melts it — a real rock would not melt."),
        scheme: [P("đá nóng chảy / tan (vì nước, không khí ấm hơn)", "it melted (because the water / air was warmer)",
          ["melt", "warm", "nóng chảy", "tan", "ấm"])] },
      { id: "c", marks: 1, stim: [TXT("Zoë đo chiều cao thỏi đá ở các thời điểm khác nhau và vẽ biểu đồ cột. Cột ở phút thứ 3 còn thiếu.", "Zoë measures the height of the ice at different times and draws a bar chart. The bar for 3 minutes is missing."),
          SVG(Q7_BARS, "Biểu đồ cột chiều cao thỏi đá (cm) theo thời gian (phút); chưa có cột ở phút 3.", "Bar chart of the height of the ice (cm) against time (min); no bar yet at 3 minutes.")],
        ask: T("(c) Vẽ cột chiều cao thỏi đá ở phút thứ 3. Cao khoảng bao nhiêu?", "(c) Draw in the bar for the height of the ice after 3 minutes. About how tall should it be?"),
        think: [T("Chiều cao ở phút 2 và phút 4 là bao nhiêu? Thỏi đá chỉ nhỏ đi, không lớn lên.", "What are the heights at 2 and at 4 minutes? The ice only gets shorter, never taller."),
          T("Vậy cột phút 3 phải nằm giữa hai cột đó.", "So the 3-minute bar must lie between those two.")],
        links: [L(2, "2.2", 9), L(2, "2.2", 0)],
        answer: A("Một cột ở phút 3 cao khoảng 9 cm (bất kì giá trị nào từ 8 đến 10 cm).", "A bar at 3 minutes about 9 cm tall (anywhere from 8 to 10 cm).",
          "Bài 2.2, ý 10: đọc đồ thị theo thời gian rồi mô tả xu hướng. Chiều cao giảm dần: 17 → 15 → 10 → ? → 8 cm, nên ở phút 3 phải nằm giữa 10 cm và 8 cm.",
          "Lesson 2.2, idea 10: read a graph against time and describe the trend. The height keeps falling: 17 → 15 → 10 → ? → 8 cm, so at 3 minutes it must be between 10 cm and 8 cm."),
        scheme: [P("cột ở phút 3 cao từ 8 đến 10 cm", "a bar at 3 minutes between 8 and 10 cm tall", ["9 cm", "8 cm", "10 cm", "between", "giữa", "khoảng 9"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "CSTQ8", topic: T("Lấy nước tinh khiết từ nước không tinh khiết", "Getting pure water from impure water"),
      stim: [SVG(Q8_STILL, "Dụng cụ dùng để thu nước tinh khiết từ nước không tinh khiết (vẽ lại theo đề).", "The apparatus used to get pure water from impure water (redrawn from the paper).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nhiệt kế chỉ bao nhiêu độ C?", "(a)(i) What temperature would the thermometer show?"),
        fields: [num("°C", 99, 1, "°C")],
        think: [T("Bầu nhiệt kế nằm trong hơi nước bốc lên từ bình. Khi nước trong bình reo mạnh, hơi đó nóng bao nhiêu?", "The thermometer bulb sits in the steam rising from the flask. While the water bubbles hard, how hot is that steam?"),
          T("Xem con số đặc biệt của nước ở bài 2.2, ý 3.", "Look up the special temperature of water in lesson 2.2, idea 3.")],
        links: [L(2, "2.2", 2), X(2, "2.2")],
        answer: A("Khoảng 100 °C (mọi số từ 98 đến 100, ví dụ 99 °C, đều được).", "About 100 °C (anything from 98 to 100, e.g. 99 °C, is accepted).",
          "Bài 2.2, ý 3: nước sôi ở 100 °C; Mở rộng 2.2: khi nước đang sôi, nhiệt độ giữ khoảng 100 °C dù vẫn đun. Nhiệt kế đo hơi nước đi vào ống nên chỉ khoảng 100 °C.",
          "Lesson 2.2, idea 3: water boils at 100 °C; Going further 2.2: while water boils its temperature stays at about 100 °C. The thermometer measures the steam going into the tube, so it reads about 100 °C.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Bộ phận R có tác dụng gì?", "(a)(ii) What is the job of the piece of apparatus labelled R?"),
        think: [T("Vào R là hơi nước nóng; ra khỏi R là nước nhỏ giọt vào bình. Ở giữa đã xảy ra sự chuyển thể nào?", "Hot steam goes into R; water drips out of R into the flask. Which change of state happens in between?"),
          T("Vì sao R có nước lạnh từ vòi chảy quanh (bài 5.4, ý 4)?", "Why does cold tap water flow around R (lesson 5.4, idea 4)?")],
        links: [L(5, "5.4", 2), L(5, "5.4", 3), L(2, "2.3", 4)],
        answer: A("R (ống sinh hàn) làm lạnh hơi nước để nó ngưng tụ thành nước lỏng.", "R (the condenser) cools the water vapour so it condenses into liquid water.",
          "Bài 5.4, ý 3–4: trong ống sinh hàn, nước lạnh làm hơi nước ngưng tụ trở lại thành nước lỏng. Bài 2.3, ý 5: hạt khí gặp bề mặt lạnh thì truyền nhiệt, chậm lại và ngưng tụ. Chỉ nói «làm lạnh» là chưa đủ — phải nói hơi thành lỏng.",
          "Lesson 5.4, ideas 3–4: in the condenser cold water makes the steam condense back into liquid water. Lesson 2.3, idea 5: gas particles at a cold surface lose heat, slow down and condense. Just 'cools it' is not enough — say the vapour becomes liquid."),
        scheme: [P("làm hơi nước ngưng tụ / biến khí thành lỏng", "condenses the water vapour / turns the gas into a liquid",
          ["condens", "into liquid", "into water", "gas to liquid", "ngưng tụ", "thành nước", "thành lỏng", "khí thành"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Gọi tên quá trình làm sạch nước theo cách này.", "(a)(iii) Name the process that purifies water in this way."),
        fields: [txt("", "distillation", ["distilling", "distil", "distill", "chưng cất", "sự chưng cất"])],
        think: [T("Quá trình gồm hai bước: đun mạnh, rồi làm lạnh hơi thành nước. Nước làm theo cách này cho bệnh viện, phòng thí nghiệm có tên riêng (Mở rộng 5.4).", "The process is: heat hard, then cool the vapour back into water. Water made this way for hospitals and labs has its own name (Going further 5.4).")],
        links: [X(5, "5.4"), L(5, "5.4", 4)],
        answer: A("Chưng cất (distillation).", "Distillation.",
          "Mở rộng 5.4: nước cất cho phòng thí nghiệm và bệnh viện được làm bằng chưng cất, giống thí nghiệm ống sinh hàn. Bài 5.4, ý 5: tách được vì các chất có nhiệt độ sôi khác nhau — nước bay hơi, chất bẩn ở lại.",
          "Going further 5.4: distilled water for labs and hospitals is made by distillation, like the condenser experiment. Lesson 5.4, idea 5: it works because the substances have different boiling points — water boils off, the impurities stay behind.") },
      { id: "b1", marks: 4, stimShows: true,
        stim: [SVG(Q8_ARROWS, "Các hạt của một chất khí (trái), chất rắn (giữa) và chất lỏng (phải); mỗi mũi tên A–D là một sự chuyển thể.", "Particles in a gas (left), a solid (middle) and a liquid (right); each arrow A–D is a change of state."),
          TXT("Chọn từ: boiling, condensing, distilling, evaporating, filtering, freezing, melting.", "Choose from: boiling, condensing, distilling, evaporating, filtering, freezing, melting.")],
        ask: T("(b)(i) Gọi tên sự chuyển thể A, B, C và D (dùng các từ cho sẵn).", "(b)(i) Name the changes of state A, B, C and D (use the words given)."),
        fields: [txt("A", "evaporating", ["boiling", "evaporation", "evaporate", "boil", "bay hơi", "sôi"]), txt("B", "melting", ["melt", "nóng chảy"]),
          txt("C", "freezing", ["freeze", "đông đặc"]), txt("D", "condensing", ["condensation", "condense", "ngưng tụ"])],
        think: [T("Trước hết nhận ra mỗi ô: hạt xa nhau, hạt xếp hàng, hạt sát nhau nhưng lộn xộn.", "First recognise each box: particles far apart, particles in rows, particles packed but jumbled."),
          T("Mỗi mũi tên đi từ ô nào tới ô nào? Hai từ trong danh sách là cách tách hỗn hợp, không phải sự chuyển thể.", "Each arrow goes from which box to which? Two words in the list are ways of separating mixtures, not changes of state.")],
        links: [L(2, "2.1", 7), L(2, "2.2", 3), L(2, "2.3", 4)],
        answer: A("A: evaporating (hoặc boiling) — lỏng → khí. B: melting — rắn → lỏng. C: freezing — lỏng → rắn. D: condensing — khí → lỏng.",
          "A: evaporating (or boiling) — liquid → gas. B: melting — solid → liquid. C: freezing — liquid → solid. D: condensing — gas → liquid.",
          "Bài 2.1, ý 7–8 giúp nhận ra ô: trái là khí, giữa là rắn, phải là lỏng. Bài 2.2, ý 1–4: rắn → lỏng là nóng chảy, lỏng → khí là bay hơi / sôi, khí → lỏng là ngưng tụ, lỏng → rắn là đông đặc. Chưng cất và lọc là cách tách chất.",
          "Lesson 2.1, ideas 7–8 identify the boxes: left gas, middle solid, right liquid. Lesson 2.2, ideas 1–4: solid → liquid is melting, liquid → gas is evaporating / boiling, gas → liquid is condensing, liquid → solid is freezing. Distilling and filtering are separation methods.") },
      { id: "b2", marks: 2, ask: T("(b)(ii) Nhìn lại dụng cụ ở phần (a). Sự chuyển thể nào (A, B, C hay D) xảy ra trong bình cầu đáy tròn? Và trong bộ phận R?", "(b)(ii) Look back at the apparatus in part (a). Which change of state (A, B, C or D) happens in the round-bottomed flask? And in R?"),
        fields: [mc("round-bottomed flask", ABCD, 0), mc("R", ABCD, 3)],
        think: [T("Trong bình cầu, nước bị đun tới sôi. Nó chuyển từ thể nào sang thể nào?", "In the flask the water is boiled. Which state does it go from and to?"),
          T("Trong R, hơi gặp ống lạnh. Dùng câu trả lời của em ở (a)(ii).", "In R the vapour meets the cold tube. Use your answer to (a)(ii).")],
        links: [L(2, "2.2", 2), L(5, "5.4", 3)],
        answer: A("Bình cầu: A (nước sôi, lỏng → khí). R: D (hơi ngưng tụ, khí → lỏng).", "Flask: A (the water boils, liquid → gas). R: D (the vapour condenses, gas → liquid).",
          "Bài 2.2, ý 3: đun nước tới 100 °C thì nước sôi thành hơi — mũi tên A (lỏng → khí). Bài 5.4, ý 4: trong ống sinh hàn hơi ngưng tụ trở lại thành nước — mũi tên D (khí → lỏng).",
          "Lesson 2.2, idea 3: water heated to 100 °C boils into steam — arrow A (liquid → gas). Lesson 5.4, idea 4: in the condenser the steam condenses back into water — arrow D (gas → liquid).") }
    ] }
  ] });
})();

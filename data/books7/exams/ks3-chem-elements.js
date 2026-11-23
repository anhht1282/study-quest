// 📝 KS3 Chemistry topic pack "Elements and Compounds" (Access Tuition), part 3 of exam "ks3-chem". Format: EXAM_GUIDE.md.
// Questions are retold in our own words; keys follow the official mark scheme (KS3-Elements-and-Compounds-MS.pdf).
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

  const ABCDE = ["A", "B", "C", "D", "E"];
  const PAIRS5 = ["A and B", "A and C", "A and D", "A and E", "B and C", "B and D", "B and E", "C and D", "C and E", "D and E"];
  const TYPES = [T("hợp chất", "a compound"), T("nguyên tố", "an element"), T("hỗn hợp", "a mixture")];

  // Q4(a): five substances (grey, white, black = atoms of three different elements)
  const Q4_FIVE = (function () {
    let s = SVG0(350, 236);
    s += rect(8, 8, 100, 80) + grid(10, 10, 8, 6, 6, "g") + tx(58, 104, "A", "middle", 13, true);
    s += rect(125, 8, 100, 80) + mol(140, 22, ["b", "g"], 0, 6) + mol(200, 24, ["b", "g"], -50, 6) + mol(196, 70, ["b", "g"], 50, 6) +
      at(170, 44, "w", 6) + at(140, 60, "w", 6) + at(156, 78, "w", 6) + tx(175, 104, "B", "middle", 13, true);
    s += rect(242, 8, 100, 80) + scatter([[256, 22], [326, 26], [284, 42], [284, 62], [256, 74], [330, 72]], 6, "w") + tx(292, 104, "C", "middle", 13, true);
    let d = rect(66, 124, 100, 80);
    [[76, 136, 0], [120, 138, 10], [80, 162, -10], [124, 164, 0], [78, 190, 5], [122, 191, -5]].forEach(function (m) {
      d += mol(m[0], m[1], ["w", "b", "w"], m[2], 5.5);
    });
    s += d + tx(116, 220, "D", "middle", 13, true);
    let e = rect(184, 124, 100, 80);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) {
      if ((i * 5 + j * 3) % 13 === 4) continue;
      e += at(192 + i * 12 + Math.sin(i * 3.1 + j * 7.7) * 2 + (j % 2) * 3, 133 + j * 12 + Math.cos(i * 5.3 + j * 2.9) * 2, "b", 6);
    }
    s += e + tx(234, 220, "E", "middle", 13, true);
    return s + "</svg>";
  })();
  // Q4(b): substance P + substance Q → substance R
  const Q4_REACT = (function () {
    let s = SVG0(350, 120);
    s += rect(6, 10, 90, 80) + at(30, 83, "g", 6) + at(42, 83, "g", 6) + at(54, 83, "g", 6);
    s += tx(110, 56, "+", "middle", 18) + rect(124, 10, 90, 80) + mol(138, 28, ["w", "w"], -40, 6) + mol(180, 26, ["w", "w"], 0, 6) + mol(160, 70, ["w", "w"], -50, 6);
    s += arrow(220, 50, 238, 50) + rect(244, 10, 100, 80) + mol(258, 30, ["w", "g", "w"], 0, 6) + mol(298, 62, ["w", "g", "w"], -40, 6) + mol(316, 26, ["w", "g", "w"], 30, 6);
    s += tx(51, 108, "substance P", "middle", 11, true) + tx(169, 108, "substance Q", "middle", 11, true) + tx(294, 108, "substance R", "middle", 11, true);
    return s + "</svg>";
  })();
  // Q5: the tin of paint has settled into two layers
  const Q5_TIN = (function () {
    let s = SVG0(320, 150);
    s += "<path d='M30,20 V130 H170 V20'/>" + ln(31, 40, 169, 40, " stroke-width='1'");
    s += "<path d='M31,112 H169 V129 H31 Z' fill='currentColor' fill-opacity='0.45' stroke='none'/>";
    s += ln(170, 70, 196, 70, " stroke-width='1'") + tx(200, 74, "liquid", "start", 11);
    s += ln(170, 120, 196, 120, " stroke-width='1'") + tx(200, 116, "particles of insoluble", "start", 11) + tx(200, 129, "titanium dioxide", "start", 11);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "elements", order: 3, title: T("Nguyên tố và hợp chất", "Elements and compounds"),
    paper: T("Bỏ câu 2 (trùng câu 3 của phần «Chuyển thể») và câu 7 (trùng câu 5 của phần «Thuyết hạt»).", "Skipped Q2 (the same as Q3 in 'Changes of state') and Q7 (the same as Q5 in 'Particle theory')."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "ELMQ1", topic: T("Năm nguyên tố bí ẩn và công thức oxide của sắt", "Five mystery elements and the formulae of iron oxides"),
      stim: [{ type: "table", caption: T("Thông tin về năm nguyên tố A–E", "Information about five elements A–E"),
        head: [T("nguyên tố", "element"), T("nhiệt độ nóng chảy (°C)", "melting point (°C)"), T("nhiệt độ sôi (°C)", "boiling point (°C)"), T("dẫn điện", "conducts electricity"), T("màu", "colour")],
        rows: [["A", "−7", 59, "no", "brown"], ["B", "−218", "−183", "no", "colourless"], ["C", 1535, 2750, "yes", "silvery"], ["D", 113, 445, "no", "yellow"], ["E", 1083, 2567, "yes", "orange"]], rowHead: true }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Hai nguyên tố nào có lẽ là kim loại? (Cả hai đúng mới được điểm.)", "(a)(i) Which two of these elements are likely to be metals? (Both are needed for the mark.)"),
        fields: [mc("", PAIRS5, 8)],
        think: [T("Cột nào cho biết ngay đó là kim loại (bài 5.1, ý 7)?", "Which column gives a metal away at once (lesson 5.1, idea 7)?"),
          T("Kiểm tra thêm: kim loại thường có nhiệt độ nóng chảy cao hay thấp (bài 5.1, ý 4)?", "Check: do metals usually have high or low melting points (lesson 5.1, idea 4)?")],
        links: [L(5, "5.1", 6), L(5, "5.1", 3)],
        answer: A("C và E — cả hai dẫn điện và có nhiệt độ nóng chảy rất cao (C trông như sắt, E như đồng).", "C and E — both conduct electricity and have very high melting points (C is like iron, E like copper).",
          "Bài 5.1, ý 7: kim loại dẫn điện tốt; ý 4: hầu hết kim loại có nhiệt độ nóng chảy và sôi cao. Chỉ C và E dẫn điện, và cả hai nóng chảy trên 1000 °C.",
          "Lesson 5.1, idea 7: metals are good conductors of electricity; idea 4: most metals have high melting and boiling points. Only C and E conduct, and both melt above 1000 °C.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nguyên tố nào ở thể lỏng ở nhiệt độ phòng (khoảng 20 °C)?", "(a)(ii) Which element is a liquid at room temperature (about 20 °C)?"),
        fields: [mc("", ABCDE, 0)],
        think: [T("Để là chất lỏng ở 20 °C, chất đó phải đã nóng chảy (nhiệt độ nóng chảy dưới 20 °C) nhưng chưa sôi (nhiệt độ sôi trên 20 °C).", "To be a liquid at 20 °C it must already have melted (melting point below 20 °C) but not yet boiled (boiling point above 20 °C)."),
          T("Kiểm tra từng dòng. Cẩn thận với dòng có cả hai số đều âm.", "Check every row. Careful with the row where both numbers are negative.")],
        links: [L(2, "2.2", 0), L(2, "2.2", 2)],
        answer: A("A — nóng chảy ở −7 °C, sôi ở 59 °C, nên ở 20 °C nó là chất lỏng.", "A — it melts at −7 °C and boils at 59 °C, so at 20 °C it is a liquid.",
          "Bài 2.2, ý 1 và 3: trên nhiệt độ nóng chảy chất rắn đã thành lỏng; tới nhiệt độ sôi chất lỏng mới sôi thành khí. Với A: −7 < 20 < 59 → lỏng. B sôi ở −183 °C nên là khí; C, D, E nóng chảy trên 20 °C nên là rắn.",
          "Lesson 2.2, ideas 1 and 3: above its melting point a solid has become liquid; only at its boiling point does a liquid boil into a gas. For A: −7 < 20 < 59 → liquid. B boils at −183 °C so it is a gas; C, D and E melt above 20 °C so they are solids.") },
      { id: "b", marks: 1, ask: T("(b) Kí hiệu hoá học của đồng (copper) là gì?", "(b) What is the chemical symbol for copper?"),
        fields: [mc("", ["Cr", "Cu", "C", "Co", "Ca"], 1)],
        think: [T("Mở rộng 2.5: nhiều kí hiệu lấy từ tên Latin. Tên Latin của đồng là gì?", "Going further 2.5: many symbols come from Latin names. What is copper's Latin name?"),
          T("Chữ C một mình đã là của một nguyên tố khác (có trong than).", "C on its own already belongs to another element (the one in charcoal).")],
        links: [X(2, "2.5"), L(2, "2.5", 7)],
        answer: A("Cu.", "Cu.",
          "Mở rộng 2.5: Cu (đồng) lấy từ tên Latin «cuprum». Bài 2.5, ý 8: chữ đầu viết hoa, chữ thứ hai viết thường. C là carbon, Ca là calcium, Co là cobalt, Cr là chromium.",
          "Going further 2.5: Cu (copper) comes from the Latin 'cuprum'. Lesson 2.5, idea 8: first letter upper case, second lower case. C is carbon, Ca calcium, Co cobalt, Cr chromium.") },
      { id: "c", marks: 2, ask: T("(c) Đếm số nguyên tử sắt và số nguyên tử oxygen trong công thức FeO và Fe₂O₃. (Đúng cả 4 số: 2 điểm; đúng 2–3 số: 1 điểm.)", "(c) How many atoms of iron and of oxygen are shown in the formulae FeO and Fe₂O₃? (All 4 numbers right: 2 marks; 2–3 right: 1 mark.)"),
        fields: [num("FeO: iron", 1, 0, ""), num("FeO: oxygen", 1, 0, ""), num("Fe₂O₃: iron", 2, 0, ""), num("Fe₂O₃: oxygen", 3, 0, "")],
        think: [T("Fe là sắt, O là oxygen. Số nhỏ nằm bên dưới, bên phải kí hiệu nào thì thuộc về kí hiệu đó.", "Fe is iron and O is oxygen. A small number belongs to the symbol just before it (below and to the right)."),
          T("Kí hiệu không có số nhỏ đi kèm nghĩa là bao nhiêu nguyên tử (bài 2.6, ý 9)?", "A symbol with no small number means how many atoms (lesson 2.6, idea 9)?")],
        links: [L(2, "2.6", 8), L(2, "2.6", 7)],
        answer: A("FeO: 1 nguyên tử sắt, 1 nguyên tử oxygen. Fe₂O₃: 2 nguyên tử sắt, 3 nguyên tử oxygen.", "FeO: 1 iron atom and 1 oxygen atom. Fe₂O₃: 2 iron atoms and 3 oxygen atoms.",
          "Bài 2.6, ý 9: số nhỏ bên dưới, bên phải kí hiệu cho biết số nguyên tử của nguyên tố đó; không có số nghĩa là một. FeO không có số nào → 1 và 1. Fe₂O₃: số 2 sau Fe, số 3 sau O → 2 và 3.",
          "Lesson 2.6, idea 9: the small number below and to the right of a symbol is the number of atoms of that element; no number means one. FeO has no numbers → 1 and 1. Fe₂O₃: 2 after Fe, 3 after O → 2 and 3.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "ELMQ3", topic: T("Sáu đồ vật làm từ những vật liệu khác nhau", "Six objects made from different materials"),
      stim: [TXT("Đề vẽ sáu đồ vật: một cái đinh sắt (iron nail), một kẹp giấy bằng thép (steel paper-clip), đôi bông tai bằng bạc (silver earrings), một chiếc nhẫn vàng (gold ring), một vòng tay bằng đồng (copper bracelet) và một vỏ lon nhôm (aluminium can).",
        "The paper shows six objects: an iron nail, a steel paper-clip, silver earrings, a gold ring, a copper bracelet and an aluminium can.")], items: [
      { id: "a1", marks: 1, ask: T("(a) Điền vào chỗ trống: «Các đồ vật này đều làm từ những vật liệu thuộc loại …»", "(a) Fill the gap: 'The objects are made from materials that are all types of …'"),
        fields: [mc("", [T("phi kim", "non-metal"), T("kim loại", "metal"), T("nhựa", "plastic"), T("gốm", "ceramic")], 1)],
        think: [T("Cả sáu vật liệu đều sáng bóng và dẫn điện. Chúng thuộc vùng nào của bảng tuần hoàn (Mở rộng 5.1)?", "All six materials are shiny and conduct electricity. Which region of the Periodic Table are they in (Going further 5.1)?")],
        links: [L(5, "5.1", 1), L(5, "5.1", 6), X(5, "5.1")],
        answer: A("Kim loại (metal).", "Metal.",
          "Bài 5.1, ý 2 và 7: kim loại sáng bóng khi mới cắt hoặc đánh bóng, và dẫn điện tốt. Cả sáu đồ vật đều làm bằng kim loại (thép là hợp kim của sắt, bài 5.3).",
          "Lesson 5.1, ideas 2 and 7: metals are shiny when cut or polished and conduct electricity well. All six objects are made of metals (steel is an alloy of iron, lesson 5.3).") },
      { id: "a2", marks: 1, ask: T("(a) Điền tiếp: «Mọi vật liệu này đều dẫn điện tốt và dẫn … tốt.»", "(a) Fill the next gap: 'All the materials are good conductors of electricity and of …'"),
        fields: [mc("", [T("âm thanh", "sound"), T("nhiệt", "heat"), T("ánh sáng", "light"), T("từ tính", "magnetism")], 1)],
        think: [T("Vì sao cầm thìa kim loại khuấy nồi canh nóng thì tay thấy nóng dần?", "Why does a metal spoon in hot soup make your hand warm?"),
          T("Bài 5.1, ý 5 nói kim loại dẫn thứ gì ra khỏi tay em, nên chạm vào thấy lạnh?", "Lesson 5.1, idea 5: what do metals carry away from your hand, so they feel cold?")],
        links: [L(5, "5.1", 4)],
        answer: A("Nhiệt (heat / thermal energy).", "Heat (thermal energy).",
          "Bài 5.1, ý 5: kim loại dẫn nhiệt tốt — khi chạm vào, chúng dẫn nhiệt từ tay đi nên ta thấy lạnh.",
          "Lesson 5.1, idea 5: metals are good conductors of heat — they conduct heat away from your hand, so they feel cold.") },
      { id: "b", marks: 1, stimShows: true, ask: T("(b) Trong sáu đồ vật, kể một đồ vật có thể bị gỉ.", "(b) From the six objects, name one that could rust."),
        fields: [txt("", "iron nail", ["nail", "iron", "steel paper-clip", "steel paper clip", "paper-clip", "paper clip", "steel", "clip", "đinh sắt", "đinh", "sắt", "kẹp giấy", "thép"])],
        think: [T("Mở rộng 2.7: những kim loại nào bị gỉ?", "Going further 2.7: which metals rust?"),
          T("Trong danh sách, tìm đồ vật làm từ một trong các kim loại đó (nhớ: một hợp kim có thể chứa chủ yếu kim loại đó, bài 5.3, ý 3).", "In the list, find an object made from one of those (remember: an alloy can be mostly that metal, lesson 5.3, idea 3).")],
        links: [X(2, "2.7"), L(5, "5.3", 2)],
        answer: A("Cái đinh sắt (iron nail) — hoặc kẹp giấy bằng thép.", "The iron nail (or the steel paper-clip).",
          "Mở rộng 2.7: chỉ sắt và thép bị gỉ; các kim loại như đồng, vàng không bị gỉ (bạc và nhôm cũng không gỉ). Bài 5.3, ý 3: thép là sắt trộn với carbon. Vậy đinh sắt và kẹp giấy thép có thể bị gỉ.",
          "Going further 2.7: only iron and steel rust; metals such as copper and gold do not (nor do silver and aluminium). Lesson 5.3, idea 3: steel is iron mixed with carbon. So the iron nail and the steel paper-clip can rust.") },
      { id: "c1", marks: 1, stim: [TXT("Hình trên đề: một đoạn dây cáp điện có lõi dây đồng, bọc bên ngoài là một lớp vật liệu cách điện, nối vào phích cắm.", "The paper's drawing: part of an electric cable with copper wires inside, covered by an insulating material, going into a plug.")],
        ask: T("(c)(i) Có thể dùng vật liệu gì bọc quanh dây để cách điện?", "(c)(i) What material could be put around the wires to insulate them?"),
        fields: [txt("", "plastic", ["PVC", "rubber", "nhựa", "cao su", "nhựa PVC"])],
        think: [T("Nhìn sợi dây sạc hay dây quạt ở nhà: lớp vỏ ngoài mềm, dẻo, nhiều màu làm bằng gì?", "Look at a phone charger or fan cable at home: what is the soft, bendy, coloured outer layer made of?"),
          T("Vật liệu đó phải không cho dòng điện chạy qua (bài 5.1, ý 10; Mở rộng 5.1).", "It must not let electricity through (lesson 5.1, idea 10; Going further 5.1).")],
        links: [X(5, "5.1"), L(5, "5.1", 9), L(9, "9.4", 7)],
        answer: A("Nhựa (plastic, ví dụ PVC) hoặc cao su (rubber).", "Plastic (such as PVC) or rubber.",
          "Mở rộng 5.1: dây điện trong nhà có lõi đồng bọc nhựa — lõi kim loại dẫn điện, vỏ nhựa cách điện. Bài 5.1, ý 10: phi kim và những vật liệu không dẫn điện tốt là chất cách điện.",
          "Going further 5.1: house wiring has a copper core covered in plastic — the metal conducts, the plastic insulates. Lesson 5.1, idea 10: materials that do not conduct electricity well are insulators.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Vì sao cần lớp vật liệu cách điện này?", "(c)(ii) Why is this insulating material needed?"),
        think: [T("Nếu tay em chạm vào lõi đồng trần khi đang có điện thì sao?", "What would happen if your hand touched the bare copper while it was switched on?"),
          T("Chỉ viết «để cách điện» không được điểm vì đề đã nói. Hãy nói nó giữ an toàn cho ai, khỏi điều gì.", "Writing 'to insulate them' scores nothing — the question says that. Say who it keeps safe, and from what.")],
        links: [X(5, "5.1"), L(9, "9.4", 7)],
        answer: A("Để người dùng không bị điện giật (và để các dây không chạm vào nhau gây chập điện).", "To stop people getting an electric shock (and to stop the wires touching each other and short-circuiting).",
          "Mở rộng 5.1: vỏ nhựa cách điện để em không bị điện giật. Vật cách điện không cho dòng điện chạy qua, nên dòng điện chỉ đi trong lõi đồng mà không qua người.",
          "Going further 5.1: the plastic cover insulates so you do not get a shock. An insulator does not let current through, so the current stays in the copper and does not pass through a person."),
        scheme: [P("tránh bị điện giật / an toàn / dây không chạm nhau (chập điện) — đáp án chính thức cũng chấp nhận «nó không dẫn điện»", "stops you getting a shock / makes it safe / stops wires touching (short circuit) — the official scheme also accepts 'it does not conduct electricity'",
          ["shock", "electrocut", "safe", "short circuit", "touch", "giật", "an toàn", "chập", "chạm nhau"])] },
      { id: "d", marks: 1, ask: T("(d) Cặp đồ vật nào bị nam châm hút?", "(d) Which pair of objects is attracted to a magnet?"),
        fields: [mc("", [T("đinh sắt và vòng tay đồng", "iron nail and copper bracelet"), T("đinh sắt và kẹp giấy thép", "iron nail and steel paper-clip"),
          T("kẹp giấy thép và lon nhôm", "steel paper-clip and aluminium can"), T("nhẫn vàng và bông tai bạc", "gold ring and silver earrings")], 1)],
        think: [T("Bài 5.1, ý 6 kể tên những kim loại có từ tính. Trong sáu đồ vật có những kim loại nào trong danh sách đó?", "Lesson 5.1, idea 6 names the magnetic metals. Which of the six objects are made of those?"),
          T("Cả hai đồ vật trong cặp đều phải bị hút.", "Both objects in the pair must be attracted.")],
        links: [L(5, "5.1", 5)],
        answer: A("Đinh sắt và kẹp giấy thép.", "The iron nail and the steel paper-clip.",
          "Bài 5.1, ý 6: một số kim loại có từ tính: sắt, thép, nickel và cobalt. Đồng, nhôm, vàng, bạc không bị nam châm hút — nên chỉ cặp đinh sắt + kẹp giấy thép đúng.",
          "Lesson 5.1, idea 6: some metals are magnetic: iron, steel, nickel and cobalt. Copper, aluminium, gold and silver are not attracted — so only the iron nail + steel paper-clip pair is right.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "ELMQ4", topic: T("Sơ đồ hạt: hỗn hợp khí, hợp chất và một phản ứng", "Particle diagrams: a mixture of gases, a compound and a reaction"), items: [
      { id: "a1", marks: 1, stim: [TXT("Các hình biểu diễn nguyên tử hoặc phân tử trong năm chất A–E. Mỗi kiểu vòng tròn (xám, trắng, đen) là nguyên tử của một nguyên tố khác nhau.", "The diagrams show atoms or molecules in five substances A–E. Each kind of circle (grey, white, black) is an atom of a different element."),
          SVG(Q4_FIVE, "Năm chất A–E (vẽ lại theo đề).", "The five substances A–E (redrawn from the paper).")],
        ask: T("(a)(i) Hình nào là một hỗn hợp các chất khí?", "(a)(i) Which diagram shows a mixture of gases?"), fields: [mc("", ABCDE, 1)],
        think: [T("Chất khí: các hạt ở xa nhau. Những hình nào như vậy?", "A gas: particles far apart. Which diagrams look like that?"),
          T("Trong các hình đó, hình nào có hơn một loại hạt (bài 2.7, ý 9)?", "Of those, which has more than one kind of particle (lesson 2.7, idea 9)?")],
        links: [L(2, "2.7", 8), L(2, "2.7", 5), L(2, "2.1", 7)],
        answer: A("B — các hạt ở xa nhau (khí) và có hai loại hạt: phân tử đen–xám và nguyên tử trắng riêng lẻ.", "B — the particles are far apart (gases) and there are two kinds: black–grey molecules and single white atoms.",
          "Bài 2.1, ý 8: hạt khí ở xa nhau. Bài 2.7, ý 6 và 9: hỗn hợp có nhiều loại hạt trộn lẫn, như sơ đồ hạt của không khí. C cũng là khí nhưng chỉ có một loại nguyên tử (một nguyên tố).",
          "Lesson 2.1, idea 8: gas particles are far apart. Lesson 2.7, ideas 6 and 9: a mixture has different kinds of particle mixed together, like the particle diagram of air. C is a gas too but has just one kind of atom (an element).") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Hình nào là một hợp chất duy nhất (tinh khiết)?", "(a)(ii) Which diagram shows a single compound?"), fields: [mc("", ABCDE, 3)],
        think: [T("Tìm hình có các hạt gồm nhiều loại nguyên tử liên kết với nhau.", "Find the diagram whose particles are different atoms bonded together."),
          T("«Duy nhất» nghĩa là mọi hạt phải giống hệt nhau. B có hạt liên kết nhưng còn có gì khác nữa?", "'Single' means every particle is the same. B has bonded particles, but what else does it have?")],
        links: [L(2, "2.6", 6), L(2, "2.7", 5)],
        answer: A("D — mọi phân tử đều giống nhau: một nguyên tử đen liên kết với hai nguyên tử trắng.", "D — every molecule is the same: one black atom bonded to two white atoms.",
          "Bài 2.6, ý 7: nguyên tử khác loại liên kết trong một hạt là hợp chất. Bài 2.7, ý 6: chất tinh khiết chỉ có một chất. D chỉ có một loại phân tử (trắng–đen–trắng) nên là một hợp chất duy nhất; B có hợp chất nhưng lẫn với nguyên tử trắng nên là hỗn hợp.",
          "Lesson 2.6, idea 7: different atoms bonded in one particle make a compound. Lesson 2.7, idea 6: a pure substance contains one substance only. D has only one kind of molecule (white–black–white), so it is a single compound; B has a compound mixed with white atoms, so it is a mixture.") },
      { id: "b1", marks: 1, stim: [TXT("Hình dưới là mô hình một phản ứng giữa hai chất P và Q tạo ra chất R.", "The diagram is a model of a reaction between substances P and Q that makes substance R."),
          SVG(Q4_REACT, "Mô hình: chất P + chất Q → chất R.", "The model: substance P + substance Q → substance R.")],
        ask: T("(b)(i) Dựa vào hình, làm sao biết P và Q đã phản ứng hoá học với nhau?", "(b)(i) How can you tell from the diagram that P and Q took part in a chemical reaction?"),
        think: [T("Trong R có loại hạt nào đã có sẵn trong P hay Q không?", "Are the particles in R the same as any particle in P or Q?"),
          T("Bài 8.1, ý 4: dấu hiệu chắc chắn của phản ứng hoá học là gì?", "Lesson 8.1, idea 4: what is the sure sign of a chemical reaction?")],
        links: [L(8, "8.1", 3), L(2, "2.6", 1)],
        answer: A("Đã tạo ra chất mới: R là hợp chất mới, trong đó nguyên tử của P và của Q liên kết với nhau (một xám với hai trắng).", "A new substance has formed: R is a new compound in which atoms from P and Q have joined (one grey to two white).",
          "Bài 8.1, ý 4: khi có chất mới hình thành là đã có phản ứng hoá học. Bài 2.6, ý 2: hai nguyên tử liên kết chặt với nhau gọi là liên kết. Mỗi hạt R là nguyên tử xám của P liên kết với hai nguyên tử trắng của Q — một chất chưa từng có trước đó.",
          "Lesson 8.1, idea 4: when new substances form, a chemical reaction has happened. Lesson 2.6, idea 2: atoms joining tightly together is bonding. Each R particle is a grey atom from P bonded to two white atoms from Q — a substance that was not there before."),
        scheme: [P("tạo ra chất / hợp chất mới (nguyên tử P và Q đã liên kết với nhau)", "a new substance / compound is formed (the atoms of P and Q have joined)",
          ["new", "compound", "joined", "bonded", "combined", "mới", "hợp chất", "liên kết", "kết hợp"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) P là carbon. Q và R có thể là chất gì? (Cả hai đúng mới được điểm.)", "(b)(ii) P is carbon. Suggest what Q and R could be. (Both are needed for the mark.)"),
        fields: [mc("Q", [T("hydrogen", "hydrogen"), T("oxygen", "oxygen"), T("nitrogen", "nitrogen"), T("nước", "water")], 1),
          mc("R", [T("carbon monoxide", "carbon monoxide"), T("carbon dioxide", "carbon dioxide"), T("methane", "methane"), T("nước", "water")], 1)],
        think: [T("Q là một chất khí có phân tử gồm hai nguyên tử giống nhau. Carbon cháy trong không khí là phản ứng với khí nào (bài 8.1, ý 6)?", "Q is a gas whose molecules are two identical atoms. Carbon burning in air reacts with which gas (lesson 8.1, idea 6)?"),
          T("Mỗi hạt R có một nguyên tử carbon và mấy nguyên tử của Q? Tên có «di» hay «mon» (bài 2.6, ý 6)?", "Each R particle has one carbon atom and how many atoms from Q? Does its name use 'di' or 'mon' (lesson 2.6, idea 6)?")],
        links: [L(8, "8.1", 5), L(2, "2.6", 5)],
        answer: A("Q là oxygen; R là carbon dioxide (CO₂).", "Q is oxygen; R is carbon dioxide (CO₂).",
          "Bài 8.1, ý 6: cháy là phản ứng với oxygen trong không khí. Bài 2.5, ý 5: nguyên tử oxygen liên kết thành những hạt nhỏ — trên hình mỗi hạt Q gồm hai nguyên tử giống nhau. Bài 2.6, ý 6: «di» nghĩa là hai — mỗi hạt R có một carbon và hai oxygen nên là carbon dioxide.",
          "Lesson 8.1, idea 6: burning is reacting with oxygen in the air. Lesson 2.5, idea 5: oxygen atoms join into small particles — in the diagram each Q particle is two identical atoms. Lesson 2.6, idea 6: 'di' means two — each R particle has one carbon and two oxygens, so it is carbon dioxide.") },
      { id: "b3", marks: 1, ask: T("(b)(iii) Hình cho thấy khối lượng được bảo toàn trong phản ứng như thế nào?", "(b)(iii) How does the diagram show that mass is conserved in this reaction?"),
        think: [T("Đếm nguyên tử xám ở bên trái mũi tên và ở bên phải. Rồi đếm nguyên tử trắng.", "Count the grey atoms left of the arrow and right of it. Then count the white atoms."),
          T("Cẩn thận: đếm nguyên tử, không đếm phân tử — số phân tử có thể khác.", "Careful: count atoms, not molecules — the number of molecules can change.")],
        links: [X(8, "8.1")],
        answer: A("Số nguyên tử mỗi loại trước và sau phản ứng bằng nhau: 3 nguyên tử xám và 6 nguyên tử trắng ở cả hai bên.", "The same number of each type of atom is there before and after: 3 grey and 6 white atoms on both sides.",
          "Mở rộng 8.1: trong phản ứng hoá học nguyên tử không mất đi hay sinh ra, chỉ sắp xếp lại, nên tổng khối lượng không đổi. Trên hình: trước có 3 xám + 6 trắng, sau có 3 phân tử R × (1 xám + 2 trắng) = 3 xám + 6 trắng.",
          "Going further 8.1: in a reaction atoms are not lost or created, only rearranged, so the total mass stays the same. In the diagram: before, 3 grey + 6 white; after, 3 R molecules × (1 grey + 2 white) = 3 grey + 6 white."),
        scheme: [P("cùng số nguyên tử mỗi loại trước và sau (3 xám, 6 trắng)", "the same number of each type of atom before and after (3 grey, 6 white)",
          ["same number", "number of atoms", "each type", "same atoms", "3 grey", "6 white", "cùng số", "số nguyên tử", "bằng nhau"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "ELMQ5", topic: T("Hộp sơn trắng bị tách lớp", "A tin of white paint that has separated"),
      stim: [TXT("Samantha mở một hộp sơn trắng. Sơn gồm một chất lỏng và các hạt titanium dioxide không tan trong chất lỏng đó. Sơn đã tách thành hai lớp.", "Samantha opens a tin of white paint. The paint is a liquid with particles of titanium dioxide that do not dissolve in it. The paint has separated into two layers."),
        SVG(Q5_TIN, "Hộp sơn đã tách lớp (vẽ lại theo đề).", "The separated paint in the tin (redrawn from the paper).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Sơn là loại chất nào?", "(a)(i) What type of substance is the paint?"), fields: [mc("", TYPES, 2)],
        think: [T("Sơn được làm từ mấy chất? Chúng có liên kết thành chất mới, hay chỉ trộn với nhau và tách ra lại được?", "How many substances make up the paint? Are they bonded into a new substance, or just mixed so they can separate again?")],
        links: [L(2, "2.7", 3), L(2, "2.7", 5)],
        answer: A("Một hỗn hợp (a mixture).", "A mixture.",
          "Bài 2.7, ý 4 và 6: trong hỗn hợp các chất chỉ trộn lẫn, giữ tính chất riêng và tách ra được. Sơn là chất lỏng + hạt titanium dioxide, và đã tự tách thành hai lớp.",
          "Lesson 2.7, ideas 4 and 6: in a mixture the substances are only mixed, keep their own properties and can be separated. Paint is a liquid + titanium dioxide particles, and it has separated into two layers by itself.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Titanium dioxide là loại chất nào?", "(a)(ii) What type of substance is titanium dioxide?"), fields: [mc("", TYPES, 0)],
        think: [T("Tên của nó có mấy phần? Phần đuôi «-ide» và tiền tố «di» cho em biết gì (bài 2.6, ý 4 và 6)?", "How many parts does its name have? What do the ending '-ide' and the prefix 'di' tell you (lesson 2.6, ideas 4 and 6)?")],
        links: [L(2, "2.6", 3), L(2, "2.6", 5)],
        answer: A("Một hợp chất (a compound) — titanium liên kết với oxygen (TiO₂).", "A compound — titanium bonded to oxygen (TiO₂).",
          "Bài 2.6, ý 4: tên hợp chất của hai nguyên tố thường có đuôi «ide»; ý 6: «di» là hai. Titanium dioxide = một titanium + hai oxygen liên kết với nhau → hợp chất.",
          "Lesson 2.6, idea 4: a compound of two elements often ends in 'ide'; idea 6: 'di' means two. Titanium dioxide = one titanium + two oxygens bonded together → a compound.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Vì sao các hạt titanium dioxide không tan lại chìm xuống đáy?", "(a)(iii) Why did the insoluble titanium dioxide particles sink to the bottom?"),
        think: [T("Mở rộng 2.1: khi nào một chất rắn không tan sẽ chìm trong chất lỏng?", "Going further 2.1: when does an insoluble solid sink in a liquid?"),
          T("Chỉ viết «hạt nặng» là chưa đủ — phải so sánh với chất lỏng.", "Just 'the particles are heavy' is not enough — compare them with the liquid.")],
        links: [X(2, "2.1"), X(5, "5.1")],
        answer: A("Vì các hạt titanium dioxide đặc hơn (khối lượng riêng lớn hơn, nặng hơn so với cùng thể tích) chất lỏng.", "Because the titanium dioxide particles are denser than the liquid (heavier than the same volume of liquid).",
          "Mở rộng 2.1: hạt rắn không tan có khối lượng riêng lớn hơn chất lỏng thì chìm xuống đáy, như cát trong nước. Phải so sánh: hạt đặc hơn chất lỏng (hoặc chất lỏng kém đặc hơn).",
          "Going further 2.1: insoluble solid particles that are denser than the liquid sink to the bottom, like sand in water. The answer must compare: denser than the liquid (or the liquid is less dense)."),
        scheme: [P("hạt đặc hơn / nặng hơn chất lỏng (có so sánh)", "the particles are denser / heavier than the liquid (a comparison)",
          ["denser", "more dense", "heavier than", "less dense", "lighter", "đặc hơn", "nặng hơn", "khối lượng riêng"])] },
      { id: "b", marks: 1, stim: [TXT("Samantha khuấy sơn rồi sơn khung cửa sổ, dính một ít lên kính. Lau bằng nước không sạch, nhưng lau bằng một chất lỏng khác là white spirit (xăng thơm) thì sạch.", "Samantha stirs the paint and paints a window frame, getting some on the glass. Water will not get it off, but a different liquid called white spirit does.")],
        ask: T("(b) Vì sao white spirit lau sạch được sơn mà nước thì không?", "(b) Why could she remove the paint with white spirit but not with water?"),
        think: [T("Để lau sạch, sơn phải tan vào chất lỏng dùng để lau. Sơn có tan trong nước không?", "To wipe it off, the paint has to dissolve in the liquid. Does the paint dissolve in water?"),
          T("Mở rộng 2.7: một chất không tan trong nước vẫn có thể tan trong chất lỏng nào?", "Going further 2.7: a substance that does not dissolve in water may dissolve in which other liquid?")],
        links: [X(2, "2.7")],
        answer: A("Sơn không tan trong nước nhưng tan trong white spirit (white spirit là dung môi của sơn).", "The paint is insoluble in water but dissolves in white spirit (white spirit is a solvent for the paint).",
          "Mở rộng 2.7: chất không tan trong nước có thể tan trong dung môi khác — sơn dầu không rửa được bằng nước nhưng lau sạch bằng white spirit. «Sơn không thấm nước» chưa đủ: phải nói về sự hoà tan.",
          "Going further 2.7: a substance that does not dissolve in water may dissolve in another solvent — oil paint will not wash off with water but comes off with white spirit. 'The paint is waterproof' is not enough: talk about dissolving."),
        scheme: [P("sơn tan trong white spirit nhưng không tan trong nước (dung môi)", "the paint dissolves in white spirit but not in water (solvent)",
          ["dissolve", "insoluble", "soluble", "solvent", "tan", "hoà tan", "hòa tan", "dung môi"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "ELMQ6", topic: T("Mỗi nguyên tố một công dụng", "Different elements for different jobs"),
      stim: [TXT("Đề vẽ bốn đồ vật: đáy xoong bằng đồng (copper), nhẫn bằng vàng (gold), bóng bay bơm khí helium, và nhiệt kế chứa thuỷ ngân (mercury).", "The paper shows four objects: copper for the base of a saucepan, gold for a ring, helium in a balloon, and mercury in a thermometer.")], items: [
      { id: "a", marks: 4, ask: T("(a) Với mỗi nguyên tố, chọn lí do dùng nó (mỗi nguyên tố một lí do).", "(a) For each element choose the reason for using it (one reason each)."),
        fields: [mc("copper", ["It is lighter than air.", "It is a good conductor of heat.", "It is a good conductor of electricity.", "It stays shiny because it does not react with oxygen.", "It is a liquid at room temperature."], 1),
          mc("gold", ["It is lighter than air.", "It is a good conductor of heat.", "It is a good conductor of electricity.", "It stays shiny because it does not react with oxygen.", "It is a liquid at room temperature."], 3),
          mc("helium", ["It is lighter than air.", "It is a good conductor of heat.", "It is a good conductor of electricity.", "It stays shiny because it does not react with oxygen.", "It is a liquid at room temperature."], 0),
          mc("mercury", ["It is lighter than air.", "It is a good conductor of heat.", "It is a good conductor of electricity.", "It stays shiny because it does not react with oxygen.", "It is a liquid at room temperature."], 4)],
        think: [T("Với từng đồ vật, hỏi: nó phải làm việc gì, và tính chất nào trong danh sách giúp nó làm tốt việc đó?", "For each object ask: what job does it do, and which property in the list helps it do that job?"),
          T("Có năm lí do cho bốn nguyên tố, nên một lí do không dùng đến. Nghĩ về thể (rắn, lỏng, khí) của từng nguyên tố ở nhiệt độ phòng.", "There are five reasons for four elements, so one is not used. Think about the state (solid, liquid, gas) of each element at room temperature.")],
        links: [L(5, "5.1", 4), X(5, "5.1"), L(2, "2.2", 6)],
        answer: A("Đồng → dẫn nhiệt tốt. Vàng → luôn sáng bóng vì không phản ứng với oxygen. Helium → nhẹ hơn không khí. Thuỷ ngân → là chất lỏng ở nhiệt độ phòng.",
          "Copper → good conductor of heat. Gold → stays shiny because it does not react with oxygen. Helium → lighter than air. Mercury → liquid at room temperature.",
          "Bài 5.1, ý 5: kim loại dẫn nhiệt tốt (đáy xoong). Mở rộng 5.1: helium nhẹ hơn nhiều so với không khí nên bóng bay bay lên; thuỷ ngân dùng trong nhiệt kế cũ. Bài 2.2, ý 7: chất lỏng trong nhiệt kế nở ra và dâng lên khi nóng — nên thuỷ ngân phải lỏng. Mở rộng 2.7: vàng không bị gỉ — vàng hầu như không phản ứng với oxygen trong không khí nên giữ được vẻ sáng bóng.",
          "Lesson 5.1, idea 5: metals conduct heat well (saucepan base). Going further 5.1: helium is much lighter than air, so balloons float; mercury was used in old thermometers. Lesson 2.2, idea 7: the liquid in a thermometer expands and rises when hot — so mercury must be a liquid. Going further 2.7: gold does not rust — it hardly reacts with the oxygen in the air, so it stays shiny.") },
      { id: "b", marks: 1, ask: T("(b) Trong bốn nguyên tố trên, nguyên tố nào không phải kim loại?", "(b) Which of the four elements is not a metal?"),
        fields: [mc("", [T("đồng", "copper"), T("vàng", "gold"), T("helium", "helium"), T("thuỷ ngân", "mercury")], 2)],
        think: [T("Nhiều phi kim là chất khí ở nhiệt độ phòng (bài 5.1, ý 11). Nguyên tố nào ở đây là chất khí?", "Many non-metals are gases at room temperature (lesson 5.1, idea 11). Which one here is a gas?"),
          T("Cẩn thận: một kim loại ở đây là chất lỏng, nhưng nó vẫn sáng bóng và dẫn điện.", "Careful: one metal here is a liquid, but it is still shiny and conducts electricity.")],
        links: [L(5, "5.1", 10), X(2, "2.5")],
        answer: A("Helium.", "Helium.",
          "Bài 5.1, ý 11: nhiều phi kim là chất khí. Mở rộng 2.5: helium là một khí hiếm, nằm ở cột cuối bên phải của bảng tuần hoàn — vùng phi kim. Thuỷ ngân tuy lỏng nhưng vẫn là kim loại.",
          "Lesson 5.1, idea 11: many non-metals are gases. Going further 2.5: helium is a noble gas in the last column on the right of the Periodic Table — the non-metal region. Mercury is a liquid but still a metal.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "ELMQ8", topic: T("Kim loại, phi kim và hợp chất trong một đoạn văn", "Metals, non-metals and a compound in a short text"), stimShows: true,
      stim: [TXT("Đoạn văn trên đề (giữ nguyên tên chất): «Gold, iron và magnesium là các nguyên tố dẫn điện. Sulfur và phosphorus là các nguyên tố không dẫn điện. Khi đun nóng iron với sulfur, chúng phản ứng tạo ra một chất mới gọi là iron sulfide.»",
        "The paper's box: 'Gold, iron and magnesium are elements which conduct electricity. Sulfur and phosphorus are elements which do not conduct electricity. When iron and sulfur are heated together they react to form a new substance called iron sulfide.'")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Từ đoạn văn, kể tên một kim loại.", "(a)(i) From the box, give the name of a metal."),
        fields: [txt("", "gold", ["iron", "magnesium", "vàng", "sắt", "magie"])],
        think: [T("Tính chất nào trong câu thứ nhất cho biết đó là kim loại (bài 5.1, ý 7)?", "Which property in the first sentence tells you they are metals (lesson 5.1, idea 7)?")],
        links: [L(5, "5.1", 6)],
        answer: A("Gold (vàng) — hoặc iron, magnesium.", "Gold (or iron, or magnesium).",
          "Bài 5.1, ý 7: kim loại dẫn điện tốt. Câu đầu nói gold, iron và magnesium dẫn điện — cả ba đều là kim loại.",
          "Lesson 5.1, idea 7: metals are good conductors of electricity. The first sentence says gold, iron and magnesium conduct — all three are metals.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Kể tên một nguyên tố là phi kim.", "(a)(ii) Give the name of an element which is a non-metal."),
        fields: [txt("", "sulfur", ["sulphur", "phosphorus", "lưu huỳnh", "photpho", "phốt pho"])],
        think: [T("Bài 5.1, ý 10: hầu hết phi kim không dẫn điện. Câu nào trong đoạn văn nói về những nguyên tố không dẫn điện?", "Lesson 5.1, idea 10: most non-metals do not conduct electricity. Which sentence of the box is about elements that do not conduct?")],
        links: [L(5, "5.1", 9)],
        answer: A("Sulfur (lưu huỳnh) — hoặc phosphorus.", "Sulfur (or phosphorus).",
          "Bài 5.1, ý 10: hầu hết phi kim không dẫn nhiệt, dẫn điện tốt. Câu thứ hai nói sulfur và phosphorus không dẫn điện → phi kim.",
          "Lesson 5.1, idea 10: most non-metals do not conduct heat or electricity well. The second sentence says sulfur and phosphorus do not conduct → non-metals.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Kể tên một nguyên tố sẽ bị gỉ.", "(a)(iii) Give the name of an element which will rust."),
        fields: [txt("", "iron", ["sắt", "Fe"])],
        think: [T("Mở rộng 2.7: chỉ những kim loại nào bị gỉ? Trong đoạn văn chỉ có một nguyên tố như vậy.", "Going further 2.7: which metals are the only ones that rust? Only one such element is in the box.")],
        links: [X(2, "2.7")],
        answer: A("Iron (sắt).", "Iron.",
          "Mở rộng 2.7: chỉ sắt và thép bị gỉ; vàng không gỉ. Thép không có trong đoạn văn, nên đáp án là sắt.",
          "Going further 2.7: only iron and steel rust; gold does not. Steel is not in the box, so the answer is iron.") },
      { id: "a4", marks: 1, ask: T("(a)(iv) Kể tên một hợp chất có trong đoạn văn.", "(a)(iv) Give the name of a compound from the box."),
        fields: [txt("", "iron sulfide", ["iron sulphide", "iron(II) sulfide", "FeS", "sắt sunfua", "sắt sulfide"])],
        think: [T("Hợp chất được tạo ra khi các nguyên tố phản ứng và liên kết với nhau. Câu nào nói về một chất mới?", "A compound forms when elements react and bond together. Which sentence talks about a new substance?"),
          T("Tên của nó có đuôi «-ide» (bài 2.6, ý 4).", "Its name ends in '-ide' (lesson 2.6, idea 4).")],
        links: [L(2, "2.7", 1), L(2, "2.6", 3)],
        answer: A("Iron sulfide (sắt sunfua).", "Iron sulfide.",
          "Bài 2.7, ý 2: đun nóng sắt với lưu huỳnh, chúng kết hợp thành hợp chất iron sulfide. Mọi chất khác trong đoạn văn đều là nguyên tố.",
          "Lesson 2.7, idea 2: when iron and sulfur are heated they combine into the compound iron sulfide. Every other substance in the box is an element.") },
      { id: "b", marks: 1, ask: T("(b) Đun nóng magnesium với sulfur, chúng phản ứng với nhau. Viết tên hợp chất được tạo thành.", "(b) When magnesium and sulfur are heated together they react. Write the name of the compound formed."),
        fields: [txt("", "magnesium sulfide", ["magnesium sulphide", "MgS", "magie sunfua", "magiê sunfua", "magnesium sunfua"])],
        think: [T("Làm giống câu (a)(iv): tên kim loại đứng trước, giữ nguyên; tên phi kim đứng sau và đổi đuôi (bài 2.6, ý 4).", "Do as in (a)(iv): the metal's name comes first, unchanged; the non-metal comes second with a new ending (lesson 2.6, idea 4)."),
          T("Hợp chất này có oxygen không? Bài 2.6, ý 4 và 5 cho biết đuôi nào dùng cho hợp chất chỉ có hai nguyên tố, đuôi nào khi có thêm oxygen.", "Does this compound contain oxygen? Lesson 2.6, ideas 4 and 5 tell you which ending is for just two elements and which is for compounds that also have oxygen.")],
        links: [L(2, "2.6", 3), L(2, "2.6", 4)],
        answer: A("Magnesium sulfide (MgS).", "Magnesium sulfide (MgS).",
          "Bài 2.6, ý 4: kim loại đứng trước, tên phi kim đổi đuôi, hợp chất của hai nguyên tố thường kết thúc bằng «ide»; ý 5: «ate» dành cho hợp chất có thêm oxygen. Magnesium + sulfur → magnesium sulfide (không phải sulfate hay sulfite).",
          "Lesson 2.6, idea 4: the metal comes first, the non-metal's name changes, and two-element compounds often end in 'ide'; idea 5: 'ate' is for compounds that also contain oxygen. Magnesium + sulfur → magnesium sulfide (not sulfate or sulfite).") }
    ] },
    // ---------------- Q9 ----------------
    { id: "ELMQ9", topic: T("Công thức hoá học của sáu khoáng vật tự nhiên", "Chemical formulae of six natural minerals"), stimShows: true,
      stim: [{ type: "table", caption: T("Sáu khoáng vật có sẵn trong tự nhiên", "Six minerals that occur naturally"), head: [T("tên khoáng vật", "name of mineral"), T("công thức hoá học", "chemical formula")],
        rows: [["saltpetre", "KNO₃"], ["calcite", "CaCO₃"], ["gold", "Au"], ["graphite", "C"], ["barytes", "BaSO₄"], ["corundum", "Al₂O₃"]], rowHead: true }], items: [
      { id: "i", marks: 1, ask: T("(i) Kể tên một khoáng vật là một nguyên tố phi kim.", "(i) Name one mineral which is a non-metallic element."),
        fields: [txt("", "graphite", ["than chì"])],
        think: [T("Nguyên tố: công thức chỉ có một kí hiệu (bài 2.6, ý 10). Có hai dòng như vậy.", "An element: its formula is a single symbol (lesson 2.6, idea 10). There are two such rows."),
          T("Trong hai dòng đó, kí hiệu nào thuộc về một phi kim (bài 2.5, ý 9)? Viết tên khoáng vật, không viết kí hiệu.", "Of those two, which symbol is a non-metal (lesson 2.5, idea 9)? Write the mineral's name, not its symbol.")],
        links: [L(2, "2.6", 9), L(2, "2.5", 8), X(5, "5.2")],
        answer: A("Graphite (than chì) — công thức C, là carbon, một phi kim.", "Graphite — formula C, which is carbon, a non-metal.",
          "Bài 2.6, ý 10: phân biệt nguyên tố với hợp chất qua công thức — một kí hiệu là nguyên tố. Au và C là nguyên tố; Au là kim loại, C (carbon) là phi kim. Mở rộng 5.2: graphite là một dạng của carbon.",
          "Lesson 2.6, idea 10: tell elements from compounds by their formulae — a single symbol is an element. Au and C are elements; Au is a metal and C (carbon) is a non-metal. Going further 5.2: graphite is a form of carbon.") },
      { id: "ii", marks: 1, ask: T("(ii) Kể tên một khoáng vật là một muối carbonate.", "(ii) Name one mineral which is a carbonate."),
        fields: [txt("", "calcite", ["can xit", "canxit"])],
        think: [T("Carbonate gồm carbon và oxygen gắn với một kim loại, như calcium carbonate CaCO₃ ở bài 2.6, ý 5. Tìm công thức có nhóm «CO₃».", "A carbonate has carbon and oxygen with a metal, like calcium carbonate CaCO₃ in lesson 2.6, idea 5. Look for a formula with 'CO₃'.")],
        links: [L(2, "2.6", 4)],
        answer: A("Calcite (CaCO₃ — calcium carbonate).", "Calcite (CaCO₃ — calcium carbonate).",
          "Bài 2.6, ý 5: hợp chất gồm hai nguyên tố cộng với oxygen thường có đuôi «ate», ví dụ calcium carbonate. Dòng có CaCO₃ là calcite.",
          "Lesson 2.6, idea 5: compounds of two elements plus oxygen often end in 'ate', for example calcium carbonate. The row with CaCO₃ is calcite.") },
      { id: "iii", marks: 1, ask: T("(iii) Kể tên một khoáng vật là hợp chất có chứa potassium.", "(iii) Name one mineral which is a compound containing potassium."),
        fields: [txt("", "saltpetre", ["saltpeter", "diêm tiêu"])],
        think: [T("Kí hiệu của potassium không giống tên tiếng Anh — Mở rộng 2.5 nói nó lấy từ tên Latin «kalium».", "Potassium's symbol does not match its English name — Going further 2.5 says it comes from the Latin 'kalium'."),
          T("Tìm công thức có chữ cái đó.", "Find the formula containing that letter.")],
        links: [X(2, "2.5"), L(2, "2.5", 7)],
        answer: A("Saltpetre (KNO₃) — K là potassium.", "Saltpetre (KNO₃) — K is potassium.",
          "Mở rộng 2.5: K (potassium) lấy từ tên Latin «kalium». Trong bảng chỉ có KNO₃ chứa K, đó là saltpetre.",
          "Going further 2.5: K (potassium) comes from the Latin 'kalium'. Only KNO₃ contains K in the table, and that is saltpetre.") },
      { id: "iv", marks: 1, ask: T("(iv) Kể tên một khoáng vật dẫn điện ở nhiệt độ phòng.", "(iv) Name one mineral which is an electrical conductor at room temperature."),
        fields: [txt("", "gold", ["graphite", "vàng", "than chì"])],
        think: [T("Kim loại dẫn điện (bài 5.1, ý 7). Có khoáng vật nào là một kim loại tinh khiết?", "Metals conduct electricity (lesson 5.1, idea 7). Is any mineral a pure metal?"),
          T("Có một phi kim ngoại lệ cũng dẫn điện được (Mở rộng 5.2).", "There is also one non-metal exception that conducts (Going further 5.2).")],
        links: [L(5, "5.1", 6), X(5, "5.2")],
        answer: A("Gold (vàng, Au) — hoặc graphite (than chì).", "Gold (Au) — or graphite.",
          "Bài 5.1, ý 7: kim loại dẫn điện tốt — Au là vàng, một kim loại. Mở rộng 5.2: graphite là phi kim nhưng vẫn dẫn điện, nên cũng đúng.",
          "Lesson 5.1, idea 7: metals conduct electricity well — Au is gold, a metal. Going further 5.2: graphite is a non-metal that conducts electricity, so it is also right.") }
    ] }
  ] });
})();

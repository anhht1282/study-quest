// 📝 KS3 Chemistry topic pack "Periodic Table" (Access Tuition), part 4 of exam "ks3-chem". Format: EXAM_GUIDE.md.
// Questions are retold in our own words; keys follow the official mark scheme (KS3-Periodic-Table-MS.pdf).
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
  const ALLOYS = ["bronze", "solder", "steel", "stainless steel", "brass"];
  const ALLOY_PAIRS = [];
  ALLOYS.forEach(function (a, i) { ALLOYS.slice(i + 1).forEach(function (b) { ALLOY_PAIRS.push(a + " and " + b); }); });   // 10 pairs, "solder and brass" is index 6
  const REGIONS = ["1", "2", "3"];

  // a row of element boxes: list of [symbol or "", bold?]
  const cells = function (x, y, list, w, size) {
    const ww = w || 24;
    return list.map(function (c, i) {
      if (c === null) return "";
      return rect(x + i * ww, y, ww, ww, " stroke-width='1'") + (c[0] ? tx(x + i * ww + ww / 2, y + ww / 2 + 4, c[0], "middle", size || 11, !!c[1]) : "");
    }).join("");
  };
  const row = function (s) { return s.split(" ").map(function (t) { return t === "_" ? null : [t.replace("*", ""), t.indexOf("*") !== -1]; }); };

  // Q2: outline of part of the Periodic Table with three regions
  const Q2_REGIONS = (function () {
    let s = SVG0(340, 170);
    const x0 = 10, cw = 16, top = 46, rh = 22;           // columns 16 px, periods 2–6 from y = 46
    const X = function (col) { return x0 + (col - 1) * cw; };   // col 1..18
    s += rect(X(1), 12, cw, 22, " stroke-width='1.2'") + tx(X(1) + 8, 27, "H", "middle", 12, true);
    s += "<path d='M" + X(1) + "," + top + " H" + X(3) + " V" + (top + 2 * rh) + " H" + X(13) + " V" + top + " H" + X(18) + " V" + (top - rh) + " H" + X(19) +
      " V" + (top + 5 * rh) + " H" + X(1) + " Z'/>";
    s += ln(X(3), top + 2 * rh, X(3), top + 5 * rh);
    // staircase between metals (region 2) and non-metals (region 3)
    s += "<path d='M" + X(13) + "," + top + " V" + (top + rh) + " H" + X(14) + " V" + (top + 2 * rh) + " H" + X(15) + " V" + (top + 3 * rh) + " H" + X(16) + " V" + (top + 4 * rh) + " H" + X(17) + " V" + (top + 5 * rh) + "' stroke-width='1.5'/>";
    s += tx(X(2), top + 52, "region", "middle", 10) + tx(X(2), top + 64, "1", "middle", 11, true);
    s += tx(X(8), top + 84, "region 2", "middle", 11, true);
    s += tx(X(17), top + 26, "region 3", "middle", 11, true);
    return s + "</svg>";
  })();

  // Q4: the first 18 elements
  const Q4_SECTION = (function () {
    let s = SVG0(340, 120);
    s += cells(20, 8, [["H"]]) + cells(188, 8, [["He"]]);
    s += cells(20, 40, row("Li Be B C N O F Ne"), 24) + cells(20, 64, row("Na Mg Al Si P S Cl Ar"), 24);
    return s + "</svg>";
  })();

  // Q7: a blank Periodic Table (periods 1–6) with five cells lettered A–E
  const Q7_GRID = (function () {
    let s = SVG0(340, 130);
    const cw = 17, x0 = 16, y0 = 8;
    const box = function (p, g, letter) {
      const x = x0 + (g - 1) * cw, y = y0 + (p - 1) * cw;
      return rect(x, y, cw, cw, " stroke-width='0.8'") + (letter ? tx(x + cw / 2, y + 13, letter, "middle", 12, true) : "");
    };
    const lettered = { "3,14": "A", "4,2": "B", "4,8": "C", "5,17": "D", "6,1": "E" };   // as on the paper
    for (let p = 1; p <= 6; p++) for (let g = 1; g <= 18; g++) {
      const inTable = p === 1 ? (g === 1 || g === 18) : (p <= 3 ? (g <= 2 || g >= 13) : true);
      if (inTable) s += box(p, g, lettered[p + "," + g]);
    }
    return s + "</svg>";
  })();

  // Q9: part of the Periodic Table with N, P and K picked out
  const Q9_PART = (function () {
    let s = SVG0(340, 120);
    s += cells(10, 8, [["H"]], 22) + cells(306, 8, [["He"]], 22);
    s += cells(10, 34, row("Li Be"), 22) + cells(174, 34, row("B C N* O F Ne"), 22);
    s += cells(10, 56, row("Na Mg"), 22) + cells(174, 56, row("Al Si P* S Cl Ar"), 22);
    s += cells(10, 78, row("K* Ca"), 22) + cells(174, 78, row("Ga Ge As Se Br Kr"), 22);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "periodic", order: 4, title: T("Bảng tuần hoàn", "The Periodic Table"),
    paper: T("Bỏ câu 2(d) (phản ứng giữa sắt và copper sulfate), câu 3 (calcium hydroxide, độ bền liên kết) và câu 9(a) (phân bón và dinh dưỡng của cây): ngoài chương trình lớp 7.",
      "Skipped 2(d) (iron reacting with copper sulfate), Q3 (calcium hydroxide, bond strength) and 9(a) (fertiliser and plant nutrients): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "PTQ1", topic: T("Năm hợp kim và thành phần của chúng", "Five alloys and what they contain"), stimShows: true,
      stim: [TXT("Hợp kim là hỗn hợp của các nguyên tố. Bảng cho biết khối lượng (g) mỗi nguyên tố có trong 100 g của năm hợp kim (ô trống: không có nguyên tố đó).", "An alloy is a mixture of elements. The table shows the mass (g) of each element in 100 g of five alloys (a blank cell: that element is not there)."),
        { type: "table", caption: T("Khối lượng mỗi nguyên tố trong 100 g hợp kim (g)", "Mass of each element in 100 g of alloy (g)"),
          head: [T("hợp kim", "alloy"), "lead", "tin", "copper", "zinc", "carbon", "iron", "chromium", "nickel"],
          rows: [["bronze", "", 4, 95, 1, "", "", "", ""], ["solder", 62, 38, "", "", "", "", "", ""], ["steel", "", "", "", "", 1, 99, "", ""],
            ["stainless steel", "", "", "", "", "", 70, 20, 10], ["brass", "", "", 67, 33, "", "", "", ""]], rowHead: true }], items: [
      { id: "a", marks: 1, ask: T("(a) Hợp kim nào trong bảng có chứa một nguyên tố phi kim? (Viết tên hợp kim.)", "(a) Which alloy in the table contains an element that is a non-metal? (Write the alloy's name.)"),
        fields: [txt("", "steel", ["thép"])],
        think: [T("Trong tám cột nguyên tố, chỉ một cột là phi kim (nó có trong than và than chì). Cột nào?", "Of the eight element columns, only one is a non-metal (it is in charcoal and graphite). Which?"),
          T("Đọc xuống cột đó: hợp kim nào có một con số ở đó? Viết tên hợp kim, không viết tên nguyên tố.", "Read down that column: which alloy has a number there? Write the alloy, not the element.")],
        links: [L(5, "5.3", 2), L(2, "2.5", 8)],
        answer: A("Steel (thép) — chứa 1 g carbon, một phi kim.", "Steel — it contains 1 g of carbon, a non-metal.",
          "Bài 5.3, ý 3: thép là một hợp kim đặc biệt vì có chứa phi kim — sắt trộn với carbon. Trong bảng chỉ dòng «steel» có số ở cột carbon. (Đừng trả lời «carbon»: đề hỏi tên hợp kim.)",
          "Lesson 5.3, idea 3: steel is an unusual alloy because it contains a non-metal — iron mixed with carbon. Only the 'steel' row has a number in the carbon column. (Do not answer 'carbon': the question asks for the alloy.)") },
      { id: "b", marks: 1, ask: T("(b) Hai hợp kim nào chỉ chứa đúng hai kim loại? (Cả hai đúng mới được điểm.)", "(b) Which two alloys contain only two metals? (Both are needed for the mark.)"),
        fields: [mc("", ALLOY_PAIRS, 6)],
        think: [T("Đếm số ô có số ở mỗi dòng. Dòng nào có đúng hai ô?", "Count the filled cells in each row. Which rows have exactly two?"),
          T("Kiểm tra: cả hai nguyên tố trong dòng đó đều là kim loại chứ? Một dòng có hai ô nhưng một ô là phi kim.", "Check: are both elements in that row metals? One row has two cells, but one of them is a non-metal.")],
        links: [L(5, "5.3", 0), L(5, "5.3", 2)],
        answer: A("Solder (chì + thiếc) và brass (đồng + kẽm).", "Solder (lead + tin) and brass (copper + zinc).",
          "Bài 5.3, ý 1: hợp kim là hỗn hợp kim loại; ý 3: thép thì có phi kim carbon. Dòng solder có lead và tin, dòng brass có copper và zinc — mỗi dòng đúng hai kim loại. Steel cũng có hai ô nhưng carbon không phải kim loại; bronze và stainless steel có ba nguyên tố.",
          "Lesson 5.3, idea 1: alloys are metal mixtures; idea 3: steel contains the non-metal carbon. Solder has lead and tin, brass has copper and zinc — exactly two metals each. Steel also has two cells, but carbon is not a metal; bronze and stainless steel have three elements.") },
      { id: "c", marks: 1, ask: T("(c) Hợp kim nichrome chỉ gồm chromium và nickel. 100 g nichrome chứa 20 g chromium. Nó chứa bao nhiêu gam nickel?", "(c) The alloy nichrome contains only chromium and nickel. 100 g of nichrome contains 20 g of chromium. How much nickel does it contain?"),
        fields: [num("g", 80, 0, "g")],
        think: [T("Các khối lượng trong 100 g hợp kim cộng lại phải bằng bao nhiêu? Thử với dòng brass: 67 + 33.", "The masses in 100 g of an alloy must add up to what? Try the brass row: 67 + 33."),
          T("Chỉ có hai nguyên tố: phần còn lại sau chromium là nickel.", "There are only two elements: what is left after the chromium is nickel.")],
        links: [L(5, "5.3", 0), L(2, "2.7", 3)],
        answer: A("100 − 20 = 80 g nickel.", "100 − 20 = 80 g of nickel.",
          "Bài 2.7, ý 4: trong hỗn hợp, các chất vẫn còn nguyên và giữ tính chất của mình — nên khối lượng hợp kim chính là tổng khối lượng các thành phần. Nichrome chỉ có chromium và nickel, nên nickel = 100 − 20 = 80 g.",
          "Lesson 2.7, idea 4: in a mixture the substances are all still there and keep their properties — so the alloy's mass is just the total of its parts. Nichrome is only chromium and nickel, so nickel = 100 − 20 = 80 g.") },
      { id: "d1", marks: 1, stim: [TXT("Trước năm 1992, đồng xu 2 penny ở Anh làm bằng bronze. Steel bị gỉ nhưng bronze thì không.", "Before 1992, British two-pence coins were made of bronze. Steel rusts but bronze does not.")],
        ask: T("(d)(i) Dùng bảng, giải thích vì sao bronze không bị gỉ.", "(d)(i) Use the table to explain why bronze does not rust."),
        think: [T("Mở rộng 2.7: chỉ những kim loại nào bị gỉ?", "Going further 2.7: which are the only metals that rust?"),
          T("So dòng bronze với dòng của hợp kim bị gỉ: nguyên tố nào hợp kim kia có mà bronze không có?", "Compare the bronze row with the row of the alloy that rusts: which element does that one have that bronze does not?")],
        links: [X(2, "2.7"), L(5, "5.3", 1)],
        answer: A("Bronze không chứa sắt (chỉ có thiếc, đồng, kẽm) — mà chỉ sắt/thép mới bị gỉ.", "Bronze contains no iron (only tin, copper and zinc) — and only iron / steel rusts.",
          "Mở rộng 2.7: chỉ sắt và thép bị gỉ; đồng, thiếc, kẽm thì không. Bài 5.3, ý 2: bronze là hợp kim của đồng và thiếc. Cột iron ở dòng bronze để trống, nên bronze không gỉ.",
          "Going further 2.7: only iron and steel rust; copper, tin and zinc do not. Lesson 5.3, idea 2: bronze is an alloy of copper and tin. The iron column is empty for bronze, so it does not rust."),
        scheme: [P("bronze không chứa sắt (chỉ sắt / thép bị gỉ)", "bronze does not contain iron (only iron / steel rusts)",
          ["no iron", "not contain iron", "doesn't contain iron", "does not contain iron", "only iron", "tin, copper", "không có sắt", "không chứa sắt", "chỉ sắt"])] },
      { id: "d2", marks: 1, ask: T("(d)(ii) Sự gỉ cần nước và một khí trong không khí. Gọi tên khí đó.", "(d)(ii) Rusting needs water and a gas from the air. Name the gas."),
        fields: [txt("", "oxygen", ["O2", "O₂", "oxi", "khí oxi"])],
        think: [T("Không khí là hỗn hợp nhiều khí (bài 2.7, ý 7). Khí nào trong đó là thứ ta hít vào để sống và cũng làm lửa cháy?", "Air is a mixture of gases (lesson 2.7, idea 7). Which of them do we breathe in to live, and which also keeps a fire burning?")],
        links: [X(2, "2.7"), L(2, "2.7", 6)],
        answer: A("Oxygen (O₂).", "Oxygen (O₂).",
          "Mở rộng 2.7: sắt và thép bị gỉ khi có cả nước và oxygen trong không khí. Bài 2.7, ý 7: không khí có khoảng 21% oxygen.",
          "Going further 2.7: iron and steel rust when both water and oxygen from the air reach them. Lesson 2.7, idea 7: air is about 21% oxygen.") }
    ] },
    // ---------------- Q2 ----------------
    { id: "PTQ2", topic: T("Ba vùng của bảng tuần hoàn", "Three regions of the Periodic Table"),
      stim: [SVG(Q2_REGIONS, "Đường viền một phần bảng tuần hoàn, chia thành vùng 1, 2, 3; ô trên cùng bên trái là H.", "Outline of part of the Periodic Table, divided into regions 1, 2 and 3; the box at the top left is H.")], items: [
      { id: "a", marks: 1, ask: T("(a) Nguyên tố có kí hiệu H tên là gì?", "(a) What is the name of the element with the symbol H?"),
        fields: [txt("", "hydrogen", ["hiđro", "hidro", "hyđro", "hydro"])],
        think: [T("Đây là nguyên tố đầu tiên, nhẹ nhất trong bảng. Khí này cháy với tiếng «póc» nhỏ (bài 8.1, ý 11).", "It is the first and lightest element. This gas burns with a squeaky pop (lesson 8.1, idea 11).")],
        links: [L(2, "2.5", 7), L(8, "8.1", 10)],
        answer: A("Hydrogen (H).", "Hydrogen (H).",
          "Bài 2.5, ý 8: kí hiệu là cách viết tắt tên nguyên tố. H là hydrogen — nguyên tố số 1, khí cháy với tiếng nổ «póc» (bài 8.1, ý 11).",
          "Lesson 2.5, idea 8: a symbol is a shorthand for the element. H is hydrogen — element number 1, the gas that burns with a squeaky pop (lesson 8.1, idea 11).") },
      { id: "b", marks: 3, ask: T("(b) Mỗi loại nguyên tố sau nằm ở vùng nào? (1) phi kim (như oxygen, chlorine); (2) kim loại rất hoạt động (như sodium, potassium); (3) kim loại kém hoạt động hơn (như copper, zinc).",
          "(b) In which region is each type of element found? (1) non-metals (such as oxygen and chlorine); (2) very reactive metals (such as sodium and potassium); (3) less reactive metals (such as copper and zinc)."),
        fields: [mc("non-metals", REGIONS, 2), mc("very reactive metals", REGIONS, 0), mc("less reactive metals", REGIONS, 1)],
        think: [T("Mở rộng 5.1 và 2.5: kim loại ở bên trái và giữa, phi kim ở phía trên bên phải.", "Going further 5.1 and 2.5: metals are on the left and in the middle, non-metals at the top right."),
          T("Mở rộng 2.5: cột đầu tiên bên trái là những kim loại phản ứng mạnh với nước; khối rộng ở giữa là kim loại chuyển tiếp như sắt, đồng, kẽm.", "Going further 2.5: the first column on the left holds metals that react strongly with water; the wide middle block holds transition metals like iron, copper and zinc.")],
        links: [X(2, "2.5"), X(5, "5.1"), L(2, "2.5", 8)],
        answer: A("Phi kim: vùng 3. Kim loại rất hoạt động: vùng 1. Kim loại kém hoạt động hơn: vùng 2.", "Non-metals: region 3. Very reactive metals: region 1. Less reactive metals: region 2.",
          "Bài 2.5, ý 9: kim loại và phi kim nằm ở hai khu riêng. Mở rộng 2.5: phi kim ở góc trên bên phải (vùng 3); Nhóm 1 bên trái gồm sodium, potassium — kim loại kiềm rất hoạt động (vùng 1); khối giữa là kim loại chuyển tiếp như đồng, kẽm, kém hoạt động hơn (vùng 2).",
          "Lesson 2.5, idea 9: metals and non-metals form separate areas. Going further 2.5: non-metals are at the top right (region 3); Group 1 on the left holds sodium and potassium — very reactive alkali metals (region 1); the middle block holds transition metals such as copper and zinc, which are less reactive (region 2).") },
      { id: "c", marks: 1, ask: T("(c) Vì sao copper sulfate không có trong bảng tuần hoàn?", "(c) Why is copper sulfate not found in the Periodic Table?"),
        think: [T("Bảng tuần hoàn liệt kê loại chất nào (bài 2.5, ý 6)?", "What kind of substance does the Periodic Table list (lesson 2.5, idea 6)?"),
          T("Tên copper sulfate cho thấy nó được tạo từ mấy nguyên tố (bài 2.6, ý 4–5)?", "How many elements does the name copper sulfate show it is made from (lesson 2.6, ideas 4–5)?")],
        links: [L(2, "2.5", 5), L(2, "2.6", 0), L(2, "2.6", 4)],
        answer: A("Vì copper sulfate là hợp chất (gồm nhiều nguyên tố: đồng, lưu huỳnh, oxygen), không phải một nguyên tố.", "Because copper sulfate is a compound (made of more than one element: copper, sulfur and oxygen), not an element.",
          "Bài 2.5, ý 6: bảng tuần hoàn sắp xếp các nguyên tố. Bài 2.6, ý 1 và 5: hợp chất có các nguyên tử khác loại liên kết với nhau; đuôi «ate» cho biết có thêm oxygen. Copper sulfate là hợp chất nên không có ô riêng.",
          "Lesson 2.5, idea 6: the Periodic Table arranges the elements. Lesson 2.6, ideas 1 and 5: a compound has different atoms joined together; the 'ate' ending shows oxygen is in it too. Copper sulfate is a compound, so it has no box of its own."),
        scheme: [P("nó là hợp chất / không phải nguyên tố / gồm nhiều hơn một nguyên tố", "it is a compound / not an element / made of more than one element",
          ["compound", "not an element", "more than one element", "different elements", "hợp chất", "không phải nguyên tố", "nhiều nguyên tố"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "PTQ4", topic: T("Từ H đến Ar: mười tám ô đầu tiên", "From H to Ar: the first eighteen boxes"),
      stim: [SVG(Q4_SECTION, "Một phần bảng tuần hoàn: H, He và hai hàng Li → Ne, Na → Ar.", "A section of the Periodic Table: H, He and the rows Li → Ne and Na → Ar.")], items: [
      { id: "a", marks: 1, ask: T("(a) Trong phần bảng này, các kim loại nằm ở đâu?", "(a) Where in this section of the table are the metals found?"),
        think: [T("Kể các kim loại em biết trong hai hàng: Li, Na, Mg, Al… Chúng nằm ở cột nào?", "List the metals you know in the two rows: Li, Na, Mg, Al… Which columns are they in?"),
          T("Mở rộng 5.1: kim loại ở phía nào của bảng?", "Going further 5.1: which side of the table are the metals on?")],
        links: [X(5, "5.1"), L(2, "2.5", 8)],
        answer: A("Ở bên trái — ba cột đầu tiên bên trái (Li, Be; Na, Mg, Al).", "On the left — the first three columns on the left (Li, Be; Na, Mg, Al).",
          "Mở rộng 5.1: trong bảng tuần hoàn, kim loại ở bên trái và giữa, phi kim ở bên phải. Ở phần bảng này không có khối giữa, nên kim loại là các ô bên trái.",
          "Going further 5.1: in the Periodic Table metals are on the left and in the middle, non-metals on the right. This section has no middle block, so the metals are the boxes on the left."),
        scheme: [P("ở bên trái (ba cột đầu bên trái)", "on the left (the first three columns)", ["left", "first three", "first two", "bên trái", "ba cột đầu"])] },
      { id: "b", marks: 2, stim: [TXT("Sodium chloride (muối ăn) được tạo thành khi sodium và chlorine kết hợp với nhau trong một phản ứng hoá học.", "Sodium chloride forms when sodium and chlorine combine in a chemical reaction.")],
        ask: T("(b) Viết kí hiệu của sodium và chlorine.", "(b) Write the symbols for sodium and chlorine."),
        fields: [txt("sodium", "Na", []), txt("chlorine", "Cl", [])],
        think: [T("Một kí hiệu không giống tên tiếng Anh (Mở rộng 2.5 giải thích những kí hiệu từ tên Latin). Cả hai đều ở hàng dưới cùng.", "One symbol does not match the English name (Going further 2.5 explains symbols from Latin names). Both are in the bottom row."),
          T("Chữ đầu viết hoa, chữ thứ hai viết thường (bài 2.5, ý 8).", "First letter capital, second letter small (lesson 2.5, idea 8).")],
        links: [L(2, "2.5", 7), X(2, "2.5"), L(2, "2.6", 1)],
        answer: A("Sodium: Na ; chlorine: Cl (mỗi kí hiệu hai chữ cái).", "Sodium: Na ; chlorine: Cl (two letters each).",
          "Bài 2.5, ý 8: mỗi nguyên tố có kí hiệu, chữ đầu viết hoa, chữ sau viết thường. Na lấy từ tên Latin «natrium» (giống K từ «kalium», Mở rộng 2.5); Cl là chlorine. Bài 2.6, ý 2: sodium liên kết với chlorine tạo sodium chloride.",
          "Lesson 2.5, idea 8: every element has a symbol, first letter upper case, second lower case. Na comes from the Latin 'natrium' (like K from 'kalium', Going further 2.5); Cl is chlorine. Lesson 2.6, idea 2: sodium bonds with chlorine to form sodium chloride.") },
      { id: "c", marks: 1, ask: T("(c) Một chất có công thức MgS. Chất đó tên là gì?", "(c) A substance has the formula MgS. What is its name?"),
        fields: [txt("", "magnesium sulfide", ["magnesium sulphide", "magie sunfua", "magiê sunfua", "magnesium sunfua"])],
        think: [T("Tìm Mg và S trong phần bảng: tên của chúng là gì?", "Find Mg and S in the section: what are their names?"),
          T("Kim loại đứng trước giữ nguyên tên; phi kim đứng sau đổi đuôi. Công thức không có chữ O nên đuôi là «-ide» (bài 2.6, ý 4–5).", "The metal comes first with its name unchanged; the non-metal comes second with a new ending. There is no O in the formula, so the ending is '-ide' (lesson 2.6, ideas 4–5).")],
        links: [L(2, "2.6", 3), L(2, "2.6", 4)],
        answer: A("Magnesium sulfide (MgS).", "Magnesium sulfide (MgS).",
          "Bài 2.6, ý 4: tên hợp chất có kim loại đứng trước, tên phi kim đổi đuôi, hợp chất hai nguyên tố thường kết thúc bằng «ide»; ý 5: «ate» dùng khi có thêm oxygen. MgS = magnesium + sulfur → magnesium sulfide (không phải sulfate hay sulfite).",
          "Lesson 2.6, idea 4: the metal comes first, the non-metal's name changes, and a two-element compound often ends in 'ide'; idea 5: 'ate' is used when oxygen is also there. MgS = magnesium + sulfur → magnesium sulfide (not sulfate or sulfite).") },
      { id: "d", marks: 1, ask: T("(d) Kể tên một chất trong phần bảng này là chất khí ở nhiệt độ phòng và được tạo bởi các phân tử (các hạt nhỏ liên kết với nhau). (Viết tên, không viết kí hiệu.)", "(d) Name one substance in this section that is a gas at room temperature and is made of molecules (small particles joined together). (Write the name, not the symbol.)"),
        fields: [txt("", "oxygen", ["hydrogen", "nitrogen", "fluorine", "chlorine", "oxi", "hiđro", "hidro", "nitơ", "flo", "clo"])],
        think: [T("Bài 2.5, ý 5 nêu ví dụ về chất có các hạt nhỏ ghép lại với nhau. Ví dụ nào là chất khí?", "Lesson 2.5, idea 5 gives examples where small particles are joined together. Which example is a gas?"),
          T("Đừng chọn các khí ở cột cuối cùng bên phải: các hạt của chúng đứng riêng lẻ (Mở rộng 2.5).", "Do not choose the gases in the last column on the right: their particles stay single (Going further 2.5).")],
        links: [L(2, "2.5", 4), X(2, "2.5"), L(2, "2.7", 6)],
        answer: A("Oxygen (hoặc hydrogen, nitrogen, fluorine, chlorine).", "Oxygen (or hydrogen, nitrogen, fluorine, chlorine).",
          "Bài 2.5, ý 5: trong một số nguyên tố, nguyên tử ghép thành hạt nhỏ (như oxygen). Mở rộng 2.5: các khí hiếm (He, Ne, Ar) có nguyên tử đứng riêng lẻ, nên không tính. Oxygen là khí trong không khí (bài 2.7, ý 7).",
          "Lesson 2.5, idea 5: in some elements atoms join into small particles (like oxygen). Going further 2.5: the noble gases (He, Ne, Ar) have single atoms, so they do not count. Oxygen is a gas in the air (lesson 2.7, idea 7).") }
    ] },
    // ---------------- Q5 ----------------
    { id: "PTQ5", topic: T("Bảng tuần hoàn của John Newlands (1866)", "John Newlands' periodic table (1866)"),
      stim: [TXT("John Newlands là một nhà hoá học làm việc ở nhà máy đường. Năm 1866 ông thiết kế một bảng tuần hoàn, xếp các nguyên tố theo khối lượng nguyên tử và thấy một quy luật lặp lại: «nguyên tố thứ tám kể từ một nguyên tố là sự lặp lại của nguyên tố đầu, giống nốt thứ tám trong một quãng tám âm nhạc».",
          "John Newlands was a chemist who worked in a sugar factory. In 1866 he designed a periodic table, arranging the elements in order of atomic mass, and found a repeating pattern: 'the eighth element starting from a given one is a kind of repetition of the first, like the eighth note in an octave of music'."),
        { type: "table", caption: T("Bảng tuần hoàn của Newlands (chép theo đề; một số ô có hai nguyên tố)", "Newlands' periodic table (copied from the paper; some boxes hold two elements)"),
          rows: [["H", "Li", "G", "Bo", "C", "N", "O"], ["F", "Na", "Mg", "Al", "Si", "P", "S"], ["Cl", "K", "Ca", "Cr", "Ti", "Mn", "Fe"], ["Co, Ni", "Cu", "Zn", "Y", "In", "As", "Se"],
            ["Br", "Rb", "Sr", "Ce, La", "Zr", "Di, Mo", "Ro, Ru"], ["Pd", "Ag", "Cd", "U", "Sn", "Sb", "Te"], ["I", "Cs", "Ba, V", "Ta", "W", "Nb", "Au"], ["Pt, Ir", "Tl", "Pb", "Th", "Hg", "Bi", "Os"]] }], items: [
      { id: "a", marks: 2, ask: T("(a) Lithium, sodium và potassium được xếp chung một nhóm. Nêu hai tính chất của chúng cho thấy xếp chung là hợp lí.", "(a) Lithium, sodium and potassium are grouped together. Give two properties of these elements that support grouping them together."),
        think: [T("Mở rộng 2.5: ba kim loại này thuộc Nhóm 1 — chúng làm gì khi gặp nước?", "Going further 2.5: these three are Group 1 metals — what do they do in water?"),
          T("Khi chúng phản ứng với nước, em thấy dấu hiệu gì (bài 8.4, ý 2)? Đề chấm tính chất hoá học, không chấm màu hay độ cứng.", "When they react with water, what sign do you see (lesson 8.4, idea 2)? The marks are for chemical properties, not colour or hardness.")],
        links: [X(2, "2.5"), L(8, "8.4", 1), L(8, "8.1", 8)],
        answer: A("Chúng đều phản ứng mạnh (rất hoạt động) với nước; khi phản ứng chúng sủi bọt, giải phóng khí (hydrogen) (và tạo dung dịch kiềm).",
          "They all react strongly with water (they are very reactive); they fizz and give off a gas (hydrogen) when they react (and make an alkaline solution).",
          "Mở rộng 2.5: kim loại kiềm Nhóm 1 (lithium, sodium, potassium) phản ứng mạnh với nước, sủi bọt khí. Bài 8.1, ý 9: một số chất phản ứng rất mãnh liệt với nước. Bài 8.4, ý 2: bọt khí là dấu hiệu có khí sinh ra.",
          "Going further 2.5: the Group 1 alkali metals (lithium, sodium, potassium) react strongly with water, fizzing. Lesson 8.1, idea 9: some substances react very violently with water. Lesson 8.4, idea 2: bubbles show a gas is made."),
        scheme: [P("phản ứng (mạnh) với nước / rất hoạt động", "react (strongly) with water / very reactive", ["react", "reactive", "phản ứng", "hoạt động"]),
          P("sủi bọt / giải phóng khí (hydrogen), hoặc tạo dung dịch kiềm", "fizz / give off a gas (hydrogen), or make an alkaline solution",
            ["fizz", "bubble", "gas", "hydrogen", "alkali", "sủi", "bọt", "khí", "kiềm"])] },
      { id: "b", marks: 3, ask: T("(b) Năm 1866, phần lớn nhà hoá học không chấp nhận bảng của Newlands. Dựa vào bảng, gợi ý các lí do.", "(b) In 1866 most chemists did not accept Newlands' table. Use the table to suggest reasons why."),
        think: [T("Nhìn kĩ các ô: có ô nào chứa nhiều hơn một nguyên tố không?", "Look closely at the boxes: does any box hold more than one element?"),
          T("Đọc dọc cột đầu tiên: H, F, Cl, Co/Ni, Br, Pd, I, Pt/Ir. Chúng có giống nhau không — có cả kim loại lẫn phi kim không?", "Read down the first column: H, F, Cl, Co/Ni, Br, Pd, I, Pt/Ir. Are they alike — does it mix metals and non-metals?"),
          T("Còn về con người: Newlands có phải nhà khoa học nổi tiếng không, và ý tưởng so với âm nhạc thì sao (Mở rộng 2.5)?", "And the person: was Newlands a well-known scientist, and what about comparing it with music (Going further 2.5)?")],
        links: [X(2, "2.5"), L(2, "2.5", 8)],
        answer: A("Một số ô bị nhét hai nguyên tố (ví dụ Co, Ni; Ce, La). Các cột chứa những nguyên tố có tính chất khác nhau — trộn lẫn kim loại và phi kim (ví dụ cột đầu có H, F, Cl nhưng cũng có Co, Ni, Pd, Pt). Newlands không phải nhà khoa học nổi tiếng, và ý tưởng mới (so với nốt nhạc) bị cho là kì cục.",
          "Some boxes hold two elements (e.g. Co, Ni; Ce, La). Columns contain elements with different properties — metals mixed with non-metals (e.g. the first column has H, F and Cl but also Co, Ni, Pd and Pt). Newlands was not a well-known scientist, and the new idea (comparing with musical notes) seemed silly.",
          "Mở rộng 2.5: Newlands nhét hai nguyên tố vào cùng một ô, để kim loại và phi kim chung một cột, và ông chưa nổi tiếng — nên phần lớn nhà hoá học không chấp nhận. Bài 2.5, ý 9: một bảng tốt phải đặt các nguyên tố có tính chất giống nhau gần nhau, kim loại và phi kim ở khu riêng.",
          "Going further 2.5: Newlands squeezed two elements into some boxes, put metals and non-metals in the same column, and was not well known — so most chemists rejected it. Lesson 2.5, idea 9: a good table puts elements with similar properties close together, with metals and non-metals in separate areas."),
        scheme: [P("có ô chứa hai nguyên tố (ví dụ Co, Ni)", "some boxes contain two elements (e.g. Co, Ni)", ["two elements", "two in one", "same box", "co, ni", "hai nguyên tố", "chung một ô", "cùng ô"]),
          P("một cột có các nguyên tố khác tính chất / cả kim loại lẫn phi kim", "a column has elements with different properties / metals and non-metals together",
            ["different properties", "metals and non-metals", "metals with non-metals", "not similar", "khác tính chất", "kim loại và phi kim", "kim loại lẫn phi kim", "không giống"]),
          P("Newlands không nổi tiếng / ý tưởng mới, so với âm nhạc bị cho là kì cục", "Newlands was not well known / a new idea, the music comparison seemed silly",
            ["not well known", "not famous", "unknown", "new idea", "music", "silly", "không nổi tiếng", "ý tưởng mới", "âm nhạc", "kì cục"])] },
      { id: "c", marks: 2, ask: T("(c) Nêu một cách Mendeleev đã cải tiến bảng của Newlands, và giải thích vì sao đó là cải tiến.", "(c) State one way in which Mendeleev improved Newlands' table, and explain it."),
        think: [T("Mở rộng 2.5 kể hai việc Mendeleev làm khác Newlands. Một việc liên quan tới những nguyên tố chưa ai tìm ra.", "Going further 2.5 gives two things Mendeleev did differently. One is about elements nobody had found yet."),
          T("Phần giải thích: nhờ đó các nguyên tố giống nhau nằm ở đâu?", "For the explanation: thanks to that, where do similar elements end up?")],
        links: [X(2, "2.5")],
        answer: A("Mendeleev chừa ô trống cho các nguyên tố chưa được phát hiện (hoặc: đôi khi không theo đúng thứ tự khối lượng), để các nguyên tố có tính chất giống nhau nằm đúng nhóm.",
          "Mendeleev left gaps for undiscovered elements (or: sometimes did not follow the order of atomic mass), so that elements with similar properties were in the correct group.",
          "Mở rộng 2.5: Mendeleev (1869) chừa ô trống cho nguyên tố chưa được phát hiện và đôi khi đổi thứ tự khối lượng để các nguyên tố giống nhau nằm đúng nhóm. Một điểm cho cải tiến, một điểm cho lời giải thích «để nguyên tố nằm đúng nhóm theo tính chất».",
          "Going further 2.5: Mendeleev (1869) left gaps for elements not yet discovered and sometimes swapped the mass order so that similar elements sat in the right group. One mark for the improvement, one for the reason 'so elements are in the right group by their properties'."),
        scheme: [P("chừa ô trống cho nguyên tố chưa tìm ra / không luôn theo thứ tự khối lượng", "left gaps for undiscovered elements / did not always follow the mass order",
            ["gap", "undiscovered", "not discovered", "swapped", "order", "ô trống", "chưa được phát hiện", "chưa tìm ra", "đổi thứ tự"]),
          P("để các nguyên tố nằm đúng nhóm / hợp quy luật tính chất", "so that elements were in their correct group / fitted the pattern of properties",
            ["correct group", "right group", "same group", "similar properties", "pattern", "đúng nhóm", "cùng nhóm", "tính chất giống"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "PTQ6", topic: T("Bảng của Mendeleev năm 1869", "Mendeleev's table of 1869"),
      stim: [TXT("Đến năm 1869 người ta đã biết khoảng 60 nguyên tố. Mendeleev xếp chúng thành bảng theo khối lượng nguyên tử và đặt các nguyên tố có tính chất hoá học giống nhau vào cùng một cột. Một phần bảng của ông:", "By 1869 about 60 elements had been discovered. Mendeleev arranged them in a table in order of atomic weight and put elements with similar chemical properties in the same column. Part of his table:"),
        { type: "table", caption: T("Một phần bảng của Mendeleev (cột 1–7)", "Part of Mendeleev's table (columns 1–7)"), head: ["1", "2", "3", "4", "5", "6", "7"],
          rows: [["H", "", "", "", "", "", ""], ["Li", "Be", "B", "C", "N", "O", "F"], ["Na", "Mg", "Al", "Si", "P", "S", "Cl"]] }], items: [
      { id: "a", marks: 1, ask: T("(a) Chọn từ đúng: «Trong bảng tuần hoàn, các cột được gọi là …»", "(a) Choose the right word: 'In the Periodic Table the columns are known as …'"),
        fields: [mc("", [T("nhóm (groups)", "groups"), T("chu kì (periods)", "periods"), T("hàng (rows)", "rows")], 0)],
        think: [T("Bài 2.5, ý 7 có hai tên: một cho hàng ngang, một cho cột dọc.", "Lesson 2.5, idea 7 gives two names: one for the rows, one for the columns.")],
        links: [L(2, "2.5", 6)],
        answer: A("Groups (nhóm).", "Groups.",
          "Bài 2.5, ý 7: các hàng ngang là chu kì (periods), các cột dọc là nhóm (groups).", "Lesson 2.5, idea 7: the rows are periods and the columns are groups.") },
      { id: "b", marks: 1, ask: T("(b) Nêu một lí do vì sao lẽ ra không nên đặt hydrogen vào cột 1.", "(b) Suggest one reason why hydrogen should not have been put in column 1."),
        think: [T("Li và Na ở cột 1 là kim loại hay phi kim? Còn hydrogen — một chất khí — thì sao?", "Are Li and Na in column 1 metals or non-metals? And hydrogen — a gas?"),
          T("Mendeleev muốn các nguyên tố trong một cột có tính chất giống nhau.", "Mendeleev wanted the elements in one column to have similar properties.")],
        links: [L(2, "2.5", 8), X(2, "2.5")],
        answer: A("Hydrogen là phi kim (không phải kim loại), còn các nguyên tố khác trong cột 1 là kim loại.", "Hydrogen is a non-metal (not a metal), while the other elements in column 1 are metals.",
          "Bài 2.5, ý 9: bảng tuần hoàn đặt các nguyên tố có tính chất giống nhau gần nhau, kim loại và phi kim ở khu riêng. Mở rộng 2.5: cột 1 (lithium, sodium) là các kim loại kiềm. Hydrogen là chất khí phi kim nên không giống chúng.",
          "Lesson 2.5, idea 9: the Periodic Table puts elements with similar properties together, with metals and non-metals in separate areas. Going further 2.5: column 1 (lithium, sodium) holds the alkali metals. Hydrogen is a non-metal gas, so it is not like them."),
        scheme: [P("hydrogen là phi kim / không phải kim loại", "hydrogen is a non-metal / not a metal", ["non-metal", "not a metal", "nonmetal", "phi kim", "không phải kim loại"])] },
      { id: "c", marks: 1, ask: T("(c) Năm 1895, người ta tìm ra nguyên tố đầu tiên của một họ nguyên tố mới; một trong số đó là helium. Họ nguyên tố này được đặt ở đâu trong bảng tuần hoàn hiện đại?", "(c) In 1895 the first of a new family of elements was discovered; one of them was helium. Where has this family been placed in the modern Periodic Table?"),
        think: [T("Helium thuộc họ khí nào (Mở rộng 2.5)?", "Which family of gases is helium in (Going further 2.5)?"),
          T("Họ đó nằm ở cột nào của bảng: bên trái, ở giữa, hay cột cuối cùng? Bảng Mendeleev chỉ có cột 1–7.", "Which column of the table holds that family: left, middle or the very last column? Mendeleev's table only had columns 1–7.")],
        links: [X(2, "2.5")],
        answer: A("Ở cột cuối cùng bên phải, sau cột 7 — Nhóm 0 (các khí hiếm).", "In the last column on the right, after column 7 — Group 0 (the noble gases).",
          "Mở rộng 2.5: helium, neon, argon… là các khí hiếm; chúng nằm ở cột cuối cùng bên phải, gọi là Nhóm 0. Đề chấm vị trí: bên phải cột 7 / Nhóm 0.",
          "Going further 2.5: helium, neon, argon… are the noble gases; they are in the last column on the right, called Group 0. The mark is for the place: to the right of column 7 / Group 0."),
        scheme: [P("bên phải cột 7 / cột cuối cùng / Nhóm 0", "to the right of column 7 / the last column / Group 0",
          ["right", "group 0", "last column", "after column 7", "after group 7", "bên phải", "nhóm 0", "cột cuối"])] },
      { id: "d", marks: 1, ask: T("(d) Hoàn thành câu: «Trong bảng tuần hoàn hiện đại, các nguyên tố được xếp theo thứ tự … nguyên tử của chúng.»", "(d) Complete the sentence: 'In the modern Periodic Table the elements are arranged in order of their atomic …'"),
        fields: [mc("", [T("khối lượng (mass)", "mass"), T("số hiệu (number)", "number"), T("kích thước (size)", "size"), T("trọng lượng (weight)", "weight")], 1)],
        think: [T("Mendeleev dùng khối lượng nguyên tử, nhưng ngày nay người ta dùng một đại lượng khác. Mở rộng 2.5 nói gì?", "Mendeleev used atomic weight, but today a different quantity is used. What does Going further 2.5 say?"),
          T("Đại lượng đó đếm một loại hạt trong hạt nhân (Mở rộng 2.5 về proton).", "It counts one kind of particle in the nucleus (see Going further 2.5 on protons).")],
        links: [X(2, "2.5")],
        answer: A("Atomic number — số hiệu nguyên tử (số proton).", "Atomic number (the proton number).",
          "Mở rộng 2.5: bảng tuần hoàn ngày nay xếp các nguyên tố theo số hiệu nguyên tử, tức số proton trong hạt nhân — không còn theo khối lượng như Mendeleev.",
          "Going further 2.5: today's Periodic Table lists the elements in order of atomic number, the number of protons in the nucleus — no longer by mass as Mendeleev did.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "PTQ7", topic: T("Đọc vị trí trong bảng tuần hoàn; sodium trong nước", "Reading places in the Periodic Table; sodium in water"), items: [
      { id: "a", marks: 4, stim: [SVG(Q7_GRID, "Bảng tuần hoàn để trống (chu kì 1–6) với năm ô ghi A–E. Các chữ cái không phải kí hiệu nguyên tố.", "A blank Periodic Table (periods 1–6) with five boxes lettered A–E. The letters are not the elements' symbols.")],
        ask: T("(a) Chữ cái nào (A–E) là: (i) một kim loại kiềm; (ii) nguyên tố calcium; (iii) một nguyên tố chuyển tiếp; (iv) một nguyên tố Nhóm 4?", "(a) Which letter (A–E) is: (i) an alkali metal; (ii) the element calcium; (iii) a transition element; (iv) a Group 4 element?"),
        fields: [mc("alkali metal", ABCDE, 4), mc("calcium", ABCDE, 1), mc("transition element", ABCDE, 2), mc("Group 4 element", ABCDE, 0)],
        think: [T("Mở rộng 2.5: kim loại kiềm ở cột nào? Kim loại chuyển tiếp ở khối nào? Nhóm 4 là cột thứ mấy trong khối bên phải?", "Going further 2.5: which column holds the alkali metals? Which block the transition metals? Which column of the right-hand block is Group 4?"),
          T("Calcium (Ca) ở chu kì nào, nhóm nào? Tra phần bảng ở bài 2.5 hoặc ở câu 9 của phần này, rồi đếm hàng và cột trên hình.", "Which period and group is calcium (Ca) in? Look it up in the table in lesson 2.5 or in Q9 of this part, then count rows and columns on the drawing.")],
        links: [X(2, "2.5"), L(2, "2.5", 6)],
        answer: A("(i) E (cột đầu tiên). (ii) B (chu kì 4, cột 2). (iii) C (khối giữa). (iv) A (cột thứ hai của khối bên phải, cùng cột với carbon và silicon).",
          "(i) E (first column). (ii) B (period 4, column 2). (iii) C (middle block). (iv) A (second column of the right-hand block, the column of carbon and silicon).",
          "Mở rộng 2.5: Nhóm 1 (cột đầu) là kim loại kiềm; khối rộng ở giữa là kim loại chuyển tiếp; các nhóm chính đánh số 1, 2 rồi 3–7 ở bên phải, carbon và silicon ở Nhóm 4. Bài 2.5, ý 7: hàng là chu kì, cột là nhóm. Calcium ở chu kì 4, Nhóm 2 → B.",
          "Going further 2.5: Group 1 (first column) holds the alkali metals; the wide middle block the transition metals; the main groups are numbered 1, 2 and then 3–7 on the right, with carbon and silicon in Group 4. Lesson 2.5, idea 7: rows are periods, columns are groups. Calcium is in period 4, Group 2 → B.") },
      { id: "b1", marks: 1, stim: [TXT("Một giáo viên làm thí nghiệm sodium với nước. Ghi chép của một học sinh: «Cắt sodium thành miếng nhỏ dễ dàng bằng dao. Thả sodium vào chậu nước. Sodium: nổi; nóng chảy nhanh thành một viên tròn sáng bạc; chạy trên mặt nước; sủi bọt.»",
          "A teacher shows the reaction of sodium with water. A student's notes: 'A piece of sodium was cut easily into smaller pieces with a knife. The sodium was added to water in a trough. The sodium: floated; melted quickly to give a silvery ball; moved on the surface of the water; fizzed.'")],
        ask: T("(b)(i) Bằng chứng nào cho thấy sodium có nhiệt độ nóng chảy thấp?", "(b)(i) What evidence is there that sodium has a low melting point?"),
        think: [T("Tìm trong ghi chép một từ về sự chuyển thể từ rắn sang lỏng.", "Find a word in the notes about changing from solid to liquid."),
          T("Nước trong chậu chưa tới 100 °C mà điều đó vẫn xảy ra — vậy nhiệt độ nóng chảy cao hay thấp?", "The water is well below 100 °C and it still happens — so is the melting point high or low?")],
        links: [L(2, "2.2", 0), L(5, "5.1", 3)],
        answer: A("Sodium nóng chảy nhanh (thành viên tròn) ngay khi chạm nước — nước không nóng tới 100 °C.", "The sodium melted quickly (into a ball) as soon as it touched the water — and the water is below 100 °C.",
          "Bài 2.2, ý 1: một chất rắn nóng chảy ở nhiệt độ nóng chảy của nó. Bài 5.1, ý 4: hầu hết kim loại nóng chảy ở nhiệt độ cao, nhưng sodium lại chảy ngay trong nước dưới 100 °C, nên nhiệt độ nóng chảy của nó thấp.",
          "Lesson 2.2, idea 1: a solid melts at its melting point. Lesson 5.1, idea 4: most metals melt at high temperatures, but sodium melts in water below 100 °C, so its melting point is low."),
        scheme: [P("sodium nóng chảy nhanh (trong nước)", "the sodium melted quickly (in the water)", ["melt", "nóng chảy", "chảy"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Bằng chứng nào cho thấy sodium mềm?", "(b)(ii) What evidence is there that sodium is soft?"),
        think: [T("Đọc câu đầu tiên của ghi chép: giáo viên đã làm gì với sodium trước khi thả vào nước?", "Read the first sentence of the notes: what did the teacher do to the sodium before adding it to water?")],
        links: [X(2, "2.5")],
        answer: A("Sodium được cắt dễ dàng bằng dao.", "It was cut easily with a knife.",
          "Mở rộng 2.5: kim loại kiềm mềm đến mức cắt được bằng dao. Ghi chép nói sodium «được cắt dễ dàng thành miếng nhỏ».",
          "Going further 2.5: alkali metals are soft enough to cut with a knife. The notes say the sodium 'was cut easily into smaller pieces'."),
        scheme: [P("cắt dễ dàng bằng dao", "it was cut easily with a knife", ["cut", "knife", "cắt", "dao"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Bằng chứng nào cho thấy có khí được tạo ra?", "(b)(iii) What evidence is there that a gas was produced?"),
        think: [T("Bài 8.4, ý 2: dấu hiệu nào cho thấy một phản ứng đang sinh ra khí? Tìm từ đó trong ghi chép.", "Lesson 8.4, idea 2: what sign shows a reaction is making a gas? Find that word in the notes.")],
        links: [L(8, "8.4", 1), L(8, "8.4", 0)],
        answer: A("Sodium sủi bọt (fizzed) — có bọt khí.", "It fizzed (bubbles / effervescence).",
          "Bài 8.4, ý 2: magnesium với acid tạo bọt khí hydrogen — bọt khí là dấu hiệu có khí sinh ra. Ghi chép nói sodium «sủi bọt».",
          "Lesson 8.4, idea 2: magnesium with acid gives off bubbles of hydrogen — bubbles are the sign of a gas. The notes say the sodium 'fizzed'."),
        scheme: [P("sủi bọt / có bọt khí", "fizzing / bubbling / effervescence", ["fizz", "bubbl", "effervesc", "sủi", "bọt"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "PTQ8", topic: T("Mendeleev và bảng tuần hoàn", "Mendeleev and the Periodic Table"), items: [
      { id: "a", marks: 1, ask: T("(a) Nhà hoá học Nga giới thiệu bảng tuần hoàn của mình năm 1869 là ai?", "(a) Which Russian chemist introduced his periodic table in 1869?"),
        fields: [mc("", ["Brønsted", "Lowry", "Mendeleev"], 2)],
        think: [T("Mở rộng 2.5 kể tên người đã công bố bảng tuần hoàn đầu tiên.", "Going further 2.5 names the man who published the first Periodic Table.")],
        links: [X(2, "2.5")],
        answer: A("Mendeleev.", "Mendeleev.",
          "Mở rộng 2.5: bảng tuần hoàn đầu tiên do nhà hoá học Nga Dmitri Mendeleev công bố năm 1869.", "Going further 2.5: the first Periodic Table was published by the Russian chemist Dmitri Mendeleev in 1869.") },
      { id: "b", marks: 1, ask: T("(b) Ông đặt các nguyên tố có phản ứng hoá học giống nhau vào các cột, gọi là …", "(b) He put elements with similar chemical reactions in columns, known as …"),
        fields: [mc("", [T("nhóm (groups)", "groups"), T("chu kì (periods)", "periods"), T("hàng (rows)", "rows")], 0)],
        think: [T("Hàng ngang và cột dọc có tên khác nhau (bài 2.5, ý 7).", "Rows and columns have different names (lesson 2.5, idea 7).")],
        links: [L(2, "2.5", 6)],
        answer: A("Groups (nhóm).", "Groups.", "Bài 2.5, ý 7: các cột là nhóm (groups), các hàng là chu kì (periods).", "Lesson 2.5, idea 7: the columns are groups and the rows are periods.") },
      { id: "c", marks: 1, ask: T("(c) Ông chừa ô trống cho những nguyên tố …", "(c) He left gaps for elements that were …"),
        fields: [mc("", [T("không tan (insoluble)", "insoluble"), T("không hoạt động (unreactive)", "unreactive"), T("chưa được phát hiện (undiscovered)", "undiscovered")], 2)],
        think: [T("Ông đoán rằng sẽ có những nguyên tố thuộc chỗ đó. Vì sao lúc ấy chúng chưa có trong bảng?", "He guessed some elements belonged there. Why were they not in the table yet?")],
        links: [X(2, "2.5")],
        answer: A("Undiscovered — chưa được phát hiện.", "Undiscovered.",
          "Mở rộng 2.5: Mendeleev còn chừa ô trống cho những nguyên tố chưa được phát hiện.", "Going further 2.5: Mendeleev even left gaps for elements not yet discovered.") },
      { id: "d", marks: 1, ask: T("(d) Ông không đưa nước, H₂O, vào bảng tuần hoàn vì nước là một …", "(d) He did not put water, H₂O, into the Periodic Table because water is a …"),
        fields: [mc("", [T("hợp chất (compound)", "compound"), T("chất lỏng (liquid)", "liquid"), T("hỗn hợp (mixture)", "mixture")], 0)],
        think: [T("Công thức H₂O có mấy loại nguyên tử liên kết với nhau? Bảng tuần hoàn chỉ chứa loại chất nào?", "How many kinds of atom are bonded in H₂O? Which kind of substance does the Periodic Table hold?"),
          T("Thuỷ ngân và bromine cũng là chất lỏng mà vẫn có trong bảng — vậy «chất lỏng» không phải lí do.", "Mercury and bromine are liquids too, yet they are in the table — so 'liquid' is not the reason.")],
        links: [L(2, "2.6", 0), L(2, "2.5", 5)],
        answer: A("Compound — hợp chất.", "Compound.",
          "Bài 2.6, ý 1: chất có các nguyên tử khác loại liên kết với nhau là hợp chất — H₂O gồm hydrogen và oxygen. Bài 2.5, ý 6: bảng tuần hoàn sắp xếp các nguyên tố.",
          "Lesson 2.6, idea 1: a substance with different atoms joined together is a compound — H₂O is hydrogen and oxygen. Lesson 2.5, idea 6: the Periodic Table arranges the elements.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "PTQ9", topic: T("Ba chữ N, P, K trên hộp phân bón", "N, P and K on a box of fertiliser"),
      stim: [TXT("Nhãn một hộp phân bón cho cây cảnh ghi «NPK». Ba chữ này là kí hiệu của ba nguyên tố.", "The label on a box of houseplant fertiliser says 'NPK'. These three letters are the symbols of three elements."),
        SVG(Q9_PART, "Một phần bảng tuần hoàn; ba ô N, P, K in đậm.", "Part of the Periodic Table; the N, P and K boxes are in bold.")], items: [
      { id: "b1", marks: 2, ask: T("(b)(i) N là nitrogen. Hai nguyên tố còn lại (P và K) tên là gì?", "(b)(i) N is nitrogen. What are the names of the other two (P and K)?"),
        fields: [txt("P", "phosphorus", ["phốt pho", "photpho", "phospho"]), txt("K", "potassium", ["kali"])],
        think: [T("P ở hàng thứ ba, cùng cột với N (bài 2.5, ý 10: tìm nguyên tố từ kí hiệu).", "P is in the third row, in the same column as N (lesson 2.5, idea 10: name elements from symbols)."),
          T("K không giống tên tiếng Anh — Mở rộng 2.5 nói nó lấy từ tên Latin «kalium».", "K does not match its English name — Going further 2.5 says it comes from the Latin 'kalium'.")],
        links: [L(2, "2.5", 9), X(2, "2.5")],
        answer: A("P là phosphorus, K là potassium (kali).", "P is phosphorus and K is potassium.",
          "Bài 2.5, ý 10: luyện gọi tên nguyên tố từ kí hiệu. Mở rộng 2.5: K (potassium) lấy từ tên Latin «kalium»; P là phosphorus.",
          "Lesson 2.5, idea 10: practise naming elements from their symbols. Going further 2.5: K (potassium) comes from the Latin 'kalium'; P is phosphorus.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Viết kí hiệu của kim loại hoạt động mạnh nhất trong phần bảng này. (Viết kí hiệu, không viết tên.)", "(b)(ii) Give the symbol of the most reactive metal shown in this part of the table. (Write the symbol, not the name.)"),
        fields: [txt("", "K", [])],
        think: [T("Mở rộng 2.5: những kim loại rất hoạt động nằm ở cột nào?", "Going further 2.5: which column holds the very reactive metals?"),
          T("Trong cột đó, càng đi xuống thì kim loại càng hoạt động mạnh hơn hay yếu hơn?", "In that column, do the metals get more or less reactive going down?")],
        links: [X(2, "2.5")],
        answer: A("K (potassium, kali).", "K (potassium).",
          "Mở rộng 2.5: Nhóm 1 (cột đầu) là kim loại kiềm, phản ứng mạnh với nước, và càng xuống dưới càng mạnh. Trong phần bảng, Nhóm 1 có Li, Na, K — K ở thấp nhất nên hoạt động mạnh nhất.",
          "Going further 2.5: Group 1 (the first column) holds the alkali metals, which react strongly with water and get more reactive further down. In this part of the table Group 1 has Li, Na and K — K is lowest, so it is the most reactive.") }
    ] }
  ] });
})();

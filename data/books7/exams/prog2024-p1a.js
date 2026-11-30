// 📝 Cambridge Lower Secondary Progression Test 2024, Stage 7 Science, Paper 1 — questions 1–6 (26 marks).
// Keys, accept forms and scheme points follow the OFFICIAL mark scheme. Format: EXAM_GUIDE.md.
// Questions 7–13 live in prog2024-p1b.js; Paper 2 in prog2024-p2a.js / prog2024-p2b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  // model answer (text) + bridge from the lesson (why); P = one mark-scheme point for a written part
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2024"; });
  if (!ex) { ex = { id: "prog2024", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2024 — Khoa học lớp 7 (Cambridge)", "Progression Test 2024 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: 2 đề × 45 phút, mỗi đề 50 điểm. Paper 1 chấm theo đáp án chính thức (mark scheme); đáp án Paper 2 do chúng tôi soạn.", "Real Cambridge papers: 2 papers × 45 minutes, 50 marks each. Paper 1 follows the official mark scheme; the Paper 2 answers are written by us.");

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2, w) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const s = w || 8;
    const w1 = [r1(x2 - s * Math.cos(a - 0.4)), r1(y2 - s * Math.sin(a - 0.4))], w2 = [r1(x2 - s * Math.cos(a + 0.4)), r1(y2 - s * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + " Z' fill='currentColor'/>";
  };
  const circ = function (x, y, r, more) { return "<circle cx='" + r1(x) + "' cy='" + r1(y) + "' r='" + r + "'" + (more || "") + "/>"; };

  // Q1: an animal cell (irregular outline, dark nucleus, small dots); four label lines P–S as on the paper
  const Q1_CELL = (function () {
    let s = SVG0(340, 200);
    s += "<path d='M140,34 C156,18 196,22 212,34 C226,48 224,118 218,150 C212,182 158,186 138,172 C116,158 112,70 140,34 Z' fill='currentColor' fill-opacity='0.14'/>";
    s += "<ellipse cx='162' cy='72' rx='12' ry='9' fill='currentColor'/>";
    [[184, 46, 20], [200, 84, -30], [146, 100, 10], [176, 104, 40], [206, 118, -20], [140, 132, 30], [182, 138, 60], [160, 166, 20], [148, 56, -40]].forEach(function (m) {
      s += "<ellipse cx='" + m[0] + "' cy='" + m[1] + "' rx='2.2' ry='4.5' transform='rotate(" + m[2] + " " + m[0] + " " + m[1] + ")' fill='currentColor' stroke='none'/>";
    });
    s += ln(56, 60, 156, 72, " stroke-width='1'") + tx(46, 64, "P", "end", 15, true);
    s += ln(56, 148, 146, 150, " stroke-width='1'") + tx(46, 152, "Q", "end", 15, true);
    s += ln(212, 32, 290, 22, " stroke-width='1'") + tx(298, 27, "R", "start", 15, true);
    s += ln(206, 118, 290, 104, " stroke-width='1'") + tx(298, 109, "S", "start", 15, true);
    return s + "</svg>";
  })();

  // Q2: six particle models A–F; grey, black and white circles are three different kinds of atom
  const Q2_MODELS = (function () {
    const R = 6.5;
    // fixed fills (not currentColor): grey, black and white must stay grey, black and white in the dark theme too
    const GREY = " fill='#9a9a9a'";
    const BLACK = " fill='#1a1a1a'";
    const WHITE = " fill='#ffffff'";
    const at = function (x, y, k) { return circ(x, y, R, k + " stroke-width='1.2'"); };
    const mol = function (x, y, list, ang) {   // atoms in a row, touching, turned by ang degrees
      const a = (ang || 0) * Math.PI / 180;
      return list.map(function (k, i) { return at(x + i * 12 * Math.cos(a), y + i * 12 * Math.sin(a), k); }).join("");
    };
    let s = SVG0(340, 290);
    s += at(96, 14, GREY) + tx(106, 19, "grey", "start", 12) + at(156, 14, BLACK) + tx(166, 19, "black", "start", 12) + at(222, 14, WHITE) + tx(232, 19, "white", "start", 12);
    const box = function (x, y, label, inner) {
      return "<rect x='" + x + "' y='" + y + "' width='100' height='100' stroke-width='1.3'/>" + inner + tx(x + 50, y + 118, label, "middle", 14, true);
    };
    const ox = [14, 120, 226], oy = [32, 160];
    // A: four molecules of two grey atoms
    s += box(ox[0], oy[0], "A", mol(ox[0] + 18, oy[0] + 20, [GREY, GREY], 30) + mol(ox[0] + 72, oy[0] + 24, [GREY, GREY], 70) +
      mol(ox[0] + 20, oy[0] + 72, [GREY, GREY], -30) + mol(ox[0] + 70, oy[0] + 68, [GREY, GREY], 45));
    // B: a regular block of black and white atoms, alternating
    let b = "";
    for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) b += at(ox[1] + 13 + c * 12.4, oy[0] + 40 + r * 13, (r + c) % 2 ? BLACK : WHITE);
    s += box(ox[1], oy[0], "B", b);
    // C: three molecules of two grey atoms and two molecules of two black atoms
    s += box(ox[2], oy[0], "C", mol(ox[2] + 16, oy[0] + 16, [GREY, GREY], 40) + mol(ox[2] + 74, oy[0] + 20, [GREY, GREY], 50) +
      mol(ox[2] + 14, oy[0] + 52, [BLACK, BLACK], 0) + mol(ox[2] + 40, oy[0] + 80, [GREY, GREY], -20) + mol(ox[2] + 78, oy[0] + 66, [BLACK, BLACK], 70));
    // D: closely packed white atoms in rows
    let d = "";
    for (let r = 0; r < 6; r++) for (let c = 0; c < 7; c++) { const x = ox[0] + 12 + c * 12.6 + (r % 2 ? 6 : 0); if (x < ox[0] + 94) d += at(x, oy[1] + 32 + r * 12.2, WHITE); }
    s += box(ox[0], oy[1], "D", d);
    // E: four molecules, each one grey atom joined to one black atom
    s += box(ox[1], oy[1], "E", mol(ox[1] + 16, oy[1] + 20, [GREY, BLACK], 40) + mol(ox[1] + 64, oy[1] + 18, [GREY, BLACK], 10) +
      mol(ox[1] + 20, oy[1] + 66, [GREY, BLACK], -60) + mol(ox[1] + 58, oy[1] + 72, [GREY, BLACK], -30));
    // F: two kinds of molecule — white+black (two of them) and grey+black+grey (two of them)
    s += box(ox[2], oy[1], "F", mol(ox[2] + 14, oy[1] + 22, [GREY, BLACK, GREY], -30) + mol(ox[2] + 78, oy[1] + 16, [WHITE, BLACK], 90) +
      mol(ox[2] + 22, oy[1] + 66, [BLACK, WHITE], 60) + mol(ox[2] + 56, oy[1] + 76, [GREY, BLACK, GREY], -20));
    return s + "</svg>";
  })();

  // Q2(e): the symbol for one mercury atom, and the empty box to draw in
  const Q2_MERCURY = (function () {
    let s = SVG0(300, 110);
    s += circ(40, 50, 11, " stroke-width='1.6'") + ln(40, 39, 40, 61, " stroke-width='1.6'") + tx(40, 82, "1 atom", "middle", 11);
    s += "<rect x='110' y='12' width='150' height='90' stroke-width='2'/>";
    return s + "</svg>";
  })();

  // Q3: steps up to a high platform over water; a splash where Oliver lands
  const Q3_POOL = (function () {
    let s = SVG0(340, 190);
    s += "<rect x='10' y='100' width='320' height='80' fill='currentColor' fill-opacity='0.12' stroke='none'/>" + ln(10, 100, 330, 100, " stroke-width='1'");
    for (let i = 0; i < 9; i++) s += ln(30 + i * 34, 122 + (i % 3) * 16, 48 + i * 34, 122 + (i % 3) * 16, " stroke-width='0.8' stroke-opacity='0.6'");
    // stairs: eight steps rising to the platform
    let st = "M30,160";
    for (let k = 0; k < 8; k++) st += " h12 v-14";
    s += "<path d='" + st + " h10' stroke-width='1.6'/>" + ln(36, 150, 132, 40, " stroke-width='1.2'") + ln(36, 150, 36, 162, " stroke-width='1.2'");
    // platform and its curved support
    s += "<rect x='126' y='40' width='98' height='7' fill='currentColor' fill-opacity='0.25'/>";
    s += "<path d='M140,47 C120,90 110,140 112,176' stroke-width='2'/>" + ln(100, 176, 190, 176, " stroke-width='2'");
    // splash
    s += "<path d='M232,104 L238,84 L244,100 L250,78 L256,99 L263,86 L266,104' stroke-width='1.4'/>";
    [[236, 74], [252, 66], [264, 76], [244, 70]].forEach(function (p) { s += circ(p[0], p[1], 1.6, " fill='currentColor' stroke='none'"); });
    s += ln(22, 92, 60, 128, " stroke-width='1'") + tx(14, 88, "steps", "start", 13);
    s += ln(222, 42, 262, 26, " stroke-width='1'") + tx(266, 30, "platform", "start", 13);
    s += ln(268, 98, 300, 58, " stroke-width='1'") + tx(334, 52, "splash in the water", "end", 12);
    return s + "</svg>";
  })();

  // Q4: a cross-section of a plate boundary — the ocean plate slides under the land plate; volcano and mountains above
  const Q4_PLATES = (function () {
    let s = SVG0(340, 220);
    // land surface with mountains and a volcano (left), ocean surface (right)
    s += "<path d='M10,70 L40,66 L62,34 L72,40 L84,30 L98,52 L112,24 L126,52 L140,58 L170,64 L190,72 L330,72' stroke-width='1.4'/>";
    s += "<path d='M56,40 C50,30 58,22 64,26 C66,14 80,16 78,26 C88,24 88,36 80,38' stroke-width='1' stroke-opacity='0.7'/>";
    s += "<path d='M196,72 Q260,66 330,72' stroke-width='0.8' stroke-opacity='0.6'/>";
    // land plate (left) and ocean plate (right) bending down under it
    s += "<path d='M10,70 L10,104 L150,108 C170,108 186,112 200,120' stroke-width='1.6'/>";
    s += "<path d='M330,72 L190,74 C172,78 156,100 140,140 L120,206' stroke-width='1.8'/>";
    s += "<path d='M330,96 L206,98 C186,104 174,128 162,160 L148,206' stroke-width='1.8'/>";
    s += "<path d='M330,72 L190,74 C172,78 156,100 140,140 L120,206 L148,206 L162,160 C174,128 186,104 206,98 L330,96 Z' fill='currentColor' fill-opacity='0.16' stroke='none'/>";
    // magma below the plates, rising under the volcano
    s += "<path d='M10,104 L150,108 L136,150 L118,206 L10,206 Z' fill='currentColor' fill-opacity='0.07' stroke='none'/>";
    s += "<path d='M330,96 L330,206 L148,206 L162,160 C174,128 186,104 206,98 Z' fill='currentColor' fill-opacity='0.07' stroke='none'/>";
    s += "<path d='M70,104 C62,92 70,82 66,72 M82,104 C86,94 76,84 74,72' stroke-width='1' stroke-dasharray='3 2'/>";
    // plate movement arrows
    s += arrow(30, 88, 74, 89, 7) + arrow(290, 86, 236, 86, 7);
    // labels
    s += ln(262, 84, 280, 44, " stroke-width='1'") + tx(240, 38, "tectonic plate", "start", 12);
    s += ln(240, 160, 280, 140, " stroke-width='1'") + tx(272, 134, "magma", "start", 12);
    return s + "</svg>";
  })();

  // Q5: cell A (a cell body with branches, one very long fibre with a sheath, branched ends) and a root hair cell
  const Q5_CELLS = (function () {
    let s = SVG0(340, 230);
    // cell A, upright on the left
    s += "<ellipse cx='60' cy='38' rx='16' ry='13' fill='currentColor' fill-opacity='0.15'/>" + "<ellipse cx='60' cy='38' rx='5' ry='4' fill='currentColor'/>";
    [[-150, 26], [-110, 24], [-60, 24], [-20, 24], [20, 22], [200, 22]].forEach(function (d) {
      const a = d[0] * Math.PI / 180, x1 = 60 + 15 * Math.cos(a), y1 = 38 + 12 * Math.sin(a), x2 = 60 + (15 + d[1]) * Math.cos(a), y2 = 38 + (12 + d[1]) * Math.sin(a);
      s += ln(r1(x1), r1(y1), r1(x2), r1(y2), " stroke-width='1.2'") + ln(r1(x2), r1(y2), r1(x2 + 7 * Math.cos(a - 0.6)), r1(y2 + 7 * Math.sin(a - 0.6)), " stroke-width='1'") +
        ln(r1(x2), r1(y2), r1(x2 + 7 * Math.cos(a + 0.6)), r1(y2 + 7 * Math.sin(a + 0.6)), " stroke-width='1'");
    });
    s += ln(60, 51, 60, 180, " stroke-width='1.2'");
    for (let y = 62; y < 172; y += 22) s += "<rect x='55' y='" + y + "' width='10' height='19' rx='4' stroke-width='1.1'/>";
    [-50, -20, 10, 40].forEach(function (d) { const a = (90 + d) * Math.PI / 180; s += ln(60, 180, r1(60 + 20 * Math.cos(a)), r1(180 + 20 * Math.sin(a)), " stroke-width='1.1'"); });
    s += tx(60, 222, "cell <tspan font-weight='bold'>A</tspan>", "middle", 13);
    // root hair cell: a box-shaped cell with a long thin extension to the left
    s += "<path d='M300,40 Q310,40 310,50 L310,150 Q310,160 300,160 L262,160 Q252,160 252,150 L252,98 L158,98 Q146,92 158,86 L252,82 L252,50 Q252,40 262,40 Z' fill='currentColor' fill-opacity='0.12'/>";
    s += "<path d='M296,52 L298,148 L266,148 L264,104 L272,94 L272,52 Z' stroke-width='1' stroke-dasharray='2 2'/>";
    s += "<ellipse cx='278' cy='140' rx='4' ry='6' fill='currentColor'/>";
    s += tx(256, 190, "root hair cell", "middle", 13) + tx(330, 222, "NOT TO SCALE", "end", 11);
    return s + "</svg>";
  })();

  const CELL_WORDS = [T("cell wall (thành tế bào)", "cell wall"), T("chloroplast (lục lạp)", "chloroplast"), T("cytoplasm (tế bào chất)", "cytoplasm"),
    T("mitochondrion (ti thể)", "mitochondrion"), T("nucleus (nhân)", "nucleus"), T("cell membrane (màng tế bào)", "cell membrane"), T("sap vacuole (không bào)", "sap vacuole")];
  const PLANT_ONLY = ["chloroplast", "chloroplasts", "lục lạp", "cell wall", "cell walls", "thành tế bào", "vacuole", "vacuoles", "sap vacuole", "large vacuole",
    "không bào", "không bào lớn", "không bào chứa dịch tế bào"];
  const PLANT_GROUPS = [["chloroplast", "chloroplasts", "lục lạp"], ["cell wall", "cell walls", "thành tế bào"],
    ["vacuole", "vacuoles", "sap vacuole", "large vacuole", "không bào", "không bào lớn", "không bào chứa dịch tế bào"]];
  const LAYERS = [T("atmosphere (khí quyển)", "atmosphere"), T("magma", "magma"), T("core (lõi)", "core"), T("mantle (lớp phủ)", "mantle"), T("crust (vỏ)", "crust"), T("water (nước)", "water")];
  const GAS_TESTS = [T("thắp lại que đóm còn tàn đỏ (relights a glowing splint)", "relights a glowing splint"),
    T("làm nước vôi trong vẩn đục (turns limewater milky)", "turns limewater milky"),
    T("cháy với tiếng nổ «pốp» nhỏ khi đưa que đóm đang cháy lại gần (squeaky pop)", "burns with a squeaky pop when lit with a burning splint")];
  const AF = ["A", "B", "C", "D", "E", "F"];

  ex.parts.push({ id: "p1a", order: 1, title: T("Paper 1 — câu 1–6", "Paper 1 — questions 1–6"), questions: [
    // ---------------- Q1 ----------------
    { id: "1Q1", topic: T("Tế bào động vật và tế bào thực vật", "Animal cells and plant cells"),
      stim: [TXT("Danh sách từ in trên đề (dùng cho câu a): cell wall, chloroplast, cytoplasm, mitochondrion, nucleus, cell membrane, sap vacuole.",
        "The word list printed on the paper (for part a): cell wall, chloroplast, cytoplasm, mitochondrion, nucleus, cell membrane, sap vacuole."),
        SVG(Q1_CELL, "Hình trên đề: một tế bào động vật với bốn đường chỉ (ở đây ghi P, Q, R, S).", "The paper's diagram: an animal cell with four label lines (marked P, Q, R, S here).")], items: [
      { id: "a", marks: 2, ask: T("(a) Chọn trong danh sách tên đúng cho mỗi đường chỉ P, Q, R, S.", "(a) Choose from the list the correct label for each line P, Q, R and S."),
        fields: [mc("P", CELL_WORDS, 4), mc("Q", CELL_WORDS, 2), mc("R", CELL_WORDS, 5), mc("S", CELL_WORDS, 3)],
        think: [T("Đây là tế bào ĐỘNG VẬT. Trong danh sách có ba từ là những phần tế bào động vật không có — gạch chúng đi trước.", "This is an ANIMAL cell. Three words in the list are parts an animal cell does not have — cross them out first."),
          T("Nhìn đầu mỗi đường chỉ: chạm vào khối đậm lớn, vào lớp viền ngoài cùng, vào một chấm nhỏ, hay vào phần chất trong tế bào?", "Look where each line ends: on the big dark body, on the outer edge, on one small dot, or in the jelly filling the cell?")],
        links: [L(1, "1.2", 1), L(1, "1.1", 2), L(1, "1.1", 3), L(1, "1.1", 5)],
        answer: A("P: nucleus (nhân). Q: cytoplasm (tế bào chất). R: cell membrane (màng tế bào). S: mitochondrion (ti thể). Đúng cả bốn = 2 điểm; đúng 2–3 = 1 điểm.",
          "P: nucleus. Q: cytoplasm. R: cell membrane. S: mitochondrion. All four correct = 2 marks; two or three correct = 1 mark.",
          "Bài 1.2, ý 2: tế bào động vật có màng tế bào, tế bào chất và nhân như tế bào thực vật. Bài 1.1, ý 3–4 và 6: màng tế bào là lớp bao ngoài cùng, tế bào chất lấp đầy tế bào, nhân là khối điều khiển, ti thể là những thể nhỏ giải phóng năng lượng. Trên hình: P chạm khối đậm (nhân), Q ở trong phần chất (tế bào chất), R chạm viền ngoài (màng), S chạm một chấm nhỏ (ti thể).",
          "Lesson 1.2, idea 2: an animal cell has a cell membrane, cytoplasm and a nucleus, like a plant cell. Lesson 1.1, ideas 3–4 and 6: the membrane is the outer layer, cytoplasm fills the cell, the nucleus is the control centre, mitochondria are small bodies that release energy. In the diagram: P ends on the dark body (nucleus), Q in the jelly (cytoplasm), R on the outer edge (membrane), S on a small dot (mitochondrion).") },
      { id: "b", marks: 2, stimShows: true, distinct: true, groups: PLANT_GROUPS,
        ask: T("(b) Kể tên hai cấu trúc tế bào CHỈ có ở tế bào thực vật.", "(b) Name two cell structures that are found ONLY in plant cells."),
        fields: [txt("1", "chloroplast", PLANT_ONLY), txt("2", "cell wall", PLANT_ONLY)],
        think: [T("So sánh hình tế bào thực vật (bài 1.1) với tế bào động vật (bài 1.2): phần nào có ở cái này mà không có ở cái kia?", "Compare the plant cell (lesson 1.1) with the animal cell (lesson 1.2): which parts are in one but missing from the other?"),
          T("Một phần giữ cho tế bào cây có hình dạng cứng; một phần là nơi cây làm ra thức ăn; một phần là khoảng trống lớn chứa dịch. Viết hai trong ba.", "One part keeps a plant cell's shape firm; one is where the plant makes food; one is a big space full of sap. Write two of the three.")],
        links: [L(1, "1.2", 2), L(1, "1.1", 1), L(1, "1.1", 4), L(1, "1.1", 5)],
        answer: A("Hai trong ba: chloroplast (lục lạp), cell wall (thành tế bào), sap vacuole (không bào). Mỗi ý đúng 1 điểm.",
          "Any two of: chloroplast, cell wall, (sap) vacuole. One mark each.",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, không có lục lạp và không có không bào lớn như tế bào thực vật. Bài 1.1, ý 2, 5, 6 cho biết chức năng của ba phần này ở tế bào thực vật.",
          "Lesson 1.2, idea 3: an animal cell has no cell wall, no chloroplasts and no large vacuole, unlike a plant cell. Lesson 1.1, ideas 2, 5 and 6 give the job of these three parts in a plant cell.") },
      { id: "c", marks: 1, ask: T("(c) Ti thể (mitochondria) có chức năng gì trong tế bào?", "(c) What is the function of mitochondria in cells?"),
        think: [T("Mọi tế bào cần năng lượng để sống. Năng lượng ấy được lấy ra từ đâu, và ở phần nào của tế bào?", "Every cell needs energy to stay alive. Where does that energy come from, and in which part of the cell is it released?")],
        links: [L(1, "1.1", 5), X(1, "1.1")],
        answer: A("Ti thể giải phóng năng lượng từ thức ăn (nơi xảy ra hô hấp).", "Mitochondria release energy (from food) — this is where respiration happens.",
          "Bài 1.1, ý 6: ti thể là nơi năng lượng được giải phóng từ thức ăn. Mở rộng 1.1: hô hấp diễn ra ở mọi tế bào sống, dùng oxygen để giải phóng năng lượng từ thức ăn. Đáp án chính thức chấp nhận cả từ «respiration».",
          "Lesson 1.1, idea 6: mitochondria are where energy is released from food. Going further 1.1: respiration happens in every living cell and uses oxygen to release energy from food. The official scheme also accepts 'respiration'."),
        scheme: [P("giải phóng năng lượng (từ thức ăn) — chấp nhận: hô hấp", "release energy (from food) — accept respiration", ["energy", "release", "respiration", "năng lượng", "giải phóng", "hô hấp"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "1Q2", topic: T("Mô hình hạt: nguyên tố, hợp chất, hỗn hợp", "Particle models: elements, compounds and mixtures"),
      stim: [TXT("Hình trên đề: sáu mô hình hạt A–F. Các vòng tròn xám, đen và trắng là ba loại nguyên tử khác nhau; các vòng tròn chạm nhau là các nguyên tử liên kết với nhau.",
        "The paper shows six particle models A–F. The grey, black and white circles are different types of atom; circles that touch are atoms joined together."),
        SVG(Q2_MODELS,"Sáu mô hình hạt A–F (vẽ lại theo đề).", "The six particle models A–F (redrawn from the paper).")], items: [
      { id: "a", marks: 1, ask: T("(a) Mô hình nào là một nguyên tố ở thể rắn?", "(a) Which particle model represents a solid element?"),
        fields: [mc("", AF, 3)],
        think: [T("Nguyên tố: chỉ có MỘT loại nguyên tử (một màu).", "An element: only ONE kind of atom (one colour)."),
          T("Thể rắn: các hạt xếp sát nhau thành hàng đều đặn.", "A solid: the particles are packed tightly in a regular pattern.")],
        links: [L(2, "2.5", 3), L(2, "2.5", 4), L(2, "2.1", 6)],
        answer: A("D", "D",
          "Bài 2.5, ý 4–5: nguyên tố gồm một loại nguyên tử; ở nhiều nguyên tố (như vàng) các nguyên tử xếp sát nhau. Bài 2.1, ý 7: trong chất rắn các hạt xếp theo trật tự, sát nhau. D chỉ có nguyên tử trắng, xếp khít thành hàng → nguyên tố rắn. A cũng là nguyên tố nhưng các hạt ở xa nhau (thể khí).",
          "Lesson 2.5, ideas 4–5: an element has one kind of atom; in many elements (like gold) the atoms are packed closely. Lesson 2.1, idea 7: in a solid the particles are in a fixed pattern, tightly packed. D has only white atoms, packed in rows → a solid element. A is also an element, but its particles are far apart (a gas).") },
      { id: "b", marks: 2, ask: T("(b) Hai mô hình nào là hợp chất tinh khiết? Giải thích.", "(b) Which two particle models represent pure compounds? Explain your answer."),
        think: [T("Hợp chất: trong MỖI hạt có các loại nguyên tử khác nhau liên kết với nhau. Tìm những ô mà mọi hạt đều có hai màu dính nhau.", "A compound: EACH particle has different kinds of atom joined together. Find the boxes where every particle has two colours stuck together."),
          T("Tinh khiết: trong ô chỉ có MỘT loại hạt, giống hệt nhau. Ô nào có hai loại hạt khác nhau thì là hỗn hợp.", "Pure: the box holds only ONE kind of particle, all the same. A box with two different kinds of particle is a mixture."),
          T("Đừng quên mô hình xếp thành khối: nếu các nguyên tử đen và trắng xen kẽ, liên kết với nhau, đó vẫn là một hợp chất (ở thể rắn).", "Do not forget the block model: if black and white atoms alternate and are joined, it is still one compound (as a solid).")],
        links: [L(2, "2.6", 0), L(2, "2.6", 6), L(2, "2.7", 5), X(2, "2.6")],
        answer: A("B và E. Giải thích: mỗi chất chỉ có hai nguyên tố liên kết hoá học với nhau (hai loại nguyên tử khác nhau gắn với nhau), và chỉ có một loại hạt.",
          "B and E. Explanation: each has (only) two elements chemically joined together — two different types of atom bonded together — and only one kind of particle.",
          "Bài 2.6, ý 1 và 7: hợp chất là chất trong đó các loại nguyên tử khác nhau liên kết chặt với nhau; nhìn sơ đồ hạt là biết. Bài 2.7, ý 6: chất tinh khiết chỉ gồm một chất. Mở rộng 2.6: trong sodium chloride các nguyên tử xếp xen kẽ thành một mạng tinh thể lớn — giống ô B. Ô E là bốn hạt giống nhau, mỗi hạt gồm nguyên tử xám gắn nguyên tử đen. Đáp án: B và E cùng đúng mới được 1 điểm; lời giải thích đúng được 1 điểm.",
          "Lesson 2.6, ideas 1 and 7: a compound has different types of atom tightly joined; a particle diagram shows it. Lesson 2.7, idea 6: a pure substance contains only one substance. Going further 2.6: in sodium chloride the atoms alternate in one large lattice — like box B. Box E has four identical particles, each a grey atom joined to a black atom. Scheme: both B and E for 1 mark; a correct explanation for 1 mark."),
        scheme: [P("B và E (cả hai, thứ tự nào cũng được)", "B and E (both, in any order)", ["B and E", "E and B", "B và E", "E và B", "B, E", "B E"]),
          P("giải thích: chỉ có hai nguyên tố liên kết hoá học / hai loại nguyên tử khác nhau gắn với nhau", "explanation: (only) two elements chemically joined / two different types of atom bonded together",
            ["joined", "bonded", "chemically", "two elements", "different atoms", "different types", "liên kết", "gắn", "hai nguyên tố", "khác loại", "khác nhau"])] },
      { id: "c", marks: 1, ask: T("(c) Mô hình nào là hỗn hợp các nguyên tố?", "(c) Which particle model represents a mixture of elements?"),
        fields: [mc("", AF, 2)],
        think: [T("Hỗn hợp: có hơn một loại hạt trong ô. Hỗn hợp các NGUYÊN TỐ: mỗi loại hạt chỉ có một màu.", "A mixture: more than one kind of particle in the box. A mixture of ELEMENTS: each kind of particle has only one colour.")],
        links: [L(2, "2.7", 5), L(2, "2.5", 3), L(2, "2.7", 3)],
        answer: A("C", "C",
          "Bài 2.7, ý 6: hỗn hợp không tinh khiết vì có nhiều loại hạt trộn lẫn (hỗn hợp có thể gồm các nguyên tố, các hợp chất hoặc cả hai). Ô C có hạt xám–xám và hạt đen–đen: hai nguyên tố khác nhau, không liên kết với nhau — giống hỗn hợp bột sắt và lưu huỳnh (ý 4).",
          "Lesson 2.7, idea 6: a mixture is not pure because different kinds of particle are mixed (a mixture may be of elements, compounds or both). Box C has grey–grey particles and black–black particles: two different elements, not joined to each other — like iron filings mixed with sulfur (idea 4).") },
      { id: "d", marks: 1, ask: T("(d) Mô hình nào là hỗn hợp các hợp chất?", "(d) Which particle model represents a mixture of compounds?"),
        fields: [mc("", AF, 5)],
        think: [T("Tìm ô có hơn một loại hạt, trong đó loại hạt nào cũng có nhiều màu dính nhau.", "Find the box with more than one kind of particle, where every kind has different colours joined together.")],
        links: [L(2, "2.7", 5), L(2, "2.6", 6), L(2, "2.7", 8)],
        answer: A("F", "F",
          "Bài 2.6, ý 7: hạt có các nguyên tử khác loại liên kết là hợp chất. Bài 2.7, ý 6: có nhiều loại hạt trộn lẫn là hỗn hợp. Ô F có hai loại hạt: trắng–đen và xám–đen–xám — cả hai đều là hợp chất, trộn lẫn nhau.",
          "Lesson 2.6, idea 7: a particle with different atoms joined is a compound. Lesson 2.7, idea 6: different kinds of particle mixed make a mixture. Box F has two kinds of particle: white–black and grey–black–grey — both compounds, mixed together.") },
      { id: "e", marks: 1, stim: [SVG(Q2_MERCURY, "Kí hiệu một nguyên tử thuỷ ngân (vòng tròn có một vạch đứng) và ô trống để vẽ.", "The symbol for one mercury atom (a circle with a vertical line) and the empty box to draw in.")],
        ask: T("(e) Thuỷ ngân (mercury) là chất lỏng ở nhiệt độ phòng. Vẽ mô hình hạt của thuỷ ngân ở nhiệt độ phòng vào ô.", "(e) Mercury is a liquid at room temperature. Draw in the box the particle model of mercury at room temperature."),
        think: [T("Thể lỏng: các hạt có chạm nhau không? Có xếp thành hàng đều như chất rắn không?", "A liquid: do the particles touch? Are they in neat rows like a solid?"),
          T("Thuỷ ngân là nguyên tố: mọi hạt đều giống nhau, cùng kích cỡ. Vẽ ít nhất bốn hạt.", "Mercury is an element: every particle is the same, the same size. Draw at least four.")],
        links: [L(2, "2.1", 7), L(2, "2.1", 5), L(2, "2.5", 3)],
        answer: A("Ít nhất bốn vòng tròn cùng kích cỡ (mỗi vòng có vạch đứng), chạm nhau nhưng xếp lộn xộn, không thành hàng.",
          "At least four circles of the same size (each with the line), touching each other but arranged randomly, not in a pattern.",
          "Bài 2.1, ý 8: trong chất lỏng các hạt chạm nhau nhưng có thể trượt qua nhau — nên không xếp thành hàng đều như chất rắn, và cũng không ở xa nhau như chất khí. Bài 2.5, ý 4: nguyên tố chỉ có một loại nguyên tử, nên mọi vòng tròn giống nhau.",
          "Lesson 2.1, idea 8: in a liquid the particles touch but can move past each other — so they are not in neat rows like a solid, and not far apart like a gas. Lesson 2.5, idea 4: an element has one kind of atom, so all the circles are the same."),
        scheme: [P("ít nhất 4 hạt cùng cỡ, chạm nhau, không xếp thành hàng", "at least four similar-sized particles, touching, not in a pattern",
          ["touch", "random", "no pattern", "not in rows", "chạm", "lộn xộn", "không thành hàng", "sát nhau"])] },
      { id: "f", marks: 2, ask: T("(f) Thép (steel) là một hợp kim (alloy). Giải thích nghĩa của từ «alloy».", "(f) Steel is an alloy. Explain the meaning of the word alloy."),
        think: [T("Trong hợp kim, các chất có liên kết hoá học thành hợp chất mới không, hay chỉ trộn lẫn?", "In an alloy, are the substances chemically joined into a new compound, or just mixed?"),
          T("Hợp kim chứa loại chất nào? Thép làm từ sắt và carbon — sắt thuộc nhóm nào?", "What kind of substance does an alloy contain? Steel is made from iron and carbon — what kind of element is iron?")],
        links: [L(5, "5.3", 0), L(5, "5.3", 2), L(2, "2.7", 3)],
        answer: A("Hợp kim là một hỗn hợp (1 điểm) có chứa kim loại (1 điểm) — chấp nhận: hỗn hợp của một kim loại với một phi kim, như thép là sắt trộn với carbon.",
          "An alloy is a mixture (1 mark) that contains metals (1 mark) — accept: contains a metal and a non-metal, as steel is iron mixed with carbon.",
          "Bài 5.3, ý 1: hỗn hợp kim loại gọi là hợp kim; ý 3: thép đặc biệt vì có một phi kim — sắt trộn với carbon. Bài 2.7, ý 4: trong hỗn hợp các chất chỉ trộn lẫn, không liên kết. Vậy hai điểm là «hỗn hợp» và «chứa kim loại».",
          "Lesson 5.3, idea 1: metal mixtures are called alloys; idea 3: steel is unusual because it contains a non-metal — iron mixed with carbon. Lesson 2.7, idea 4: in a mixture the substances are only mixed, not joined. So the two marks are 'a mixture' and 'that contains metals'."),
        scheme: [P("một hỗn hợp", "a mixture", ["mixture", "mixed", "hỗn hợp", "trộn"]),
          P("có chứa kim loại (chấp nhận: một kim loại và một phi kim)", "that contains metals (accept: a metal and a non-metal)", ["metal", "kim loại", "iron", "sắt"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "1Q3", topic: T("Oliver leo cầu thang rồi nhảy xuống nước: năng lượng biến đổi", "Oliver climbs, then jumps into the water: changes in energy"),
      stim: [TXT("Trong một hoạt động có những sự biến đổi năng lượng. Oliver leo lên các bậc thang, đi dọc bục nhảy rồi nhảy xuống nước.",
        "During an activity there are changes in energy. Oliver climbs up the steps, walks along the platform and jumps into the water."),
        SVG(Q3_POOL, "Hình trên đề: bậc thang, bục nhảy và chỗ nước bắn tung lên (vẽ lại).", "The paper's picture: steps, platform and the splash in the water (redrawn).")], items: [
      { id: "a", marks: 2, stimShows: true, distinct: true,
        groups: [["thermal", "thermal energy", "nhiệt", "nhiệt năng", "năng lượng nhiệt"], ["sound", "sound energy", "âm thanh", "năng lượng âm", "năng lượng âm thanh"]],
        stim: [TXT("Danh sách trên đề: chemical (hoá năng) · electrical (điện năng) · sound (năng lượng âm) · thermal (nhiệt năng).", "The list on the paper: chemical · electrical · sound · thermal.")],
        ask: T("(a) Hoàn thành câu: «Khi Oliver làm nước bắn tung lên, một phần năng lượng của cậu chuyển thành năng lượng … và một phần thành năng lượng ….» Chọn trong danh sách.",
          "(a) Complete the sentence: 'When Oliver makes a splash in the water, some of his energy is converted into … energy and some into … energy.' Choose from the list."),
        fields: [txt("1", "thermal", ["thermal energy", "nhiệt", "nhiệt năng", "năng lượng nhiệt", "sound", "sound energy", "âm thanh", "năng lượng âm", "năng lượng âm thanh"]),
          txt("2", "sound", ["sound energy", "âm thanh", "năng lượng âm", "năng lượng âm thanh", "thermal", "thermal energy", "nhiệt", "nhiệt năng", "năng lượng nhiệt"])],
        think: [T("Lúc Oliver chạm nước, em ở trên bờ NGHE thấy gì? Năng lượng nào đã truyền tới tai em?", "When Oliver hits the water, what do you HEAR from the side? Which energy reached your ears?"),
          T("Nước bị khuấy mạnh, các hạt nước chuyển động nhanh hơn một chút — nước và không khí ấm lên rất ít. Đó là dạng năng lượng nào?", "The water is churned up, so its particles move a little faster — the water and air warm up very slightly. Which form of energy is that?"),
          T("Hai từ còn lại trong danh sách là năng lượng lưu trong thức ăn/nhiên liệu và năng lượng của dòng điện — cú rơi xuống nước không tạo ra chúng.", "The other two words are the energy stored in food or fuel and the energy carried by a current — a splash does not make those.")],
        links: [L(3, "3.7", 1), L(3, "3.7", 5), L(3, "3.6", 0)],
        answer: A("…chuyển thành năng lượng thermal (nhiệt năng) và một phần thành năng lượng sound (âm thanh). (Thứ tự nào cũng được; mỗi từ đúng 1 điểm.)",
          "…converted into thermal energy and some into sound energy. (Either order; one mark each.)",
          "Bài 3.7, ý 2: xe máy biến hoá năng thành động năng có ích, phần còn lại thành nhiệt năng và năng lượng âm; ý 6: mỗi lần năng lượng biến đổi luôn có nhiệt năng bị hao phí. Khi Oliver đập xuống nước, động năng của cậu chuyển thành tiếng «ùm» (âm thanh) và làm nước, không khí nóng lên một chút (nhiệt năng).",
          "Lesson 3.7, idea 2: a motorcycle changes chemical energy into useful kinetic energy and the rest into thermal and sound energy; idea 6: every energy change wastes some thermal energy. When Oliver hits the water, his kinetic energy becomes the splash noise (sound) and slightly warms the water and air (thermal).") },
      { id: "b", marks: 1, ask: T("(b) Trong một hoạt động, năng lượng bị «tiêu tán» (dissipates). Điều đó nghĩa là gì?", "(b) Energy dissipates during an activity. What does this mean?"),
        think: [T("Năng lượng không mất đi (Mở rộng 3.7). Vậy nó đi đâu sau mỗi lần biến đổi?", "Energy is never destroyed (Going further 3.7). So where does it go after each change?"),
          T("Phần năng lượng ấy có còn dùng được vào việc ta muốn không? Nó tập trung một chỗ hay lan khắp xung quanh?", "Can that energy still be used for the job we want? Is it in one place or spread all around?")],
        links: [L(3, "3.7", 3), L(3, "3.7", 0), X(3, "3.7")],
        answer: A("Năng lượng được truyền sang những dạng kém hữu ích hơn — nó lan toả ra môi trường xung quanh nên không dùng được nữa (năng lượng bị lãng phí).",
          "Energy is transferred to less useful forms — it spreads out into the surroundings so less of it is in a useful form (energy is wasted).",
          "Bài 3.7, ý 4: năng lượng hao phí bị tiêu tán và không thu hồi được (chi tiết: năng lượng tiêu tán là năng lượng lan ra nơi không dùng tới). Mở rộng 3.7: năng lượng không mất đi, chỉ đổi dạng. Đáp án chính thức chấp nhận «năng lượng lan ra» và «năng lượng bị lãng phí», nhưng KHÔNG chấm «năng lượng bị mất».",
          "Lesson 3.7, idea 4: wasted energy is dissipated and cannot be recovered (detail: dissipated energy spreads out where there is no use for it). Going further 3.7: energy is never destroyed, only changed. The official scheme accepts 'spread out' and 'energy is wasted', but does NOT credit 'energy is lost'."),
        scheme: [P("năng lượng được truyền sang dạng kém hữu ích / lan ra xung quanh / bị lãng phí (không chấm «bị mất»)", "energy is transferred to less useful forms / spreads out / is wasted (not 'lost')",
          ["less useful", "spread", "wasted", "surroundings", "kém hữu ích", "lan", "tỏa", "toả", "lãng phí", "hao phí", "xung quanh"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "1Q4", topic: T("Mô hình một ranh giới mảng kiến tạo", "A model of a tectonic plate boundary"),
      stim: [SVG(Q4_PLATES, "Hình trên đề (vẽ lại thành mặt cắt): hai mảng kiến tạo tiến lại gần nhau, mảng đại dương chui xuống dưới mảng lục địa; phía trên có núi và núi lửa. Mũi tên chỉ chiều chuyển động của mảng.",
        "The paper's diagram (redrawn as a cross-section): two tectonic plates moving together, the ocean plate sliding under the land plate; mountains and a volcano above. The arrows show how the plates move.")], items: [
      { id: "a", marks: 3, ask: T("(a) Nêu ba hiện tượng xảy ra gần loại ranh giới mảng này.", "(a) Describe three events that happen near this type of plate boundary."),
        think: [T("Nhìn lên mặt đất trong hình: em thấy những dạng địa hình nào? Chúng hình thành ra sao khi hai mảng ép vào nhau?", "Look at the surface in the diagram: which landforms do you see? How do they form when two plates push together?"),
          T("Magma dâng lên dưới một ngọn núi — chuyện gì xảy ra khi nó lên tới mặt đất?", "Magma rises under one mountain — what happens when it reaches the surface?"),
          T("Hai mảng cọ xát, bị kẹt rồi bất ngờ trượt mạnh: mặt đất sẽ thế nào?", "The plates rub, stick, then suddenly slip: what does the ground do?")],
        links: [L(6, "6.4", 0), L(6, "6.4", 6), L(6, "6.4", 7), L(6, "6.4", 5), L(6, "6.4", 1)],
        answer: A("1. Tạo núi (núi uốn nếp). 2. Núi lửa phun trào. 3. Động đất. (Mỗi ý 1 điểm; chấp nhận «núi lửa».)",
          "1. Mountain building (fold mountains). 2. Volcanic eruption. 3. Earthquake. (One mark each; 'volcano' is accepted.)",
          "Bài 6.4, ý 1: ở ranh giới mảng luôn có biến đổi địa chất vì các mảng chuyển động; ý 7: khi hai mảng tiến lại gần, đá bị uốn nếp và đẩy lên thành núi uốn nếp; ý 8: núi lửa thường hình thành ở ranh giới mảng khi magma dâng lên qua khe nứt; ý 6: các mảng kẹt rồi chuyển động đột ngột gây động đất; ý 2: «Vành đai lửa» Thái Bình Dương có rất nhiều núi lửa và động đất.",
          "Lesson 6.4, idea 1: plate boundaries always have geological change because the plates move; idea 7: when plates move together, rocks fold upwards into fold mountains; idea 8: volcanoes usually form at plate boundaries when magma rises through cracks; idea 6: plates stick and then move suddenly, causing an earthquake; idea 2: the Pacific Ring of Fire has many volcanoes and earthquakes."),
        scheme: [P("tạo núi / núi uốn nếp", "mountain building / fold mountains", ["mountain", "fold", "núi uốn", "tạo núi", "dãy núi"]),
          P("núi lửa phun trào (chấp nhận: núi lửa)", "volcanic eruption (accept volcano)", ["volcan", "erupt", "núi lửa", "phun trào"]),
          P("động đất", "earthquake", ["earthquake", "quake", "động đất"])] },
      { id: "b", marks: 2, stim: [TXT("Danh sách trên đề: atmosphere · magma · core · mantle · crust · water. Câu cần hoàn thành: «Lớp ngoài cùng rắn của Trái Đất gồm (1) … và phần trên của (2) …. Lớp ngoài rắn này có các mảng kiến tạo chuyển động. Các mảng chuyển động là do dòng (3) … chảy trong lớp phủ.»",
        "The list on the paper: atmosphere · magma · core · mantle · crust · water. The sentences: 'The solid outer layer of the Earth consists of the (1) … and the upper part of the (2) …. The solid outer layer of the Earth has tectonic plates that move. The tectonic plates move because of (3) … flow in the mantle.'")],
        ask: T("(b) Chọn từ trong danh sách cho ba chỗ trống (1), (2), (3).", "(b) Choose words from the list for the three gaps (1), (2) and (3)."),
        fields: [mc("(1)", LAYERS, 4), mc("(2)", LAYERS, 3), mc("(3)", LAYERS, 1)],
        think: [T("Kể tên các lớp của Trái Đất từ ngoài vào trong (bài 6.3). Lớp nào ở ngoài cùng? Lớp nào nằm ngay dưới nó?", "Name the Earth's layers from the outside in (lesson 6.3). Which is the outermost? Which lies just under it?"),
          T("Các mảng «trôi» trên một thứ đá nóng chảy nằm bên dưới chúng. Bài 6.3, ý 11 gọi nó là gì?", "The plates move on hot liquid rock beneath them. What does lesson 6.3, idea 11 call it?")],
        links: [L(6, "6.3", 1), L(6, "6.3", 2), L(6, "6.3", 9), L(6, "6.3", 10), X(6, "6.3")],
        answer: A("(1) crust (vỏ Trái Đất), (2) mantle (lớp phủ), (3) magma. Điểm: crust và mantle cùng đúng = 1 điểm; magma = 1 điểm.",
          "(1) crust, (2) mantle, (3) magma. Marks: crust and mantle both correct = 1 mark; magma = 1 mark.",
          "Bài 6.3, ý 2–3: Trái Đất có lớp vỏ đá rắn, dưới vỏ là lớp phủ (mantle); ý 10–11: vỏ Trái Đất gồm các mảng kiến tạo lớn, chúng chuyển động chậm trên lớp đá nóng chảy gọi là magma bên dưới. Mở rộng 6.3: phần lớn lớp phủ là đá rất nóng, mềm, chảy cực chậm — vì vậy lớp ngoài cùng cứng gồm vỏ và phần trên (cứng) của lớp phủ.",
          "Lesson 6.3, ideas 2–3: the Earth has a crust of solid rock, and under the crust is the mantle; ideas 10–11: the crust is made of large tectonic plates that move slowly on the liquid rock called magma beneath them. Going further 6.3: most of the mantle is very hot, soft rock that flows extremely slowly — so the rigid outer layer is the crust plus the (stiff) upper part of the mantle.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "1Q5", topic: T("Hai tế bào chuyên hoá", "Two specialised cells"),
      stim: [SVG(Q5_CELLS, "Hình trên đề: tế bào A (bên trái) và tế bào lông hút (bên phải), không theo tỉ lệ.", "The paper's diagrams: cell A (left) and a root hair cell (right), not to scale.")], items: [
      { id: "a", marks: 1, ask: T("(a) Tế bào A tên là gì?", "(a) What is the name of cell A?"),
        fields: [txt("A", "neurone", ["neuron", "neurones", "neurons", "nerve cell", "nerve cells", "tế bào thần kinh", "nơron", "nơ-ron", "neuron thần kinh"])],
        think: [T("Nhìn hình dạng: một thân tế bào có nhiều nhánh ngắn, rồi một sợi dài rất mảnh và các nhánh ở đầu kia. Hình dạng này hợp để làm gì?", "Look at the shape: a cell body with many short branches, then one very long thin strand and branches at the other end. What is this shape good for?"),
          T("Bài 1.3, ý 5–6: tế bào nào mang tín hiệu điện từ phần này tới phần khác của cơ thể?", "Lesson 1.3, ideas 5–6: which cell carries electrical signals from one part of the body to another?")],
        links: [L(1, "1.3", 4), L(1, "1.3", 5)],
        answer: A("Tế bào A là neurone (tế bào thần kinh).", "Cell A is a neurone (nerve cell).",
          "Bài 1.3, ý 5: neurone mang tín hiệu điện đi khắp cơ thể; ý 6: sợi trục (axon) là một sợi tế bào chất rất dài, còn các sợi nhánh (dendrites) ngắn thu nhận tín hiệu. Tế bào A có đúng các phần đó: nhiều nhánh ngắn quanh thân tế bào và một sợi rất dài. Đáp án chính thức chấp nhận «nerve cell».",
          "Lesson 1.3, idea 5: neurones carry electrical signals around the body; idea 6: the axon is a very long strand of cytoplasm and the short dendrites collect signals. Cell A has exactly these parts: short branches round the cell body and one very long strand. The official scheme also accepts 'nerve cell'.") },
      { id: "b", marks: 2, ask: T("(b) Giải thích cấu tạo của tế bào lông hút thích nghi với chức năng của nó như thế nào.", "(b) Explain how the structure of the root hair cell is adapted to its function."),
        think: [T("Chức năng của tế bào lông hút là gì (bài 1.3, ý 10)?", "What is the function of a root hair cell (lesson 1.3, idea 10)?"),
          T("Phần kéo dài, mảnh của nó làm thay đổi điều gì: phần tế bào chạm vào đất nhiều hơn hay ít hơn?", "What does its long, thin part change: does more or less of the cell touch the soil?"),
          T("Hai điểm: nêu một đặc điểm cấu tạo, rồi nói đặc điểm đó giúp tế bào làm việc của nó ra sao.", "Two marks: name a feature of the structure, then say how it helps the cell do its job.")],
        links: [L(1, "1.3", 9), X(1, "1.3"), L(1, "1.3", 1)],
        answer: A("Tế bào có phần lông dài, mảnh nên diện tích bề mặt lớn (1 điểm), để hấp thụ nước (và chất khoáng) từ đất nhanh hơn (1 điểm). (Cũng được chấm: không bào lớn — để chứa nước; hoặc có nhiều ti thể — để cung cấp năng lượng.)",
          "It has a long, thin hair, so it has a large surface area (1 mark) to absorb water (and minerals/nutrients) quickly (1 mark). (Also credited: a large vacuole — for storage; or many mitochondria — to provide energy.)",
          "Bài 1.3, ý 10: tế bào lông hút nằm ở mặt ngoài rễ, chức năng là hấp thụ nước từ đất. Mở rộng 1.3: phần kéo dài, mảnh làm tăng diện tích bề mặt tiếp xúc với đất, nên hấp thụ được nhiều nước và muối khoáng hơn. Bài 1.3, ý 2: cấu tạo phù hợp với chức năng = thích nghi.",
          "Lesson 1.3, idea 10: root hair cells are on the outside of roots and absorb water from the soil. Going further 1.3: the long, thin extension increases the surface area in contact with the soil, so more water and mineral salts can be absorbed. Lesson 1.3, idea 2: a structure that suits the function = adapted."),
        scheme: [P("diện tích bề mặt lớn (phần lông dài, mảnh) — hoặc: không bào lớn / nhiều ti thể", "large surface area (long, thin hair) — or: large (sap) vacuole / many mitochondria",
            ["surface area", "large surface", "long", "thin", "hair", "vacuole", "mitochondria", "diện tích", "bề mặt", "dài", "mảnh", "không bào", "ti thể"]),
          P("để hấp thụ nước (chất khoáng) nhanh — hoặc: để chứa nước / cung cấp năng lượng", "to absorb water (or nutrients) quickly — or: for storage / to provide energy",
            ["absorb", "take in", "water", "mineral", "nutrient", "storage", "energy", "hấp thụ", "hút", "nước", "khoáng", "chứa", "năng lượng"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "1Q6", topic: T("Nhận biết chất khí bằng phép thử", "Identifying gases with tests"),
      stim: [TXT("Blessy muốn nhận biết một số chất khí. Trên đề có ba chất khí (carbon dioxide, hydrogen, oxygen) và ba phép thử; em nối mỗi chất khí với phép thử đúng của nó.",
        "Blessy wants to identify some gases. The paper lists three gases (carbon dioxide, hydrogen, oxygen) and three tests; you match each gas to its correct test.")], items: [
      { id: "a", marks: 2, ask: T("Với mỗi chất khí, chọn phép thử đúng.", "For each gas, choose the correct test."),
        fields: [mc("carbon dioxide", GAS_TESTS, 1), mc("hydrogen", GAS_TESTS, 2), mc("oxygen", GAS_TESTS, 0)],
        think: [T("Khí nào giúp sự cháy mạnh lên — đủ để một que đóm chỉ còn tàn đỏ bùng cháy trở lại?", "Which gas helps things burn — enough to make a splint that is only glowing burst into flame again?"),
          T("Khí nào tự nó cháy được, cháy nhanh đến mức phát ra một tiếng nổ nhỏ?", "Which gas can burn itself, so fast that it makes a small pop?"),
          T("Khí còn lại là khí em thở ra; thổi vào nước vôi trong thì nước vôi thế nào (Mở rộng 8.4)?", "The last gas is the one you breathe out; what happens to limewater when you blow into it (Going further 8.4)?")],
        links: [L(8, "8.4", 2), L(8, "8.4", 3), L(8, "8.1", 10), X(8, "8.4")],
        answer: A("carbon dioxide → làm nước vôi trong vẩn đục; hydrogen → cháy với tiếng nổ «pốp» khi đưa que đóm đang cháy lại gần; oxygen → thắp lại que đóm còn tàn đỏ. (Đúng cả ba = 2 điểm; đúng 1–2 = 1 điểm.)",
          "carbon dioxide → turns limewater milky; hydrogen → burns with a squeaky pop when lit with a burning splint; oxygen → relights a glowing splint. (All three correct = 2 marks; one or two = 1 mark.)",
          "Bài 8.4, ý 3: carbon dioxide làm nước vôi trong vẩn đục; ý 4: oxygen làm que đóm còn tàn đỏ bùng cháy lại. Bài 8.1, ý 11: thử hydrogen bằng que đóm đang cháy — hydrogen cháy với tiếng nổ «pốp» nhỏ.",
          "Lesson 8.4, idea 3: carbon dioxide turns limewater cloudy (milky); idea 4: oxygen relights a glowing splint. Lesson 8.1, idea 11: test hydrogen with a lighted splint — it burns with a squeaky pop.") }
    ] }
  ] });
})();

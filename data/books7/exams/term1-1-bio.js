// 📝 Đề ôn tập HK1 (Revision Package – Term 1), phần A. Biology. Format: EXAM_GUIDE.md.
// The learner has the paper; here each part is retold in our own words with thinking hints (never the answer)
// and links to the lesson idea (idea = 0-based index in section.learn) or its "Going further" box.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  // model answer (text) + bridge from the lesson (why); P = one mark-scheme point for a written part
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "term1"; });
  if (!ex) {
    ex = { id: "term1", book: "s7", parts: [],
      title: T("Đề ôn tập Học kì 1 (Revision Package – Term 1)", "Revision Package – Term 1"),
      note: T("Sinh 12 câu · Hoá 15 câu · Lý 15 câu. Ảnh chụp đề thiếu ý (a) câu Hoá 5 và câu Lý 14.",
        "Biology 12 · Chemistry 15 · Physics 15 questions. The photos miss Chemistry 5(a) and Physics 14.") };
    window.GAME_EXAMS.push(ex);
  }
  const PLANT_ANIMAL = [T("chỉ tế bào thực vật", "plant cell only"), T("chỉ tế bào động vật", "animal cell only"), T("cả hai", "both")];
  const PARTS3 = ["cell wall", "chloroplast", "vacuole"];
  const PARTS3_ACC = ["cell wall", "wall", "thành tế bào", "chloroplast", "chloroplasts", "lục lạp", "vacuole", "sap vacuole",
    "large vacuole", "không bào"];
  const any3 = function (label) { return txt(label, PARTS3[0], PARTS3_ACC); };
  const GROUPS3 = [["cell wall", "wall", "thành tế bào"], ["chloroplast", "chloroplasts", "lục lạp"], ["vacuole", "sap vacuole", "large vacuole", "không bào"]];
  const DEC = ["bacterium", "vi khuẩn", "fungi", "fungus", "nấm", "mould", "mold", "nấm mốc", "mushroom", "mushrooms", "yeast"];

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) { return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'>"; };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" + (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'/>"; };
  const box = function (x, y, w, h) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "'/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 9 * Math.cos(a - 0.4)), r1(y2 - 9 * Math.sin(a - 0.4))], w2 = [r1(x2 - 9 * Math.cos(a + 0.4)), r1(y2 - 9 * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "'/>";
  };
  // chloroplast: shaded oval with stripes; rot in degrees
  const chl = function (x, y, rot, rx, ry) {
    rx = rx || 8; ry = ry || 4.5;
    return "<g transform='translate(" + x + " " + y + ") rotate(" + (rot || 0) + ")'><ellipse rx='" + rx + "' ry='" + ry + "' fill='currentColor' fill-opacity='0.3'/>" +
      "<line x1='" + (-rx + 3) + "' y1='-1.5' x2='" + (rx - 3) + "' y2='-1.5' stroke-width='0.8'/><line x1='" + (-rx + 3) + "' y1='1.5' x2='" + (rx - 3) + "' y2='1.5' stroke-width='0.8'/></g>";
  };
  // mitochondrion: oval with a folded inner line
  const mito = function (x, y) {
    return "<g transform='translate(" + x + " " + y + ")'><ellipse rx='13' ry='5.5' fill='currentColor' fill-opacity='0.3'/>" +
      "<path d='M-9,0 L-6,-3 L-3,3 L0,-3 L3,3 L6,-3 L9,0' stroke-width='0.9'/></g>";
  };
  // rounded rectangle as a path (so it can be combined with fill-rule evenodd)
  const rr = function (x, y, w, h, r) {
    return "M" + (x + r) + "," + y + " H" + (x + w - r) + " Q" + (x + w) + "," + y + " " + (x + w) + "," + (y + r) + " V" + (y + h - r) + " Q" + (x + w) + "," + (y + h) + " " + (x + w - r) + "," + (y + h) +
      " H" + (x + r) + " Q" + x + "," + (y + h) + " " + x + "," + (y + h - r) + " V" + (y + r) + " Q" + x + "," + y + " " + (x + r) + "," + y + " Z";
  };

  // B1: plant cell, labels A (into the cytoplasm), B (cell wall), C (nucleus) and the printed word 'chloroplast'
  const B1_CELL = "100,35 205,22 268,58 282,128 245,188 125,196 72,135";
  const B1_SVG = SVG0(360, 222) +
    "<polygon points='" + B1_CELL + "'/>" +
    "<polygon points='" + B1_CELL + "' transform='translate(170 110) scale(0.95) translate(-170 -110)'/>" +
    "<polygon points='" + B1_CELL + "' transform='translate(170 110) scale(0.89) translate(-170 -110)' stroke-width='1'/>" +
    "<path d='M150,75 Q185,58 210,85 Q226,120 205,146 Q170,162 150,140 Q130,110 150,75 Z'/>" +
    "<ellipse cx='112' cy='108' rx='12' ry='15' fill='currentColor' fill-opacity='0.6'/>" +
    chl(122, 70, -30) + chl(238, 96, 70) + chl(250, 142, 100) + chl(132, 162, 20) + chl(195, 174, -20) + chl(222, 58, 30) +
    ln(296, 40, 232, 78) + tx(300, 44, "A") +
    ln(314, 104, 277, 104) + tx(318, 109, "B") +
    ln(34, 108, 99, 108) + tx(16, 113, "C") +
    ln(203, 177, 250, 204) + tx(254, 209, "chloroplast") + "</svg>";

  // B2: palisade cell with the six printed labels
  const B2_SVG = SVG0(340, 222) +
    "<rect x='140' y='14' width='90' height='192' rx='10'/><rect x='145' y='19' width='80' height='182' rx='7'/>" +
    "<path fill-rule='evenodd' fill='currentColor' fill-opacity='0.12' stroke-width='1' d='" + rr(150, 24, 70, 172, 5) +
      " M170,40 H204 Q208,40 208,44 V178 Q208,182 204,182 H172 Q166,182 166,176 V128 Q176,122 176,105 Q176,90 166,84 V44 Q166,40 170,40 Z'/>" +
    "<ellipse cx='159' cy='105' rx='6' ry='9' fill='currentColor' fill-opacity='0.75'/>" +
    chl(176, 32, 0, 7, 3.5) + chl(198, 32, 0, 7, 3.5) + chl(214, 68, 90, 7, 3.5) + chl(214, 118, 90, 7, 3.5) + chl(214, 162, 90, 7, 3.5) +
    chl(158, 58, 90, 7, 3.5) + chl(158, 152, 90, 7, 3.5) + chl(178, 189, 0, 7, 3.5) + chl(200, 189, 0, 7, 3.5) +
    ln(128, 73, 155, 100) + tx(124, 77, "nucleus", "end") +
    ln(128, 148, 150, 152) + tx(124, 152, "cell membrane", "end") +
    ln(128, 176, 140, 182) + tx(124, 180, "cell wall", "end") +
    ln(247, 58, 216, 68) + tx(251, 62, "chloroplast") +
    ln(247, 102, 190, 110) + tx(251, 106, "vacuole") +
    ln(247, 142, 216, 142) + tx(251, 146, "cytoplasm") + "</svg>";

  // B3: root hair cell (T shape), labels A–D at the tip of the hair
  const hairPath = function (o) {
    return "M" + (20 + o) + "," + (20 + o) + " H" + (90 - o) + " V" + (80 + o) + " H320 A" + (20 - o) + " " + (20 - o) + " 0 0 1 320," + (120 - o) +
      " H" + (90 - o) + " V" + (180 - o) + " H" + (20 + o) + " Z";
  };
  const B3_SVG = SVG0(390, 200) +
    "<path d='" + hairPath(0) + "'/><path d='" + hairPath(4) + "' stroke-width='1'/>" +
    "<path fill-rule='evenodd' fill='currentColor' fill-opacity='0.12' stroke-width='1' d='" + hairPath(7) +
      " M46,36 Q36,36 36,46 V154 Q36,164 46,164 Q56,164 56,154 V105 H250 Q262,105 262,100 Q262,95 250,95 H56 V46 Q56,36 46,36 Z'/>" +
    "<ellipse cx='296' cy='100' rx='9' ry='5.5' fill='currentColor' fill-opacity='0.75'/>" +
    ln(366, 58, 334, 86) + tx(370, 62, "A") +
    ln(366, 84, 330, 91) + tx(370, 88, "B") +
    ln(366, 114, 318, 106) + tx(370, 118, "C") +
    ln(366, 144, 259, 103) + tx(370, 148, "D") + "</svg>";

  // B5 (first figure): a cell with four blank label boxes and four blank function boxes
  const B5_ANIMAL_SVG = SVG0(420, 240) +
    "<path d='M40,90 Q90,50 150,75 Q185,110 170,170 Q150,225 80,220 Q20,210 18,150 Q15,110 40,90 Z' fill='currentColor' fill-opacity='0.1'/>" +
    "<circle cx='110' cy='135' r='11' fill='currentColor' fill-opacity='0.8'/>" +
    mito(55, 120) + mito(55, 168) + mito(95, 197) +
    "<polyline points='122,64 150,40 185,40'/>" + ln(85, 98, 185, 98) + ln(121, 135, 185, 135) + ln(108, 197, 185, 197) +
    box(185, 30, 80, 20) + box(185, 88, 80, 20) + box(185, 125, 80, 20) + box(185, 187, 80, 20) +
    tx(347, 16, "Functions", "middle", 14) +
    box(285, 25, 125, 30) + box(285, 83, 125, 30) + box(285, 120, 125, 30) + box(285, 182, 125, 30) + "</svg>";

  // B5 (second figure): a plant cell with six blank label boxes (left) and six blank function boxes (further left)
  const B5_PLANT_SVG = SVG0(420, 245) +
    "<path fill-rule='evenodd' fill='currentColor' fill-opacity='0.3' d='" + rr(270, 20, 140, 215, 12) + " " + rr(278, 28, 124, 199, 8) + "'/>" +
    "<path fill-rule='evenodd' fill='currentColor' fill-opacity='0.1' stroke-width='1' d='" + rr(278, 28, 124, 199, 8) + " " + rr(300, 50, 85, 155, 8) + "'/>" +
    "<circle cx='290' cy='130' r='9' fill='currentColor' fill-opacity='0.8'/>" +
    chl(305, 39, 0) + chl(337, 39, 0) + chl(369, 39, 0) + chl(393, 62, 90) + chl(393, 102, 90) + chl(393, 142, 90) + chl(393, 182, 90) +
    chl(289, 62, 90) + chl(289, 160, 90) + chl(300, 216, 0) + chl(335, 216, 0) + chl(368, 216, 0) +
    ln(240, 36, 274, 42) + ln(240, 72, 278, 72) + ln(240, 108, 288, 100) + ln(240, 144, 282, 133) + ln(240, 180, 340, 170) + ln(240, 216, 292, 216) +
    [25, 61, 97, 133, 169, 205].map(function (y) { return box(160, y, 80, 22) + box(10, y, 130, 22) + ln(140, y + 11, 160, y + 11); }).join("") +
    tx(75, 15, "Functions", "middle", 14) + "</svg>";

  // B9: dichotomous key for five vertebrates (all words are printed on the paper)
  const kbox = function (cx, cy, w, s) { return box(cx - w / 2, cy - 12, w, 24) + tx(cx, cy + 4, s, "middle", 12); };
  const B9_SVG = SVG0(420, 295) +
    kbox(200, 20, 100, "START HERE") + "<polyline points='200,32 200,45'/><polyline points='110,58 110,45 290,45 290,58'/>" +
    kbox(110, 70, 80, "has legs") + kbox(290, 70, 90, "has no legs") + tx(290, 98, "organism P", "middle", 12) +
    "<polyline points='110,82 110,108'/><polyline points='40,120 40,108 200,108 200,120'/>" +
    kbox(40, 132, 76, "has wings") + tx(40, 160, "organism Q", "middle", 12) + kbox(200, 132, 96, "has no wings") +
    "<polyline points='200,144 200,170'/><polyline points='120,182 120,170 290,170 290,182'/>" +
    kbox(120, 194, 84, "has scales") + tx(120, 222, "organism R", "middle", 12) + kbox(290, 194, 100, "has no scales") +
    "<polyline points='290,206 290,232'/><polyline points='220,244 220,232 370,232 370,244'/>" +
    kbox(220, 256, 70, "has fur") + tx(220, 284, "organism S", "middle", 12) + kbox(370, 256, 80, "has no fur") + tx(370, 284, "organism T", "middle", 12) +
    "</svg>";

  // B11: ocean food chain as printed
  const B11_SVG = SVG0(400, 36) +
    tx(10, 23, "plankton") + arrow(70, 19, 104, 19) + tx(112, 23, "small fish") + arrow(180, 19, 214, 19) +
    tx(222, 23, "squid") + arrow(262, 19, 296, 19) + tx(304, 23, "whale") + "</svg>";

  // B12: Yuri's food web with four blank gaps (dotted lines)
  const gap = function (x1, x2, y) { return "<line x1='" + x1 + "' y1='" + y + "' x2='" + x2 + "' y2='" + y + "' stroke-dasharray='2 3'/>"; };
  const B12_SVG = SVG0(440, 190) +
    gap(60, 150, 34) + tx(220, 34, "jaguar", "middle") + gap(300, 390, 34) +
    tx(32, 104, "monkey", "middle") + gap(70, 160, 104) + tx(230, 104, "macaw", "middle") + gap(290, 380, 104) + tx(412, 104, "agouti", "middle") +
    tx(230, 180, "fruit and nuts on the trees", "middle") +
    arrow(200, 166, 40, 112) + arrow(215, 164, 130, 112) + arrow(230, 164, 230, 114) + arrow(245, 164, 320, 112) + arrow(260, 166, 405, 112) +
    arrow(40, 90, 92, 44) + arrow(145, 92, 205, 44) + arrow(340, 92, 340, 44) + "</svg>";

  ex.parts.push({ id: "bio", order: 1, title: T("A. Sinh học", "A. Biology"), questions: [
    { id: "B1", topic: T("Tế bào thực vật: tên các phần và vai trò", "Plant cell: its parts and their jobs"), stimShows: true,
      stim: [{ type: "svg", svg: B1_SVG, caption: T("Hình trên đề: một tế bào thực vật, có ba phần ghi chữ A, B, C và một phần ghi sẵn tên.",
        "The paper's diagram: a plant cell with three parts labelled A, B and C and one part already named.") }], items: [
      { id: "a", marks: 3, ask: T("Gọi tên ba phần A, B, C được chỉ trong hình tế bào thực vật.", "Name the three parts A, B and C on the plant cell diagram."),
        think: [T("Lần theo đường chỉ của từng chữ: nó dừng ở lớp ngoài cùng dày, lớp mỏng ngay bên trong, phần 'lỏng' lấp đầy tế bào, khoang lớn ở giữa, hay khối tròn sẫm màu?",
          "Follow each label line: does it end at the thick outer layer, the thin layer just inside it, the jelly that fills the cell, the big space in the middle or the dark round body?"),
        T("Từ ngoài vào trong: lớp nào cứng và giữ hình dạng tế bào? Lớp nào mỏng và kiểm soát các chất ra vào?",
          "From outside to inside: which layer is stiff and keeps the cell's shape? Which thin layer controls what goes in and out?"),
        T("Khối tròn sẫm màu điều khiển hoạt động của tế bào — trong bài 1.1 nó tên là gì?", "The dark round body controls the cell — what is it called in lesson 1.1?")],
        links: [L(1, "1.1", 1), L(1, "1.1", 2), L(1, "1.1", 3), L(1, "1.1", 4)],
        answer: A("A: tế bào chất (cytoplasm). B: thành tế bào (cell wall). C: nhân (nucleus).",
          "A: cytoplasm. B: cell wall. C: nucleus.",
          "Bài 1.1, ý 2 và ý 4: thành tế bào giữ cho tế bào thực vật đúng hình dạng; tế bào chất giữ cho tế bào sống, nhân điều khiển tế bào. Trên hình, B chạm vào lớp viền ngoài cùng dày (thành tế bào); A dừng ở phần lấp đầy giữa viền và khoang giữa, không chạm lớp viền nào (tế bào chất, không phải màng); C chỉ vào khối tròn sẫm (nhân).",
          "Lesson 1.1, ideas 2 and 4: the cell wall keeps a plant cell in shape; cytoplasm keeps the cell alive and the nucleus controls the cell. On the diagram B touches the thick outermost layer (cell wall); A ends in the filling between that layer and the central space, not on a layer (cytoplasm, not membrane); C points to the dark round body (nucleus)."),
        scheme: [P("A: nêu được tế bào chất", "A: cytoplasm", ["cytoplasm", "tế bào chất"]),
          P("B: nêu được thành tế bào", "B: cell wall", ["cell wall", "thành tế bào"]),
          P("C: nêu được nhân", "C: nucleus", ["nucleus", "nhân"])] },
      { id: "b", marks: 1, ask: T("Vì sao lục lạp quan trọng đối với cây?", "Why are chloroplasts important to plants?"),
        think: [T("Cây không ăn như động vật — vậy cây lấy thức ăn bằng cách nào?", "Plants don't eat like animals — so how do they get food?"),
          T("Quá trình đó cần ánh sáng. Chất màu xanh bên trong bào quan này làm gì với ánh sáng?", "That process needs light. What does the green substance inside this organelle do with light?")],
        links: [L(1, "1.1", 5), L(1, "1.3", 10)],
        answer: A("Lục lạp là nơi cây tạo ra thức ăn bằng quang hợp (chất diệp lục màu xanh trong lục lạp hấp thụ ánh sáng).",
          "Chloroplasts are where the plant makes its food by photosynthesis (their green chlorophyll absorbs light).",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; bài 1.3, ý 11: tế bào mô giậu tạo thức ăn bằng quang hợp. Cây không ăn như động vật, nên không có lục lạp thì cây không có thức ăn — đó là lí do lục lạp quan trọng.",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; lesson 1.3, idea 11: palisade cells make food by photosynthesis. Plants do not eat like animals, so without chloroplasts a plant would have no food — that is why they matter."),
        scheme: [P("nêu được lục lạp là nơi cây tạo thức ăn / quang hợp", "states that chloroplasts make food for the plant / carry out photosynthesis",
            ["photosynthesis", "photosynthesise", "make food", "makes food", "quang hợp", "tạo thức ăn", "tạo ra thức ăn"]),
          P("(chấp nhận) nêu được lục lạp chứa diệp lục hấp thụ ánh sáng", "(also accept) states that they contain chlorophyll that absorbs light",
            ["chlorophyll", "absorb light", "absorbs light", "diệp lục", "hấp thụ ánh sáng"])] },
      { id: "c", marks: 2, ask: T("Kể hai cấu trúc có trong tế bào thực vật nhưng KHÔNG có trong tế bào động vật.", "Name two structures found in a plant cell but NOT in an animal cell."),
        distinct: true, groups: GROUPS3, fields: [any3("1"), any3("2")],
        think: [T("Đặt hai sơ đồ ở bài 1.2 cạnh nhau: những phần nào chỉ được vẽ ở tế bào thực vật?", "Put the two diagrams of lesson 1.2 side by side: which parts are drawn only in the plant cell?"),
          T("Gạch bỏ trước ba phần mà tế bào nào cũng có; phần còn lại mới là câu trả lời.", "First cross out the three parts every cell has; what is left is the answer.")],
        links: [L(1, "1.2", 1), L(1, "1.2", 2)],
        answer: A("Hai trong ba: thành tế bào (cell wall), lục lạp (chloroplast), không bào lớn (vacuole). Ví dụ: cell wall và chloroplast.",
          "Any two of: cell wall, chloroplast, (large) vacuole. For example: cell wall and chloroplast.",
          "Bài 1.2, ý 3: sơ đồ tế bào động vật không có thành tế bào, lục lạp và không bào lớn như tế bào thực vật. Màng tế bào, tế bào chất và nhân có ở cả hai (ý 2), nên không được tính.",
          "Lesson 1.2, idea 3: the animal cell diagram has no cell wall, no chloroplasts and no large vacuole like a plant cell. Cell membrane, cytoplasm and nucleus are in both (idea 2), so they do not count.") }
    ] },
    { id: "B2", topic: T("Tế bào mô giậu (palisade cell)", "Palisade cell"), stimShows: true,
      stim: [{ type: "svg", svg: B2_SVG, caption: T("Hình trên đề: tế bào mô giậu, sáu phần đã được ghi tên.",
        "The paper's diagram: a palisade cell with six labelled parts.") }], items: [
      { id: "a", marks: 3, ask: T("Trong các phần được ghi tên trên hình tế bào mô giậu, ba phần nào KHÔNG có ở tế bào động vật?", "Of the labelled parts of the palisade cell, which three are NOT found in animal cells?"),
        distinct: true, groups: GROUPS3, fields: [any3("1"), any3("2"), any3("3")],
        think: [T("Tế bào động vật có những phần nào? Gạch chúng khỏi danh sách nhãn trên hình.", "Which parts does an animal cell have? Cross them off the list of labels."),
          T("Ba nhãn còn lại: một lớp ngoài cứng, một bào quan màu xanh, một khoang lớn chứa dịch. Viết đúng tên tiếng Anh của chúng.", "Three labels remain: a stiff outer layer, a green organelle and a big space full of sap. Write their English names.")],
        links: [L(1, "1.2", 2), L(1, "1.3", 10)],
        answer: A("Thành tế bào (cell wall), lục lạp (chloroplast), không bào (vacuole).", "Cell wall, chloroplast, vacuole.",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, lục lạp và không bào lớn. Trong sáu nhãn trên hình, nhân, màng tế bào và tế bào chất có ở cả hai loại tế bào (ý 2), nên ba nhãn còn lại là đáp án.",
          "Lesson 1.2, idea 3: animal cells have no cell wall, no chloroplasts and no large vacuole. Of the six labels, nucleus, cell membrane and cytoplasm are in both kinds of cell (idea 2), so the other three labels are the answer.") },
      { id: "b", marks: 1, ask: T("Quang hợp diễn ra ở phần nào của tế bào?", "In which part of the cell does photosynthesis take place?"),
        fields: [txt("", "chloroplast", ["chloroplasts", "the chloroplast", "lục lạp"])],
        think: [T("Quang hợp cần chất diệp lục màu xanh để hấp thụ ánh sáng — chất đó nằm trong bào quan nào?", "Photosynthesis needs green chlorophyll to absorb light — which organelle holds it?"),
          T("Vì sao tế bào mô giậu (ở mặt trên lá) chứa rất nhiều bào quan đó?", "Why does a palisade cell (near the top of a leaf) contain so many of them?")],
        links: [L(1, "1.1", 5), L(1, "1.3", 10)],
        answer: A("Trong lục lạp (the chloroplast).", "In the chloroplast.",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; bài 1.3, ý 11: tế bào mô giậu tạo thức ăn bằng quang hợp. Vậy trong tế bào mô giậu, quang hợp diễn ra ở các lục lạp — vì thế tế bào này chứa rất nhiều lục lạp.",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; lesson 1.3, idea 11: palisade cells make food by photosynthesis. So in the palisade cell photosynthesis happens in the chloroplasts — which is why it has so many of them.") }
    ] },
    { id: "B3", topic: T("Tế bào lông hút (root hair cell)", "Root hair cell"),
      stim: [{ type: "svg", svg: B3_SVG, caption: T("Hình trên đề: tế bào lông hút nhìn qua kính hiển vi; bốn chữ A, B, C, D chỉ vào phần đầu sợi lông.",
        "The paper's diagram: a root hair cell seen under a microscope; letters A, B, C and D point to the tip of the hair.") }], items: [
      { id: "a", marks: 2, ask: T("Gọi tên hai cấu trúc A và B trên hình tế bào lông hút.", "Name structures A and B on the root hair cell diagram."),
        think: [T("A là lớp ngoài cùng; B nằm sát ngay bên trong A. Lớp nào cứng, lớp nào mỏng và kiểm soát chất ra vào?", "A is the outermost layer; B lies just inside A. Which is stiff, which is thin and controls what passes?")],
        links: [L(1, "1.1", 1), L(1, "1.1", 2), L(1, "1.3", 9)],
        answer: A("A: thành tế bào (cell wall). B: màng tế bào (cell membrane).", "A: cell wall. B: cell membrane.",
          "Bài 1.1, ý 2 và ý 3: thành tế bào giữ hình dạng tế bào thực vật; màng tế bào kiểm soát các chất ra vào. Trên hình, A chỉ vào đường viền ngoài cùng (thành tế bào cứng), B chỉ vào lớp mỏng nằm sát ngay bên trong (màng tế bào).",
          "Lesson 1.1, ideas 2 and 3: the cell wall keeps a plant cell in shape; the cell membrane controls what goes in and out. On the diagram A points to the outermost line (the stiff cell wall) and B to the thin layer just inside it (the cell membrane)."),
        scheme: [P("A: nêu được thành tế bào", "A: cell wall", ["cell wall", "thành tế bào"]),
          P("B: nêu được màng tế bào", "B: cell membrane", ["cell membrane", "membrane", "màng tế bào", "màng"])] },
      { id: "b", marks: 1, ask: T("Nêu một dấu hiệu cho biết đây là tế bào thực vật, không phải tế bào động vật.", "Give one way to tell this is a plant cell and not an animal cell."),
        think: [T("Tìm một phần chỉ tế bào thực vật mới có. Nhưng nhớ: tế bào lông hút nằm dưới đất.", "Look for a part only plant cells have. But remember: a root hair cell lives underground."),
          T("Dấu hiệu nào vẫn đúng cả với một tế bào nằm dưới đất, không có ánh sáng? Xem bài 1.2 ý 3.", "Which clue still works for a cell that lives underground with no light? See lesson 1.2 idea 3.")],
        links: [L(1, "1.2", 2), L(1, "1.2", 7)],
        answer: A("Nó có thành tế bào (và một không bào lớn) — tế bào động vật không có những phần này.",
          "It has a cell wall (and a large vacuole), which animal cells do not have.",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, lục lạp và không bào lớn. Tế bào lông hút ở trong đất nên không có lục lạp — dấu hiệu dùng được chỉ còn thành tế bào (A trên hình) hoặc không bào lớn (D).",
          "Lesson 1.2, idea 3: animal cells have no cell wall, no chloroplasts and no large vacuole. A root hair cell lives in the soil and has no chloroplasts, so the clue must be its cell wall (A on the diagram) or its large vacuole (D)."),
        scheme: [P("nêu được tế bào có thành tế bào", "states that it has a cell wall", ["cell wall", "wall", "thành tế bào"]),
          P("(chấp nhận) nêu được tế bào có không bào lớn", "(also accept) states that it has a large vacuole", ["vacuole", "không bào"])] },
      { id: "c", marks: 1, ask: T("Cấu trúc nào thường có ở tế bào thực vật nhưng THIẾU ở tế bào lông hút?", "Which structure, usually found in plant cells, is missing from root hair cells?"),
        fields: [txt("", "chloroplast", ["chloroplasts", "lục lạp"])],
        think: [T("Tế bào lông hút ở trong đất, không có ánh sáng. Bào quan nào cần ánh sáng mới làm việc được?", "A root hair cell is in the soil with no light. Which organelle needs light to work?")],
        links: [L(1, "1.3", 9), X(1, "1.3"), L(1, "1.1", 5)],
        answer: A("Lục lạp (chloroplast).", "Chloroplast.",
          "Mở rộng 1.3: rễ nằm trong đất tối, không có ánh sáng để quang hợp, nên tế bào lông hút không cần lục lạp. Bào quan cần ánh sáng (bài 1.1, ý 6: nơi cây tạo thức ăn) vì vậy là phần bị thiếu.",
          "Going further 1.3: roots are in the dark soil with no light for photosynthesis, so root hair cells do not need chloroplasts. The organelle that needs light (lesson 1.1, idea 6: where the plant makes food) is therefore the missing part.") },
      { id: "d", marks: 1, ask: T("Nêu một chức năng của tế bào lông hút.", "Write down one function of a root hair cell."),
        think: [T("Rễ cây lấy gì từ đất để cây sống được?", "What does a plant's root take from the soil to keep the plant alive?"),
          T("Phần lông dài, mảnh giúp tế bào chạm vào nhiều đất hơn — điều đó có ích cho việc gì?", "The long thin hair lets the cell touch more soil — what does that help with?")],
        links: [L(1, "1.3", 9), X(1, "1.3")],
        answer: A("Hấp thụ nước (và muối khoáng) từ đất.", "It absorbs water (and mineral salts) from the soil.",
          "Bài 1.3, ý 10: tế bào lông hút ở mặt ngoài rễ, có chức năng hấp thụ nước từ đất; Mở rộng 1.3: nó hút cả muối khoáng, và phần lông dài, mảnh làm tăng diện tích tiếp xúc với đất. Câu hỏi chỉ cần một chức năng: hút nước là đủ.",
          "Lesson 1.3, idea 10: root hair cells are on the outside of roots and absorb water from the soil; Going further 1.3: they also absorb mineral salts, and the long thin hair increases the surface area touching the soil. One function is enough: absorbing water."),
        scheme: [P("nêu được hấp thụ (hút) nước từ đất", "states that it absorbs water (from the soil)", ["water", "nước", "hút nước", "hấp thụ nước"]),
          P("(chấp nhận) nêu được hấp thụ muối khoáng", "(also accept) states that it absorbs mineral salts / minerals", ["mineral", "minerals", "muối khoáng", "khoáng"])] }
    ] },
    { id: "B4", topic: T("Cấu trúc có ở tế bào thực vật / động vật", "Structures in plant and animal cells"),
      stim: [{ type: "table", caption: T("Bảng trên đề: đánh dấu (✓) nếu tế bào có cấu trúc đó. Dòng đầu đã làm mẫu.",
        "The paper's table: tick (✓) if the structure is present. The first row is done for you."),
        head: [T("cấu trúc", "structure"), T("tế bào thực vật", "plant cell"), T("tế bào động vật", "animal cell")], rowHead: true,
        rows: [["nucleus", "✓", "✓"], ["cell wall", "", ""], ["cytoplasm", "", ""], ["cell membrane", "", ""], ["vacuole", "", ""]] }], items: [
      { id: "a", marks: 2, ask: T("Với mỗi cấu trúc, chọn nó có ở loại tế bào nào (dòng nhân đã làm mẫu: có ở cả hai).", "For each structure choose which cell has it (nucleus is done: both)."),
        fields: [mc("cell wall", PLANT_ANIMAL, 0), mc("cytoplasm", PLANT_ANIMAL, 2), mc("cell membrane", PLANT_ANIMAL, 2), mc("vacuole", PLANT_ANIMAL, 0)],
        think: [T("Bắt đầu với những phần mà mọi tế bào (thực vật lẫn động vật) đều có.", "Start with the parts that every cell, plant or animal, has."),
          T("Rồi xét các phần chỉ có ở tế bào thực vật — bài 1.2 ý 3 liệt kê chúng.", "Then the parts only plant cells have — lesson 1.2 idea 3 lists them.")],
        links: [L(1, "1.2", 1), L(1, "1.2", 2)],
        answer: A("cell wall: chỉ tế bào thực vật (✓ ở cột thực vật). cytoplasm: cả hai (✓ ✓). cell membrane: cả hai (✓ ✓). vacuole: chỉ tế bào thực vật.",
          "cell wall: plant cell only (✓ in the plant column). cytoplasm: both (✓ ✓). cell membrane: both (✓ ✓). vacuole: plant cell only.",
          "Bài 1.2, ý 2: tế bào động vật và thực vật đều có màng tế bào, tế bào chất và nhân → tích cả hai cột. Ý 3: tế bào động vật không có thành tế bào và không bào lớn → hai dòng đó chỉ tích cột thực vật.",
          "Lesson 1.2, idea 2: animal and plant cells both have a cell membrane, cytoplasm and a nucleus → tick both columns. Idea 3: animal cells have no cell wall and no large vacuole → those two rows get a tick in the plant column only.") }
    ] },
    { id: "B5", topic: T("Ghi tên bào quan và chức năng", "Label organelles and their functions"),
      stim: [{ type: "svg", svg: B5_ANIMAL_SVG, caption: T("Hình 1 trên đề: một tế bào không có thành tế bào, bốn đường chỉ tới bốn ô tên trống; cột 'Functions' bên phải để ghi chức năng.",
          "Figure 1 on the paper: a cell with no cell wall, four lines to four empty name boxes; the 'Functions' column on the right is for the jobs.") },
        { type: "svg", svg: B5_PLANT_SVG, caption: T("Hình 2 trên đề: một tế bào thực vật, sáu đường chỉ tới sáu ô tên trống; cột 'Functions' bên trái để ghi chức năng.",
          "Figure 2 on the paper: a plant cell, six lines to six empty name boxes; the 'Functions' column on the left is for the jobs.") }], items: [
      { id: "a", ask: T("Ghi tên mọi phần được chỉ trên hai hình tế bào (hình 1 và hình 2).", "Label every part shown on the two cell diagrams (figures 1 and 2)."),
        think: [T("Hình 1 không có thành tế bào, không có khoang lớn: chỉ có lớp bao ngoài, phần 'lỏng' bên trong, khối tròn sẫm và các hạt nhỏ có nếp gấp bên trong.",
            "Figure 1 has no cell wall and no big central space: just the outer boundary, the jelly inside, the dark round body and small bodies with folds inside."),
          T("Hình 2, đi từ ngoài vào: hai lớp bao quanh, phần 'lỏng' bên trong, khối tròn sẫm, khoang lớn ở giữa, các hạt nhỏ màu xanh.", "Figure 2, from the outside in: two boundary layers, the jelly inside, the dark round body, the big central space, the small green bodies."),
          T("Hạt nhỏ có nếp gấp (hình 1) và hạt màu xanh làm thức ăn (hình 2) là hai bào quan KHÁC nhau — xem bài 1.1 ý 6.", "The small folded bodies (figure 1) and the green food-making bodies (figure 2) are two DIFFERENT organelles — see lesson 1.1 idea 6.")],
        links: [L(1, "1.1", 1), L(1, "1.1", 2), L(1, "1.1", 3), L(1, "1.1", 4), L(1, "1.1", 5), L(1, "1.2", 1)],
        answer: A("Hình 1 (tế bào động vật), từ trên xuống: màng tế bào (cell membrane), tế bào chất (cytoplasm), nhân (nucleus), ti thể (mitochondria). Hình 2 (tế bào thực vật), từ trên xuống: thành tế bào (cell wall), màng tế bào (cell membrane), tế bào chất (cytoplasm), nhân (nucleus), không bào (vacuole), lục lạp (chloroplast).",
          "Figure 1 (animal cell), top to bottom: cell membrane, cytoplasm, nucleus, mitochondria. Figure 2 (plant cell), top to bottom: cell wall, cell membrane, cytoplasm, nucleus, vacuole, chloroplast.",
          "Bài 1.1, ý 2–6 gọi tên từng phần: thành tế bào, màng tế bào, tế bào chất, nhân, không bào, lục lạp và ti thể; bài 1.2, ý 2: tế bào động vật chỉ có màng, tế bào chất, nhân. Hình 1 không có thành, nên đường chỉ ở viền là màng tế bào và các hạt có nếp gấp là ti thể. Hình 2: đường thứ nhất chạm viền ngoài cùng (thành), đường thứ hai chạm lớp mỏng ngay bên trong (màng), các hạt xanh là lục lạp.",
          "Lesson 1.1, ideas 2–6 name each part: cell wall, cell membrane, cytoplasm, nucleus, vacuole, chloroplasts and mitochondria; lesson 1.2, idea 2: an animal cell has only membrane, cytoplasm and nucleus. Figure 1 has no wall, so the line at its edge is the cell membrane and the folded bodies are mitochondria. Figure 2: the first line touches the outermost edge (wall), the second the thin layer just inside (membrane); the green bodies are chloroplasts."),
        scheme: [P("ghi đúng màng tế bào (cả hai hình)", "labels the cell membrane (both figures)", ["cell membrane", "membrane", "màng tế bào"]),
          P("ghi đúng tế bào chất", "labels the cytoplasm", ["cytoplasm", "tế bào chất"]),
          P("ghi đúng nhân", "labels the nucleus", ["nucleus", "nhân"]),
          P("ghi đúng ti thể (hình 1)", "labels the mitochondria (figure 1)", ["mitochondria", "mitochondrion", "ti thể", "ty thể"]),
          P("ghi đúng thành tế bào (hình 2)", "labels the cell wall (figure 2)", ["cell wall", "thành tế bào"]),
          P("ghi đúng không bào (hình 2)", "labels the vacuole (figure 2)", ["vacuole", "không bào"]),
          P("ghi đúng lục lạp (hình 2)", "labels the chloroplast (figure 2)", ["chloroplast", "chloroplasts", "lục lạp"])] },
      { id: "b", ask: T("Viết chức năng của từng phần vào ô bên cạnh.", "Write the function of each part in the box next to it."),
        think: [T("Với mỗi phần, hỏi: nếu thiếu nó thì tế bào sẽ gặp chuyện gì?", "For each part ask: what would go wrong for the cell without it?"),
          T("Thành tế bào và màng tế bào làm hai việc KHÁC nhau — đừng ghi cùng một chức năng cho cả hai. Đọc lại ý 2 và ý 3 của bài 1.1.", "The cell wall and the cell membrane do DIFFERENT jobs — don't give both the same function. Re-read ideas 2 and 3 of lesson 1.1."),
          T("'Bảo vệ tế bào' là quá chung. Hãy nói cụ thể: giữ hình dạng? kiểm soát chất ra vào? điều khiển? chứa dịch? làm thức ăn? giải phóng năng lượng?", "'Protects the cell' is too vague. Be specific: keeps the shape? controls what passes? controls the cell? holds sap? makes food? releases energy?")],
        links: [L(1, "1.1", 1), L(1, "1.1", 2), L(1, "1.1", 3), L(1, "1.1", 4), L(1, "1.1", 5)],
        answer: A("Màng tế bào: kiểm soát các chất đi vào và đi ra khỏi tế bào. Tế bào chất: giữ cho tế bào sống (nơi diễn ra các phản ứng). Nhân: điều khiển hoạt động của tế bào. Ti thể: giải phóng năng lượng từ thức ăn (hô hấp). Thành tế bào: giữ hình dạng và nâng đỡ tế bào. Không bào: chứa dịch tế bào. Lục lạp: tạo thức ăn bằng quang hợp.",
          "Cell membrane: controls what goes into and out of the cell. Cytoplasm: keeps the cell alive (where its reactions happen). Nucleus: controls the cell's activities. Mitochondria: release energy from food (respiration). Cell wall: keeps the cell's shape and supports it. Vacuole: holds cell sap. Chloroplast: makes food by photosynthesis.",
          "Bài 1.1, ý 2–6 cho chức năng từng phần: thành giữ hình dạng, màng kiểm soát chất ra vào, tế bào chất giữ tế bào sống, nhân điều khiển, không bào chứa dịch, lục lạp tạo thức ăn, ti thể giải phóng năng lượng. Viết đúng việc riêng của từng phần — 'bảo vệ tế bào' chưa đủ để được điểm, và thành với màng phải có hai chức năng khác nhau.",
          "Lesson 1.1, ideas 2–6 give each job: the wall keeps the shape, the membrane controls what goes in and out, cytoplasm keeps the cell alive, the nucleus controls, the vacuole holds sap, chloroplasts make food, mitochondria release energy. Write each part's own job — 'protects the cell' is too vague to score, and the wall and the membrane need two different functions."),
        scheme: [P("màng tế bào: kiểm soát chất đi vào / đi ra", "cell membrane: controls what enters and leaves", ["in and out", "into and out", "enter", "leave", "ra vào", "đi vào", "kiểm soát các chất"]),
          P("tế bào chất: giữ tế bào sống / nơi diễn ra phản ứng", "cytoplasm: keeps the cell alive / where reactions happen", ["alive", "reactions", "giữ cho tế bào sống", "phản ứng"]),
          P("nhân: điều khiển tế bào", "nucleus: controls the cell / its activities", ["controls the cell", "controls the activities", "controls activities", "điều khiển"]),
          P("ti thể: giải phóng năng lượng (hô hấp)", "mitochondria: release energy (respiration)", ["energy", "respiration", "năng lượng", "hô hấp"]),
          P("thành tế bào: giữ hình dạng / nâng đỡ", "cell wall: keeps the shape / supports the cell", ["shape", "support", "supports", "hình dạng", "nâng đỡ"]),
          P("không bào: chứa dịch tế bào", "vacuole: holds cell sap", ["sap", "dịch tế bào", "chứa dịch"]),
          P("lục lạp: tạo thức ăn bằng quang hợp", "chloroplast: makes food by photosynthesis", ["photosynthesis", "make food", "makes food", "quang hợp", "tạo thức ăn"])] }
    ] },
    { id: "B6", topic: T("Khái niệm loài (species)", "The biological species concept"), items: [
      { id: "a", ask: T("Theo khái niệm loài sinh học, định nghĩa nào của loài là đúng?", "Which is the correct definition of a species according to the biological species concept?"),
        fields: [mc("", [T("A. Một nhóm sinh vật trông giống nhau.", "A. A group of organisms which look similar."),
          T("B. Một nhóm sinh vật có các đặc điểm giống nhau.", "B. A group of organisms with similar characteristics."),
          T("C. Một nhóm sinh vật có thể giao phối với nhau và sinh ra con hữu thụ (con cũng sinh sản được).", "C. A group of organisms which can interbreed to produce fertile offspring."),
          T("D. Một nhóm sinh vật sống.", "D. A group of living things.")], 2)],
        think: [T("Chó ta và chó Phú Quốc trông rất khác nhau nhưng vẫn cùng một loài — vậy 'trông giống nhau' có đủ không?", "Two dog breeds can look very different yet are one species — so is 'looking similar' enough?"),
          T("Nhà khoa học kiểm tra điều gì: chỉ nhìn bề ngoài, hay xem con của chúng có sinh sản tiếp được không? Nhớ ví dụ sư hổ (liger).", "What do scientists check: looks only, or whether the offspring can themselves breed? Remember the liger.")],
        links: [L(4, "4.3", 7), L(4, "4.3", 8)],
        answer: A("C — một nhóm sinh vật có thể giao phối với nhau và sinh ra con hữu thụ.", "C — a group of organisms which can interbreed to produce fertile offspring.",
          "Bài 4.3, ý 9: loài là một nhóm sinh vật có thể sinh sản với nhau để tạo ra con hữu thụ. Ý 8: sư tử và hổ sinh ra sư hổ nhưng sư hổ bất thụ — nên 'trông giống nhau' (A) hay 'đặc điểm giống nhau' (B) chưa đủ, còn D quá chung; chỉ C nói về con hữu thụ.",
          "Lesson 4.3, idea 9: a species is a group of organisms that can reproduce together to produce fertile offspring. Idea 8: lions and tigers can produce ligers, but ligers are infertile — so 'look similar' (A) or 'similar characteristics' (B) is not enough and D is far too general; only C mentions fertile offspring.") }
    ] },
    { id: "B7", topic: T("Bảy đặc trưng của sinh vật", "Seven characteristics of living organisms"), items: [
      { id: "a", ask: T("Nối mỗi đặc trưng với mô tả của nó.", "Match each characteristic to its description."),
        fields: [["nutrition", 3], ["respiration", 5], ["excretion", 6], ["reproduction", 2], ["growth", 0], ["sensitivity", 1], ["movement", 4]].map(function (p) {
          return mc(p[0], [T("lớn lên", "getting bigger"), T("nhận biết thay đổi của môi trường", "detecting changes in the environment"),
            T("tạo ra cá thể mới cùng loại sinh vật", "making new individuals of the same kind of organism"),
            T("ăn – lấy chất từ môi trường để có năng lượng và lớn lên", "feeding – taking in materials from the environment for energy and growth"),
            T("thay đổi vị trí một phần hay cả cơ thể", "changing the position of part or all of the body"), T("phân giải chất dinh dưỡng để giải phóng năng lượng", "breaking down nutrients to release energy"),
            T("thải bỏ chất thải", "getting rid of waste materials")], p[1]);
        }),
        think: [T("Làm những cặp chắc chắn trước (sinh trưởng, sinh sản), rồi loại dần.", "Do the pairs you are sure of first (growth, reproduction), then eliminate."),
          T("Hô hấp KHÔNG chỉ là 'thở'. Theo bài 4.1, hô hấp xảy ra ở đâu và để làm gì?", "Respiration is NOT just 'breathing'. In lesson 4.1, where does it happen and what is it for?"),
          T("Với dinh dưỡng và bài tiết, hỏi: chất đi VÀO hay đi RA khỏi cơ thể? Tìm mô tả có ý đó.", "For nutrition and excretion ask: do materials go IN or OUT? Find the description with that idea.")],
        links: [L(4, "4.1", 2), L(4, "4.1", 3), L(4, "4.1", 4), L(4, "4.1", 5), L(4, "4.1", 6), L(4, "4.1", 7), L(4, "4.1", 8)],
        answer: A("dinh dưỡng → ăn, lấy chất từ môi trường để có năng lượng và lớn lên; hô hấp → phân giải chất dinh dưỡng để giải phóng năng lượng; bài tiết → thải bỏ chất thải; sinh sản → tạo ra cá thể mới cùng loại; sinh trưởng → lớn lên; cảm ứng → nhận biết thay đổi của môi trường; vận động → thay đổi vị trí một phần hay cả cơ thể.",
          "nutrition → feeding, taking in materials for energy and growth; respiration → breaking down nutrients to release energy; excretion → getting rid of waste materials; reproduction → making new individuals of the same kind; growth → getting bigger; sensitivity → detecting changes in the environment; movement → changing the position of part or all of the body.",
          "Bài 4.1, ý 3–9 định nghĩa từng đặc trưng: dinh dưỡng là lấy thức ăn, sinh trưởng là lớn lên, vận động là thay đổi vị trí cơ thể, cảm ứng là nhận biết thay đổi xung quanh, bài tiết là thải chất thải, sinh sản là sinh con cùng loại, hô hấp là phân giải thức ăn trong tế bào để có năng lượng. Mỗi mô tả trên đề nói lại đúng một ý đó bằng lời khác.",
          "Lesson 4.1, ideas 3–9 define each one: nutrition is taking in food, growth is getting bigger, movement is changing body position, sensitivity is detecting changes around them, excretion is getting rid of waste, reproduction is producing young of the same kind, respiration is breaking food down in cells for energy. Each description on the paper says one of these in other words.") }
    ] },
    { id: "B8", topic: T("Virus", "Viruses"), items: [
      { id: "a", ask: T("Điền ba chỗ trống về virus, chọn từ trong danh sách của đề.", "Fill the three gaps about viruses with words from the list."),
        stim: [{ type: "text", text: T("Đoạn văn trên đề: “Viruses are very ___(1)___. Viruses are not made of ___(2)___. Viruses can only ___(3)___ when they are inside a living cell.” Danh sách từ: big, cells, move, protein, replicate, small — mỗi từ có thể dùng một lần, nhiều lần hoặc không dùng.",
          "The paper's sentences: “Viruses are very ___(1)___. Viruses are not made of ___(2)___. Viruses can only ___(3)___ when they are inside a living cell.” Word list: big, cells, move, protein, replicate, small — each word may be used once, more than once or not at all.") }],
        fields: [mc("1", ["big", "cells", "move", "protein", "replicate", "small"], 5), mc("2", ["big", "cells", "move", "protein", "replicate", "small"], 1),
          mc("3", ["big", "cells", "move", "protein", "replicate", "small"], 4)],
        think: [T("So kích thước virus với một tế bào của em (bài 4.2 ý 1).", "Compare the size of a virus with one of your cells (lesson 4.2 idea 1)."),
          T("Virus có màng tế bào, có tế bào chất không? Vậy virus không được cấu tạo từ cái gì? Lớp vỏ thì khác — đọc kĩ ý 3 và ý 4.", "Does a virus have a cell membrane or cytoplasm? So what is it NOT made of? Its coat is another matter — read ideas 3 and 4 carefully."),
          T("Đọc bài 4.2 ý 7 và ý 9: virus làm gì khi đã vào trong một tế bào sống? Từ nào trong danh sách nói việc đó?", "Read lesson 4.2 ideas 7 and 9: what does a virus do once it is inside a living cell? Which word in the list says that?")],
        links: [L(4, "4.2", 0), L(4, "4.2", 2), L(4, "4.2", 3), L(4, "4.2", 6), L(4, "4.2", 8)],
        answer: A("(1) small — (2) cells — (3) replicate.", "(1) small — (2) cells — (3) replicate.",
          "Bài 4.2, ý 1: virus rất, rất nhỏ → (1) small. Ý 3: virus không có cấu tạo tế bào → (2) cells (không phải protein, vì ý 4 nói vỏ virus làm bằng protein). Ý 7 và ý 9: virus phải vào trong tế bào sống mới tạo bản sao — sự nhân lên (replication) → (3) replicate.",
          "Lesson 4.2, idea 1: viruses are very, very small → (1) small. Idea 3: viruses are not made of cells → (2) cells (not protein: idea 4 says the coat is made of protein). Ideas 7 and 9: a virus must get inside a living cell to make copies — replication → (3) replicate.") }
    ] },
    { id: "B9", topic: T("Khoá phân loại năm động vật có xương sống", "A key for five vertebrates"),
      stim: [{ type: "svg", svg: B9_SVG, caption: T("Khoá phân loại trên đề cho năm động vật có xương sống P, Q, R, S, T.",
        "The paper's key for five vertebrates P, Q, R, S and T.") }], items: [
      { id: "a", ask: T("Sinh vật T thuộc lớp động vật có xương sống nào?", "Which class of vertebrates does organism T belong to?"),
        fields: [mc("", [T("A. lưỡng cư (amphibians)", "A. amphibians"), T("B. chim (birds)", "B. birds"), T("C. cá (fish)", "C. fish"), T("D. bò sát (reptiles)", "D. reptiles")], 0)],
        think: [T("Đi theo khoá từ START tới T. Ghi lại các đặc điểm của T: có chân không? cánh? vảy? lông mao?", "Follow the key from START to T. Write down T's features: legs? wings? scales? fur?"),
          T("So các đặc điểm đó với đặc điểm của năm lớp động vật có xương sống trong mục Mở rộng bài 4.4.", "Compare those features with the five vertebrate classes in the Going further box of lesson 4.4.")],
        links: [L(4, "4.4", 4), X(4, "4.4")],
        answer: A("A — lưỡng cư (amphibians): T có chân, không có cánh, không có vảy, không có lông mao.", "A — amphibians: T has legs, no wings, no scales and no fur.",
          "Bài 4.4, ý 5: bắt đầu từ trên cùng và đi theo đường nối; với T: có chân → không cánh → không vảy → không lông mao. Mở rộng 4.4: chim có cánh, bò sát có da phủ vảy, thú có lông mao, còn lưỡng cư có da trơn ẩm không vảy và con trưởng thành có chân → T là lưỡng cư.",
          "Lesson 4.4, idea 5: start at the top and follow the lines; for T: has legs → no wings → no scales → no fur. Going further 4.4: birds have wings, reptiles have scaly skin, mammals have fur, while amphibians have moist smooth skin without scales and adults have legs → T is an amphibian.") }
    ] },
    { id: "B10", topic: T("Sinh vật phân giải (decomposer)", "Decomposers"), items: [
      { id: "a", ask: T("Sinh vật phân giải là gì?", "What is a decomposer?"),
        think: [T("Nghĩ về quả táo để lâu bị thối: sinh vật nào làm việc đó, và nó lấy thức ăn từ đâu?", "Think of an old apple going rotten: which organism does that, and what does it feed on?"),
          T("Câu trả lời tốt nói được hai điều: nó ăn gì (xác chết, chất thải) và nó làm chúng ra sao.", "A good answer says two things: what it feeds on (dead things, waste) and what it does to them.")],
        links: [L(7, "7.3", 2), L(7, "7.4", 1)],
        answer: A("Sinh vật phân giải là sinh vật (như vi khuẩn, nấm) ăn xác sinh vật chết và chất thải, phân huỷ chúng (làm chúng thối rữa).",
          "A decomposer is an organism (such as a bacterium or fungus) that feeds on dead organisms and waste and breaks them down, making them decay.",
          "Bài 7.3, ý 3: sinh vật làm vật bị phân huỷ là sinh vật phân giải; bài 7.4, ý 2: vi sinh vật phân huỷ xác sinh vật và chất thải động vật. Câu trả lời đủ ý phải nói cả hai điều: nó ăn gì (xác, chất thải) và nó làm gì với chúng (phân huỷ).",
          "Lesson 7.3, idea 3: organisms that make things decay are decomposers; lesson 7.4, idea 2: microorganisms break down dead bodies and animal waste. A full answer says both: what it feeds on (dead things, waste) and what it does to them (breaks them down)."),
        scheme: [P("nêu được nó ăn / sử dụng xác sinh vật chết hoặc chất thải", "states that it feeds on dead organisms or waste", ["dead", "waste", "xác", "chất thải", "chết"]),
          P("nêu được nó phân huỷ chúng / làm chúng thối rữa", "states that it breaks them down / makes them decay", ["break down", "breaks down", "breaking down", "decay", "rot", "phân huỷ", "thối", "rữa"])] },
      { id: "b", ask: T("Kể tên hai loại sinh vật phân giải.", "Name two types of decomposer."),
        distinct: true, groups: [["bacteria", "bacterium", "vi khuẩn"], ["fungi", "fungus", "nấm", "mould", "mold", "nấm mốc", "mushroom", "mushrooms", "yeast"]],
        fields: [txt("1", "bacteria", DEC), txt("2", "bacteria", DEC)],
        think: [T("Bài 7.4 ý 2 kể hai nhóm vi sinh vật phân giải chính: một nhóm đơn bào rất nhỏ; nhóm kia mọc thành những đám sợi trên bánh mì cũ.", "Lesson 7.4 idea 2 names the two main groups: one is tiny and single-celled; the other grows as fluffy patches on old bread.")],
        links: [L(7, "7.4", 1), L(7, "7.1", 1)],
        answer: A("Vi khuẩn (bacteria) và nấm (fungi, ví dụ nấm mốc).", "Bacteria and fungi (for example moulds).",
          "Bài 7.4, ý 2: nấm và vi khuẩn là những sinh vật phân giải quan trọng nhất. Hai câu trả lời phải là hai nhóm khác nhau — 'nấm' và 'nấm mốc' chỉ tính là một.",
          "Lesson 7.4, idea 2: fungi and bacteria are the most important decomposers. The two answers must be two different groups — 'fungi' and 'mould' count as one.") },
      { id: "c", ask: T("Khi ăn chất thải, sinh vật phân giải hô hấp. Chúng tạo ra khí gì?", "Decomposers respire as they feed. Which gas do they make?"),
        fields: [txt("", "carbon dioxide", ["co2", "co₂", "khí cacbonic", "cacbon đioxit", "carbon dioxit"])],
        think: [T("Mọi sinh vật hô hấp đều thải ra cùng một khí — chính là khí em thở ra.", "Every organism that respires gives out the same gas — the one you breathe out.")],
        links: [L(4, "4.1", 6), X(7, "7.4")],
        answer: A("Khí carbon dioxide (CO₂).", "Carbon dioxide (CO₂).",
          "Mở rộng 7.4: giống mọi sinh vật, sinh vật phân giải cũng hô hấp và thải ra khí carbon dioxide (nên đống ủ compost ấm lên). Bài 4.1, ý 7: carbon dioxide là chất thải mà sinh vật bài tiết.",
          "Going further 7.4: like all living things, decomposers respire and give out carbon dioxide (that is why a compost heap gets warm). Lesson 4.1, idea 7: carbon dioxide is a waste that organisms excrete.") },
      { id: "d", ask: T("Nêu một lợi ích của sinh vật phân giải.", "Describe one way decomposers are useful."),
        think: [T("Nếu không có sinh vật phân giải, xác lá và xác động vật sẽ ra sao?", "Without decomposers, what would happen to dead leaves and dead animals?"),
          T("Cây lấy chất dinh dưỡng từ đất — chất đó từ đâu trở về đất?", "Plants take nutrients from the soil — how do those nutrients get back into the soil?")],
        links: [L(7, "7.4", 2), L(7, "7.4", 3), X(7, "7.4")],
        answer: A("Chúng phân huỷ xác và chất thải, trả chất dinh dưỡng về đất để cây lớn lên (ví dụ làm phân compost).",
          "They break down dead organisms and waste and return the nutrients to the soil, so plants can grow (for example in compost).",
          "Bài 7.4, ý 4: xác và chất thải chứa chất dinh dưỡng; sinh vật phân giải trả chúng về đất cho cây lớn lên. Ý 3: không có chúng, xác và phân động vật sẽ chất đống khắp nơi — đó cũng là một lợi ích.",
          "Lesson 7.4, idea 4: dead bodies and waste contain nutrients; decomposers return them to the soil so plants can grow. Idea 3: without them dead things and dung would pile up everywhere — clearing them away is another use."),
        scheme: [P("nêu được trả chất dinh dưỡng về đất / giúp cây lớn / làm phân compost", "states that they return nutrients to the soil / help plants grow / make compost",
            ["nutrient", "nutrients", "compost", "fertilise", "dinh dưỡng", "phân bón", "bón cây"]),
          P("(chấp nhận) nêu được dọn sạch xác sinh vật và chất thải", "(also accept) states that they clear away dead organisms and waste", ["clear", "clean", "remove", "pile", "heaps", "dọn", "chất đống"])] },
      { id: "e", ask: T("Nêu một tác hại của sinh vật phân giải.", "Describe one way decomposers are not useful."),
        think: [T("Nghĩ về thức ăn trong bếp nhà em để lâu ngày, hay đồ gỗ để chỗ ẩm.", "Think of food left too long in your kitchen, or wooden things kept somewhere damp.")],
        links: [L(7, "7.4", 0), L(7, "7.3", 6), X(7, "7.4")],
        answer: A("Chúng làm thức ăn bị thối, hỏng (ví dụ bánh mì bị mốc), hoặc làm mục gỗ của nhà cửa, bàn ghế.",
          "They make food rot and spoil (for example mouldy bread), or they decay the wood of houses and furniture.",
          "Bài 7.4, ý 1: phân huỷ có thể có hại — vi sinh vật làm quả táo thối đã làm hỏng thức ăn. Mở rộng 7.4: chúng còn làm mục gỗ của nhà cửa, bàn ghế, thuyền. Một ví dụ cụ thể như vậy là đủ.",
          "Lesson 7.4, idea 1: decay can be harmful — the microorganisms that make an apple rot have spoiled the food. Going further 7.4: they also decay the wood of houses, furniture and boats. One clear example like this is enough."),
        scheme: [P("nêu được làm thức ăn thối / hỏng / mốc", "states that they make food rot / spoil / go mouldy", ["spoil", "spoils", "rot", "rots", "mouldy", "moldy", "thối", "hỏng", "mốc"]),
          P("(chấp nhận) nêu được làm mục gỗ (nhà, bàn ghế, thuyền)", "(also accept) states that they decay wood (houses, furniture, boats)", ["wood", "wooden", "furniture", "gỗ", "mục"])] }
    ] },
    { id: "B11", topic: T("Chuỗi thức ăn ở đại dương", "An ocean food chain"), stimShows: true,
      stim: [{ type: "svg", svg: B11_SVG, caption: T("Hình trên đề: một phần chuỗi thức ăn ở đại dương.", "The paper's diagram: part of an ocean food chain.") }], items: [
      { id: "a", marks: 1, ask: T("Gọi tên một động vật ăn thực vật trong chuỗi thức ăn của đề.", "Name a herbivore from the food chain on the paper."),
        fields: [txt("", "small fish", ["fish", "cá nhỏ", "small fishes"])],
        think: [T("Động vật ăn thực vật ăn trực tiếp sinh vật sản xuất. Ai là sinh vật sản xuất ở đầu chuỗi này?", "A herbivore eats the producer directly. Who is the producer at the start of this chain?"),
          T("Kiểm tra lại: con vật em chọn có ăn con vật nào khác không?", "Check: does the animal you chose eat any other animal?")],
        links: [L(7, "7.2", 4), L(7, "7.2", 6)],
        answer: A("Cá nhỏ (small fish).", "Small fish.",
          "Bài 7.2, ý 5: sinh vật đầu chuỗi là sinh vật sản xuất (ở đây là sinh vật phù du – plankton); ý 7: động vật ăn thực vật chỉ ăn thực vật. Cá nhỏ ăn ngay sinh vật sản xuất, còn mực và cá voi ăn động vật khác.",
          "Lesson 7.2, idea 5: the first organism in a chain is the producer (here the plankton); idea 7: herbivores eat only plants. The small fish eat the producer directly, while the squid and the whale eat other animals.") },
      { id: "b", marks: 2, ask: T("Thêm chim cánh cụt vào để biến chuỗi thành lưới thức ăn (vẽ trên giấy).", "Add penguins to turn the chain into a food web (draw on the paper)."),
        stim: [{ type: "text", text: T("Đề cho biết: chim cánh cụt (penguins) ăn cá nhỏ. Cá voi (whales) ăn chim cánh cụt. Đề vẽ lại chuỗi plankton → small fish → squid → whale để em vẽ thêm vào.",
          "The paper says: penguins eat small fish. Whales eat penguins. It repeats the chain plankton → small fish → squid → whale for you to add to.") }],
        think: [T("Chim cánh cụt ăn gì? Vẽ mũi tên TỪ thức ăn ĐẾN chim cánh cụt.", "What do penguins eat? Draw an arrow FROM that food TO the penguins."),
          T("Ai ăn chim cánh cụt? Thêm mũi tên thứ hai.", "Who eats penguins? Add the second arrow."),
          T("Kiểm tra lại: mỗi mũi tên phải chỉ từ con bị ăn tới con ăn nó, và chỉ cần viết tên, không cần vẽ hình con vật.", "Check: every arrow points from the eaten to the eater, and names are enough — no need to draw the animals.")],
        links: [L(7, "7.2", 3), L(7, "7.2", 8), X(7, "7.2")],
        answer: A("Viết thêm “penguins” (ví dụ dưới chuỗi), vẽ một mũi tên small fish → penguins và một mũi tên penguins → whale.",
          "Write “penguins” (e.g. below the chain), then draw one arrow small fish → penguins and one arrow penguins → whale.",
          "Bài 7.2, ý 4: mũi tên cho thấy năng lượng truyền từ thức ăn sang con ăn nó. Mở rộng 7.2: thêm một sinh vật ăn (hoặc bị ăn bởi) nhiều loài sẽ nối các chuỗi thành lưới, mũi tên vẫn chỉ từ con bị ăn sang con ăn. Chim cánh cụt ăn cá nhỏ → mũi tên từ cá nhỏ tới chim cánh cụt; cá voi ăn chim cánh cụt → mũi tên từ chim cánh cụt tới cá voi.",
          "Lesson 7.2, idea 4: arrows show energy passing from the food to the animal that eats it. Going further 7.2: adding an organism that eats (or is eaten by) several species links chains into a web, and arrows still point from the eaten to the eater. Penguins eat small fish → arrow from small fish to penguins; whales eat penguins → arrow from penguins to whale."),
        scheme: [P("mũi tên từ cá nhỏ tới chim cánh cụt (đúng chiều)", "arrow from small fish to penguins (right direction)",
            ["fish penguin", "fish to penguin", "fish arrow penguin", "cá nhỏ chim cánh cụt", "cá nhỏ sang chim", "cá nhỏ tới chim"]),
          P("mũi tên từ chim cánh cụt tới cá voi (đúng chiều)", "arrow from penguins to whale (right direction)",
            ["penguin whale", "penguins whale", "penguin to whale", "penguins to whale", "cánh cụt cá voi", "cánh cụt sang cá voi", "cánh cụt tới cá voi"])] }
    ] },
    { id: "B12", topic: T("Lưới thức ăn rừng Amazon", "An Amazon rainforest food web"),
      stim: [{ type: "text", text: T("Yuri tìm được thông tin trên mạng về các sinh vật ở rừng Amazon: Cây tạo ra quả và hạt. Báo đốm (jaguar) ăn heo vòi (tapir). Trăn (boa constrictor) ăn con lười (sloth). Vẹt đuôi dài (macaw), khỉ (monkey), chuột lang agouti, heo vòi và con lười ăn quả và hạt trên cây. Khỉ bị đại bàng (eagle) ăn.",
          "Yuri's information about organisms in the Amazon rainforest: “Trees produce fruit and nuts. Jaguars eat tapirs. Boa constrictors eat sloths. Macaws, monkeys, agoutis, tapirs and sloths eat the fruit and nuts on the trees. Monkeys are eaten by eagles.”") },
        { type: "svg", svg: B12_SVG, caption: T("Lưới thức ăn Yuri đang vẽ trên đề; bốn đường chấm là bốn ô trống.", "Yuri's unfinished food web on the paper; the four dotted lines are the gaps.") }], items: [
      { id: "a", marks: 2, ask: T("Dùng thông tin của Yuri để điền các ô trống trong lưới thức ăn.", "Use Yuri's information to fill the gaps in the food web."),
        think: [T("Mỗi câu thông tin cho một mũi tên. Con nào ăn khỉ? Con nào ăn heo vòi (tapir)? Con nào ăn con lười?", "Each sentence gives one arrow. What eats monkeys? What eats tapirs? What eats sloths?"),
          T("Một ô trống phải có mũi tên đi VÀO từ con mồi của nó. Kiểm tra từng ô theo hướng mũi tên.", "A gap must have arrows coming IN from its prey. Check each gap against the arrow directions.")],
        links: [L(7, "7.2", 8), L(7, "7.2", 3)],
        answer: A("Ô trên bên trái (mũi tên từ monkey đi lên): eagle (đại bàng). Ô cạnh monkey (mũi tên đi lên jaguar): tapir (heo vòi). Ô cạnh macaw bên phải: sloth (con lười). Ô trên bên phải (mũi tên từ ô sloth đi lên): boa constrictor (trăn).",
          "Top-left gap (arrow up from monkey): eagle. Gap next to monkey (arrow up to jaguar): tapir. Gap to the right of macaw: sloth. Top-right gap (arrow up from the sloth gap): boa constrictor.",
          "Bài 7.2, ý 4: mũi tên chỉ từ thức ăn tới con ăn nó; ý 9: nhiều chuỗi nối nhau thành lưới. Mỗi câu của Yuri cho một mũi tên: khỉ bị đại bàng ăn → ô trên khỉ là eagle; báo đốm ăn heo vòi → ô có mũi tên lên jaguar là tapir; trăn ăn con lười → hai ô bên phải nối nhau là sloth (dưới, ăn quả) và boa constrictor (trên).",
          "Lesson 7.2, idea 4: arrows point from the food to the eater; idea 9: linked chains make a web. Each of Yuri's sentences gives one arrow: monkeys are eaten by eagles → the gap above monkey is eagle; jaguars eat tapirs → the gap with an arrow up to jaguar is tapir; boas eat sloths → the two linked gaps on the right are sloth (lower, eats fruit) and boa constrictor (upper)."),
        scheme: [P("eagle ở ô trên khỉ và tapir ở ô dưới jaguar", "eagle above monkey and tapir below jaguar", ["eagle", "tapir", "đại bàng", "heo vòi"]),
          P("sloth ở ô dưới và boa constrictor ở ô trên bên phải", "sloth in the lower right gap and boa constrictor above it", ["sloth", "boa", "con lười", "trăn"])] },
      { id: "b", marks: 1, ask: T("Các mũi tên trong lưới thức ăn cho biết điều gì?", "What do the arrows in the food web show?"),
        think: [T("'Có liên quan với nhau' là chưa đủ. Mũi tên cho biết THỨ GÌ đi từ con bị ăn sang con ăn nó?", "'They are related' is not enough. WHAT passes from the eaten to the eater?"),
          T("Đọc lại bài 7.2 ý 3 và ý 4: thức ăn mang theo thứ gì bắt đầu từ Mặt Trời?", "Re-read lesson 7.2 ideas 3 and 4: food carries something that started in the Sun — what?")],
        links: [L(7, "7.2", 2), L(7, "7.2", 3), X(7, "7.2")],
        answer: A("Mũi tên cho biết năng lượng (trong thức ăn) truyền từ sinh vật bị ăn sang sinh vật ăn nó.",
          "The arrows show the transfer of energy (in food) from the organism that is eaten to the organism that eats it.",
          "Bài 7.2, ý 3–4: năng lượng trong thức ăn bắt đầu từ Mặt Trời; con ăn nhận năng lượng — sự truyền năng lượng, được thể hiện bằng mũi tên. Mở rộng 7.2: trong lưới, mũi tên chỉ hướng năng lượng truyền. Vì vậy 'chúng có liên quan về thức ăn' là chưa đủ: phải nói tới năng lượng và hướng truyền.",
          "Lesson 7.2, ideas 3–4: the energy in food begins in the Sun; an animal that eats gets the energy — energy transfer, shown by the arrows. Going further 7.2: in a web the arrows show the direction energy is transferred. So 'they are linked by food' is not enough: say energy and its direction."),
        scheme: [P("nêu được mũi tên chỉ sự truyền năng lượng (từ con bị ăn sang con ăn)", "states that arrows show energy transfer (from the eaten to the eater)",
          ["energy", "năng lượng"])] },
      { id: "c", marks: 1, ask: T("Lưới thức ăn này có bao nhiêu sinh vật tiêu thụ bậc 1 (primary consumer)?", "How many primary consumers are there in this food web?"),
        fields: [num("", 5)],
        think: [T("Sinh vật tiêu thụ bậc 1 ăn trực tiếp sinh vật sản xuất. Trong lưới này, sinh vật sản xuất là gì?", "Primary consumers eat the producer directly. What is the producer in this web?"),
          T("Đếm mọi con vật có mũi tên đi ra từ sinh vật sản xuất đó (đọc lại cả đoạn thông tin).", "Count every animal with an arrow coming from that producer (re-read the information box too).")],
        links: [L(7, "7.2", 4), L(7, "7.2", 6), X(7, "7.2")],
        answer: A("5 (vẹt đuôi dài, khỉ, agouti, heo vòi, con lười).", "5 (macaw, monkey, agouti, tapir, sloth).",
          "Mở rộng 7.2: sinh vật tiêu thụ bậc 1 ăn sinh vật sản xuất. Ở đây sinh vật sản xuất là cây (quả và hạt); thông tin của Yuri nói năm con ăn quả và hạt: macaw, monkey, agouti, tapir, sloth — kể cả hai con nằm trong ô trống.",
          "Going further 7.2: a primary consumer eats producers. Here the producer is the trees (fruit and nuts); Yuri's information names five animals that eat them: macaw, monkey, agouti, tapir and sloth — including the two in the gaps.") }
    ] }
  ] });
})();

// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2022, 3142_02, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2022_p2_qp.pdf + stage8_2022_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 13–22 (part "b"). Questions 1–12 live in pt8-2022-p2-a.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const YN = [T("Có", "Yes"), T("Không", "No")];
  const VENN = [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2022-p2"; });
  if (!ex) { ex = { id: "pt8-2022-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2022)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2022)");
  ex.note = T("Đề thật của Cambridge: 22 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (thước, thước đo góc); giấy can không bắt buộc.",
    "A real Cambridge paper: 22 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (ruler, protractor); tracing paper optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };

  // Q13: cuboid 110 cm long, 22 cm high, 55 cm deep (front face and top face named)
  const Q13_BOX = SVG0(400, 125) +
    "<rect x='110' y='50' width='200' height='40'/><path d='M110 50 L140 25 H340 L310 50 M340 25 V65 L310 90'/>" +
    tx(225, 42, "Top face", "middle", 11) + tx(210, 74, "Front face", "middle", 11) +
    tx(104, 74, "22 cm", "end") + tx(210, 108, "110 cm", "middle") + tx(330, 88, "55 cm", "start") + tx(395, 120, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q15: three nested rings
  const Q15_VENN = SVG0(400, 235) +
    "<ellipse cx='200' cy='117' rx='190' ry='110'/><ellipse cx='200' cy='147' rx='148' ry='80'/><ellipse cx='200' cy='178' rx='100' ry='44'/>" +
    tx(200, 32, "Rational numbers", "middle") + tx(200, 88, "Integers", "middle") + tx(200, 160, "Natural numbers", "middle") + "</svg>";

  // Q16: line F–D–C–B slopes down at 56° to the horizontal; DE and CA are horizontal, EAB is vertical (right angles at E and A)
  const Q16_FIG = SVG0(320, 275) +
    "<path d='M68.1 27.8 L221.8 255.8 M110 90 H221.8 V255.8 M177.5 190 H221.8'/>" +
    "<path d='M213.8 90 V98 H221.8 M213.8 190 V198 H221.8' stroke-width='1'/>" +
    "<path d='M134 90 A24 24 0 0 0 96.6 70.1' stroke-width='1'/>" + tx(130, 62, "124°", "middle", 11) +
    "<path d='M197.5 190 A20 20 0 0 1 188.6 206.6' stroke-width='1'/>" + tx(205, 210, "f°", "middle", 11, true) +
    tx(62, 24, "F", "end", 14, true) + tx(102, 96, "D", "end", 14, true) + tx(228, 94, "E", "start", 14, true) +
    tx(170, 194, "C", "end", 14, true) + tx(228, 194, "A", "start", 14, true) + tx(222, 272, "B", "middle", 14, true) +
    tx(315, 140, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q18: star rating bars (people: 5★ 34, 4★ 6, 3★ 9, 2★ 5, 1★ 15)
  const Q18_BARS = (function () {
    const n = [34, 6, 9, 5, 15];
    let s = SVG0(340, 150) + tx(232, 20, "Number of people", "start", 11);
    n.forEach(function (c, i) {
      const y = 30 + 22 * i;
      s += tx(70, y + 12, (5 - i) + " star", "end", 12) + "<rect x='80' y='" + y + "' width='165' height='14'/>" +
        "<rect x='80' y='" + y + "' width='" + (165 * c / 69).toFixed(1) + "' height='14' fill='currentColor' fill-opacity='0.3' stroke='none'/>" +
        tx(270, y + 12, String(c), "end", 12);
    });
    return s + "</svg>";
  })();

  // Q19: grid 0–10 by 0–7 (1 unit = 30 px, origin at 40,255); parallelogram A(1,2) B(4,2) C(5,3) D(2,3)
  const G = function (x, y) { return (40 + 30 * x) + "," + (255 - 30 * y); };
  const Q19_GRID = (function () {
    let s = SVG0(380, 285) + "<g stroke-width='0.6' stroke-dasharray='3 3' stroke-opacity='0.5'>";
    for (let x = 1; x <= 10; x++) s += "<path d='M" + (40 + 30 * x) + " 255 V45'/>";
    for (let y = 1; y <= 7; y++) s += "<path d='M40 " + (255 - 30 * y) + " H340'/>";
    s += "</g><path d='M40 255 H362 M40 255 V28'/><path d='M356 251 L364 255 L356 259 Z M36 34 L40 26 L44 34 Z' fill='currentColor'/>";
    for (let x = 0; x <= 10; x++) s += tx(40 + 30 * x, 272, String(x), "middle", 11);
    for (let y = 1; y <= 7; y++) s += tx(33, 259 - 30 * y, String(y), "end", 11);
    s += tx(370, 260, "x", "start", 12, true) + tx(46, 26, "y", "start", 12, true);
    s += "<polygon points='" + [G(1, 2), G(4, 2), G(5, 3), G(2, 3)].join(" ") + "' stroke-width='2'/>";
    s += tx(64, 208, "A", "end", 13, true) + tx(160, 208, "B", "middle", 13, true) + tx(196, 160, "C", "start", 13, true) + tx(98, 160, "D", "middle", 13, true);
    return s + "</svg>";
  })();

  // Q19(b): square EFGH (H top-left, G top-right, E bottom-left, F bottom-right)
  const Q19_SQ = SVG0(260, 125) + "<rect x='90' y='20' width='80' height='80'/>" +
    tx(84, 18, "H", "end", 13, true) + tx(176, 18, "G", "start", 13, true) + tx(84, 114, "E", "end", 13, true) + tx(176, 114, "F", "start", 13, true) +
    tx(255, 120, "NOT TO SCALE", "end", 10) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–22", "Questions 13–22"), questions: [
    { id: "Q13", topic: T("Sơn hình hộp chữ nhật; vẽ hình khai triển theo tỉ lệ", "Painting a cuboid; a scale drawing of its net"),
      stim: [TXT("Oliver có một hình hộp chữ nhật (cuboid) dài 110 cm, cao 22 cm, sâu 55 cm.", "Oliver has a cuboid 110 cm long, 22 cm high and 55 cm deep."),
        SVG(Q13_BOX, "Hình hộp 110 cm × 22 cm × 55 cm, có ghi mặt trên và mặt trước (không đúng tỉ lệ)", "Cuboid 110 cm by 22 cm by 55 cm, with the top face and front face named (not to scale)")],
      items: [
        { id: "a", marks: 3, ask: T("Oliver muốn sơn cả 6 mặt. Cứ 2000 cm² cần 65 ml sơn. Sơn bán theo hộp 0.5 lít. Chứng tỏ rằng cậu phải mua 2 hộp sơn.",
          "Oliver wants to paint all six faces. He uses 65 ml of paint for every 2000 cm². Paint is sold in 0.5 litre tins. Show that he needs to buy 2 tins."),
          think: [T("Hình hộp có ba cặp mặt bằng nhau. Mỗi cặp có kích thước nào? Tính diện tích toàn phần trước.", "A cuboid has three pairs of equal faces. What are the sizes of each pair? Work out the total surface area first."),
            T("Diện tích chứa bao nhiêu lần 2000 cm²? Từ đó cần bao nhiêu ml sơn?", "How many lots of 2000 cm² are in that area? So how many ml of paint?"),
            T("Đổi 0.5 lít ra ml rồi so sánh: một hộp có đủ không? Hai hộp thì sao? Phải viết rõ từng bước.", "Change 0.5 litres to ml and compare: is one tin enough? Are two? Every step must be written down.")],
          links: [L(15, 4, 0), L(8, 3, 0), L(4, 1, 3)],
          scheme: [P("Diện tích toàn phần: 2 × (22 × 55 + 55 × 110 + 22 × 110) = 19360 cm²", "Surface area: 2 × (22 × 55 + 55 × 110 + 22 × 110) = 19360 cm²",
            ["19360", "19 360", "surface area", "diện tích toàn phần", "22 × 55", "55 × 110", "22 × 110"]),
            P("Lượng sơn: 19360 × 65 ÷ 2000 = 629.2 ml", "Paint needed: 19360 × 65 ÷ 2000 = 629.2 ml", ["629.2", "629,2", "65", "2000"]),
            P("Kết luận: 0.5 l = 500 ml; 629.2 ml > 500 ml nên 1 hộp không đủ, 2 hộp = 1000 ml là đủ (hay 629.2 ÷ 500 = 1.26 → 2 hộp)",
              "Conclusion: 0.5 l = 500 ml; 629.2 ml > 500 ml so 1 tin is not enough, 2 tins = 1000 ml is enough (or 629.2 ÷ 500 = 1.26 → 2 tins)",
              ["500", "1000", "1.2", "1,2", "not enough", "không đủ", "2 tins", "2 hộp"])],
          answer: A("Diện tích: 2 × (1210 + 6050 + 2420) = 2 × 9680 = 19360 cm². Sơn: 19360 × 65 ÷ 2000 = 629.2 ml. Một hộp 0.5 l = 500 ml < 629.2 ml nên chưa đủ; 2 hộp = 1000 ml là đủ. Vậy cần 2 hộp.",
            "Area: 2 × (1210 + 6050 + 2420) = 2 × 9680 = 19360 cm². Paint: 19360 × 65 ÷ 2000 = 629.2 ml. One tin of 0.5 l = 500 ml < 629.2 ml, not enough; 2 tins = 1000 ml is enough. So he needs 2 tins.",
            "Bài 15.4, ý 1: diện tích toàn phần = tổng diện tích mọi mặt (vẽ hình khai triển để không sót). Bài 8.3, ý 1: hình hộp có 6 mặt. Bài 4.1, ý 4: 1000 ml = 1 l. Mark scheme: phải có bài làm; chỉ viết 629.2 ml không được điểm cách làm; 19360 đúng được 1 điểm.",
            "Lesson 15.4, idea 1: surface area = the total of all the faces (draw the net so none is missed). Lesson 8.3, idea 1: a cuboid has 6 faces. Lesson 4.1, idea 4: 1000 ml = 1 l. Mark scheme: working must be shown; 629.2 ml alone does not imply the method; a correct 19360 earns 1 mark.") },
        { id: "b", marks: 1, ask: T("Oliver vẽ hình khai triển (net) của hình hộp bằng bản vẽ tỉ lệ (scale drawing). Tìm kích thước cậu vẽ cho MẶT TRÊN.",
          "Oliver makes a 2D scale drawing of the net of the cuboid. Work out the size he draws the TOP face."),
          stim: [TXT("Trong bản vẽ, mặt trước (110 cm × 22 cm) được vẽ thành hình chữ nhật 5.5 cm × 1.1 cm.", "In his drawing the front face (110 cm by 22 cm) is drawn as a rectangle 5.5 cm by 1.1 cm.")],
          think: [T("Chiều 22 cm thật được vẽ thành bao nhiêu cm? Vậy mọi độ dài bị chia cho mấy?", "The real 22 cm is drawn as how many cm? So every length is divided by what?"),
            T("Mặt trên có hai cạnh thật nào? Chia cả hai cho cùng một số.", "Which two real lengths does the top face have? Divide both by the same number.")],
          links: [L(8, 3, 3), L(14, 6, 0)], fields: [num("Cạnh dài / Longer side", 5.5, 0, "cm"), num("Cạnh ngắn / Shorter side", 2.75, 0, "cm")],
          answer: A("22 ÷ 1.1 = 20 (và 110 ÷ 5.5 = 20), nên bản vẽ nhỏ đi 20 lần. Mặt trên thật 110 cm × 55 cm → vẽ 110 ÷ 20 = 5.5 cm và 55 ÷ 20 = 2.75 cm.",
            "22 ÷ 1.1 = 20 (and 110 ÷ 5.5 = 20), so the drawing is 20 times smaller. The real top face is 110 cm by 55 cm → drawn as 110 ÷ 20 = 5.5 cm by 55 ÷ 20 = 2.75 cm.",
            "Bài 8.3, ý 4: vẽ theo tỉ lệ – chia mọi kích thước thật cho cùng một số (ở đây tỉ lệ 1 : 20). Bài 14.6, ý 1: mọi độ dài cùng nhân (hay chia) một hệ số. Cần cả hai số, theo thứ tự nào cũng được.",
            "Lesson 8.3, idea 4: scale drawing – divide every real length by the same number (here a scale of 1 : 20). Lesson 14.6, idea 1: every length is multiplied (or divided) by one factor. Both numbers are needed, in either order.") },
      ] },
    { id: "Q14", topic: T("Dãy số với quy luật cộng một hỗn số", "A sequence that adds a mixed number"), items: [
      { id: "a", marks: 1, ask: T("Một dãy số (sequence) có quy luật từ số hạng này sang số hạng kế (term-to-term rule) là \"cộng 1½\". Số hạng thứ 4 là 7. Tìm số hạng thứ 8.",
        "A sequence has the term-to-term rule \"add 1½\". The 4th term is 7. Find the 8th term."),
        think: [T("Từ số hạng thứ 4 đến số hạng thứ 8 phải cộng bao nhiêu lần?", "How many times do you add on going from the 4th term to the 8th term?"),
          T("Cẩn thận: đừng nhân đôi số hạng thứ 4 chỉ vì 8 = 2 × 4.", "Careful: do not just double the 4th term because 8 = 2 × 4.")],
        links: [L(9, 1, 1), L(9, 1, 2), L(9, 1, 4)], fields: [num("Số hạng thứ 8 / 8th term", 13)],
        answer: A("Số hạng thứ 5, 6, 7, 8: 8.5 ; 10 ; 11.5 ; 13. Hay 7 + 4 × 1.5 = 13",
          "Terms 5, 6, 7, 8: 8.5 ; 10 ; 11.5 ; 13. Or 7 + 4 × 1.5 = 13",
          "Bài 9.1, ý 2: quy luật có thể cộng một phân số. Ý 3: biết một số hạng và quy luật thì tính lần lượt. Ý 5: dãy cộng đều không \"gấp đôi\" – số hạng thứ 8 không bằng 2 × 7.",
          "Lesson 9.1, idea 2: a rule can add a fraction. Idea 3: from one term and the rule, work out the terms one by one. Idea 5: a linear sequence does not \"double\" – the 8th term is not 2 × 7.") },
    ] },
    { id: "Q15", topic: T("Biểu đồ Venn các tập số", "A Venn diagram of number sets"),
      stim: [SVG(Q15_VENN, "Ba vòng lồng nhau: số hữu tỉ (ngoài cùng) chứa số nguyên, số nguyên chứa số tự nhiên (trong cùng)",
        "Three nested rings: rational numbers (outer) contain integers, which contain natural numbers (inner)"),
        TXT("Các số cần xếp vào biểu đồ Venn: −3 ; 0.32 ; 7 ; 192.7 ; 1/5 ; 350", "Numbers to place on the Venn diagram: −3 ; 0.32 ; 7 ; 192.7 ; 1/5 ; 350")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi số nằm ở vùng nào của biểu đồ? Chọn vùng NHỎ nhất chứa số đó.", "Where does each number go on the diagram? Choose the SMALLEST region that holds it."),
          think: [T("Số tự nhiên: 0, 1, 2, 3, … Số nguyên (integer): thêm cả số nguyên âm. Số hữu tỉ (rational number): viết được dưới dạng phân số.", "Natural numbers: 0, 1, 2, 3, … Integers: the negative whole numbers too. Rational numbers: can be written as a fraction."),
            T("Một số thập phân như 0.32 có viết được thành phân số không? Nó có phải số nguyên không?", "Can a decimal like 0.32 be written as a fraction? Is it a whole number?")],
          links: [L(1, 3, 4), L(7, 1, 0)],
          fields: [mc("−3", VENN, 1), mc("0.32", VENN, 2), mc("7", VENN, 0), mc("192.7", VENN, 2), mc("1/5", VENN, 2), mc("350", VENN, 0)],
          answer: A("Vòng trong cùng (tự nhiên): 7 và 350. Vòng số nguyên, ngoài vòng tự nhiên: −3. Vòng số hữu tỉ, ngoài vòng số nguyên: 0.32 = 32/100, 192.7 = 1927/10 và 1/5.",
            "Inner ring (natural): 7 and 350. Integer ring, outside the natural ring: −3. Rational ring, outside the integers: 0.32 = 32/100, 192.7 = 1927/10 and 1/5.",
            "Bài 1.3, ý 5: số tự nhiên 0, 1, 2, …; số nguyên có thêm số âm; số hữu tỉ viết được dạng phân số. Bài 7.1, ý 1: phân số ↔ số thập phân. Mark scheme: đúng 3 số được 1 điểm, đúng cả 6 được 2 điểm.",
            "Lesson 1.3, idea 5: natural numbers 0, 1, 2, …; integers add the negatives; rational numbers can be written as fractions. Lesson 7.1, idea 1: fractions ↔ decimals. Mark scheme: 3 numbers right earn 1 mark, all 6 earn 2.") },
      ] },
    { id: "Q16", topic: T("Tính góc với đường song song, có lý do", "Working out an angle with parallel lines, giving reasons"),
      stim: [TXT("Hình có hai tam giác vuông (right-angled triangle) ABC và EBD, và đường thẳng BCDF. Góc vuông ở E và ở A; góc FDE = 124°.",
        "The diagram shows two right-angled triangles ABC and EBD and a straight line BCDF. The right angles are at E and at A; angle FDE = 124°."),
        SVG(Q16_FIG, "Đường thẳng F–D–C–B; DE và CA nằm ngang, E–A–B thẳng đứng; góc FDE = 124°, góc f ở C giữa CA và CB (không đúng tỉ lệ)",
          "Straight line F–D–C–B; DE and CA are horizontal, E–A–B is vertical; angle FDE = 124°, angle f at C between CA and CB (not to scale)")],
      items: [
        { id: "a", marks: 3, ask: T("Tính góc f. Nêu lý do hình học cho TỪNG bước.", "Work out the size of angle f. Give a geometrical reason for EACH step."),
          think: [T("Tại D, góc 124° và góc EDC nằm cạnh nhau trên đường thẳng FB. Tổng của chúng là bao nhiêu?", "At D, the 124° angle and angle EDC sit side by side on the straight line FB. What do they add up to?"),
            T("DE và CA đều vuông góc với EB – vậy chúng có quan hệ gì với nhau?", "DE and CA are both perpendicular to EB – so how are they related?"),
            T("Góc EDC và góc f nằm ở cùng vị trí tại hai giao điểm (hình chữ F). Đó là loại góc gì?", "Angle EDC and angle f are in the same position at two crossings (an F shape). What kind of angles are they?")],
          links: [L(5, 1, 0), L(5, 1, 1), L(5, 1, 4)],
          scheme: [P("f = 56°", "f = 56°", ["56"]),
            P("Góc EDC = 180° − 124° = 56° vì các góc trên một đường thẳng có tổng 180° (kề bù)", "Angle EDC = 180° − 124° = 56° because angles on a straight line add up to 180°",
              ["straight line", "đường thẳng", "180", "kề bù"]),
            P("f = góc EDC vì là hai góc đồng vị (DE song song CA)", "f = angle EDC because they are corresponding angles (DE is parallel to CA)",
              ["corresponding", "đồng vị", "parallel", "song song"])],
          answer: A("Góc EDC = 180° − 124° = 56° (các góc trên một đường thẳng cộng lại bằng 180°). DE // CA (cùng vuông góc với EB), nên f = góc EDC = 56° (góc đồng vị). Cách khác: góc ACD = 124° (đồng vị với góc EDF), rồi f = 180° − 124° = 56° (góc trên một đường thẳng).",
            "Angle EDC = 180° − 124° = 56° (angles on a straight line add up to 180°). DE is parallel to CA (both perpendicular to EB), so f = angle EDC = 56° (corresponding angles). Another way: angle ACD = 124° (corresponding to angle EDF), then f = 180° − 124° = 56° (angles on a straight line).",
            "Bài 5.1, ý 1: hai góc kề nhau trên một đường thẳng cộng lại bằng 180°. Ý 2: góc đồng vị (hình chữ F) bằng nhau. Ý 5: mỗi bước phải nêu lý do. Mark scheme: 1 điểm cho f = 56, 1 điểm cho mỗi lý do.",
            "Lesson 5.1, idea 1: angles side by side on a straight line add up to 180°. Idea 2: corresponding angles (F shape) are equal. Idea 5: every step needs a reason. Mark scheme: 1 mark for f = 56, 1 mark for each reason.") },
      ] },
    { id: "Q17", topic: T("Đổi chủ thể của công thức", "Changing the subject of a formula"), items: [
      { id: "a", marks: 2, ask: T("Đổi chủ thể (subject) của công thức t = 5(m − 3) thành m.", "Make m the subject of the formula t = 5(m − 3)."),
        think: [T("Với m, việc gì làm trước: trừ 3 hay nhân 5? Để gỡ ra, làm phép tính ngược theo thứ tự ngược lại.", "What happens to m first: subtract 3 or multiply by 5? To undo, use the inverse operations in reverse order."),
          T("Bước đầu tiên: làm gì với cả hai vế để bỏ số 5 bên ngoài ngoặc? (Hoặc mở ngoặc trước cũng được.)", "First step: what do you do to both sides to remove the 5 outside the bracket? (Expanding the bracket first also works.)")],
        links: [L(2, 2, 3), L(2, 5, 1), L(2, 3, 0)],
        fields: [txt("m =", "t/5+3", ["3+t/5", "(t+15)/5", "(15+t)/5", "m=t/5+3", "m=(t+15)/5", "0.2t+3", "t÷5+3"])],
        answer: A("Chia hai vế cho 5: t/5 = m − 3 ; cộng 3: m = t/5 + 3 (hoặc mở ngoặc: t = 5m − 15 → t + 15 = 5m → m = (t + 15)/5 )",
          "Divide both sides by 5: t/5 = m − 3 ; add 3: m = t/5 + 3 (or expand: t = 5m − 15 → t + 15 = 5m → m = (t + 15)/5 )",
          "Bài 2.2, ý 4: đổi chủ thể bằng phép toán ngược, làm cùng một việc ở hai vế. Bài 2.5, ý 2: phép tính ngược làm ở cả hai vế. Mark scheme: 1 điểm cho t/5 = m − 3 hoặc t + 15 = 5m.",
          "Lesson 2.2, idea 4: change the subject with inverse operations, doing the same to both sides. Lesson 2.5, idea 2: inverse operations on both sides. Mark scheme: 1 mark for t/5 = m − 3 or t + 15 = 5m.") },
    ] },
    { id: "Q18", topic: T("Chọn số trung bình cho đánh giá sao", "Choosing an average for star ratings"),
      stim: [TXT("Lily bán đồ chơi trên mạng. Một món đồ chơi được 69 người chấm sao: 5 sao: 34 người ; 4 sao: 6 ; 3 sao: 9 ; 2 sao: 5 ; 1 sao: 15. Dùng số trung bình cộng (mean) thì được 3.6 sao.",
        "Lily sells toys online. One toy is rated by 69 people: 5 star: 34 people ; 4 star: 6 ; 3 star: 9 ; 2 star: 5 ; 1 star: 15. Using the mean, the average is 3.6 stars."),
        SVG(Q18_BARS, "Số người chấm 5, 4, 3, 2, 1 sao: 34, 6, 9, 5, 15", "Number of people giving 5, 4, 3, 2, 1 stars: 34, 6, 9, 5, 15")],
      items: [
        { id: "a", marks: 2, ask: T("Lily muốn dùng một loại số trung bình cho giá trị LỚN HƠN 3.6 sao. Loại trung bình nào cho giá trị lớn nhất, và giá trị đó là bao nhiêu? Một loại trung bình KHÁC cũng lớn hơn 3.6 là gì, giá trị bao nhiêu?",
          "Lily wants to use an average that gives more than 3.6 stars. Which average gives the HIGHEST value, and what is it? Which DIFFERENT average could she also use, and what is its value?"),
          think: [T("Ngoài trung bình cộng, còn hai loại \"số trung bình\" nào nữa? Mỗi loại tìm thế nào?", "Apart from the mean, which two other kinds of average are there? How do you find each one?"),
            T("Số sao nào được NHIỀU người chọn nhất?", "Which number of stars was chosen by the MOST people?"),
            T("Xếp 69 người theo số sao từ thấp đến cao: người đứng ở vị trí thứ 35 chấm mấy sao?", "Line up the 69 people from fewest stars to most: how many stars did person number 35 give?")],
          links: [L(16, 6, 0), L(16, 3, 3), L(16, 6, 4)],
          fields: [txt("Trung bình cao nhất / Highest average", "mode", ["giá trị mốt", "modal value"]), num("Giá trị / Value", 5, 0, "★"),
            txt("Một trung bình khác / A different average", "median", ["trung vị", "giá trị trung vị"]), num("Giá trị / Value", 4, 0, "★")],
          answer: A("Mode (giá trị mốt) = 5 sao (34 người chọn, nhiều nhất). Median (trung vị): 69 người nên lấy người thứ 35; 1 sao: người 1–15, 2 sao: 16–20, 3 sao: 21–29, 4 sao: 30–35, vậy trung vị = 4 sao. Cả hai đều lớn hơn 3.6.",
            "Mode = 5 stars (chosen by 34 people, the most). Median: 69 people so take person 35; 1 star: people 1–15, 2 stars: 16–20, 3 stars: 21–29, 4 stars: 30–35, so the median = 4 stars. Both are more than 3.6.",
            "Bài 16.6, ý 1: ba loại trung bình – trung bình cộng, trung vị (giá trị giữa), mốt (xuất hiện nhiều nhất). Bài 16.3, ý 4: trung vị là giá trị ở giữa khi đếm theo thứ tự. Mark scheme: đúng một cặp (tên + giá trị) được 1 điểm; viết ngược thứ tự chỉ được 1 điểm.",
            "Lesson 16.6, idea 1: three averages – mean, median (the middle value), mode (the most common). Lesson 16.3, idea 4: the median is the middle value when counted in order. Mark scheme: one correct pair (name + value) earns 1 mark; the two the wrong way round earn only 1 mark.") },
      ] },
    { id: "Q19", topic: T("Phóng to và tịnh tiến trên lưới tọa độ", "Enlargement and translation on a grid"),
      items: [
        { id: "a", marks: 2, ask: T("Hình bình hành (parallelogram) ABCD có A(1, 2), B(4, 2), C(5, 3), D(2, 3). Vẽ ảnh của ABCD qua phép phóng to (enlargement) tâm (1, 0), hệ số tỉ lệ 2.",
          "Parallelogram ABCD has A(1, 2), B(4, 2), C(5, 3), D(2, 3). Draw the enlargement of ABCD with centre of enlargement (1, 0) and scale factor 2."),
          stim: [SVG(Q19_GRID, "Lưới x từ 0 đến 10, y từ 0 đến 7, với hình bình hành A(1, 2), B(4, 2), C(5, 3), D(2, 3)", "Grid with x from 0 to 10 and y from 0 to 7, showing parallelogram A(1, 2), B(4, 2), C(5, 3), D(2, 3)")],
          think: [T("Từ tâm (1, 0) đến A phải đi sang bao nhiêu, lên bao nhiêu? Với hệ số 2 thì ảnh A' ở đâu?", "From the centre (1, 0) to A, how far across and how far up? With scale factor 2, where is A'?"),
            T("Làm tương tự cho B, C, D: luôn đo TỪ TÂM, không phải từ gốc tọa độ (0, 0).", "Do the same for B, C and D: always measure FROM THE CENTRE, not from the origin (0, 0)."),
            T("Kiểm tra: mỗi cạnh của ảnh phải dài gấp đôi cạnh tương ứng.", "Check: each side of the image must be twice as long as the matching side.")],
          links: [L(14, 6, 1), L(14, 6, 2), L(14, 6, 0)],
          scheme: [P("Ảnh là hình bình hành có mọi cạnh gấp đôi (hệ số 2), ví dụ cạnh đáy dài 6 ô", "The image is a parallelogram with every side doubled (scale factor 2), e.g. the base is 6 squares long",
            ["scale factor 2", "hệ số 2", "double", "gấp đôi", "6 squares", "6 ô"]),
            P("Đúng vị trí với tâm (1, 0): các đỉnh (1, 4), (7, 4), (9, 6), (3, 6)", "In the right place from centre (1, 0): vertices (1, 4), (7, 4), (9, 6), (3, 6)",
              ["(1, 4)", "(7, 4)", "(9, 6)", "(3, 6)", "1,4", "7,4", "9,6", "3,6"])],
          answer: A("Từ tâm (1, 0): A đi (0, 2) → A' = (1, 0) + 2 × (0, 2) = (1, 4) ; B đi (3, 2) → B' = (7, 4) ; C đi (4, 3) → C' = (9, 6) ; D đi (1, 3) → D' = (3, 6). Nối (1, 4), (7, 4), (9, 6), (3, 6).",
            "From the centre (1, 0): A is (0, 2) away → A' = (1, 0) + 2 × (0, 2) = (1, 4) ; B is (3, 2) away → B' = (7, 4) ; C is (4, 3) away → C' = (9, 6) ; D is (1, 3) away → D' = (3, 6). Join (1, 4), (7, 4), (9, 6), (3, 6).",
            "Bài 14.6, ý 2: khoảng cách từ tâm đến ảnh bằng k lần khoảng cách từ tâm đến vật. Ý 3: với tâm C, lấy vectơ từ C tới điểm, nhân k rồi cộng vào C. Mark scheme: hệ số 2 đúng nhưng sai tâm được 1 điểm.",
            "Lesson 14.6, idea 2: the image is k times as far from the centre as the object. Idea 3: with centre C, take the vector from C to the point, multiply by k, add it back to C. Mark scheme: scale factor 2 with the wrong centre earns 1 mark.") },
        { id: "b", marks: 1, ask: T("Hình vuông EFGH được vẽ trên lưới với E ở (17, 30) và H ở (17, 33). Sau đó EFGH được tịnh tiến (translation) 3 ô sang phải và 4 ô lên trên. Với mỗi cặp tọa độ (coordinates), nó có phải là một đỉnh (vertices) của hình vuông SAU khi tịnh tiến không? (Đề yêu cầu khoanh đúng hai cặp.)",
          "Square EFGH is drawn on a grid with E at (17, 30) and H at (17, 33). EFGH is then translated 3 right and 4 up. For each pair of coordinates: is it one of the vertices of the square AFTER the translation? (The paper asks you to ring exactly two.)"),
          stim: [SVG(Q19_SQ, "Hình vuông EFGH: H ở trên E, F bên phải E, G ở trên F (không đúng tỉ lệ)", "Square EFGH: H above E, F to the right of E, G above F (not to scale)")],
          think: [T("EH dài bao nhiêu? Hình vuông nên mọi cạnh bằng nhau – từ đó tìm tọa độ F và G.", "How long is EH? It is a square, so all sides are equal – use that to find F and G."),
            T("Sang phải 3: cộng vào x; lên 4: cộng vào y. Làm với cả bốn đỉnh rồi so với danh sách.", "3 right: add to x; 4 up: add to y. Do it for all four vertices, then compare with the list.")],
          links: [L(14, 3, 1), L(14, 3, 3)],
          fields: [mc("(20, 34)", YN, 0), mc("(17, 34)", YN, 1), mc("(23, 37)", YN, 0), mc("(17, 37)", YN, 1), mc("(23, 40)", YN, 1), mc("(20, 40)", YN, 1)],
          answer: A("Cạnh 33 − 30 = 3 nên F(20, 30), G(20, 33). Sau khi tịnh tiến: E'(20, 34), F'(23, 34), G'(23, 37), H'(20, 37). Có trong danh sách: (20, 34) và (23, 37).",
            "Side 33 − 30 = 3, so F(20, 30), G(20, 33). After the translation: E'(20, 34), F'(23, 34), G'(23, 37), H'(20, 37). In the list: (20, 34) and (23, 37).",
            "Bài 14.3, ý 2: sang phải thì x tăng, lên trên thì y tăng. Ý 4: cộng từng tọa độ (x, y) + (3, 4). Phải đúng cả hai cặp mới được điểm.",
            "Lesson 14.3, idea 2: moving right increases x, moving up increases y. Idea 4: add to each coordinate, (x, y) + (3, 4). Both pairs must be right for the mark.") },
      ] },
    { id: "Q20", topic: T("Biểu đồ thân và lá: so sánh hai lớp", "Stem-and-leaf diagram: comparing two classes"),
      stim: [TXT("Học sinh lớp P và lớp Q giải một câu đố; thời gian (giây) của mỗi bạn được ghi lại. Biểu đồ thân và lá (stem-and-leaf) cho kết quả của lớp P.",
        "Students in Class P and Class Q solve a puzzle; each student's time in seconds is recorded. The stem-and-leaf diagram shows Class P's results."),
        { type: "table", caption: T("Lớp P. Khóa: 4 | 2 nghĩa là 42 giây", "Class P. Key: 4 | 2 means 42 seconds"), head: [T("Thân", "Stem"), T("Lá", "Leaf")],
          rows: [["1", "3 4 6 7"], ["2", "0 5 5 7 9"], ["3", "1 5 6 7"], ["4", "2 8 8"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Điền: thời gian ngắn nhất của lớp P; thời gian dài nhất của lớp P; bao nhiêu phần trăm thời gian của lớp P dài hơn 36 giây.",
          "Fill in: the shortest time for Class P; the longest time for Class P; what percentage of Class P's times are longer than 36 seconds."),
          think: [T("Dùng khóa để đọc: thân là hàng chục, lá là hàng đơn vị. Giá trị nhỏ nhất ở đâu, lớn nhất ở đâu?", "Use the key: the stem is the tens, the leaf is the units. Where is the smallest value, and the largest?"),
            T("Đếm tổng số lá (số học sinh). Có bao nhiêu giá trị LỚN HƠN 36 (không tính 36)?", "Count all the leaves (the number of students). How many values are MORE than 36 (not 36 itself)?"),
            T("Phần trăm = (số giá trị thỏa mãn ÷ tổng số) × 100.", "Percentage = (values that fit ÷ total) × 100.")],
          links: [L(16, 3, 0), L(16, 3, 2), X(7, 2)],
          fields: [num("Ngắn nhất / Shortest", 13, 0, "s"), num("Dài nhất / Longest", 48, 0, "s"), num("%", 25, 0, "%")],
          answer: A("Ngắn nhất 1 | 3 = 13 giây ; dài nhất 4 | 8 = 48 giây ; có 16 giá trị, lớn hơn 36 là 37, 42, 48, 48 (4 giá trị): 4/16 = 25 %.",
            "Shortest 1 | 3 = 13 seconds ; longest 4 | 8 = 48 seconds ; there are 16 values, and those over 36 are 37, 42, 48, 48 (4 values): 4/16 = 25 %.",
            "Bài 16.3, ý 1: thân hàng chục, lá hàng đơn vị, đọc theo khóa. Ý 3: biểu đồ giữ mọi giá trị nên đếm được. Mở rộng 7.2: đổi phân số sang phần trăm (nhân 100%). Mark scheme: đúng 2 ô được 1 điểm, đúng cả 3 được 2 điểm.",
            "Lesson 16.3, idea 1: stem = tens, leaf = units, read with the key. Idea 3: the diagram keeps every value, so you can count. Going further 7.2: a fraction to a percentage (× 100%). Mark scheme: 2 boxes right earn 1 mark, all 3 earn 2.") },
        { id: "b", marks: 1, ask: T("Thời gian của lớp P đồng đều (consistent) hơn lớp Q. Viết một giá trị có thể có của khoảng biến thiên (range) thời gian lớp Q.",
          "Class P's times are more consistent than Class Q's. Write a possible value for the range of times for Class Q."),
          think: [T("Khoảng biến thiên đo độ trải rộng: lớn nhất trừ nhỏ nhất. Tính khoảng biến thiên của lớp P trước.", "The range measures spread: largest minus smallest. Work out Class P's range first."),
            T("\"Đồng đều hơn\" nghĩa là khoảng biến thiên lớn hơn hay nhỏ hơn? Vậy khoảng biến thiên của Q phải thế nào so với của P?", "Does \"more consistent\" mean a bigger or a smaller range? So how must Q's range compare with P's?")],
          links: [L(16, 6, 2), L(16, 6, 0)],
          scheme: [P("Một số LỚN HƠN 35 giây (khoảng biến thiên lớp P là 48 − 13 = 35; Q kém đồng đều hơn nên trải rộng hơn), ví dụ 40",
            "Any number GREATER than 35 seconds (Class P's range is 48 − 13 = 35; Q is less consistent, so more spread out), e.g. 40",
            ["35", "greater", "lớn hơn", "more than", "40", "range", "khoảng biến thiên"])],
          answer: A("Khoảng biến thiên lớp P = 48 − 13 = 35 giây. Q kém đồng đều nên khoảng biến thiên phải lớn hơn 35, ví dụ 40 giây.",
            "Class P's range = 48 − 13 = 35 seconds. Q is less consistent, so its range must be more than 35, for example 40 seconds.",
            "Bài 16.6, ý 3: so sánh hai tập dữ liệu – khoảng biến thiên cho biết bên nào đồng đều hơn (khoảng nhỏ hơn thì đồng đều hơn). Ý 1: khoảng biến thiên = lớn nhất − nhỏ nhất. Mọi giá trị lớn hơn 35 đều được điểm.",
            "Lesson 16.6, idea 3: comparing two data sets – the range shows which is more consistent (a smaller range is more consistent). Idea 1: range = largest − smallest. Any value above 35 earns the mark.") },
        { id: "c", marks: 2, ask: T("Trung vị (median) thời gian của lớp Q là 34 giây. Dùng thông tin này, viết một câu so sánh thời gian của lớp P và lớp Q. Phải dùng số liệu để chứng minh.",
          "The median time for Class Q is 34 seconds. Using this, write a comparison between the times for Class P and Class Q. You must use data to support it."),
          think: [T("Tìm trung vị của lớp P: có bao nhiêu giá trị? Số chẵn thì lấy trung bình hai giá trị ở giữa.", "Find Class P's median: how many values are there? With an even number, take the mean of the middle two."),
            T("So hai trung vị: thời gian ít hơn nghĩa là lớp đó giải NHANH hơn hay chậm hơn? Viết cả số liệu vào câu.", "Compare the two medians: does a smaller time mean that class solved it FASTER or slower? Put the numbers in your sentence.")],
          links: [L(16, 3, 3), L(16, 6, 2)],
          scheme: [P("Trung vị lớp P = 28 giây (giá trị thứ 8 và 9 là 27 và 29)", "Class P's median = 28 seconds (the 8th and 9th values are 27 and 29)", ["28"]),
            P("So sánh đúng có số liệu: 28 < 34 nên lớp P giải nhanh hơn lớp Q (tính trung bình); chỉ nói \"trung vị P nhỏ hơn\" chưa đủ",
              "A correct comparison with data: 28 < 34, so Class P were quicker than Class Q on average; just \"P's median is lower\" is not enough",
              ["quicker", "faster", "nhanh hơn", "less time", "ít thời gian", "34"])],
          answer: A("Lớp P có 16 giá trị; giá trị thứ 8 và 9 là 27 và 29 nên trung vị = 28 giây. 28 < 34, vậy lớp P (tính trung bình) giải câu đố nhanh hơn lớp Q.",
            "Class P has 16 values; the 8th and 9th are 27 and 29, so the median = 28 seconds. 28 < 34, so on average Class P solved the puzzle more quickly than Class Q.",
            "Bài 16.3, ý 4: số giá trị chẵn thì lấy trung bình hai giá trị giữa. Bài 16.6, ý 3: dùng một số trung bình để nói bên nào cao hơn – và nói rõ ý nghĩa (thời gian ít = nhanh hơn). Mark scheme: so sánh đúng không có số, hoặc chỉ tìm được 28, được 1 điểm.",
            "Lesson 16.3, idea 4: with an even number of values, take the mean of the middle two. Lesson 16.6, idea 3: use an average to say which is higher – and say what it means (less time = quicker). Mark scheme: a correct comparison without data, or just finding 28, earns 1 mark.") },
      ] },
    { id: "Q21", topic: T("Giải phương trình có ngoặc ở hai vế", "Solving an equation with brackets on both sides"), items: [
      { id: "a", marks: 3, ask: T("Giải phương trình (equation): 10(2x − 3) = 133 − 2(x − 1)", "Solve the equation: 10(2x − 3) = 133 − 2(x − 1)"),
        think: [T("Mở cả hai ngoặc trước. Cẩn thận: −2 nhân với −1 ra dấu gì?", "Expand both brackets first. Careful: what sign do you get from −2 times −1?"),
          T("Đưa mọi số hạng chứa x về một vế, các số về vế kia.", "Collect all the x terms on one side and the numbers on the other."),
          T("Thử lại: thay x vào hai vế xem có bằng nhau không.", "Check: put your x back into both sides and see if they are equal.")],
        links: [L(2, 5, 2), L(2, 5, 3), L(2, 3, 2)], fields: [num("x =", 7.5)],
        answer: A("20x − 30 = 133 − 2x + 2 → 20x + 2x = 133 + 2 + 30 → 22x = 165 → x = 7.5 (thử lại: 10 × 12 = 120 và 133 − 13 = 120).",
          "20x − 30 = 133 − 2x + 2 → 20x + 2x = 133 + 2 + 30 → 22x = 165 → x = 7.5 (check: 10 × 12 = 120 and 133 − 13 = 120).",
          "Bài 2.5, ý 3: có ngoặc thì mở ngoặc trước. Bài 2.3, ý 3: dấu trừ trước ngoặc nhân với mọi số hạng, −2 × −1 = +2. Bài 2.5, ý 4: ẩn ở hai vế thì chuyển về một vế. Mark scheme: 1 điểm mở ngoặc đúng, 1 điểm chuyển vế đúng.",
          "Lesson 2.5, idea 3: expand the brackets first. Lesson 2.3, idea 3: a minus in front of a bracket multiplies every term, −2 × −1 = +2. Lesson 2.5, idea 4: with x on both sides, collect it on one side. Mark scheme: 1 mark for a correct expansion, 1 for collecting terms correctly.") },
    ] },
    { id: "Q22", topic: T("Quãng đường bánh xe đi được", "How far a wheel travels"), items: [
      { id: "a", marks: 4, ask: T("Bánh xe đạp của Eva có bán kính (radius) 311 mm. Bánh xe quay đủ 15 vòng quay (revolution) khi cô đi trên đường thẳng. Tính quãng đường Eva đi được, bằng MÉT, làm tròn đến 1 chữ số thập phân.",
        "A wheel on Eva's bicycle has radius 311 mm. The wheel makes 15 complete revolutions as she travels in a straight line. Calculate the distance Eva travels, in METRES, correct to one decimal place."),
        think: [T("Mỗi vòng quay, bánh xe lăn được một đoạn bằng chu vi của nó. Công thức chu vi khi biết bán kính là gì?", "In one revolution the wheel rolls a distance equal to its circumference. What is the formula for the circumference from the radius?"),
          T("15 vòng thì nhân lên. Kết quả đang ở đơn vị mm – đổi sang mét thế nào?", "15 revolutions: multiply. The result is in mm – how do you change it to metres?"),
          T("Dùng nút π của máy tính, chỉ làm tròn ở bước cuối.", "Use the π key on the calculator and round only at the very end.")],
        links: [L(8, 2, 1), L(8, 2, 2), L(15, 3, 3), L(4, 3, 4)], fields: [num("Quãng đường / Distance", 29.3, 0, "m")],
        answer: A("Chu vi = 2 × π × 311 ≈ 1954 mm ; 15 vòng: 1954.07… × 15 ≈ 29311 mm ; ÷ 1000 = 29.311… m ≈ 29.3 m.",
          "Circumference = 2 × π × 311 ≈ 1954 mm ; 15 revolutions: 1954.07… × 15 ≈ 29311 mm ; ÷ 1000 = 29.311… m ≈ 29.3 m.",
          "Bài 8.2, ý 2: C = 2πr. Ý 3: nút π cho kết quả chính xác hơn. Bài 15.3, ý 4: đổi về cùng đơn vị (1000 mm = 1 m). Bài 4.3, ý 5: làm tròn đến số chữ số thập phân đề yêu cầu. Mark scheme: 3 điểm nếu đúng nhưng sai làm tròn/đơn vị, 2 điểm cho 2 × π × 311 × 15, 1 điểm cho 2 × π × 311.",
          "Lesson 8.2, idea 2: C = 2πr. Idea 3: the π key gives a more accurate value. Lesson 15.3, idea 4: use the same unit (1000 mm = 1 m). Lesson 4.3, idea 5: round to the number of decimal places asked for. Mark scheme: 3 marks if right but badly rounded or not in metres, 2 marks for 2 × π × 311 × 15, 1 mark for 2 × π × 311.") },
    ] },
  ] });
})();

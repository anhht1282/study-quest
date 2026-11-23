// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2023, 3142_02, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2023_p2_qp.pdf + stage8_2023_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 1–12 (part "a"). Questions 13–24 live in pt8-2023-p2-b.js.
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
  const TF = [T("Đúng", "True"), T("Sai", "False")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2023-p2"; });
  if (!ex) { ex = { id: "pt8-2023-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2023)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2023)");
  ex.note = T("Đề thật của Cambridge: 24 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (thước đo góc, thước kẻ); giấy can tùy chọn.",
    "A real Cambridge paper: 24 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (protractor, ruler); tracing paper is optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const line = function (x1, y1, x2, y2, extra) {
    return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (extra || "") + "/>";
  };
  const thin = " stroke-width='0.5' stroke-opacity='0.35'";

  // Q2: two straight lines crossing; obtuse angle x on top, y underneath
  const Q2_X = SVG0(300, 120) + line(30, 25, 270, 95) + line(30, 95, 270, 25) +
    "<path d='M130.8 54.4 A20 20 0 0 1 169.2 54.4 M130.8 65.6 A20 20 0 0 0 169.2 65.6' stroke-width='1'/>" +
    tx(150, 47, "x", "middle", 14, true) + tx(150, 83, "y", "middle", 14, true) + "</svg>";

  // Q3: three nested sets A ⊃ B ⊃ C
  const Q3_VENN = SVG0(380, 225) +
    "<ellipse cx='190' cy='112' rx='175' ry='102'/><ellipse cx='190' cy='140' rx='145' ry='72'/><ellipse cx='190' cy='170' rx='115' ry='40'/>" +
    tx(190, 32, "A", "middle", 14) + tx(100, 56, "0.31", "middle") + tx(190, 56, "2/7", "middle") + tx(280, 56, "72.1", "middle") +
    tx(190, 90, "B", "middle", 14) + tx(160, 116, "−7", "middle") + tx(225, 116, "−243", "middle") +
    tx(190, 152, "C", "middle", 14) + tx(170, 188, "250", "middle") + tx(212, 188, "6", "middle") + "</svg>";

  // Q4: a North line drawn up from point X
  const Q4_NORTH = SVG0(200, 190) + line(100, 165, 100, 40) + "<path d='M94 50 L100 36 L106 50 Z' fill='currentColor'/>" +
    tx(100, 28, "North", "middle", 13) + "<circle cx='100' cy='165' r='2' fill='currentColor'/>" + tx(88, 178, "X", "end", 14) + "</svg>";

  // Q5: x = 60 + 40 × (year − 2010), y = 290 − 3 × (thousands of students)
  const Q5_GRAPH = (function () {
    const px = function (i) { return 60 + 40 * i; };
    const py = function (v) { return 290 - 3 * v; };
    let s = SVG0(420, 345) + "<g" + thin + ">";
    for (let v = 2; v <= 90; v += 2) s += line(60, py(v), 380, py(v));
    s += "</g>" + line(60, 290, 392, 290) + line(60, 290, 60, 14);
    for (let i = 0; i <= 8; i++) s += line(px(i), 290, px(i), 295) + tx(px(i), 308, String(2010 + i), "middle", 11);
    for (let v = 0; v <= 90; v += 10) s += tx(54, py(v) + 4, String(v), "end", 11);
    s += tx(220, 324, "Year", "middle", 12) + tx(8, 12, "Students (thousands)", "start", 11);
    const media = [68, 67, 60, 59, 62, 60, 48, 44, 41];
    const comp = [10, 18, 40, 62, 64, 78];
    s += "<polyline points='" + media.map(function (v, i) { return px(i) + "," + py(v); }).join(" ") + "' stroke-width='1.8'/>";
    media.forEach(function (v, i) { const x = px(i), y = py(v); s += "<path d='M" + (x - 4) + " " + (y - 4) + " l8 8 m0 -8 l-8 8'/>"; });
    s += "<polyline points='" + comp.map(function (v, i) { return px(i + 3) + "," + py(v); }).join(" ") + "' stroke-width='1.8' stroke-dasharray='6 4'/>";
    comp.forEach(function (v, i) { s += "<circle cx='" + px(i + 3) + "' cy='" + py(v) + "' r='3' fill='currentColor'/>"; });
    s += line(90, 338, 120, 338, " stroke-width='1.8'") + tx(126, 342, "Media studies", "start", 11) +
      line(240, 338, 270, 338, " stroke-width='1.8' stroke-dasharray='6 4'") + tx(276, 342, "Computing", "start", 11);
    return s + "</svg>";
  })();

  // Q6: grid 0–10 by 0–12, one square = 26 px; origin at (40, 340)
  const Q6_GRID = (function () {
    const px = function (x) { return 40 + 26 * x; };
    const py = function (y) { return 340 - 26 * y; };
    let s = SVG0(330, 370) + "<g" + thin + ">";
    for (let x = 0; x <= 10; x++) s += line(px(x), py(0), px(x), py(12));
    for (let y = 0; y <= 12; y++) s += line(px(0), py(y), px(10), py(y));
    s += "</g>" + line(px(0), py(0), px(10) + 14, py(0)) + line(px(0), py(0), px(0), py(12) - 14);
    for (let x = 1; x <= 10; x++) s += tx(px(x), py(0) + 16, String(x), "middle", 11);
    for (let y = 1; y <= 12; y++) s += tx(px(0) - 6, py(y) + 4, String(y), "end", 11);
    s += tx(px(0) - 6, py(0) + 16, "0", "end", 11) + tx(px(10) + 18, py(0) + 4, "x", "start", 13, true) + tx(px(0), py(12) - 18, "y", "middle", 13, true);
    const tri = function (pts) { return "<polygon points='" + pts.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" ") + "' stroke-width='2'/>"; };
    s += tri([[4, 1], [6, 4], [7, 2]]) + tx(px(5.7), py(2.2), "A", "middle", 14) + tri([[2, 5], [4, 8], [5, 6]]) + tx(px(3.7), py(6.2), "B", "middle", 14);
    return s + "</svg>";
  })();

  // Q7: cube A, cuboid B (8 × 8 × 3) and L-shaped solid C (B with a 4 × 8 × 5 block on top); depth drawn as (25, −25)
  const Q7_SHAPES = SVG0(440, 340) +
    // A
    "<path d='M30 140 h80 v-80 h-80 z M30 60 l25 -25 h80 l-25 25 M135 35 v80 l-25 25'/>" + tx(70, 95, "Volume", "middle", 12) + tx(70, 112, "512 cm³", "middle", 12) +
    tx(80, 20, "A: cube", "middle", 12) +
    // B
    "<path d='M230 140 h80 v-30 h-80 z M230 110 l25 -25 h80 l-25 25 M335 85 v30 l-25 25'/>" + tx(270, 157, "8 cm", "middle", 12) +
    tx(340, 104, "3 cm", "start", 12) + tx(330, 138, "8 cm", "start", 12) + tx(280, 64, "B: cuboid", "middle", 12) +
    // C
    "<path d='M60 310 h80 v-30 h-40 v-50 h-40 z M60 230 l25 -25 h40 l-25 25 M125 205 v50 M100 280 l25 -25 h40 l-25 25 M165 255 v30 l-25 25'/>" +
    tx(80, 222, "4 cm", "middle", 12) + tx(131, 236, "5 cm", "start", 12) + tx(172, 274, "3 cm", "start", 12) + tx(52, 274, "8 cm", "end", 12) +
    tx(100, 327, "8 cm", "middle", 12) + tx(160, 306, "8 cm", "start", 12) + tx(110, 186, "C: B joined to another cuboid", "middle", 12) +
    tx(430, 330, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q11: empty grid for x from −2 to 2 (squares of 0.5) and y from −6 to 6; x px = 120 + 50x, y px = 150 − 20y
  const Q11_GRID = (function () {
    let s = SVG0(260, 300) + "<g" + thin + ">";
    for (let i = 0; i <= 8; i++) s += line(20 + 25 * i, 30, 20 + 25 * i, 270);
    for (let j = 0; j <= 12; j++) s += line(20, 30 + 20 * j, 220, 30 + 20 * j);
    s += "</g>" + line(20, 150, 236, 150) + line(120, 270, 120, 18);
    [-2, -1, 1, 2].forEach(function (x) { s += tx(120 + 50 * x, 166, String(x).replace("-", "−"), "middle", 11); });
    for (let y = -6; y <= 6; y++) if (y) s += tx(114, 154 - 20 * y, String(y).replace("-", "−"), "end", 10);
    s += tx(114, 166, "0", "end", 10) + tx(242, 154, "x", "start", 13, true) + tx(120, 12, "y", "middle", 13, true);
    return s + "</svg>";
  })();

  // Q12: the six cells of the table
  const CELLS = [T("Dưới y = 10 · NẰM trên đường", "Below y = 10 · ON the line"), T("Dưới y = 10 · KHÔNG nằm trên đường", "Below y = 10 · NOT on the line"),
    T("Trên đường y = 10 · NẰM trên đường", "On y = 10 · ON the line"), T("Trên đường y = 10 · KHÔNG nằm trên đường", "On y = 10 · NOT on the line"),
    T("Phía trên y = 10 · NẰM trên đường", "Above y = 10 · ON the line"), T("Phía trên y = 10 · KHÔNG nằm trên đường", "Above y = 10 · NOT on the line")];
  const SETS = [T("số tự nhiên", "natural numbers"), T("số hữu tỉ", "rational numbers"), T("số nguyên", "integers")];

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Giảm theo phần trăm", "A percentage decrease"),
      stim: [TXT("Chiếc xe của Eva trị giá $9000. Giá trị này giảm 15% (percentage – tỉ lệ phần trăm).", "Eva's car is worth $9000. Its value goes down by 15% (a percentage decrease).")],
      items: [
        { id: "a", marks: 2, ask: T("Tính giá trị mới của chiếc xe.", "Work out the new value of the car."),
          think: [T("Giảm 15% thì còn lại bao nhiêu phần trăm giá trị cũ?", "After a 15% decrease, what percentage of the old value is left?"),
            T("Đổi phần trăm còn lại ra số thập phân (hệ số nhân) rồi nhân với 9000. Hoặc tính 15% rồi trừ đi.", "Turn the percentage left into a decimal (the multiplier) and multiply 9000 by it. Or work out 15% and subtract it.")],
          links: [L(10, 2, 1), L(10, 1, 1)], fields: [num("$", 7650, 0, "$")],
          answer: A("Hệ số nhân 1 − 0,15 = 0,85 ; 9000 × 0,85 = $ 7650 (hoặc 15% của 9000 là 1350 ; 9000 − 1350 = 7650).",
            "Multiplier 1 − 0.15 = 0.85 ; 9000 × 0.85 = $ 7650 (or 15% of 9000 is 1350 ; 9000 − 1350 = 7650).",
            "Bài 10.2, ý 2: giảm p% là nhân với (1 − p/100), ở đây × 0,85. Bài 10.1, ý 2: hoặc tính p% rồi TRỪ đi. Mark scheme: 1 điểm cho 9000 × 0,85 hoặc 1350.",
            "Lesson 10.2, idea 2: a p% decrease means multiplying by (1 − p/100), here × 0.85. Lesson 10.1, idea 2: or work out p% and SUBTRACT it. Mark scheme: 1 mark for 9000 × 0.85 or for 1350.") },
      ] },
    { id: "Q2", topic: T("Góc đối đỉnh là góc tù", "Vertically opposite obtuse angles"),
      stim: [TXT("Hai đường thẳng cắt nhau tạo thành hai góc đối đỉnh x và y (vertically opposite). Cả x và y đều là góc tù (obtuse).",
        "Two straight lines cross and make the vertically opposite angles x and y. Angle x and angle y are both obtuse angles."),
        SVG(Q2_X, "Góc x ở trên, góc y ở dưới giao điểm", "Angle x above the crossing point, angle y below it")],
      items: [
        { id: "a", marks: 1, ask: T("Viết MỘT cặp giá trị có thể có cho góc x và góc y.", "Write down ONE possible pair of values for angle x and angle y."),
          think: [T("Hai góc đối đỉnh có quan hệ gì với nhau?", "How are two vertically opposite angles related?"),
            T("Góc tù nằm giữa hai số đo nào? Nó có được bằng đúng 90° hay 180° không?", "An obtuse angle lies between which two sizes? Can it be exactly 90° or 180°?")],
          links: [L(5, 1, 0), X(5, 1)],
          scheme: [P("Hai góc BẰNG NHAU và cùng nằm giữa 90° và 180° (không lấy 90° hay 180°), ví dụ x = 120°, y = 120°",
            "The two angles are EQUAL and both between 90° and 180° (not 90° or 180° themselves), e.g. x = 120°, y = 120°",
            ["equal", "bằng nhau", "same", "giống", "120", "100", "130", "150", "110", "140", "160", "170"])],
          answer: A("Ví dụ x = 120°, y = 120°. (Bất kỳ số đo k nào với 90° < k < 180°, miễn là x = y.)",
            "For example x = 120°, y = 120°. (Any size k with 90° < k < 180° works, as long as x = y.)",
            "Bài 5.1, ý 1: góc đối đỉnh luôn bằng nhau. Mở rộng 5.1: góc tù lớn hơn 90° và nhỏ hơn 180°. Mark scheme: mọi cặp bằng nhau trong khoảng đó, không cần là số nguyên.",
            "Lesson 5.1, idea 1: vertically opposite angles are always equal. Going further 5.1: an obtuse angle is more than 90° and less than 180°. Mark scheme: any equal pair in that range, not only whole numbers.") },
      ] },
    { id: "Q3", topic: T("Biểu đồ Venn của các tập số", "A Venn diagram of number sets"),
      stim: [TXT("Biểu đồ Venn có ba tập lồng nhau: C nằm trong B, B nằm trong A. Đề cho ba tên để chọn: số tự nhiên (natural numbers), số hữu tỉ (rational numbers), số nguyên (integers).",
        "The Venn diagram has three sets inside each other: C is inside B and B is inside A. The paper gives three names to choose from: natural numbers, rational numbers, integers."),
        SVG(Q3_VENN, "A chứa 0.31, 2/7, 72.1; B chứa −7, −243; C chứa 250 và 6 (mỗi số cũng thuộc các tập bao ngoài nó)",
          "A holds 0.31, 2/7, 72.1; B holds −7, −243; C holds 250 and 6 (every number also belongs to the sets around it)")],
      items: [
        { id: "a", marks: 1, ask: T("Chọn tên đúng cho mỗi tập A, B, C.", "Choose the correct name for each set A, B and C."),
          think: [T("Tập trong cùng chỉ có những số nào? Tập lớn nhất có cả phân số và số thập phân.", "Which numbers are in the innermost set only? The biggest set also holds fractions and decimals."),
            T("Tập ở giữa có thêm số âm nhưng chưa có phân số.", "The middle set adds negative numbers but still no fractions.")],
          links: [L(1, 3, 4)], fields: [mc("A =", SETS, 1), mc("B =", SETS, 2), mc("C =", SETS, 0)],
          answer: A("A = số hữu tỉ (có 0.31, 2/7, 72.1) ; B = số nguyên (có số âm −7, −243) ; C = số tự nhiên (250 và 6).",
            "A = rational numbers (it holds 0.31, 2/7, 72.1) ; B = integers (it adds the negatives −7, −243) ; C = natural numbers (250 and 6).",
            "Bài 1.3, ý 5: số tự nhiên là 0, 1, 2, …; số nguyên thêm số âm; số hữu tỉ là mọi số viết được thành phân số. Mỗi tập nằm trong tập sau. Cần đúng cả ba mới được điểm.",
            "Lesson 1.3, idea 5: natural numbers are 0, 1, 2, …; integers add the negatives; rational numbers are all numbers that can be written as a fraction. Each set sits inside the next. All three must be right for the mark.") },
      ] },
    { id: "Q4", topic: T("Vẽ góc phương vị", "Drawing a bearing"),
      stim: [SVG(Q4_NORTH, "Điểm X và đường chỉ hướng Bắc", "Point X with its North line")],
      items: [
        { id: "a", marks: 1, ask: T("Vẽ hướng có góc phương vị (bearing) 075° tính từ điểm X.", "Draw a bearing of 075° from point X."),
          think: [T("Góc phương vị đo từ đâu và quay theo chiều nào?", "Where is a bearing measured from, and which way do you turn?"),
            T("Đặt tâm thước đo góc tại X, vạch 0 trùng hướng Bắc. 075° nằm giữa Bắc và Đông.", "Put the protractor's centre on X with 0 on the North line. 075° lies between North and East.")],
          links: [L(14, 1, 0), L(14, 1, 3), L(14, 1, 2)],
          scheme: [P("Vẽ đoạn thẳng từ X, tạo góc 75° (sai số ±2°) với hướng Bắc, quay theo chiều kim đồng hồ (lệch về phía Đông)",
            "A line from X at 75° (±2°) from North, turning clockwise (towards East)",
            ["75", "clockwise", "kim đồng hồ", "north", "bắc", "east", "đông"])],
          answer: A("Từ X, đo 75° theo chiều kim đồng hồ kể từ hướng Bắc rồi kẻ một đoạn thẳng từ X qua điểm đó (đoạn nghiêng về phía Đông, gần nằm ngang).",
            "From X, measure 75° clockwise from North and draw a straight line from X through that mark (it leans towards East, quite close to horizontal).",
            "Bài 14.1, ý 1: góc phương vị đo từ hướng Bắc, quay theo chiều kim đồng hồ. Ý 4: đặt thước tại điểm đứng sau 'from' (X). Ý 3: 090° là hướng Đông nên 075° nằm trước Đông một chút. Mark scheme chấp nhận ±2°.",
            "Lesson 14.1, idea 1: a bearing is measured from North, clockwise. Idea 4: measure at the point after 'from' (X). Idea 3: 090° is East, so 075° is a little before East. The mark scheme accepts ±2°.") },
      ] },
    { id: "Q5", topic: T("Đọc biểu đồ theo thời gian", "Reading a time-series graph"),
      stim: [TXT("Biểu đồ theo thời gian (time-series graph) cho biết số học sinh (nghìn người) học hai môn qua các năm 2010–2018: Truyền thông (Media studies, đường liền, dấu ×) và Tin học (Computing, đường nét đứt, dấu chấm). Mỗi vạch kẻ ngang nhỏ là 2 nghìn.",
        "The time-series graph shows the number of students (in thousands) taking two courses from 2010 to 2018: Media studies (solid line, crosses) and Computing (dashed line, dots). Each thin horizontal line is 2 thousand."),
        SVG(Q5_GRAPH, "Media studies: 68, 67, 60, 59, 62, 60, 48, 44, 41 (2010→2018). Computing bắt đầu ở năm có chấm đầu tiên.",
          "Media studies: 68, 67, 60, 59, 62, 60, 48, 44, 41 (2010→2018). Computing starts in the year of its first dot."),
        TXT("Câu mẫu đã làm sẵn: «Xu hướng số học sinh học Media studies là giảm dần (decreasing).»", "Example sentence already done: \"The trend in the number of students taking media studies is decreasing.\"")],
      items: [
        { id: "a", marks: 2, ask: T("Hoàn thành bốn câu: (1) Môn Computing được học lần đầu vào năm nào? (2) Xu hướng số học sinh học Computing là gì? (3) Năm 2015, số học sinh học Media studies nhiều hơn Computing bao nhiêu nghìn? (4) Năm nào số học sinh học Computing nhiều hơn Media studies 37 000 người?",
          "Complete four sentences: (1) In which year was computing first studied? (2) What is the trend in the number of students taking computing? (3) In 2015, how many thousand more students took media studies than computing? (4) In which year were there 37 000 more students taking computing than media studies?"),
          think: [T("Đường nét đứt bắt đầu từ chấm nào? Đọc năm ngay bên dưới.", "Where does the dashed line start? Read the year straight below it."),
            T("Nhìn tổng thể đường nét đứt từ trái sang phải: nó đi lên hay đi xuống?", "Look at the whole dashed line from left to right: does it go up or down?"),
            T("Ở mỗi năm, đọc hai giá trị (nghìn) rồi lấy số lớn trừ số nhỏ; 37 000 là 37 nghìn.", "In each year read both values (thousands) and take the smaller from the larger; 37 000 is 37 thousand.")],
          links: [L(16, 2, 0), L(16, 2, 1), L(16, 2, 3)],
          fields: [num("Năm đầu tiên / First year", 2013), txt("Xu hướng / Trend", "increasing", ["increase", "increases", "rising", "rise", "tăng dần", "đang tăng", "tăng lên"]),
            num("Nhiều hơn (nghìn) / More (thousand)", 20), num("Năm / Year", 2018)],
          answer: A("(1) 2013 ; (2) increasing (tăng dần) ; (3) năm 2015: Media 60, Computing 40, nên nhiều hơn 20 nghìn ; (4) năm 2018: 78 − 41 = 37 nghìn, vậy năm 2018 .",
            "(1) 2013 ; (2) increasing ; (3) in 2015: media 60, computing 40, so 20 thousand more ; (4) in 2018: 78 − 41 = 37 thousand, so the year is 2018 .",
            "Bài 16.2, ý 2: biểu đồ theo thời gian cho thấy xu hướng tăng hay giảm. Ý 4: thay đổi/chênh lệch = số lớn trừ số nhỏ ở cùng thời điểm. Mark scheme: 2 hoặc 3 câu đúng được 1 điểm, cả 4 được 2 điểm; 'rising' cũng được.",
            "Lesson 16.2, idea 2: a time-series graph shows a trend going up or down. Idea 4: a difference = the larger minus the smaller at the same time. Mark scheme: 2 or 3 right earn 1 mark, all 4 earn 2; 'rising' is also accepted.") },
      ] },
    { id: "Q6", topic: T("Tịnh tiến bằng vectơ", "Translating by a vector"),
      stim: [TXT("Hai tam giác A và B vẽ trên lưới tọa độ. Đỉnh của A: (4, 1), (6, 4), (7, 2). Đỉnh của B: (2, 5), (4, 8), (5, 6).",
        "Two triangles A and B are drawn on a coordinate grid. Vertices of A: (4, 1), (6, 4), (7, 2). Vertices of B: (2, 5), (4, 8), (5, 6)."),
        SVG(Q6_GRID, "Tam giác A và B trên lưới (x từ 0 đến 10, y từ 0 đến 12)", "Triangles A and B on the grid (x from 0 to 10, y from 0 to 12)")],
      items: [
        { id: "a", marks: 1, ask: T("Viết vectơ cột (column vector) tịnh tiến tam giác A thành tam giác B.", "Write down the column vector that translates triangle A onto triangle B."),
          think: [T("Chọn một đỉnh của A và đỉnh tương ứng của B (ví dụ đỉnh thấp nhất). Đi sang trái hay phải bao nhiêu ô?", "Pick one vertex of A and the matching vertex of B (for example the lowest one). How many squares left or right?"),
            T("Rồi đi lên hay xuống bao nhiêu ô? Sang trái là số âm.", "Then how many squares up or down? Left is negative.")],
          links: [L(14, 3, 2), L(14, 3, 3)], fields: [txt("Số trên (ngang) / Top (across)", "-2", ["−2", "left 2", "trái 2"]), num("Số dưới (dọc) / Bottom (up)", 4)],
          answer: A("(4, 1) → (2, 5): sang trái 2, lên 4. Vectơ là (−2 trên, 4 dưới): sang trái 2 ô (trái 2), lên 4.", "(4, 1) → (2, 5): 2 left and 4 up. The vector has −2 on top and 4 underneath: left 2, up 4.",
            "Bài 14.3, ý 3: số trên của vectơ cột là dịch ngang (âm là sang trái), số dưới là dịch dọc (dương là lên). Ý 4: cộng vectơ vào tọa độ: (4 − 2, 1 + 4) = (2, 5).",
            "Lesson 14.3, idea 3: the top number of a column vector is the move across (negative is left), the bottom number is the move up or down (positive is up). Idea 4: add the vector to the coordinates: (4 − 2, 1 + 4) = (2, 5).") },
        { id: "b", marks: 1, ask: T("Vẽ ảnh của tam giác B sau khi tịnh tiến theo vectơ (4 trên, 0 dưới).", "Draw the image of triangle B after a translation by the vector with 4 on top and 0 underneath."),
          think: [T("Số dưới bằng 0 thì hình có đi lên hay xuống không?", "If the bottom number is 0, does the shape move up or down at all?"),
            T("Dịch TỪNG đỉnh của B, rồi nối ba đỉnh mới. Kiểm tra hình mới giống hệt B.", "Move EACH vertex of B, then join the three new vertices. Check the new triangle looks exactly like B.")],
          links: [L(14, 3, 3), L(14, 3, 0)],
          scheme: [P("Tam giác có ba đỉnh (6, 5), (9, 6), (8, 8) – mỗi đỉnh của B dịch sang phải 4 ô", "A triangle with vertices (6, 5), (9, 6), (8, 8) – every vertex of B moved 4 squares right",
            ["(6, 5)", "(9, 6)", "(8, 8)", "6, 5", "9, 6", "8, 8", "right 4", "phải 4", "4 ô"])],
          answer: A("Dịch mỗi đỉnh sang phải 4 ô: (2, 5) → (6, 5) ; (5, 6) → (9, 6) ; (4, 8) → (8, 8). Nối ba điểm này.",
            "Move every vertex 4 squares right: (2, 5) → (6, 5) ; (5, 6) → (9, 6) ; (4, 8) → (8, 8). Join these three points.",
            "Bài 14.3, ý 4: (x, y) + (a, b) = (x + a, y + b); ở đây cộng 4 vào x, giữ nguyên y. Ý 1: tịnh tiến không xoay, không đổi cỡ hình.",
            "Lesson 14.3, idea 4: (x, y) + (a, b) = (x + a, y + b); here add 4 to x and keep y. Idea 1: a translation does not turn or resize the shape.") },
      ] },
    { id: "Q7", topic: T("Thể tích và diện tích toàn phần của các khối hộp", "Volume and surface area of cubes and cuboids"),
      stim: [TXT("Ba hình khối: A là hình lập phương (cube) có thể tích 512 cm³. B là hình hộp chữ nhật (cuboid) 8 cm × 8 cm × 3 cm. C được tạo bằng cách ghép B với một hình hộp chữ nhật khác ở phía trên: phần trên rộng 4 cm, cao 5 cm, sâu 8 cm; C cao tổng cộng 8 cm.",
        "Three solids: A is a cube with volume 512 cm³. B is a cuboid 8 cm × 8 cm × 3 cm. C is made by joining B to another cuboid on top: the top part is 4 cm wide, 5 cm tall and 8 cm deep; C is 8 cm tall altogether."),
        SVG(Q7_SHAPES, "Hình A, B, C (không đúng tỉ lệ)", "Shapes A, B and C (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi câu đúng hay sai?", "Is each statement true or false?"),
          think: [T("Cạnh của hình lập phương là số nào mà lập phương lên được 512?", "The cube's edge is the number which, cubed, gives 512."),
            T("Tính thể tích B (dài × rộng × cao) và thể tích C (B cộng phần ghép thêm).", "Work out the volume of B (length × width × height) and of C (B plus the extra block)."),
            T("C chứa trọn B và còn thêm một khối nữa: diện tích bề mặt có nhiều hơn không?", "C contains the whole of B plus another block: is its outside surface bigger?")],
          links: [L(1, 3, 2), L(15, 3, 1), L(15, 4, 0)],
          fields: [mc("A và C cùng cao 8 cm / A and C have the same height, 8 cm", TF, 0),
            mc("C có diện tích toàn phần lớn hơn B / C has a greater surface area than B", TF, 0),
            mc("A có thể tích lớn nhất / A has the greatest volume", TF, 0),
            mc("B có thể tích nhỏ nhất / B has the smallest volume", TF, 0)],
          answer: A("Cả bốn câu đều ĐÚNG. ∛512 = 8 nên A cao 8 cm, C cũng cao 3 + 5 = 8 cm. Thể tích: A = 512, B = 8 × 8 × 3 = 192, C = 192 + 4 × 8 × 5 = 352 cm³. Diện tích toàn phần: B = 224 cm², C = 344 cm².",
            "All four are TRUE. ∛512 = 8 so A is 8 cm tall, and C is 3 + 5 = 8 cm tall. Volumes: A = 512, B = 8 × 8 × 3 = 192, C = 192 + 4 × 8 × 5 = 352 cm³. Surface areas: B = 224 cm², C = 344 cm².",
            "Bài 1.3, ý 3: căn bậc ba cho cạnh hình lập phương từ thể tích. Bài 15.3, ý 2: thể tích lăng trụ (hộp chữ nhật) = diện tích mặt cắt × chiều dài. Bài 15.4, ý 1: diện tích toàn phần = tổng diện tích mọi mặt. Mark scheme: 2 hoặc 3 đúng được 1 điểm, cả 4 được 2.",
            "Lesson 1.3, idea 3: the cube root gives the edge of a cube from its volume. Lesson 15.3, idea 2: volume of a prism (cuboid) = cross-section area × length. Lesson 15.4, idea 1: surface area = total area of all faces. Mark scheme: 2 or 3 right earn 1 mark, all 4 earn 2.") },
      ] },
    { id: "Q8", topic: T("Rút gọn tỉ số", "Ratios in simplest form"), items: [
      { id: "a", marks: 2, ask: T("Viết tỉ số (ratio) 550 cm : 2.25 m ở dạng tối giản.", "Write the ratio 550 cm : 2.25 m in its simplest form."),
        think: [T("Hai đại lượng có cùng đơn vị chưa? Đổi m sang cm trước.", "Are both amounts in the same unit? Change the metres into centimetres first."),
          T("Rồi chia cả hai số cho ước chung lớn nhất (thử chia dần cho 5).", "Then divide both numbers by their highest common factor (try dividing by 5 again and again).")],
        links: [L(12, 1, 1), L(12, 1, 2)], fields: [num("Số thứ nhất / First", 22), num("Số thứ hai / Second", 9)],
        answer: A("2.25 m = 225 cm ; 550 : 225 ; ƯCLN là 25 ; 550 ÷ 25 = 22 , 225 ÷ 25 = 9 ; vậy 22 : 9 .",
          "2.25 m = 225 cm ; 550 : 225 ; the HCF is 25 ; 550 ÷ 25 = 22 , 225 ÷ 25 = 9 ; so 22 : 9 .",
          "Bài 12.1, ý 2: đưa về CÙNG đơn vị trước khi rút gọn. Ý 3: chia cho ƯCLN. Mark scheme: 1 điểm cho tỉ số đúng nhưng chưa tối giản (550 : 225, 110 : 45…); lẫn đơn vị (110 cm : 45 m) được 0 điểm.",
          "Lesson 12.1, idea 2: use the SAME unit before simplifying. Idea 3: divide by the HCF. Mark scheme: 1 mark for a correct ratio not fully simplified (550 : 225, 110 : 45…); mixed units (110 cm : 45 m) score 0.") },
      { id: "b", marks: 1, ask: T("Viết tỉ số 115 : 46 : 161 ở dạng tối giản.", "Write the ratio 115 : 46 : 161 in its simplest form."),
        think: [T("46 = 2 × 23. Số 23 có chia hết 115 và 161 không?", "46 = 2 × 23. Does 23 divide 115 and 161?"),
          T("Chia CẢ BA số cho cùng một số.", "Divide ALL THREE numbers by the same number.")],
        links: [L(12, 1, 4), L(1, 1, 3)], fields: [num("Số thứ nhất / First", 5), num("Số thứ hai / Second", 2), num("Số thứ ba / Third", 7)],
        answer: A("115 = 5 × 23, 46 = 2 × 23, 161 = 7 × 23 ; chia cho 23: 5 : 2 : 7 .", "115 = 5 × 23, 46 = 2 × 23, 161 = 7 × 23 ; dividing by 23: 5 : 2 : 7 .",
          "Bài 12.1, ý 5: tỉ số ba phần phải chia cả ba số. Bài 1.1, ý 4: ƯCLN là tích các thừa số nguyên tố chung – ở đây là 23.",
          "Lesson 12.1, idea 5: a three-part ratio divides all three numbers. Lesson 1.1, idea 4: the HCF is the product of the common prime factors – here 23.") },
    ] },
    { id: "Q9", topic: T("Đổi chủ thể của công thức", "Changing the subject of a formula"), items: [
      { id: "a", marks: 1, ask: T("Đổi chủ thể (subject) của công thức r = x + 5 để x đứng một mình.", "Rearrange the formula r = x + 5 to make x the subject."),
        think: [T("Phép toán nào đang làm với x? Phép ngược của nó là gì?", "Which operation is being done to x? What is its inverse?"),
          T("Làm phép ngược đó ở CẢ HAI vế.", "Do that inverse to BOTH sides.")],
        links: [L(2, 2, 3)], fields: [txt("x =", "r-5", ["-5+r"])],
        answer: A("r = x + 5 → trừ 5 ở hai vế: x = r − 5", "r = x + 5 → take 5 from both sides: x = r − 5",
          "Bài 2.2, ý 4: đổi chủ thể bằng phép toán ngược – ở đây phép ngược của + 5 là − 5.", "Lesson 2.2, idea 4: change the subject with inverse operations – the inverse of + 5 is − 5.") },
      { id: "b", marks: 2, ask: T("Đổi chủ thể của công thức y = (7 + x) / (2p + 3) để x đứng một mình.", "Rearrange the formula y = (7 + x) / (2p + 3) to make x the subject."),
        think: [T("Gỡ phép chia trước: nhân cả hai vế với cả mẫu số (2p + 3), giữ nguyên ngoặc.", "Undo the division first: multiply both sides by the whole denominator (2p + 3), keeping the bracket."),
          T("Sau đó gỡ số 7 đang cộng với x.", "Then undo the 7 that is added to x.")],
        links: [L(2, 2, 3), L(9, 4, 3)], fields: [txt("x =", "y(2p+3)-7", ["(2p+3)y-7", "2py+3y-7", "3y+2py-7", "2yp+3y-7", "y(3+2p)-7", "-7+y(2p+3)", "-7+2py+3y"])],
        answer: A("y(2p + 3) = 7 + x → x = y(2p + 3) − 7 (hoặc x = 2py + 3y − 7)", "y(2p + 3) = 7 + x → x = y(2p + 3) − 7 (or x = 2py + 3y − 7)",
          "Bài 2.2, ý 4: dùng phép toán ngược theo thứ tự ngược lại – gỡ phép chia (nhân với 2p + 3) rồi gỡ + 7. Bài 9.4, ý 4: hàm ngược đảo từng bước theo thứ tự ngược. Mark scheme: 1 điểm cho y(2p + 3) = 7 + x.",
          "Lesson 2.2, idea 4: use inverse operations in reverse order – undo the division (multiply by 2p + 3), then undo + 7. Lesson 9.4, idea 4: an inverse function undoes each step in reverse order. Mark scheme: 1 mark for y(2p + 3) = 7 + x.") },
    ] },
    { id: "Q10", topic: T("Làm tròn đến 3 chữ số có nghĩa", "Rounding to 3 significant figures"),
      stim: [{ type: "table", caption: T("Ba số cần làm tròn", "Three numbers to round"), head: [T("Số", "Number"), T("Làm tròn đến 3 chữ số có nghĩa", "Correct to 3 significant figures")],
        rows: [["806 317", "…"], ["0.070054", "…"], ["3.995", "…"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Làm tròn mỗi số đến 3 chữ số có nghĩa.", "Give each number correct to 3 significant figures."),
          think: [T("Tìm chữ số có nghĩa đầu tiên (khác 0 đầu tiên), đếm thêm hai chữ số nữa; số 0 nằm GIỮA các chữ số khác 0 vẫn được đếm.", "Find the first significant figure (the first non-zero digit) and count two more digits; a zero BETWEEN non-zero digits still counts."),
            T("Số lớn: các hàng bị bỏ phải điền số 0 để giữ độ lớn.", "A big number: fill the dropped places with zeros to keep its size."),
            T("Làm tròn lên có thể kéo theo nhiều chữ số (…99 thành …00). Nhớ giữ đủ 3 chữ số có nghĩa, kể cả số 0 ở cuối.", "Rounding up can carry through several digits (…99 becomes …00). Keep all 3 significant figures, even zeros at the end.")],
          links: [L(3, 2, 1), L(3, 2, 2), L(3, 2, 3)],
          fields: [txt("806 317 ≈", "806000", ["806 000", "806,000"]), txt("0.070054 ≈", "0.0701", ["0,0701", ".0701"]), txt("3.995 ≈", "4.00", ["4,00"])],
          answer: A("806 317 → 806000 (chữ số thứ tư là 3 < 5) ; 0.070054 → 0.0701 (7, 0, 0 là ba chữ số có nghĩa, chữ số tiếp theo 5 nên tăng lên) ; 3.995 → 4.00 (9 tăng lên kéo theo, phải viết đủ 4.00).",
            "806 317 → 806000 (the fourth digit is 3 < 5) ; 0.070054 → 0.0701 (7, 0, 0 are the three significant figures, the next digit is 5 so round up) ; 3.995 → 4.00 (the 9s carry over; write all of 4.00).",
            "Bài 3.2, ý 2–4: tìm chữ số có nghĩa thứ 3, nhìn chữ số bên phải; số lớn giữ số 0 thay chỗ; số nhỏ giữ các số 0 ở đầu. Mark scheme: 2 số đúng được 1 điểm; KHÔNG chấp nhận 0.07010 hay 4 hoặc 4.0.",
            "Lesson 3.2, ideas 2–4: find the 3rd significant figure and look at the digit to its right; a big number keeps zeros as place holders; a small one keeps its leading zeros. Mark scheme: two right earn 1 mark; 0.07010, 4 or 4.0 are NOT accepted.") },
      ] },
    { id: "Q11", topic: T("Bảng giá trị và đồ thị đường thẳng", "Table of values and a straight-line graph"),
      stim: [TXT("Hàm số y = 1 − 2x. Bảng giá trị (table of values) của đề có ba cột: x = −2 (thiếu y) ; cột giữa cho y = 3 (thiếu x) ; x = 2 (thiếu y).",
        "The function is y = 1 − 2x. The paper's table of values has three columns: x = −2 (y missing) ; the middle column gives y = 3 (x missing) ; x = 2 (y missing)."),
        { type: "table", caption: T("Bảng của đề", "The paper's table"), head: ["x", "−2", "…", "2"], rows: [["y", "…", "3", "…"]] },
        SVG(Q11_GRID, "Lưới để vẽ: x từ −2 đến 2 (mỗi ô 0,5), y từ −6 đến 6", "Grid for the graph: x from −2 to 2 (each square 0.5), y from −6 to 6")],
      items: [
        { id: "a", marks: 2, ask: T("Điền ba ô trống của bảng.", "Fill in the three empty boxes of the table."),
          think: [T("Khi biết x: thay x vào 1 − 2x. Cẩn thận: nhân 2 với số âm.", "When x is known: substitute it into 1 − 2x. Careful when you multiply 2 by a negative number."),
            T("Khi biết y: giải phương trình 1 − 2x = (giá trị đó).", "When y is known: solve the equation 1 − 2x = (that value).")],
          links: [L(11, 2, 0), L(11, 1, 2), L(2, 2, 1)],
          fields: [num("y khi x = −2 / y when x = −2", 5), txt("x khi y = 3 / x when y = 3", "-1", ["−1", "x=-1"]), txt("y khi x = 2 / y when x = 2", "-3", ["−3", "minus 3", "âm 3"])],
          answer: A("x = −2: y = 1 − 2 × (−2) = 1 + 4 = 5 ; y = 3: 1 − 2x = 3 → −2x = 2 → x = -1 ; x = 2: y = 1 − 4 = -3 (minus 3, âm 3).",
            "x = −2: y = 1 − 2 × (−2) = 1 + 4 = 5 ; y = 3: 1 − 2x = 3 → −2x = 2 → x = -1 ; x = 2: y = 1 − 4 = -3 (minus 3, âm 3).",
            "Bài 11.2, ý 1: thay x vào hàm để tính y. Bài 11.1, ý 3: biết đầu ra thì giải phương trình tìm đầu vào. Bài 2.2, ý 2: cẩn thận với số âm. Mark scheme: cả bảng đúng được 2 điểm, 2 ô đúng được 1 điểm.",
            "Lesson 11.2, idea 1: substitute x into the function to get y. Lesson 11.1, idea 3: knowing the output, solve an equation for the input. Lesson 2.2, idea 2: take care with negatives. Mark scheme: the whole table earns 2 marks, two right values earn 1.") },
        { id: "b", marks: 1, ask: T("Vẽ đồ thị y = 1 − 2x trên lưới (x từ −2 đến 2).", "Draw the graph of y = 1 − 2x on the grid (x from −2 to 2)."),
          think: [T("Mỗi cột của bảng là một điểm (x, y). Chấm ba điểm đó.", "Each column of the table is a point (x, y). Plot those three points."),
            T("Ba điểm có thẳng hàng không? Dùng thước nối liền từ đầu này sang đầu kia của dải x.", "Are the three points in a straight line? Join them with a ruler right across the x range.")],
          links: [L(11, 2, 1), L(11, 2, 3)],
          scheme: [P("Đường thẳng kẻ bằng thước đi qua (−2, 5), (−1, 3) và (2, −3), kéo dài ít nhất từ (−2, 5) đến (2, −3)",
            "A ruled straight line through (−2, 5), (−1, 3) and (2, −3), reaching at least from (−2, 5) to (2, −3)",
            ["ruler", "thước", "straight", "thẳng", "(-2, 5)", "(2, -3)", "(−2, 5)", "(2, −3)"])],
          answer: A("Chấm (−2, 5), (−1, 3), (2, −3) rồi kẻ một đường thẳng bằng thước qua cả ba điểm, từ x = −2 đến x = 2 (đường đi xuống, qua (0, 1)).",
            "Plot (−2, 5), (−1, 3), (2, −3) and rule one straight line through all three, from x = −2 to x = 2 (it slopes down and passes (0, 1)).",
            "Bài 11.2, ý 2: mỗi cặp (x, y) là một điểm; vẽ các điểm rồi nối bằng đường thẳng. Ý 4: điểm nằm trên đồ thị khi tọa độ thỏa hàm số – (0, 1) giúp kiểm tra. Mark scheme: điểm thứ 3 cho đường thẳng đúng.",
            "Lesson 11.2, idea 2: each pair (x, y) is a point; plot them and join with a straight line. Idea 4: a point is on the graph when its coordinates fit the function – (0, 1) is a check. Mark scheme: the 3rd mark is for the correct ruled line.") },
      ] },
    { id: "Q12", topic: T("Máy hàm số và vị trí của các điểm", "A function machine and where points lie"),
      stim: [TXT("Angelique dùng máy hàm số (function machine) «nhân 5»: đầu vào là hoành độ x, đầu ra là tung độ y. Các điểm thỏa quy tắc này nằm trên đường thẳng của Angelique. Đề cho bảng 2 × 3: cột «nằm trên / không nằm trên đường của Angelique», hàng «dưới / trên / phía trên đường y = 10». Điểm (5, 1) đã được xếp sẵn vào ô «dưới y = 10 · không nằm trên đường».",
        "Angelique uses the function machine \"× 5\": the input is the x-coordinate and the output is the y-coordinate. Points that follow this rule lie on Angelique's line. The paper gives a 2 × 3 table: columns \"on / not on Angelique's line\", rows \"below / on / above the line y = 10\". The point (5, 1) is already placed in the cell \"below y = 10 · not on the line\".")],
      items: [
        { id: "a", marks: 2, ask: T("Xếp mỗi điểm vào đúng ô của bảng: (−10, 50), (−1, −5), (5, 10), (2.5, 12.5), (2, 10).", "Place each point in the correct cell of the table: (−10, 50), (−1, −5), (5, 10), (2.5, 12.5), (2, 10)."),
          think: [T("Điểm nằm trên đường của Angelique khi tung độ đúng bằng 5 lần hoành độ. Thử nhân.", "A point is on Angelique's line when its y-coordinate is exactly 5 times its x-coordinate. Multiply to test."),
            T("So tung độ (số thứ hai) với 10: nhỏ hơn, bằng hay lớn hơn?", "Compare the y-coordinate (the second number) with 10: smaller, equal or bigger?")],
          links: [L(9, 4, 1), L(11, 2, 3), L(9, 4, 2)],
          fields: [mc("(−10, 50)", CELLS, 5), mc("(−1, −5)", CELLS, 0), mc("(5, 10)", CELLS, 3), mc("(2.5, 12.5)", CELLS, 4), mc("(2, 10)", CELLS, 2)],
          answer: A("(−10, 50): 5 × (−10) = −50 ≠ 50, y > 10 → phía trên, không nằm trên đường. (−1, −5): đúng quy tắc, y < 10 → dưới, nằm trên đường. (5, 10): 5 × 5 = 25 ≠ 10 → trên y = 10, không nằm trên đường. (2.5, 12.5): đúng, y > 10 → phía trên, nằm trên đường. (2, 10): đúng, y = 10 → trên y = 10, nằm trên đường.",
            "(−10, 50): 5 × (−10) = −50 ≠ 50, y > 10 → above, not on the line. (−1, −5): fits the rule, y < 10 → below, on the line. (5, 10): 5 × 5 = 25 ≠ 10 → on y = 10, not on the line. (2.5, 12.5): fits, y > 10 → above, on the line. (2, 10): fits, y = 10 → on y = 10, on the line.",
            "Bài 9.4, ý 2: máy «× 5» là hàm y = 5x. Bài 11.2, ý 4: điểm nằm trên đồ thị khi thay x ra đúng y. Đường y = 10 là đường nằm ngang: so tung độ với 10. Mark scheme: 3 hoặc 4 điểm đúng được 1 điểm, cả 5 được 2.",
            "Lesson 9.4, idea 2: the machine \"× 5\" is the function y = 5x. Lesson 11.2, idea 4: a point is on the graph when substituting x gives its y. The line y = 10 is horizontal: compare the y-coordinate with 10. Mark scheme: 3 or 4 right earn 1 mark, all 5 earn 2.") },
      ] },
  ] });
})();

// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 – SPECIMEN (sample) paper, 2020.
// Real paper: docs/exams/math8/stage8_2020s_p2_qp.pdf + stage8_2020s_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 12–21 (part "b"). Questions 1–11 live in pt8-2020s-p2-a.js.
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
  const CELLS = [T("Trên đường – phía trên trục x", "On the line – above the x-axis"), T("Trên đường – phía dưới trục x", "On the line – below the x-axis"),
    T("Trên đường – nằm trên trục x", "On the line – on the x-axis"), T("Không trên đường – phía trên trục x", "Not on the line – above the x-axis"),
    T("Không trên đường – phía dưới trục x", "Not on the line – below the x-axis"), T("Không trên đường – nằm trên trục x", "Not on the line – on the x-axis")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2020s-p2"; });
  if (!ex) { ex = { id: "pt8-2020s-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề mẫu 2020)", "Progression Test Maths Stage 8 – Paper 2 (specimen paper, 2020)");
  ex.note = T("Đề mẫu của Cambridge (chương trình từ 2020): 21 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A Cambridge specimen paper (curriculum from 2020): 21 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (tracing paper optional).");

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
  const DASH = " stroke-dasharray='5 4' stroke-width='1.2'";
  // a dotted coordinate grid with axes; X(x) = x0 + s(x − xa), Y(y) = y0 + s(yb − y)
  const coordGrid = function (xa, xb, ya, yb, s, x0, y0, w, h) {
    const GX = function (x) { return x0 + s * (x - xa); };
    const GY = function (y) { return y0 + s * (yb - y); };
    let g = SVG0(w, h) + "<g stroke-width='0.5' stroke-opacity='0.35' stroke-dasharray='2 2'>";
    for (let x = xa; x <= xb; x++) g += line(GX(x), GY(yb), GX(x), GY(ya));
    for (let y = ya; y <= yb; y++) g += line(GX(xa), GY(y), GX(xb), GY(y));
    g += "</g>" + line(GX(xa), GY(0), GX(xb) + 14, GY(0)) + line(GX(0), GY(ya), GX(0), GY(yb) - 12);
    g += "<path d='M" + (GX(xb) + 8) + " " + (GY(0) - 4) + " L" + (GX(xb) + 14) + " " + GY(0) + " L" + (GX(xb) + 8) + " " + (GY(0) + 4) + "'/>";
    g += "<path d='M" + (GX(0) - 4) + " " + (GY(yb) - 6) + " L" + GX(0) + " " + (GY(yb) - 12) + " L" + (GX(0) + 4) + " " + (GY(yb) - 6) + "'/>";
    for (let x = xa; x <= xb; x++) if (x !== 0) g += tx(GX(x), GY(0) + 13, String(x).replace("-", "−"), "middle", 9);
    for (let y = ya; y <= yb; y++) if (y !== 0) g += tx(GX(0) - 4, GY(y) + 3, String(y).replace("-", "−"), "end", 9);
    g += tx(GX(0) - 4, GY(0) + 13, "0", "end", 9) + tx(GX(xb) + 18, GY(0) + 4, "x", "start", 12, true) + tx(GX(0) + 6, GY(yb) - 6, "y", "start", 12, true);
    return { svg: g, GX: GX, GY: GY };
  };

  // Q14(a): a square cut by one vertical and one horizontal line (not to scale)
  const Q14_SQUARE = SVG0(360, 230) +
    "<rect x='40' y='40' width='180' height='180'/>" + line(155, 40, 155, 220) + line(40, 170, 220, 170) +
    line(155, 24, 220, 24) + "<path d='M161 20 L155 24 L161 28 M214 20 L220 24 L214 28'/>" + tx(188, 18, "4 cm", "middle", 12) +
    line(236, 40, 236, 170) + "<path d='M232 46 L236 40 L240 46 M232 164 L236 170 L240 164'/>" + tx(242, 110, "9 cm", "start", 12) +
    tx(97, 108, "63 cm²", "middle", 13) + tx(350, 200, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q14(b): trapezium, parallel sides 7.5 cm (top) and 14.5 cm (bottom), perpendicular height 5.4 cm (dashed)
  const Q14_TRAP = SVG0(360, 170) +
    "<polygon points='20,140 57,25 193,25 290,140'/>" + line(80, 25, 80, 140, DASH) + "<path d='M80 130 H90 V140' stroke-width='1'/>" +
    tx(125, 18, "7.5 cm", "middle", 12) + tx(155, 158, "14.5 cm", "middle", 12) + tx(86, 86, "5.4 cm", "start", 12) +
    tx(352, 80, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q16(b): empty grid x −4..7, y −4..7 for drawing y = 2x − 1
  const Q16_GRID = coordGrid(-4, 7, -4, 7, 22, 30, 24, 320, 300).svg + "</svg>";

  // Q19: triangular prism; front triangle L(20,180) R(148,180) T(148,85); back = front + (222, −65)
  const Q19_PRISM = SVG0(480, 215) +
    "<polygon points='20,180 148,180 148,85'/>" + line(148, 85, 370, 20) + line(148, 180, 370, 115) + line(370, 115, 370, 20) +
    line(20, 180, 242, 115, DASH) + line(242, 115, 370, 115, DASH) + line(242, 115, 370, 20, DASH) +
    "<path d='M138 180 V170 H148 M360 115 V105 H370' stroke-width='1'/>" +
    tx(70, 125, "12.5 cm", "end", 12) + tx(84, 198, "10 cm", "middle", 12) + tx(270, 166, "16.5 cm", "middle", 12) + tx(376, 72, "7.5 cm", "start", 12) +
    tx(472, 40, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q20(b): triangle ABC with AB extended beyond B to D; angle C = x°, angle A = 50°, angle CBD marked (arc only)
  const Q20_TRI = SVG0(330, 245) +
    "<path d='M50 25 L217 226 L32 213 L102 90'/>" +
    "<path d='M93.3 79.1 A14 14 0 0 0 95.1 102.2 M39.9 199.1 A16 16 0 0 1 48 214.1 M205.4 212.2 A18 18 0 0 0 199.1 224.7' stroke-width='1'/>" +
    tx(44, 18, "D", "middle", 14, true) + tx(112, 92, "B", "start", 14, true) + tx(182, 219, "50°", "middle", 11) +
    tx(22, 220, "C", "end", 14, true) + tx(52, 209, "x°", "start", 11, true) + tx(225, 236, "A", "start", 14, true) +
    tx(322, 100, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q21: scatter graph, quiz score 0..6 (x), test score 0..5 (y); points (2,3) (3,4) (5,2)
  const Q21_SCATTER = (function () {
    const X0 = function (x) { return 70 + 36 * x; };
    const Y0 = function (y) { return 210 - 36 * y; };
    let s = SVG0(330, 260) + "<g stroke-width='0.5' stroke-opacity='0.35' stroke-dasharray='2 2'>";
    for (let x = 1; x <= 6; x++) s += line(X0(x), Y0(0), X0(x), Y0(5));
    for (let y = 1; y <= 5; y++) s += line(X0(0), Y0(y), X0(6), Y0(y));
    s += "</g>" + line(X0(0), Y0(0), X0(6) + 14, Y0(0)) + line(X0(0), Y0(0), X0(0), Y0(5) - 12);
    s += "<path d='M" + (X0(6) + 8) + " " + (Y0(0) - 4) + " L" + (X0(6) + 14) + " " + Y0(0) + " L" + (X0(6) + 8) + " " + (Y0(0) + 4) + "'/>";
    s += "<path d='M" + (X0(0) - 4) + " " + (Y0(5) - 6) + " L" + X0(0) + " " + (Y0(5) - 12) + " L" + (X0(0) + 4) + " " + (Y0(5) - 6) + "'/>";
    for (let x = 0; x <= 6; x++) s += tx(X0(x), Y0(0) + 14, String(x), "middle", 10);
    for (let y = 1; y <= 5; y++) s += tx(X0(0) - 6, Y0(y) + 4, String(y), "end", 10);
    [[2, 3], [3, 4], [5, 2]].forEach(function (p) {
      const a = X0(p[0]); const b = Y0(p[1]);
      s += "<path d='M" + (a - 4) + " " + (b - 4) + " L" + (a + 4) + " " + (b + 4) + " M" + (a - 4) + " " + (b + 4) + " L" + (a + 4) + " " + (b - 4) + "'/>";
    });
    s += tx(178, 250, "Score in a quiz", "middle", 12) + tx(8, 100, "Maths", "start", 11) + tx(8, 114, "test", "start", 11) + tx(8, 128, "score", "start", 11);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "b", order: 2, title: T("Câu 12–21", "Questions 12–21"), questions: [
    { id: "Q12", topic: T("Mở ngoặc (expand) rồi rút gọn", "Expand and simplify"), items: [
      { id: "a", marks: 2, ask: T("Mở ngoặc rồi rút gọn biểu thức 5x + 3x(4 − 2x).", "Expand the brackets and simplify the expression 5x + 3x(4 − 2x)."),
        think: [T("Nhân 3x với TỪNG số hạng trong ngoặc; chú ý dấu trừ và x × x.", "Multiply 3x by EACH term in the bracket; watch the minus sign and x × x."),
          T("Sau đó gộp các số hạng đồng dạng: số hạng có x với số hạng có x. Số hạng có x² thì không gộp được với chúng.", "Then collect like terms: x-terms with x-terms. The x² term cannot be combined with them.")],
        links: [L(2, 3, 0), L(2, 3, 1), L(2, 3, 4)], fields: [txt("=", "17x-6x²", ["17x-6x^2", "-6x²+17x", "-6x^2+17x"])],
        answer: A("3x × 4 = 12x ; 3x × (−2x) = −6x² ; 5x + 12x − 6x² = 17x − 6x²", "3x × 4 = 12x ; 3x × (−2x) = −6x² ; 5x + 12x − 6x² = 17x − 6x²",
          "Bài 2.3, ý 1–2: nhân số hạng ngoài ngoặc với mọi số hạng trong ngoặc, x × x = x². Ý 5: gộp 5x + 12x. Mark scheme: mở ngoặc đúng 12x − 6x² được 1 điểm.",
          "Lesson 2.3, ideas 1–2: multiply the outside term by every term inside, x × x = x². Idea 5: collect 5x + 12x. Mark scheme: the correct expansion 12x − 6x² earns 1 mark.") },
    ] },
    { id: "Q13", topic: T("Điểm nằm trên đường thẳng", "Points on a straight-line graph"), items: [
      { id: "a", marks: 1, ask: T("Lily vẽ đồ thị y = 2x. Viết tọa độ (coordinates) của hai điểm nằm trên đường này.", "Lily draws the graph of y = 2x. Write down the coordinates of two points on this line."),
        think: [T("Chọn một giá trị x bất kỳ rồi tính y = 2 × x.", "Choose any value of x and work out y = 2 × x."),
          T("Kiểm tra: tọa độ y có gấp đôi tọa độ x không?", "Check: is the y-coordinate double the x-coordinate?")],
        links: [L(11, 2, 0), L(11, 2, 3)],
        scheme: [P("Hai cặp tọa độ (x, y) mà y gấp đôi x, ví dụ (1, 2) và (3, 6); (0, 0) cũng được", "Two coordinate pairs (x, y) where y is double x, for example (1, 2) and (3, 6); (0, 0) is also accepted",
          ["(1, 2)", "(2, 4)", "(3, 6)", "(0, 0)", "double", "gấp đôi"])],
        answer: A("Ví dụ x = 1 → y = 2, được (1, 2); x = 3 → y = 6, được (3, 6). Mọi cặp có y = 2x đều đúng, kể cả (0, 0) hay (−1, −2).",
          "For example x = 1 → y = 2, giving (1, 2); x = 3 → y = 6, giving (3, 6). Any pair with y = 2x is right, including (0, 0) or (−1, −2).",
          "Bài 11.2, ý 1: thay x vào hàm số để tính y. Ý 4: một điểm nằm trên đồ thị khi tọa độ của nó thỏa phương trình.",
          "Lesson 11.2, idea 1: substitute x into the function to get y. Idea 4: a point is on the graph when its coordinates fit the equation.") },
      { id: "b", marks: 2,
        stim: [TXT("Lily vẽ thêm đường y = x + 2. Đề có một bảng 3 hàng (phía TRÊN trục x / phía DƯỚI trục x / NẰM TRÊN trục x) và 2 cột (TRÊN đường y = x + 2 / KHÔNG trên đường). Điểm (1, 3) đã được xếp sẵn: trên đường, phía trên trục x. Cần xếp năm điểm: (0, −2), (−3, −1), (0, 0), (0, 3), (−2, 0).",
          "Lily then draws the line y = x + 2. The paper has a table with 3 rows (ABOVE the x-axis / BELOW the x-axis / ON the x-axis) and 2 columns (ON the line y = x + 2 / NOT on the line). The point (1, 3) is done for you: on the line, above the x-axis. Five points to place: (0, −2), (−3, −1), (0, 0), (0, 3), (−2, 0).")],
        ask: T("Xếp mỗi điểm vào đúng ô của bảng.", "Put each point in the correct cell of the table."),
        think: [T("Trên đường hay không: thay x vào x + 2 – có ra đúng y không?", "On the line or not: put x into x + 2 – do you get exactly y?"),
          T("Trên/dưới/nằm trên trục x: chỉ cần nhìn dấu của y (dương, âm hay bằng 0).", "Above/below/on the x-axis: just look at the sign of y (positive, negative or zero).")],
        links: [L(11, 2, 3), L(11, 2, 4)],
        fields: [mc("(0, −2)", CELLS, 4), mc("(−3, −1)", CELLS, 1), mc("(0, 0)", CELLS, 5), mc("(0, 3)", CELLS, 3), mc("(−2, 0)", CELLS, 2)],
        answer: A("(0, −2): 0 + 2 = 2 ≠ −2 → không trên đường, y âm → dưới trục x. (−3, −1): −3 + 2 = −1 → trên đường, dưới trục x. (0, 0): không trên đường, nằm trên trục x. (0, 3): 0 + 2 = 2 ≠ 3 → không trên đường, trên trục x. (−2, 0): −2 + 2 = 0 → trên đường, nằm trên trục x.",
          "(0, −2): 0 + 2 = 2 ≠ −2 → not on the line, y negative → below the x-axis. (−3, −1): −3 + 2 = −1 → on the line, below. (0, 0): not on the line, on the x-axis. (0, 3): 0 + 2 = 2 ≠ 3 → not on the line, above. (−2, 0): −2 + 2 = 0 → on the line, on the x-axis.",
          "Bài 11.2, ý 4: điểm nằm trên đồ thị khi thay x ra đúng y. Ý 5: trên trục x thì y = 0. Mark scheme: 3 hoặc 4 điểm đúng được 1 điểm, đủ 5 được 2 điểm.",
          "Lesson 11.2, idea 4: a point is on the graph when x gives exactly its y. Idea 5: on the x-axis y = 0. Mark scheme: 3 or 4 correct earn 1 mark, all 5 earn 2.") },
    ] },
    { id: "Q14", topic: T("Diện tích hình chữ nhật và hình thang", "Area of rectangles and a trapezium"), items: [
      { id: "a", marks: 2,
        stim: [TXT("Một hình vuông bị hai đường thẳng (một đứng, một ngang) cắt thành bốn hình chữ nhật. Hình chữ nhật lớn nhất có diện tích (area) 63 cm² và cao 9 cm; cột bên phải rộng 4 cm.",
          "A square is cut into four rectangles by two straight lines (one vertical, one horizontal). The largest rectangle has an area of 63 cm² and is 9 cm tall; the right-hand column is 4 cm wide."),
          SVG(Q14_SQUARE, "Hình vuông chia bốn: hình lớn 63 cm² ở trên bên trái, cao 9 cm; cột phải rộng 4 cm (không đúng tỉ lệ)", "The square in four parts: the large 63 cm² rectangle top-left, 9 cm tall; the right column 4 cm wide (not to scale)")],
        ask: T("Tính diện tích hình chữ nhật NHỎ NHẤT (góc dưới bên phải).", "Work out the area of the SMALLEST rectangle (bottom right)."),
        think: [T("Biết diện tích và chiều cao của hình lớn: chiều rộng của nó là bao nhiêu?", "You know the area and height of the large rectangle: how wide is it?"),
          T("Hình vuông có bốn cạnh bằng nhau. Cạnh hình vuông dài bao nhiêu? Phần còn lại phía dưới cao bao nhiêu?", "A square has four equal sides. How long is a side? How tall is the strip left at the bottom?")],
        links: [L(7, 4, 4), L(8, 1, 4)], fields: [num("cm²", 8, 0, "cm²")],
        answer: A("Rộng hình lớn = 63 ÷ 9 = 7 cm ; cạnh hình vuông = 7 + 4 = 11 cm ; phần dưới cao 11 − 9 = 2 cm ; hình nhỏ nhất = 4 × 2 = 8 cm²",
          "Width of the large rectangle = 63 ÷ 9 = 7 cm ; side of the square = 7 + 4 = 11 cm ; bottom strip = 11 − 9 = 2 cm ; smallest = 4 × 2 = 8 cm²",
          "Bài 7.4, ý 5: diện tích hình chữ nhật = dài × rộng, nên cạnh = diện tích ÷ cạnh kia. Bài 8.1, ý 5: hình vuông là hình chữ nhật có bốn cạnh bằng nhau. Mark scheme: tìm được cạnh 7 hoặc 2 được 1 điểm.",
          "Lesson 7.4, idea 5: area of a rectangle = length × width, so a side = area ÷ the other side. Lesson 8.1, idea 5: a square is a rectangle with four equal sides. Mark scheme: finding the side 7 or 2 earns 1 mark.") },
      { id: "b", marks: 2,
        stim: [SVG(Q14_TRAP, "Hình thang: cạnh song song 7.5 cm (trên) và 14.5 cm (dưới); chiều cao vuông góc 5.4 cm (nét đứt) – không đúng tỉ lệ",
          "Trapezium: parallel sides 7.5 cm (top) and 14.5 cm (bottom); perpendicular height 5.4 cm (dashed) – not to scale")],
        ask: T("Tính diện tích hình thang (trapezium).", "Calculate the area of the trapezium."),
        think: [T("Hai cạnh nào song song? Chiều cao nào vuông góc với chúng?", "Which two sides are parallel? Which height is perpendicular to them?"),
          T("Cộng hai cạnh song song, nhân chiều cao, rồi lấy một nửa.", "Add the parallel sides, multiply by the height, then halve.")],
        links: [L(15, 2, 2), L(15, 2, 3)], fields: [num("cm²", 59.4, 0, "cm²")],
        answer: A("½ × (7.5 + 14.5) × 5.4 = ½ × 22 × 5.4 = 59.4 cm²", "½ × (7.5 + 14.5) × 5.4 = ½ × 22 × 5.4 = 59.4 cm²",
          "Bài 15.2, ý 3: diện tích hình thang = ½ × (a + b) × h. Mark scheme: viết đúng phép tính được 1 điểm; chia thành hình chữ nhật và tam giác cũng được.",
          "Lesson 15.2, idea 3: area of a trapezium = ½ × (a + b) × h. Mark scheme: a correct method earns 1 mark; splitting into a rectangle and triangles is fine too.") },
    ] },
    { id: "Q15", topic: T("Mặt, đỉnh và cạnh của hình khối", "Faces, vertices and edges"), items: [
      { id: "a", marks: 1, ask: T("Một hình khối 3D có 12 đỉnh (vertices) và 30 cạnh. Hình này có bao nhiêu mặt?", "A 3D shape has 12 vertices and 30 edges. How many faces does it have?"),
        think: [T("Có một công thức nối số mặt, số đỉnh và số cạnh của mọi hình khối có mặt phẳng.", "There is a formula linking faces, vertices and edges for any solid with flat faces."),
          T("Thay số đỉnh và số cạnh vào rồi giải để tìm số mặt.", "Put in the vertices and edges, then solve for the faces.")],
        links: [L(8, 3, 1)], fields: [num("Số mặt / Faces", 20)],
        answer: A("F + V = E + 2 → F + 12 = 30 + 2 = 32 → F = 20 (đó là khối hai mươi mặt đều).", "F + V = E + 2 → F + 12 = 30 + 2 = 32 → F = 20 (it is an icosahedron).",
          "Bài 8.3, ý 2: công thức Euler F + V = E + 2 cho hình khối có mặt phẳng.", "Lesson 8.3, idea 2: Euler's formula F + V = E + 2 for solids with flat faces.") },
    ] },
    { id: "Q16", topic: T("Bảng giá trị và đồ thị y = 2x − 1", "Table of values and the graph of y = 2x − 1"), items: [
      { id: "a", marks: 2,
        stim: [{ type: "table", caption: T("Bảng giá trị (table of values) cho y = 2x − 1", "Table of values for y = 2x − 1"), head: ["x", "−1", "…", "3"], rows: [["y", "…", "−1", "…"]] }],
        ask: T("Điền ba ô trống của bảng.", "Fill in the three empty cells of the table."),
        think: [T("Biết x: thay vào 2x − 1 (nhân trước, trừ sau).", "When you know x: put it into 2x − 1 (multiply first, then subtract)."),
          T("Biết y = −1: x phải bằng bao nhiêu để 2x − 1 = −1? Giải ngược.", "When y = −1: what must x be so that 2x − 1 = −1? Work backwards.")],
        links: [L(11, 2, 0), L(2, 5, 1)],
        fields: [txt("y khi / when x = −1", "-3", ["−3"]), num("x khi / when y = −1", 0), num("y khi / when x = 3", 5)],
        answer: A("−3 ; 0 ; 5. Cách làm: x = −1: y = 2 × (−1) − 1 = −3 ; y = −1: 2x − 1 = −1 → 2x = 0 → x = 0 ; x = 3: y = 2 × 3 − 1 = 5",
          "−3 ; 0 ; 5. Working: x = −1: y = 2 × (−1) − 1 = −3 ; y = −1: 2x − 1 = −1 → 2x = 0 → x = 0 ; x = 3: y = 2 × 3 − 1 = 5",
          "Bài 11.2, ý 1: lập bảng giá trị bằng cách thay x vào hàm. Bài 2.5, ý 2: biết y thì giải phương trình để tìm x. Mark scheme: 1 hoặc 2 ô đúng được 1 điểm.",
          "Lesson 11.2, idea 1: build a table of values by substituting x. Lesson 2.5, idea 2: when you know y, solve the equation for x. Mark scheme: 1 or 2 correct earn 1 mark.") },
      { id: "b", marks: 2,
        stim: [SVG(Q16_GRID, "Lưới trống: x từ −4 đến 7, y từ −4 đến 7", "Empty grid: x from −4 to 7, y from −4 to 7")],
        ask: T("Vẽ đồ thị y = 2x − 1 trên lưới (trên giấy).", "Draw the graph of y = 2x − 1 on the grid (on paper)."),
        think: [T("Dùng ba cặp (x, y) trong bảng ở phần (a) làm ba điểm.", "Use the three (x, y) pairs from the table in part (a) as three points."),
          T("Ba điểm phải thẳng hàng. Nối bằng thước thành MỘT đường thẳng, kéo dài hết phần lưới đã chấm.", "The three points must be in a straight line. Join them with a ruler into ONE straight line across the plotted points.")],
        links: [L(11, 2, 1), L(11, 2, 2)],
        scheme: [P("Chấm đúng ba điểm của bảng: (−1, −3), (0, −1), (3, 5)", "Plots the three table points correctly: (−1, −3), (0, −1), (3, 5)",
          ["(-1, -3)", "(−1, −3)", "(0, -1)", "(0, −1)", "(3, 5)", "plot", "chấm"]),
          P("Kẻ bằng thước một đường thẳng đi qua các điểm, dài ít nhất từ (−1, −3) đến (3, 5)", "Rules one straight line through the points, reaching at least from (−1, −3) to (3, 5)",
            ["ruler", "thước", "straight", "thẳng", "line", "đường"])],
        answer: A("Chấm (−1, −3), (0, −1), (3, 5); kẻ bằng thước một đường thẳng qua cả ba, kéo dài ít nhất từ (−1, −3) đến (3, 5). Đường cắt trục y tại (0, −1), mỗi ô sang phải thì lên 2 ô.",
          "Plot (−1, −3), (0, −1), (3, 5); rule one straight line through all three, reaching at least from (−1, −3) to (3, 5). It crosses the y-axis at (0, −1) and rises 2 for every 1 across.",
          "Bài 11.2, ý 2: mỗi cặp trong bảng là một điểm, nối thành đường thẳng. Mark scheme: chấm đúng ba điểm (của bảng em) được 1 điểm; đường thẳng kẻ thước đúng được 2.",
          "Lesson 11.2, idea 2: each pair in the table is a point; join them into a straight line. Mark scheme: plotting the three points (from your table) earns 1 mark; the correct ruled line earns 2.") },
    ] },
    { id: "Q17", topic: T("Bánh xe đạp quay bao nhiêu vòng?", "How many turns does a bicycle wheel make?"), items: [
      { id: "a", marks: 3, ask: T("Bánh xe đạp có bán kính (radius) 33 cm. Xe đi được 400 m. Bánh xe quay bao nhiêu vòng để đi hết quãng đường này? Làm tròn đến số nguyên gần nhất.", "A bicycle wheel has a radius of 33 cm. The bicycle travels 400 m. How many times does the wheel turn to cover this distance? Give your answer to the nearest whole number."),
        think: [T("Mỗi vòng quay, xe đi được đúng một chu vi (circumference) bánh xe. Tính chu vi từ bán kính.", "Each turn moves the bicycle exactly one circumference of the wheel. Work out the circumference from the radius."),
          T("Đổi 400 m sang cm trước khi chia – hai đại lượng phải cùng đơn vị.", "Change 400 m into cm before dividing – both must be in the same unit."),
          T("Số vòng = quãng đường ÷ chu vi. Cuối cùng mới làm tròn.", "Number of turns = distance ÷ circumference. Round only at the end.")],
        links: [L(8, 2, 1), L(8, 2, 2), L(15, 3, 3)], fields: [num("Số vòng / Turns", 193)],
        answer: A("C = 2 × π × 33 ≈ 207.35 cm ; 400 m = 40 000 cm ; 40 000 ÷ 207.35 ≈ 192.9 → 193 vòng", "C = 2 × π × 33 ≈ 207.35 cm ; 400 m = 40 000 cm ; 40 000 ÷ 207.35 ≈ 192.9 → 193 turns",
          "Bài 8.2, ý 2: C = 2πr. Ý 3: dùng nút π của máy tính. Đổi đơn vị cùng loại (1 m = 100 cm). Mark scheme: 400 × 100 ÷ (2 × π × 33) được 2 điểm; chỉ tính đúng chu vi 2 × π × 33 (hay dùng πr thay vì 2πr) được 1 điểm.",
          "Lesson 8.2, idea 2: C = 2πr. Idea 3: use the calculator's π key. Use the same units (1 m = 100 cm). Mark scheme: 400 × 100 ÷ (2 × π × 33) earns 2 marks; only the circumference 2 × π × 33 (or πr instead of 2πr) earns 1.") },
    ] },
    { id: "Q18", topic: T("Xúc xắc nào có thể không cân đối (fair)?", "Which dice is probably not fair?"),
      stim: [TXT("Rajiv thí nghiệm với bốn con xúc xắc 6 mặt A, B, C, D. Mỗi con được gieo 60 lần và cậu đếm số lần ra mặt 6.", "Rajiv experiments with four 6-sided dice A, B, C and D. He rolls each one 60 times and counts how many times it lands on 6."),
        { type: "table", caption: T("Số lần ra mặt 6 trong 60 lần gieo", "Number of 6s in 60 rolls"), head: [T("Xúc xắc", "Dice"), "A", "B", "C", "D"], rows: [[T("Số lần ra 6", "Number of 6s"), 12, 11, 17, 9]] }],
      items: [
        { id: "a", marks: 1, ask: T("Con xúc xắc nào có nhiều khả năng KHÔNG cân đối (not fair) nhất?", "Which dice is most likely NOT to be fair?"),
          think: [T("Với xúc xắc cân đối, xác suất ra 6 là bao nhiêu? Gieo 60 lần thì mong đợi khoảng mấy lần ra 6?", "For a fair dice, what is the probability of a 6? In 60 rolls, about how many 6s do you expect?"),
            T("Con nào có kết quả lệch XA nhất so với số mong đợi?", "Which result is FURTHEST from the expected number?")],
          links: [L(13, 2, 2), L(13, 2, 4)], fields: [mc("Xúc xắc / Dice", ["A", "B", "C", "D"], 2)],
          answer: A("Mong đợi 60 × 1/6 = 10 lần. A lệch 2, B lệch 1, C lệch 7, D lệch 1 → C lệch xa nhất, có thể không cân đối.",
            "Expected 60 × 1/6 = 10 sixes. A is 2 away, B 1, C 7, D 1 → C is furthest away, so it is probably not fair.",
            "Bài 13.2, ý 3: số lần kỳ vọng = xác suất × số lần thử. Ý 5: kết quả lệch rất xa lý thuyết thì có thể xúc xắc không cân đối.",
            "Lesson 13.2, idea 3: expected number = probability × number of trials. Idea 5: a result very far from theory suggests the dice may not be fair.") },
      ] },
    { id: "Q19", topic: T("Nấu chảy lăng trụ thành các hình lập phương", "Melting a prism into cubes"),
      stim: [TXT("Một khối lăng trụ (prism) đặc bằng kim loại có mặt cắt ngang (cross-section) là tam giác vuông: hai cạnh góc vuông 10 cm và 7.5 cm, cạnh huyền 12.5 cm. Lăng trụ dài 16.5 cm. Người ta nấu chảy nó và đúc thành các hình lập phương cạnh 2.4 cm.",
        "A solid metal prism has a right-angled triangle as its cross-section: the two shorter sides are 10 cm and 7.5 cm, the longest side is 12.5 cm. The prism is 16.5 cm long. It is melted down and made into cubes with sides of 2.4 cm."),
        SVG(Q19_PRISM, "Lăng trụ tam giác: mặt trước là tam giác vuông (10 cm, 7.5 cm, cạnh huyền 12.5 cm); chiều dài 16.5 cm; nét đứt là cạnh khuất – không đúng tỉ lệ",
          "Triangular prism: the front face is a right-angled triangle (10 cm, 7.5 cm, hypotenuse 12.5 cm); length 16.5 cm; dashed lines are hidden edges – not to scale")],
      items: [
        { id: "a", marks: 4, ask: T("Đúc được tổng cộng bao nhiêu hình lập phương NGUYÊN VẸN?", "How many WHOLE cubes can be made altogether?"),
          think: [T("Thể tích (volume) kim loại không đổi khi nấu chảy. Tính thể tích lăng trụ trước: diện tích mặt cắt × chiều dài.", "The volume of metal stays the same when it is melted. First find the prism's volume: cross-section area × length."),
            T("Diện tích tam giác vuông dùng hai cạnh góc vuông – cạnh dài nhất không dùng đến. Đừng quên ½.", "The right-angled triangle's area uses the two shorter sides – the longest side is not needed. Do not forget the ½."),
            T("Chia cho thể tích một hình lập phương (cạnh × cạnh × cạnh). Chỉ đếm hình NGUYÊN VẸN: làm tròn thế nào?", "Divide by the volume of one cube (side × side × side). Count only WHOLE cubes: which way do you round?")],
          links: [L(15, 3, 1), L(15, 3, 2), L(1, 4, 0)], fields: [num("Số hình lập phương / Cubes", 44)],
          answer: A("Mặt cắt = ½ × 10 × 7.5 = 37.5 cm² ; thể tích = 37.5 × 16.5 = 618.75 cm³ ; một hình lập phương = 2.4³ = 13.824 cm³ ; 618.75 ÷ 13.824 ≈ 44.76 → chỉ đúc được 44 hình nguyên vẹn (không làm tròn lên 45).",
            "Cross-section = ½ × 10 × 7.5 = 37.5 cm² ; volume = 37.5 × 16.5 = 618.75 cm³ ; one cube = 2.4³ = 13.824 cm³ ; 618.75 ÷ 13.824 ≈ 44.76 → only 44 whole cubes (do not round up to 45).",
            "Bài 15.3, ý 2–3: thể tích lăng trụ = diện tích mặt cắt × chiều dài; mặt cắt tam giác = ½ × đáy × cao. Bài 1.4, ý 1: 2.4³ = 2.4 × 2.4 × 2.4. Mark scheme: chỉ 44 được 4 điểm; 45 hoặc 44.759 được 3; 618.75 được 2; 13.824, 37.5 hay 1237.5 được 1.",
            "Lesson 15.3, ideas 2–3: prism volume = cross-section area × length; a triangle cross-section = ½ × base × height. Lesson 1.4, idea 1: 2.4³ = 2.4 × 2.4 × 2.4. Mark scheme: only 44 earns 4 marks; 45 or 44.759 earns 3; 618.75 earns 2; 13.824, 37.5 or 1237.5 earns 1.") },
      ] },
    { id: "Q20", topic: T("Góc trong tứ giác và góc ngoài (exterior angle) của tam giác", "Angles in a quadrilateral and an exterior angle of a triangle"), items: [
      { id: "a", marks: 2, ask: T("Một tứ giác (quadrilateral) có ít nhất một góc vuông và có ĐÚNG hai góc bằng nhau. Một góc của nó là 70°. Viết hai bộ bốn góc KHÁC NHAU (mỗi bộ bắt đầu bằng 70°) có thể là các góc của tứ giác này.",
        "A quadrilateral has at least one right angle and EXACTLY two equal angles. One of its angles is 70°. Write two DIFFERENT sets of four angles (each starting with 70°) that could be its angles."),
        think: [T("Bốn góc của một tứ giác cộng lại bằng bao nhiêu? Trừ đi 70° và 90° thì còn lại bao nhiêu cho hai góc kia?", "What do the four angles of a quadrilateral add up to? Take away 70° and 90°: how much is left for the other two?"),
          T("«Đúng hai góc bằng nhau» có thể là hai góc còn lại bằng nhau, hoặc một góc bằng 70°, hoặc thêm một góc vuông nữa – thử từng khả năng.", "'Exactly two equal angles' could be the last two equal, or one more 70°, or a second right angle – try each case."),
          T("Kiểm tra: không được có BA góc bằng nhau.", "Check: there must not be THREE equal angles.")],
        links: [X(8, 1), L(8, 1, 1)],
        scheme: [P("Một bộ đúng, tổng 360°: 70°, 90°, 100°, 100° hoặc 70°, 90°, 70°, 130° hoặc 70°, 90°, 90°, 110°", "One correct set adding to 360°: 70°, 90°, 100°, 100° or 70°, 90°, 70°, 130° or 70°, 90°, 90°, 110°",
          ["100", "130", "110", "360"]),
          P("Bộ thứ hai cũng đúng và gồm các số KHÁC bộ thứ nhất (không chỉ đổi thứ tự)", "A second correct set with DIFFERENT numbers from the first (not just a new order)",
            ["different", "khác", "100", "130", "110"])],
        answer: A("Tổng 360°; 360 − 70 − 90 = 200. Ba khả năng: 70°, 90°, 100°, 100° ; 70°, 90°, 70°, 130° ; 70°, 90°, 90°, 110°. Viết hai trong ba bộ này.",
          "The sum is 360°; 360 − 70 − 90 = 200. Three possibilities: 70°, 90°, 100°, 100° ; 70°, 90°, 70°, 130° ; 70°, 90°, 90°, 110°. Write two of these three sets.",
          "Mở rộng 8.1: tổng các góc trong của tứ giác là 360° (hai tam giác). Sau khi có 70° và 90°, hai góc còn lại cộng lại 200°; chọn sao cho có đúng một cặp bằng nhau. Mark scheme: một bộ đúng được 1 điểm.",
          "Going further 8.1: the angles of a quadrilateral add up to 360° (two triangles). With 70° and 90° placed, the other two add to 200°; choose them so exactly one pair is equal. Mark scheme: one correct set earns 1 mark.") },
      { id: "b", marks: 1,
        stim: [TXT("Tam giác ABC có góc C = x° và góc A = 50°. Cạnh AB được kéo dài qua B đến D, nên ABD là một đường thẳng.", "Triangle ABC has angle C = x° and angle A = 50°. Side AB is extended beyond B to D, so ABD is a straight line."),
          SVG(Q20_TRI, "Tam giác ABC; D nằm trên đường AB kéo dài qua B; góc CBD được đánh dấu – không đúng tỉ lệ", "Triangle ABC; D lies on AB extended beyond B; angle CBD is marked – not to scale")],
        ask: T("Viết biểu thức (expression) theo x cho góc CBD.", "Write down an expression, in terms of x, for the angle CBD."),
        think: [T("Góc CBD nằm ngoài tam giác, kề với góc trong ABC. Nó là loại góc gì?", "Angle CBD is outside the triangle, next to the inside angle ABC. What kind of angle is it?"),
          T("Góc ngoài liên hệ thế nào với hai góc trong KHÔNG kề với nó (ở C và ở A)?", "How is an exterior angle linked to the two inside angles NOT next to it (at C and at A)?")],
        links: [L(5, 2, 2), L(5, 2, 0)], fields: [txt("CBD =", "x+50", ["50+x", "x+50°", "50+x°"])],
        answer: A("CBD là góc ngoài tại B, bằng tổng hai góc trong không kề: CBD = x + 50 (độ). (Hoặc: ABC = 180 − 50 − x, nên CBD = 180 − ABC = x + 50.)",
          "CBD is the exterior angle at B, equal to the sum of the two opposite interior angles: CBD = x + 50 (degrees). (Or: ABC = 180 − 50 − x, so CBD = 180 − ABC = x + 50.)",
          "Bài 5.2, ý 1: kéo dài một cạnh tạo ra góc ngoài. Ý 3: góc ngoài bằng tổng hai góc trong không kề với nó.",
          "Lesson 5.2, idea 1: extending a side makes an exterior angle. Idea 3: an exterior angle equals the sum of the two interior angles not next to it.") },
    ] },
    { id: "Q21", topic: T("Đồ thị phân tán và đường thẳng khớp nhất", "Scatter graphs and lines of best fit"),
      stim: [TXT("Mike muốn biết điểm một bài đố vui (quiz) và điểm bài kiểm tra toán của các bạn trong lớp có liên hệ với nhau không. Cậu chỉ lấy dữ liệu của 3 bạn trong lớp 30 người và vẽ đồ thị phân tán (scatter graph). Ba điểm: (2, 3), (3, 4), (5, 2) (điểm quiz, điểm toán).",
        "Mike wants to know if the score in a quiz and the score in a maths test are related for people in his class. He collects data from just 3 people out of his class of 30 and draws a scatter graph. The three points: (2, 3), (3, 4), (5, 2) (quiz score, maths score)."),
        SVG(Q21_SCATTER, "Đồ thị phân tán: trục ngang là điểm quiz (0–6), trục đứng là điểm toán (0–5); ba dấu × tại (2, 3), (3, 4), (5, 2)",
          "Scatter graph: across is the quiz score (0–6), up is the maths test score (0–5); three crosses at (2, 3), (3, 4), (5, 2)")],
      items: [
        { id: "a", marks: 1, ask: T("Mike nói: «Điểm quiz cao hơn thì điểm toán cũng cao hơn». Giải thích Mike có thể cải thiện cuộc điều tra thế nào để kiểm tra điều này.",
          "Mike says, 'A higher quiz score goes with a higher maths test score.' Explain how Mike can improve his investigation to test whether this is true."),
          think: [T("3 người trong 30 người – mẫu (sample) này lớn hay nhỏ?", "3 people out of 30 – is this sample big or small?"),
            T("Chỉ với 3 điểm có thấy được xu hướng không? Cần thêm gì?", "Can you see a trend from only 3 points? What does he need more of?")],
          links: [L(6, 2, 3), X(16, 5)],
          scheme: [P("Cần thu thập thêm dữ liệu: hỏi nhiều bạn hơn (ví dụ cả lớp 30 người), vì 3 người là quá ít", "He needs to collect more data: ask more people (for example the whole class of 30), because 3 people are too few",
            ["more", "nhiều", "thêm", "whole class", "cả lớp", "30", "bigger", "lớn hơn"])],
          answer: A("Mike cần thu thập thêm dữ liệu – hỏi nhiều bạn hơn, tốt nhất là cả lớp 30 người. Ba điểm quá ít để thấy mối liên hệ.",
            "Mike needs to collect more data – ask more people, ideally the whole class of 30. Three points are too few to show a relationship.",
            "Bài 6.2, ý 4: mẫu lớn thường chính xác hơn. Mở rộng 16.5: kết luận về mối liên hệ cần nhiều điểm dữ liệu. Mark scheme nhận mọi nhận xét đúng về việc cần thêm dữ liệu.",
            "Lesson 6.2, idea 4: a bigger sample is usually more accurate. Going further 16.5: a conclusion about a relationship needs many data points. The mark scheme accepts any correct comment about needing more data.") },
        { id: "b", marks: 1,
          stim: [TXT("Ba câu cần xét: (1) đi qua gốc tọa độ (origin); (2) có hệ số góc (gradient) dương; (3) đi gần các điểm nhất có thể.",
            "Three statements: (1) go through the origin; (2) have a positive gradient; (3) pass as close as possible to the points.")],
          ask: T("Mỗi câu sau về đường thẳng khớp nhất (line of best fit) trên đồ thị phân tán là đúng hay sai? «Đường thẳng khớp nhất LUÔN LUÔN phải …»",
          "Is each statement about lines of best fit on a scatter graph true or false? 'A line of best fit must ALWAYS …'"),
          think: [T("Đường khớp nhất được kẻ để làm gì: để đi qua một điểm cố định, hay để đi theo đám điểm?", "What is a line of best fit drawn for: to pass through a fixed point, or to follow the cloud of points?"),
            T("Nếu điểm toán GIẢM khi điểm quiz tăng thì đường sẽ đi lên hay đi xuống?", "If the test score FALLS as the quiz score rises, does the line go up or down?")],
          links: [X(16, 5)],
          fields: [mc("… đi qua gốc tọa độ (origin) / … go through the origin", TF, 1), mc("… có hệ số góc (gradient) dương / … have a positive gradient", TF, 1),
            mc("… đi gần các điểm nhất có thể / … pass as close as possible to the points", TF, 0)],
          answer: A("Sai (không cần đi qua gốc tọa độ) ; Sai (tương quan âm thì hệ số góc âm) ; Đúng (đường đi gần các điểm nhất có thể).",
            "False (it need not go through the origin) ; False (negative correlation gives a negative gradient) ; True (it passes as close as possible to the points).",
            "Mở rộng 16.5: đường thẳng khớp nhất đi gần các điểm nhất có thể; nó không bắt buộc qua (0, 0) và đi xuống khi tương quan âm. Cả ba đúng mới được điểm.",
            "Going further 16.5: a line of best fit passes as close to the points as possible; it need not go through (0, 0) and slopes down for negative correlation. All three must be right for the mark.") },
      ] },
  ] });
})();

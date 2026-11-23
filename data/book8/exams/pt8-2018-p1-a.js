// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2018, 45 marks, 55 min,
// no calculator). Real past paper: docs/exams/math8/stage8_2018_p1_qp.pdf (+ stage8_2018_ms.pdf, Paper 1 part).
// Format: EXAM_GUIDE.md. This file: questions 1–12 (part "a"). Questions 13–23 live in pt8-2018-p1-b.js.
// Key terms: glossary-pt8-2018-p1.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2018-p1"; });
  if (!ex) { ex = { id: "pt8-2018-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2018)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2018)");
  ex.note = T("Đề thật của Cambridge: 23 câu, 45 điểm, 55 phút, KHÔNG dùng máy tính. Cần bộ dụng cụ hình học (thước kẻ…); giấy can tùy chọn.",
    "A real Cambridge paper: 23 questions, 45 marks, 55 minutes, NO calculator. You need geometrical instruments (ruler…); tracing paper is optional.");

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
  // light grid: vertical lines every dx from x0 to x1, horizontal every dy from y0 to y1
  const grid = function (x0, x1, dx, y0, y1, dy) {
    let s = "<g stroke-width='0.5' stroke-opacity='0.35'>";
    for (let x = x0; x <= x1 + 0.01; x += dx) s += line(+x.toFixed(2), y0, +x.toFixed(2), y1);
    for (let y = y0; y <= y1 + 0.01; y += dy) s += line(x0, +y.toFixed(2), x1, +y.toFixed(2));
    return s + "</g>";
  };

  // Q3: empty grid, x from −2 to 8, y from −2 to 12; 24 px per unit, 2 small squares per unit. Origin at (88, 308).
  const Q3_GRID = (function () {
    const ox = 88, oy = 308, u = 24;
    let s = SVG0(330, 360) + grid(40, 280, 12, 20, 356, 12);
    s += line(40, oy, 292, oy) + "<path d='M292 304 l8 4 l-8 4 z' fill='currentColor'/>" + line(ox, 356, ox, 12) + "<path d='M84 12 l4 -8 l4 8 z' fill='currentColor'/>";
    for (let x = -2; x <= 8; x++) if (x !== 0) s += line(ox + x * u, oy - 3, ox + x * u, oy + 3) + tx(ox + x * u, oy + 15, String(x).replace("-", "−"), "middle", 10);
    for (let y = -2; y <= 12; y++) if (y !== 0) s += line(ox - 3, oy - y * u, ox + 3, oy - y * u) + tx(ox - 6, oy - y * u + 4, String(y).replace("-", "−"), "end", 10);
    s += tx(ox - 6, oy + 15, "0", "end", 10) + tx(306, 312, "x", "start", 13, true) + tx(98, 14, "y", "start", 13, true);
    return s + "</svg>";
  })();

  // Q4: example diagram 2 → square 4, cube 8; the paper's diagram: top blank, square blank, cube 64.
  const Q4_TREE = (function () {
    const one = function (dx, top, sq, cu) {
      let s = "<circle cx='" + (dx + 100) + "' cy='38' r='26'/><circle cx='" + (dx + 50) + "' cy='138' r='26'/><circle cx='" + (dx + 150) + "' cy='138' r='26'/>";
      s += line(dx + 86, 60, dx + 61, 106) + "<path d='M" + (dx + 56) + " 103 l3 11 l8 -7 z' fill='currentColor'/>";
      s += line(dx + 114, 60, dx + 139, 106) + "<path d='M" + (dx + 144) + " 103 l-3 11 l-8 -7 z' fill='currentColor'/>";
      s += tx(dx + 60, 82, "square", "end", 12) + tx(dx + 140, 82, "cube", "start", 12);
      return s + tx(dx + 100, 43, top, "middle", 14) + tx(dx + 50, 143, sq, "middle", 14) + tx(dx + 150, 143, cu, "middle", 14);
    };
    return SVG0(440, 175) + one(0, "2", "4", "8") + one(230, "……", "……", "64") + line(220, 10, 220, 165, " stroke-dasharray='4 4' stroke-opacity='0.5'") + "</svg>";
  })();

  // Q11: grid 14 × 12 squares (26 px). Counting squares from the top-left corner (across, down):
  // B = (1,5), (4,3), (4,5) with the right angle at (4,5); A (shaded) = (10,3), (10,5), (13,5) with the right angle at (10,5).
  const Q11_GRID = (function () {
    const g = 26, o = 10;
    const p = function (pts) { return pts.map(function (q) { return (o + q[0] * g) + "," + (o + q[1] * g); }).join(" "); };
    let s = SVG0(384, 332) + grid(o, o + 14 * g, g, o, o + 12 * g, g);
    s += "<polygon points='" + p([[1, 5], [4, 3], [4, 5]]) + "' stroke-width='2'/>";
    s += "<polygon points='" + p([[10, 3], [10, 5], [13, 5]]) + "' stroke-width='2' fill='currentColor' fill-opacity='0.3'/>";
    s += tx(o + 3.3 * g, o + 4.65 * g, "B", "middle", 14, true) + tx(o + 10.6 * g, o + 4.65 * g, "A", "middle", 14, true);
    return s + "</svg>";
  })();

  const PCT = ["35%", "28%", "40%", "70%"];
  const LEN = ["0.0509 km", "60.5 m", "5700 cm"];

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Làm tròn đến 2 chữ số thập phân", "Rounding to 2 decimal places"),
      stim: [TXT("Màn hình máy tính hiện kết quả của 300 ÷ 19 là 15.78947368.", "A calculator screen shows the result of 300 ÷ 19 as 15.78947368.")],
      items: [
        { id: "a", marks: 1, ask: T("Làm tròn kết quả đó đến 2 chữ số thập phân.", "Round that result to 2 decimal places."),
          think: [T("Giữ lại bao nhiêu chữ số sau dấu phẩy? Gạch một vạch ngay sau chữ số cuối cùng được giữ.", "How many digits after the point do you keep? Draw a mark just after the last digit you keep."),
            T("Nhìn chữ số ngay sau vạch: từ 5 trở lên thì chữ số cuối được giữ tăng thêm 1.", "Look at the digit just after the mark: 5 or more makes the last kept digit go up by 1.")],
          links: [L(4, 3, 4), L(3, 2, 1)], fields: [num("=", 15.79)],
          answer: A("15,78|947… : chữ số sau vạch là 9 (≥ 5) nên 8 tăng thành 9: 15.79 .", "15.78|947… : the digit after the mark is 9 (5 or more), so 8 goes up to 9: 15.79 .",
            "Bài 4.3, ý 5 và Bài 3.2, ý 2: muốn làm tròn, nhìn chữ số ngay bên phải chữ số cuối được giữ; ≥ 5 thì tăng thêm 1. Ở đây chữ số thứ ba sau dấu phẩy là 9.",
            "Lesson 4.3, idea 5 and Lesson 3.2, idea 2: to round, look at the digit just to the right of the last kept digit; 5 or more rounds up. Here the 3rd decimal digit is 9.") },
      ] },
    { id: "Q2", topic: T("Phân số và tỉ lệ phần trăm bằng nhau", "Equivalent fractions and percentages"),
      stim: [TXT("Đề in một cột phân số và một cột phần trăm; em phải nối mỗi phân số với tỉ lệ phần trăm bằng nó. Cặp 1/2 – 50% đã được nối sẵn.",
        "The paper prints a column of fractions and a column of percentages; join each fraction to the percentage equal to it. The pair 1/2 – 50% is already joined."),
        { type: "table", caption: T("Hai cột như trong đề (cùng dòng KHÔNG có nghĩa là một cặp)", "The two columns as printed (being on the same row does NOT mean a pair)"),
          head: [T("Phân số", "Fraction"), T("Phần trăm", "Percentage")],
          rows: [["1/2", "50%"], ["2/5", "35%"], ["7/10", "28%"], ["7/25", "40%"], ["7/20", "70%"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Chọn tỉ lệ phần trăm bằng mỗi phân số còn lại.", "Choose the percentage equal to each of the other fractions."),
          think: [T("Phần trăm là phân số có mẫu 100. Nhân cả tử và mẫu với cùng một số để mẫu thành 100.", "A percentage is a fraction out of 100. Multiply top and bottom by the same number to make the bottom 100."),
            T("Mẫu 5 cần nhân mấy để được 100? Mẫu 10, 20, 25 thì sao?", "What do you multiply 5 by to get 100? And 10, 20, 25?")],
          links: [X(7, 2), L(7, 2, 4)],
          fields: [mc("2/5 =", PCT, 2), mc("7/10 =", PCT, 3), mc("7/25 =", PCT, 1), mc("7/20 =", PCT, 0)],
          answer: A("2/5 = 40/100 = 40%; 7/10 = 70/100 = 70%; 7/25 = 28/100 = 28%; 7/20 = 35/100 = 35%.", "2/5 = 40/100 = 40%; 7/10 = 70/100 = 70%; 7/25 = 28/100 = 28%; 7/20 = 35/100 = 35%.",
            "Mở rộng 7.2: phần trăm là phân số có mẫu 100; đổi phân số sang phần trăm bằng cách nhân với 100% (ví dụ 2/5 = 40%). Mark scheme: 1 điểm nếu nối đúng thêm 2 đường.",
            "Going further 7.2: a percentage is a fraction out of 100; change a fraction to a percentage by multiplying by 100% (e.g. 2/5 = 40%). Mark scheme: 1 mark for two more correct lines.") },
      ] },
    { id: "Q3", topic: T("Bảng giá trị và đồ thị đường thẳng y = 8 − 3x", "Table of values and the straight-line graph y = 8 − 3x"),
      stim: [TXT("Hàm số y = 8 − 3x. Bảng giá trị của đề có x = −1, 0, 2; ô y ứng với x = −1 đã ghi 11.", "The function is y = 8 − 3x. The paper's table of values has x = −1, 0, 2; the y box under x = −1 already shows 11."),
        { type: "table", caption: T("Bảng giá trị của y = 8 − 3x", "Table of values for y = 8 − 3x"), head: ["x", "−1", "0", "2"], rows: [["y", "11", "…", "…"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Điền giá trị y khi x = 0 và khi x = 2.", "Fill in the y-values for x = 0 and x = 2."),
          think: [T("Thay x vào hàm: nhân 3 với x trước, rồi lấy 8 trừ đi kết quả.", "Substitute x: multiply 3 by x first, then take the result away from 8."),
            T("Kiểm tra cách làm với ô đã cho: x = −1 thì 3x = −3 và 8 − (−3) = 11.", "Check your method on the given box: x = −1 gives 3x = −3, and 8 − (−3) = 11.")],
          links: [L(11, 2, 0), L(2, 2, 0)], fields: [num("y (x = 0)", 8), num("y (x = 2)", 2)],
          answer: A("x = 0: y = 8 − 0 = 8 ; x = 2: y = 8 − 6 = 2 .", "x = 0: y = 8 − 0 = 8 ; x = 2: y = 8 − 6 = 2 .",
            "Bài 11.2, ý 1: lập bảng giá trị bằng cách thay từng x vào hàm. Bài 2.2, ý 1: nhân trước rồi mới trừ. Mark scheme: cần đúng cả hai ô.",
            "Lesson 11.2, idea 1: make a table of values by putting each x into the function. Lesson 2.2, idea 1: multiply before subtracting. Mark scheme: both boxes must be right.") },
        { id: "b", marks: 2, ask: T("Vẽ đồ thị y = 8 − 3x trên lưới (x từ −2 đến 8, y từ −2 đến 12; mỗi đơn vị là 2 ô nhỏ).", "Draw the graph of y = 8 − 3x on the grid (x from −2 to 8, y from −2 to 12; each unit is 2 small squares)."),
          stim: [SVG(Q3_GRID, "Lưới trống của đề: trục x từ −2 đến 8, trục y từ −2 đến 12", "The paper's empty grid: x-axis from −2 to 8, y-axis from −2 to 12")],
          think: [T("Mỗi cột của bảng là một điểm (x, y). Chấm ba điểm đó lên lưới.", "Each column of the table is a point (x, y). Plot those three points."),
            T("Ba điểm có thẳng hàng không? Nếu không, hãy tính lại bảng. Dùng thước nối chúng thành một đường thẳng, kéo dài qua cả hai điểm đầu và cuối.", "Are the three points in a line? If not, check your table. Join them with a ruler as one straight line that reaches both end points.")],
          links: [L(11, 2, 1), L(11, 2, 3)],
          scheme: [P("Chấm đúng ba điểm theo bảng: (−1, 11), (0, 8), (2, 2)", "Plot the three points from the table correctly: (−1, 11), (0, 8), (2, 2)", ["(-1, 11)", "(0, 8)", "(2, 2)", "chấm", "plot", "điểm", "points"]),
            P("Nối bằng thước thành một đường thẳng, dài ít nhất từ (−1, 11) đến (2, 2)", "Join them with a ruler as one straight line, reaching at least from (−1, 11) to (2, 2)", ["thẳng", "straight", "thước", "ruler", "nối", "join"])],
          answer: A("Chấm (−1, 11), (0, 8), (2, 2) rồi kẻ một đường thẳng qua cả ba điểm (đường dốc xuống: mỗi khi x tăng 1 thì y giảm 3; cắt trục y tại 8).",
            "Plot (−1, 11), (0, 8), (2, 2) and rule one straight line through all three (it slopes down: each time x goes up 1, y goes down 3; it crosses the y-axis at 8).",
            "Bài 11.2, ý 2: mỗi cặp (x, y) là một điểm; vẽ các điểm rồi nối bằng đường thẳng. Ý 4: điểm thuộc đồ thị khi tọa độ thỏa hàm số – dùng để kiểm tra. Mark scheme: 1 điểm nếu chấm đúng 3 điểm theo bảng của em.",
            "Lesson 11.2, idea 2: each pair (x, y) is a point; plot them and join with a straight line. Idea 4: a point is on the graph when its coordinates fit the function – use it to check. Mark scheme: 1 mark for plotting all three points of your table correctly.") },
      ] },
    { id: "Q4", topic: T("Bình phương, lập phương và căn bậc ba", "Square, cube and cube root"),
      stim: [TXT("Sơ đồ mẫu: từ số 2 ở trên, mũi tên 'square' (bình phương) chỉ tới 4 và mũi tên 'cube' (lập phương) chỉ tới 8. Sơ đồ của đề: ô lập phương ghi 64, hai ô kia để trống.",
        "Example diagram: from the number 2 at the top, the 'square' arrow points to 4 and the 'cube' arrow points to 8. The paper's diagram: the cube circle shows 64, the other two are blank."),
        SVG(Q4_TREE, "Trái: sơ đồ mẫu. Phải: sơ đồ cần điền", "Left: the example. Right: the diagram to complete")],
      items: [
        { id: "a", marks: 2, ask: T("Điền số ở ô trên cùng và ô bình phương.", "Fill in the top number and its square."),
          think: [T("Số nào nhân với chính nó ba lần thì được 64? (đó là căn bậc ba của 64)", "Which number multiplied by itself three times gives 64? (that is the cube root of 64)"),
            T("Thử 2 × 2 × 2, 3 × 3 × 3, … cho tới khi ra 64. Rồi bình phương số đó.", "Try 2 × 2 × 2, 3 × 3 × 3, … until you reach 64. Then square that number.")],
          links: [L(1, 3, 2), L(1, 4, 0)], fields: [num("Ô trên / Top", 4), num("Bình phương / Square", 16)],
          answer: A("4 × 4 × 4 = 64 nên ô trên là 4 ; bình phương: 4 × 4 = 16 .", "4 × 4 × 4 = 64, so the top is 4 ; square: 4 × 4 = 16 .",
            "Bài 1.3, ý 3: mỗi số có đúng một căn bậc ba, ∛64 = 4. Bài 1.4, ý 1: 4² = 4 × 4, 4³ = 4 × 4 × 4. Mark scheme: 1 điểm cho số 4 đúng, hoặc cho ô bình phương đúng với số trên của em.",
            "Lesson 1.3, idea 3: every number has exactly one cube root, ∛64 = 4. Lesson 1.4, idea 1: 4² = 4 × 4, 4³ = 4 × 4 × 4. Mark scheme: 1 mark for the 4, or for a square that matches your top number.") },
      ] },
    { id: "Q5", topic: T("Nhân và chia số thập phân", "Multiplying and dividing decimals"), items: [
      { id: "a", marks: 1, ask: T("Tính phép nhân số thập phân 15 × 0,02.", "Work out the decimal multiplication 15 × 0.02."),
        think: [T("Bỏ dấu phẩy: 15 × 2 bằng bao nhiêu?", "Ignore the point: what is 15 × 2?"),
          T("0,02 có 2 chữ số thập phân, nên kết quả cũng có 2 chữ số thập phân.", "0.02 has 2 decimal places, so the answer has 2 decimal places too.")],
        links: [L(4, 2, 0), L(3, 1, 1)], fields: [num("15 × 0.02 =", 0.3)],
        answer: A("15 × 2 = 30; đặt lại 2 chữ số thập phân: 0,30 = 0.3 .", "15 × 2 = 30; put back 2 decimal places: 0.30 = 0.3 .",
          "Bài 4.2, ý 1: nhân như số nguyên rồi đếm tổng số chữ số thập phân. Bài 3.1, ý 2: nhân với 0,01 giống chia cho 100 – ở đây 15 × 2 ÷ 100.",
          "Lesson 4.2, idea 1: multiply as whole numbers, then count the decimal places. Lesson 3.1, idea 2: × 0.01 is ÷ 100 – here 15 × 2 ÷ 100.") },
      { id: "b", marks: 1, ask: T("Tìm số còn thiếu: 14,4 ÷ □ = 1,2.", "Find the missing number: 14.4 ÷ □ = 1.2."),
        think: [T("Dùng phép tính ngược: số chia = số bị chia ÷ thương.", "Use the inverse: the divisor = the number divided ÷ the answer."),
          T("Nhân cả hai số với 10 để bỏ dấu phẩy: 144 ÷ … Bảng cửu chương có giúp được không?", "Multiply both numbers by 10 to remove the points: 144 ÷ … Do your times tables help?")],
        links: [L(4, 3, 1), L(4, 3, 3)], fields: [num("□", 12)],
        answer: A("□ = 14,4 ÷ 1,2 = 144 ÷ 12 = 12 . Kiểm tra: 1,2 × 12 = 14,4.", "□ = 14.4 ÷ 1.2 = 144 ÷ 12 = 12 . Check: 1.2 × 12 = 14.4.",
          "Bài 4.3, ý 2: nhân cả số bị chia và số chia với cùng một số thì thương không đổi. Ý 4: kiểm tra bằng phép tính ngược.",
          "Lesson 4.3, idea 2: multiplying both numbers by the same number does not change the answer. Idea 4: check with the inverse operation.") },
    ] },
    { id: "Q6", topic: T("Nhân số nguyên với phân số", "An integer times a fraction"),
      stim: [TXT("Phép tính: 15 × 3/5. Đề cho năm đáp án, em khoanh một đáp án đúng.", "The calculation is 15 × 3/5. The paper gives five answers; ring the correct one.")],
      items: [
        { id: "a", marks: 1, ask: T("Phân số: 15 × 3/5 bằng số nào?", "Fraction: which number is 15 × 3/5?"),
          think: [T("3/5 của 15: chia 15 thành 5 phần bằng nhau, rồi lấy 3 phần.", "3/5 of 15: split 15 into 5 equal parts and take 3 of them."),
            T("Ước lượng: 3/5 nhỏ hơn 1, nên kết quả phải nhỏ hơn 15.", "Estimate: 3/5 is less than 1, so the answer must be less than 15.")],
          links: [L(7, 4, 1)], fields: [mc("15 × 3/5 =", ["45/75", "9", "25", "15 3/5", "3.6"], 1)],
          answer: A("15 ÷ 5 = 3; 3 × 3 = 9. Đáp án 9.", "15 ÷ 5 = 3; 3 × 3 = 9. The answer is 9.",
            "Bài 7.4, ý 2: phân số nhân số nguyên – chia số nguyên cho mẫu rồi nhân với tử (2/3 × 12 = 12 ÷ 3 × 2). 45/75 là lỗi nhân cả tử và mẫu với 15.",
            "Lesson 7.4, idea 2: fraction × integer – divide the integer by the denominator, then multiply by the numerator (2/3 × 12 = 12 ÷ 3 × 2). 45/75 is the mistake of multiplying top and bottom by 15.") },
      ] },
    { id: "Q7", topic: T("Thay số vào biểu thức và giải phương trình", "Substitute into an expression and solve an equation"),
      stim: [TXT("Diện tích của một hình được cho bởi biểu thức 6(a + 5) cm².", "The area of a shape is given by the expression 6(a + 5) cm².")],
      items: [
        { id: "a", marks: 1, ask: T("Thay số a = −2: diện tích bằng bao nhiêu cm²?", "Substitute a = −2: what is the area in cm²?"),
          think: [T("Tính trong ngoặc trước: −2 + 5 bằng mấy?", "Work out the bracket first: what is −2 + 5?"),
            T("Rồi nhân kết quả với 6.", "Then multiply that by 6.")],
          links: [L(2, 2, 0), L(2, 2, 1)], fields: [num("Diện tích / Area", 18, 0, "cm²")],
          answer: A("6(−2 + 5) = 6 × 3 = 18 cm².", "6(−2 + 5) = 6 × 3 = 18 cm².",
            "Bài 2.2, ý 1: thay chữ bằng số rồi làm theo thứ tự (ngoặc trước). Ý 2: cẩn thận với số âm.",
            "Lesson 2.2, idea 1: replace the letter with the number and follow the order (brackets first). Idea 2: take care with negative numbers.") },
        { id: "b", marks: 1, ask: T("Diện tích là 54 cm². Tìm a.", "The area is 54 cm². Find a."),
          think: [T("Lập phương trình: 6(a + 5) = 54.", "Write the equation: 6(a + 5) = 54."),
            T("Làm phép tính ngược: chia cả hai vế cho 6, rồi trừ 5.", "Use inverse operations: divide both sides by 6, then subtract 5.")],
          links: [L(2, 5, 2), L(2, 5, 1)], fields: [num("a =", 4)],
          answer: A("6(a + 5) = 54 → a + 5 = 9 → a = 4 . Thử lại: 6 × 9 = 54.", "6(a + 5) = 54 → a + 5 = 9 → a = 4 . Check: 6 × 9 = 54.",
            "Bài 2.5, ý 2–3: giải phương trình bằng phép tính ngược, làm cùng một việc ở hai vế; có ngoặc thì có thể chia trước hoặc mở ngoặc trước.",
            "Lesson 2.5, ideas 2–3: solve with inverse operations, doing the same to both sides; with a bracket you can divide first or expand first.") },
      ] },
    { id: "Q8", topic: T("Sắp xếp độ dài ở các đơn vị khác nhau", "Ordering lengths in different units"),
      stim: [TXT("Ba độ dài: 0,0509 km; 60,5 m; 5700 cm (km = ki-lô-mét, m = mét, cm = xăng-ti-mét). Đề yêu cầu viết chúng theo dạng … > … > …",
        "Three lengths: 0.0509 km, 60.5 m, 5700 cm (km = kilometre, m = metre, cm = centimetre). Write them in the form … > … > …")],
      items: [
        { id: "a", marks: 1, ask: T("Sắp xếp ba độ dài từ lớn nhất đến nhỏ nhất.", "Put the three lengths in order from largest to smallest."),
          think: [T("Không so được khi đơn vị khác nhau. Đổi cả ba về mét.", "You cannot compare different units. Change all three to metres."),
            T("1 km = 1000 m và 1 m = 100 cm: đổi km sang m thì nhân hay chia? cm sang m thì sao?", "1 km = 1000 m and 1 m = 100 cm: to go from km to m do you multiply or divide? And from cm to m?")],
          links: [L(4, 1, 3), L(4, 1, 0)],
          fields: [mc("Lớn nhất / Largest", LEN, 1), mc("Ở giữa / Middle", LEN, 2), mc("Nhỏ nhất / Smallest", LEN, 0)],
          answer: A("0,0509 km = 50,9 m; 5700 cm = 57 m. Vậy 60,5 m > 5700 cm > 0,0509 km.", "0.0509 km = 50.9 m; 5700 cm = 57 m. So 60.5 m > 5700 cm > 0.0509 km.",
            "Bài 4.1, ý 4: so sánh số đo phải đổi về cùng đơn vị (1000 m = 1 km, 100 cm = 1 m); ý 1: rồi so phần nguyên. Mark scheme chấp nhận viết đã đổi cùng đơn vị.",
            "Lesson 4.1, idea 4: to compare measurements change to the same unit (1000 m = 1 km, 100 cm = 1 m); idea 1: then compare the whole parts. The mark scheme accepts the lengths written in one unit.") },
      ] },
    { id: "Q9", topic: T("Gộp số hạng đồng dạng và mở ngoặc", "Collecting like terms and expanding brackets"), items: [
      { id: "a", marks: 1, ask: T("Rút gọn 7x² + 9x² − x².", "Simplify 7x² + 9x² − x²."),
        think: [T("Ba số hạng đều có phần chữ x² nên là số hạng đồng dạng: chỉ cộng trừ các hệ số.", "All three terms have the letter part x², so they are like terms: just add and subtract the numbers in front."),
          T("x² đứng một mình có hệ số là bao nhiêu? Phần chữ giữ nguyên x², không thành x⁴ hay x⁶.", "What number is in front of a lone x²? The letter part stays x² – it does not become x⁴ or x⁶.")],
        links: [L(2, 3, 4), L(2, 1, 1)], fields: [txt("=", "15x²", ["15x^2", "15xx", "15×x²", "15×x^2"])],
        answer: A("7 + 9 − 1 = 15, nên kết quả là 15x²", "7 + 9 − 1 = 15, so the answer is 15x² .",
          "Bài 2.3, ý 5: gộp các số hạng đồng dạng bằng cách cộng trừ hệ số. Bài 2.1, ý 2: x × x viết là x²; x² và x là hai loại khác nhau.",
          "Lesson 2.3, idea 5: collect like terms by adding and subtracting the numbers in front. Lesson 2.1, idea 2: x × x is written x²; x² and x are different kinds.") },
      { id: "b", marks: 2, ask: T("Mở ngoặc và rút gọn 8y − 3(y − 4).", "Expand and simplify 8y − 3(y − 4)."),
        think: [T("Nhân −3 với TỪNG số hạng trong ngoặc. Âm nhân âm ra gì?", "Multiply −3 by EACH term in the bracket. What is a negative times a negative?"),
          T("Sau khi mở ngoặc, gộp các số hạng có y với nhau.", "After expanding, collect the y terms together.")],
        links: [L(2, 3, 2), L(2, 3, 4)], fields: [txt("=", "5y+12", ["12+5y", "5×y+12", "12+5×y"])],
        answer: A("8y − 3y + 12 = 5y + 12 (vì −3 × −4 = +12).", "8y − 3y + 12 = 5y + 12 (because −3 × −4 = +12).",
          "Bài 2.3, ý 3: dấu trừ trước ngoặc nhân với cả hai số hạng, −3 × (−4) = +12. Ý 5: gộp 8y − 3y. Mark scheme: 1 điểm nếu đúng 5y hoặc đúng +12.",
          "Lesson 2.3, idea 3: the minus sign in front multiplies both terms, −3 × (−4) = +12. Idea 5: collect 8y − 3y. Mark scheme: 1 mark for 5y or +12 correct.") },
    ] },
    { id: "Q10", topic: T("Đổi mét sang ki-lô-mét", "Metres to kilometres"),
      stim: [TXT("Hassan bơi trong bể dài 25 m. Bạn ấy bơi 60 lượt (mỗi lượt là một chiều dài bể).", "Hassan swims in a pool 25 m long. He swims 60 lengths.")],
      items: [
        { id: "a", marks: 2, ask: T("Hassan bơi được bao nhiêu ki-lô-mét?", "How many kilometres does he swim?"),
          think: [T("Tổng quãng đường (mét) = số lượt × chiều dài một lượt.", "Total distance (metres) = number of lengths × length of the pool."),
            T("Đề hỏi đơn vị km: 1000 m = 1 km, vậy chia cho bao nhiêu?", "The question wants km: 1000 m = 1 km, so divide by what?")],
          links: [L(4, 1, 3)], fields: [num("km", 1.5, 0, "km")],
          answer: A("60 × 25 = 1500 m; 1500 ÷ 1000 = 1.5 km.", "60 × 25 = 1500 m; 1500 ÷ 1000 = 1.5 km.",
            "Bài 4.1, ý 4: 1000 m = 1 km, nên đổi m sang km thì chia cho 1000. Mark scheme: 1 điểm khi thấy 1500 m, hoặc đổi đúng (40 lượt = 1 km, 25 m = 0,025 km).",
            "Lesson 4.1, idea 4: 1000 m = 1 km, so metres to km means divide by 1000. Mark scheme: 1 mark for 1500 m seen, or a correct conversion (40 lengths = 1 km, 25 m = 0.025 km).") },
      ] },
    { id: "Q11", topic: T("Phản xạ và tịnh tiến trên lưới", "Reflection and translation on a grid"),
      stim: [TXT("Trên lưới ô vuông có hai tam giác vuông A (tô màu) và B. Đếm ô từ góc trên bên trái: cạnh thẳng đứng của B nằm trên đường kẻ dọc số 4, của A trên đường kẻ dọc số 10; cạnh nằm ngang của cả hai nằm trên đường kẻ ngang số 5.",
        "Two right-angled triangles A (shaded) and B are on a square grid. Counting from the top-left corner: B's vertical side is on grid line 4 across, A's vertical side on line 10 across; both horizontal sides are on line 5 down."),
        SVG(Q11_GRID, "Lưới 14 × 12 ô với tam giác A (tô màu) và B", "A 14 × 12 grid with triangles A (shaded) and B")],
      items: [
        { id: "a", marks: 1, ask: T("Tam giác A được phản xạ thành tam giác B. Vẽ đường gương trên lưới.", "Triangle A is reflected to give triangle B. Draw the mirror line on the grid."),
          think: [T("Chọn một đỉnh của A và đỉnh tương ứng của B (ví dụ hai đỉnh nhọn nằm ngang). Chúng cách nhau bao nhiêu ô?", "Pick a corner of A and the matching corner of B (e.g. the two sharp corners on the bottom). How many squares apart are they?"),
            T("Đường gương đi qua trung điểm của đoạn nối hai đỉnh đó và vuông góc với nó.", "The mirror line goes through the midpoint of the join, at right angles to it.")],
          links: [L(14, 4, 5), L(14, 4, 0)],
          scheme: [P("Một đường thẳng đứng nằm đúng giữa A và B: cách cạnh đứng của B 3 ô và cách cạnh đứng của A 3 ô (đường dọc số 7, giữa lưới)", "A vertical line exactly halfway between A and B: 3 squares from B's vertical side and 3 squares from A's (line 7 across, the middle of the grid)",
            ["thẳng đứng", "vertical", "giữa", "halfway", "middle", "đường dọc số 7", "line 7", "3 ô", "3 squares"])],
          answer: A("Đường gương là đường thẳng đứng trên đường dọc số 7 (chính giữa lưới): đỉnh nhọn của B (đường dọc 1) và của A (đường dọc 13) đều cách nó 6 ô; hai cạnh đứng đều cách nó 3 ô.",
            "The mirror line is the vertical line 7 squares across (the middle of the grid): the sharp corners of B (line 1) and A (line 13) are each 6 squares from it; the vertical sides are each 3 squares from it.",
            "Bài 14.4, ý 6: biết vật và ảnh thì đường gương đi qua trung điểm đoạn nối hai điểm tương ứng; ý 1: ở đây là đường thẳng đứng. Mark scheme chấp nhận đường ngắn hơn nếu có đoạn nằm giữa A và B, nét liền cũng được.",
            "Lesson 14.4, idea 6: from a shape and its image, the mirror line goes through the midpoint of matching points; idea 1: here it is a vertical line. The mark scheme accepts a shorter line if the part between A and B is there, solid or dashed.") },
        { id: "b", marks: 1, ask: T("Tam giác A được tịnh tiến 1 ô sang trái và 4 ô xuống dưới thành tam giác C. Vẽ tam giác C.", "Triangle A is translated 1 unit left and 4 units down to give triangle C. Draw triangle C."),
          think: [T("Dịch TỪNG đỉnh của A: 1 ô sang trái, 4 ô xuống dưới.", "Move EACH corner of A: 1 square left, 4 squares down."),
            T("Tịnh tiến không xoay, không lật: C phải giống hệt A và quay cùng một hướng.", "A translation does not turn or flip: C must be exactly like A and face the same way.")],
          links: [L(14, 3, 0), L(14, 3, 1)],
          scheme: [P("C giống hệt A, cùng hướng; mỗi đỉnh dời 1 ô trái, 4 ô xuống (góc vuông ở đường dọc 9, đường ngang 9; cạnh đứng dài 2 ô, cạnh ngang dài 3 ô)", "C is the same as A, same way round; every corner moved 1 square left and 4 down (right angle at line 9 across, line 9 down; vertical side 2 squares, horizontal side 3 squares)",
            ["1 trái", "left", "4 xuống", "down", "đường dọc 9", "line 9", "giống", "same"])],
          answer: A("Góc vuông của A ở (đường dọc 10, đường ngang 5) → góc vuông của C ở (đường dọc 9, đường ngang 9). Các đỉnh của C: (9, 7), (9, 9), (12, 9) – (dọc, ngang) đếm từ góc trên bên trái.",
            "A's right angle at (10 across, 5 down) → C's right angle at (9 across, 9 down). C's corners: (9, 7), (9, 9), (12, 9) – counting from the top-left corner.",
            "Bài 14.3, ý 1: tịnh tiến là trượt cả hình theo cùng hướng, cùng quãng; ý 2: mô tả bằng 'sang trái a ô, xuống b ô'. Mark scheme: không ghi nhãn C cũng được nếu vị trí rõ.",
            "Lesson 14.3, idea 1: a translation slides the whole shape the same way and the same distance; idea 2: describe it as 'a squares left, b squares down'. Mark scheme: a missing label C is fine if the position is clear.") },
        { id: "c", marks: 1, ask: T("Hoàn thành chỉ dẫn tịnh tiến tam giác C trở lại tam giác A.", "Complete the instruction for translating triangle C back onto triangle A."),
          think: [T("Để quay về chỗ cũ, đi ngược lại đường đã đi: ngược hướng, cùng số ô.", "To get back, undo the move: opposite directions, same number of squares."),
            T("Ngược của 'sang trái' là gì? Ngược của 'xuống dưới' là gì?", "What is the opposite of 'left'? Of 'down'?")],
          links: [L(14, 3, 5), L(14, 3, 3)],
          fields: [num("Số ô theo chiều ngang / Squares across", 1), mc("Hướng ngang / Across", [T("sang trái", "left"), T("sang phải", "right")], 1),
            num("Số ô theo chiều dọc / Squares up or down", 4), mc("Hướng dọc / Up or down", [T("lên trên", "up"), T("xuống dưới", "down")], 0)],
          answer: A("Tịnh tiến 1 ô sang phải và 4 ô lên trên (vectơ cột có số trên 1, số dưới 4).", "Translate 1 unit right and 4 units up (column vector with 1 on top and 4 below).",
            "Bài 14.3, ý 6: muốn quay lại vị trí cũ, tịnh tiến theo hướng ngược lại với cùng quãng; ý 4: vectơ quay về là (−a, −b). Mark scheme chấp nhận '4 lên và 1 phải' hoặc vectơ cột.",
            "Lesson 14.3, idea 6: to return, translate the opposite way by the same amount; idea 4: the return vector is (−a, −b). The mark scheme accepts '4 up and 1 right' or the column vector.") },
      ] },
    { id: "Q12", topic: T("Chia tiền theo tỉ số tuổi", "Sharing money in the ratio of ages"),
      stim: [TXT("Ba chị em nhận tiền theo tỉ số tuổi của mình. Safia nhận $18. Angelique 6 tuổi, nhận $9. Gabriella 4 tuổi.",
        "Three sisters get money in the ratio of their ages. Safia gets $18. Angelique is 6 years old and gets $9. Gabriella is 4 years old.")],
      items: [
        { id: "a", marks: 1, ask: T("Safia bao nhiêu tuổi?", "How old is Safia?"),
          think: [T("Từ Angelique: mỗi tuổi được bao nhiêu đô la?", "From Angelique: how many dollars does each year of age give?"),
            T("Safia nhận gấp mấy lần Angelique? Tuổi cũng phải gấp bấy nhiêu lần.", "How many times Angelique's money does Safia get? Her age is that many times bigger too.")],
          links: [L(12, 2, 4), L(12, 2, 1)], fields: [num("Tuổi / Age", 12)],
          answer: A("$9 cho 6 tuổi → $1,50 mỗi tuổi. Safia: 18 ÷ 1,5 = 12 tuổi (hoặc $18 gấp đôi $9 nên tuổi gấp đôi 6).", "$9 for 6 years → $1.50 per year. Safia: 18 ÷ 1.5 = 12 years old (or $18 is double $9, so her age is double 6).",
            "Bài 12.2, ý 2: tìm giá trị của MỘT phần (ở đây là một tuổi); ý 5: tỉ số theo tuổi – số tiền tỉ lệ với số tuổi.",
            "Lesson 12.2, idea 2: find the value of ONE part (here one year of age); idea 5: a ratio by ages – the money goes up with the age.") },
        { id: "b", marks: 1, ask: T("Gabriella nhận được bao nhiêu tiền?", "How much money does Gabriella get?"),
          think: [T("Dùng số tiền cho mỗi tuổi em đã tìm ở câu (a).", "Use the money per year of age from part (a)."),
            T("Hoặc so với Angelique: 4 tuổi là mấy phần của 6 tuổi?", "Or compare with Angelique: 4 years is what fraction of 6 years?")],
          links: [L(12, 2, 2), L(12, 3, 1)], fields: [num("$", 6, 0, "$")],
          answer: A("4 × $1,50 = $ 6 (hoặc 9 × 4/6 = 6).", "4 × $1.50 = $ 6 (or 9 × 4/6 = 6).",
            "Bài 12.2, ý 3: nhân số phần của mỗi người với giá trị một phần. Kiểm tra (ý 4): 18 : 9 : 6 = 12 : 6 : 4 = 6 : 3 : 2.",
            "Lesson 12.2, idea 3: multiply each person's parts by the value of one part. Check (idea 4): 18 : 9 : 6 = 12 : 6 : 4 = 6 : 3 : 2.") },
      ] },
  ] });
})();

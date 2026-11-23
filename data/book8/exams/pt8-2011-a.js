// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2011, 45 marks, 55 min,
// no calculator). Real past paper: docs/exams/math8/stage8_p1_qp.pdf + stage8_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 1–12 (part "a"). Questions 13–24 live in pt8-2011-b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const YN = [T("Có", "Yes"), T("Không", "No")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2011"; });
  if (!ex) { ex = { id: "pt8-2011", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2011)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2011)");
  ex.note = T("Đề thật của Cambridge: 24 câu, 45 điểm, 55 phút, không dùng máy tính. Cần thước kẻ, compa và giấy can.",
    "A real Cambridge paper: 24 questions, 45 marks, 55 minutes, no calculator. You need a ruler, compasses and tracing paper.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const poly = function (pts) { return "<polygon points='" + pts.map(function (p) { return p.join(","); }).join(" ") + "'/>"; };
  const dot = function (x, y, black) { return "<circle cx='" + x + "' cy='" + y + "' r='6'" + (black ? " fill='currentColor'" : "") + "/>"; };

  const Q3_SHAPES = SVG0(400, 130) +
    poly([[40, 22], [63, 60], [40, 98], [17, 60]]) + tx(40, 122, "A", "middle") +
    poly([[98, 92], [112, 58], [126, 48], [112, 82]]) + tx(112, 122, "B", "middle") +
    poly([[146, 60], [180, 46], [214, 60], [180, 74]]) + tx(180, 122, "C", "middle") +
    poly([[240, 25], [290, 45], [330, 95], [280, 75]]) + tx(285, 122, "D", "middle") +
    poly([[370, 26], [384, 60], [370, 94], [356, 60]]) + tx(370, 122, "E", "middle") + "</svg>";

  const Q6_SIGN = SVG0(240, 110) + "<rect x='92' y='40' width='16' height='66'/><rect x='132' y='40' width='16' height='66'/>" +
    "<polygon points='30,14 180,14 210,34 180,54 30,54' fill='var(--bg, transparent)'/>" + tx(105, 42, "Paris  8 km", "middle", 20) + "</svg>";

  const Q9_TRI = SVG0(430, 270) +
    poly([[20, 110], [130, 110], [75, 20]]) + tx(30, 60, "13 cm", "end", 12) + tx(120, 60, "13 cm", "start", 12) + tx(75, 128, "13 cm", "middle", 12) + tx(10, 22, "A", "start", 15) +
    poly([[240, 40], [240, 70], [380, 92]]) + tx(234, 60, "4 cm", "end", 12) + tx(320, 58, "13 cm", "middle", 12) + tx(305, 100, "12 cm", "middle", 12) + tx(214, 22, "B", "start", 15) +
    poly([[60, 245], [100, 245], [80, 150]]) + tx(62, 195, "13 cm", "end", 12) + tx(98, 195, "13 cm", "start", 12) + tx(80, 262, "5 cm", "middle", 12) + tx(10, 160, "C", "start", 15) +
    poly([[240, 185], [240, 245], [384, 245]]) + "<path d='M240 235 h10 v10'/>" + tx(234, 220, "5 cm", "end", 12) + tx(312, 205, "13 cm", "middle", 12) + tx(312, 262, "12 cm", "middle", 12) + tx(214, 160, "D", "start", 15) +
    tx(420, 150, "NOT TO SCALE", "end", 11) + "</svg>";

  const Q11_CUBOID = SVG0(300, 170) +
    "<rect x='30' y='60' width='180' height='80'/><path d='M30 60 L80 20 H260 L210 60 M260 20 V100 L210 140'/>" +
    tx(120, 160, "10 cm", "middle") + tx(22, 105, "6 cm", "end") + tx(250, 130, "4 cm", "start") + tx(290, 16, "NOT TO SCALE", "end", 10) + "</svg>";

  const Q12_PATTERN = SVG0(330, 130) +
    dot(50, 70, true) + tx(50, 100, "1", "middle") +
    dot(140, 70, true) + dot(155, 70) + dot(140, 55) + tx(147, 100, "2", "middle") +
    dot(240, 70, true) + dot(255, 70) + dot(270, 70) + dot(240, 55) + dot(240, 40) + tx(255, 100, "3", "middle") +
    tx(160, 122, "pattern number", "middle", 12) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Số còn thiếu – dùng phép tính ngược", "Missing numbers – inverse operations"), items: [
      { id: "a", marks: 1, ask: T("Tìm số còn thiếu: 462 + □ = 849.", "Find the missing number: 462 + □ = 849."),
        think: [T("Phép cộng bị thiếu một số hạng thì phép tính ngược là gì?", "If one number in an addition is missing, what is the inverse operation?"),
          T("Lấy tổng trừ đi số hạng đã biết, rồi cộng lại để kiểm tra.", "Take the known number away from the total, then add back to check.")],
        links: [L(2, 5, 1)], fields: [num("□", 387)],
        answer: A("849 − 462 = 387. Kiểm tra: 462 + 387 = 849.", "849 − 462 = 387 ; check: 462 + 387 = 849",
          "Bài 2.5, ý 2: dùng phép toán ngược. Số hạng thiếu = tổng − số hạng đã biết.", "Lesson 2.5, idea 2: use the inverse operation. Missing part = total − known part.") },
      { id: "b", marks: 1, ask: T("Tìm số còn thiếu: 713 − □ = 448.", "Find the missing number: 713 − □ = 448."),
        think: [T("Lấy đi bao nhiêu từ 713 thì còn lại 448? Đó là khoảng cách giữa hai số.", "How much is taken from 713 to leave 448? It is the gap between the two numbers.")],
        links: [L(2, 5, 1)], fields: [num("□", 265)],
        answer: A("713 − 448 = 265. Kiểm tra: 713 − 265 = 448.", "713 − 448 = 265 ; check: 713 − 265 = 448",
          "Bài 2.5, ý 2: số bị trừ − hiệu = số trừ.", "Lesson 2.5, idea 2: first number − answer = the number taken away.") },
    ] },
    { id: "Q2", topic: T("Cộng trừ số thập phân", "Adding and subtracting decimals"), items: [
      { id: "a", marks: 1, ask: T("Tính 7 − 2,4 + 0,36 (không dùng máy tính).", "Work out 7 − 2.4 + 0.36 (no calculator)."),
        think: [T("Chỉ có cộng và trừ: làm lần lượt từ trái sang phải.", "Only + and −: work from left to right."),
          T("Viết các số thẳng cột theo dấu thập phân; thêm số 0 cho đủ chữ số: 7 = 7,00.", "Line the numbers up by the decimal point; add zeros so they match: 7 = 7.00.")],
        links: [L(4, 4, 0), L(4, 1, 1)], fields: [num("=", 4.96)],
        answer: A("7 − 2,4 = 4,6; 4,6 + 0,36 = 4,96 (viết 4.96 theo kiểu Anh).", "7 − 2.4 = 4.6 ; 4.6 + 0.36 = 4.96 here",
          "Bài 4.4, ý 1: cộng trừ làm từ trái sang phải. Bài 4.1, ý 2: thêm số 0 cuối để thẳng hàng thập phân.", "Lesson 4.4, idea 1: + and − from left to right. Lesson 4.1, idea 2: add trailing zeros so the decimal places line up.") },
    ] },
    { id: "Q3", topic: T("Hình bằng nhau (congruent)", "Congruent shapes"), stim: [SVG(Q3_SHAPES, "Năm hình tứ giác A, B, C, D, E", "Five quadrilaterals A, B, C, D, E")], items: [
      { id: "a", marks: 1, ask: T("Hai hình nào bằng nhau (congruent)? (Đề cho dùng giấy can.)", "Which two shapes are congruent? (Tracing paper is allowed.)"),
        think: [T("Bằng nhau là cùng hình dạng VÀ cùng kích thước – được phép xoay hay lật.", "Congruent means the same shape AND the same size – turning or flipping is allowed."),
          T("So độ dài hai đường chéo của mỗi hình thoi: hình nằm ngang xoay 90° thì trông thế nào?", "Compare the two diagonals of each rhombus: what does a flat one look like turned through 90°?")],
        links: [X(8, 1)], fields: [mc("Cặp hình / Pair", ["A, B", "A, C", "A, D", "A, E", "B, C", "B, D", "B, E", "C, D", "C, E", "D, E"], 8)],
        answer: A("C và E: cả hai là hình thoi có một đường chéo dài và một đường chéo ngắn giống nhau; E chính là C xoay 90°.",
          "C and E: both are rhombuses with the same long and short diagonals; E is C turned through 90°.",
          "Mở rộng 8.1: hình bằng nhau có cùng hình dạng và kích thước, kể cả khi xoay. A cao và rộng hơn; B và D là hình bình hành, khác hình thoi.",
          "Going further 8.1: congruent shapes have the same shape and size, even when turned. A is taller and wider; B and D are parallelograms, not rhombuses.") },
    ] },
    { id: "Q4", topic: T("Lũy thừa và căn bậc hai", "Powers and square roots"), items: [
      { id: "a", marks: 1, ask: T("Tính 4³ (lũy thừa bậc ba của 4).", "Work out 4³ (4 to the power 3)."),
        think: [T("4³ nghĩa là nhân mấy thừa số 4? Không phải 4 × 3.", "How many 4s are multiplied in 4³? It is not 4 × 3.")],
        links: [L(1, 4, 0)], fields: [num("4³ =", 64)],
        answer: A("4³ = 4 × 4 × 4 = 16 × 4 = 64", "4³ = 4 × 4 × 4 = 16 × 4 = 64",
          "Bài 1.4, ý 1: aⁿ là tích của n thừa số a.", "Lesson 1.4, idea 1: aⁿ means n copies of a multiplied together.") },
      { id: "b", marks: 1, ask: T("Tính √121 (căn bậc hai).", "Work out √121 (square root)."),
        think: [T("Số nào nhân với chính nó được 121? Nhớ lại các số chính phương quanh 100.", "Which number times itself makes 121? Recall the square numbers near 100.")],
        links: [L(1, 3, 0)], fields: [num("√121 =", 11)],
        answer: A("11 × 11 = 121 nên √121 = 11", "11 × 11 = 121 , so √121 = 11",
          "Bài 1.3, ý 1: √ chỉ lấy căn dương.", "Lesson 1.3, idea 1: √ means the positive root.") },
    ] },
    { id: "Q5", topic: T("Nhân, chia số thập phân để dịch chuyển chữ số", "Multiplying and dividing decimals to move the digits"), items: [
      { id: "a", marks: 1, ask: T("Điền số: 147 × □ = 1,47.", "Fill in: 147 × □ = 1.47."),
        think: [T("147 trở thành 1,47: các chữ số dịch sang phải mấy hàng?", "147 becomes 1.47: how many places did the digits move?"),
          T("Dịch 2 hàng giống chia cho 100. Nhân với số nào thì giống chia cho 100?", "Moving 2 places is like dividing by 100. Multiplying by which number does the same?")],
        links: [L(3, 1, 1)], fields: [num("□", 0.01)],
        answer: A("147 ÷ 100 = 1,47 và nhân với 0,01 giống chia cho 100, nên □ = 0.01 (hoặc 1/100).", "147 ÷ 100 = 1.47 and × 0.01 is the same as ÷ 100, so □ = 0.01 (or 1/100)",
          "Bài 3.1, ý 2: nhân với 0,01 giống chia cho 100.", "Lesson 3.1, idea 2: × 0.01 is the same as ÷ 100.") },
      { id: "b", marks: 1, ask: T("Điền số: 32,9 ÷ □ = 329.", "Fill in: 32.9 ÷ □ = 329."),
        think: [T("Kết quả LỚN hơn số ban đầu: chia cho số nhỏ hơn 1.", "The answer is BIGGER than the start: you divide by a number less than 1."),
          T("32,9 thành 329 là gấp 10 lần. Chia cho số nào thì giống nhân 10?", "32.9 to 329 is ten times bigger. Dividing by which number is the same as × 10?")],
        links: [L(3, 1, 2)], fields: [num("□", 0.1)],
        answer: A("Chia cho 0,1 giống nhân với 10: 32,9 × 10 = 329, nên □ = 0.1 (hoặc 1/10).", "÷ 0.1 is the same as × 10: 32.9 × 10 = 329 , so □ = 0.1 (or 1/10)",
          "Bài 3.1, ý 3: chia cho 0,1 giống nhân 10.", "Lesson 3.1, idea 3: ÷ 0.1 is the same as × 10.") },
    ] },
    { id: "Q6", topic: T("Đổi km sang dặm (miles)", "Kilometres to miles"), stim: [SVG(Q6_SIGN, "Biển chỉ đường: Paris 8 km", "Signpost: Paris 8 km")], items: [
      { id: "a", marks: 1, ask: T("Jane đi qua biển này. Lúc đó Jane cách Paris bao nhiêu dặm?", "Jane passes this signpost. How many miles is she from Paris then?"),
        think: [T("Nhớ cặp quy đổi của sách: bao nhiêu dặm tương ứng 8 km?", "Recall the book's conversion pair: how many miles match 8 km?"),
          T("1 dặm dài hơn 1 km, nên số dặm phải nhỏ hơn 8.", "A mile is longer than a km, so the number of miles is less than 8.")],
        links: [L(15, 1, 0), L(15, 1, 3)], fields: [num("miles", 5, 0.2, "miles")],
        answer: A("8 km ≈ 5 dặm (5 miles); 8 ÷ 1,6 = 5", "8 km ≈ 5 miles ; 8 ÷ 1.6 = 5",
          "Bài 15.1, ý 1: 5 dặm ≈ 8 km. Đề hỏi đúng cặp số này.", "Lesson 15.1, idea 1: 5 miles ≈ 8 km. The question uses exactly this pair.") },
    ] },
    { id: "Q7", topic: T("Bảng hai chiều", "Two-way table"),
      stim: [TXT("Rowena hỏi các bạn trong lớp thuận tay phải hay tay trái và ghi vào bảng hai chiều (chưa xong).", "Rowena asks her class whether they are right- or left-handed and starts a two-way table."),
        { type: "table", caption: T("Bảng của Rowena (… là ô trống)", "Rowena's table (… is a gap)"),
          head: ["", T("Thuận tay phải", "Right-handed"), T("Thuận tay trái", "Left-handed"), T("Tổng", "Total")],
          rows: [[T("Nam", "Boys"), "…", "10", "…"], [T("Nữ", "Girls"), "…", "…", "15"], [T("Tổng", "Total"), "7", "…", "29"]], rowHead: true }],
      items: [
        { id: "a", marks: 2, ask: T("Điền 5 ô trống của bảng.", "Complete the 5 gaps in the table."),
          think: [T("Tìm hàng hoặc cột chỉ thiếu MỘT ô. Hàng Tổng: biết 7 và 29 – ô còn lại là bao nhiêu?", "Find a row or column with only ONE gap. The Total row has 7 and 29 – what is the missing cell?"),
            T("Có tổng cột Thuận tay trái rồi thì tìm tiếp ô Nữ – tay trái, rồi Nữ – tay phải.", "With the left-handed total, find Girls – left, then Girls – right."),
            T("Cuối cùng kiểm tra: mỗi hàng và mỗi cột có cộng đúng không?", "Finally check: does every row and column add up?")],
          links: [X(6, 1)],
          fields: [num("Nam – tay phải / Boys – right", 4), num("Nam – tổng / Boys – total", 14), num("Nữ – tay phải / Girls – right", 3),
            num("Nữ – tay trái / Girls – left", 12), num("Tổng – tay trái / Total – left", 22)],
          answer: A("Tổng tay trái = 29 − 7 = 22 ; Nữ tay trái = 22 − 10 = 12 ; Nữ tay phải = 15 − 12 = 3 ; Nam tay phải = 7 − 3 = 4 ; Nam tổng = 4 + 10 = 14 .",
            "Total left = 29 − 7 = 22 ; Girls left = 22 − 10 = 12 ; Girls right = 15 − 12 = 3 ; Boys right = 7 − 3 = 4 ; Boys total = 4 + 10 = 14 .",
            "Mở rộng 6.1: mỗi hàng và cột cộng lại bằng ô Tổng; điền ô ở hàng/cột chỉ thiếu một ô trước.", "Going further 6.1: each row and column adds to its Total; fill a row/column with one gap first.") },
      ] },
    { id: "Q8", topic: T("Phân số tương đương", "Equivalent fractions"),
      stim: [TXT("Năm phân số: 9/28, 3/8, 24/64, 21/54, 15/40. Đề yêu cầu đánh dấu TẤT CẢ các phân số tương đương với nhau.", "Five fractions: 9/28, 3/8, 24/64, 21/54, 15/40. Tick ALL the fractions that are equivalent.")],
      items: [
        { id: "a", marks: 1, ask: T("Với mỗi phân số: nó có thuộc nhóm các phân số tương đương không?", "For each fraction: is it one of the equivalent fractions?"),
          think: [T("Rút gọn từng phân số về tối giản: chia cả tử và mẫu cho cùng một số.", "Simplify each fraction: divide top and bottom by the same number."),
            T("Phân số nào rút gọn ra cùng một kết quả thì tương đương. 9/28 có rút gọn được không?", "Fractions that simplify to the same result are equivalent. Can 9/28 be simplified at all?")],
          links: [X(7, 2)],
          fields: [mc("9/28", YN, 1), mc("3/8", YN, 0), mc("24/64", YN, 0), mc("21/54", YN, 1), mc("15/40", YN, 0)],
          answer: A("24/64 = 3/8 (chia 8), 15/40 = 3/8 (chia 5). Còn 9/28 đã tối giản, 21/54 = 7/18. Vậy đánh dấu 3/8, 24/64, 15/40.",
            "24/64 = 3/8 (÷ 8), 15/40 = 3/8 (÷ 5). 9/28 is already simplest, 21/54 = 7/18. So tick 3/8, 24/64 and 15/40.",
            "Mở rộng 7.2: rút gọn về tối giản rồi so sánh để biết phân số tương đương.", "Going further 7.2: simplify, then compare, to find equivalent fractions.") },
      ] },
    { id: "Q9", topic: T("Cạnh huyền", "Hypotenuse"), stim: [SVG(Q9_TRI, "Bốn tam giác A, B, C, D (không đúng tỉ lệ)", "Four triangles A, B, C, D (not to scale)")], items: [
      { id: "a", marks: 1, ask: T("Tam giác nào có cạnh huyền dài 13 cm?", "Which triangle has a hypotenuse of length 13 cm?"),
        think: [T("Tam giác nào mới CÓ cạnh huyền? Tìm dấu hiệu đặc biệt ở một góc.", "Which kind of triangle HAS a hypotenuse? Look for a special mark at a corner."),
          T("Cạnh huyền nằm đối diện góc nào?", "Which angle is the hypotenuse opposite?")],
        links: [X(5, 3), L(5, 3, 3)], fields: [mc("Tam giác / Triangle", ["A", "B", "C", "D"], 3)],
        answer: A("D: chỉ D có góc vuông (dấu ô vuông nhỏ); cạnh 13 cm đối diện góc vuông nên là cạnh huyền.",
          "D: only D has a right angle (the small square); its 13 cm side is opposite the right angle, so it is the hypotenuse.",
          "Mở rộng 5.3: cạnh huyền là cạnh đối diện góc vuông, chỉ tam giác vuông mới có. B không có dấu góc vuông.",
          "Going further 5.3: the hypotenuse is opposite the right angle; only right-angled triangles have one. B has no right-angle mark.") },
    ] },
    { id: "Q10", topic: T("Lập biểu thức và phương trình", "Writing an expression and an equation"),
      stim: [TXT("Ayesha có x cái kẹo. Boris có gấp đôi số kẹo của Ayesha. Carla có ít hơn Boris 3 cái.", "Ayesha has x sweets. Boris has twice as many as Ayesha. Carla has 3 fewer than Boris.")],
      items: [
        { id: "a", marks: 1, ask: T("Biểu thức nào cho số kẹo của Carla?", "Which expression shows Carla's number of sweets?"),
          think: [T("Viết số kẹo của Boris theo x trước.", "First write Boris's number in terms of x."),
            T("'Ít hơn 3' là cộng hay trừ 3? Trừ vào cả biểu thức của Boris hay chỉ vào x?", "Is '3 fewer' add or subtract 3? Is it taken from all of Boris's amount or only from x?")],
          links: [L(2, 1, 0), L(2, 1, 2)], fields: [mc("Carla", ["2x + 3", "2(x − 3)", "3x − 2", "2x − 3", "3(x + 2)"], 3)],
          answer: A("Boris = 2x; Carla = 2x − 3.", "Boris = 2x; Carla = 2x − 3.",
            "Bài 2.1, ý 1 và 3: dùng chữ cho số chưa biết, nhân trước rồi trừ. 2(x − 3) sẽ trừ 3 trước khi gấp đôi – sai thứ tự.",
            "Lesson 2.1, ideas 1 and 3: letters for unknowns, multiply then subtract. 2(x − 3) takes 3 away before doubling – wrong order.") },
        { id: "b", marks: 2, ask: T("Ayesha và Carla có số kẹo bằng nhau. Ayesha có bao nhiêu cái kẹo?", "Ayesha and Carla have the same number of sweets. How many does Ayesha have?"),
          think: [T("Số kẹo bằng nhau → đặt hai biểu thức bằng nhau thành phương trình.", "Same number → set the two expressions equal to make an equation."),
            T("Ẩn ở hai vế: chuyển hết x về một vế rồi giải.", "x on both sides: collect the x terms on one side, then solve.")],
          links: [L(2, 5, 3), L(2, 5, 4)], fields: [num("x =", 3, 0, "sweets")],
          answer: A("x = 2x − 3 → 3 = 2x − x → x = 3 . Ayesha có 3 cái kẹo (kiểm tra: Carla = 2 × 3 − 3 = 3 ).", "x = 2x − 3 → 3 = 2x − x → x = 3 . Ayesha has 3 sweets (check: Carla = 2 × 3 − 3 = 3 ).",
            "Bài 2.5, ý 4: ẩn ở hai vế thì chuyển về một vế. Mark scheme: 1 điểm cho phương trình x = 2x − 3.", "Lesson 2.5, idea 4: unknown on both sides – collect on one side. Mark scheme: 1 mark for the equation x = 2x − 3.") },
      ] },
    { id: "Q11", topic: T("Thể tích hình hộp chữ nhật", "Volume of a cuboid"), stim: [SVG(Q11_CUBOID, "Hình hộp chữ nhật 10 cm × 4 cm × 6 cm (không đúng tỉ lệ)", "A cuboid 10 cm × 4 cm × 6 cm (not to scale)")], items: [
      { id: "a", marks: 1, ask: T("Tính thể tích của hình hộp chữ nhật (cm³).", "Work out the volume of the cuboid (cm³)."),
        think: [T("Hình hộp là một lăng trụ: thể tích = diện tích mặt đáy × chiều dài.", "A cuboid is a prism: volume = area of the cross-section × length."),
          T("Nhân ba kích thước; nhân hai số dễ trước (ví dụ 10 cuối cùng).", "Multiply the three lengths; do an easy pair first (e.g. the 10 last).")],
        links: [L(15, 3, 1)], fields: [num("V", 240, 0, "cm³")],
        answer: A("V = 6 × 4 × 10 = 24 × 10 = 240 cm³", "V = 6 × 4 × 10 = 24 × 10 = 240 cm³",
          "Bài 15.3, ý 2: thể tích lăng trụ = diện tích mặt cắt × chiều dài; mặt cắt là hình chữ nhật 6 × 4.", "Lesson 15.3, idea 2: prism volume = cross-section area × length; here the cross-section is a 6 × 4 rectangle.") },
    ] },
    { id: "Q12", topic: T("Dãy hình và số hạng tổng quát (nth term)", "Patterns and the nth term"),
      stim: [TXT("Rashid xếp hình bằng quân cờ đen và trắng: mỗi hình có 1 quân đen ở góc, các quân trắng xếp phía trên và bên phải.", "Rashid makes patterns of black and white counters: one black counter in the corner, white counters above it and to its right."),
        SVG(Q12_PATTERN, "Hình số 1, 2, 3", "Pattern numbers 1, 2, 3"),
        { type: "table", caption: T("Bảng của Rashid", "Rashid's table"), head: [T("Hình số", "Pattern number"), "1", "2", "3", "4", "10"],
          rows: [[T("Số quân trắng", "White counters"), "0", "2", "4", "…", "…"], [T("Tổng số quân", "Total counters"), "1", "3", "5", "…", "…"]], rowHead: true }],
      items: [
        { id: "a", marks: 2, ask: T("Điền bảng cho hình số 4 và hình số 10.", "Complete the table for pattern 4 and pattern 10."),
          think: [T("Từ hình này sang hình sau, số quân trắng tăng bao nhiêu?", "From one pattern to the next, how many white counters are added?"),
            T("Hình 10: đừng gấp đôi hình 5! Mỗi nhánh có bao nhiêu quân trắng ở hình số 10?", "Pattern 10: don't just double pattern 5! How many white counters are on each arm in pattern 10?"),
            T("Tổng số quân = số quân trắng + 1 quân đen.", "Total = white counters + the 1 black counter.")],
          links: [L(9, 2, 0), L(9, 1, 4)],
          fields: [num("Hình 4 – trắng / Pattern 4 – white", 6), num("Hình 4 – tổng / Pattern 4 – total", 7),
            num("Hình 10 – trắng / Pattern 10 – white", 18), num("Hình 10 – tổng / Pattern 10 – total", 19)],
          answer: A("Hình 4: 6 trắng, 7 quân ; hình 10: mỗi nhánh 9 quân trắng → 18 trắng, 19 quân .", "Pattern 4: 6 white, 7 in total ; pattern 10: 9 white on each arm → 18 white, 19 in total .",
            "Bài 9.2, ý 1: đếm số quân ở mỗi hình để có dãy số; Bài 9.1, ý 5: số hạng thứ 10 không phải gấp đôi số hạng thứ 5.", "Lesson 9.2, idea 1: count the counters in each pattern to get a sequence; Lesson 9.1, idea 5: term 10 is not double term 5.") },
        { id: "b", marks: 1, ask: T("Hình số n có bao nhiêu quân trắng? (viết biểu thức theo n)", "How many white counters are there in pattern n? (an expression in n)"),
          think: [T("Ở hình n, mỗi nhánh có bao nhiêu quân trắng? (Hình 3 có 2 quân mỗi nhánh.)", "In pattern n, how many white counters are on each arm? (Pattern 3 has 2 on each arm.)"),
            T("Hoặc: dãy tăng mấy mỗi bước? Hệ số của n bằng mức tăng, rồi chỉnh để khớp hình 1.", "Or: the sequence goes up by how much each time? The n-coefficient is the step, then adjust to fit pattern 1.")],
          links: [L(9, 3, 2), L(9, 3, 0)], fields: [txt("Số quân trắng / White", "2n-2", ["2(n-1)", "2n - 2", "2 × n - 2", "2*n-2", "2(n - 1)", "-2+2n"])],
          answer: A("Mỗi nhánh có n − 1 quân trắng, hai nhánh: 2(n − 1) = 2n − 2 .", "Each arm has n − 1 white counters, two arms: 2(n − 1) = 2n − 2 .",
            "Bài 9.3, ý 3: dãy 0, 2, 4, … tăng 2 nên có 2n; hình 1 cho 2 − 2 = 0.", "Lesson 9.3, idea 3: 0, 2, 4, … goes up by 2, so 2n; pattern 1 needs 2 − 2 = 0.") },
        { id: "c", marks: 1, ask: T("Viết biểu thức cho TỔNG số quân ở hình thứ n (số hạng thứ n).", "Write an expression for the TOTAL number of counters in pattern n (the nth term)."),
          think: [T("Tổng = số quân trắng + quân đen. Dùng kết quả câu (b).", "Total = white counters + the black one. Use your answer to (b)."),
            T("Kiểm tra với hình 1, 2, 3: biểu thức phải cho 1, 3, 5.", "Check with patterns 1, 2, 3: it must give 1, 3, 5.")],
          links: [L(9, 3, 2), L(9, 3, 0)], fields: [txt("Tổng / Total", "2n-1", ["2n - 1", "2(n-1)+1", "2(n - 1) + 1", "2 × n - 1", "2*n-1", "-1+2n"])],
          answer: A("2(n − 1) + 1 = 2n − 1. Kiểm tra: n = 3 cho 5 quân.", "2(n − 1) + 1 = 2n − 1. Check: n = 3 gives 5 counters.",
            "Bài 9.3, ý 3: dãy 1, 3, 5 tăng 2 → 2n, rồi bớt 1 cho khớp số hạng đầu.", "Lesson 9.3, idea 3: 1, 3, 5 goes up by 2 → 2n, then subtract 1 to fit the first term.") },
      ] },
  ] });
})();

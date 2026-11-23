// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2025, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2025_p2_qp_clean.pdf + stage8_2025_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 1–13 (part "a"). Questions 14–25 live in pt8-2025-p2-b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const YN = [T("Có", "Yes"), T("Không", "No")];
  const TF = [T("Đúng", "True"), T("Sai", "False")];
  const PAIRS = ["A, B", "A, C", "A, D", "A, E", "B, C", "B, D", "B, E", "C, D", "C, E", "D, E"];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2025-p2"; });
  if (!ex) { ex = { id: "pt8-2025-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2025)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2025)");
  ex.note = T("Đề thật của Cambridge: 25 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A real Cambridge paper: 25 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };

  // Q10: rectangle A (4 cm by 7 cm) is enlarged to rectangle B (12 cm by x cm)
  const Q10_RECTS = SVG0(420, 150) +
    "<rect x='50' y='60' width='84' height='48'/>" + tx(92, 90, "A", "middle", 15) + tx(44, 89, "4 cm", "end") + tx(92, 126, "7 cm", "middle") +
    "<rect x='200' y='20' width='150' height='88'/>" + tx(275, 70, "B", "middle", 15) + tx(194, 68, "12 cm", "end") + tx(275, 126, "x cm", "middle") +
    tx(415, 145, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q11: two parallel lines (arrows) cut by one line; angles a b c d at the top crossing, e f g h at the bottom one
  const Q11_ANGLES = SVG0(340, 200) +
    "<path d='M20 60 H320 M20 140 H320 M110 190 L250 10'/>" +
    "<path d='M56 55 L64 60 L56 65 M56 135 L64 140 L56 145'/>" +
    tx(201, 48, "a", "middle", 15, true) + tx(234, 52, "b", "middle", 15, true) + tx(182, 80, "c", "middle", 15, true) + tx(214, 82, "d", "middle", 15, true) +
    tx(140, 130, "e", "middle", 15, true) + tx(172, 132, "f", "middle", 15, true) + tx(118, 160, "g", "middle", 15, true) + tx(150, 162, "h", "middle", 15, true) +
    "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–13", "Questions 1–13"), questions: [
    { id: "Q1", topic: T("Mở ngoặc", "Expanding brackets"), items: [
      { id: "a", marks: 1, ask: T("Mở ngoặc biểu thức 7m(5m + 2) và viết kết quả gọn nhất.", "Expand the brackets in the expression 7m(5m + 2) and write the result in its simplest form."),
        think: [T("Nhân 7m với TỪNG số hạng trong ngoặc – có hai số hạng.", "Multiply 7m by EACH term inside the bracket – there are two terms."),
          T("m × m viết gọn thế nào? Nhân hệ số với hệ số, chữ với chữ.", "How do you write m × m in short? Multiply numbers with numbers and letters with letters.")],
        links: [L(2, 3, 0), L(2, 3, 1)], fields: [txt("7m(5m + 2) =", "35m²+14m", ["35m^2+14m", "14m+35m²", "14m+35m^2"])],
        answer: A("7m × 5m = 35m² ; 7m × 2 = 14m ; vậy 7m(5m + 2) = 35m² + 14m", "7m × 5m = 35m² ; 7m × 2 = 14m ; so 7m(5m + 2) = 35m² + 14m",
          "Bài 2.3, ý 1: nhân số hạng ngoài ngoặc với mọi số hạng trong ngoặc. Ý 2: chữ nhân với chính nó ra bình phương (m × m = m²).",
          "Lesson 2.3, idea 1: multiply the outside term by every term inside. Idea 2: a letter times itself gives a square (m × m = m²).") },
    ] },
    { id: "Q2", topic: T("Kết luận từ một mẫu nhỏ", "A conclusion from a small sample"),
      stim: [TXT("Pierre làm ở một nhà máy có 400 người. Anh chọn mẫu 5 người và hỏi mỗi người khoanh một điểm từ 1 (không vui) đến 10 (rất vui) cho công việc của mình. Số trung bình của 5 người là 2,6. Pierre kết luận rằng TẤT CẢ mọi người trong nhà máy đều không vui với công việc.",
        "Pierre works in a factory with 400 people. He gives a sample of 5 people a question: ring a score from 1 (unhappy) to 10 (very happy) for how they feel about their job. The mean score of the 5 people is 2.6. Pierre concludes that ALL the people in the factory are unhappy with their job.")],
      items: [
        { id: "a", marks: 1, ask: T("Giải thích vì sao kết luận của Pierre có thể KHÔNG đúng.", "Explain why Pierre's conclusion may NOT be correct."),
          think: [T("So sánh số người được hỏi với số người của cả nhà máy.", "Compare the number of people asked with the number of people in the whole factory."),
            T("Một nhóm nhỏ có chắc giống cả tổng thể không?", "Can a small group be sure to be like the whole population?")],
          links: [L(6, 2, 3), L(6, 1, 3)],
          scheme: [P("Mẫu quá nhỏ (5 trong 400 người) nên có thể không đại diện cho cả nhà máy; cần hỏi nhiều người hơn",
            "The sample is too small (5 out of 400) so it may not represent the whole factory; he needs to ask more people",
            ["small", "nhỏ", "ít", "few", "represent", "đại diện", "more people", "nhiều người", "400", "5 people", "5 người"])],
          answer: A("Mẫu chỉ có 5 người trong 400 người – quá nhỏ, có thể không đại diện cho cả nhà máy. Pierre cần hỏi nhiều người hơn.",
            "The sample is only 5 people out of 400 – too small, so it may not represent the whole factory. He needs to ask more people.",
            "Bài 6.2, ý 4: mẫu lớn thường chính xác hơn. Bài 6.1, ý 4: mẫu phải đại diện cho tổng thể. 5 người là quá ít để nói về 400 người.",
            "Lesson 6.2, idea 4: a larger sample is usually more accurate. Lesson 6.1, idea 4: a sample must represent the population. 5 people is too few to speak for 400.") },
      ] },
    { id: "Q3", topic: T("Làm tròn đến 2 chữ số có nghĩa", "Rounding to 2 significant figures"),
      stim: [{ type: "table", caption: T("Hai số cần làm tròn", "Two numbers to round"), head: [T("Số", "Number"), T("Làm tròn đến 2 chữ số có nghĩa", "Rounded to 2 significant figures")],
        rows: [["6324", "…"], ["0.7286", "…"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Làm tròn mỗi số đến 2 chữ số có nghĩa.", "Round each number to 2 significant figures."),
          think: [T("Chữ số có nghĩa đầu tiên là chữ số khác 0 đầu tiên tính từ trái. Với 0.7286 thì số 0 đầu không tính.", "The first significant figure is the first non-zero digit from the left. In 0.7286 the leading 0 does not count."),
            T("Nhìn chữ số thứ ba: từ 5 trở lên thì tăng chữ số thứ hai, nhỏ hơn 5 thì giữ nguyên.", "Look at the third digit: 5 or more rounds the second digit up, less than 5 keeps it."),
            T("Với số lớn, nhớ điền số 0 vào các hàng bị bỏ để giữ đúng độ lớn.", "For a big number, fill the dropped places with zeros to keep its size.")],
          links: [L(3, 2, 0), L(3, 2, 1), L(3, 2, 2)], fields: [num("6324 ≈", 6300), num("0.7286 ≈", 0.73)],
          answer: A("6324 → 6300 (chữ số thứ ba là 2 < 5, giữ 63 và thêm hai số 0) ; 0.7286 → 0.73 (chữ số thứ ba là 8 ≥ 5 nên 72 thành 73).",
            "6324 → 6300 (the third digit 2 < 5, keep 63 and add two zeros) ; 0.7286 → 0.73 (the third digit 8 ≥ 5, so 72 becomes 73).",
            "Bài 3.2, ý 1–3: tìm chữ số có nghĩa thứ hai, nhìn chữ số bên phải nó; số lớn phải giữ các số 0 thay chỗ. Mỗi ô đúng được 1 điểm.",
            "Lesson 3.2, ideas 1–3: find the 2nd significant figure, look at the digit to its right; a big number keeps zeros as place holders. 1 mark for each box.") },
      ] },
    { id: "Q4", topic: T("Đổi dặm sang km", "Miles to kilometres"), items: [
      { id: "a", marks: 1, ask: T("Điền vào chỗ trống: 45 dặm (miles) bằng khoảng … km.", "Fill the gap: 45 miles is equal to … km."),
        think: [T("Nhớ cặp quy đổi của sách: 5 dặm ứng với bao nhiêu km?", "Recall the book's conversion pair: 5 miles is how many km?"),
          T("45 dặm gấp mấy lần 5 dặm? Số km phải LỚN hơn số dặm.", "How many lots of 5 miles are in 45 miles? The number of km must be BIGGER than the number of miles.")],
        links: [L(15, 1, 0), L(15, 1, 2)], fields: [num("km", 72, 0.5, "km")],
        answer: A("45 ÷ 5 = 9 ; 9 × 8 = 72 km (hoặc 45 × 1,6 = 72 km). Máy tính cho 72,42 cũng được chấp nhận.", "45 ÷ 5 = 9 ; 9 × 8 = 72 km (or 45 × 1.6 = 72 km). A more accurate 72.42 is also accepted.",
          "Bài 15.1, ý 1 và ý 3: 5 dặm ≈ 8 km, nên dặm sang km thì nhân 1,6 (hay chia 5 rồi nhân 8).",
          "Lesson 15.1, ideas 1 and 3: 5 miles ≈ 8 km, so miles to km is × 1.6 (or ÷ 5 then × 8).") },
    ] },
    { id: "Q5", topic: T("Bất đẳng thức", "Inequalities"), items: [
      { id: "a", marks: 1, ask: T("Bất đẳng thức nào KHÔNG tương đương với x < 16?", "Which inequality is NOT equivalent to x < 16?"),
        think: [T("Giải từng bất đẳng thức để còn x một mình, giống giải phương trình.", "Solve each inequality to get x on its own, like solving an equation."),
          T("Cái nào cho x nhỏ hơn một số KHÁC 16?", "Which one gives x less than a number OTHER than 16?")],
        links: [L(2, 6, 4)], fields: [mc("Không tương đương / Not equivalent", ["3x < 48", "x + 8 < 22", "x − 18 < −2", "x/8 < 2"], 1)],
        answer: A("3x < 48 → x < 16 ; x + 8 < 22 → x < 14 ; x − 18 < −2 → x < 16 ; x/8 < 2 → x < 16. Chỉ x + 8 < 22 khác.",
          "3x < 48 → x < 16 ; x + 8 < 22 → x < 14 ; x − 18 < −2 → x < 16 ; x/8 < 2 → x < 16. Only x + 8 < 22 is different.",
          "Bài 2.6, ý 5: cộng, trừ, nhân, chia hai vế cho cùng một số (dương) cho bất đẳng thức tương đương. Giải từng cái ra x < …",
          "Lesson 2.6, idea 5: adding, subtracting, multiplying or dividing both sides by the same (positive) number gives an equivalent inequality. Solve each one to x < …") },
      { id: "b", marks: 1, ask: T("Cho 25 < y < 35. Viết giá trị số nguyên (integer) nhỏ nhất của y.", "Given 25 < y < 35, write down the smallest integer value of y."),
        think: [T("Dấu < ở bên trái: y có được bằng 25 không?", "The left sign is <: can y be equal to 25?"),
          T("Số nguyên nào là số đầu tiên lớn hơn 25?", "Which whole number is the first one bigger than 25?")],
        links: [L(2, 6, 3), L(2, 6, 2)], fields: [num("y =", 26)],
        answer: A("y phải lớn hơn hẳn 25 nên không lấy 25; số nguyên nhỏ nhất là y = 26", "y must be strictly greater than 25, so 25 is not allowed; the smallest integer is y = 26",
          "Bài 2.6, ý 4: kiểm tra điểm đầu có được lấy không. Dấu < (không có gạch dưới) thì KHÔNG lấy điểm đầu.",
          "Lesson 2.6, idea 4: check whether the end point is included. A strict < does NOT include the end point.") },
    ] },
    { id: "Q6", topic: T("Mặt, đỉnh, cạnh của hình khối", "Faces, vertices and edges of a 3D shape"), items: [
      { id: "a", marks: 1, ask: T("Một hình khối 3D có 5 đỉnh (vertices) và 5 mặt. Hình này có bao nhiêu cạnh?", "A 3D shape has 5 vertices and 5 faces. How many edges does it have?"),
        think: [T("Có một công thức nối số mặt, số đỉnh và số cạnh của mọi hình khối có mặt phẳng.", "There is a formula linking faces, vertices and edges for every solid with flat faces."),
          T("Hoặc thử nghĩ: hình nào có đáy vuông và một đỉnh nhọn ở trên? Đếm cạnh đáy và cạnh bên.", "Or think: which shape has a square base and one point on top? Count the base edges and the slanted edges.")],
        links: [L(8, 3, 1), L(8, 3, 4)], fields: [num("Số cạnh / Edges", 8)],
        answer: A("F + V = E + 2 → 5 + 5 = E + 2 → E = 8 (đó là hình chóp đáy vuông: 4 cạnh đáy + 4 cạnh bên).",
          "F + V = E + 2 → 5 + 5 = E + 2 → E = 8 (it is a square-based pyramid: 4 base edges + 4 slanted edges).",
          "Bài 8.3, ý 2: công thức Euler F + V = E + 2. Ý 5: hình chóp đáy n-giác có 2n cạnh; n = 4 ở đây.",
          "Lesson 8.3, idea 2: Euler's formula F + V = E + 2. Idea 5: a pyramid on an n-sided base has 2n edges; here n = 4.") },
    ] },
    { id: "Q7", topic: T("Nhân và chia cho lũy thừa của 10", "Multiplying and dividing by powers of 10"),
      stim: [TXT("Yuri nghĩ một số nguyên lớn hơn 0 và viết bốn câu về việc nhân, chia số đó cho lũy thừa của 10.", "Yuri thinks of a whole number greater than 0 and writes four statements about multiplying and dividing it by powers of 10.")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi câu đúng hay sai?", "Is each statement true or false?"),
          think: [T("Viết mỗi lũy thừa thành số thường: 10¹, 10², 10³, 10⁴ bằng bao nhiêu?", "Write each power as an ordinary number: what are 10¹, 10², 10³ and 10⁴?"),
            T("Chia cho 10² là chia cho bao nhiêu? Đó có phải là 20 không?", "Dividing by 10² means dividing by what? Is that 20?")],
          links: [L(1, 4, 0), L(1, 4, 1)],
          fields: [mc("÷ 10³ làm số nhỏ đi / ÷ 10³ makes the number smaller", TF, 0),
            mc("× 10¹ không làm số thay đổi / × 10¹ does not change the number", TF, 1),
            mc("÷ 10² làm số nhỏ đi 20 lần / ÷ 10² makes the number 20 times smaller", TF, 1),
            mc("× 10⁴ làm số lớn gấp 10 000 lần / × 10⁴ makes the number 10 000 times bigger", TF, 0)],
          answer: A("Đúng (÷ 1000 làm nhỏ đi) ; Sai (10¹ = 10, số lớn gấp 10) ; Sai (10² = 100, nhỏ đi 100 lần) ; Đúng (10⁴ = 10 000).",
            "True (÷ 1000 makes it smaller) ; False (10¹ = 10, so it becomes 10 times bigger) ; False (10² = 100, so 100 times smaller) ; True (10⁴ = 10 000).",
            "Bài 1.4, ý 1: 10ⁿ là tích n thừa số 10. Ý 2: 10¹ = 10 (không phải 1). Mark scheme: 3 câu đúng được 1 điểm, cả 4 được 2 điểm.",
            "Lesson 1.4, idea 1: 10ⁿ is n tens multiplied together. Idea 2: 10¹ = 10 (not 1). Mark scheme: 3 right earns 1 mark, all 4 earn 2.") },
      ] },
    { id: "Q8", topic: T("Công thức, phương trình hay biểu thức?", "Formula, equation or expression?"), items: [
      { id: "a", marks: 1, ask: T("Ghép mỗi dòng với tên đúng: công thức, phương trình hoặc biểu thức (expression).", "Match each line to the right name: formula, equation or expression."),
        think: [T("Dòng nào KHÔNG có dấu bằng?", "Which line has NO equals sign?"),
          T("Trong hai dòng có dấu bằng: dòng nào có một ẩn cần tìm, dòng nào là quy tắc tính một đại lượng từ các đại lượng khác?", "Of the two lines with an equals sign: which has one unknown to find, and which is a rule for working out one quantity from others?")],
        links: [L(2, 5, 0), L(2, 2, 2)],
        fields: [mc("x − 3 = 20", [T("Công thức", "Formula"), T("Phương trình", "Equation"), T("Biểu thức", "Expression")], 1),
          mc("10x + 2", [T("Công thức", "Formula"), T("Phương trình", "Equation"), T("Biểu thức", "Expression")], 2),
          mc("A = ½ × b × h", [T("Công thức", "Formula"), T("Phương trình", "Equation"), T("Biểu thức", "Expression")], 0)],
        answer: A("x − 3 = 20 là phương trình (giải được x = 23) ; 10x + 2 là biểu thức (không có dấu bằng) ; A = ½ × b × h là công thức (tính diện tích tam giác).",
          "x − 3 = 20 is an equation (it can be solved: x = 23) ; 10x + 2 is an expression (no equals sign) ; A = ½ × b × h is a formula (it works out a triangle's area).",
          "Bài 2.5, ý 1: công thức và phương trình có dấu bằng, biểu thức thì không; phương trình có ẩn cần tìm. Bài 2.2, ý 3: công thức là quy tắc, chữ đứng một mình bên trái là đại lượng được tính. Cả ba đúng mới được điểm.",
          "Lesson 2.5, idea 1: formulae and equations have an equals sign, expressions do not; an equation has an unknown to find. Lesson 2.2, idea 3: a formula is a rule, the letter alone on the left is what it works out. All three must be right for the mark.") },
    ] },
    { id: "Q9", topic: T("Số nào làm tròn thành 3.87?", "Which numbers round to 3.87?"),
      stim: [TXT("Một số được làm tròn đến 2 chữ số thập phân (decimal places) thì được 3.87.", "A number rounded to 2 decimal places is 3.87.")],
      items: [
        { id: "a", marks: 1, ask: T("Với mỗi giá trị: số ban đầu có thể là giá trị này không? (Đề yêu cầu khoanh TẤT CẢ các giá trị có thể.)", "For each value: could it be the number? (The paper asks you to ring EVERY possible value.)"),
          think: [T("Làm tròn từng số đến 2 chữ số thập phân: nhìn chữ số thứ ba sau dấu phẩy.", "Round each value to 2 decimal places: look at the third digit after the point."),
            T("Chỉ nhìn MỘT chữ số ngay sau chỗ cắt – đừng làm tròn hai lần liên tiếp.", "Look only at the ONE digit just after the cut – do not round twice in a row.")],
          links: [L(3, 2, 1)],
          fields: [mc("3.875", YN, 1), mc("3.8749", YN, 0), mc("3.865", YN, 0), mc("3.8645", YN, 1), mc("3.8649", YN, 1)],
          answer: A("3.875 → 3.88 (không) ; 3.8749 → 3.87 (có) ; 3.865 → 3.87 (có) ; 3.8645 → 3.86 (không) ; 3.8649 → 3.86 (không). Số ban đầu nằm từ 3.865 đến dưới 3.875.",
            "3.875 → 3.88 (no) ; 3.8749 → 3.87 (yes) ; 3.865 → 3.87 (yes) ; 3.8645 → 3.86 (no) ; 3.8649 → 3.86 (no). The number lies from 3.865 up to (not including) 3.875.",
            "Bài 3.2, ý 2: nhìn chữ số ngay bên phải chỗ cắt; ≥ 5 thì tăng lên. 3.8649 có chữ số thứ ba là 4 nên giữ 3.86 – không làm tròn 9 trước. Cần đúng cả hai giá trị.",
            "Lesson 3.2, idea 2: look at the digit just right of the cut; 5 or more rounds up. 3.8649 has 4 as its third decimal, so it stays 3.86 – do not round the 9 first. Both values are needed.") },
      ] },
    { id: "Q10", topic: T("Phóng to hình chữ nhật", "Enlarging a rectangle"),
      stim: [TXT("Hình chữ nhật A được phóng to (enlarged) thành hình chữ nhật B.", "Rectangle A is enlarged to give rectangle B."),
        SVG(Q10_RECTS, "A: 4 cm × 7 cm; B: 12 cm × x cm (không đúng tỉ lệ)", "A: 4 cm by 7 cm; B: 12 cm by x cm (not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm x.", "Work out the value of x."),
          think: [T("Cạnh ngắn của A thành cạnh ngắn của B: nhân với mấy?", "The short side of A becomes the short side of B: multiplied by what?"),
            T("Phóng to thì MỌI cạnh được nhân cùng một hệ số.", "In an enlargement EVERY length is multiplied by the same scale factor.")],
          links: [L(14, 6, 0), L(14, 6, 4)], fields: [num("x =", 21, 0, "cm")],
          answer: A("Hệ số k = 12 ÷ 4 = 3 ; x = 7 × 3 = 21 cm", "Scale factor k = 12 ÷ 4 = 3 ; x = 7 × 3 = 21 cm",
            "Bài 14.6, ý 5: k = độ dài ảnh ÷ độ dài vật. Ý 1: mọi độ dài đều nhân k.", "Lesson 14.6, idea 5: k = image length ÷ object length. Idea 1: every length is multiplied by k.") },
      ] },
    { id: "Q11", topic: T("Góc tạo bởi hai đường song song", "Angles on parallel lines"),
      stim: [TXT("Hai đường thẳng song song (có mũi tên) bị một đường thẳng cắt. Tám góc được đặt tên bằng chữ cái.", "A pair of parallel lines (arrows) is crossed by a line. The eight angles are named with letters."),
        SVG(Q11_ANGLES, "a, b, c, d ở giao điểm trên; e, f, g, h ở giao điểm dưới (a, e: trên–trái; b, f: trên–phải; c, g: dưới–trái; d, h: dưới–phải)",
          "a, b, c, d at the top crossing; e, f, g, h at the bottom one (a, e: above-left; b, f: above-right; c, g: below-left; d, h: below-right)")],
      items: [
        { id: "a", marks: 2, ask: T("Điền chữ cái: góc đối đỉnh với b; góc đồng vị với e; góc so le trong với c.", "Fill in the letter: the angle vertically opposite b; the angle corresponding to e; the angle alternate to c."),
          think: [T("Đối đỉnh: hình chữ X ở CÙNG một giao điểm. Đồng vị: hình chữ F – cùng vị trí ở giao điểm kia.", "Vertically opposite: an X shape at the SAME crossing. Corresponding: an F shape – the same position at the other crossing."),
            T("So le trong: hình chữ Z – cả hai góc nằm GIỮA hai đường song song, ở hai phía của đường cắt.", "Alternate: a Z shape – both angles lie BETWEEN the parallel lines, on opposite sides of the crossing line.")],
          links: [L(5, 1, 0), L(5, 1, 1), L(5, 1, 2)],
          fields: [mc("Đối đỉnh với b / Vertically opposite b", ["a", "b", "c", "d", "e", "f", "g", "h"], 2),
            mc("Đồng vị với e / Corresponding to e", ["a", "b", "c", "d", "e", "f", "g", "h"], 0),
            mc("So le trong với c / Alternate to c", ["a", "b", "c", "d", "e", "f", "g", "h"], 5)],
          answer: A("Đối đỉnh với b là c ; đồng vị với e là a (cùng ở trên–trái) ; so le trong với c là f (cả hai nằm giữa hai đường song song, hai phía đường cắt).",
            "Vertically opposite b is c ; corresponding to e is a (both above-left) ; alternate to c is f (both between the parallel lines, on opposite sides of the crossing line).",
            "Bài 5.1, ý 1: góc đối đỉnh (chữ X). Ý 2: góc đồng vị (chữ F). Ý 3: góc so le trong (chữ Z). Mark scheme: 2 đúng được 1 điểm, cả 3 được 2 điểm.",
            "Lesson 5.1, idea 1: vertically opposite angles (X). Idea 2: corresponding angles (F). Idea 3: alternate angles (Z). Mark scheme: 2 right earn 1 mark, all 3 earn 2.") },
      ] },
    { id: "Q12", topic: T("Phân tích thành nhân tử", "Factorising"), items: [
      { id: "a", marks: 1, ask: T("Phân tích thành nhân tử (factorise) hoàn toàn biểu thức 15x − 25.", "Factorise the expression 15x − 25 completely."),
        think: [T("Số lớn nhất chia hết cả 15 và 25 là số nào?", "What is the largest number that divides both 15 and 25?"),
          T("Đặt số đó ra ngoài ngoặc, chia từng số hạng cho nó. Mở ngoặc lại để kiểm tra.", "Put it outside the bracket and divide each term by it. Expand again to check.")],
        links: [L(2, 4, 1), L(2, 4, 4)], fields: [txt("15x − 25 =", "5(3x-5)", ["5(-5+3x)"])],
        answer: A("ƯCLN của 15x và 25 là 5; kiểm tra: 5 × 3x − 5 × 5 = 15x − 25. Vậy 15x − 25 = 5(3x − 5)", "The HCF of 15x and 25 is 5; check: 5 × 3x − 5 × 5 = 15x − 25. So 15x − 25 = 5(3x − 5)",
          "Bài 2.4, ý 2: tìm ƯCLN, đặt ra ngoài ngoặc, chia từng số hạng. Ý 5: mở ngoặc lại để kiểm tra.",
          "Lesson 2.4, idea 2: find the HCF, put it outside, divide each term. Idea 5: expand back to check.") },
      { id: "b", marks: 2, ask: T("Phân tích thành nhân tử hoàn toàn: 26x² + 39x.", "Factorise completely: 26x² + 39x."),
        think: [T("Tìm ƯCLN của 26 và 39 trước (thử các ước của 26).", "First find the HCF of 26 and 39 (try the factors of 26)."),
          T("Cả hai số hạng đều có x – chữ x cũng phải ra ngoài ngoặc.", "Both terms contain x – the x must come outside the bracket too."),
          T("Mark scheme chỉ cho 1 điểm nếu chưa đặt ra ngoài phần chung LỚN nhất.", "The mark scheme gives only 1 mark if you did not take out the LARGEST common part.")],
        links: [L(2, 4, 2), L(2, 4, 3)], fields: [txt("26x² + 39x =", "13x(2x+3)", ["13x(3+2x)"])],
        answer: A("26 = 2 × 13, 39 = 3 × 13 nên ƯCLN của hệ số là 13; cả hai có x. Kiểm tra: 13x × 2x + 13x × 3 = 26x² + 39x. Vậy 26x² + 39x = 13x(2x + 3)",
          "26 = 2 × 13 and 39 = 3 × 13, so the number HCF is 13; both terms have x. Check: 13x × 2x + 13x × 3 = 26x² + 39x. So 26x² + 39x = 13x(2x + 3)",
          "Bài 2.4, ý 3: ƯCLN gồm cả số lẫn chữ (của x² và x là x). Ý 4: phải đặt ƯCLN lớn nhất – 13(2x² + 3x) hay x(26x + 39) chỉ được 1 điểm.",
          "Lesson 2.4, idea 3: the HCF includes letters (of x² and x it is x). Idea 4: take out the largest HCF – 13(2x² + 3x) or x(26x + 39) earns only 1 mark.") },
    ] },
    { id: "Q13", topic: T("Đường thẳng song song", "Parallel lines from their equations"),
      stim: [{ type: "table", caption: T("Năm đường thẳng", "Five lines"), head: ["A", "B", "C", "D", "E"], rows: [["y = 3x − 7", "y = 7x − 3", "y = 7 − 3x", "y = 7 + 3x", "y = 3 − 7x"]] }],
      items: [
        { id: "a", marks: 1, ask: T("Hai đường thẳng nào song song với nhau?", "Which two lines are parallel to each other?"),
          think: [T("Đường thẳng y = mx + c song song khi chúng có cùng gì: m hay c?", "Lines y = mx + c are parallel when they share what: m or c?"),
            T("Viết lại từng phương trình theo dạng y = mx + c rồi đọc hệ số của x, kể cả dấu.", "Rewrite each in the form y = mx + c, then read the number in front of x, sign included.")],
          links: [L(11, 3, 3), L(11, 3, 1)], fields: [mc("Hai đường / Two lines", PAIRS, 2)],
          answer: A("A và D: y = 3x − 7 và y = 7 + 3x = 3x + 7 đều có gradient 3. C có gradient −3, khác dấu.",
            "A and D: y = 3x − 7 and y = 7 + 3x = 3x + 7 both have gradient 3. C has gradient −3, the wrong sign.",
            "Bài 11.3, ý 4: các đường có cùng m thì song song. Ý 2: m là hệ số của x; y = 7 − 3x có m = −3.",
            "Lesson 11.3, idea 4: lines with the same m are parallel. Idea 2: m is the number in front of x; y = 7 − 3x has m = −3.") },
      ] },
  ] });
})();

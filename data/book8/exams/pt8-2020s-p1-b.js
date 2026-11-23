// 📝 Progression Test Maths Stage 8, Paper 1 (specimen paper, 2020) – questions 12–20 (part "b").
// Header and questions 1–11: pt8-2020s-p1-a.js. Source: docs/exams/math8/stage8_2020s_p1_qp.pdf + stage8_2020s_p1_ms.pdf.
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
  const TF = [T("Đúng", "True"), T("Sai", "False")];
  const YN = [T("Có", "Yes"), T("Không", "No")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2020s-p1"; });
  if (!ex) { ex = { id: "pt8-2020s-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề mẫu 2020)", "Progression Test Maths Stage 8 – Paper 1 (specimen paper, 2020)");
  ex.note = T("Đề mẫu của Cambridge (chương trình 2020): 20 câu, 50 điểm, 1 giờ, KHÔNG dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A Cambridge specimen paper (2020 curriculum): 20 questions, 50 marks, 1 hour, NO calculator. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };

  // Q13: town A, town B; North lines at both; AB makes 70° with North at A; BA makes 110° with North at B
  const Q13_BEAR = SVG0(400, 215) +
    "<path d='M110 190 V62 M260.4 135.3 V28 M110 190 L260.4 135.3'/>" +
    "<path d='M110 54 l-5 11 h10 z M260.4 20 l-5 11 h10 z' fill='currentColor'/>" +
    tx(110, 48, "North", "middle", 12) + tx(260.4, 14, "North", "middle", 12) +
    "<path d='M110 164 A26 26 0 0 1 134.4 181.1'/>" + tx(133, 165, "70°", "middle", 11) +
    "<path d='M260.4 111.3 A24 24 0 0 0 237.8 143.5'/>" + tx(226, 120, "110°", "middle", 11) +
    tx(104, 207, "A", "middle", 14, true, true) + tx(270, 152, "B", "middle", 14, true, true) +
    tx(395, 90, "NOT TO", "end", 11) + tx(395, 105, "SCALE", "end", 11) + "</svg>";

  // Q18: isosceles triangle, the two sloping sides marked equal; base angles (6x − 15)° and (2x + 29)°
  const Q18_TRI = SVG0(400, 150) +
    "<polygon points='30,130 350,130 190,40'/><path d='M107.1 79.8 L112.9 90.2 M267.1 90.2 L272.9 79.8'/>" +
    "<path d='M70 130 A40 40 0 0 0 64.9 110.4'/><path d='M315.1 110.4 A40 40 0 0 0 310 130'/>" +
    tx(76, 125, "(6x − 15)°", "start", 12, true) + tx(304, 125, "(2x + 29)°", "end", 12, true) +
    tx(395, 50, "NOT TO", "end", 11) + tx(395, 65, "SCALE", "end", 11) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 12–20", "Questions 12–20"), questions: [
    { id: "Q12", topic: T("Rút gọn tỉ số có đơn vị khác nhau", "Simplifying a ratio with different units"), items: [
      { id: "a", marks: 2, ask: T("Viết tỉ số 2.4 m : 45 cm ở dạng tối giản.", "Write the ratio 2.4 m : 45 cm in its simplest form."),
        think: [T("Hai phần của tỉ số đang ở hai đơn vị khác nhau. Đổi cả hai về cùng một đơn vị trước (1 m = 100 cm).", "The two parts are in different units. Change both to the same unit first (1 m = 100 cm)."),
          T("Tìm một số chia hết cả hai số rồi chia; lặp lại đến khi không chia tiếp được.", "Find a number that divides both and divide; repeat until you cannot divide any more."),
          T("Ở dạng tối giản, kết quả không còn đơn vị và không còn ước chung nào.", "In simplest form the answer has no units and no common factor left.")],
        links: [L(12, 1, 1), L(12, 1, 2), L(12, 1, 3)],
        fields: [txt(T("Tỉ số", "Ratio"), "16:3", ["16 to 3"])],
        answer: A("2.4 m = 240 cm. 240 : 45 = 48 : 9 (chia 5) = 16 : 3 (chia 3).", "2.4 m = 240 cm. 240 : 45 = 48 : 9 (÷ 5) = 16 : 3 (÷ 3).",
          "Bài 12.1, ý 2: đổi về CÙNG đơn vị trước khi rút gọn; ý 3: chia cho ƯCLN (ở đây là 15) hoặc chia dần. Mark scheme: 1 điểm cho tỉ số rút gọn một phần (240 : 45, 80 : 15, 48 : 9, …) hoặc đổi đúng đơn vị như 2.4 : 0.45.",
          "Lesson 12.1, idea 2: change to the SAME unit before simplifying; idea 3: divide by the HCF (here 15) or step by step. Mark scheme: 1 mark for a partly simplified ratio (240 : 45, 80 : 15, 48 : 9, …) or both in the same unit such as 2.4 : 0.45.") },
    ] },
    { id: "Q13", topic: T("Góc phương vị giữa hai thị trấn", "Bearings between two towns"),
      stim: [SVG(Q13_BEAR, "Thị trấn A và B, có hướng Bắc (North) ở cả hai: tại A, góc từ hướng Bắc đến AB là 70°; tại B, góc từ hướng Bắc đến BA là 110° (không đúng tỉ lệ)",
        "Towns A and B with North lines at both: at A the angle from North to AB is 70°; at B the angle from North to BA is 110° (not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm góc phương vị của B từ A.", "Find the bearing of B from A."),
          think: [T("'Từ A' nghĩa là đứng ở A, nhìn về hướng Bắc rồi quay theo chiều kim đồng hồ tới B. Góc đó có sẵn trên hình chưa?", "'From A' means stand at A, face North and turn clockwise to B. Is that angle already on the diagram?"),
            T("Góc phương vị luôn viết bằng mấy chữ số?", "How many figures is a bearing always written with?")],
          links: [L(14, 1, 0), L(14, 1, 1)],
          fields: [txt(T("Góc phương vị", "Bearing"), "070", ["070°", "070 độ"])],
          answer: A("Từ hướng Bắc tại A quay theo chiều kim đồng hồ 70° là tới B, viết đủ ba chữ số: 070°.",
            "From North at A, turning clockwise 70° reaches B; written with three figures: 070°.",
            "Bài 14.1, ý 1: đo từ hướng Bắc theo chiều kim đồng hồ; ý 2: luôn viết ba chữ số (65° viết là 065°). Mark scheme KHÔNG chấp nhận '70°' – phải đủ ba chữ số.",
            "Lesson 14.1, idea 1: measure clockwise from North; idea 2: always use three figures (65° is written 065°). The mark scheme does NOT accept '70°' – it must have three figures.") },
        { id: "b", marks: 1, ask: T("Tìm góc phương vị của A từ B.", "Find the bearing of A from B."),
          think: [T("Bây giờ đứng ở B. Góc 110° trên hình đo từ hướng Bắc quay theo chiều nào tới BA: theo hay ngược chiều kim đồng hồ?", "Now stand at B. Does the 110° on the diagram turn from North to BA clockwise or anticlockwise?"),
            T("Một vòng đủ là 360°. Nếu quay ngược chiều 110° mới tới A, thì quay theo chiều kim đồng hồ phải bao nhiêu độ?", "A full turn is 360°. If you turn 110° anticlockwise to reach A, how far is it clockwise?"),
            T("Kiểm tra: góc phương vị 'đi' và 'về' giữa hai điểm luôn chênh nhau 180°.", "Check: the bearings 'there' and 'back' between two points always differ by 180°.")],
          links: [L(14, 1, 4), L(14, 1, 3)], fields: [num(T("Góc phương vị", "Bearing"), 250, 0, "°")],
          answer: A("Tại B, quay ngược chiều kim đồng hồ 110° là tới A, nên theo chiều kim đồng hồ: 360° − 110° = 250 °. Kiểm tra: 70° + 180° = 250 °.",
            "At B, A is 110° anticlockwise from North, so clockwise it is 360° − 110° = 250 °. Check: 70° + 180° = 250 °.",
            "Bài 14.1, ý 1: luôn quay theo chiều kim đồng hồ từ hướng Bắc; ý 5: hai đường Bắc song song nên góc phương vị ngược lại = góc phương vị đi ± 180°.",
            "Lesson 14.1, idea 1: always turn clockwise from North; idea 5: the two North lines are parallel, so the back bearing = the bearing ± 180°.") },
      ] },
    { id: "Q14", topic: T("Đường thẳng x = a, y = b và y = mx + c", "Lines x = a, y = b and y = mx + c"), items: [
      { id: "a", marks: 1, ask: T("Ba câu sau về đường thẳng x = 5: mỗi câu đúng hay sai?", "Three statements about the line x = 5: is each one true or false?"),
        stim: [TXT("(1) Đường x = 5 song song với trục x. (2) Đường x = 5 đi qua điểm (−2, 5). (3) Đường x = 5 vuông góc với đường y = −3.",
          "(1) The line x = 5 is parallel to the x-axis. (2) The line x = 5 passes through the point (−2, 5). (3) The line x = 5 is perpendicular to the line y = −3.")],
        think: [T("Mọi điểm trên đường x = 5 có chung điều gì? Vẽ vài điểm như (5, 0), (5, 2), (5, 4): đường nối chúng nằm ngang hay thẳng đứng?", "What do all points on x = 5 have in common? Plot (5, 0), (5, 2), (5, 4): is the line through them horizontal or vertical?"),
          T("Điểm (−2, 5) có hoành độ bằng bao nhiêu? Có bằng 5 không?", "What is the x-coordinate of (−2, 5)? Is it 5?"),
          T("Đường y = −3 nằm ngang hay thẳng đứng? Một đường ngang và một đường đứng gặp nhau tạo góc bao nhiêu?", "Is y = −3 horizontal or vertical? At what angle do a horizontal and a vertical line meet?")],
        links: [L(14, 4, 0), L(11, 2, 3)],
        fields: [mc(T("(1) song song với trục x", "(1) parallel to the x-axis"), TF, 1), mc(T("(2) đi qua (−2, 5)", "(2) passes through (−2, 5)"), TF, 1),
          mc(T("(3) vuông góc với y = −3", "(3) perpendicular to y = −3"), TF, 0)],
        answer: A("(1) Sai: x = 5 là đường thẳng đứng, song song với trục y. (2) Sai: (−2, 5) có x = −2, không phải 5. (3) Đúng: y = −3 nằm ngang, x = 5 thẳng đứng nên chúng vuông góc.",
          "(1) False: x = 5 is a vertical line, parallel to the y-axis. (2) False: (−2, 5) has x = −2, not 5. (3) True: y = −3 is horizontal and x = 5 is vertical, so they are perpendicular.",
          "Bài 14.4, ý 1: đường thẳng đứng có phương trình x = số, đường nằm ngang có phương trình y = số. Bài 11.2, ý 4: một điểm nằm trên đường khi tọa độ của nó thỏa phương trình. Mark scheme: cần đúng cả ba.",
          "Lesson 14.4, idea 1: a vertical line has equation x = number, a horizontal line y = number. Lesson 11.2, idea 4: a point is on a line when its coordinates fit the equation. Mark scheme: all three needed.") },
      { id: "b", marks: 1, ask: T("Viết phương trình của HAI đường thẳng KHÁC NHAU cùng song song với đường y = 4.", "Write down the equations of TWO DIFFERENT lines that are parallel to the line y = 4."),
        think: [T("Đường y = 4 nằm ngang hay thẳng đứng? Các đường song song với nó cũng phải như vậy.", "Is y = 4 horizontal or vertical? Lines parallel to it must be the same."),
          T("Một đường nằm ngang có phương trình dạng nào? Chọn hai số khác nhau, và khác 4.", "What form does the equation of a horizontal line have? Choose two different numbers, neither of them 4.")],
        links: [L(14, 4, 0), L(11, 3, 3), L(11, 3, 1)],
        scheme: [P("Hai đường dạng y = k và y = c với k ≠ c và cả hai khác 4 (ví dụ y = 1 và y = 7)", "Two lines of the form y = k and y = c, with k ≠ c and neither equal to 4 (e.g. y = 1 and y = 7)",
          ["y =", "y=", "horizontal", "nằm ngang", "ngang"])],
        answer: A("Ví dụ y = 1 và y = 7 (hai đường nằm ngang, khác y = 4 và khác nhau).", "For example y = 1 and y = 7 (two horizontal lines, different from y = 4 and from each other).",
          "Bài 14.4, ý 1: đường nằm ngang có phương trình y = số. Bài 11.3, ý 4: các đường có cùng hệ số góc thì song song – mọi đường y = số có hệ số góc 0. Mark scheme: y = k và y = c với k ≠ c ≠ 4.",
          "Lesson 14.4, idea 1: a horizontal line has equation y = number. Lesson 11.3, idea 4: lines with the same gradient are parallel – every line y = number has gradient 0. Mark scheme: y = k and y = c with k ≠ c ≠ 4.") },
      { id: "c", marks: 1, ask: T("Với đường thẳng y = 5 − 3x, viết hệ số góc (gradient) và tung độ gốc (y-intercept).", "For the line y = 5 − 3x, write down the gradient and the y-intercept."),
        think: [T("So với dạng y = mx + c: viết lại vế phải sao cho số hạng có x đứng trước.", "Compare with y = mx + c: rewrite the right-hand side with the x term first."),
          T("Dấu đứng trước 3x là gì? Dấu đó thuộc về hệ số góc.", "What sign is in front of 3x? That sign belongs to the gradient."),
          T("Tung độ gốc là giá trị của y khi x = 0.", "The y-intercept is the value of y when x = 0.")],
        links: [L(11, 3, 0), L(11, 3, 1), L(11, 3, 2)],
        fields: [txt(T("hệ số góc", "gradient"), "-3", ["−3"]), txt(T("tung độ gốc", "y-intercept"), "5", ["(0,5)", "(0, 5)"])],
        answer: A("y = 5 − 3x = −3x + 5, nên hệ số góc = −3 và tung độ gốc = 5 (đường cắt trục y tại (0, 5)).",
          "−3 and 5: y = 5 − 3x = −3x + 5, so the gradient = −3 and the y-intercept = 5 (the line crosses the y-axis at (0, 5)).",
          "Bài 11.3, ý 1–3: y = mx + c có m là hệ số góc, c là tung độ gốc; thứ tự viết không quan trọng, dấu đi theo số hạng. Mark scheme chấp nhận (0, 5) cho tung độ gốc; cần đúng cả hai.",
          "Lesson 11.3, ideas 1–3: in y = mx + c, m is the gradient and c the y-intercept; the order of terms does not matter, the sign stays with its term. The mark scheme accepts (0, 5); both are needed.") },
    ] },
    { id: "Q15", topic: T("Chia phân số, số nghịch đảo và hỗn số", "Dividing fractions, reciprocals and mixed numbers"), items: [
      { id: "a", marks: 2, ask: T("Phép tính nào TƯƠNG ĐƯƠNG với 9/16 ÷ 3/4 (cho cùng kết quả)? Trả lời Có/Không cho từng phép tính.", "Which calculations are equivalent to 9/16 ÷ 3/4 (give the same result)? Answer Yes/No for each one."),
        stim: [TXT("Sáu phép tính: (1) 16/9 × 3/4 ; (2) 9/16 × 4/3 ; (3) 9/4 × 1/3 ; (4) 16/9 × 4/3 ; (5) 3/4 × 1/1 ; (6) 3/8 × 2/1",
          "Six calculations: (1) 16/9 × 3/4 ; (2) 9/16 × 4/3 ; (3) 9/4 × 1/3 ; (4) 16/9 × 4/3 ; (5) 3/4 × 1/1 ; (6) 3/8 × 2/1")],
        think: [T("Chia cho một phân số giống nhân với số nghịch đảo của nó. Số nghịch đảo của 3/4 là gì? Phân số đầu có bị đảo không?", "Dividing by a fraction is the same as multiplying by its reciprocal. What is the reciprocal of 3/4? Is the first fraction turned over too?"),
          T("Tính giá trị của 9/16 ÷ 3/4 ở dạng tối giản, rồi tính từng phép nhân (rút gọn trước khi nhân cho nhanh).", "Work out 9/16 ÷ 3/4 in simplest form, then work out each product (cancel before multiplying to save time)."),
          T("Phép tính nào cho cùng giá trị thì tương đương – kể cả khi trông khác hẳn.", "Any calculation with the same value is equivalent – even if it looks quite different.")],
        links: [L(7, 5, 1), L(7, 5, 2), X(7, 6), X(7, 2)],
        fields: [mc("(1) 16/9 × 3/4", YN, 1), mc("(2) 9/16 × 4/3", YN, 0), mc("(3) 9/4 × 1/3", YN, 0),
          mc("(4) 16/9 × 4/3", YN, 1), mc("(5) 3/4 × 1/1", YN, 0), mc("(6) 3/8 × 2/1", YN, 0)],
        answer: A("9/16 ÷ 3/4 = 9/16 × 4/3 = 36/48 = 3/4. (2) = 3/4 ✓ ; (3) = 9/12 = 3/4 ✓ ; (5) = 3/4 ✓ ; (6) = 6/8 = 3/4 ✓. (1) = 48/36 = 4/3 và (4) = 64/27 đều sai (đảo nhầm phân số đầu).",
          "9/16 ÷ 3/4 = 9/16 × 4/3 = 36/48 = 3/4. (2) = 3/4 ✓ ; (3) = 9/12 = 3/4 ✓ ; (5) = 3/4 ✓ ; (6) = 6/8 = 3/4 ✓. (1) = 48/36 = 4/3 and (4) = 64/27 are wrong (the first fraction was turned over).",
          "Bài 7.5, ý 2–3: số nghịch đảo của 3/4 là 4/3; chia cho phân số = nhân với số nghịch đảo. Mở rộng 7.6: nhân hai phân số (tử × tử, mẫu × mẫu), có thể rút gọn chéo trước. Mở rộng 7.2: phân số tương đương – rút gọn về tối giản rồi so sánh. Mark scheme: 2 điểm khi khoanh đúng cả 4, không sai; 1 điểm khi đúng ≥ 2 và không sai, hoặc đúng 3 và sai 1.",
          "Lesson 7.5, ideas 2–3: the reciprocal of 3/4 is 4/3; dividing by a fraction = multiplying by its reciprocal. Going further 7.6: multiply two fractions (top × top, bottom × bottom), cancelling across first. Going further 7.2: equivalent fractions – simplify and compare. Mark scheme: 2 marks for all 4 and none wrong; 1 mark for ≥ 2 right and none wrong, or 3 right and 1 wrong.") },
      { id: "b", marks: 2, ask: T("Tính 3 × 1 5/6. Viết kết quả dưới dạng hỗn số tối giản.", "Work out 3 × 1 5/6. Give your answer as a mixed number in its simplest form."),
        think: [T("Tách hỗn số: 3 × 1 và 3 × 5/6, rồi cộng lại. (Hoặc đổi 1 5/6 ra phân số trước.)", "Split the mixed number: 3 × 1 and 3 × 5/6, then add. (Or change 1 5/6 into a fraction first.)"),
          T("3 × 5/6: chia 6 cho 3 trước có dễ hơn không? Kết quả lớn hơn 1 thì đổi ra hỗn số.", "3 × 5/6: is it easier to simplify with the 3 and the 6 first? If the result is more than 1, change it to a mixed number."),
          T("Phần phân số cuối cùng đã tối giản chưa?", "Is the final fraction part in simplest form?")],
        links: [L(7, 4, 0), L(7, 4, 3), L(7, 4, 2)],
        fields: [txt(T("Hỗn số (gõ như 2 3/4)", "Mixed number (type like 2 3/4)"), "5 1/2", ["5½"])],
        answer: A("3 × 1 5/6 = 3 × 1 + 3 × 5/6 = 3 + 15/6 = 3 + 2 3/6 = 5 1/2 . (Hoặc 3 × 11/6 = 33/6 = 11/2 = 5 1/2 .)",
          "3 × 1 5/6 = 3 × 1 + 3 × 5/6 = 3 + 15/6 = 3 + 2 3/6 = 5 1/2 . (Or 3 × 11/6 = 33/6 = 11/2 = 5 1/2 .)",
          "Bài 7.4, ý 1: tách hỗn số, nhân từng phần với số nguyên; ý 4: hoặc đổi ra phân số rồi nhân. Mark scheme: 2 điểm CHỈ cho 5 1/2; 33/6, 11/2, 5 3/6 hay 5.5 chỉ được 1 điểm.",
          "Lesson 7.4, idea 1: split the mixed number and multiply each part by the integer; idea 4: or change it to a fraction first. Mark scheme: 2 marks ONLY for 5 1/2; 33/6, 11/2, 5 3/6 or 5.5 get 1 mark.") },
    ] },
    { id: "Q16", topic: T("Số bàn thắng của hai đội bóng", "Goals scored by two football teams"),
      stim: [TXT("Yuri ghi số bàn thắng trong một mùa giải của từng cầu thủ ở hai đội bóng. Đội A (11 cầu thủ): 24, 17, 42, 31, 45, 28, 36, 10, 23, 17, 19",
        "Yuri records the goals each player scored in one season, for two football teams. Team A (11 players): 24, 17, 42, 31, 45, 28, 36, 10, 23, 17, 19")],
      items: [
        { id: "a", marks: 3, ask: T("Vẽ biểu đồ thân–lá cho số liệu của đội A, có khóa (key).", "Draw a stem-and-leaf diagram for Team A's results, with a key."),
          stim: [{ type: "table", caption: T("Khung biểu đồ trong đề (thân 1 đến 4)", "The frame printed on the paper (stems 1 to 4)"),
            head: [T("Thân", "Stem"), T("Lá", "Leaves")], rows: [["1", ""], ["2", ""], ["3", ""], ["4", ""], [T("Khóa", "Key"), "…"]] }],
          think: [T("Chữ số hàng chục là thân, chữ số hàng đơn vị là lá. Ví dụ 31 → thân 3, lá 1.", "The tens digit is the stem and the units digit is the leaf. For example 31 → stem 3, leaf 1."),
            T("Đi lần lượt qua 11 số, ghi lá vào đúng hàng; rồi sắp xếp lá mỗi hàng tăng dần. Đếm lại: có đủ 11 lá không?", "Go through the 11 numbers, write each leaf in its row; then put the leaves in each row in order. Count again: are there 11 leaves?"),
            T("Khóa cho người đọc biết một ô nghĩa là gì, kèm ngữ cảnh (bàn thắng).", "The key tells the reader what one entry means, with the context (goals).")],
          links: [L(16, 3, 0), L(16, 3, 1)],
          scheme: [P("Đủ 11 lá, mỗi lá đúng thân: 1 | 0 7 7 9 ; 2 | 3 4 8 ; 3 | 1 6 ; 4 | 2 5", "All 11 leaves on the right stems: 1 | 0 7 7 9 ; 2 | 3 4 8 ; 3 | 1 6 ; 4 | 2 5",
            ["0 7 7 9", "3 4 8", "1 6", "2 5"]),
            P("Lá mỗi hàng xếp tăng dần (không thiếu, không thừa số nào)", "The leaves in every row are in order (none missing, none extra)",
              ["order", "thứ tự", "tăng dần", "sắp xếp", "sorted"]),
            P("Có khóa đúng, ví dụ 1 | 0 nghĩa là 10 bàn thắng", "A correct key, e.g. 1 | 0 means 10 goals",
              ["key", "khóa", "nghĩa là", "means", "represents", "goals", "bàn"])],
          answer: A("1 | 0 7 7 9 ; 2 | 3 4 8 ; 3 | 1 6 ; 4 | 2 5 . Khóa: 1 | 0 nghĩa là 10 bàn thắng.",
            "1 | 0 7 7 9 ; 2 | 3 4 8 ; 3 | 1 6 ; 4 | 2 5 . Key: 1 | 0 means 10 goals scored.",
            "Bài 16.3, ý 1: thân là hàng chục, lá là hàng đơn vị, luôn có khóa; ý 2: lá xếp tăng dần. Mark scheme: 3 điểm khi đủ 11 số, đúng thứ tự và có khóa; 1 điểm nếu lá đúng nhưng chưa xếp (hoặc sai/thiếu 1 số) + 1 điểm cho khóa (khóa dùng số nào cũng được, ví dụ 4 | 8 = 48).",
            "Lesson 16.3, idea 1: the stem is the tens digit, the leaf the units digit, always with a key; idea 2: leaves in order. Mark scheme: 3 marks for all 11 values in order with a key; 1 mark if the leaves are right but not ordered (or one error/omission) + 1 mark for the key (any numbers may be used, e.g. 4 | 8 = 48).") },
        { id: "b", marks: 2, ask: T("Bảng tóm tắt kết quả: hoàn thành cột của đội A (trung vị và khoảng biến thiên).", "The summary table: complete the column for Team A (median and range)."),
          stim: [{ type: "table", caption: T("Số bàn thắng", "Goals scored"), head: ["", T("Đội A", "Team A"), T("Đội B", "Team B")],
            rows: [[T("Trung vị", "Median"), "…", "32"], [T("Khoảng biến thiên", "Range"), "…", "42"]], rowHead: true }],
          think: [T("Dùng biểu đồ thân–lá đã sắp xếp ở câu (a): 11 giá trị thì giá trị ở giữa là giá trị thứ mấy?", "Use the ordered stem-and-leaf diagram from part (a): with 11 values, which position is the middle one?"),
            T("Khoảng biến thiên = lớn nhất − nhỏ nhất. Tìm hai số này ở đầu và cuối biểu đồ.", "Range = largest − smallest. Find these at the start and end of the diagram.")],
          links: [L(16, 3, 3), L(16, 6, 0)],
          fields: [num(T("Trung vị đội A", "Team A median"), 24), num(T("Khoảng biến thiên đội A", "Team A range"), 35)],
          answer: A("Thứ tự: 10, 17, 17, 19, 23, 24, 28, 31, 36, 42, 45. Trung vị = giá trị thứ 6 = 24 . Khoảng biến thiên = 45 − 10 = 35 .",
            "In order: 10, 17, 17, 19, 23, 24, 28, 31, 36, 42, 45. Median = the 6th value = 24 . Range = 45 − 10 = 35 .",
            "Bài 16.3, ý 4: trung vị là giá trị ở giữa – với 11 số là số thứ (11 + 1) ÷ 2 = 6. Bài 16.6, ý 1: khoảng biến thiên = lớn nhất − nhỏ nhất. Mark scheme: 1 điểm cho mỗi số đúng, đúng ô.",
            "Lesson 16.3, idea 4: the median is the middle value – with 11 values it is number (11 + 1) ÷ 2 = 6. Lesson 16.6, idea 1: range = largest − smallest. Mark scheme: 1 mark for each value in the right place.") },
        { id: "c", marks: 2, ask: T("Viết HAI so sánh giữa đội A và đội B, nói rõ trong ngữ cảnh (bàn thắng của cầu thủ).", "Write down TWO comparisons between Team A and Team B, in context (players' goals)."),
          think: [T("So sánh thứ nhất dùng trung vị: đội nào có trung vị lớn hơn, và điều đó nói gì về số bàn 'thường' ghi được của cầu thủ?", "First comparison with the medians: which team has the bigger median, and what does that say about how many goals a player 'usually' scores?"),
            T("So sánh thứ hai dùng khoảng biến thiên: khoảng nhỏ hơn nghĩa là số bàn của các cầu thủ đồng đều hơn hay chênh lệch hơn?", "Second comparison with the ranges: does a smaller range mean the players' goals are more consistent or more spread out?"),
            T("Đừng chỉ viết 'đội A có trung vị nhỏ hơn': phải nói bằng lời về bàn thắng của cầu thủ.", "Do not just write 'Team A has a lower median': say it in words about the players' goals.")],
          links: [L(16, 6, 2), L(16, 6, 0)],
          scheme: [P("So sánh trung vị trong ngữ cảnh: trung bình (trung vị) cầu thủ đội A ghi ÍT bàn hơn đội B", "Medians compared in context: on average players in Team A scored FEWER goals than Team B",
            ["fewer", "less", "ít hơn", "nhiều hơn", "more goals", "on average", "trung bình", "median", "trung vị"]),
            P("So sánh khoảng biến thiên trong ngữ cảnh: số bàn của cầu thủ đội A ĐỒNG ĐỀU hơn (ít chênh lệch hơn) đội B", "Ranges compared in context: Team A's players were MORE CONSISTENT (less spread out) in goals scored than Team B",
              ["consistent", "đồng đều", "đều hơn", "spread", "chênh lệch", "range", "khoảng biến thiên", "varied"])],
          answer: A("1) Trung vị đội A (24) nhỏ hơn đội B (32): trung bình cầu thủ đội A ghi ít bàn hơn. 2) Khoảng biến thiên đội A (35) nhỏ hơn đội B (42): số bàn của các cầu thủ đội A đồng đều hơn.",
            "1) Team A's median (24) is lower than Team B's (32): on average Team A's players scored fewer goals. 2) Team A's range (35) is smaller than Team B's (42): Team A's players were more consistent in the number of goals they scored.",
            "Bài 16.6, ý 3: so sánh hai tập dữ liệu bằng một số trung bình ('bên nào cao hơn') và khoảng biến thiên ('bên nào đều hơn'). Mark scheme: mỗi so sánh 1 điểm, phải có ngữ cảnh – chỉ viết 'đội A có trung vị/khoảng biến thiên nhỏ hơn' thì không được điểm.",
            "Lesson 16.6, idea 3: compare two data sets with an average ('which is higher') and the range ('which is more consistent'). Mark scheme: 1 mark per comparison, in context – just 'Team A has a lower median/range' scores nothing.") },
      ] },
    { id: "Q17", topic: T("Bước đầu giải phương trình 50 − 2x = 28", "First steps in solving 50 − 2x = 28"),
      stim: [{ type: "table", caption: T("Sáu bạn bắt đầu giải theo sáu cách khác nhau", "Six students start in six different ways"),
        head: [T("Bạn", "Student"), T("Bước viết ra", "What they wrote")],
        rows: [["1", "50 − 2x = 28 → 2x = 28 − 50"], ["2", "50 − 2x = 28 → 50 = 28 + 2x"], ["3", "50 − 2x = 28 → 2x = 28 + 50"],
          ["4", "50 − 2x = 28 → 25 − x = 14"], ["5", "50 − 2x = 28 → 50 − 28 = 2x"], ["6", "50 − 2x = 28 → −2x = 28 − 50"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi bạn đã làm một phép tính ngược ở bước đầu. Với mỗi bạn, bước viết ra đúng hay sai?", "Each student used an inverse operation for the first step. For each student, is the step they wrote true or false?"),
          think: [T("Một bước đúng khi em làm CÙNG một phép tính ở cả hai vế. Bạn đó đã cộng, trừ hay chia gì ở mỗi vế?", "A step is right when the SAME operation is done to both sides. What did the student add, subtract or divide on each side?"),
            T("Thử từ 50 − 2x = 28: cộng 2x vào hai vế được gì? Trừ 50 ở hai vế được gì? Chia hai vế cho 2 được gì?", "Try from 50 − 2x = 28: adding 2x to both sides gives what? Subtracting 50 from both sides? Dividing both sides by 2?"),
            T("Cách kiểm tra khác: giải ra x đúng, rồi thay vào dòng của bạn đó – hai vế có bằng nhau không?", "Another check: find the true x, then put it into the student's line – are both sides equal?")],
          links: [L(2, 5, 1), L(1, 2, 3)],
          fields: [mc(T("Bạn 1", "Student 1"), TF, 1), mc(T("Bạn 2", "Student 2"), TF, 0), mc(T("Bạn 3", "Student 3"), TF, 1),
            mc(T("Bạn 4", "Student 4"), TF, 0), mc(T("Bạn 5", "Student 5"), TF, 0), mc(T("Bạn 6", "Student 6"), TF, 0)],
          answer: A("Nghiệm đúng là x = 11. Bạn 1: sai (phải là 2x = 50 − 28). Bạn 2: đúng (cộng 2x hai vế). Bạn 3: sai. Bạn 4: đúng (chia hai vế cho 2). Bạn 5: đúng (cộng 2x rồi trừ 28). Bạn 6: đúng (trừ 50 hai vế).",
            "The true solution is x = 11. Student 1: false (it should be 2x = 50 − 28). Student 2: true (add 2x to both sides). Student 3: false. Student 4: true (divide both sides by 2). Student 5: true (add 2x, then subtract 28). Student 6: true (subtract 50 from both sides).",
            "Bài 2.5, ý 2: giải phương trình bằng phép toán ngược, làm cùng một việc ở cả hai vế. Thay x = 11 vào dòng 1: 22 ≠ −22, nên sai. Mark scheme: 2 điểm cả sáu đúng, 1 điểm khi đúng 4 hoặc 5.",
            "Lesson 2.5, idea 2: solve with inverse operations, doing the same to both sides. Put x = 11 into line 1: 22 ≠ −22, so it is false. Mark scheme: 2 marks for all six, 1 mark for four or five correct.") },
      ] },
    { id: "Q18", topic: T("Góc trong tam giác cân", "Angles in an isosceles triangle"),
      stim: [SVG(Q18_TRI, "Tam giác cân: hai cạnh bên có vạch bằng nhau; hai góc ở đáy là (6x − 15)° và (2x + 29)° (không đúng tỉ lệ)",
        "An isosceles triangle: the two sloping sides are marked equal; the base angles are (6x − 15)° and (2x + 29)° (not to scale)")],
      items: [
        { id: "a", marks: 3, ask: T("Tìm giá trị của x.", "Work out the value of x."),
          think: [T("Hai cạnh có vạch bằng nhau. Trong tam giác cân, hai góc nào bằng nhau?", "The two marked sides are equal. In an isosceles triangle, which two angles are equal?"),
            T("Cho hai biểu thức góc bằng nhau để được một phương trình có x ở hai vế.", "Set the two angle expressions equal to get an equation with x on both sides."),
            T("Chuyển các số hạng có x về một vế, các số về vế kia. Thử lại: hai góc có bằng nhau không?", "Move the x terms to one side and the numbers to the other. Check: are the two angles equal?")],
          links: [X(5, 2), L(2, 5, 3), L(2, 5, 4)], fields: [num("x =", 11)],
          answer: A("6x − 15 = 2x + 29 → 6x − 2x = 29 + 15 → 4x = 44 → x = 11 . Thử lại: 6 × 11 − 15 = 51° và 2 × 11 + 29 = 51°.",
            "6x − 15 = 2x + 29 → 6x − 2x = 29 + 15 → 4x = 44 → x = 11 . Check: 6 × 11 − 15 = 51° and 2 × 11 + 29 = 51°.",
            "Mở rộng 5.2: tam giác cân có hai góc ở đáy bằng nhau. Bài 2.5, ý 4: ẩn ở hai vế thì chuyển về một vế; ý 5: lập phương trình từ hình rồi thử lại. Mark scheme: 1 điểm cho 6x − 15 = 2x + 29, 1 điểm cho 4x = 44 (hoặc 6x − 2x = 15 + 29), 1 điểm cho x = 11.",
            "Going further 5.2: an isosceles triangle has two equal base angles. Lesson 2.5, idea 4: with x on both sides, collect it on one side; idea 5: build the equation from the figure and check. Mark scheme: 1 mark for 6x − 15 = 2x + 29, 1 for 4x = 44 (or 6x − 2x = 15 + 29), 1 for x = 11.") },
      ] },
    { id: "Q19", topic: T("Lũy thừa và thừa số nguyên tố", "Powers and prime factors"),
      stim: [TXT("Ba đẳng thức: 80 = 2ᵐ × 5 ; 72 = 2ⁿ × 3² ; 80 × 72 = 2ᵖ × 3² × 5", "Three equations: 80 = 2ᵐ × 5 ; 72 = 2ⁿ × 3² ; 80 × 72 = 2ᵖ × 3² × 5")],
      items: [
        { id: "a", marks: 3, ask: T("Tìm giá trị của m, n và p.", "Work out the values of m, n and p."),
          think: [T("80 ÷ 5 bằng bao nhiêu? Số đó là tích của bao nhiêu thừa số 2?", "What is 80 ÷ 5? How many 2s multiply to make it?"),
            T("Làm tương tự: 72 ÷ 9 bằng bao nhiêu, là 2 mũ mấy?", "Do the same: what is 72 ÷ 9, and which power of 2 is it?"),
            T("Không cần tính 80 × 72: nhân hai lũy thừa cùng cơ số 2 thì làm gì với số mũ?", "No need to work out 80 × 72: when you multiply two powers of 2, what happens to the indices?")],
          links: [L(1, 1, 2), L(1, 4, 2), L(1, 4, 0)],
          fields: [num("m =", 4), num("n =", 3), num("p =", 7)],
          answer: A("80 = 16 × 5 = 2⁴ × 5 → m = 4 . 72 = 8 × 9 = 2³ × 3² → n = 3 . 80 × 72 = 2⁴ × 5 × 2³ × 3² = 2⁷ × 3² × 5 → p = 4 + 3 = 7",
            "80 = 16 × 5 = 2⁴ × 5 → m = 4 . 72 = 8 × 9 = 2³ × 3² → n = 3 . 80 × 72 = 2⁴ × 5 × 2³ × 3² = 2⁷ × 3² × 5 → p = 4 + 3 = 7",
            "Bài 1.1, ý 3: viết tích thừa số nguyên tố gọn bằng số mũ. Bài 1.4, ý 3: nhân cùng cơ số thì cộng số mũ (2⁴ × 2³ = 2⁷). Mark scheme: 1 điểm mỗi giá trị; p được điểm nếu p = m + n của em.",
            "Lesson 1.1, idea 3: write a product of primes with indices. Lesson 1.4, idea 3: multiplying with the same base adds the indices (2⁴ × 2³ = 2⁷). Mark scheme: 1 mark each; p scores if p = your m + your n.") },
      ] },
    { id: "Q20", topic: T("Tìm số chưa biết bằng phép tính ngược", "Finding a missing number with an inverse operation"),
      stim: [TXT("▲ ÷ 2.7 = 0.43 (trong đề viết dạng phân số: ▲ trên 2.7 bằng 0.43)", "▲ ÷ 2.7 = 0.43 (the paper writes it as a fraction: ▲ over 2.7 equals 0.43)")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm giá trị của ▲ (không dùng máy tính).", "Find the value of ▲ (no calculator)."),
          think: [T("Phép ngược của 'chia cho 2.7' là gì? Viết ▲ = … × …", "What is the inverse of 'divide by 2.7'? Write ▲ = … × …"),
            T("Bỏ dấu phẩy, nhân hai số nguyên 43 × 27 theo cột.", "Ignore the decimal points and multiply the whole numbers 43 × 27 in columns."),
            T("Hai thừa số có tất cả bao nhiêu chữ số thập phân? Đặt dấu phẩy lại, rồi ước lượng (0.4 × 3) để kiểm tra.", "How many decimal places do the two numbers have altogether? Put the point back, then estimate (0.4 × 3) to check.")],
          links: [L(1, 2, 3), L(4, 2, 0), L(4, 2, 4)], fields: [num("▲ =", 1.161)],
          answer: A("▲ = 0.43 × 2.7 . 43 × 27 = 860 + 301 = 1161 ; có 2 + 1 = 3 chữ số thập phân → ▲ = 1.161 (ước lượng 0.4 × 3 = 1.2 ✓).",
            "▲ = 0.43 × 2.7 . 43 × 27 = 860 + 301 = 1161 ; 2 + 1 = 3 decimal places → ▲ = 1.161 (estimate 0.4 × 3 = 1.2 ✓).",
            "Bài 1.2, ý 4: phép chia là phép ngược của phép nhân (x ÷ −4 = 8 thì x = 8 × (−4)). Bài 4.2, ý 1: nhân như số nguyên rồi đặt dấu phẩy theo tổng số chữ số thập phân; ý 5: ước lượng để kiểm tra. Mark scheme: 1 điểm cho cách tính 43 × 27 đúng (tối đa một lỗi tính).",
            "Lesson 1.2, idea 4: division is the inverse of multiplication (x ÷ −4 = 8 gives x = 8 × (−4)). Lesson 4.2, idea 1: multiply as whole numbers, then place the point using the total decimal places; idea 5: estimate to check. Mark scheme: 1 mark for a correct method for 43 × 27 (at most one slip).") },
      ] },
  ] });
})();

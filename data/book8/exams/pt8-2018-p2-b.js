// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2018, 45 marks, 55 min,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2018_p2_qp.pdf (+ stage8_2018_ms.pdf, Paper 2 part).
// Format: EXAM_GUIDE.md. This file: questions 12–21 (part "b"). Questions 1–11 live in pt8-2018-p2-a.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2018-p2"; });
  if (!ex) { ex = { id: "pt8-2018-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2018)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2018)");
  ex.note = T("Đề thật của Cambridge: 21 câu, 45 điểm, 55 phút, ĐƯỢC dùng máy tính. Cần thước kẻ, compa (bộ dụng cụ hình học); giấy can tùy chọn.",
    "A real Cambridge paper: 21 questions, 45 marks, 55 minutes, calculator ALLOWED. You need a ruler and compasses (geometrical instruments); tracing paper is optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const arrow = function (x1, x2, y) {
    return "<line x1='" + x1 + "' y1='" + y + "' x2='" + (x2 - 8) + "' y2='" + y + "'/><polygon points='" + (x2 - 9) + "," + (y - 4) + " " + x2 + "," + y + " " + (x2 - 9) + "," + (y + 4) + "' fill='currentColor'/>";
  };

  // Q12: rows 1→3, 2→5, 3→7, ……→17, 10→……, 100→201
  const Q12_MAP = (function () {
    const left = ["1", "2", "3", "……", "10", "100"];
    const right = ["3", "5", "7", "17", "……", "201"];
    let s = SVG0(380, 240) + "<ellipse cx='90' cy='118' rx='55' ry='108'/><ellipse cx='290' cy='118' rx='55' ry='108'/>";
    left.forEach(function (v, i) { const y = 45 + 30 * i; s += tx(90, y + 5, v, "middle") + tx(290, y + 5, right[i], "middle") + arrow(160, 225, y); });
    return s + "</svg>";
  })();

  const Q13_AB = SVG0(260, 260) + "<line x1='95' y1='225' x2='175' y2='35'/>" + tx(88, 245, "A", "middle", 15) + tx(182, 28, "B", "middle", 15) + "</svg>";

  const Q16_COIN = SVG0(200, 150) + "<circle cx='100' cy='70' r='55'/><circle cx='100' cy='70' r='45' stroke-opacity='0.4'/>" +
    "<line x1='45' y1='70' x2='155' y2='70' stroke-dasharray='4 3'/>" + tx(100, 64, "24 mm", "middle", 12) + tx(100, 142, "diameter", "middle", 11) + "</svg>";

  const Q18_CUBOID = SVG0(320, 170) +
    "<rect x='40' y='60' width='180' height='80'/><path d='M40 60 L80 25 H260 L220 60 M260 25 V105 L220 140'/>" +
    tx(130, 160, "6 cm", "middle") + tx(266, 70, "4 cm", "start") + tx(246, 136, "4 cm", "start") + tx(312, 16, "NOT TO SCALE", "end", 10) + "</svg>";

  const Q19_BASE = SVG0(300, 90) + "<line x1='60' y1='60' x2='240' y2='60'/>" + tx(150, 80, "6 cm", "middle", 12) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 12–21", "Questions 12–21"), questions: [
    { id: "Q12", topic: T("Sơ đồ ánh xạ (mapping)", "A mapping diagram"),
      stim: [SVG(Q12_MAP, "Sơ đồ ánh xạ: mỗi số bên trái có mũi tên tới một số bên phải; …… là ô trống", "Mapping diagram: each number on the left has an arrow to a number on the right; …… is a gap")],
      items: [
        { id: "a", marks: 2, ask: T("Điền hai số còn thiếu trong sơ đồ (ô trống bên trái và ô trống bên phải).", "Fill in the two missing numbers (the gap on the left and the gap on the right)."),
          think: [T("Nhìn ba cặp đầu: đầu vào tăng 1 thì đầu ra tăng mấy? Quy tắc có thể có hai bước: nhân rồi cộng.", "Look at the first three pairs: when the input goes up by 1, how much does the output go up? The rule may have two steps: multiply, then add."),
            T("Kiểm tra quy tắc với cặp 100 → 201 trước khi dùng.", "Check your rule with the pair 100 → 201 before using it."),
            T("Ô bên trái: em biết đầu ra, cần đầu vào – làm phép tính ngược theo thứ tự ngược lại.", "Left gap: you know the output and need the input – undo the steps in reverse order.")],
          links: [L(9, 4, 1), L(9, 4, 3)], fields: [num("Ô trái / Left gap", 8), num("Ô phải / Right gap", 21)],
          answer: A("Quy tắc: nhân 2 rồi cộng 1. Ô phải: 10 × 2 + 1 = 21 . Ô trái: (17 − 1) ÷ 2 = 8 .", "Rule: multiply by 2, then add 1. Right gap: 10 × 2 + 1 = 21 . Left gap: (17 − 1) ÷ 2 = 8 .",
            "Bài 9.4, ý 2: sơ đồ ánh xạ là một cách biểu diễn hàm. Ý 4: đi ngược từ đầu ra về đầu vào thì đảo từng phép tính theo thứ tự ngược lại. Mark scheme: 1 điểm cho mỗi số đúng.",
            "Lesson 9.4, idea 2: a mapping diagram is one way to show a function. Idea 4: to go back from output to input, undo each step in reverse order. Mark scheme: 1 mark for each correct number.") },
        { id: "b", marks: 1, ask: T("Viết quy tắc của sơ đồ bằng đại số: x → ……", "Write the rule of the mapping using algebra: x → ……"),
          think: [T("Đầu vào là x. Viết từng bước của quy tắc em tìm ở câu (a) lên x.", "The input is x. Apply each step of your rule from (a) to x."),
            T("Thử lại với x = 100: biểu thức có cho đúng số bên phải không?", "Test it with x = 100: does your expression give the right-hand number?")],
          links: [L(9, 4, 2), L(9, 4, 4)], fields: [txt("x →", "2x+1", ["2x + 1", "x→2x+1", "x → 2x + 1", "x->2x+1", "y=2x+1", "1+2x", "2×x+1", "2*x+1", "x×2+1"])],
          answer: A("x → 2x + 1", "x → 2x + 1",
            "Bài 9.4, ý 3: 'nhân 2 rồi cộng 1' viết thành 2x + 1; ý 5: xem đầu ra thay đổi bao nhiêu khi đầu vào tăng 1 (ở đây tăng 2).",
            "Lesson 9.4, idea 3: 'multiply by 2 then add 1' is written 2x + 1; idea 5: see how much the output changes when the input goes up by 1 (here by 2).") },
      ] },
    { id: "Q13", topic: T("Dựng đường trung trực của đoạn thẳng", "Constructing a perpendicular bisector"),
      stim: [SVG(Q13_AB, "Đoạn thẳng AB nằm nghiêng", "A sloping line segment AB"),
        TXT("Đề yêu cầu dùng thước thẳng và compa để dựng đường trung trực của AB, giữ lại mọi nét dựng. Hãy vẽ một đoạn thẳng nghiêng dài khoảng 8 cm lên giấy rồi làm.",
          "Use a straight edge and compasses to construct the perpendicular bisector of AB, leaving all construction lines. Draw a sloping segment about 8 cm long on paper and do it.")],
      items: [
        { id: "a", marks: 2, ask: T("Dựng đường trung trực của AB (giữ lại các cung).", "Construct the perpendicular bisector of AB (keep your arcs)."),
          think: [T("Mở compa rộng HƠN nửa đoạn AB. Vì sao không được nhỏ hơn?", "Open the compasses to MORE than half of AB. Why can it not be less?"),
            T("Với cùng độ mở, vẽ cung từ A và từ B, ở cả hai phía của đoạn thẳng.", "With the same opening, draw arcs from A and from B on both sides of the segment."),
            T("Nối hai giao điểm của các cung. Kiểm tra: đường đó có đi qua trung điểm và tạo góc vuông với AB không?", "Join the two points where the arcs cross. Check: does the line pass through the midpoint at a right angle to AB?")],
          links: [L(5, 3, 4)],
          scheme: [P("Hai cặp cung cùng bán kính (lớn hơn nửa AB) từ A và B, cắt nhau ở hai phía, còn để lại trên hình", "Two pairs of equal arcs (radius more than half of AB) from A and B, crossing on both sides, left showing", ["cung", "arc", "compa", "compass", "giao", "cross", "bán kính", "radius"]),
            P("Đường thẳng nối hai giao điểm, đi qua trung điểm AB (sai lệch ±2 mm) và vuông góc với AB (±2°)", "A straight line through the two crossing points, through the midpoint of AB (±2 mm) and at right angles to it (±2°)", ["nối", "join", "trung điểm", "midpoint", "vuông góc", "perpendicular", "right angle", "90"])],
          answer: A("1) Mở compa hơn nửa AB. 2) Tâm A vẽ cung phía trên và phía dưới AB; giữ độ mở, tâm B vẽ hai cung cắt hai cung trước. 3) Kẻ đường thẳng qua hai giao điểm – đó là đường trung trực.",
            "1) Open the compasses to more than half of AB. 2) From A draw an arc above and below AB; with the same radius, from B draw arcs crossing them. 3) Rule a line through the two crossing points – that is the perpendicular bisector.",
            "Bài 5.3, ý 5: đường trung trực đi qua trung điểm và vuông góc với đoạn thẳng; không tẩy nét dựng. Mark scheme: 1 điểm cho đường đúng trong sai số HOẶC cho hai cặp cung cắt nhau; 2 điểm khi có cả hai.",
            "Lesson 5.3, idea 5: the perpendicular bisector goes through the midpoint at right angles; do not rub out construction lines. Mark scheme: 1 mark for a line within tolerance OR two pairs of crossing arcs; 2 marks for both.") },
      ] },
    { id: "Q14", topic: T("Biểu đồ thân và lá: trung vị, khoảng biến thiên, so sánh", "Stem-and-leaf diagram: median, range, comparing"),
      stim: [TXT("Lily có một nhà hàng và đổi thực đơn. Cô ghi số khách trong 15 ngày SAU khi đổi thực đơn.", "Lily owns a restaurant and changes the menu. She records the number of customers on each of the 15 days AFTER the change."),
        { type: "table", caption: T("Biểu đồ thân và lá. Khóa: 2 | 6 nghĩa là 26 khách", "Stem-and-leaf diagram. Key: 2 | 6 means 26 customers"), head: [T("Thân", "Stem"), T("Lá", "Leaf")],
          rows: [["2", "6 8 8 9"], ["3", "0 1 4 5 6"], ["4", "2 4 5 7"], ["5", "2 3"]] }],
      items: [
        { id: "a", marks: 1, ask: T("Có bao nhiêu ngày cô ghi được ít hơn 30 khách?", "On how many days were there fewer than 30 customers?"),
          think: [T("Những giá trị nào nhỏ hơn 30? Chúng nằm ở hàng thân nào?", "Which values are less than 30? Which stem row are they on?")],
          links: [L(16, 3, 0), L(16, 3, 2)], fields: [num("Số ngày / Days", 4)],
          answer: A("Hàng thân 2: 26, 28, 28, 29 → 4 ngày.", "Stem 2 row: 26, 28, 28, 29 → 4 days.",
            "Bài 16.3, ý 1: thân là hàng chục, lá là hàng đơn vị; ý 3: biểu đồ giữ mọi giá trị nên đếm được.", "Lesson 16.3, idea 1: the stem is the tens, the leaf the units; idea 3: the diagram keeps every value, so you can count them.") },
        { id: "b", marks: 1, ask: T("Trung vị (median) của số khách là bao nhiêu?", "What is the median number of customers?"),
          think: [T("Có 15 giá trị. Giá trị chính giữa là giá trị thứ mấy?", "There are 15 values. Which position is the middle one?"),
            T("Đếm lá theo thứ tự từ nhỏ nhất, rồi đọc giá trị bằng khóa.", "Count the leaves in order from the smallest, then read the value with the key.")],
          links: [L(16, 3, 3), L(16, 3, 1)], fields: [num("Median", 35)],
          answer: A("15 giá trị → trung vị là giá trị thứ 8: 26, 28, 28, 29, 30, 31, 34, 35 → 35 khách.", "15 values → the median is the 8th: 26, 28, 28, 29, 30, 31, 34, 35 → 35 customers.",
            "Bài 16.3, ý 4: trung vị là giá trị ở giữa; với n lẻ đó là giá trị thứ (n + 1) ÷ 2.", "Lesson 16.3, idea 4: the median is the middle value; for odd n it is value number (n + 1) ÷ 2.") },
        { id: "c", marks: 1, ask: T("Tính khoảng biến thiên (range).", "Work out the range."),
          think: [T("Giá trị nhỏ nhất ở đâu trong biểu đồ? Lớn nhất ở đâu?", "Where is the smallest value in the diagram? Where is the largest?"),
            T("Khoảng biến thiên là MỘT số (hiệu), không phải 'từ … đến …'.", "The range is ONE number (a difference), not 'from … to …'.")],
          links: [L(16, 6, 0)], fields: [num("Range", 27)],
          answer: A("Lớn nhất 53, nhỏ nhất 26: 53 − 26 = 27 .", "Largest 53, smallest 26: 53 − 26 = 27 .",
            "Bài 16.6, ý 1: khoảng biến thiên = lớn nhất − nhỏ nhất.", "Lesson 16.6, idea 1: range = largest − smallest.") },
        { id: "d", marks: 1, ask: T("TRƯỚC khi đổi thực đơn: trung vị = 41, khoảng biến thiên = 19. Lily nghĩ rằng SAU khi đổi có nhiều khách hơn. Lily đúng không (Có/Không)? Giải thích.",
          "BEFORE the menu change: median = 41, range = 19. Lily thinks MORE customers come AFTER the change. Is she right (Yes/No)? Explain."),
          think: [T("Số liệu nào cho biết 'thường có bao nhiêu khách' – trung vị hay khoảng biến thiên?", "Which statistic tells you 'how many customers usually' – the median or the range?"),
            T("So sánh trung vị trước và sau. Nhớ nói rõ cái nào là TRƯỚC, cái nào là SAU.", "Compare the median before and after. Say clearly which is BEFORE and which is AFTER.")],
          links: [L(16, 6, 2)],
          scheme: [P("Chọn Không, vì trung vị giảm: trước là 41, sau thấp hơn – trung bình mỗi ngày có ít khách hơn sau khi đổi thực đơn", "Ticks No because the median fell: 41 before, lower after – fewer customers on a typical day after the change", ["không", "no", "trung vị", "median", "ít hơn", "fewer", "lower", "thấp hơn", "giảm", "fell"])],
          answer: A("Không. Trung vị sau khi đổi (35) thấp hơn trung vị trước (41), nên một ngày điển hình có ÍT khách hơn sau khi đổi thực đơn.",
            "No. The median after the change (35) is lower than the median before (41), so a typical day has FEWER customers after the change.",
            "Bài 16.6, ý 3: so sánh hai tập dữ liệu bằng số trung bình (trung vị) để nói bên nào cao hơn; khoảng biến thiên chỉ nói độ đều. Mark scheme: phải nói rõ trước/sau – chỉ ghi 'trung bình cao hơn' thì không được điểm.",
            "Lesson 16.6, idea 3: compare two data sets with an average (the median) to say which is higher; the range only shows the spread. Mark scheme: say which is before and which is after – 'the average was higher' alone gets no mark.") },
      ] },
    { id: "Q15", topic: T("Quy luật từ số hạng này sang số hạng kế: đi xuôi và đi ngược", "A term-to-term rule: forwards and backwards"),
      stim: [TXT("Quy luật từ số hạng này sang số hạng kế của một dãy số là: nhân 3 rồi trừ 7. Số hạng thứ 3 của dãy là 17.",
        "The term-to-term rule of a sequence is: multiply by 3, then subtract 7. The 3rd term of the sequence is 17.")],
      items: [
        { id: "a", marks: 1, ask: T("Tính số hạng thứ 4.", "Work out the 4th term."),
          think: [T("Áp dụng quy luật đúng một lần lên số hạng thứ 3, đúng thứ tự: nhân trước, trừ sau.", "Apply the rule once to the 3rd term, in order: multiply first, then subtract.")],
          links: [L(9, 1, 1), L(9, 1, 2)], fields: [num("Số hạng 4 / 4th term", 44)],
          answer: A("17 × 3 − 7 = 51 − 7 = 44 .", "17 × 3 − 7 = 51 − 7 = 44 .",
            "Bài 9.1, ý 2–3: quy luật hai bước 'nhân 3 rồi trừ 7'; biết một số hạng thì tính số hạng tiếp theo.", "Lesson 9.1, ideas 2–3: a two-step rule 'multiply by 3 then subtract 7'; from one term work out the next.") },
        { id: "b", marks: 2, ask: T("Tính số hạng thứ 1.", "Work out the 1st term."),
          think: [T("Phải đi NGƯỢC hai bước: từ số hạng 3 về số hạng 2, rồi về số hạng 1.", "You must go BACKWARDS two steps: from term 3 to term 2, then to term 1."),
            T("Ngược của 'nhân 3 rồi trừ 7' là gì? Đảo cả phép tính lẫn thứ tự.", "What undoes 'multiply by 3 then subtract 7'? Reverse both the operations and their order."),
            T("Kiểm tra: áp dụng quy luật xuôi từ số hạng 1 có ra lại 17 không?", "Check: does applying the rule forwards from term 1 give 17 again?")],
          links: [L(9, 1, 3)], fields: [num("Số hạng 1 / 1st term", 5)],
          answer: A("Ngược lại: cộng 7 rồi chia 3. Số hạng 2 = (17 + 7) ÷ 3 = 8; số hạng 1 = (8 + 7) ÷ 3 = 5 . Kiểm tra: 5 × 3 − 7 = 8; 8 × 3 − 7 = 17.",
            "Inverse: add 7, then divide by 3. Term 2 = (17 + 7) ÷ 3 = 8 ; term 1 = (8 + 7) ÷ 3 = 5 . Check: 5 × 3 − 7 = 8 ; 8 × 3 − 7 = 17.",
            "Bài 9.1, ý 4: muốn đi ngược về số hạng trước, làm phép tính ngược theo thứ tự ngược lại. Mark scheme: 1 điểm khi tìm được số hạng thứ 2 là 8.",
            "Lesson 9.1, idea 4: to go back to an earlier term, use the inverse operations in reverse order. Mark scheme: 1 mark for finding the 2nd term, 8.") },
      ] },
    { id: "Q16", topic: T("Đồng xu: chu vi và diện tích hình tròn", "A coin: circumference and area"),
      stim: [TXT("Một đồng xu có đường kính 24 mm. Được dùng máy tính (nút π).", "A coin has a diameter of 24 mm. A calculator (π key) may be used."),
        SVG(Q16_COIN, "Đồng xu, đường kính 24 mm", "The coin, diameter 24 mm")],
      items: [
        { id: "a", marks: 1, ask: T("Tính chu vi đồng xu (mm). Làm tròn hợp lý, ví dụ đến 1 chữ số thập phân.", "Work out the circumference of the coin (mm). Round sensibly, e.g. to 1 decimal place."),
          think: [T("Công thức chu vi nào dùng thẳng đường kính?", "Which circumference formula uses the diameter directly?")],
          links: [L(8, 2, 1), L(8, 2, 2)], fields: [num("C", 75.2, 0.2, "mm")],
          answer: A("C = πd = π × 24 = 75,398… ≈ 75,4 mm. (Mark scheme chấp nhận mọi số từ 75 đến 75,4…, ô kiểm tra nhận 75.2 ± 0,2.)",
            "C = πd = π × 24 = 75.398… ≈ 75.4 mm. (The mark scheme accepts any value from 75 to 75.4…; the checker takes 75.2 ± 0.2.)",
            "Bài 8.2, ý 2: C = πd; ý 3: nút π của máy tính chính xác hơn 3,14 (3,14 × 24 = 75,36 cũng được chấp nhận).", "Lesson 8.2, idea 2: C = πd; idea 3: the π key is more accurate than 3.14 (3.14 × 24 = 75.36 is accepted too).") },
        { id: "b", marks: 1, ask: T("Tính diện tích một mặt của đồng xu – tức diện tích hình tròn (mm²).", "Work out the area of one face of the coin – the area of a circle (mm²)."),
          think: [T("Công thức diện tích dùng bán kính, không phải đường kính. Bán kính là bao nhiêu?", "The area formula uses the radius, not the diameter. What is the radius?"),
            T("Bình phương bán kính trước, rồi nhân với π. Đơn vị là mm vuông.", "Square the radius first, then multiply by π. The unit is square mm.")],
          links: [X(8, 2), L(8, 2, 2)], fields: [num("A", 452.5, 0.5, "mm²")],
          answer: A("r = 24 ÷ 2 = 12 mm; A = πr² = π × 144 = 452,389… ≈ 452,4 mm². (Mark scheme chấp nhận từ 452 đến 453; ô kiểm tra nhận 452.5 ± 0,5.)",
            "r = 24 ÷ 2 = 12 mm; A = πr² = π × 144 = 452.389… ≈ 452.4 mm². (The mark scheme accepts 452 to 453; the checker takes 452.5 ± 0.5.)",
            "Mở rộng 8.2, ý 4: diện tích hình tròn A = πr²; có đường kính thì chia 2 lấy bán kính trước. Lỗi hay gặp: dùng π × 24² (gấp 4 lần) hoặc nhầm với chu vi.",
            "Going further 8.2, idea 4: area of a circle A = πr²; from the diameter, halve it first. Common slips: π × 24² (four times too big) or mixing it up with the circumference.") },
      ] },
    { id: "Q17", topic: T("Làm bánh quy – tỉ lệ thuận", "A biscuit recipe – direct proportion"),
      stim: [TXT("Cách làm bánh quy cho 4 người cần 140 g bột. Lượng bột tỉ lệ thuận với số người.", "A biscuit recipe for 4 people uses 140 g of flour. The amount of flour is directly proportional to the number of people.")],
      items: [
        { id: "a", marks: 1, ask: T("Làm bánh cho 9 người thì cần bao nhiêu gam bột?", "How many grams of flour are needed for 9 people?"),
          think: [T("Mỗi người cần bao nhiêu gam bột?", "How much flour is that per person?"),
            T("Có lượng cho một người rồi thì nhân với số người cần.", "Once you have the amount for one person, multiply by the number of people.")],
          links: [L(12, 2, 1), L(12, 2, 2)], fields: [num("g", 315, 0, "g")],
          answer: A("140 ÷ 4 = 35 g mỗi người; 35 × 9 = 315 g.", "140 ÷ 4 = 35 g per person; 35 × 9 = 315 g.",
            "Bài 12.2, ý 2–3: tìm giá trị của MỘT phần (một người) rồi nhân với số phần cần.", "Lesson 12.2, ideas 2–3: find the value of ONE part (one person), then multiply by the number of parts you need.") },
      ] },
    { id: "Q18", topic: T("Diện tích toàn phần hình hộp chữ nhật", "Surface area of a cuboid"),
      stim: [TXT("Một hình hộp chữ nhật kích thước 6 cm × 4 cm × 4 cm.", "A cuboid measures 6 cm by 4 cm by 4 cm."),
        SVG(Q18_CUBOID, "Hình hộp chữ nhật 6 cm × 4 cm × 4 cm (không đúng tỉ lệ)", "A cuboid 6 cm × 4 cm × 4 cm (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tính diện tích toàn phần của hình hộp (cm²).", "Work out the surface area of the cuboid (cm²)."),
          think: [T("Hình hộp có mấy mặt? Các mặt đi thành từng cặp giống nhau.", "How many faces does a cuboid have? The faces come in matching pairs."),
            T("Có bao nhiêu mặt 6 × 4 và bao nhiêu mặt 4 × 4? Vẽ hình khai triển nếu cần.", "How many faces are 6 × 4 and how many are 4 × 4? Sketch a net if it helps.")],
          links: [L(15, 4, 0), L(8, 3, 0)], fields: [num("S", 128, 0, "cm²")],
          answer: A("4 mặt 6 × 4 = 4 × 24 = 96; 2 mặt 4 × 4 = 2 × 16 = 32; tổng 96 + 32 = 128 cm².", "4 faces of 6 × 4 = 4 × 24 = 96 ; 2 faces of 4 × 4 = 2 × 16 = 32 ; total 96 + 32 = 128 cm².",
            "Bài 15.4, ý 1: diện tích toàn phần = tổng diện tích mọi mặt. Bài 8.3, ý 1: hình hộp có 6 mặt. Mark scheme: 1 điểm khi thấy 24 và 16.",
            "Lesson 15.4, idea 1: surface area = the total area of all the faces. Lesson 8.3, idea 1: a cuboid has 6 faces. Mark scheme: 1 mark for seeing 24 and 16.") },
      ] },
    { id: "Q19", topic: T("Dựng tam giác đều bằng compa", "Constructing an equilateral triangle"),
      stim: [SVG(Q19_BASE, "Một cạnh 6 cm đã được vẽ sẵn", "One 6 cm side is already drawn"),
        TXT("Đề cho sẵn một cạnh dài 6 cm và yêu cầu dùng thước kẻ và compa dựng tam giác đều cạnh 6 cm, giữ lại nét dựng. Hãy kẻ một đoạn 6 cm lên giấy rồi làm.",
          "One 6 cm side is drawn. Use a ruler and compasses to construct an equilateral triangle with 6 cm sides, leaving your construction lines. Draw a 6 cm line on paper and do it.")],
      items: [
        { id: "a", marks: 2, ask: T("Dựng tam giác đều cạnh 6 cm (giữ lại các cung).", "Construct the equilateral triangle with 6 cm sides (keep your arcs)."),
          think: [T("Tam giác đều có ba cạnh thế nào? Vậy đỉnh thứ ba cách hai đầu đoạn thẳng bao xa?", "What is true about the three sides of an equilateral triangle? So how far is the third corner from each end of the line?"),
            T("Đặt độ mở compa đúng bằng cạnh đã cho, vẽ cung từ mỗi đầu; giao điểm là đỉnh thứ ba.", "Set the compasses to the length of the given side and draw an arc from each end; where they cross is the third corner.")],
          links: [L(5, 3, 2)],
          scheme: [P("Hai cung bán kính 6 cm, tâm ở hai đầu đoạn thẳng, cắt nhau (còn để lại trên hình)", "Two arcs of radius 6 cm centred on the two ends of the line, crossing (left showing)", ["cung", "arc", "compa", "compass", "6 cm", "bán kính", "radius"]),
            P("Nối giao điểm với hai đầu: ba cạnh đều 6 cm (sai số ±2 mm)", "Join the crossing point to both ends: all three sides 6 cm (±2 mm)", ["nối", "join", "ba cạnh", "three sides", "bằng nhau", "equal", "đỉnh", "vertex"])],
          answer: A("1) Mở compa đúng 6 cm. 2) Tâm ở mỗi đầu đoạn thẳng, vẽ một cung phía trên; hai cung cắt nhau tại đỉnh thứ ba. 3) Nối đỉnh đó với hai đầu – ba cạnh đều 6 cm.",
            "1) Open the compasses to exactly 6 cm. 2) With the point on each end of the line, draw an arc above it; the arcs cross at the third corner. 3) Join that corner to both ends – all three sides are 6 cm.",
            "Bài 5.3, ý 3: dựng tam giác biết ba cạnh (SSS) – vẽ một cạnh, hai cung từ hai đầu, giao điểm là đỉnh thứ ba. Mark scheme: 1 điểm cho một cung đúng; 2 điểm khi tam giác đúng và thấy cả hai cung.",
            "Lesson 5.3, idea 3: construct a triangle from three sides (SSS) – draw one side, arcs from both ends, the crossing is the third corner. Mark scheme: 1 mark for one correct arc; 2 marks for a correct triangle with both arcs seen.") },
      ] },
    { id: "Q20", topic: T("Xác suất và số hạt ít nhất", "Probability and the smallest numbers of beads"),
      stim: [TXT("Một túi chỉ có hạt xanh lá, đỏ và xanh dương. Pierre lấy ngẫu nhiên một hạt. Xác suất lấy được hạt xanh lá gấp đôi xác suất lấy được hạt đỏ. Xác suất lấy được hạt xanh dương là 1/3.",
        "A bag holds only green, red and blue beads. Pierre takes one bead at random. The probability of green is double the probability of red. The probability of blue is 1/3.")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm số hạt ÍT NHẤT của mỗi màu có thể có trong túi.", "Find the SMALLEST number of each colour of bead that could be in the bag."),
          think: [T("Tổng xác suất của mọi kết quả bằng bao nhiêu? Vậy xanh lá và đỏ chiếm bao nhiêu?", "What do the probabilities of all outcomes add up to? So how much is left for green and red together?"),
            T("Xanh lá : đỏ = 2 : 1. Chia phần còn lại theo tỉ số đó, rồi viết cả ba xác suất với cùng một mẫu số.", "Green : red = 2 : 1. Share what is left in that ratio, then write all three probabilities with the same denominator."),
            T("Mẫu số chung nhỏ nhất chính là tổng số hạt ít nhất. Số hạt phải là số nguyên!", "The smallest common denominator is the smallest total number of beads. Bead numbers must be whole!")],
          links: [L(13, 1, 0), L(12, 3, 3)], fields: [num("Xanh lá / Green", 4), num("Đỏ / Red", 2), num("Xanh dương / Blue", 3)],
          answer: A("Xanh lá + đỏ = 1 − 1/3 = 2/3, chia 2 : 1 → xanh lá 4/9, đỏ 2/9; xanh dương 1/3 = 3/9. Ít nhất: 4 xanh lá, 2 đỏ, 3 xanh dương (9 hạt).",
            "Green + red = 1 − 1/3 = 2/3, split 2 : 1 → green 4/9, red 2/9; blue 1/3 = 3/9. Smallest: green 4 , red 2 , blue 3 (9 beads).",
            "Bài 13.1, ý 1: tổng xác suất bằng 1. Bài 12.3, ý 4: khi các lượng là số nguyên, tổng phải là bội của tổng số phần (9). Mark scheme: 1 điểm cho đúng tỉ lệ nhưng chưa nhỏ nhất (ví dụ 8, 4, 6); không chấp nhận ghi 1/3 cho xanh dương.",
            "Lesson 13.1, idea 1: probabilities add up to 1. Lesson 12.3, idea 4: with whole amounts the total is a multiple of the total number of parts (9). Mark scheme: 1 mark for the right ratio but not the smallest (e.g. 8, 4, 6); writing 1/3 for blue is not accepted.") },
      ] },
    { id: "Q21", topic: T("So sánh hai độ dài khác đơn vị: km và dặm", "Comparing lengths in different units: km and miles"),
      stim: [TXT("Yuri đọc trên mạng: đường kính Trái Đất là 12 760 km; đường kính Sao Kim là 7560 dặm (miles).", "Yuri reads on a website: the diameter of the Earth is 12 760 km; the diameter of Venus is 7560 miles.")],
      items: [
        { id: "a", marks: 2, ask: T("Hành tinh nào có đường kính LỚN hơn: Trái Đất hay Sao Kim? Trình bày cách đổi đơn vị.", "Which planet has the LARGER diameter: Earth or Venus? Show how you converted the units."),
          think: [T("Không so được 12 760 với 7560 khi đơn vị khác nhau. Đổi một số sang đơn vị của số kia.", "You cannot compare 12 760 with 7560 in different units. Convert one into the other's unit."),
            T("Nhớ cặp quy đổi: 5 dặm ≈ 8 km. 1 dặm dài hơn hay ngắn hơn 1 km?", "Recall the pair: 5 miles ≈ 8 km. Is a mile longer or shorter than a km?")],
          links: [L(15, 1, 2), L(15, 1, 3), L(4, 1, 3)],
          scheme: [P("Đổi đúng: 7560 dặm × 1,6 = 12 096 km, hoặc 12 760 km ÷ 1,6 = 7975 dặm (hoặc nêu đúng hệ số 1 dặm = 1,6 km)", "A correct conversion: 7560 miles × 1.6 = 12 096 km, or 12 760 km ÷ 1.6 = 7975 miles (or a correct factor such as 1 mile = 1.6 km)", ["12096", "12 096", "7975", "1.6", "1,6", "5/8", "0.625", "0,625"]),
            P("Kết luận Trái Đất lớn hơn, dựa trên phép đổi đó", "Conclude that Earth is larger, based on that conversion", ["trái đất", "earth", "lớn hơn", "larger", "bigger"])],
          answer: A("Trái Đất. Sao Kim: 7560 × 1,6 = 12 096 km < 12 760 km. (Hoặc Trái Đất: 12 760 ÷ 1,6 = 7975 dặm > 7560 dặm.)",
            "Earth. Venus: 7560 × 1.6 = 12 096 km < 12 760 km. (Or Earth: 12 760 ÷ 1.6 = 7975 miles > 7560 miles.)",
            "Bài 15.1, ý 3–4: dặm sang km nhân 1,6; km sang dặm chia 1,6. Bài 4.1, ý 4: phải đổi về CÙNG đơn vị trước khi so sánh. Mark scheme: chọn đúng mà không có phép đổi thì không đủ điểm.",
            "Lesson 15.1, ideas 3–4: miles to km × 1.6; km to miles ÷ 1.6. Lesson 4.1, idea 4: change to the SAME unit before comparing. Mark scheme: a correct choice without a conversion does not get full marks.") },
      ] },
  ] });
})();
